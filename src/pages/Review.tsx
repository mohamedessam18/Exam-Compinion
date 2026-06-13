import { useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Search, Tag, BookOpen, Hash, AlertCircle, Star } from 'lucide-react'
import { reviewData } from '../data/examData'

const categoryColors: Record<string, { bg: string; text: string; border: string; icon: typeof Hash }> = {
  formula: {
    bg: 'bg-purple-50 dark:bg-purple-900/20',
    text: 'text-purple-700 dark:text-purple-300',
    border: 'border-purple-200 dark:border-purple-800',
    icon: Hash
  },
  definition: {
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    text: 'text-blue-700 dark:text-blue-300',
    border: 'border-blue-200 dark:border-blue-800',
    icon: BookOpen
  },
  concept: {
    bg: 'bg-green-50 dark:bg-green-900/20',
    text: 'text-green-700 dark:text-green-300',
    border: 'border-green-200 dark:border-green-800',
    icon: Tag
  },
  diagram: {
    bg: 'bg-orange-50 dark:bg-orange-900/20',
    text: 'text-orange-700 dark:text-orange-300',
    border: 'border-orange-200 dark:border-orange-800',
    icon: AlertCircle
  }
}

const chapterColors: Record<string, string> = {
  'Ch.1': 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
  'Ch.2': 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300',
  'Ch.3': 'bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300',
  'Ch.4': 'bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300',
  'Ch.5': 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300',
}

export default function Review() {
  const [filter, setFilter] = useState<string>('all')
  const [search, setSearch] = useState('')

  const filtered = reviewData.filter(item => {
    const matchesCategory = filter === 'all' || item.category === filter
    const matchesSearch = !search ||
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.content.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const categories = ['all', 'formula', 'definition', 'concept', 'diagram']

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-orange-600 dark:text-orange-400" />
          Last Minute Review
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Quick revision with essential formulas, definitions, and key concepts.
        </p>
      </div>

      {/* Search and filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search formulas, definitions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                filter === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Formulas', count: reviewData.filter(r => r.category === 'formula').length, icon: Hash, color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/20' },
          { label: 'Definitions', count: reviewData.filter(r => r.category === 'definition').length, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
          { label: 'Concepts', count: reviewData.filter(r => r.category === 'concept').length, icon: Tag, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-900/20' },
          { label: 'High Priority', count: reviewData.filter(r => r.priority === 'high').length, icon: Star, color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-900/20' },
        ].map((stat) => (
          <div key={stat.label} className={`flex items-center gap-3 p-3 rounded-lg ${stat.bg}`}>
            <stat.icon className={`h-5 w-5 ${stat.color}`} />
            <div>
              <p className="text-lg font-bold text-gray-900 dark:text-white">{stat.count}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Review Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item, index) => {
          const config = categoryColors[item.category]
          const Icon = config.icon
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`rounded-xl border ${config.border} overflow-hidden bg-white dark:bg-gray-800`}
            >
              <div className={`p-4 ${config.bg}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${config.text}`} />
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{item.title}</h3>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${chapterColors[item.chapter] || 'bg-gray-100 dark:bg-gray-700 text-gray-600'}`}>
                      {item.chapter}
                    </span>
                    {item.priority === 'high' && (
                      <Star className="h-3.5 w-3.5 text-orange-500 fill-orange-500" />
                    )}
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                  {item.content}
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded font-medium capitalize ${config.bg} ${config.text}`}>
                    {item.category}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                    item.priority === 'high' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}>
                    {item.priority} priority
                  </span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Important Diagrams Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-orange-600 dark:text-orange-400" />
          Important Diagrams to Remember
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: 'Switching Timing Comparison', img: '/diagrams/switching_timing.png', desc: 'Circuit vs Virtual Circuit vs Datagram timing' },
            { title: 'HEC Operation', img: '/diagrams/hec_operation.png', desc: 'ATM Header Error Control state diagram' },
            { title: 'CDMA System', img: '/diagrams/cdma_system.png', desc: 'Code Division Multiple Access encoding/decoding' },
            { title: 'SIP Call Flow', img: '/diagrams/sip_call_flow.png', desc: 'Session Initiation Protocol message sequences' },
          ].map((diag, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
            >
              <img src={diag.img} alt={diag.title} className="w-full h-40 object-contain bg-white dark:bg-gray-900" />
              <div className="p-3 bg-gray-50 dark:bg-gray-700/50">
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{diag.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{diag.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
