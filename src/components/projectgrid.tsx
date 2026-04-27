import { useState } from "react";
import { ProjectCard } from "./projectCard";
import { useProjects } from "../hooks/useProjects";



type Category = "Todos" | "Mobile" | "Web" | "Diseño";
const CATEGORIES: Category[] = ["Todos", "Mobile", "Web", "Diseño"];

function SkeletonCard() {
    return (
        <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col gap-3 animate-pulse">
            <div className="h-5 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-1/4" />
        </div>
    );
}

export function ProjectGrid() {
    const { projects, loading, error } = useProjects(); // 👈 viene del hook
    const [activeCategory, setActiveCategory] = useState<Category>("Todos");

    const filtered =
        activeCategory === "Todos"
            ? projects
            : projects.filter((p) => p.category === activeCategory);

    if (error) return (
        <div className="flex justify-center items-center py-20">
            <p className="text-red-500 font-medium">⚠️ {error}</p>
        </div>
    );

    return (


        <section className="px-6 py-10">

            <div className="mb-8">
                <h2 className="text-3xl font-bold text-center">Mis proyectos</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-2 rounded-full"></div>
            </div>

            <div className="flex gap-2 flex-wrap mb-8">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-300
                        ${activeCategory === cat
                                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent"
                                : "bg-white text-gray-600 border-gray-300 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white hover:border-transparent"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {loading && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
                </div>
            )}

            {!loading && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {filtered.length > 0 ? (
                        filtered.map((project, i) => <ProjectCard key={i} {...project} />)
                    ) : (
                        <p className="text-gray-400 col-span-3 text-center">
                            No hay proyectos en esta categoría.
                        </p>
                    )}
                </div>
            )}
        </section>
    );
}