import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCourses } from "../features/courses/courseSlice";
import { Link } from "react-router-dom";

import technicalIcon from "../assets/technical.png";


export default function CoursesList() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((s) => s.courses);

  const [courseType, setCourseType] = useState("all");

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  // Normalize function (case + punctuation)
  const normalize = (str = "") =>
    str.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim();

  // 📌 Hardcoded list of technical course names
  const technicalCourses = [
    "devops fundamentals",
    "python full stack development master program",
    "ruby and ruby on rails web development",
    "cloud computing master program",
    "software testing master program",
    "c# for beginners master program",
    "sharepoint for beginners master program",
    "ai and digital skills",
    "power bi for beginners program",

  ].map(normalize);

  // 📌 Hardcoded list of non-technical course names
  const nonTechnicalCourses = [
    "employability skills",
    "english for professional communication",
    "accounting fundamentals and practices",
  ].map(normalize);

  // FILTER LOGIC
  const filteredItems =
    courseType === "all"
      ? items
      : items.filter((course) => {
          const title = normalize(course.title);

          if (courseType === "technical") {
            return technicalCourses.includes(title);
          }
          if (courseType === "non-technical") {
            return nonTechnicalCourses.includes(title);
          }
          return true;
        });

 const renderIcon = (type) => {
  if (type === "technical")
    return <img src={technicalIcon} alt="tech" className="w-24 h-24" />; 

  if (type === "non-technical")
    return "🎓";

  return "📖";
};

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* FILTER BUTTONS */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => setCourseType("all")}
            className={`px-6 py-2 rounded-full font-semibold shadow-md ${
              courseType === "all"
                ? "bg-blue-600 text-white"
                : "bg-white border text-gray-700"
            }`}
          >
            All Courses
          </button>

          <button
            onClick={() => setCourseType("technical")}
            className={`px-6 py-2 rounded-full font-semibold shadow-md flex items-center gap-2 ${
              courseType === "technical"
                ? "bg-purple-600 text-white"
                : "bg-white border text-gray-700"
            }`}
          >
            <img src={technicalIcon} alt="tech" className="w-6 h-6" />
            Technical
          </button>

          <button
            onClick={() => setCourseType("non-technical")}
            className={`px-6 py-2 rounded-full font-semibold shadow-md flex items-center gap-2 ${
              courseType === "non-technical"
                ? "bg-pink-600 text-white"
                : "bg-white border text-gray-700"
            }`}
          >
            🎓 Non-Technical
          </button>
        </div>

        {/* COURSE GRID */}
        {!loading && filteredItems.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                Available Courses{" "}
                <span className="text-blue-600">({filteredItems.length})</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((c) => (
                <Link
                  key={c._id}
                  to={`/courses/${c._id}`}
                  className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all transform hover:scale-[1.03] overflow-hidden border-2 hover:border-blue-500"
                >
                  <div className="relative h-56 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center">
                    <div className="text-white text-8xl">{renderIcon(c.categoryType)}</div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-blue-600">
                      {c.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-5 line-clamp-3">
                      {c.description}
                    </p>
                    <div className="pt-4 border-t border-gray-100">
                      <span className="text-blue-600 font-bold">Explore Course →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
