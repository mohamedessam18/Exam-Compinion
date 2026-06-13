import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FileQuestion,
  Lightbulb,
  Map,
  GraduationCap,
  BookOpen,
  LayoutDashboard,
  ArrowRight,
  Clock,
  Award,
  Users
} from 'lucide-react'
import { examInfo } from '../data/examData'

const features = [
  {
    title: 'Exam Viewer',
    description: 'View all exam questions with detailed content and diagrams',
    icon: FileQuestion,
    path: '/exam',
    color: 'bg-blue-500',
    lightColor: 'bg-blue-50 dark:bg-blue-900/20',
    textColor: 'text-blue-700 dark:text-blue-300'
  },
  {
    title: 'Solutions',
    description: 'Complete step-by-step solutions for every question',
    icon: Lightbulb,
    path: '/solutions',
    color: 'bg-green-500',
    lightColor: 'bg-green-50 dark:bg-green-900/20',
    textColor: 'text-green-700 dark:text-green-300'
  },
  {
    title: 'Exam Map',
    description: 'Visual topic-to-chapter mapping with mark distribution',
    icon: Map,
    path: '/map',
    color: 'bg-purple-500',
    lightColor: 'bg-purple-50 dark:bg-purple-900/20',
    textColor: 'text-purple-700 dark:text-purple-300'
  },
  {
    title: 'Last Minute Review',
    description: 'Quick revision with formulas, definitions & key concepts',
    icon: GraduationCap,
    path: '/review',
    color: 'bg-orange-500',
    lightColor: 'bg-orange-50 dark:bg-orange-900/20',
    textColor: 'text-orange-700 dark:text-orange-300'
  },
  {
    title: 'Practice Mode',
    description: 'Simulate the exam with timer and track your answers',
    icon: BookOpen,
    path: '/practice',
    color: 'bg-red-500',
    lightColor: 'bg-red-50 dark:bg-red-900/20',
    textColor: 'text-red-700 dark:text-red-300'
  },
  {
    title: 'Dashboard',
    description: 'Track your progress and exam coverage statistics',
    icon: LayoutDashboard,
    path: '/dashboard',
    color: 'bg-teal-500',
    lightColor: 'bg-teal-50 dark:bg-teal-900/20',
    textColor: 'text-teal-700 dark:text-teal-300'
  }
]

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center py-12 px-4"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 dark:bg-blue-500 mb-6">
          <GraduationCap className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
          {examInfo.course}
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-2">
          Final Exam Companion - {examInfo.semester}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-500 mb-8">
          Prepared for {examInfo.university}
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <Clock className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-700 dark:text-gray-300">{examInfo.duration} Duration</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <Award className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-700 dark:text-gray-300">{examInfo.totalMarks} Total Marks</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <FileQuestion className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-700 dark:text-gray-300">{examInfo.numQuestions} Questions</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <Users className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-700 dark:text-gray-300">{examInfo.examiner}</span>
          </div>
        </div>

        <Link
          to="/exam"
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          Start Exam Viewer
          <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <motion.div
              key={feature.path}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link
                to={feature.path}
                className="group block p-5 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md hover:border-gray-300 dark:hover:border-gray-600 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${feature.lightColor}`}>
                    <Icon className={`h-6 w-6 ${feature.textColor}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {feature.description}
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            </motion.div>
          )
        })}
      </div>

      {/* Course Topics Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700"
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Exam Coverage Areas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { chapter: 'Ch.1', title: 'WAN Technology & Protocols', topics: 'Circuit/Packet Switching, X.25, Frame Relay', marks: 15 },
            { chapter: 'Ch.2', title: 'Asynchronous Transfer Mode (ATM)', topics: 'Cells, Service Categories, HEC', marks: 8 },
            { chapter: 'Ch.3', title: 'Spread Spectrum & CDMA', topics: 'FHSS, DSSS, CDMA Encoding/Decoding', marks: 7 },
            { chapter: 'Ch.4', title: 'Cellular Wireless Networks', topics: 'Fading, Frequency Reuse, 3G/4G', marks: 10 },
            { chapter: 'Ch.5', title: 'Multimedia & VoIP', topics: 'MPEG, SIP, RTP, Real-Time Traffic', marks: 10 },
          ].map((area) => (
            <div key={area.chapter} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <span className="text-xs font-bold px-2 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded">
                {area.chapter}
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{area.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{area.topics}</p>
              </div>
              <span className="text-xs font-medium px-2 py-1 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 rounded">
                ~{area.marks}M
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
