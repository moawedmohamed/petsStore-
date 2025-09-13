import { Component } from 'react';
import ErrorMessage from './ErrorMessage';

class ErrorBoundaries extends Component {
  state = {
    hasError: false,
    error: null,
    errorInfo: null,
  };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    this.setState({ error, errorInfo });
  }
  render() {
    if (this.state.hasError) {
      return (
        <div>
          <ErrorMessage error={this.state.error} />;
        </div>
      );
    }
    return this.props.children;
  }
}
export default ErrorBoundaries;
