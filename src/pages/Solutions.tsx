import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Calculator, FileText, Image as ImageIcon, CheckCircle } from 'lucide-react'
import { examQuestions } from '../data/examData'

const diagramMap: Record<string, string> = {
  'q1-a': '/diagrams/switching_timing.png',
  'q2-b': '/diagrams/hec_operation.png',
  'q2-d': '/diagrams/cdma_system.png',
  'q4-c': '/diagrams/sip_call_flow.png',
}

const typeIcons: Record<string, typeof Calculator> = {
  calculation: Calculator,
  explanation: FileText,
  diagram: ImageIcon,
  comparison: CheckCircle,
  derivation: BookOpen,
}

export default function Solutions() {
  const [filter, setFilter] = useState<string>('all')

  const allSubQuestions = examQuestions.flatMap(q =>
    q.subQuestions.map(sq => ({ ...sq, parentQuestion: q }))
  )

  const filtered = filter === 'all'
    ? allSubQuestions
    : allSubQuestions.filter(sq => sq.type === filter)

  const typeCounts = {
    all: allSubQuestions.length,
    calculation: allSubQuestions.filter(sq => sq.type === 'calculation').length,
    explanation: allSubQuestions.filter(sq => sq.type === 'explanation').length,
    diagram: allSubQuestions.filter(sq => sq.type === 'diagram').length,
    comparison: allSubQuestions.filter(sq => sq.type === 'comparison').length,
    derivation: allSubQuestions.filter(sq => sq.type === 'derivation').length,
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Complete Solutions</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          All solutions with step-by-step explanations derived from the course book.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2">
        {Object.entries(typeCounts).map(([type, count]) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === type
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
            <span className={`ml-1.5 px-1.5 py-0.5 rounded text-xs ${
              filter === type ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
            }`}>
              {count}
            </span>
          </button>
        ))}
      </div>

      {/* Solutions list */}
      <div className="space-y-4">
        {filtered.map((sq, index) => {
          const Icon = typeIcons[sq.type] || FileText
          return (
            <motion.div
              key={sq.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              <div className="p-5">
                {/* Header */}
                <div className="flex items-start gap-3 mb-4">
                  <div className="flex-shrink-0 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                        Q{sq.parentQuestion.id}{sq.number}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                        sq.type === 'calculation' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' :
                        sq.type === 'diagram' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300' :
                        sq.type === 'explanation' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' :
                        sq.type === 'derivation' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' :
                        'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                      }`}>
                        {sq.type}
                      </span>
                      <span className="text-xs text-gray-400 dark:text-gray-500">{sq.marks} marks</span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{sq.text}</p>
                  </div>
                </div>

                {/* Answer */}
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3 mb-3">
                  <p className="text-xs font-semibold text-green-700 dark:text-green-400 uppercase tracking-wide mb-1">Final Answer</p>
                  <p className="text-sm text-green-800 dark:text-green-300">{sq.answer}</p>
                </div>

                {/* Solution Steps */}
                <div className="bg-gray-50 dark:bg-gray-900/40 rounded-lg p-3 mb-3">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">Step-by-Step Solution</p>
                  <div className="space-y-2">
                    {sq.solution.map((step, i) => (
                      <div key={i} className="flex gap-2">
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold flex items-center justify-center mt-0.5">
                          {i + 1}
                        </span>
                        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Formulas */}
                {sq.formulas && sq.formulas.length > 0 && (
                  <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-3 mb-3">
                    <p className="text-xs font-semibold text-purple-700 dark:text-purple-400 uppercase tracking-wide mb-2">Key Formulas</p>
                    <div className="space-y-1.5">
                      {sq.formulas.map((formula, i) => (
                        <code key={i} className="block text-sm text-purple-800 dark:text-purple-300 font-mono bg-purple-100/60 dark:bg-purple-900/30 px-3 py-1.5 rounded">
                          {formula}
                        </code>
                      ))}
                    </div>
                  </div>
                )}

                {/* Diagram */}
                {sq.diagramNeeded && diagramMap[sq.id] && (
                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden mb-3">
                    <div className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
                      <ImageIcon className="h-4 w-4 text-gray-500" />
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Reference Diagram</span>
                    </div>
                    <img
                      src={diagramMap[sq.id]}
                      alt={sq.diagramDescription || 'Diagram'}
                      className="w-full max-h-80 object-contain bg-white"
                    />
                  </div>
                )}

                {/* Book reference */}
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700/50 px-3 py-2 rounded-lg">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span className="font-medium">Source:</span>
                  <span>{sq.bookRef.chapter}, {sq.bookRef.section} — {sq.bookRef.page}</span>
                </div>

                {/* Topic tag */}
                <div className="mt-2">
                  <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded font-medium">
                    Topic: {sq.topic}
                  </span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
