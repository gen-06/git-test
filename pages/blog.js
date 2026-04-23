import Head from 'next/head'

export default function Blog(){
  return (
    <>
      <Head>
        <title>Blog — Professional Website</title>
      </Head>
      <main className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
          <h1 className="text-2xl font-bold">Blog</h1>
          <p className="mt-4 text-gray-700">No posts yet. This space will host insights and case studies.</p>
        </div>
      </main>
    </>
  )
}
