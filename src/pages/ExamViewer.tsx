import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, BookmarkPlus, BookmarkCheck, ChevronDown, ChevronUp, Image as ImageIcon } from 'lucide-react'
import { examQuestions, type ExamQuestion } from '../data/examData'

const diagramMap: Record<string, string> = {
  'q1-a': '/diagrams/switching_timing.png',
  'q2-b': '/diagrams/hec_operation.png',
  'q2-d': '/diagrams/cdma_system.png',
  'q4-c': '/diagrams/sip_call_flow.png',
}

export default function ExamViewer() {
  const [showSolutions, setShowSolutions] = useState<Record<string, boolean>>({})
  const [markedQuestions, setMarkedQuestions] = useState<Record<string, boolean>>({})
  const [expandedQuestions, setExpandedQuestions] = useState<Record<number, boolean>>({
    1: true, 2: true, 3: true, 4: true
  })

  const toggleSolution = (id: string) => {
    setShowSolutions(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleMarked = (id: string) => {
    setMarkedQuestions(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleExpanded = (qId: number) => {
    setExpandedQuestions(prev => ({ ...prev, [qId]: !prev[qId] }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Exam Viewer</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            View all exam questions. Click "Show Solution" to reveal answers.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs px-3 py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full font-medium">
            {examQuestions.length} Questions
          </span>
          <span className="text-xs px-3 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full font-medium">
            60 Total Marks
          </span>
        </div>
      </div>

      {examQuestions.map((question: ExamQuestion) => (
        <motion.div
          key={question.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
        >
          {/* Question Header */}
          <button
            onClick={() => toggleExpanded(question.id)}
            className="w-full flex items-center justify-between p-5 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-bold text-sm">
                Q{question.id}
              </span>
              <div className="text-left">
                <h2 className="font-semibold text-gray-900 dark:text-white">{question.title}</h2>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-gray-500 dark:text-gray-400">{question.chapter}</span>
                  <span className="text-xs text-gray-300 dark:text-gray-600">|</span>
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400">{question.totalMarks} Marks</span>
                </div>
              </div>
            </div>
            {expandedQuestions[question.id] ? (
              <ChevronUp className="h-5 w-5 text-gray-400" />
            ) : (
              <ChevronDown className="h-5 w-5 text-gray-400" />
            )}
          </button>

          <AnimatePresence>
            {expandedQuestions[question.id] && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="px-5 pb-5 space-y-4">
                  {question.subQuestions.map((sq) => (
                    <div
                      key={sq.id}
                      className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50/50 dark:bg-gray-900/30"
                    >
                      {/* Sub-question header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 flex-1">
                          <span className="flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-md bg-gray-200 dark:bg-gray-700 text-xs font-bold text-gray-700 dark:text-gray-300">
                            {sq.number}
                          </span>
                          <div className="flex-1">
                            <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed">
                              {sq.text}
                            </p>
                            <div className="flex items-center gap-3 mt-2">
                              <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                                sq.type === 'calculation' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' :
                                sq.type === 'diagram' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300' :
                                sq.type === 'explanation' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' :
                                sq.type === 'derivation' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' :
                                'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                              }`}>
                                {sq.type.charAt(0).toUpperCase() + sq.type.slice(1)}
                              </span>
                              <span className="text-xs text-gray-500 dark:text-gray-400">
                                {sq.marks} Mark{sq.marks > 1 ? 's' : ''}
                              </span>
                              {sq.diagramNeeded && (
                                <span className="flex items-center gap-1 text-xs text-orange-600 dark:text-orange-400">
                                  <ImageIcon className="h-3 w-3" />
                                  Diagram included
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => toggleMarked(sq.id)}
                            className={`p-1.5 rounded-md transition-colors ${
                              markedQuestions[sq.id]
                                ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
                                : 'hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-400'
                            }`}
                            title={markedQuestions[sq.id] ? 'Remove bookmark' : 'Bookmark for review'}
                          >
                            {markedQuestions[sq.id] ? <BookmarkCheck className="h-4 w-4" /> : <BookmarkPlus className="h-4 w-4" />}
                          </button>
                          <button
                            onClick={() => toggleSolution(sq.id)}
                            className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                              showSolutions[sq.id]
                                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                            }`}
                          >
                            {showSolutions[sq.id] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                            {showSolutions[sq.id] ? 'Hide' : 'Show'}
                          </button>
                        </div>
                      </div>

                      {/* Solution section */}
                      <AnimatePresence>
                        {showSolutions[sq.id] && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
                              {/* Answer */}
                              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3">
                                <p className="text-xs font-semibold text-green-700 dark:text-green-400 uppercase tracking-wide mb-1">Answer</p>
                                <p className="text-sm text-green-800 dark:text-green-300">{sq.answer}</p>
                              </div>

                              {/* Solution steps */}
                              <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
                                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">Solution Steps</p>
                                <div className="space-y-1.5">
                                  {sq.solution.map((step, i) => (
                                    <p key={i} className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                                      {step}
                                    </p>
                                  ))}
                                </div>
                              </div>

                              {/* Formulas */}
                              {sq.formulas && sq.formulas.length > 0 && (
                                <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-3">
                                  <p className="text-xs font-semibold text-purple-700 dark:text-purple-400 uppercase tracking-wide mb-2">Formulas Used</p>
                                  <div className="space-y-1">
                                    {sq.formulas.map((formula, i) => (
                                      <code key={i} className="block text-sm text-purple-800 dark:text-purple-300 font-mono bg-purple-100/50 dark:bg-purple-900/30 px-2 py-1 rounded">
                                        {formula}
                                      </code>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Diagram */}
                              {sq.diagramNeeded && diagramMap[sq.id] && (
                                <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide p-3 pb-0">
                                    Diagram
                                  </p>
                                  <img
                                    src={diagramMap[sq.id]}
                                    alt={sq.diagramDescription || 'Diagram'}
                                    className="w-full max-h-96 object-contain"
                                  />
                                  {sq.diagramDescription && (
                                    <p className="text-xs text-gray-500 dark:text-gray-400 px-3 pb-3 italic">
                                      {sq.diagramDescription}
                                    </p>
                                  )}
                                </div>
                              )}

                              {/* Book reference */}
                              <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700/50 px-3 py-2 rounded-lg">
                                <span className="font-medium">Book Reference:</span>
                                <span>{sq.bookRef.chapter} - {sq.bookRef.section} ({sq.bookRef.page})</span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  )
}
