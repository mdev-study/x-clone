import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Tweet } from '../types';
import TweetItem from './TweetItem';

interface TweetListProps {
  refresh: boolean;
}

export function TweetList({ refresh }: TweetListProps) {
  const [tweets, setTweets] = useState<Tweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTweets = async () => {
    setLoading(true);
    setError('');

    try {
      const { data, error: fetchError } = await supabase
        .from('tweets')
        .select('*, profiles(id, username, avatar_url)')
        .order('created_at', { ascending: false });

      if (fetchError) {
        setError(fetchError.message);
      } else {
        setTweets(data || []);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTweets();
  }, [refresh]);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '20px' }}>読み込み中...</div>;
  }

  if (error) {
    return <div style={{ color: 'red', padding: '20px' }}>エラー: {error}</div>;
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      {tweets.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#657786' }}>
          ツイートがまだありません
        </div>
      ) : (
        tweets.map((tweet) => (
          <TweetItem key={tweet.id} tweet={tweet} onDelete={() => fetchTweets()} />
        ))
      )}
    </div>
  );
}
