import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import AOS from 'aos';
import 'aos/dist/aos.css';

const AllCourses = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    document.title = 'All Courses - SkillSphere';
    AOS.init({ duration: 1000, once: true });
  }, []);

  const { data: courses = [], isLoading, error } = useQuery({
    queryKey: ['courses', selectedCategory],
    queryFn: async () => {
      const url = selectedCategory === 'all'
        ? `${import.meta.env.VITE_API_URL}/courses`
        : `${import.meta.env.VITE_API_URL}/courses?category=${selectedCategory}`;
      const response = await axios.get(url);
      return response.data;
    }
  });

  const categories = ['all', 'Web Development', 'Data Science', 'UI/UX Design', 'Mobile Development', 'Digital Marketing', 'Graphic Design'];

  const filteredCourses = selectedCategory === 'all'
    ? courses
    : courses.filter(course => course.category === selectedCategory);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="alert alert-error">
          <span>Error loading courses. Please try again later.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8 text-center" data-aos="fade-up">
          All Courses
        </h1>

        {/* Filter Section */}
        <div className="mb-8" data-aos="fade-up">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`btn ${
                  selectedCategory === category
                    ? 'btn-primary'
                    : 'btn-outline'
                } capitalize`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course, index) => (
              <div
                key={course._id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="card bg-base-200 shadow-xl"
              >
                <figure>
                  <img
                    src={course.image || 'https://i.ibb.co/5GzXgmq/avatar.png'}
                    alt={course.title}
                    className="w-full h-48 object-cover"
                  />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">{course.title}</h2>
                  <p className="text-sm text-base-content/70 line-clamp-2">
                    {course.description}
                  </p>
                  <div className="flex justify-between items-center mt-4">
                    <span className="badge badge-primary">{course.category}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">Duration: {course.duration}</span>
                      <span className="font-bold text-primary">${course.price}</span>
                    </div>
                  </div>
                  <div className="card-actions justify-end mt-4">
                    <Link
                      to={`/courses/${course._id}`}
                      className="btn btn-primary btn-sm"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg">No courses found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllCourses;
