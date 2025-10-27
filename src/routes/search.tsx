import { createFileRoute } from '@tanstack/react-router'
import React, { useState, useEffect, useRef } from 'react'

export const Route = createFileRoute('/search')({
  component: SearchBooks,
})

function SearchBooks() {
  const [query, setQuery] = useState('')
  const [books, setBooks] = useState<any[]>([])
  const [selectedBook, setSelectedBook] = useState<any>(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(false)
  const observerRef = useRef<HTMLDivElement | null>(null)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    setPage(1)
    setBooks([])
    fetchBooks(query, 1)
  }

  // 🔍 Fetch books from OpenLibrary API
  const fetchBooks = async (searchTerm: string, pageNum: number) => {
    setLoading(true)
    const res = await fetch(
      `https://openlibrary.org/search.json?title=${encodeURIComponent(searchTerm)}&page=${pageNum}`
    )
    const data = await res.json()
    const newBooks = data.docs || []

    setBooks((prev) => (pageNum === 1 ? newBooks : [...prev, ...newBooks]))
    setHasMore(newBooks.length > 0)
    setLoading(false)
  }

  // 📡 Infinite Scroll via Intersection Observer
  useEffect(() => {
    if (!hasMore || loading) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setPage((prev) => prev + 1)
        }
      },
      { threshold: 1 }
    )
    if (observerRef.current) observer.observe(observerRef.current)
    return () => observer.disconnect()
  }, [hasMore, loading])

  // 👀 Fetch more when page changes
  useEffect(() => {
    if (page > 1) fetchBooks(query, page)
  }, [page])

  return (
    <div className="p-6">
      {/* 🔍 Search Bar */}
      <form onSubmit={handleSearch} className="mb-8 flex justify-center">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for books..."
          className="border p-2 w-80 rounded-l"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-r">
          Search
        </button>
      </form>

      {/* 📚 Book List */}
      <div className="flex flex-col space-y-3 max-w-2xl mx-auto">
        {books.map((book, i) => (
          <div
            key={i}
            onClick={() => setSelectedBook(book)}
            className="cursor-pointer border rounded-lg p-4 shadow-sm hover:shadow-md bg-white transition"
          >
            <h3 className="font-semibold text-lg">{book.title}</h3>
            <p className="text-sm text-gray-600">
              {book.author_name?.[0] || 'Unknown Author'}
            </p>
            <p className="text-xs text-gray-500">
              {book.first_publish_year ? `First Published: ${book.first_publish_year}` : ''}
            </p>
          </div>
        ))}

        {/* 👇 Infinite Scroll Trigger */}
        {books.length > 0 && (
          <div ref={observerRef} className="h-10 flex justify-center items-center text-gray-500">
            {loading ? 'Loading more books...' : hasMore ? 'Scroll to load more' : 'No more results'}
          </div>
        )}
      </div>

      {/* 🪟 Modal for Book Details */}
      {selectedBook && (
        <div
          className="fixed inset-0  bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="bg-white p-6 rounded-xl shadow-xl w-96 max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedBook(null)}
              className="float-right text-gray-500 hover:text-gray-800"
            >
              ✕
            </button>

            <h2 className="text-xl font-bold mb-2">{selectedBook.title}</h2>
            <p className="text-gray-600 mb-2">
              <strong>Author:</strong> {selectedBook.author_name?.join(', ') || 'Unknown'}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>First Published:</strong> {selectedBook.first_publish_year || 'N/A'}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Publisher:</strong> {selectedBook.publisher?.slice(0, 3).join(', ') || 'N/A'}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Language:</strong> {selectedBook.language?.join(', ') || 'N/A'}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Edition Count:</strong> {selectedBook.edition_count || 'N/A'}
            </p>

            {selectedBook.cover_i && (
              <img
                src={`https://covers.openlibrary.org/b/id/${selectedBook.cover_i}-L.jpg`}
                alt={selectedBook.title}
                className="mt-4 rounded-lg shadow"
              />
            )}
          </div>
        </div>
      )}
    </div>
  )
}
