export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      <div className="max-w-6xl mx-auto py-6 px-4 text-center text-sm text-gray-600">
        <div>© {new Date().getFullYear()} Portfolio. All rights reserved.</div>
        <div className="mt-2">
          <a href="#" className="mx-2 hover:underline">Privacy</a>
          <a href="#" className="mx-2 hover:underline">Terms</a>
          <a href="#" className="mx-2 hover:underline">Contact</a>
        </div>
      </div>
    </footer>
  )
}
