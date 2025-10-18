# Temperature API

Простое приложение для получения случайных значений температуры для различных комнат в умном доме. Строгих критериев к его реализации нет, кроме как описание двух методов API, по этой причине немного функционала добавил от себя, как считаю нужным для простого демонстрационного приложения. Предварительно протестировал разворачивание контейнера локально.



## API Endpoints

### GET /temperature

Возвращает случайное значение температуры для указанной комнаты.

**Параметры запроса:**
- `location` (опционально) - название комнаты
- `sensorId` (опционально) - идентификатор сенсора

**Примеры запросов:**
```bash
# По названию комнаты
curl "http://localhost:8081/temperature?location=Living%20Room"

# По ID сенсора
curl "http://localhost:8081/temperature?sensorId=1"

# Без параметров (вернет случайную комнату)
curl "http://localhost:8081/temperature"
```

**Ответ:**
```json
{
  "temperature": 22.3,
  "location": "Living Room",
  "sensorId": "1",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "unit": "Celsius"
}
```

### GET /health

Проверка состояния сервиса. 

**Ответ:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "service": "temperature-api"
}
```

### GET /sensors

Получение списка всех сенсоров.

**Ответ:**
```json
[
  {
    "id": 1,
    "name": "Living Room Temperature Sensor",
    "type": "temperature",
    "location": "Living Room",
    "value": 22.3,
    "unit": "Celsius",
    "status": "active",
    "lastUpdated": "2024-01-15T10:30:00.000Z",
    "createdAt": "2024-01-15T10:00:00.000Z"
  }
]
```

### GET /sensors/:id

Получение сенсора по ID.

### POST /sensors

Создание нового сенсора.

**Тело запроса:**
```json
{
  "name": "Bathroom Temperature Sensor",
  "type": "temperature",
  "location": "Bathroom",
  "unit": "Celsius"
}
```

### PUT /sensors/:id

Обновление сенсора.

### DELETE /sensors/:id

Удаление сенсора.

## Запуск с Docker

### Использование docker-compose (рекомендуется)

```bash
# Запуск всех сервисов
docker-compose up -d

# Просмотр логов
docker-compose logs -f temperature-api

# Остановка сервисов
docker-compose down

# Пересборка после изменений
docker-compose up --build -d
```

### Ручная сборка Docker образа. На всякий случай

```bash
# Сборка образа
docker build -t temperature-api .

# Запуск контейнера
docker run -p 8081:8081 temperature-api

# Запуск с переменными окружения
docker run -p 8081:8081 -e NODE_ENV=production temperature-api
```
## База данных

База данных автоматически инициализируется при первом запуске с помощью скрипта `smart_home/init.sql`. Но в приложении не используется, просто наполняем данными что бы не казалось что БД создается просто так.

**Подключение к базе данных:**
- Host: localhost
- Port: 5432
- Database: smart_home
- Username: postgres
- Password: postgres


## Логика работы

1. Если передан только `location`, система автоматически определит соответствующий `sensorId`
2. Если передан только `sensorId`, система автоматически определит соответствующую `location`
3. Если не переданы параметры, система вернет случайную температуру для случайной комнаты
4. Температура генерируется случайно в диапазоне 18-25°C
5. При получении температуры значение автоматически обновляется в соответствующем сенсоре

## Доступные комнаты и сенсоры

| Комната | Sensor ID |
|---------|-----------|
| Living Room | 1 |
| Bedroom | 2 |
| Kitchen | 3 |
