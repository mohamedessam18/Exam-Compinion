import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, BookOpen, BarChart3, ArrowRight, TrendingUp, Layers } from 'lucide-react'
import { topicMapData, examQuestions } from '../data/examData'

export default function ExamMap() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null)

  const maxFrequency = Math.max(...topicMapData.map(t => t.frequency))

  const chapterStats = [
    { chapter: 'Ch.1', title: 'WAN Technology', marks: 15, color: 'bg-blue-500', lightColor: 'bg-blue-50 dark:bg-blue-900/20' },
    { chapter: 'Ch.2', title: 'ATM', marks: 8, color: 'bg-indigo-500', lightColor: 'bg-indigo-50 dark:bg-indigo-900/20' },
    { chapter: 'Ch.3', title: 'Spread Spectrum', marks: 7, color: 'bg-purple-500', lightColor: 'bg-purple-50 dark:bg-purple-900/20' },
    { chapter: 'Ch.4', title: 'Cellular Networks', marks: 10, color: 'bg-orange-500', lightColor: 'bg-orange-50 dark:bg-orange-900/20' },
    { chapter: 'Ch.5', title: 'Multimedia & VoIP', marks: 10, color: 'bg-green-500', lightColor: 'bg-green-50 dark:bg-green-900/20' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Exam Map</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Visual overview of question-to-topic-to-chapter mapping and mark distribution.
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Questions', value: examQuestions.length, icon: BookOpen, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20' },
          { label: 'Total Marks', value: 60, icon: BarChart3, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-900/20' },
          { label: 'Topics Covered', value: topicMapData.length, icon: Layers, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-900/20' },
          { label: 'Chapters', value: 5, icon: MapPin, color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/20' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Chapter Distribution */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          Mark Distribution by Chapter
        </h2>
        <div className="space-y-3">
          {chapterStats.map((ch) => {
            const percentage = (ch.marks / 60) * 100
            return (
              <div key={ch.chapter} className="flex items-center gap-3">
                <div className="flex items-center gap-2 w-48">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400">
                    {ch.chapter}
                  </span>
                  <span className="text-sm text-gray-700 dark:text-gray-300 truncate">{ch.title}</span>
                </div>
                <div className="flex-1 h-6 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className={`h-full ${ch.color} rounded-full flex items-center justify-end px-2`}
                  >
                    <span className="text-xs font-bold text-white">{ch.marks}M</span>
                  </motion.div>
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400 w-12 text-right">{percentage.toFixed(0)}%</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Topic Map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Topic List */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-5 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <MapPin className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              Question → Topic → Chapter Map
            </h2>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {topicMapData.map((topic, index) => (
              <motion.button
                key={topic.questionId + topic.topic}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedTopic(selectedTopic === topic.questionId ? null : topic.questionId)}
                className={`w-full flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors text-left ${
                  selectedTopic === topic.questionId ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                }`}
              >
                <span className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-bold text-sm flex items-center justify-center">
                  {topic.questionId}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{topic.topic}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-gray-500 dark:text-gray-400">{topic.chapter}</span>
                    <ArrowRight className="h-3 w-3 text-gray-400" />
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Repeated: {topic.frequency}x
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <TrendingUp className="h-4 w-4 text-gray-400" />
                    <div className="w-16 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: `${(topic.frequency / maxFrequency) * 100}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded">
                    {topic.marks}M
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Important Areas */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            High-Yield Areas
          </h2>
          <div className="space-y-3">
            {topicMapData
              .sort((a, b) => b.marks - a.marks)
              .slice(0, 6)
              .map((topic, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    i === 0 ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300' :
                    i === 1 ? 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300' :
                    i === 2 ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300' :
                    'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                  }`}>
                    {i + 1}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{topic.topic}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{topic.chapter}</p>
                  </div>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400">{topic.marks}M</span>
                </div>
              ))}
          </div>

          <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Exam Strategy</h3>
            <ul className="space-y-1.5 text-xs text-gray-600 dark:text-gray-400">
              <li className="flex items-start gap-1.5">
                <span className="text-green-500 mt-0.5">•</span>
                <span>Focus on Switching Techniques (Ch.1) - highest marks at 15M</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-green-500 mt-0.5">•</span>
                <span>Cellular Networks (Ch.4) and Multimedia (Ch.5) equally weighted at 10M each</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-green-500 mt-0.5">•</span>
                <span>Understand both theory and calculations for each topic</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-green-500 mt-0.5">•</span>
                <span>Practice delay calculations and frequency reuse problems</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
