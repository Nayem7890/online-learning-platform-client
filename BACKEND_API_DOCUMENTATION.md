# Backend API Documentation

This document outlines the API endpoints that the SkillSphere client application expects from your backend server.

## Base URL

Set your backend API URL in the `.env` file as `VITE_API_URL`.

Example: `VITE_API_URL=http://localhost:5000/api` or `VITE_API_URL=https://your-api.vercel.app/api`

## API Endpoints

### 1. Get All Courses

**GET** `/courses`

**Query Parameters:**
- `limit` (optional): Limit number of results (e.g., `?limit=6`)
- `isFeatured` (optional): Filter featured courses (e.g., `?isFeatured=true`)
- `category` (optional): Filter by category (e.g., `?category=Web Development`)
- `instructorEmail` (optional): Filter by instructor email (e.g., `?instructorEmail=instructor@example.com`)

**Response:**
```json
[
  {
    "_id": "course_id",
    "title": "Course Title",
    "image": "https://example.com/image.jpg",
    "price": 99.99,
    "duration": "10 hours",
    "category": "Web Development",
    "description": "Course description here...",
    "isFeatured": true,
    "instructorName": "John Doe",
    "instructorEmail": "instructor@example.com",
    "instructorPhoto": "https://example.com/photo.jpg",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

### 2. Get Single Course

**GET** `/courses/:id`

**Response:**
```json
{
  "_id": "course_id",
  "title": "Course Title",
  "image": "https://example.com/image.jpg",
  "price": 99.99,
  "duration": "10 hours",
  "category": "Web Development",
  "description": "Course description here...",
  "isFeatured": true,
  "instructorName": "John Doe",
  "instructorEmail": "instructor@example.com",
  "instructorPhoto": "https://example.com/photo.jpg",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

**Error Response (404):**
```json
{
  "message": "Course not found"
}
```

### 3. Create Course

**POST** `/courses`

**Request Body:**
```json
{
  "title": "Course Title",
  "image": "https://example.com/image.jpg",
  "price": 99.99,
  "duration": "10 hours",
  "category": "Web Development",
  "description": "Course description here...",
  "isFeatured": false,
  "instructorName": "John Doe",
  "instructorEmail": "instructor@example.com",
  "instructorPhoto": "https://example.com/photo.jpg"
}
```

**Response (201):**
```json
{
  "_id": "course_id",
  "title": "Course Title",
  "image": "https://example.com/image.jpg",
  "price": 99.99,
  "duration": "10 hours",
  "category": "Web Development",
  "description": "Course description here...",
  "isFeatured": false,
  "instructorName": "John Doe",
  "instructorEmail": "instructor@example.com",
  "instructorPhoto": "https://example.com/photo.jpg",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### 4. Update Course

**PUT** `/courses/:id`

**Request Body:**
```json
{
  "title": "Updated Course Title",
  "image": "https://example.com/new-image.jpg",
  "price": 129.99,
  "duration": "15 hours",
  "category": "Data Science",
  "description": "Updated description...",
  "isFeatured": true
}
```

**Response:**
```json
{
  "_id": "course_id",
  "title": "Updated Course Title",
  "image": "https://example.com/new-image.jpg",
  "price": 129.99,
  "duration": "15 hours",
  "category": "Data Science",
  "description": "Updated description...",
  "isFeatured": true,
  "instructorName": "John Doe",
  "instructorEmail": "instructor@example.com",
  "instructorPhoto": "https://example.com/photo.jpg",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T12:00:00.000Z"
}
```

### 5. Delete Course

**DELETE** `/courses/:id`

**Response (200):**
```json
{
  "message": "Course deleted successfully"
}
```

**Error Response (404):**
```json
{
  "message": "Course not found"
}
```

### 6. Enroll in Course

**POST** `/enrollments`

**Request Body:**
```json
{
  "courseId": "course_id",
  "studentEmail": "student@example.com",
  "studentName": "Student Name",
  "studentPhoto": "https://example.com/photo.jpg"
}
```

**Response (201):**
```json
{
  "_id": "enrollment_id",
  "courseId": "course_id",
  "studentEmail": "student@example.com",
  "studentName": "Student Name",
  "studentPhoto": "https://example.com/photo.jpg",
  "enrolledAt": "2024-01-01T00:00:00.000Z"
}
```

**Error Response (409):**
```json
{
  "message": "Already enrolled in this course"
}
```

### 7. Get User Enrollments

**GET** `/enrollments?studentEmail=student@example.com`

**Response:**
```json
[
  {
    "_id": "enrollment_id",
    "courseId": "course_id",
    "course": {
      "_id": "course_id",
      "title": "Course Title",
      "image": "https://example.com/image.jpg",
      "price": 99.99,
      "category": "Web Development",
      "description": "Course description..."
    },
    "studentEmail": "student@example.com",
    "studentName": "Student Name",
    "studentPhoto": "https://example.com/photo.jpg",
    "enrolledAt": "2024-01-01T00:00:00.000Z"
  }
]
```

## MongoDB Schema Examples

### Course Schema

```javascript
{
  title: String (required),
  image: String (required),
  price: Number (required),
  duration: String (required),
  category: String (required),
  description: String (required),
  isFeatured: Boolean (default: false),
  instructorName: String (required),
  instructorEmail: String (required),
  instructorPhoto: String,
  createdAt: Date (default: Date.now),
  updatedAt: Date (default: Date.now)
}
```

### Enrollment Schema

```javascript
{
  courseId: ObjectId (required, ref: 'Course'),
  studentEmail: String (required),
  studentName: String (required),
  studentPhoto: String,
  enrolledAt: Date (default: Date.now)
}
```

## Error Handling

All endpoints should return appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `409` - Conflict (e.g., already enrolled)
- `500` - Server Error

Error responses should follow this format:
```json
{
  "message": "Error message here"
}
```

## CORS Configuration

Make sure your backend allows CORS requests from your frontend domain:

```javascript
// Example for Express.js
const cors = require('cors');
app.use(cors({
  origin: ['http://localhost:5173', 'https://your-frontend-domain.com'],
  credentials: true
}));
```

