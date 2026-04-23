import Link from 'next/link'

export default function Header(){
  return (
    <header className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-900">YourCompany</Link>
        <nav className="hidden md:flex gap-6 items-center">
          <Link href="/about" className="text-gray-700 hover:text-gray-900">About</Link>
          <Link href="/services" className="text-gray-700 hover:text-gray-900">Services</Link>
          <Link href="/blog" className="text-gray-700 hover:text-gray-900">Blog</Link>
          <Link href="/contact" className="text-indigo-600 font-semibold">Contact</Link>
        </nav>
      </div>
    </header>
  )
}
