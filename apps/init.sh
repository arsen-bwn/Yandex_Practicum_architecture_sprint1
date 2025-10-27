#!/bin/bash

# Exit on any error
set -e

echo "Starting the Smart Home Sensor API..."
echo "Building and starting containers..."
docker-compose up --build -d

echo "Waiting for services to be ready..."
# Wait for PostgreSQL to be ready
for i in {1..30}; do
  if docker exec smarthome-postgres pg_isready -U postgres > /dev/null 2>&1; then
    echo "PostgreSQL is ready!"
    break
  fi
  echo "Waiting for PostgreSQL to start... ($i/30)"
  sleep 1
done

# Check if PostgreSQL is ready
if ! docker exec smarthome-postgres pg_isready -U postgres > /dev/null 2>&1; then
  echo "Error: PostgreSQL did not start within the expected time."
  exit 1
fi

# Wait for Temperature API to be ready
echo "Waiting for Temperature API to be ready..."
for i in {1..30}; do
  if docker exec temperature-api wget -q --spider http://localhost:8081/health > /dev/null 2>&1; then
    echo "Temperature API is ready!"
    break
  fi
  echo "Waiting for Temperature API to start... ($i/30)"
  sleep 1
done

echo "All services are up and running!"
echo "The Smart Home API is available at http://localhost:8080"
echo "The Temperature API is available at http://localhost:8081"
echo ""
echo "To view logs, run: docker-compose logs -f"
echo "To stop the services, run: docker-compose down"