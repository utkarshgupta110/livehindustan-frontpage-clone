import Link from 'next/link'
import Image from 'next/image'

export default function Card({ article }) {
  return (
    <Link
      href={`/articles/${article.id}`}
      className="border rounded overflow-hidden hover:shadow-md transition block"
    >
      <div className="relative h-44">
        {article.image ? (
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            style={{ objectFit: 'cover' }}
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            No image
          </div>
        )}
      </div>

      <div className="p-3">
        <h3 className="font-semibold text-lg">{article.title}</h3>
        <p className="text-sm text-gray-600 mt-2">{article.summary}</p>
        <p className="text-xs text-gray-500 mt-2">
          {new Date(article.publishedAt).toISOString().split("T")[0]}
        </p>
      </div>
    </Link>
  )
}
