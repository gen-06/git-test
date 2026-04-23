import Head from 'next/head'
import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>Your Company — Professional Services</title>
        <meta name="description" content="Professional services: web, design, and strategy." />
      </Head>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />

        <main className="flex-1">
          <section className="bg-white">
            <div className="max-w-6xl mx-auto px-6 py-20 text-center">
              <h1 className="text-5xl font-extrabold text-gray-900">We build product experiences that grow your business</h1>
              <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">Design-led development, measurable outcomes, and a partnership approach to delivering results.</p>
              <div className="mt-8 flex justify-center gap-4">
                <Link href="/contact" className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg shadow hover:bg-indigo-700">Get a quote</Link>
                <Link href="/services" className="inline-block border border-gray-300 px-6 py-3 rounded-lg text-gray-700 hover:bg-gray-100">Our services</Link>
              </div>
            </div>
          </section>

          <section className="max-w-6xl mx-auto px-6 py-16">
            <h2 className="text-2xl font-semibold text-center">How we help</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="p-6 bg-white rounded shadow">
                <h3 className="font-semibold">Strategy & Consulting</h3>
                <p className="mt-2 text-gray-600">Product strategy, roadmap, and go-to-market planning.</p>
              </div>
              <div className="p-6 bg-white rounded shadow">
                <h3 className="font-semibold">Design & UX</h3>
                <p className="mt-2 text-gray-600">Research-driven design and clear interaction models.</p>
              </div>
              <div className="p-6 bg-white rounded shadow">
                <h3 className="font-semibold">Engineering</h3>
                <p className="mt-2 text-gray-600">Modern web apps, performance, and maintainability.</p>
              </div>
            </div>
          </section>

          <section className="bg-gray-100">
            <div className="max-w-4xl mx-auto px-6 py-12 text-center">
              <blockquote className="text-lg italic text-gray-700">“Great partner — helped us redesign and scale our customer-facing product.”</blockquote>
              <cite className="block mt-4 text-sm text-gray-500">— Happy Client, CEO</cite>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  )
}
