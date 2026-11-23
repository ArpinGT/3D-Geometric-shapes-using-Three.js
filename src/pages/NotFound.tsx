import { Link } from "react-router";

function NotFound() {
    return (
        <div className="flex min-h-[80vh] flex-col items-center justify-center gap-4 px-4 text-center">
            <h1 className="text-8xl font-bold tracking-tight text-gray-900">
                404
            </h1>

            <h2 className="text-2xl font-semibold text-gray-800">
                Page Not Found
            </h2>

            <p className="max-w-md text-gray-500">
                Sorry, the page you are looking for doesn't exist or may have been moved.
            </p>

            <Link
                to="/"
                className="mt-4 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700"
            >
                Back to Home
            </Link>
        </div>
    );
}

export default NotFound;