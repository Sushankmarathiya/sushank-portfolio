import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SKILL_CATEGORIES } from '../data/skills'
import { SectionHeader } from '../components/ui/SectionHeader'

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [activeSkill, setActiveSkill] = useState<{
    name: string
    note: string
    category: string
  } | null>(null)

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory)

  return (
    <section
      className="relative border-t border-[#142B45]/10 bg-[#EAE3D7]/60 px-6 py-24 text-[#142B45] sm:px-10 md:py-32 lg:px-14"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader
          index="03"
          eyebrow="Skills and Technologies"
          title="Tools of My"
          serifWord="Craft."
          description="Explore across programming, data science and AI, full stack web engineering, and everyday development tools. Select any skill to inspect its role."
        />

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
              selectedCategory === 'all'
                ? 'text-[#F5F0E6]'
                : 'border border-[#142B45]/15 bg-[#F5F0E6] text-[#142B45] hover:border-[#FF765E]'
            }`}
          >
            {selectedCategory === 'all' && (
              <motion.span
                layoutId="skills-tab"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-full bg-[#142B45]"
              />
            )}
            <span className="relative z-10">All Categories</span>
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const active = selectedCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                  active
                    ? 'text-[#F5F0E6]'
                    : 'border border-[#142B45]/15 bg-[#F5F0E6] text-[#142B45] hover:border-[#FF765E]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#142B45]"
                  />
                )}
                <span className="relative z-10">{category.title}</span>
              </button>
            )
          })}
        </div>

        {/* Interactive Skill Inspector Strip */}
        <div className="mb-10 flex min-h-[58px] flex-col justify-between gap-3 rounded-2xl border border-[#142B45]/15 bg-[#F5F0E6] px-6 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <motion.span
              animate={{ scale: activeSkill ? [1, 1.35, 1] : 1 }}
              transition={{ duration: 0.35 }}
              key={activeSkill?.name ?? 'idle'}
              className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FF765E]"
            />
            <span className="font-mono text-xs tracking-wider text-[#142B45] uppercase">
              {activeSkill ? activeSkill.name : 'Interactive Skill Inspector'}
            </span>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={activeSkill?.name ?? 'default-note'}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="text-sm text-[#718096]"
            >
              {activeSkill
                ? `${activeSkill.category} — ${activeSkill.note}`
                : 'Hover or click any technology pill below to inspect how it fits into my workflow.'}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* 4 Category Editorial Blocks */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleCategories.map((category) => (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col justify-between rounded-3xl border border-[#142B45]/12 bg-[#F5F0E6] p-7 transition-colors duration-300 hover:border-[#142B45]/30 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#FF765E]">
                    {category.index}
                  </span>
                  <span className="font-mono text-[11px] text-[#718096]">
                    {category.items.length} skills
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#142B45] sm:text-2xl">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#718096]">{category.tagline}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#142B45]/10 pt-5">
                {category.items.map((skill) => {
                  const isSelected = activeSkill?.name === skill.name
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onMouseEnter={() =>
                        setActiveSkill({
                          name: skill.name,
                          note: skill.note,
                          category: category.title,
                        })
                      }
                      onClick={() =>
                        setActiveSkill({
                          name: skill.name,
                          note: skill.note,
                          category: category.title,
                        })
                      }
                      className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 ${
                        isSelected
                          ? 'border-[#142B45] bg-[#142B45] text-[#FFFFFF] shadow-sm'
                          : 'border-[#142B45]/18 bg-[#EAE3D7]/65 text-[#142B45] hover:-translate-y-0.5 hover:border-[#FF765E] hover:bg-[#FF765E] hover:text-[#0D1D30]'
                      }`}
                    >
                      {skill.name}
                    </button>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
