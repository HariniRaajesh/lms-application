import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { enrollInCourse, fetchCourse } from '../features/courses/courseSlice';

export default function CourseDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { current, loading, error } = useSelector((s) => s.courses);
  const { user, token } = useSelector((s) => s.auth);

  useEffect(() => { dispatch(fetchCourse(id)) }, [dispatch, id]);

  const enroll = async () => {
    if (!token) return navigate('/login');
    const res = await dispatch(enrollInCourse(id));
    if (res.meta.requestStatus === 'fulfilled') {
      alert('Enrolled!');
    }
  };

  const isEnrolled = current?.students?.includes(user?.id);
  const canManage = user && (user.role === 'admin' || current?.instructor?._id === user.id);

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {loading && <p className="text-center py-20">Loading course details...</p>}
        {error && <p className="text-center py-20 text-red-500">{error}</p>}

        {current && (
          <div>
            {/* Course Header */}
            <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl p-8 md:p-12 text-white mb-8 shadow-2xl">
              <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-6">
                <div className="flex-1">
                  {/* Category Badge */}
                  <div className="inline-block bg-white bg-opacity-20 px-4 py-1 rounded-full text-sm font-medium mb-4">
                    {current.category}
                  </div>

                  <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{current.title}</h1>
                  <p className="text-blue-100 text-lg mb-6 leading-relaxed">{current.description}</p>

                  <div className="flex flex-wrap items-center gap-6 text-sm">
                    <div className="flex items-center gap-2 bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                      <div className="w-8 h-8 bg-white bg-opacity-30 rounded-full flex items-center justify-center">
                        👨‍🏫
                      </div>
                      <span className="font-medium">{current.instructor?.name || 'Unknown'}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                      <div className="w-8 h-8 bg-white bg-opacity-30 rounded-full flex items-center justify-center">
                        👥
                      </div>
                      <span className="font-medium">{current.students?.length || 0} students enrolled</span>
                    </div>
                  </div>
                </div>

                {canManage && (
                  <Link
                    to={`/courses/${id}/manage`}
                    className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:shadow-2xl transition-all transform hover:scale-105 flex items-center gap-2"
                  >
                    Manage Course
                  </Link>
                )}
              </div>

              {!isEnrolled && user?.role === 'student' && (
                <button
                  className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:shadow-2xl transition-all transform hover:scale-105 flex items-center gap-3 text-lg"
                  onClick={enroll}
                >
                  Enroll in this Course
                </button>
              )}
              {!token && (
                <Link
                  to="/login"
                  className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:shadow-2xl transition-all transform hover:scale-105 inline-flex items-center gap-3 text-lg"
                >
                  Login to Enroll
                </Link>
              )}
              {isEnrolled && (
                <div className="bg-green-500 bg-opacity-30 border-2 border-green-300 px-6 py-3 rounded-xl inline-flex items-center gap-2 font-semibold">
                  You are enrolled in this course
                </div>
              )}
            </div>

            {/* Course Content */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Content</h2>
              <p className="text-gray-600 mb-6">Access all course materials and resources</p>
            </div>

            {/* Course Content Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                to={`/courses/${id}/lectures`}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-2 border-transparent hover:border-blue-500"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    🎥
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600 transition-colors">Lectures</h3>
                  <p className="text-gray-600 text-sm mb-4">Watch video lectures and learn at your own pace</p>
                  <span className="text-blue-600 font-semibold group-hover:text-purple-600 transition-colors flex items-center gap-2">
                    Start Learning →
                  </span>
                </div>
              </Link>

              <Link
                to={`/courses/${id}/assignments`}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-2 border-transparent hover:border-purple-500"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    📝
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-purple-600 transition-colors">Assignments</h3>
                  <p className="text-gray-600 text-sm mb-4">Complete assignments and test your knowledge</p>
                  <span className="text-purple-600 font-semibold group-hover:text-pink-600 transition-colors flex items-center gap-2">
                    View Tasks →
                  </span>
                </div>
              </Link>

              <Link
                to={`/courses/${id}/chat`}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-2 border-transparent hover:border-pink-500"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    💬
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-pink-600 transition-colors">Chat</h3>
                  <p className="text-gray-600 text-sm mb-4">Discuss with peers and instructors</p>
                  <span className="text-pink-600 font-semibold group-hover:text-red-600 transition-colors flex items-center gap-2">
                    Join Discussion →
                  </span>
                </div>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
