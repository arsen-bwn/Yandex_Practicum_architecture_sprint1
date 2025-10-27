# Smart Home Sensor Management API

## Prerequisites

- Docker and Docker Compose

## Getting Started

### Option 1: Using Docker Compose (Recommended)

The easiest way to start the application is to use Docker Compose:

```bash
./init.sh
```

This script will:

1. Build and start the PostgreSQL, temperature-api, and application containers
2. Wait for the services to be ready
3. Display information about how to access the API

Alternatively, you can run Docker Compose directly:

```bash
docker-compose up -d
```

The API will be available at http://localhost:8080

### Option 2: Manual setup

If you prefer to run the application without Docker:

1. Start the PostgreSQL database:

```bash
docker-compose up -d postgres
```

2. Build and run the application:

```bash
go build -o smarthome
./smarthome
```

## Services

- **app** - Smart Home Sensor Management API (Go) - Port 8080
- **temperature-api** - Temperature API service (Node.js/TypeScript) - Port 8081
- **postgres** - PostgreSQL database - Port 5432

## API Testing

A Postman collection is provided for testing the API. Import the `smarthome-api.postman_collection.json` file into Postman to get started.

Each temperature request returns a random value between 18-26°C.

## API Endpoints

### Smart Home API (Port 8080)
- `GET /health` - Health check
- `GET /api/v1/sensors` - Get all sensors
- `GET /api/v1/sensors/:id` - Get a specific sensor
- `POST /api/v1/sensors` - Create a new sensor
- `PUT /api/v1/sensors/:id` - Update a sensor
- `DELETE /api/v1/sensors/:id` - Delete a sensor
- `PATCH /api/v1/sensors/:id/value` - Update a sensor's value and status

### Temperature API (Port 8081)
- `GET /health` - Health check
- `GET /temperature?location=<location>` - Get temperature by location
- `GET /temperature/:sensorID` - Get temperature by sensor ID

Temperature API supports locations: `Living Room`, `Bedroom`, `Kitchen` (or sensor IDs: 1, 2, 3)
