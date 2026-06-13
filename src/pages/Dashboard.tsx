import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, BookOpen, CheckCircle, Clock, Star, TrendingUp, Award, Target } from 'lucide-react'
import { examQuestions } from '../data/examData'

interface ProgressData {
  viewedQuestions: string[]
  completedQuestions: string[]
  markedQuestions: string[]
  practiceAttempts: number
  timeSpent: number
}

function loadProgress(): ProgressData {
  const saved = localStorage.getItem('exam_progress')
  if (saved) {
    try {
      return JSON.parse(saved)
    } catch { /* ignore */ }
  }
  return {
    viewedQuestions: [],
    completedQuestions: [],
    markedQuestions: [],
    practiceAttempts: 0,
    timeSpent: 0
  }
}

export default function Dashboard() {
  const [progress, setProgress] = useState<ProgressData>(loadProgress)

  useEffect(() => {
    setProgress(loadProgress())
  }, [])

  const totalSubQuestions = examQuestions.reduce((sum, q) => sum + q.subQuestions.length, 0)
  const completedCount = progress.completedQuestions.length
  const markedCount = progress.markedQuestions.length
  const completionPercent = Math.round((completedCount / totalSubQuestions) * 100)

  const totalMarks = 60
  const marksPerQuestion = totalMarks / totalSubQuestions
  const earnedMarks = Math.round(completedCount * marksPerQuestion)

  const chapterCoverage = [
    { chapter: 'Ch.1', title: 'WAN Technology & Protocols', total: 4, weight: 15 },
    { chapter: 'Ch.2', title: 'ATM Networks', total: 3, weight: 8 },
    { chapter: 'Ch.3', title: 'Spread Spectrum & CDMA', total: 2, weight: 7 },
    { chapter: 'Ch.4', title: 'Cellular Networks', total: 3, weight: 10 },
    { chapter: 'Ch.5', title: 'Multimedia & VoIP', total: 3, weight: 10 },
  ]

  const stats = [
    {
      label: 'Total Questions',
      value: totalSubQuestions,
      icon: BookOpen,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      label: 'Completed',
      value: completedCount,
      icon: CheckCircle,
      color: 'text-green-600 dark:text-green-400',
      bg: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      label: 'Bookmarked',
      value: markedCount,
      icon: Star,
      color: 'text-yellow-600 dark:text-yellow-400',
      bg: 'bg-yellow-50 dark:bg-yellow-900/20'
    },
    {
      label: 'Progress',
      value: `${completionPercent}%`,
      icon: TrendingUp,
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <LayoutDashboard className="h-6 w-6 text-teal-600 dark:text-teal-400" />
          Dashboard
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Track your exam preparation progress.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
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

      {/* Main Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Overall Progress */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            Overall Progress
          </h2>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Exam Completion</span>
              <span className="text-sm font-bold text-gray-900 dark:text-white">{completionPercent}%</span>
            </div>
            <div className="w-full h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completionPercent}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {completedCount} of {totalSubQuestions} sub-questions reviewed
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <Award className="h-6 w-6 text-blue-600 dark:text-blue-400 mx-auto mb-1" />
              <p className="text-xl font-bold text-gray-900 dark:text-white">{earnedMarks}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Est. Marks</p>
            </div>
            <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <Clock className="h-6 w-6 text-purple-600 dark:text-purple-400 mx-auto mb-1" />
              <p className="text-xl font-bold text-gray-900 dark:text-white">{progress.practiceAttempts}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Practice Tests</p>
            </div>
            <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <BookOpen className="h-6 w-6 text-orange-600 dark:text-orange-400 mx-auto mb-1" />
              <p className="text-xl font-bold text-gray-900 dark:text-white">{examQuestions.length}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Main Questions</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h2>
          <div className="space-y-2">
            {[
              { label: 'View Exam', path: '/exam', color: 'bg-blue-600 hover:bg-blue-700' },
              { label: 'Review Mode', path: '/review', color: 'bg-orange-600 hover:bg-orange-700' },
              { label: 'Practice Test', path: '/practice', color: 'bg-green-600 hover:bg-green-700' },
              { label: 'Study Solutions', path: '/solutions', color: 'bg-purple-600 hover:bg-purple-700' },
            ].map((action) => (
              <a
                key={action.path}
                href={`#${action.path}`}
                onClick={(e) => {
                  e.preventDefault()
                  window.location.hash = action.path
                }}
                className={`block w-full text-center px-4 py-2.5 ${action.color} text-white text-sm font-medium rounded-lg transition-colors`}
              >
                {action.label}
              </a>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Study Tips</h3>
            <ul className="space-y-1.5 text-xs text-gray-600 dark:text-gray-400">
              <li className="flex items-start gap-1.5">
                <span className="text-blue-500 mt-0.5">•</span>
                <span>Start with the Review page for quick revision</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-green-500 mt-0.5">•</span>
                <span>Use Practice Mode to simulate exam conditions</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-purple-500 mt-0.5">•</span>
                <span>Bookmark difficult questions for later review</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Chapter Coverage */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          Chapter Coverage
        </h2>
        <div className="space-y-3">
          {chapterCoverage.map((ch) => (
            <div key={ch.chapter} className="flex items-center gap-4">
              <div className="w-32">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400">
                  {ch.chapter}
                </span>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">{ch.title}</p>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-500 dark:text-gray-400">{ch.total} questions</span>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{ch.weight} marks</span>
                </div>
                <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full"
                    style={{ width: `${(ch.weight / 15) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
