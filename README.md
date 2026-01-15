# Upgrad E-shop Application

This project is a frontend application for an e-commerce platform, built as part of an assignment. It provides user authentication, product viewing, and administrative capabilities for managing products.

## Features

- **User Authentication**: Secure user signup and login functionality.
- **Product Catalog**: Browse all available products.
- **Filtering & Sorting**: Filter products by category and sort them by price or recency.
- **Product Details**: View detailed information for a single product.
- **Admin Product Management**:
  - **Add Products**: Admins can add new products to the catalog.
  - **Modify Products**: Admins can edit the details of existing products.
  - **Delete Products**: Admins can remove products from the catalog, with a confirmation dialog to prevent accidental deletions.
- **Responsive Design**: The interface is built with Material-UI to be functional across different screen sizes.
- **User Feedback**: Notifications and alerts for actions like successful login, signup, or product modifications.

## Technology Stack

- **Framework**: [React](https://reactjs.org/)
- **UI Library**: [Material-UI (MUI)](https://mui.com/)
- **Routing**: [React Router](https://reactrouter.com/)
- **HTTP Client**: [Axios](https://axios-http.com/) for making API requests.
- **Build Tool**: [Vite](https://vitejs.dev/)

## Prerequisites

Before you begin, ensure you have the following installed on your local machine:

- [Node.js](https://nodejs.org/en/) (v14 or newer)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

## Installation and Setup

1.  **Clone the repository:**

    ```sh
    git clone <your-repository-url>
    ```

2.  **Navigate to the project directory:**

    ```sh
    cd frontend-assignment
    ```

3.  **Install the dependencies:**
    ```sh
    npm install
    ```

## Running the Application

To start the development server, run the following command:

```sh
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

## Backend API

This frontend application requires a running backend service to function correctly. All API endpoints and expected data structures are documented in the `BACKEND_API.md` file. The base URL for the API is `https://dev-project-ecommerce.upgrad.dev/api`.

## Project Structure

The project follows a standard React application structure:

- `public/`: Contains static assets like `index.html`.
- `src/`: Contains the main source code for the application.
  - `assets/`: For images, icons, and other static assets.
  - `common/`: For shared components and context providers (e.g., `AuthContext`, `ProtectedRoute`).
  - `components/`: Contains the main UI components, organized by feature (e.g., `login`, `products`, `signup`).
  - `constants/`: For application-wide constants.
  - `App.jsx`: The main application component where routing is handled.
  - `main.jsx`: The entry point of the application.
