// import Animation from '../Animation/Animation';
// import ErrorJSON from '../../assets/images/lottie-animation/error-page.json';

const ErrorFallback = ({ error, resetErrorBoundary }) => {
    return (
        <div
            className="flex items-center justify-center w-full overflow-hidden px-5"
            style={{ minHeight: "400px", maxHeight: '600px' }}
        >
            <div className="text-center" style={{ minWidth: '370px' }}>
                {/* <Animation 
                    file={ErrorJSON}
                    loop={true}
                    style={{ width: 200, height: 200, margin: '0 auto' }}
                /> */}

                <h3 className="text-2xl font-bold text-gray-900 mt-4 mb-3">
                    Something Went Wrong
                </h3>

                <p className="text-gray-600 text-base mb-2">
                    We encountered an error while trying to connect with service
                </p>
                <p className="text-gray-600 text-base mb-4">
                    Please try to connect after some time
                </p>

                <button
                    onClick={resetErrorBoundary}
                    className="btn btn-primary px-4 py-2 text-base font-semibold rounded-lg min-w-[150px] 
                                text-white transition-colors"
                >
                    Try Again
                </button>

                {import.meta.env.MODE !== 'production' && error && (
                    <details className="mt-4 text-left overflow-auto">
                        <summary className="text-gray-600 text-sm cursor-pointer">
                            Error Details (Development Only)
                        </summary>
                        <pre className="mt-2 p-3 bg-gray-100 text-gray-900 text-xs rounded-md 
                                      max-h-[150px] overflow-auto text-left">
                            {error?.toString()}
                        </pre>
                    </details>
                )}
            </div>
        </div>
    );
};

export default ErrorFallback;
