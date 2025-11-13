# IT Management System

This project is an IT Management System designed to help manage assets efficiently. It consists of a server-side application built with TypeScript and Express, and a client-side application built with React.

## Project Structure

```
it-management-system
├── server                # Server-side application
│   ├── src              # Source files for the server
│   ├── package.json     # Server dependencies and scripts
│   └── tsconfig.json    # TypeScript configuration for the server
├── client                # Client-side application
│   ├── src              # Source files for the client
│   ├── package.json     # Client dependencies and scripts
│   └── tsconfig.json    # TypeScript configuration for the client
├── docker-compose.yml    # Docker configuration for the application
├── .env.example          # Example environment variables
├── package.json          # Overall project dependencies and scripts
└── tsconfig.json         # Overall TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js
- Docker (optional, for containerized deployment)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd it-management-system
   ```

2. Install server dependencies:
   ```
   cd server
   npm install
   ```

3. Install client dependencies:
   ```
   cd client
   npm install
   ```

### Running the Application

To run the server and client applications, you can use the following commands:

- Start the server:
  ```
  cd server
  npm start
  ```

- Start the client:
  ```
  cd client
  npm start
  ```

### Docker

To run the application using Docker, you can use the following command:
```
docker-compose up
```

### Usage

Once the applications are running, you can access the client application in your web browser at `http://localhost:3000` (or the port specified in your configuration). The server API will be available at `http://localhost:5000` (or the port specified in your configuration).

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.