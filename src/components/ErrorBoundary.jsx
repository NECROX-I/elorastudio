import { Component } from "react";

// If a page's code cannot be fetched (no signal, and the page was never opened before), say so plainly and offer a retry
// instead of leaving a blank screen.
export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.error(error);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section className="notice">
        <h1>This page didn't load</h1>
        <p>Check your connection and try again.</p>
        <button type="button" className="btn" onClick={() => window.location.reload()}>
          Reload
        </button>
      </section>
    );
  }
}
