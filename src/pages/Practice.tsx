import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, RotateCcw, CheckCircle, XCircle, Timer, Send, ChevronRight, AlertCircle } from 'lucide-react'
import { examQuestions } from '../data/examData'

const TOTAL_TIME = 180 * 60 // 3 hours in seconds

export default function Practice() {
  const [started, setStarted] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(TOTAL_TIME)
  const [isPaused, setIsPaused] = useState(false)
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0)
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false)

  const allSubQuestions = examQuestions.flatMap(q =>
    q.subQuestions.map(sq => ({ ...sq, parentId: q.id, parentTitle: q.title }))
  )

  const currentSq = allSubQuestions[currentQuestionIdx]

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  useEffect(() => {
    if (!started || isPaused || submitted) return
    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          setSubmitted(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [started, isPaused, submitted])

  const handleAnswer = (sqId: string, answer: string) => {
    if (submitted) return
    setUserAnswers(prev => ({ ...prev, [sqId]: answer }))
  }

  const handleSubmit = useCallback(() => {
    setShowConfirmSubmit(false)
    setSubmitted(true)
  }, [])

  const handleRestart = () => {
    setStarted(false)
    setTimeRemaining(TOTAL_TIME)
    setIsPaused(false)
    setCurrentQuestionIdx(0)
    setUserAnswers({})
    setSubmitted(false)
    setShowConfirmSubmit(false)
  }

  const answeredCount = Object.keys(userAnswers).filter(k => userAnswers[k].trim()).length
  const progress = allSubQuestions.length > 0 ? (answeredCount / allSubQuestions.length) * 100 : 0

  if (!started) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Practice Mode</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Simulate the exam environment with a timer. Answer all questions and submit when ready.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="text-center py-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-4">
              <Timer className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Exam Simulation</h2>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
              <p>Duration: 3 hours</p>
              <p>Total Questions: {allSubQuestions.length}</p>
              <p>Total Marks: 60</p>
              <p>Type your answers in the text areas provided</p>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3 mb-6 max-w-md mx-auto">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-yellow-600 dark:text-yellow-400 mt-0.5" />
                <p className="text-xs text-yellow-700 dark:text-yellow-300 text-left">
                  This is a simulation environment. After submission, compare your answers with the detailed solutions provided in the Solutions section.
                </p>
              </div>
            </div>

            <button
              onClick={() => setStarted(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
            >
              <Play className="h-4 w-4" />
              Start Practice Exam
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Practice Results</h1>
          <button
            onClick={handleRestart}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-sm font-medium"
          >
            <RotateCcw className="h-4 w-4" />
            Restart
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{formatTime(TOTAL_TIME - timeRemaining)}</p>
              <p className="text-xs text-blue-600 dark:text-blue-400">Time Used</p>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <p className="text-2xl font-bold text-green-700 dark:text-green-300">{answeredCount}</p>
              <p className="text-xs text-green-600 dark:text-green-400">Answered</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">{allSubQuestions.length - answeredCount}</p>
              <p className="text-xs text-yellow-600 dark:text-yellow-400">Unanswered</p>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">{Math.round(progress)}%</p>
              <p className="text-xs text-purple-600 dark:text-purple-400">Completion</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Your Answers</h3>
            {allSubQuestions.map((sq) => (
              <div key={sq.id} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                <div className="p-3 bg-gray-50 dark:bg-gray-700/50">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400">Q{sq.parentId}{sq.number}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{sq.marks} marks</span>
                    {userAnswers[sq.id]?.trim() ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-400" />
                    )}
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{sq.text}</p>
                </div>
                <div className="p-3">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Your Answer</p>
                  <p className="text-sm text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-900/50 p-2 rounded">
                    {userAnswers[sq.id] || <span className="text-red-400 italic">Not answered</span>}
                  </p>
                </div>
                <div className="p-3 bg-green-50 dark:bg-green-900/20 border-t border-green-200 dark:border-green-800">
                  <p className="text-xs font-semibold text-green-700 dark:text-green-400 uppercase tracking-wide mb-1">Reference Answer</p>
                  <p className="text-sm text-green-800 dark:text-green-300">{sq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Timer and Progress Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono text-sm font-bold ${
              timeRemaining < 600 ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300' :
              timeRemaining < 1800 ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300' :
              'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
            }`}>
              <Timer className="h-4 w-4" />
              {formatTime(timeRemaining)}
            </div>
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500"
            >
              {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {currentQuestionIdx + 1} / {allSubQuestions.length}
            </span>
            <button
              onClick={() => setShowConfirmSubmit(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              <Send className="h-3.5 w-3.5" />
              Submit
            </button>
          </div>
        </div>

        {/* Progress */}
        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 transition-all duration-300"
            style={{ width: `${((currentQuestionIdx + 1) / allSubQuestions.length) * 100}%` }}
          />
        </div>

        {/* Overall progress */}
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Answered: {answeredCount}/{allSubQuestions.length}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {Math.round(progress)}% complete
          </span>
        </div>
      </div>

      {/* Question Navigation */}
      <div className="flex gap-1 overflow-x-auto pb-2">
        {allSubQuestions.map((sq, idx) => (
          <button
            key={sq.id}
            onClick={() => setCurrentQuestionIdx(idx)}
            className={`flex-shrink-0 w-10 h-10 rounded-lg text-xs font-bold transition-colors ${
              idx === currentQuestionIdx
                ? 'bg-blue-600 text-white'
                : userAnswers[sq.id]?.trim()
                  ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {sq.parentId}{sq.number}
          </button>
        ))}
      </div>

      {/* Question Card */}
      <motion.div
        key={currentSq.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5"
      >
        <div className="flex items-start gap-3 mb-4">
          <span className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-bold text-sm flex items-center justify-center">
            Q{currentSq.parentId}{currentSq.number}
          </span>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{currentSq.parentTitle}</p>
            <p className="text-sm text-gray-800 dark:text-gray-200 font-medium mt-1">{currentSq.text}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400">
                {currentSq.marks} marks
              </span>
              <span className={`text-xs px-2 py-0.5 rounded font-medium capitalize ${
                currentSq.type === 'calculation' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300' :
                currentSq.type === 'diagram' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300' :
                'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
              }`}>
                {currentSq.type}
              </span>
            </div>
          </div>
        </div>

        <textarea
          value={userAnswers[currentSq.id] || ''}
          onChange={(e) => handleAnswer(currentSq.id, e.target.value)}
          placeholder="Type your answer here..."
          className="w-full h-40 p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />

        <div className="flex items-center justify-between mt-4">
          <button
            onClick={() => setCurrentQuestionIdx(Math.max(0, currentQuestionIdx - 1))}
            disabled={currentQuestionIdx === 0}
            className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <button
            onClick={() => setCurrentQuestionIdx(Math.min(allSubQuestions.length - 1, currentQuestionIdx + 1))}
            disabled={currentQuestionIdx === allSubQuestions.length - 1}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>

      {/* Confirm Submit Modal */}
      {showConfirmSubmit && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full border border-gray-200 dark:border-gray-700 shadow-xl"
          >
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Submit Exam?</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              You have answered {answeredCount} out of {allSubQuestions.length} questions ({Math.round(progress)}%).
              {answeredCount < allSubQuestions.length && ' Some questions are still unanswered.'}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmSubmit(false)}
                className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm font-medium"
              >
                Continue Exam
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm font-medium"
              >
                Submit Now
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Paused Overlay */}
      {isPaused && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 text-center border border-gray-200 dark:border-gray-700">
            <Pause className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Exam Paused</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Click below to resume</p>
            <button
              onClick={() => setIsPaused(false)}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
            >
              Resume
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
