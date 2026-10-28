
import { Link } from "react-router-dom";

const Error404Page = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 text-center">
      <h1 className="text-9xl font-bold text-gray-800">
        404
      </h1>

      <h2 className="mt-4 text-3xl font-semibold text-gray-700">
        Page Not Found
      </h2>

      <p className="mt-3 text-gray-500">
        Sorry, the page you are looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default Error404Page;
