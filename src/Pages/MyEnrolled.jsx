import { useEffect } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../Providers/AuthProvider';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import AOS from 'aos';
import 'aos/dist/aos.css';

const MyEnrolled = () => {
  const { user } = useAuth();

  useEffect(() => {
    document.title = 'My Enrolled Courses - SkillSphere';
    AOS.init({ duration: 1000, once: true });
  }, []);

  const { data: enrollments = [], isLoading } = useQuery({
    queryKey: ['myEnrollments', user?.email],
    queryFn: async () => {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/enrollments?studentEmail=${user?.email}`
      );
      return response.data;
    },
    enabled: !!user?.email
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8" data-aos="fade-up">
          My Enrolled Courses
        </h1>

        {enrollments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrollments.map((enrollment, index) => (
              <div
                key={enrollment._id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="card bg-base-200 shadow-xl"
              >
                <figure>
                  <img
                    src={enrollment.course?.image || 'https://i.ibb.co/5GzXgmq/avatar.png'}
                    alt={enrollment.course?.title}
                    className="w-full h-48 object-cover"
                  />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">{enrollment.course?.title}</h2>
                  <p className="text-sm text-base-content/70 line-clamp-2">
                    {enrollment.course?.description}
                  </p>
                  <div className="flex justify-between items-center mt-4">
                    <span className="badge badge-primary">
                      {enrollment.course?.category}
                    </span>
                    <span className="font-bold text-primary">
                      ${enrollment.course?.price}
                    </span>
                  </div>
                  <div className="card-actions justify-end mt-4">
                    <Link
                      to={`/courses/${enrollment.course?._id}`}
                      className="btn btn-primary btn-sm"
                    >
                      Continue Learning
                    </Link>
                  </div>
                  <div className="text-xs text-base-content/60 mt-2">
                    Enrolled on: {new Date(enrollment.enrolledAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12" data-aos="fade-up">
            <p className="text-lg mb-4">You haven't enrolled in any courses yet.</p>
            <Link to="/courses" className="btn btn-primary">
              Browse Courses
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyEnrolled;
