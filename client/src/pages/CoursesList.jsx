import { useState } from "react";
import { Link } from "react-router-dom";

const courses = [
  {
    id: 1,
    title: "AI & Machine Learning",
    category: "Technology",
    description:
      "Master AI concepts and machine learning algorithms with hands-on projects.",
    details:
      "This course covers supervised and unsupervised learning, neural networks, and deep learning with TensorFlow and Scikit-learn.",
  },
  {
    id: 2,
    title: "DevOps Fundamentals",
    category: "Technology",
    description:
      "Understand CI/CD pipelines, Docker, Kubernetes, and modern DevOps tools.",
    details:
      "You’ll learn version control, continuous integration, and cloud automation using AWS and Jenkins.",
  },
  {
    id: 3,
    title: "Digital Marketing Basics",
    category: "Marketing",
    description:
      "Learn SEO, social media marketing, and online advertising strategies.",
    details:
      "Gain practical skills in SEO, social media, email marketing, and analytics.",
  },
  {
    id: 4,
    title: "Professional Business Communication",
    category: "Communication",
    description:
      "Improve your corporate communication, writing, and presentation skills.",
    details:
      "Develop communication strategies for meetings, reports, and presentations.",
  },
];

const CourseList = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Technology", "Marketing", "Communication"];

  const filteredCourses =
    selectedCategory === "All"
      ? courses
      : courses.filter((course) => course.category === selectedCategory);

  return (
    <section className="text-center p-8 bg-gray-50 min-h-screen">
      <h2 className="text-4xl font-extrabold mb-4 text-gray-800">
        Explore Our Courses
      </h2>
      <p className="text-gray-600 mb-8">
        Join thousands of learners worldwide. Access expert-led courses, interactive content, 
        and transform your career with cutting-edge skills.
      </p>

      {/* Category Dropdown */}
      <div className="mb-10">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border rounded-lg px-4 py-2 text-gray-700 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* Course Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {filteredCourses.map((course) => (
          <div
            key={course.id}
            className="bg-gradient-to-b from-purple-500 to-blue-500 text-white rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <h3 className="font-semibold text-lg mb-2">{course.title}</h3>
            <p className="text-sm mb-6">{course.description}</p>

            <Link
              to={`/course/${course.id}`}
              state={{ course }}
              className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg hover:bg-blue-100 transition"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CourseList;
