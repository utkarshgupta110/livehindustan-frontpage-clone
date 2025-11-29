import Link from 'next/link'
import Image from 'next/image'

export default function Hero({ article }) {
  if (!article) return null;

  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">

        <Link href={`/articles/${article.id}`} className="block md:col-span-2">
          <div className="relative w-full h-64 md:h-96 rounded overflow-hidden">
            {article.image ? (
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(min-width: 768px) 70vw, 100vw"
                style={{ objectFit: 'cover' }}
              />
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                No image
              </div>
            )}
          </div>

          <h2 className="mt-3 text-2xl md:text-3xl font-bold">{article.title}</h2>
          <p className="text-gray-600 mt-2">{article.summary}</p>
        </Link>

        <div className="space-y-4">
          <div className="p-3 border rounded">
            <h4 className="font-semibold">Highlights</h4>
            <p className="text-sm text-gray-600 mt-2">{article.summary}</p>
          </div>

          <div className="p-3 border rounded">
            <h4 className="font-semibold">Category</h4>
            <p className="text-sm text-gray-600 mt-2">{article.category}</p>
          </div>
        </div>

      </div>
    </section>
  )
}
