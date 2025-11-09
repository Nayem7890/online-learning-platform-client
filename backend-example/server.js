const express = require('express')
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config();

const app = express()
const port = process.env.PORT || 3000

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'https://your-frontend-domain.com'],
  credentials: true
}));
app.use(express.json())

// MongoDB Connection
const uri = process.env.MONGODB_URI || "mongodb+srv://online-learning-platform:TPj79a6bReYKbaj9@cluster0.9puxf5x.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

// Helper function to transform course from DB format to API format
function transformCourse(course) {
  if (!course) return null;
  
  return {
    _id: course._id,
    title: course.title,
    image: course.imageUrl || course.image || '',
    price: course.price,
    duration: typeof course.duration === 'number' ? `${course.duration} hours` : course.duration,
    category: course.category,
    description: course.description,
    isFeatured: course.isFeatured || false,
    instructorName: course.instructor?.name || course.instructorName || '',
    instructorEmail: course.instructor?.email || course.instructorEmail || '',
    instructorPhoto: course.instructor?.photo || course.instructorPhoto || '',
    createdAt: course.createdAt || new Date().toISOString(),
    updatedAt: course.updatedAt || new Date().toISOString()
  };
}

// Helper function to transform API format to DB format
function transformCourseForDB(courseData) {
  return {
    title: courseData.title,
    imageUrl: courseData.image,
    price: courseData.price,
    duration: typeof courseData.duration === 'string' 
      ? parseInt(courseData.duration) || courseData.duration 
      : courseData.duration,
    category: courseData.category,
    description: courseData.description,
    isFeatured: courseData.isFeatured || false,
    instructor: {
      name: courseData.instructorName || '',
      email: courseData.instructorEmail || '',
      photo: courseData.instructorPhoto || ''
    },
    rating: courseData.rating || { average: 0, count: 0 },
    createdAt: courseData.createdAt || new Date(),
    updatedAt: new Date()
  };
}

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB!");

    const db = client.db("course-db");
    const courseCollection = db.collection("courses");
    const enrollmentCollection = db.collection("enrollments");

    // Create indexes for better performance
    await enrollmentCollection.createIndex({ courseId: 1, studentEmail: 1 }, { unique: true });

    // ==================== COURSE ROUTES ====================

    // GET /api/courses - Get all courses with optional filters
    app.get("/api/courses", async (req, res) => {
      try {
        const { limit, isFeatured, category, instructorEmail } = req.query;
        const query = {};

        if (isFeatured === 'true') {
          query.isFeatured = true;
        }
        if (category) {
          query.category = category;
        }
        if (instructorEmail) {
          query.$or = [
            { 'instructor.email': instructorEmail },
            { instructorEmail: instructorEmail }
          ];
        }

        let cursor = courseCollection.find(query).sort({ createdAt: -1 });

        if (limit) {
          cursor = cursor.limit(parseInt(limit));
        }

        const courses = await cursor.toArray();
        const transformedCourses = courses.map(transformCourse);
        res.json(transformedCourses);
      } catch (error) {
        console.error('Error fetching courses:', error);
        res.status(500).json({ message: error.message });
      }
    });

    // GET /api/courses/:id - Get single course
    app.get("/api/courses/:id", async (req, res) => {
      try {
        const { id } = req.params;
        
        if (!ObjectId.isValid(id)) {
          return res.status(400).json({ message: 'Invalid course ID' });
        }

        const course = await courseCollection.findOne({ _id: new ObjectId(id) });
        
        if (!course) {
          return res.status(404).json({ message: 'Course not found' });
        }

        const transformedCourse = transformCourse(course);
        res.json(transformedCourse);
      } catch (error) {
        console.error('Error fetching course:', error);
        res.status(500).json({ message: error.message });
      }
    });

    // POST /api/courses - Create new course
    app.post("/api/courses", async (req, res) => {
      try {
        const courseData = transformCourseForDB(req.body);
        const result = await courseCollection.insertOne(courseData);
        
        const newCourse = await courseCollection.findOne({ _id: result.insertedId });
        const transformedCourse = transformCourse(newCourse);
        
        res.status(201).json(transformedCourse);
      } catch (error) {
        console.error('Error creating course:', error);
        res.status(400).json({ message: error.message });
      }
    });

    // PUT /api/courses/:id - Update course
    app.put("/api/courses/:id", async (req, res) => {
      try {
        const { id } = req.params;
        
        if (!ObjectId.isValid(id)) {
          return res.status(400).json({ message: 'Invalid course ID' });
        }

        const updateData = { ...req.body };
        // Transform only the fields that are being updated
        const dbUpdateData = {
          updatedAt: new Date()
        };

        if (updateData.title !== undefined) dbUpdateData.title = updateData.title;
        if (updateData.image !== undefined) dbUpdateData.imageUrl = updateData.image;
        if (updateData.price !== undefined) dbUpdateData.price = updateData.price;
        if (updateData.duration !== undefined) {
          dbUpdateData.duration = typeof updateData.duration === 'string' 
            ? parseInt(updateData.duration) || updateData.duration 
            : updateData.duration;
        }
        if (updateData.category !== undefined) dbUpdateData.category = updateData.category;
        if (updateData.description !== undefined) dbUpdateData.description = updateData.description;
        if (updateData.isFeatured !== undefined) dbUpdateData.isFeatured = updateData.isFeatured;

        // Update instructor fields if provided
        if (updateData.instructorName || updateData.instructorEmail || updateData.instructorPhoto) {
          const existingCourse = await courseCollection.findOne({ _id: new ObjectId(id) });
          dbUpdateData.instructor = {
            name: updateData.instructorName || existingCourse?.instructor?.name || '',
            email: updateData.instructorEmail || existingCourse?.instructor?.email || '',
            photo: updateData.instructorPhoto || existingCourse?.instructor?.photo || ''
          };
        }

        const result = await courseCollection.findOneAndUpdate(
          { _id: new ObjectId(id) },
          { $set: dbUpdateData },
          { returnDocument: 'after' }
        );

        if (!result) {
          return res.status(404).json({ message: 'Course not found' });
        }

        const transformedCourse = transformCourse(result);
        res.json(transformedCourse);
      } catch (error) {
        console.error('Error updating course:', error);
        res.status(400).json({ message: error.message });
      }
    });

    // DELETE /api/courses/:id - Delete course
    app.delete("/api/courses/:id", async (req, res) => {
      try {
        const { id } = req.params;
        
        if (!ObjectId.isValid(id)) {
          return res.status(400).json({ message: 'Invalid course ID' });
        }

        const result = await courseCollection.findOneAndDelete({ _id: new ObjectId(id) });
        
        if (!result) {
          return res.status(404).json({ message: 'Course not found' });
        }

        // Also delete related enrollments (courseId is stored as string)
        await enrollmentCollection.deleteMany({ courseId: id });

        res.json({ message: 'Course deleted successfully' });
      } catch (error) {
        console.error('Error deleting course:', error);
        res.status(500).json({ message: error.message });
      }
    });

    // ==================== ENROLLMENT ROUTES ====================

    // POST /api/enrollments - Enroll in course
    app.post("/api/enrollments", async (req, res) => {
      try {
        const { courseId, studentEmail, studentName, studentPhoto } = req.body;

        if (!courseId || !studentEmail || !studentName) {
          return res.status(400).json({ message: 'Missing required fields: courseId, studentEmail, studentName' });
        }

        if (!ObjectId.isValid(courseId)) {
          return res.status(400).json({ message: 'Invalid course ID' });
        }

        // Check if course exists
        const course = await courseCollection.findOne({ _id: new ObjectId(courseId) });
        if (!course) {
          return res.status(404).json({ message: 'Course not found' });
        }

        // Check if already enrolled
        const existingEnrollment = await enrollmentCollection.findOne({
          courseId: courseId,
          studentEmail: studentEmail
        });

        if (existingEnrollment) {
          return res.status(409).json({ message: 'Already enrolled in this course' });
        }

        const enrollment = {
          courseId: courseId,
          studentEmail: studentEmail,
          studentName: studentName,
          studentPhoto: studentPhoto || '',
          enrolledAt: new Date()
        };

        const result = await enrollmentCollection.insertOne(enrollment);
        const newEnrollment = await enrollmentCollection.findOne({ _id: result.insertedId });

        res.status(201).json({
          _id: newEnrollment._id,
          courseId: newEnrollment.courseId,
          studentEmail: newEnrollment.studentEmail,
          studentName: newEnrollment.studentName,
          studentPhoto: newEnrollment.studentPhoto,
          enrolledAt: newEnrollment.enrolledAt
        });
      } catch (error) {
        console.error('Error creating enrollment:', error);
        if (error.code === 11000) {
          return res.status(409).json({ message: 'Already enrolled in this course' });
        }
        res.status(400).json({ message: error.message });
      }
    });

    // GET /api/enrollments - Get user enrollments
    app.get("/api/enrollments", async (req, res) => {
      try {
        const { studentEmail } = req.query;
        
        if (!studentEmail) {
          return res.status(400).json({ message: 'studentEmail query parameter is required' });
        }

        const enrollments = await enrollmentCollection.find({ studentEmail }).toArray();

        // Populate course data for each enrollment
        const enrollmentsWithCourses = await Promise.all(
          enrollments.map(async (enrollment) => {
            const course = await courseCollection.findOne({ 
              _id: new ObjectId(enrollment.courseId) 
            });
            
            return {
              _id: enrollment._id,
              courseId: enrollment.courseId,
              course: course ? transformCourse(course) : null,
              studentEmail: enrollment.studentEmail,
              studentName: enrollment.studentName,
              studentPhoto: enrollment.studentPhoto,
              enrolledAt: enrollment.enrolledAt
            };
          })
        );

        res.json(enrollmentsWithCourses);
      } catch (error) {
        console.error('Error fetching enrollments:', error);
        res.status(500).json({ message: error.message });
      }
    });

    // Health check endpoint
    app.get("/api/health", (req, res) => {
      res.json({ status: 'OK', message: 'Server is running' });
    });

    // Root endpoint
    app.get('/', (req, res) => {
      res.send('Online Learning Platform API Server is running!');
    });

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");

  } catch (error) {
    console.error('MongoDB connection error:', error);
  }
}

run().catch(console.dir);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log(`API endpoints available at http://localhost:${port}/api`);
})
