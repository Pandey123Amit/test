import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: () => (
    <div className="flex flex-col items-center justify-center mt-20 text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to 📚 BookFinder</h1>
      <p className="text-gray-600 mb-6">
        Find books by title using the Google Books API.
      </p>
      <Link
        to="/search"
        className="bg-blue-600 text-white px-5 py-3 rounded hover:bg-blue-700 transition"
      >
        Start Searching
      </Link>
    </div>
  ),
})
