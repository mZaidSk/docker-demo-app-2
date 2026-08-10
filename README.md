# Application 2

A basic Hello World Express application, dockerized and configured.

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
   The application will listen on port `3002`.

## Endpoints

- `GET /` - Returns "Hello World from Application 2!"
- `GET /health` - Returns JSON `{"status":"UP"}` indicating health status

## Running with Docker (Standalone)

1. Build the image:
   ```bash
   docker build -t application2 .
   ```
2. Run the container:
   ```bash
   docker run -p 3002:3002 application2
   ```
