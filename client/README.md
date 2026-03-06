# Shopping List Client

Eine moderne React-Anwendung für die Verwaltung einer Einkaufsliste, entwickelt mit TypeScript, Material-UI und Vite.

## Inhaltsverzeichnis

* [Features](#features)
* [Technologie-Stack](#technologie-stack)
* [Projektstruktur](#projektstruktur)
* [Installation](#installation)
* [Verwendung](#verwendung)

  * [Benutzerfluss](#benutzerfluss)
  * [Komponenten-Übersicht](#komponenten-übersicht)
  * [Custom Hooks](#custom-hooks)
  * [API-Integration](#api-integration)
* [Entwicklung](#entwicklung)

  * [Skripte](#skripte)
  * [Code-Style](#code-style)
  * [Testing](#testing)
* [Deployment](#deployment)

## Features

* ✅ Hinzufügen von Produkten mit Menge und Einheit
* ✅ Anzeige der Einkaufsliste mit Checkboxen zum Markieren als gekauft
* ✅ Duplikat-Prüfung: Bei bereits vorhandenen Produkten wird die Menge addiert
* ✅ Optimistische UI-Updates für bessere Benutzererfahrung
* ✅ Responsive Design für Desktop und Mobile
* ✅ Scrollbare Liste bei vielen Einträgen
* ✅ Fehlerbehandlung und Benachrichtigungen

## Technologie-Stack

* **Frontend-Framework**: React 18 mit Hooks
* **Sprache**: TypeScript
* **UI-Bibliothek**: Material-UI (MUI)
* **Build-Tool**: Vite
* **Styling**: CSS Modules
* **State-Management**: Custom Hooks
* **API-Client**: Fetch API

## Projektstruktur

```id="6c3bge"
client/
├── src/
│   ├── app/
│   │   ├── App.tsx              # Haupt-App-Komponente
│   │   └── App.module.css       # Styles für App
│   ├── components/
│   │   ├── AddItemForm.tsx      # Formular zum Hinzufügen
│   │   ├── ShoppingList.tsx     # Liste der Items
│   │   └── ErrorSnackbar.tsx    # Fehler-Benachrichtigungen
│   ├── hooks/
│   │   └── useShoppingList.ts   # Custom Hook für Datenlogik
│   ├── api/
│   │   ├── shoppingListApi.ts   # API-Funktionen
│   │   └── types.ts             # TypeScript-Typen
│   ├── shared/
│   │   └── utils.ts             # Gemeinsame Utility-Funktionen
│   └── index.css                # Globale Styles
├── public/                      # Statische Assets
├── nginx/                       # Nginx-Konfiguration für Deployment
├── vite.config.ts               # Vite-Konfiguration
├── tsconfig.app.json            # TypeScript-Konfiguration
├── index.html                   # HTML-Template
└── package.json                 # Abhängigkeiten
```

## Installation

1. **Abhängigkeiten installieren**:

   ```bash
   npm install
   ```

2. **Entwicklungsserver starten**:

   ```bash
   npm run dev
   ```

   Die App ist verfügbar unter `http://localhost:5173`.

3. **Build für Produktion**:

   ```bash
   npm run build
   ```

## Verwendung

### Benutzerfluss

```mermaid id="eok2ug"
flowchart TD
    A[Benutzer öffnet App] --> B[App lädt Items vom Server]
    B --> C[Items werden angezeigt]
    C --> D[Benutzer fügt Produkt hinzu]
    D --> E{Prüfung: Produkt bereits vorhanden?}
    E -->|Ja| F[Menge kombinieren und aktualisieren]
    E -->|Nein| G[Neues Item erstellen]
    F --> H[Info-Nachricht anzeigen]
    G --> I[Item zur Liste hinzufügen]
    H --> J[UI aktualisieren]
    I --> J
    J --> K[Benutzer kann Items markieren/löschen]
    K --> L[Änderungen an Server senden]
    L --> M[Optimistische UI-Updates]
```

### Komponenten-Übersicht

* **App**: Orchestriert die gesamte Anwendung, verwaltet globalen State
* **AddItemForm**: Formular für neue Produkte mit Validierung
* **ShoppingList**: Darstellung der Items mit Interaktionsmöglichkeiten
* **ErrorSnackbar**: Zeigt Fehler- und Info-Nachrichten

### Custom Hooks

* **useShoppingList**: Behandelt alle CRUD-Operationen, Loading-States und Fehlerbehandlung

### API-Integration

Die App kommuniziert mit einem Express.js-Server über eine REST-API:

* `GET /api/items` - Items laden
* `POST /api/items` - Neues Item erstellen
* `PUT /api/items/:id` - Item aktualisieren (bought/name/quantity)
* `DELETE /api/items/:id` - Item löschen

## Entwicklung

### Skripte

* `npm run dev` - Entwicklungsserver mit Hot Reload
* `npm run build` - Produktionsbuild
* `npm run preview` - Vorschau des Builds

### Code-Style

* TypeScript für Typ-Sicherheit
* CSS Modules für scoped Styling
* ESLint für Code-Qualität
* Path-Aliases (`@/`) für saubere Imports

### Testing

Die App wurde manuell getestet mit verschiedenen Szenarien:

* Hinzufügen von Items
* Duplikat-Behandlung
* Markieren als gekauft
* Löschen von Items
* Fehlerbehandlung (z. B. Netzwerkfehler)

## Deployment

Für die Produktion wird ein Docker-Container mit Nginx verwendet:

```dockerfile id="z85rnl"
# Build-Stage
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Serve-Stage
FROM nginx:1.27-alpine
COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```
