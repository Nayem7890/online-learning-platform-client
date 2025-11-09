import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../Providers/AuthProvider';
import toast from 'react-hot-toast';
import AOS from 'aos';
import 'aos/dist/aos.css';

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const { data: course, isLoading, error } = useQuery({
    queryKey: ['course', id],
    queryFn: async () => {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/courses/${id}`);
      return response.data;
    }
  });

  useEffect(() => {
    if (course) {
      document.title = `${course.title} - SkillSphere`;
    }
  }, [course]);

  const handleEnroll = async () => {
    if (!user) {
      toast.error('Please login to enroll');
      navigate('/login');
      return;
    }

    setEnrolling(true);
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/enrollments`, {
        courseId: id,
        studentEmail: user.email,
        studentName: user.displayName,
        studentPhoto: user.photoURL
      });
      toast.success('Successfully enrolled in the course!');
    } catch (error) {
      if (error.response?.status === 409) {
        toast.error('You are already enrolled in this course');
      } else {
        toast.error('Failed to enroll. Please try again.');
      }
    } finally {
      setEnrolling(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="alert alert-error">
          <span>Course not found or error loading course details.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2" data-aos="fade-right">
            <div className="card bg-base-200 shadow-xl">
              <figure>
                <img
                  src={course.image || 'https://i.ibb.co/5GzXgmq/avatar.png'}
                  alt={course.title}
                  className="w-full h-96 object-cover"
                />
              </figure>
              <div className="card-body">
                <h1 className="card-title text-3xl">{course.title}</h1>
                <div className="flex flex-wrap gap-2 my-4">
                  <span className="badge badge-primary badge-lg">{course.category}</span>
                  {course.isFeatured && (
                    <span className="badge badge-secondary badge-lg">Featured</span>
                  )}
                </div>
                <p className="text-base-content/80 leading-relaxed">
                  {course.description}
                </p>
                <div className="divider"></div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-base-content/70">Duration</p>
                    <p className="font-semibold">{course.duration}</p>
                  </div>
                  <div>
                    <p className="text-sm text-base-content/70">Instructor</p>
                    <p className="font-semibold">{course.instructorName || 'N/A'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1" data-aos="fade-left">
            <div className="card bg-base-200 shadow-xl sticky top-4">
              <div className="card-body">
                <h2 className="card-title">Course Information</h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-3xl font-bold text-primary">${course.price}</p>
                    <p className="text-sm text-base-content/70">One-time payment</p>
                  </div>
                  <div className="divider"></div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-base-content/70">Category:</span>
                      <span className="font-semibold">{course.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-base-content/70">Duration:</span>
                      <span className="font-semibold">{course.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-base-content/70">Instructor:</span>
                      <span className="font-semibold">{course.instructorName || 'N/A'}</span>
                    </div>
                  </div>
                  <div className="card-actions mt-6">
                    <button
                      onClick={handleEnroll}
                      disabled={enrolling}
                      className="btn btn-primary w-full"
                    >
                      {enrolling ? (
                        <>
                          <span className="loading loading-spinner loading-sm"></span>
                          Enrolling...
                        </>
                      ) : (
                        'Enroll Now'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
