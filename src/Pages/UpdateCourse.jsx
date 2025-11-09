import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useAuth } from '../Providers/AuthProvider';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import AOS from 'aos';
import 'aos/dist/aos.css';

const UpdateCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    image: '',
    price: '',
    duration: '',
    category: '',
    description: '',
    isFeatured: false
  });

  useEffect(() => {
    document.title = 'Update Course - SkillSphere';
    AOS.init({ duration: 1000, once: true });
  }, []);

  const { data: course, isLoading } = useQuery({
    queryKey: ['course', id],
    queryFn: async () => {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/courses/${id}`);
      return response.data;
    },
    enabled: !!id
  });

  useEffect(() => {
    if (course) {
      setFormData({
        title: course.title || '',
        image: course.image || '',
        price: course.price?.toString() || '',
        duration: course.duration || '',
        category: course.category || '',
        description: course.description || '',
        isFeatured: course.isFeatured || false
      });
    }
  }, [course]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size should be less than 5MB');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await axios.post(
        `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`,
        formData
      );
      setFormData(prev => ({ ...prev, image: response.data.data.url }));
      toast.success('Image uploaded successfully');
    } catch (error) {
      toast.error('Failed to upload image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const courseData = {
        ...formData,
        price: parseFloat(formData.price)
      };

      await axios.put(`${import.meta.env.VITE_API_URL}/courses/${id}`, courseData);
      toast.success('Course updated successfully!');
      navigate('/dashboard/my-courses');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update course. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    'Web Development',
    'Data Science',
    'UI/UX Design',
    'Mobile Development',
    'Digital Marketing',
    'Graphic Design'
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-4xl font-bold mb-8 text-center" data-aos="fade-up">
          Update Course
        </h1>

        <form onSubmit={handleSubmit} className="card bg-base-200 shadow-xl p-6" data-aos="fade-up">
          <div className="space-y-4">
            <div>
              <label className="label">
                <span className="label-text">Course Title *</span>
              </label>
              <input
                type="text"
                name="title"
                required
                className="input input-bordered w-full"
                placeholder="Enter course title"
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text">Course Image *</span>
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="file-input file-input-bordered w-full"
              />
              {formData.image && (
                <div className="mt-2">
                  <img
                    src={formData.image}
                    alt="Course preview"
                    className="w-32 h-32 object-cover rounded"
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">
                  <span className="label-text">Price ($) *</span>
                </label>
                <input
                  type="number"
                  name="price"
                  required
                  min="0"
                  step="0.01"
                  className="input input-bordered w-full"
                  placeholder="0.00"
                  value={formData.price}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="label">
                  <span className="label-text">Duration *</span>
                </label>
                <input
                  type="text"
                  name="duration"
                  required
                  className="input input-bordered w-full"
                  placeholder="e.g., 10 hours"
                  value={formData.duration}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label className="label">
                <span className="label-text">Category *</span>
              </label>
              <select
                name="category"
                required
                className="select select-bordered w-full"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label">
                <span className="label-text">Description *</span>
              </label>
              <textarea
                name="description"
                required
                className="textarea textarea-bordered w-full h-32"
                placeholder="Enter course description"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text">Featured Course</span>
                <input
                  type="checkbox"
                  name="isFeatured"
                  className="toggle toggle-primary"
                  checked={formData.isFeatured}
                  onChange={handleChange}
                />
              </label>
            </div>

            <div className="card-actions justify-end mt-6">
              <button
                type="button"
                onClick={() => navigate('/dashboard/my-courses')}
                className="btn btn-outline"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Updating...
                  </>
                ) : (
                  'Update Course'
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateCourse;

