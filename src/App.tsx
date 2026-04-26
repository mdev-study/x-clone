import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import { Auth } from './components/Auth';
import { TweetForm } from './components/TweetForm';
import { TweetList } from './components/TweetList';
import { AuthUser } from './types';

function App() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshTweets, setRefreshTweets] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session?.user) {
        setUser({
          id: data.session.user.id,
          email: data.session.user.email || '',
        });
      }
      setLoading(false);
    };

    checkUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          email: session.user.email || '',
        });
      } else {
        setUser(null);
      }
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>読み込み中...</div>;
  }

  if (!user) {
    return <Auth onAuth={() => setRefreshTweets(!refreshTweets)} />;
  }

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', minHeight: '100vh' }}>
      <header
        style={{
          borderBottom: '1px solid #e1e8ed',
          padding: '15px 20px',
          position: 'sticky',
          top: 0,
          background: '#fff',
          zIndex: 100,
        }}
      >
        <div style={{ maxWidth: '600px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: '0', fontSize: '24px', fontWeight: 'bold' }}>X クローン</h1>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span style={{ color: '#657786' }}>{user.email}</span>
            <button
              onClick={handleLogout}
              style={{
                padding: '8px 16px',
                background: '#f1f5f7',
                border: '1px solid #ccc',
                borderRadius: '20px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold',
              }}
            >
              ログアウト
            </button>
          </div>
        </div>
      </header>

      <main>
        <TweetForm onTweetAdded={() => setRefreshTweets(!refreshTweets)} />
        <TweetList refresh={refreshTweets} />
      </main>
    </div>
  );
}

export default App;
