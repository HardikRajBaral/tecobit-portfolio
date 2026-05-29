import { useState } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40 ">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex flex-col items-center justify-center md:items-start md:justify-start">
            <h1 className="text-2xl font-extrabold">Portfolio</h1>
            <p className="hidden md:inline text-sm text-gray-500">Small moto</p>
          </div>

          <nav className="hidden md:flex items-center space-x-6 text-gray-700">
            <a href="#home" className="px-3 py-2 rounded hover:bg-gray-100">Home</a>
            <a href="#about" className="px-3 py-2 rounded hover:bg-gray-100">About</a>
            <a href="#gallery" className="px-3 py-2 rounded hover:bg-gray-100">Gallery</a>
            <a href="#media" className="px-3 py-2 rounded hover:bg-gray-100">Media</a>
            <a href="#contact" className="px-3 py-2 rounded hover:bg-gray-100">Contact</a>
          </nav>

          <div className="md:hidden">
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 pt-4 pb-6 space-y-3">
            <a href="#home" className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-50">Home</a>
            <a href="#about" className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-50">About</a>
            <a href="#gallery" className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-50">Gallery</a>
            <a href="#media" className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-50">Media</a>
            <a href="#contact" className="block rounded px-3 py-2 bg-indigo-600 text-white text-center">Contact</a>
          </div>
        </div>
      )}
    </header>
  )
}
