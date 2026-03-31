type Project = {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
};

export default function ProjectCard({
  title,
  description,
  tech,
  github,
  demo,
}: Project) {
  return (
    <div
      className="
        group relative p-6 rounded-xl border
        bg-linear-to-br from-white to-gray-50
        dark:from-gray-900 dark:to-gray-800
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-xl
      "
    >
      {/* Accent Border */}
      <div className="absolute left-0 top-0 h-full w-1 bg-blue-600 rounded-l-xl" />

      <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
        {title}
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </h3>

      <p className="text-gray-600 dark:text-gray-400 mb-5">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 mb-5">
        {tech.map((item) => (
          <span
            key={item}
            className="
              text-xs px-3 py-1 rounded-full
              bg-gray-200 dark:bg-gray-700
              text-gray-800 dark:text-gray-200
            "
          >
            {item}
          </span>
        ))}
      </div>

      <div className="flex gap-6 text-sm font-medium">
        {github && (
          <a
            href={github}
            target="_blank"
            className="
              text-blue-600 dark:text-blue-400
              hover:underline
            "
          >
            GitHub
          </a>
        )}

        {demo && (
          <a
            href={demo}
            target="_blank"
            className="
              text-blue-600 dark:text-blue-400
              hover:underline
            "
          >
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}