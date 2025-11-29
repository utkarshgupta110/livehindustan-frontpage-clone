import fs from 'fs'
import path from 'path'
import Head from 'next/head'
import Layout from '../components/Layout'
import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Home({ articles }) {
  const top = articles?.[0] || null;
  const rest = articles?.slice(1) || [];

  return (
    <Layout>
      <Head>
        <title>LiveHindustan Clone - Home</title>
        <meta name="description" content="A simple clone front page built with Next.js for assignment." />
      </Head>

      <div className="bg-gray-50 min-h-screen">

        <Hero article={top} />

        <section className="max-w-6xl mx-auto px-4 py-6">
          <h3 className="font-bold text-xl mb-4">Latest News</h3>

          {rest.length === 0 ? (
            <p>No news available.</p>
          ) : (
            <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
              {rest.map(a => (
                <Card key={a.id} article={a} />
              ))}
            </div>
          )}
        </section>

      </div>
    </Layout>
  )
}

export async function getStaticProps() {
  const filePath = path.join(process.cwd(), 'data', 'articles.json')
  const json = fs.readFileSync(filePath, 'utf-8')
  const articles = JSON.parse(json)

  // Ensure ISO dates for safe hydration
  const fixedArticles = articles.map(a => ({
    ...a,
    publishedAt: new Date(a.publishedAt).toISOString().split("T")[0]
  }));

  fixedArticles.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))

  return {
    props: { articles: fixedArticles },
    revalidate: 60
  }
}
