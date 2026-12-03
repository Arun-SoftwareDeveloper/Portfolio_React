import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Portfolio ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#080B14] text-[#0B0F19] dark:text-[#F8FAFC] flex items-center justify-center p-6 font-sans">
          <div className="max-w-md w-full rounded-[20px] bg-white dark:bg-[#0E1424] border border-[#EEF0F4] dark:border-white/10 p-8 text-center shadow-card">
            <div className="w-12 h-12 rounded-2xl bg-[#F3EEFF] dark:bg-[#6927FF]/20 border border-[#D9C6FF] dark:border-[#6927FF]/40 flex items-center justify-center mx-auto mb-5 text-[#6927FF] dark:text-[#A78BFA] font-bold text-xl">
              !
            </div>
            <h1 className="text-xl font-bold text-[#0B0F19] dark:text-[#F8FAFC] mb-2">
              Something went wrong
            </h1>
            <p className="text-sm text-[#475467] dark:text-[#94A3B8] mb-6 leading-relaxed">
              An unexpected error occurred while rendering this page. Please refresh to restore the portfolio.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-full bg-[#0D111C] dark:bg-[#6927FF] hover:bg-[#1F273B] dark:hover:bg-[#591EE5] text-white text-sm font-semibold transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
