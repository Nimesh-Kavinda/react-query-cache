import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './App.css';

/**
 * App.jsx - Traditional React Component with Fetch API
 *
 * This component demonstrates the traditional way of fetching data in React:
 * - Uses useState to manage todos state
 * - Uses useEffect to fetch data from JSONPlaceholder fake API on component mount
 * - Manually handles loading states and data fetching
 * - No caching mechanism - data is refetched every time component mounts
 * - Compare this approach with the React Query approach in Cache.jsx
 */
function App() {
  // State to store the todos fetched from the fake API
  const [todos, setTodo] = useState([]);

  // Fetch todos from JSONPlaceholder fake API when component mounts
  // This is the traditional approach - no caching, no automatic refetching
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then((response) => response.json())
      .then((json) => setTodo(json));
  }, []);

  return (
    <div className='app-container modern-bg'>
      <div className='hero-section'>
        <div className='hero-content'>
          <div className='hero-badge'>
            <span className='badge-icon'>⚡</span>
            <span>Traditional React</span>
          </div>
          <h1 className='hero-title'>React Data Fetching</h1>
          <h2 className='hero-subtitle'>Classic Approach Demo</h2>
          <p className='hero-description'>
            Experience the traditional way of fetching data with React hooks. 
            Simple, straightforward, but without advanced caching capabilities.
          </p>
          <div className='hero-actions'>
            <button className='primary-btn'>
              <Link to='/cache'>
                <span className='btn-icon'>🚀</span>
                Explore React Query
              </Link>
            </button>
          </div>
        </div>
        <div className='floating-elements'>
          <div className='float-element element-1'></div>
          <div className='float-element element-2'></div>
          <div className='float-element element-3'></div>
        </div>
      </div>

      <div className='main-content'>
        <div className='section-header'>
          <h2 className='section-title'>
            <span className='title-icon'>📝</span>
            Traditional Fetch Implementation
          </h2>
          <div className='feature-pills'>
            <span className='pill pill-warning'>No Caching</span>
            <span className='pill pill-info'>Manual State</span>
            <span className='pill pill-secondary'>Basic Fetch</span>
          </div>
        </div>

        <div className='info-card'>
          <div className='info-icon'>ℹ️</div>
          <div className='info-content'>
            <h4>How it works</h4>
            <p>This implementation uses useState and useEffect to fetch data from a REST API. Data is fetched on every component mount with no built-in caching or background synchronization.</p>
          </div>
        </div>

        <div className='todos-container'>
          <div className='todos-header'>
            <h3>
              <span className='todos-icon'>📋</span>
              Todo Items ({todos.length})
            </h3>
            <div className='loading-indicator'>
              {todos.length === 0 ? (
                <div className='skeleton-loader'>
                  <div className='skeleton-item'></div>
                  <div className='skeleton-item'></div>
                  <div className='skeleton-item'></div>
                </div>
              ) : (
                <span className='loaded-badge'>✓ Loaded</span>
              )}
            </div>
          </div>
          
          <div className='todo-grid'>
            {todos.map((todo, index) => (
              <div key={todo.id} className='modern-todo-card'>
                <div className='card-header'>
                  <div className='todo-index'>#{index + 1}</div>
                  <div className={`status-badge ${todo.completed ? 'completed' : 'pending'}`}>
                    {todo.completed ? (
                      <>
                        <span className='status-icon'>✅</span>
                        Completed
                      </>
                    ) : (
                      <>
                        <span className='status-icon'>⏳</span>
                        Pending
                      </>
                    )}
                  </div>
                </div>
                <div className='card-body'>
                  <h4 className='todo-title'>{todo.title}</h4>
                  <div className='card-footer'>
                    <span className='user-id'>User: {todo.userId}</span>
                    <div className='priority-indicator'>
                      <span className={`priority-dot ${todo.completed ? 'low' : 'medium'}`}></span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
