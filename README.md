# 📌 Notion Task Dashboard

Ein Fullstack-Projekt, das die **Notion API** nutzt, um Tasks aus einer Notion-Datenbank abzurufen und in einem React-Frontend anzuzeigen.

> 🎯 Dieses Projekt wurde als erstes API-Projekt erstellt, um den Datenfluss zwischen Frontend, Backend und einer externen API (Notion) zu verstehen und zu dokumentieren.

---

## 🗂️ Projektstruktur

```
notion_api/
├── server/          # Node.js + Express Backend
│   ├── index.js     # API-Server mit Notion-Anbindung
│   └── package.json
└── frontend/        # React + Vite Frontend
    ├── src/
    │   ├── App.jsx  # Haupt-Komponente (UI, Suche, Filter)
    │   ├── api.js   # Fetch-Funktion zum Backend
    │   └── main.jsx
    └── package.json
```

---

## ⚙️ Wie funktioniert das Projekt?

Das Projekt besteht aus drei Schichten:

```
Browser (React)
    ↓  fetchPages()
Backend (Express auf Port 3001)
    ↓  POST /databases/{id}/query
Notion API
    ↓  Daten zurück
Backend → Frontend → Anzeige
```

### Schritt-für-Schritt-Ablauf:

1. **React** ruft beim Start `fetchPages()` auf (`useEffect`)
2. `fetchPages()` schickt ein `GET /api/pages` an das **Express-Backend**
3. Das **Backend** sendet einen `POST`-Request an die Notion API (`/databases/{id}/query`)
4. **Notion** antwortet mit einer Liste von Datenbankeinträgen (Pages)
5. Das **Backend** reicht die Daten direkt an das Frontend weiter
6. **React** rendert die Tasks mit Titel, Status und Farbe

> 💡 Das Backend dient als Proxy – der Notion-Token bleibt damit sicher im Server und wird nie an den Browser weitergegeben.

---

## 🚀 Installation & Setup

### Voraussetzungen

- [Node.js](https://nodejs.org/) (v18 oder neuer)
- Ein [Notion-Account](https://notion.so) mit einer Datenbank
- Ein Notion Integration Token

### 1. Notion vorbereiten

1. Gehe zu [https://www.notion.so/my-integrations](https://www.notion.so/my-integrations)
2. Erstelle eine neue Integration → du erhältst einen **Secret Token**
3. Öffne deine Notion-Datenbank → klicke auf `...` → `Connections` → füge deine Integration hinzu
4. Kopiere die **Datenbank-ID** aus der URL:
   ```
   https://notion.so/DeinWorkspace/HIER-IST-DIE-DATABASE-ID?v=...
   ```

### 2. Repository klonen

```bash
git clone https://github.com/Ahmadizaldeen/notion_api.git
cd notion_api
```

### 3. Backend einrichten

```bash
cd server
npm install
```

Erstelle eine `.env`-Datei im `server/`-Ordner:

```env
NOTION_TOKEN=secret_deinTokenHier
NOTION_DATABASE_ID=deineDatabanIdHier
```

Backend starten:

```bash
npm run dev    # mit Hot-Reload (node --watch)
# oder
npm start      # ohne Hot-Reload
```

Der Server läuft auf: `http://localhost:3001`

### 4. Frontend einrichten

```bash
cd ../frontend
npm install
npm run dev
```

Das Frontend läuft auf: `http://localhost:5173`

---

## 🗃️ Notion Datenbank-Struktur

Die Datenbank muss folgende Properties haben:

| Property | Typ    | Beschreibung        |
|----------|--------|---------------------|
| `Aufgabe`| Title  | Name der Aufgabe    |
| `Status` | Status | z.B. "In Progress"  |

> ⚠️ Die Property-Namen müssen exakt so heißen, da sie im Code direkt referenziert werden (`page.properties.Aufgabe`, `page.properties.Status`).

---

## 🌐 API-Endpunkte (Backend)

| Methode | Endpunkt     | Beschreibung                              |
|---------|--------------|-------------------------------------------|
| GET     | `/api/pages` | Gibt alle Einträge der Notion-Datenbank zurück |

**Beispiel-Antwort:**
```json
[
  {
    "id": "abc123",
    "properties": {
      "Aufgabe": { "title": [{ "plain_text": "Website bauen" }] },
      "Status": { "status": { "name": "In Progress", "color": "blue" } }
    }
  }
]
```

---

## 🎨 Features im Frontend

- **Task-Liste** – zeigt alle Aufgaben aus Notion an
- **Suche** – filtert Tasks nach Titel (live, case-insensitive)
- **Status-Filter** – Buttons zum Filtern nach Status (dynamisch aus den Daten generiert)
- **Farb-Badges** – Status wird farbig angezeigt (blau, rot, grün, gelb, grau)

---

## 📚 Gelernte Konzepte

Dieses Projekt hat folgende Konzepte abgedeckt:

- **REST API** – Wie man eine externe API anspricht (Notion)
- **Express.js** – Eigenen API-Server bauen mit Routen
- **CORS** – Warum Frontend und Backend auf verschiedenen Ports ein Problem sind und wie man es löst
- **Umgebungsvariablen** – Secrets sicher mit `.env` und `dotenv` verwalten
- **React Hooks** – `useState` für Zustand, `useEffect` für API-Calls beim Start
- **Proxy-Pattern** – Backend schützt API-Keys vor dem Browser

---

## 🔒 Sicherheit

- Der `NOTION_TOKEN` wird **niemals** ans Frontend weitergegeben
- Die `.env`-Datei sollte in `.gitignore` stehen (niemals committen!)

Erstelle dafür eine `.gitignore` im `server/`-Ordner:

```
node_modules/
.env
```

---

## 🛠️ Tech Stack

| Bereich   | Technologie              |
|-----------|--------------------------|
| Frontend  | React, Vite              |
| Backend   | Node.js, Express 5       |
| HTTP      | Axios (Backend → Notion) |
| API       | Notion API v2022-06-28   |
| Config    | dotenv                   |

---

## 👤 Autor

**Ahmadizaldeen** – Erstes API-Projekt 🎉
