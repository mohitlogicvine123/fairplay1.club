import React, { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import ErrorFallback from './ErrorFallback';
import AppLoading from '../ui/Loadings/AppLoading';

const Loading = () => {
  return (
    <div className="w-full">
      <AppLoading />
    </div>
  )
}

export const RemoteModuleWrapper = ({
  children,
  loadingFallback = <Loading />,
  errorFallback,
  onError
}) => {
  return (
    <ErrorBoundary
      FallbackComponent={errorFallback || ErrorFallback}
      onError={onError}
      onReset={() => window.location.reload()}
    >
      <Suspense fallback={loadingFallback}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
};
