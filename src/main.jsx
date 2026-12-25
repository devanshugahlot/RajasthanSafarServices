import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error, info) {
    console.error('Rajasthan Safar Services runtime error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#FBF5EA',
            color: '#2D1A12',
            padding: '24px',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '520px' }}>
            <h1 style={{ color: '#4D1111', fontSize: '1.75rem', marginBottom: '12px' }}>
              Rajasthan Safar Services
            </h1>
            <p style={{ marginBottom: '16px', lineHeight: 1.6 }}>
              Something went wrong while loading this page. Please refresh the browser or contact us
              on WhatsApp for instant assistance.
            </p>
            <p style={{ fontSize: '0.85rem', color: '#7A1E1E', marginBottom: '20px' }}>
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                backgroundColor: '#E8751A',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '9999px',
                padding: '10px 24px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootEl = document.getElementById('root');
// Replace the simplified static SEO fallback markup cleanly with the live React tree.
ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>
);
