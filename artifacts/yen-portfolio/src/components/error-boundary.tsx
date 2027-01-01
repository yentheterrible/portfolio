import { Component, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="shell py-20">
        <h1>Something went wrong.</h1>
        <button
          className="button primary mt-6"
          onClick={() => location.reload()}
        >
          Reload page
        </button>
      </main>
    );
  }
}
