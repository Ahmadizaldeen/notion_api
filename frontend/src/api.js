
const API_URL = "http://localhost:3001";//backend

export async function fetchPages() {
  const res = await fetch(`${API_URL}/api/pages`);
  if (!res.ok) {
    throw new Error("API Fehler");
  }
  return res.json();
}
/*
Frontend ruft fetchPages() auf.

Frontend schickt eine Anfrage an Backend (localhost:3001).

Backend fragt bei der Notion API nach den Daten.

Notion schickt Daten an Backend.

Backend reicht diese Daten an das Frontend weiter.

fetchPages() liefert die fertigen Daten als Objekt zurück.
*/