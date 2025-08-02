export default function Error() {
    return (
        <div className="h-[85vh] flex flex-col items-center justify-center bg-gray-100">
            <div className="text-red-600 text-4xl font-bold mb-4">
                Oops! Page Not Found
            </div>
            <div className="text-gray-600 text-lg">
                The page you're looking for might have been moved or deleted.
            </div>
            <button
                onClick={() => window.location.href = '/'}
                className="border-1 border-blue-600 rounded-full px-4 pb-[2px] mt-6 text-blue-600 cursor-pointer"
            >
                Back to Home
            </button>
        </div>
    );
}