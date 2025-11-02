"use client"

interface CategoryShowcaseProps {
  categories: string[]
  selectedCategory: string | null
  onSelectCategory: (category: string | null) => void
}

export default function CategoryShowcase({ categories, selectedCategory, onSelectCategory }: CategoryShowcaseProps) {
  return (
    <section className="bg-white py-8 md:py-12 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-foreground mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`p-6 rounded-lg border-2 transition-all text-center ${
                selectedCategory === category
                  ? "border-primary bg-primary bg-opacity-10"
                  : "border-border hover:border-primary"
              }`}
            >
              <div className="w-16 h-16 bg-secondary rounded-lg mx-auto mb-3 flex items-center justify-center">
                <span className="text-2xl">📦</span>
              </div>
              <p className="font-medium text-sm text-foreground">{category}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
