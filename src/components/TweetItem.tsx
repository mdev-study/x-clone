import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Tweet } from '../types';

interface TweetItemProps {
  tweet: Tweet;
  onDelete: () => void;
}

export default function TweetItem({ tweet, onDelete }: TweetItemProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isOwner, setIsOwner] = useState(false);
  const [error, setError] = useState('');

  // Check if current user is owner
  const checkOwner = async () => {
    const { data } = await supabase.auth.getUser();
    if (data.user && data.user.id === tweet.user_id) {
      setIsOwner(true);
    }
  };

  const handleDelete = async () => {
    if (!isOwner) return;
    setIsDeleting(true);
    setError('');

    try {
      const { error: deleteError } = await supabase
        .from('tweets')
        .delete()
        .eq('id', tweet.id);

      if (deleteError) {
        setError(deleteError.message);
      } else {
        onDelete();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'エラーが発生しました');
    } finally {
      setIsDeleting(false);
    }
  };

  // Check owner on mount
  checkOwner();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ja-JP', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div
      style={{
        padding: '15px 20px',
        borderBottom: '1px solid #e1e8ed',
        transition: 'background-color 0.2s',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.backgroundColor = '#f7f9fa';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.backgroundColor = 'transparent';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
        <div>
          <p style={{ margin: '0 0 5px 0', fontWeight: 'bold' }}>
            {tweet.profiles?.username || 'Unknown User'}
          </p>
          <p style={{ margin: '0 0 10px 0', whiteSpace: 'pre-wrap' }}>{tweet.content}</p>
          <p style={{ margin: '0', color: '#657786', fontSize: '14px' }}>
            {formatDate(tweet.created_at)}
          </p>
        </div>
        {isOwner && (
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#e0245e',
              cursor: isDeleting ? 'not-allowed' : 'pointer',
              fontSize: '14px',
              opacity: isDeleting ? 0.6 : 1,
            }}
          >
            {isDeleting ? '削除中...' : '削除'}
          </button>
        )}
      </div>
      {error && <p style={{ color: 'red', marginTop: '5px', fontSize: '12px' }}>{error}</p>}
    </div>
  );
}
