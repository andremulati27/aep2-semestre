import { Component } from 'react';
import { logClientError } from '@/services/logger/logger.js';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, errorInfo) {
    logClientError('react-boundary', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.error) {
      return (
        <main className="app-error-fallback">
          <section>
            <span>Portal do Cidadão</span>
            <h1>Não foi possível renderizar esta tela.</h1>
            <p>Recarregue a aplicação. A sessão local será revalidada automaticamente.</p>
            <button className="btn btn-dark" onClick={this.handleReload} type="button">
              Recarregar
            </button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
