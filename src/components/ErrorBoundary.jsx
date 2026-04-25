import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Module error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 40, textAlign: 'center' }}>
          <div style={{ fontSize: 36, marginBottom: 16 }}>⚠️</div>
          <p style={{ color: '#FF6D00', fontFamily: "'JetBrains Mono', monospace", fontSize: 12, marginBottom: 12 }}>
            This module hit an error
          </p>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, marginBottom: 16 }}>
            {this.state.error?.message || 'Unknown error'}
          </p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{
              padding: '10px 20px', borderRadius: 6,
              border: '1px solid rgba(255,109,0,0.3)', background: 'transparent',
              color: '#FF6D00', fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11, cursor: 'pointer',
            }}
          >
            Reload Module
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
