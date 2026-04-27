import { useState, useEffect } from "react";

interface Project {
  title: string;
  category: "Mobile" | "Web" | "Diseño";
}

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/1BTyB1wx4gAGxZL4DfnTw9HmWDj6lLo-i/export?format=csv&gid=603647357";

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch(SHEET_URL);
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

        const csv = await res.text();
        const rows = csv.trim().split("\n").slice(1);

        const parsed: Project[] = rows.map((line) => {
          const [title, category] = line.split(",");
          return {
            title: title.trim(),
            category: category.trim() as Project["category"],
          };
        });

        setProjects(parsed);
      } catch {
        setError("No se pudieron cargar los proyectos.");
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  return { projects, loading, error };
}