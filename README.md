# Quiz Builder

A full-stack web application that lets users create, manage, and preview custom quizzes. Built with Next.js, Express, Prisma, and PostgreSQL.

## Prerequisites
Before you start, make sure you have installed:
- [Node.js](https://nodejs.org/) (v18+)
- [Docker](https://www.docker.com/) (for running the database)

## Getting Started

### 1. Set up the Database
We use Docker to easily spin up a PostgreSQL instance.
1. Navigate to the backend directory where `docker-compose.yml` is located.
2. Create a `.env` file in the `backend` folder and add your database credentials following .env.example
3. Start the database container:

```bash
docker compose up -d
```

### 2. Start the Backend
The backend runs on Express and uses Prisma as the ORM.

1. Open a terminal and navigate to the backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Push the schema to the database and generate the Prisma client:

```bash
npx prisma db push
```

4. Start the development server:

```bash
npm run dev
```

### 3. Start the Frontend
The frontend is a Next.js application styled with Tailwind CSS.

1. Open a new terminal and navigate to the frontend folder:

```bash
cd frontend
```

2. Create a `.env` file and point it to the backend:

```env
NEXT_PUBLIC_API_BASE_URL="http://localhost:YOUR_PORT_HERE"
```

3. Install dependencies:

```bash
npm install
```

4. Start the application:

```bash
npm run dev
```
*(The frontend will be running at `http://localhost:3000`)*

## How to Create a Sample Quiz

1. Open `http://localhost:3000` in your browser.
2. Click the **Create Quiz** button on the dashboard.
3. Give your quiz a title (e.g., "JavaScript Basics").
4. Add a few different question types to test it out:
   - **True/False:** "Is JavaScript a compiled language?" (Select False)
   - **Short Answer:** "What keyword is used to declare a constant?" (Type `const`)
   - **Multiple Choice:** "Which of these are JS frameworks?" (Add options like React, Vue, Laravel, and check the correct ones)
5. Click **Publish Quiz**. You will be redirected to the dashboard where you can see your new quiz and click on it to view its structure.