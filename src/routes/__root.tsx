import { createRootRoute, Outlet, Link } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-gray-100 text-gray-900 flex flex-col">
      <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">BookFinder</Link>
        <Link to="/search" className="hover:underline">Search Books</Link>
      </header>

      <main className="flex-1 p-6">
        <Outlet />
      </main>

      <footer className="bg-gray-200 text-center p-3 text-sm">
        © 2025 BookFinder by TanStack Start 🚀
      </footer>
    </div>
  ),
})
