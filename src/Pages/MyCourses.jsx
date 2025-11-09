import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../Providers/AuthProvider';
import axios from 'axios';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import AOS from 'aos';
import 'aos/dist/aos.css';

const MyCourses = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  useEffect(() => {
    document.title = 'My Courses - SkillSphere';
    AOS.init({ duration: 1000, once: true });
  }, []);

  const { data: courses = [], isLoading } = useQuery({
    queryKey: ['myCourses', user?.email],
    queryFn: async () => {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/courses?instructorEmail=${user?.email}`
      );
      return response.data;
    },
    enabled: !!user?.email
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await axios.delete(`${import.meta.env.VITE_API_URL}/courses/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['myCourses']);
      toast.success('Course deleted successfully');
    },
    onError: () => {
      toast.error('Failed to delete course');
    }
  });

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      deleteMutation.mutate(id);
    }
  };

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
        <div className="flex justify-between items-center mb-8" data-aos="fade-up">
          <h1 className="text-4xl font-bold">My Courses</h1>
          <Link to="/dashboard/add-course" className="btn btn-primary">
            Add New Course
          </Link>
        </div>

        {courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) => (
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
                    <span className="font-bold text-primary">${course.price}</span>
                  </div>
                  <div className="card-actions justify-end gap-2 mt-4">
                    <Link
                      to={`/courses/${course._id}`}
                      className="btn btn-sm btn-outline"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => navigate(`/dashboard/update-course/${course._id}`)}
                      className="btn btn-sm btn-primary"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDelete(course._id)}
                      className="btn btn-sm btn-error"
                      disabled={deleteMutation.isPending}
                    >
                      {deleteMutation.isPending ? (
                        <span className="loading loading-spinner loading-xs"></span>
                      ) : (
                        'Delete'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12" data-aos="fade-up">
            <p className="text-lg mb-4">You haven't added any courses yet.</p>
            <Link to="/dashboard/add-course" className="btn btn-primary">
              Add Your First Course
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCourses;
