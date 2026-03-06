# Shopping List Server

Ein REST-API-Server für die Verwaltung einer Einkaufsliste, entwickelt mit Express.js, TypeScript und MongoDB.

## Inhaltsverzeichnis

- [Features](#features)
- [Technologie-Stack](#technologie-stack)
- [Projektstruktur](#projektstruktur)
- [Installation](#installation)
- [Konfiguration über .env](#konfiguration-über-env)
- [API-Dokumentation](#api-dokumentation)
  - [Basis-URL](#basis-url)
  - [Endpunkte](#endpunkte)
  - [Datenmodell](#datenmodell)
  - [API-Fluss](#api-fluss)

- [Entwicklung](#entwicklung)
  - [Skripte](#skripte)
  - [Umgebungsvariablen](#umgebungsvariablen)
  - [Datenbank-Schema](#datenbank-schema)

- [Deployment](#deployment)
  - [Docker](#docker)
  - [Docker Compose](#docker-compose)

- [Fehlerbehandlung](#fehlerbehandlung)
- [Testing](#testing)

## Features

- ✅ RESTful API für CRUD-Operationen auf Einkaufslisten-Items
- ✅ MongoDB-Datenbank für Persistierung
- ✅ TypeScript für Typ-Sicherheit
- ✅ CORS-Unterstützung für Cross-Origin-Requests
- ✅ Umfassende Fehlerbehandlung
- ✅ Health-Check-Endpunkt
- ✅ Docker-Containerisierung

## Technologie-Stack

- **Web-Framework**: Express.js
- **Sprache**: TypeScript
- **Datenbank**: MongoDB mit Mongoose ODM
- **Middleware**: CORS, JSON-Parsing
- **Deployment**: Docker
- **Umgebung**: Node.js 20

## Projektstruktur

```
server/
├── src/
│   ├── index.ts                 # Hauptserver-Datei
│   ├── models/
│   │   └── ShoppingItem.ts      # Mongoose-Modell
│   ├── routes/
│   │   └── items.ts             # API-Routen für Items
│   └── types/
│       └── ShoppingItem.ts      # TypeScript-Interface
├── Dockerfile                   # Docker-Konfiguration
├── package.json                 # Abhängigkeiten
├── tsconfig.json                # TypeScript-Konfiguration
└── .env                         # Umgebungsvariablen (nicht im Git)
```

## Installation

1. **Abhängigkeiten installieren**:

   ```bash
   npm install
   ```

2. **MongoDB starten** (falls lokal):

   ```bash
   # Mit Docker
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   ```

3. **Entwicklungsserver starten**:

   ```bash
   npm run dev
   ```

   Der Server ist verfügbar unter `http://localhost:4000`.

4. **Build für Produktion**:

   ```bash
   npm run build
   npm start
   ```

## Konfiguration über .env

Für den lokalen Betrieb wird eine `.env`-Datei im `server/`-Verzeichnis erwartet. Diese Datei ist bewusst **nicht** Teil des Repos und sollte über eine `.env.example` dokumentiert werden.

Beispiel (`server/.env`):

```env
PORT=4000
MONGODB_URI=mongodb://localhost:27017/shopping-list
CLIENT_ORIGIN=http://localhost:5173
```

Hinweise:

- `MONGODB_URI` muss auf deine laufende MongoDB-Instanz zeigen (lokal oder Atlas).
- `CLIENT_ORIGIN` ist die erlaubte Origin für CORS (im Dev typischerweise Vite auf Port 5173).

## API-Dokumentation

### Basis-URL

```
http://localhost:4000
```

### Endpunkte

#### Health Check

- **GET** `/health`
- **Beschreibung**: Überprüft den Server-Status
- **Response**: `{ "ok": true }`

#### Items verwalten

##### Alle Items abrufen

- **GET** `/items`
- **Beschreibung**: Ruft alle Einkaufslisten-Items ab, sortiert nach Erstellungsdatum (neueste zuerst)
- **Response**: Array von ShoppingItemDTO

##### Neues Item erstellen

- **POST** `/items`
- **Body**:

  ```json
  {
    "name": "Milch",
    "quantity": "2 Liter"
  }
  ```

- **Response**: ShoppingItemDTO (201 Created)

##### Item aktualisieren

- **PUT** `/items/:id`
- **Body** (alle Felder optional):

  ```json
  {
    "bought": true,
    "name": "Vollmilch",
    "quantity": "1 Liter"
  }
  ```

- **Response**: ShoppingItemDTO

##### Item löschen

- **DELETE** `/items/:id`
- **Response**: 204 No Content

### Datenmodell

#### ShoppingItemDTO

```typescript
interface ShoppingItemDTO {
  _id: string; // MongoDB ObjectId als String
  name: string; // Produktname (erforderlich)
  bought: boolean; // Gekauft-Status (default: false)
  createdAt: string; // ISO-String des Erstellungsdatums
  quantity: string; // Menge/Einheit (optional, default: "")
}
```

### API-Fluss

```mermaid
sequenceDiagram
    participant Client
    participant Server
    participant MongoDB

    Client->>Server: GET /items
    Server->>MongoDB: find().sort({createdAt: -1})
    MongoDB-->>Server: Items array
    Server-->>Client: JSON response

    Client->>Server: POST /items (name, quantity)
    Server->>MongoDB: create({name, quantity})
    MongoDB-->>Server: Created document
    Server-->>Client: Created item (201)

    Client->>Server: PUT /items/:id (updates)
    Server->>MongoDB: findByIdAndUpdate(id, updates)
    MongoDB-->>Server: Updated document
    Server-->>Client: Updated item

    Client->>Server: DELETE /items/:id
    Server->>MongoDB: findByIdAndDelete(id)
    MongoDB-->>Server: Deleted document
    Server-->>Client: 204 No Content
```

## Entwicklung

### Skripte

- `npm run dev` - Entwicklungsserver mit Hot Reload (nodemon)
- `npm run build` - TypeScript kompilieren
- `npm start` - Produktionsserver starten

### Umgebungsvariablen

| Variable        | Beschreibung              | Default               |
| --------------- | ------------------------- | --------------------- |
| `PORT`          | Server-Port               | 4000                  |
| `MONGODB_URI`   | MongoDB-Verbindungsstring | erforderlich          |
| `CLIENT_ORIGIN` | Erlaubte CORS-Origin      | http://localhost:5173 |

### Datenbank-Schema

```javascript
const shoppingItemSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    bought: { type: Boolean, default: false },
    quantity: { type: String, default: "" },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  },
);
```

## Deployment

### Docker

Der Server kann als Docker-Container deployed werden:

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist/ ./
EXPOSE 4000
CMD ["node", "index.js"]
```

### Docker Compose

Für lokale Entwicklung mit MongoDB:

```yaml
version: "3.8"
services:
  server:
    build: .
    ports:
      - "4000:4000"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/shopping-list
      - CLIENT_ORIGIN=http://localhost:5173
    depends_on:
      - mongodb

  mongodb:
    image: mongo:latest
    ports:
      - "27017:27017"
```

## Fehlerbehandlung

Der Server behandelt folgende Fehlerfälle:

- **400 Bad Request**: Fehlende oder ungültige Parameter
- **404 Not Found**: Item nicht gefunden
- **500 Internal Server Error**: Datenbank- oder Serverfehler

Alle Fehler werden als JSON zurückgegeben:

```json
{
  "message": "Fehlermeldung"
}
```

## Testing

### Manuelle Tests

1. **Health Check**:

   ```bash
   curl http://localhost:4000/health
   ```

2. **Items abrufen**:

   ```bash
   curl http://localhost:4000/items
   ```

3. **Neues Item erstellen**:

   ```bash
   curl -X POST http://localhost:4000/items \
     -H "Content-Type: application/json" \
     -d '{"name": "Brot", "quantity": "1 Stück"}'
   ```
