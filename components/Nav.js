import Link from 'next/link'

export default function Nav() {
  return (
    <nav className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-gray-900">
          LiveHindustan Clone
        </Link>

        <div className="hidden md:flex gap-4 text-sm text-gray-600">
          <span>Home</span>
          <span>Hindi</span>
          <span>City</span>
          <span>Sports</span>
          <span>Entertainment</span>
        </div>
      </div>
    </nav>
  )
}
