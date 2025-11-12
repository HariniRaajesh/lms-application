import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCourses } from '../features/courses/courseSlice'
import { Link } from 'react-router-dom'

export default function AllCourses() {
  const dispatch = useDispatch()
  const { items, loading, error } = useSelector(s => s.courses)

  useEffect(() => {
    dispatch(fetchCourses())
  }, [dispatch])

  return (
    <div className="bg-gradient-to-br from-white via-blue-50 to-purple-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-3">
            All Available Courses
          </h1>
          <p className="text-gray-600 text-lg">Explore all courses and start your learning journey.</p>
        </div>

        {loading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600 border-b-4 mb-4 mx-auto"></div>
            <p className="text-gray-500 text-lg">Loading courses...</p>
          </div>
        ) : error ? (
          <div className="text-center text-red-600 font-medium">{error}</div>
        ) : items.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl shadow-lg border border-gray-200">
            <div className="text-7xl mb-6">📘</div>
            <h2 className="text-2xl font-semibold mb-2">No Courses Found</h2>
            <p className="text-gray-600">New courses will be added soon. Stay tuned!</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {items.map((c) => (
              <Link
                key={c._id}
                to={`/courses/${c._id}`}
                className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition transform hover:scale-[1.02] overflow-hidden border border-transparent hover:border-blue-500"
              >
                <div className="h-48 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-white text-6xl">
                  📖
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-gray-800 group-hover:text-blue-600 transition">
                    {c.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{c.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>👨‍🏫 {c.instructor?.name || 'Unknown'}</span>
                    <span>👥 {c.students?.length || 0} Students</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
