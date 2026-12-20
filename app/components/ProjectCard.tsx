// components/ProjectCard.tsx
interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  goal: number;
  raised: number;
  image: string;
}

export default function ProjectCard({ project }: { project: Project }) {
  const percent = Math.min(Math.round((project.raised / project.goal) * 100), 100);
  const remaining = project.goal - project.raised;

  // Сандарды ыңғайлы форматта көрсету (5 000 000 → 5,0 млн)
  const formatMoney = (amount: number) => {
    if (amount >= 1000000) return (amount / 1000000).toFixed(1) + " млн ₸";
    if (amount >= 1000) return (amount / 1000).toFixed(0) + " мың ₸";
    return amount + " ₸";
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden">
      {/* Сурет */}
      <div className="h-48 bg-gray-200 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-5">
        {/* Категория */}
        <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-medium px-2 py-1 rounded">
          {project.category}
        </span>

        {/* Атауы */}
        <h3 className="text-lg font-bold text-gray-800 mt-2 mb-1">
          {project.title}
        </h3>

        {/* Сипаттама */}
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Прогресс бар */}
        <div className="mb-2">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Жиналды</span>
            <span className="font-semibold text-emerald-600">{percent}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-emerald-500 h-2 rounded-full transition-all"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* Қаржы мәліметтері */}
        <div className="flex justify-between text-sm mt-3">
          <div>
            <p className="text-gray-400 text-xs">Жиналған</p>
            <p className="font-semibold text-gray-700">{formatMoney(project.raised)}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-400 text-xs">Қалған</p>
            <p className="font-semibold text-gray-700">{formatMoney(remaining)}</p>
          </div>
        </div>

        {/* Мақсат */}
        <div className="mt-2 text-xs text-gray-400">
          Мақсат: {formatMoney(project.goal)}
        </div>
      </div>
    </div>
  );
}
