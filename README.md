# Chemistry Billboard Repository

This project is a web application designed to serve as a repository for a rotating billboard outside a chemistry lab. It allows users to view current and previous months' billboards, take quizzes, enter drawings for prizes, and provides an admin section for managing content and selecting winners.

## Features

- **Current Billboard**: View the current month's billboard.
- **Billboard Archive**: Access previous months' billboards.
- **Quizzes**: Take quizzes related to chemistry topics.
- **Drawing Entry**: Enter a drawing for a chance to win prizes.
- **Admin Dashboard**: Manage billboards, quizzes, and drawing entries, and select winners.

## Project Structure

The project is divided into two main parts: the client (frontend) and the server (backend).

### Client

- **React Application**: Built using TypeScript and React.
- **Components**: Organized into various folders for layout, billboards, quizzes, drawings, and admin functionalities.
- **Context and Hooks**: Utilizes context and custom hooks for state management and API interactions.
- **Styling**: Global and variable CSS for consistent styling.

### Server

- **Express Application**: Handles API requests and serves data to the client.
- **Controllers**: Manage business logic for billboards, quizzes, drawings, and authentication.
- **Models**: Define the structure of data for billboards, quizzes, drawing entries, and users.
- **Middleware**: Implement authentication and error handling.

## Deployment

The application is containerized using Docker and can be deployed on Fly.io. The Docker configuration files are located in the `docker` directory.

## Getting Started

1. **Clone the Repository**: 
   ```
   git clone <repository-url>
   cd chemistry-billboard
   ```

2. **Install Dependencies**:
   - For the client:
     ```
     cd client
     npm install
     ```
   - For the server:
     ```
     cd server
     npm install
     ```

3. **Run the Application**:
   - Start the client:
     ```
     cd client
     npm start
     ```
   - Start the server:
     ```
     cd server
     npm run dev
     ```

4. **Build and Deploy with Docker**:
   - Build the Docker images:
     ```
     docker-compose build
     ```
   - Deploy to Fly.io:
     ```
     fly deploy
     ```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.