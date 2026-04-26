import { useState } from 'react';
import { supabase } from '../lib/supabase';

interface TweetFormProps {
  onTweetAdded: () => void;
}

export function TweetForm({ onTweetAdded }: TweetFormProps) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!content.trim()) {
      setLoading(false);
      return;
    }

    try {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) {
        setError('ログインしてください');
        setLoading(false);
        return;
      }

      const { error: insertError } = await supabase.from('tweets').insert([
        {
          user_id: userData.user.id,
          content: content.trim(),
        },
      ]);

      if (insertError) {
        setError(insertError.message);
      } else {
        setContent('');
        onTweetAdded();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        padding: '20px',
        borderBottom: '1px solid #e1e8ed',
        maxWidth: '600px',
        margin: '0 auto',
      }}
    >
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="何か言いたいことはありますか？"
        disabled={loading}
        maxLength={280}
        style={{
          width: '100%',
          padding: '10px',
          fontSize: '18px',
          border: '1px solid #ccc',
          borderRadius: '8px',
          marginBottom: '10px',
          minHeight: '100px',
          fontFamily: 'inherit',
        }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: '#657786' }}>
          {content.length}/280
        </span>
        <button
          type="submit"
          disabled={loading || !content.trim()}
          style={{
            padding: '10px 30px',
            background: content.trim() ? '#1DA1F2' : '#ccc',
            color: 'white',
            border: 'none',
            borderRadius: '20px',
            cursor: !loading && content.trim() ? 'pointer' : 'not-allowed',
          }}
        >
          {loading ? 'ツイート中...' : 'ツイート'}
        </button>
      </div>
      {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
    </form>
  );
}
