# API Documentation

## Authentication Endpoints

### Register User
- **POST** `/api/auth/register`
- **Body**: `{ name, email, password }`
- **Response**: User created successfully

### Login User
- **POST** `/api/auth/login`
- **Body**: `{ email, password }`
- **Response**: `{ token }`

### Logout User
- **POST** `/api/auth/logout`
- **Response**: Logout successful

## Courses Endpoints

### Get All Courses
- **GET** `/api/courses`
- **Response**: `{ courses: [], total: number }`

### Get Course by ID
- **GET** `/api/courses/:id`
- **Response**: `{ course: {} }`

### Create Course (Admin)
- **POST** `/api/courses`
- **Body**: `{ title, description, category }`
- **Response**: Course created successfully

### Update Course (Admin)
- **PUT** `/api/courses/:id`
- **Body**: Course data to update
- **Response**: Course updated successfully

### Delete Course (Admin)
- **DELETE** `/api/courses/:id`
- **Response**: Course deleted successfully

## Users Endpoints

### Get User Profile
- **GET** `/api/users/profile`
- **Headers**: `Authorization: Bearer token`
- **Response**: `{ user: {} }`

### Update User Profile
- **PUT** `/api/users/profile`
- **Headers**: `Authorization: Bearer token`
- **Body**: `{ name, email, bio }`
- **Response**: Profile updated successfully

### Get User Progress
- **GET** `/api/users/progress`
- **Headers**: `Authorization: Bearer token`
- **Response**: `{ progress: {} }`
