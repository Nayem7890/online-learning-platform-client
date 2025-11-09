# SkillSphere Backend API

Express.js + MongoDB backend server for the SkillSphere online learning platform.

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the backend-example directory:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

**MongoDB Connection Options:**

- **Local MongoDB:** `mongodb://localhost:27017/skillsphere`
- **MongoDB Atlas (Cloud):** `mongodb+srv://username:password@cluster.mongodb.net/skillsphere?retryWrites=true&w=majority`

### 3. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:5000` by default.

## MongoDB Atlas Setup (Recommended for Production)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Create a database user
5. Whitelist your IP address (or use `0.0.0.0/0` for all IPs in development)
6. Get your connection string
7. Replace `<password>` with your database user password
8. Add the connection string to your `.env` file

## API Endpoints

See `BACKEND_API_DOCUMENTATION.md` in the root directory for complete API documentation.

## Deployment to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the backend-example directory
3. Follow the prompts
4. Add environment variables in Vercel dashboard
5. Update your frontend `.env` file with the Vercel deployment URL

## Important Notes

- Make sure to configure CORS to allow requests from your frontend domain
- Use environment variables for sensitive data (MongoDB URI, etc.)
- Enable authentication/authorization in production
- Add rate limiting for production use
- Consider adding input validation middleware (e.g., express-validator)

