import { Link } from 'react-router-dom';
import Navbar from './Navbar';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <img 
              src="/logo.png" 
              alt="Tasktopia Logo" 
              className="h-24 w-24 sm:h-32 sm:w-32 object-contain"
            />
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Tasktopia
          </h1>
          <p className="text-xl sm:text-2xl text-indigo-600 font-semibold mb-6">
            Organize. Prioritize. Achieve.
          </p>
          <p className="text-base sm:text-lg text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            The productivity system designed for students. Manage your assignments, deadlines, and study tasks in one organized workspace.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/register"
              className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Get Started Free
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto bg-white text-indigo-600 px-8 py-3.5 rounded-lg font-semibold border-2 border-indigo-600 hover:bg-indigo-50 transition-all shadow-sm hover:shadow-md"
            >
              Login
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Organize Everything</h3>
            <p className="text-gray-600">
              Keep all your assignments, deadlines, and study tasks in one place. No more scattered notes or forgotten deadlines.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Deadlines</h3>
            <p className="text-gray-600">
              Never miss a deadline again. Overdue tasks are automatically highlighted so you always know what needs immediate attention.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Priority Focus</h3>
            <p className="text-gray-600">
              Sort and filter tasks by priority and due date. Focus on what matters most and stay on top of your studies.
            </p>
          </div>
        </div>

        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Built for Students</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Tasktopia understands the unique challenges students face. From managing multiple subjects to tracking exam dates, 
            we've designed every feature with your academic success in mind.
          </p>
        </div>
      </div>
    </div>
  );
}

