import fs from 'fs'
import path from 'path'
import Head from 'next/head'
import Image from 'next/image'
import Layout from '../../components/Layout'

export default function Article({ article }) {
  if (!article) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-semibold">Article not found</h2>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <Head>
        <title>{article.title} — LiveHindustan Clone</title>
        <meta name="description" content={article.summary || "News article"} />

        <script
          key="jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NewsArticle",
              "headline": article.title,
              "image": article.image ? [article.image] : [],
              "datePublished": article.publishedAt,
              "articleBody": article.content || ""
            })
          }}
        />
      </Head>

      <div className="max-w-4xl mx-auto px-4 py-8">

        <h1 className="text-3xl font-bold">{article.title}</h1>

        <p className="text-sm text-gray-500 mt-2">
          {article.publishedAt} • {article.category}
        </p>

        <div className="mt-6 relative w-full h-64 md:h-96 rounded overflow-hidden">
          {article.image ? (
            <Image
              src={article.image}
              alt={article.title}
              fill
              sizes="(min-width: 768px) 80vw, 100vw"
              style={{ objectFit: 'cover' }}
            />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              No image available
            </div>
          )}
        </div>

        <div className="prose max-w-none mt-6">
          <p>{article.content || "No content available."}</p>
        </div>

      </div>
    </Layout>
  )
}

export async function getStaticPaths() {
  const filePath = path.join(process.cwd(), 'data', 'articles.json')
  const json = fs.readFileSync(filePath, 'utf-8')
  const articles = JSON.parse(json)

  const paths = articles.map(a => ({
    params: { id: a.id }
  }))

  return { paths, fallback: 'blocking' }
}

export async function getStaticProps({ params }) {
  const filePath = path.join(process.cwd(), 'data', 'articles.json')
  const json = fs.readFileSync(filePath, 'utf-8')
  const articles = JSON.parse(json)

  const article = articles.find(a => a.id === params.id) || null

  if (article) {
    article.publishedAt = new Date(article.publishedAt).toISOString().split("T")[0]
  }

  return {
    props: { article },
    revalidate: 60
  }
}
