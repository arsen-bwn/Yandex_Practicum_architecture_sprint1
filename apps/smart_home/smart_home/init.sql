
CREATE DATABASE IF NOT EXISTS smart_home;

\c smart_home;

CREATE TABLE IF NOT EXISTS houses (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS rooms (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    house_id VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (house_id) REFERENCES houses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS sensors (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    room_id VARCHAR(50) NOT NULL,
    type VARCHAR(20) NOT NULL CHECK (type IN ('temperature', 'humidity', 'pressure')),
    location VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS temperature_readings (
    id SERIAL PRIMARY KEY,
    sensor_id VARCHAR(50) NOT NULL,
    temperature DECIMAL(5,2) NOT NULL,
    unit VARCHAR(10) DEFAULT 'Celsius',
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sensor_id) REFERENCES sensors(id) ON DELETE CASCADE
);

INSERT INTO houses (id, name) VALUES ('house1', 'Smart Home') ON CONFLICT (id) DO NOTHING;

INSERT INTO rooms (id, name, house_id) VALUES 
    ('room1', 'Living Room', 'house1'),
    ('room2', 'Bedroom', 'house1'),
    ('room3', 'Kitchen', 'house1')
ON CONFLICT (id) DO NOTHING;

INSERT INTO sensors (id, name, room_id, type, location) VALUES 
    ('1', 'Living Room Temperature Sensor', 'room1', 'temperature', 'Living Room'),
    ('2', 'Bedroom Temperature Sensor', 'room2', 'temperature', 'Bedroom'),
    ('3', 'Kitchen Temperature Sensor', 'room3', 'temperature', 'Kitchen')
ON CONFLICT (id) DO NOTHING;
