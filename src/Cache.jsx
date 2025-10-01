import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';

/**
 * Cache.jsx - React Query Implementation
 *
 * This component demonstrates React Query's powerful data fetching capabilities:
 * - Automatic caching with queryKey ['todos']
 * - Built-in loading and error states
 * - Stale-while-revalidate pattern
 * - Background refetching and synchronization
 * - Data stays fresh for 1 minute (staleTime)
 * - Compare this with the traditional approach in App.jsx
 */
function Cache() {
  /**
   * useQuery Hook - The heart of React Query
   *
   * queryKey: ['todos'] - Unique identifier for this query, used for caching
   * queryFn: Function that actually fetches the data from API
   * staleTime: How long data is considered "fresh" (1 minute here)
   *
   * Returns: { data, isLoading, error, isError, isFetching, etc. }
   */
  const {
    data: todos,
    isLoading,
    error,
    isFetching,
  } = useQuery({
    queryKey: ['todos'], // Cache key - data is cached under this identifier
    queryFn: async () => {
      console.log('🚀 Fetching todos from API...'); // You'll see this in console
      const res = await fetch('https://jsonplaceholder.typicode.com/posts');
      return res.json();
    },
    staleTime: 1000 * 60, // 1 minute: data is considered fresh, no background refetch
    // gcTime: 1000 * 60 * 5, // 5 minutes: how long to keep in cache when not in use
  });

  // React Query automatically handles loading states
  if (isLoading)
    return (
      <div className='app-container modern-bg'>
        <div className='loading-screen'>
          <div className='loading-animation'>
            <div className='loading-spinner'></div>
            <div className='loading-rings'>
              <div className='ring ring-1'></div>
              <div className='ring ring-2'></div>
              <div className='ring ring-3'></div>
            </div>
          </div>
          <h3 className='loading-title'>Loading with React Query</h3>
          <p className='loading-subtitle'>Fetching data intelligently...</p>
          <div className='loading-features'>
            <span className='feature-tag'>🗄️ Caching</span>
            <span className='feature-tag'>⚡ Optimized</span>
            <span className='feature-tag'>🔄 Smart Updates</span>
          </div>
        </div>
      </div>
    );

  // React Query automatically handles error states
  if (error)
    return (
      <div className='app-container modern-bg'>
        <div className='error-screen'>
          <div className='error-icon'>❌</div>
          <h3 className='error-title'>Oops! Something went wrong</h3>
          <p className='error-message'>{error.message}</p>
          <div className='error-actions'>
            <button className='retry-btn' onClick={() => window.location.reload()}>
              <span className='btn-icon'>🔄</span>
              Try Again
            </button>
            <button className='secondary-btn'>
              <Link to='/'>
                <span className='btn-icon'>🏠</span>
                Go Home
              </Link>
            </button>
          </div>
        </div>
      </div>
    );

  return (
    <div className='app-container modern-bg'>
      <div className='hero-section react-query-theme'>
        <div className='hero-content'>
          <div className='hero-badge advanced'>
            <span className='badge-icon'>🚀</span>
            <span>React Query Powered</span>
          </div>
          <h1 className='hero-title'>Intelligent Data Fetching</h1>
          <h2 className='hero-subtitle'>TanStack Query in Action</h2>
          <p className='hero-description'>
            Experience the power of React Query with automatic caching, background updates, 
            and intelligent data synchronization. The future of data fetching is here.
          </p>
          <div className='hero-actions'>
            <button className='primary-btn'>
              <Link to='/'>
                <span className='btn-icon'>⬅️</span>
                Compare Traditional
              </Link>
            </button>
            {isFetching && (
              <div className='sync-indicator'>
                <div className='sync-animation'></div>
                <span>Syncing data...</span>
              </div>
            )}
          </div>
        </div>
        <div className='floating-elements react-query'>
          <div className='float-element query-1'></div>
          <div className='float-element query-2'></div>
          <div className='float-element query-3'></div>
          <div className='float-element query-4'></div>
        </div>
      </div>

      <div className='main-content'>
        <div className='section-header'>
          <h2 className='section-title'>
            <span className='title-icon'>⚡</span>
            React Query Superpowers
          </h2>
        </div>

        <div className='benefits-showcase'>
          <div className='benefit-card premium'>
            <div className='benefit-icon'>🗄️</div>
            <h4>Smart Caching</h4>
            <p>Automatic intelligent caching with stale-while-revalidate strategy</p>
            <div className='benefit-status'>Active</div>
          </div>
          <div className='benefit-card premium'>
            <div className='benefit-icon'>🔄</div>
            <h4>Background Sync</h4>
            <p>Seamless background updates keep your data fresh automatically</p>
            <div className='benefit-status'>Active</div>
          </div>
          <div className='benefit-card premium'>
            <div className='benefit-icon'>⚡</div>
            <h4>Lightning Fast</h4>
            <p>Instant loading from cache with zero delay user experience</p>
            <div className='benefit-status'>Active</div>
          </div>
          <div className='benefit-card premium'>
            <div className='benefit-icon'>🎯</div>
            <h4>Smart Refetching</h4>
            <p>Intelligent refetching on focus, reconnect, and mutations</p>
            <div className='benefit-status'>Active</div>
          </div>
        </div>

        <div className='posts-container'>
          <div className='posts-header'>
            <h3>
              <span className='posts-icon'>📰</span>
              Blog Posts ({todos?.length || 0})
            </h3>
            <div className='cache-status'>
              <div className='cache-indicator active'>
                <span className='cache-dot'></span>
                Cached Data
              </div>
            </div>
          </div>
          
          <div className='posts-grid'>
            {todos?.map((post, index) => (
              <div key={post.id} className='modern-post-card'>
                <div className='card-header'>
                  <div className='post-id'>#{post.id}</div>
                  <div className='author-badge'>
                    <span className='author-icon'>👤</span>
                    User {post.userId}
                  </div>
                </div>
                <div className='card-body'>
                  <h4 className='post-title'>{post.title}</h4>
                  <p className='post-body'>{post.body.substring(0, 120)}...</p>
                </div>
                <div className='card-footer'>
                  <div className='engagement-stats'>
                    <span className='stat'>
                      <span className='stat-icon'>👍</span>
                      {Math.floor(Math.random() * 50) + 1}
                    </span>
                    <span className='stat'>
                      <span className='stat-icon'>💬</span>
                      {Math.floor(Math.random() * 20) + 1}
                    </span>
                  </div>
                  <span className='read-time'>{Math.floor(Math.random() * 5) + 1} min read</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cache;
