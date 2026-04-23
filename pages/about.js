import Head from 'next/head'

export default function About(){
  return (
    <>
      <Head>
        <title>About — Professional Website</title>
      </Head>
      <main className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
          <h1 className="text-2xl font-bold">About Us</h1>
          <p className="mt-4 text-gray-700">We are a team of experienced professionals delivering results.</p>
        </div>
      </main>
    </>
  )
}
