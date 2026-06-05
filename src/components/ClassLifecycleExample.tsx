import { Component, ErrorInfo } from 'react';

interface State {
  count: number;
  errorOccurred: boolean;
}

// Class component demonstrating lifecycle methods in React.
export default class ClassLifecycleExample extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = { count: 0, errorOccurred: false };
  }

  static getDerivedStateFromError() {
    return { errorOccurred: true };
  }

  static getDerivedStateFromProps() {
    // In class components, this can derive state from props before render.
    return null;
  }

  componentDidMount() {
    console.log('ClassLifecycleExample mounted');
  }

  shouldComponentUpdate(nextProps: {}, nextState: State) {
    // Controls whether a render should happen after state or props change.
    return nextState.count % 5 !== 0;
  }

  getSnapshotBeforeUpdate() {
    // Captures information before the DOM updates.
    return `count-before-update`;
  }

  componentDidUpdate(prevProps: {}, prevState: State, snapshot: string | null) {
    console.log('Updated from', prevState.count, 'to', this.state.count, 'snapshot:', snapshot);
  }

  componentWillUnmount() {
    console.log('ClassLifecycleExample will unmount');
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Error caught in class component:', error, info.componentStack);
  }

  render() {
    if (this.state.errorOccurred) {
      return (
        <div className="example-card">
          <h2>Class Lifecycle Example</h2>
          <p>An error occurred and was caught by componentDidCatch.</p>
        </div>
      );
    }

    return (
      <div className="example-card">
        <h2>Class Lifecycle Example</h2>
        <p>Shows constructor, lifecycle hooks, update decisions, and cleanup.</p>
        <p>Count: {this.state.count}</p>
        <button type="button" onClick={() => this.setState((state) => ({ count: state.count + 1 }))}>
          Increment
        </button>
        <button type="button" onClick={() => this.setState({ errorOccurred: true })}>
          Trigger Error Boundary
        </button>
      </div>
    );
  }
}
