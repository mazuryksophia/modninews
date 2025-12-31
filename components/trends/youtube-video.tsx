interface YouTubeVideoProps {
  videoId: string
  title: string
  className?: string
}

export function YouTubeVideo({ videoId, title, className = "" }: YouTubeVideoProps) {
  return (
    <section className={className}>
      <h2 className="text-3xl font-bold mb-6">Огляд трендів від експертів</h2>
      <div className="aspect-video bg-muted">
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
      </div>
    </section>
  )
}

