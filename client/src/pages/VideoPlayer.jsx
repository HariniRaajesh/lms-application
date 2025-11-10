import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Layout from '../components/Layout'

export default function VideoPlayer() {
  const { id, lectureId } = useParams()
  const { byCourseId } = useSelector((s)=> s.lectures)
  const lecture = useMemo(()=> (byCourseId[id] || []).find(l=> l._id === lectureId), [byCourseId, id, lectureId])

  if (!lecture) return <Layout><div className="max-w-4xl mx-auto">Lecture not found. Open course lectures first.</div></Layout>

  // ✅ Convert YouTube link to embeddable format
  const getYouTubeEmbedUrl = (url) => {
    if (!url) return null
    // Handles both youtu.be and youtube.com/watch?v= formats
    let videoId = ''
    if (url.includes('youtu.be')) {
      videoId = url.split('youtu.be/')[1].split('?')[0]
    } else if (url.includes('watch?v=')) {
      videoId = url.split('watch?v=')[1].split('&')[0]
    }
    return `https://www.youtube.com/embed/${videoId}`
  }

  const isYouTube = lecture.videoUrl?.includes('youtube.com') || lecture.videoUrl?.includes('youtu.be')
  const embedUrl = isYouTube ? getYouTubeEmbedUrl(lecture.videoUrl) : null

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-xl font-bold mb-2">{lecture.title}</h2>
        {lecture.description && <p className="mb-4 text-slate-700">{lecture.description}</p>}

        {isYouTube ? (
          <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src={embedUrl}
              title={lecture.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ) : (
          <video src={lecture.videoUrl} controls className="w-full border rounded" />
        )}
      </div>
    </Layout>
  )
}
