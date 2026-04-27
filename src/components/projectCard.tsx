interface Project {
  title: string;
  category: "Mobile" | "Web" | "Diseño";
}

const badgeStyles: Record<Project["category"], string> = {
  Mobile: "bg-[var(--color-White)] text-black",
  Web:    "bg-[var(--color-White)] text-black",
  Diseño: "bg-[var(--color-White)] text-black",
};

export function ProjectCard({ title, category }: Project) {
  return (
    <div className="
      bg-gradient-to-br from-[var(--color-Purple-600)] to-[var(--color-Purple-700)]
      rounded-2xl shadow-md p-5 flex flex-col gap-3
      hover:from-[var(--color-Purple-500)] hover:to-[var(--color-Purple-600)]
      transition-all duration-300 hover:shadow-xl hover:scale-[1.02]
    ">
      
      <h3 className="text-lg font-semibold text-white">
        {title}
      </h3>

      <span className={`text-xs font-medium px-3 py-1 rounded-full w-fit ${badgeStyles[category]}`}>
        {category}
      </span>

    </div>
  );
}