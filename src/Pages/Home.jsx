import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import axios from 'axios';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Home = () => {
  const [popularCourses, setPopularCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Home - SkillSphere';
    AOS.init({ duration: 1000, once: true });

    const fetchPopularCourses = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/courses?limit=6&isFeatured=true`);
        setPopularCourses(response.data);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPopularCourses();
  }, []);

  const topInstructors = [
    {
      name: 'Dr. Sarah Johnson',
      expertise: 'Web Development',
      image: 'https://i.ibb.co/5GzXgmq/avatar.png',
      students: 5000
    },
    {
      name: 'Prof. Michael Chen',
      expertise: 'Data Science',
      image: 'https://i.ibb.co/5GzXgmq/avatar.png',
      students: 4500
    },
    {
      name: 'Dr. Emily Rodriguez',
      expertise: 'UI/UX Design',
      image: 'https://i.ibb.co/5GzXgmq/avatar.png',
      students: 3800
    },
    {
      name: 'Mr. David Kim',
      expertise: 'Mobile Development',
      image: 'https://i.ibb.co/5GzXgmq/avatar.png',
      students: 3200
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="hero min-h-[70vh] bg-gradient-to-r from-primary to-secondary text-primary-content"
      >
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mb-5 text-5xl font-bold"
            >
              Welcome to SkillSphere
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mb-5 text-lg"
            >
              Unlock your potential with expert-led courses. Learn from industry professionals
              and advance your career with our comprehensive learning platform.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Link to="/courses" className="btn btn-lg btn-accent">
                Explore Courses
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Popular Courses Section */}
      <section className="py-16 bg-base-100">
        <div className="container mx-auto px-4">
          <motion.div
            data-aos="fade-up"
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Popular Courses</h2>
            <p className="text-lg text-base-content/70">
              Discover our most popular courses taught by expert instructors
            </p>
          </motion.div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <span className="loading loading-spinner loading-lg"></span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularCourses.length > 0 ? (
                popularCourses.map((course, index) => (
                  <motion.div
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
                        <span className="font-bold text-primary">${course.price}</span>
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
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <p className="text-lg">No featured courses available yet.</p>
                </div>
              )}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/courses" className="btn btn-outline btn-lg">
              View All Courses
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-base-200">
        <div className="container mx-auto px-4">
          <motion.div
            data-aos="fade-up"
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-lg text-base-content/70">
              Experience the best in online learning
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '🎓',
                title: 'Expert Instructors',
                description: 'Learn from industry professionals with years of experience'
              },
              {
                icon: '📚',
                title: 'Comprehensive Courses',
                description: 'Access a wide range of courses covering various topics'
              },
              {
                icon: '⏱️',
                title: 'Flexible Learning',
                description: 'Learn at your own pace, anytime and anywhere'
              },
              {
                icon: '💼',
                title: 'Career Growth',
                description: 'Boost your career with skills that employers value'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                data-aos="zoom-in"
                data-aos-delay={index * 100}
                className="card bg-base-100 shadow-lg p-6 text-center"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-base-content/70">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Instructors Section */}
      <section className="py-16 bg-base-100">
        <div className="container mx-auto px-4">
          <motion.div
            data-aos="fade-up"
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Top Instructors</h2>
            <p className="text-lg text-base-content/70">
              Meet our world-class instructors
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topInstructors.map((instructor, index) => (
              <motion.div
                key={index}
                data-aos="flip-left"
                data-aos-delay={index * 100}
                className="card bg-base-200 shadow-xl"
              >
                <figure className="px-6 pt-6">
                  <div className="avatar">
                    <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                      <img src={instructor.image} alt={instructor.name} />
                    </div>
                  </div>
                </figure>
                <div className="card-body items-center text-center">
                  <h2 className="card-title">{instructor.name}</h2>
                  <p className="text-primary font-semibold">{instructor.expertise}</p>
                  <p className="text-sm text-base-content/70">
                    {instructor.students.toLocaleString()}+ Students
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
