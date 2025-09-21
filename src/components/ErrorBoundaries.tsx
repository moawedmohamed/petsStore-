import { Component, ErrorInfo, ReactElement } from 'react';
import ErrorMessage from './ErrorMessage';
type Props = {
  children: ReactElement;
};
type State = {
  hasError: boolean;
  error: null | Error;
  errorInfo: null | ErrorInfo;
};
class ErrorBoundaries extends Component<Props, State> {
  state = {
    hasError: false,
    error: null,
    errorInfo: null,
  };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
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
