// app/page.tsx
import ProjectCard from "@/components/ProjectCard";

// Уақытша жоба деректері (кейін Supabase-тен аламыз)
const projects = [
  {
    id: 1,
    title: "Алматыдағы жаңа мейрамхана",
    category: "Мейрамхана және кафе",
    description: "Қала орталығында заманауи форматтағы мейрамхана ашу. Қазіргі таңда үй-жай дайын, жабдық қажет.",
    goal: 5000000,
    raised: 3200000,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600",
  },
  {
    id: 2,
    title: "Бордақылау кешені",
    category: "Мал шаруашылығы",
    description: "100 бас ірі қараға арналған бордақылау алаңы. Жер телімі бар, қора құрылысы қажет.",
    goal: 8000000,
    raised: 1500000,
    image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=600",
  },
  {
    id: 3,
    title: "Хостел Қарағандыда",
    category: "Қонақүй және хостел",
    description: "Студенттер мен жұмысшыларға арналған 50 орындық хостел. Ғимарат жалға алынған.",
    goal: 3000000,
    raised: 3000000,
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              СҚ
            </div>
            <span className="text-xl font-bold text-gray-800">Сәттілікке қадам</span>
          </div>
          <nav className="hidden md:flex gap-6 text-gray-600">
            <a href="#" className="hover:text-emerald-600">Басты бет</a>
            <a href="#" className="hover:text-emerald-600">Жобалар</a>
            <a href="#" className="hover:text-emerald-600">Кіру</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Бизнес идеяңызға инвестиция табыңыз
          </h1>
          <p className="text-emerald-100 text-lg max-w-2xl mx-auto">
            Қазақстандағы кәсіпкерлер мен инвесторларды байланыстыратын платформа.
            Пайда үлесі (Profit Share) моделі негізінде.
          </p>
        </div>
      </section>

      {/* Жобалар тізімі */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Белсенді жобалар</h2>
        <p className="text-gray-500 mb-8">Қаржыландыруға ашық бизнес жобалар</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center text-gray-500 text-sm">
          <p>© 2025 Сәттілікке қадам. Барлық құқықтар қорғалған.</p>
          <p className="mt-2 text-xs">
            Ескерту: Платформа пайдаға кепілдік бермейді. Инвестициялық шешімдерді өзіңіз қабылдаңыз.
          </p>
        </div>
      </footer>
    </main>
  );
}
