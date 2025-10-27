# Temperature API

Микросервис для получения данных о температуре в различных локациях.

## Запуск

### Локальная разработка

```bash
npm install
npm run dev
```

### Сборка

```bash
npm run build
npm start
```

## API Endpoints

### Health Check
```
GET /health
```

### Получить температуру по локации
```
GET /temperature?location=<location>
```

Пример:
```bash
curl http://localhost:8081/temperature?location=Living%20Room
```

### Получить температуру по sensor ID
```
GET /temperature/:sensorID
```

Пример:
```bash
curl http://localhost:8081/temperature/1
```

## Параметры

- **location** - название комнаты (Living Room, Bedroom, Kitchen)
- **sensorID** - идентификатор датчика (1, 2, 3)

Связь между location и sensorID:
- 1 → Living Room
- 2 → Bedroom  
- 3 → Kitchen

Если location не указан, он будет сгенерирован на основе sensorID и наоборот.

## Ответ

```json
{
  "value": 22.3,
  "unit": "°C",
  "timestamp": "2024-01-15T12:00:00.000Z",
  "location": "Living Room",
  "status": "normal",
  "sensor_id": "1",
  "sensor_type": "temperature",
  "description": "Pleasant temperature"
}
```

