import Head from 'next/head'

export default function Contact(){
  return (
    <>
      <Head>
        <title>Contact — Professional Website</title>
      </Head>
      <main className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
          <h1 className="text-2xl font-bold">Contact</h1>
          <p className="mt-4 text-gray-700">Email: hello@example.com</p>
        </div>
      </main>
    </>
  )
}
