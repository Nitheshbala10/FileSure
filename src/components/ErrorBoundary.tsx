
import {
  Component,
} from "react";

import type {
  ErrorInfo,
  ReactNode,
} from "react";

import {
  AlertTriangle,
  RefreshCw,
} from "lucide-react";

interface ErrorBoundaryProps {

  children: ReactNode;

}

interface ErrorBoundaryState {

  hasError: boolean;

}

export default class ErrorBoundary
  extends Component<
    ErrorBoundaryProps,
    ErrorBoundaryState
  > {

  state: ErrorBoundaryState = {

    hasError: false,

  };

  static getDerivedStateFromError(): ErrorBoundaryState {

    return {

      hasError: true,

    };

  }

  componentDidCatch(
    error: Error,
    errorInfo: ErrorInfo
  ) {

    if (import.meta.env.DEV) {

      console.error(
        "FileSure rendering error:",
        error,
        errorInfo.componentStack
      );

    }

  }

  render() {

    if (this.state.hasError) {

      return (

        <main
          className="fatal-error"
        >

          <section
            className="fatal-error-card"
            aria-labelledby="fatal-error-title"
          >

            <AlertTriangle
              size={48}
              aria-hidden="true"
            />

            <h1 id="fatal-error-title">

              Something went wrong

            </h1>

            <p role="alert">

              FileSure encountered an
              unexpected problem.

              Please reload the application
              and try again.

            </p>

            <button
              type="button"
              onClick={() =>
                window.location.reload()
              }
            >

              <RefreshCw
                size={18}
                aria-hidden="true"
              />

              Reload application

            </button>

          </section>

        </main>

      );

    }

    return this.props.children;

  }

}
