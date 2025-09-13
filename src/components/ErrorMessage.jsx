const ErrorMessage = ({ error }) => {
  return (
    <div style={{ padding: '20px', color: 'red', textAlign: 'center' }}>
      <h2>⚠️ Oops! Something went wrong</h2>
      <p>{error?.toString()}</p>
      <button onClick={() => window.location.reload()}>Refresh Page</button>
    </div>
  );
};

export default ErrorMessage;
