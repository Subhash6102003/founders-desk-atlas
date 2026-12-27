import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('FounderDesk ErrorBoundary:', error, info.componentStack);
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, message: '' });
    window.location.hash = '#/';
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="container" style={{ paddingBlock: '64px' }}>
          <section className="state-panel" role="alert">
            <AlertTriangle size={28} style={{ color: 'var(--bad)', margin: '0 auto 12px' }} />
            <h1 className="serif" style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
              Something broke while rendering this view
            </h1>
            <p style={{ color: 'var(--ink-secondary)', marginBottom: '20px', fontSize: '0.9rem' }}>
              {this.state.message}
            </p>
            <button type="button" className="btn btn-primary" onClick={this.handleReset}>
              <RotateCcw size={16} />
              Return to Atlas Home
            </button>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}
