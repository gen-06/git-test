import Head from 'next/head'

export default function Services(){
  return (
    <>
      <Head>
        <title>Services — Professional Website</title>
      </Head>
      <main className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-4xl mx-auto grid gap-6 md:grid-cols-2">
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-semibold">Web Development</h2>
            <p className="mt-2 text-gray-600">Modern, performant websites and apps.</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-semibold">Design & Branding</h2>
            <p className="mt-2 text-gray-600">Clean visual identity and UX design.</p>
          </div>
        </div>
      </main>
    </>
  )
}
