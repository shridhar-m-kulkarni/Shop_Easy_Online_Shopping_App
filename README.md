# 🛒 Shop Easy – E-Commerce Web Application

Shop Easy is a MERN stack-based e-commerce web application developed to demonstrate the core functionalities of an online shopping platform. It allows users to explore products and search for items through a responsive interface.

The project is currently under development and serves as a demo application to practice and implement full-stack web development concepts.

## 🚀 Features

- **JWT Authentication:** Implemented JSON Web Token (JWT)-based authentication for user login and access management.
- **Product Search:** Integrated a product search functionality with debouncing to reduce unnecessary API requests while typing.
- **Database Integration:** Uses MongoDB Atlas for cloud-based data storage and management.
- **RESTful APIs:** Backend APIs developed using Node.js and Express.js.
- **Responsive UI:** Frontend developed using React.js for an interactive shopping experience.

## 🛠️ Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3

**Backend**
- Node.js
- Express.js
- JWT Authentication

**Database**
- MongoDB Atlas
- Mongoose

**Deployment & Tools**
- Vercel
- Git & GitHub
- VS Code

## 🌐 Live Demo

https://shop-easy-online-shopping-app-dtod.vercel.app/

## 📸 Screenshots

Screenshots of the application will be added as development progresses.

## ⚙️ Project Status

**Currently in Development 🚧**

Shop Easy is an ongoing demo project. New features, improvements, and optimizations are being implemented as part of the development process.

## 🎯 Purpose

The primary goal of this project is to gain practical experience in MERN stack development, REST API integration, authentication, database management, and frontend-backend communication.


## 🐳 Run Shop Easy Using Docker Hub

You can run Shop Easy directly using the pre-built Docker images available on Docker Hub.

### Prerequisites
- Docker Desktop installed and running.
- Docker Compose installed.

### Step 1: Create a Project Folder

```bash
mkdir shop-easy
cd shop-easy
```

### Step 2: Create `docker-compose.yml`

Create a `docker-compose.yml` file and add the following configuration:

```yaml
services:
  frontend:
    image: shridharkulkarni23/shop_easy_e-commerce_website:frontend
    container_name: frontend_container
    ports:
      - "5173:5173"
    environment:
      VITE_USER_BASE_URL: http://localhost:3000/users
      VITE_PRODUCT_BASE_URL: http://localhost:3000/products
    depends_on:
      - backend

  backend:
    image: shridharkulkarni23/shop_easy_e-commerce_website:backend
    container_name: backend_container
    ports:
      - "3000:3000"
    environment:
      USER_DB_KEY: ${USER_DB_KEY}
      USER_TOKEN_KEY: ${USER_TOKEN_KEY}
```

### Step 3: Configure Environment Variables

Create a `.env` file in the same directory as `docker-compose.yml`:

```env
USER_DB_KEY=your_mongodb_connection_string
USER_TOKEN_KEY=your_jwt_secret
```

Replace the placeholder values with valid credentials.

**Note:** The `.env` file is required to connect the backend to MongoDB Atlas and configure JWT authentication. Do not share your private credentials publicly.

### Step 4: Start the Application

Run the following command:

```bash
docker compose up -d
```

Docker Compose automatically pulls the frontend and backend images from Docker Hub and starts the containers.

### Step 5: Access the Application

Open your browser:

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:3000

### Step 6: Stop the Application

```bash
docker compose down
```

### Useful Docker Commands

```bash
# Check running containers
docker ps

# View container logs
docker compose logs

# View backend logs
docker compose logs backend

# Stop containers
docker compose down
```


