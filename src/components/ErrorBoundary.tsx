/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Application Error Boundary
 */

import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Application rendering error:', error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="ks-error-screen">
          <section className="ks-error-card">
            <span className="ks-kicker">K S Associates</span>
            <h1 className="ks-heading-md">Unable to Display This View</h1>
            <p className="ks-body-copy">
              An unexpected error occurred while loading this section. Please reload the page to continue.
            </p>
            <button type="button" onClick={this.handleReload} className="ks-btn ks-btn--olive">
              Return to Homepage
            </button>
          </section>
        </div>
      );
    }

    return this.props.children;
  }
}
