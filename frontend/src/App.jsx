import { useEffect, useState } from "react";
import { fetchPages} from "./api";

function App() {
  const [pages, setPages] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPages()
    .then(setPages)
    .catch(err => setError(err.message))
    .finally(() => setLoading(false));
  }, []);

  const colorMap = {
    blue: "#3b82f6",
    red: "#ef4444",
    green: "#22c55e",
    yellow: "#f59e0b",
    gray: "#6b7280"
  };

  if (loading) return <p>Lädt...</p>;
  if (error) return <p>Fehler: {error}</p>;

  const tasks = pages
    .map((page) => {
      return {
        id: page.id,
        title: page.properties.Aufgabe.title[0]?.plain_text || "Ohne Titel",
        status: page.properties.Status.status?.name || "Unknown",
        color: page.properties.Status.status?.color || "gray",
      };
    })
    .filter((task) => {
      const matchSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchFilter =
        filter === "All" || task.status === filter;

      return matchSearch && matchFilter;
    });

  const uniqueStatuses = [
    "All",
    ...new Set(tasks.map((t) => t.status))
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>

      <h1>📌 Task Dashboard</h1>

      {/* SEARCH */}
      <input
        placeholder="Suche Task..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "8px",
          marginBottom: "10px",
          width: "200px"
        }}
      />

      {/* FILTER */}
      <div style={{ marginBottom: "15px" }}>
        {uniqueStatuses.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            style={{
              marginRight: "5px",
              padding: "5px 10px",
              cursor: "pointer",
              background: filter === s ? "#000" : "#eee",
              color: filter === s ? "#fff" : "#000"
            }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* TASK LIST */}
      <div style={{ display: "grid", gap: "10px" }}>
        {tasks.map((task) => (
          <div
            key={task.id}
            style={{
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              background: "#fff"
            }}
          >
            <h3 style={{ margin: 0 }}>{task.title}</h3>

            <span
              style={{
                display: "inline-block",
                marginTop: "5px",
                padding: "3px 8px",
                borderRadius: "5px",
                backgroundColor: colorMap[task.color],
                color: "white",
                fontSize: "12px"
              }}
            >
              {task.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}


export default App;