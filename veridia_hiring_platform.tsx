import { useState, useEffect } from 'react';
import { Users, Briefcase, FileText, LogIn, UserPlus, Bell, Settings, Search, Filter, Download, Eye, CheckCircle, Clock, XCircle, Sparkles, TrendingUp, Award } from 'lucide-react';

const VeridiaHiringPlatform = () => {
  const [currentView, setCurrentView] = useState('landing');
  const [userType, setUserType] = useState<'candidate' | 'admin' | null>(null);
  const [, setIsLoggedIn] = useState(false);
  const [applications, setApplications] = useState([
    { id: 1, name: 'John Doe', position: 'Frontend Developer', date: '2025-10-15', status: 'Under Review', experience: '3 years', email: 'john@example.com' },
    { id: 2, name: 'Sarah Smith', position: 'Backend Developer', date: '2025-10-14', status: 'Shortlisted', experience: '5 years', email: 'sarah@example.com' },
    { id: 3, name: 'Mike Johnson', position: 'UI/UX Designer', date: '2025-10-13', status: 'Rejected', experience: '2 years', email: 'mike@example.com' },
    { id: 4, name: 'Emma Wilson', position: 'Full Stack Developer', date: '2025-10-12', status: 'Under Review', experience: '4 years', email: 'emma@example.com' },
  ]);

  const [candidateData] = useState({
    name: 'Jane Candidate',
    email: 'jane@example.com',
    applications: [
      { id: 1, position: 'Frontend Developer', date: '2025-10-10', status: 'Under Review' }
    ]
  });

  const [floatingElements, setFloatingElements] = useState<Array<{
    id: number;
    x: number;
    y: number;
    size: number;
    duration: number;
    delay: number;
  }>>([]);

  useEffect(() => {
    const elements = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 60 + 20,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 5
    }));
    setFloatingElements(elements);
  }, []);

  const LandingPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {floatingElements.map(el => (
          <div
            key={el.id}
            className="absolute rounded-full bg-white opacity-5 blur-xl animate-float"
            style={{
              left: `${el.x}%`,
              top: `${el.y}%`,
              width: `${el.size}px`,
              height: `${el.size}px`,
              animation: `float ${el.duration}s ease-in-out infinite`,
              animationDelay: `${el.delay}s`
            }}
          />
        ))}
      </div>

      {/* Glassmorphic Navbar */}
      <nav className="relative backdrop-blur-md bg-white/10 border-b border-white/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="w-12 h-12 bg-gradient-to-br from-white/30 to-white/10 backdrop-blur-xl rounded-xl flex items-center justify-center border border-white/20 shadow-xl transform group-hover:scale-110 transition-all duration-300">
              <Briefcase className="w-7 h-7 text-white drop-shadow-lg" />
            </div>
            <span className="text-3xl font-bold text-white drop-shadow-lg">Veridia</span>
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={() => { setCurrentView('login'); setUserType('candidate'); }}
              className="px-6 py-2.5 backdrop-blur-md bg-white/20 text-white rounded-xl border border-white/30 hover:bg-white/30 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <LogIn className="w-4 h-4" />
              <span className="font-semibold">Login</span>
            </button>
            <button 
              onClick={() => { setCurrentView('register'); setUserType('candidate'); }}
              className="px-6 py-2.5 bg-white text-purple-600 rounded-xl hover:bg-white/90 transition-all duration-300 flex items-center space-x-2 shadow-xl hover:shadow-2xl hover:scale-105 font-semibold"
            >
              <UserPlus className="w-4 h-4" />
              <span>Sign Up</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        {/* Hero Section */}
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-flex items-center space-x-2 backdrop-blur-md bg-white/20 px-6 py-3 rounded-full border border-white/30 mb-8 shadow-lg">
            <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
            <span className="text-white font-semibold">New Opportunities Await</span>
          </div>
          <h1 className="text-7xl font-bold text-white mb-6 drop-shadow-2xl animate-slide-up">
            Join the Future at <br/>
            <span className="bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent animate-gradient">Veridia</span>
          </h1>
          <p className="text-2xl text-white/90 max-w-3xl mx-auto drop-shadow-lg animate-slide-up-delay">
            Experience the next generation of hiring. Apply seamlessly, track effortlessly, succeed brilliantly.
          </p>
        </div>

        {/* Glassmorphic Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            { icon: FileText, title: 'Smart Application', desc: 'AI-powered forms that adapt to your profile', color: 'from-blue-400 to-cyan-400', delay: '0s' },
            { icon: Eye, title: 'Real-time Tracking', desc: 'Watch your application progress live with instant updates', color: 'from-purple-400 to-pink-400', delay: '0.1s' },
            { icon: TrendingUp, title: 'Career Growth', desc: 'Join a company that invests in your future', color: 'from-orange-400 to-red-400', delay: '0.2s' }
          ].map((feature, idx) => (
            <div 
              key={idx}
              className="group backdrop-blur-xl bg-white/10 p-8 rounded-3xl border border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 hover:bg-white/20 animate-slide-up"
              style={{ animationDelay: feature.delay }}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-white/80 text-lg">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="backdrop-blur-xl bg-gradient-to-r from-white/20 to-white/10 rounded-3xl p-12 text-center border border-white/30 shadow-2xl animate-fade-in">
          <Award className="w-20 h-20 text-yellow-300 mx-auto mb-6 animate-bounce" />
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl text-white/90 mb-8">Join thousands of successful candidates who found their dream role</p>
          <div className="flex justify-center space-x-4">
            <button 
              onClick={() => { setCurrentView('register'); setUserType('candidate'); }}
              className="px-10 py-4 bg-white text-purple-600 rounded-xl hover:bg-white/90 transition-all duration-300 font-bold text-lg shadow-2xl hover:shadow-3xl hover:scale-110"
            >
              Get Started Free
            </button>
            <button 
              onClick={() => { setCurrentView('login'); setUserType('admin'); }}
              className="px-10 py-4 backdrop-blur-md bg-white/20 border-2 border-white text-white rounded-xl hover:bg-white/30 transition-all duration-300 font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-110"
            >
              Admin Portal
            </button>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-10px); }
          75% { transform: translateY(-30px) translateX(5px); }
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }
        .animate-slide-up-delay {
          animation: slide-up 0.8s ease-out 0.3s both;
        }
      `}} />
    </div>
  );

  const LoginPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {floatingElements.slice(0, 10).map(el => (
          <div
            key={el.id}
            className="absolute rounded-full bg-white opacity-5 blur-2xl"
            style={{
              left: `${el.x}%`,
              top: `${el.y}%`,
              width: `${el.size}px`,
              height: `${el.size}px`,
              animation: `float ${el.duration}s ease-in-out infinite`
            }}
          />
        ))}
      </div>

      <div className="relative backdrop-blur-2xl bg-white/10 rounded-3xl shadow-2xl p-10 w-full max-w-md border border-white/20 animate-slide-up">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-white/30 to-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/30 shadow-xl transform hover:scale-110 transition-all duration-300">
            <LogIn className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-white/80 text-lg">Login as {userType === 'admin' ? 'Administrator' : 'Candidate'}</p>
        </div>
        
        <div className="space-y-5">
          <div className="group">
            <label className="block text-sm font-semibold text-white mb-2">Email Address</label>
            <input 
              type="email" 
              className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none transition-all duration-300 focus:scale-105"
              placeholder="you@example.com"
            />
          </div>
          <div className="group">
            <label className="block text-sm font-semibold text-white mb-2">Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none transition-all duration-300 focus:scale-105"
              placeholder="••••••••"
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center group cursor-pointer">
              <input type="checkbox" className="w-5 h-5 rounded bg-white/20 border-white/30" />
              <span className="ml-3 text-sm text-white/90 group-hover:text-white transition">Remember me</span>
            </label>
            <a href="#" className="text-sm text-white/90 hover:text-white font-semibold transition">Forgot password?</a>
          </div>
        </div>

        <button 
          onClick={() => {
            setIsLoggedIn(true);
            setCurrentView(userType === 'admin' ? 'adminDashboard' : 'candidateDashboard');
          }}
          className="w-full mt-8 px-6 py-4 bg-white text-purple-600 rounded-xl hover:bg-white/90 transition-all duration-300 font-bold text-lg shadow-2xl hover:shadow-3xl hover:scale-105"
        >
          Login to Dashboard
        </button>

        <div className="mt-6 text-center">
          <span className="text-white/80">Don't have an account? </span>
          <button 
            onClick={() => setCurrentView('register')}
            className="text-white hover:text-white/80 font-bold transition"
          >
            Sign up now
          </button>
        </div>

        <button 
          onClick={() => setCurrentView('landing')}
          className="w-full mt-4 px-6 py-3 backdrop-blur-md bg-white/10 text-white rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
        >
          Back to Home
        </button>
      </div>
    </div>
  );

  const RegisterPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0">
        {floatingElements.slice(0, 10).map(el => (
          <div
            key={el.id}
            className="absolute rounded-full bg-white opacity-5 blur-2xl"
            style={{
              left: `${el.x}%`,
              top: `${el.y}%`,
              width: `${el.size}px`,
              height: `${el.size}px`,
              animation: `float ${el.duration}s ease-in-out infinite`
            }}
          />
        ))}
      </div>

      <div className="relative backdrop-blur-2xl bg-white/10 rounded-3xl shadow-2xl p-10 w-full max-w-3xl border border-white/20 animate-slide-up">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-white/30 to-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/30 shadow-xl">
            <UserPlus className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-2">Create Account</h2>
          <p className="text-white/80 text-lg">Join Veridia and start your journey</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold text-white mb-2">First Name</label>
            <input 
              type="text" 
              className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 outline-none transition-all duration-300 focus:scale-105"
              placeholder="John"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Last Name</label>
            <input 
              type="text" 
              className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 outline-none transition-all duration-300 focus:scale-105"
              placeholder="Doe"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-white mb-2">Email Address</label>
            <input 
              type="email" 
              className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 outline-none transition-all duration-300 focus:scale-105"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Phone Number</label>
            <input 
              type="tel" 
              className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 outline-none transition-all duration-300 focus:scale-105"
              placeholder="+1 (555) 000-0000"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Location</label>
            <input 
              type="text" 
              className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 outline-none transition-all duration-300 focus:scale-105"
              placeholder="City, Country"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 outline-none transition-all duration-300 focus:scale-105"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-white mb-2">Confirm Password</label>
            <input 
              type="password" 
              className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-white/50 outline-none transition-all duration-300 focus:scale-105"
              placeholder="••••••••"
            />
          </div>
        </div>

        <button 
          onClick={() => {
            setIsLoggedIn(true);
            setCurrentView('applicationForm');
          }}
          className="w-full mt-8 px-6 py-4 bg-white text-purple-600 rounded-xl hover:bg-white/90 transition-all duration-300 font-bold text-lg shadow-2xl hover:shadow-3xl hover:scale-105"
        >
          Create Account
        </button>

        <div className="mt-6 text-center">
          <span className="text-white/80">Already have an account? </span>
          <button 
            onClick={() => setCurrentView('login')}
            className="text-white hover:text-white/80 font-bold transition"
          >
            Login
          </button>
        </div>

        <button 
          onClick={() => setCurrentView('landing')}
          className="w-full mt-4 px-6 py-3 backdrop-blur-md bg-white/10 text-white rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
        >
          Back to Home
        </button>
      </div>
    </div>
  );

  const ApplicationForm = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="backdrop-blur-2xl bg-white/10 rounded-3xl shadow-2xl p-10 border border-white/20 animate-fade-in">
          <div className="mb-10">
            <h2 className="text-4xl font-bold text-white mb-3">Job Application</h2>
            <p className="text-white/80 text-lg">Fill out the form below to apply for your dream position</p>
          </div>

          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Position Applied For</label>
                <select className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-300">
                  <option className="bg-purple-900">Select Position</option>
                  <option className="bg-purple-900">Frontend Developer</option>
                  <option className="bg-purple-900">Backend Developer</option>
                  <option className="bg-purple-900">Full Stack Developer</option>
                  <option className="bg-purple-900">UI/UX Designer</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Years of Experience</label>
                <input 
                  type="number" 
                  className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-300"
                  placeholder="3"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Current Company</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-300"
                  placeholder="Your current employer"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Expected Salary (Annual)</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-300"
                  placeholder="$80,000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-2">Skills (comma separated)</label>
              <input 
                type="text" 
                className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-300"
                placeholder="React, Node.js, MongoDB, etc."
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">LinkedIn Profile</label>
                <input 
                  type="url" 
                  className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-300"
                  placeholder="linkedin.com/in/yourprofile"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Portfolio/GitHub URL</label>
                <input 
                  type="url" 
                  className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-300"
                  placeholder="github.com/yourusername"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-2">Cover Letter</label>
              <textarea 
                rows={6}
                className="w-full px-4 py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-300"
                placeholder="Tell us why you're a great fit for this position..."
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-2">Upload Resume (PDF)</label>
              <div className="backdrop-blur-md bg-white/10 border-2 border-dashed border-white/30 rounded-xl p-10 text-center hover:border-purple-400 hover:bg-white/20 transition-all duration-300 cursor-pointer group">
                <Download className="w-16 h-16 text-white/60 mx-auto mb-4 group-hover:text-white group-hover:scale-110 transition-all duration-300" />
                <p className="text-white font-semibold text-lg">Click to upload or drag and drop</p>
                <p className="text-white/60 mt-2">PDF only, max 5MB</p>
              </div>
            </div>

            <div className="flex items-start backdrop-blur-md bg-white/10 p-4 rounded-xl border border-white/20">
              <input type="checkbox" className="w-5 h-5 rounded mt-1 bg-white/20 border-white/30" />
              <label className="ml-3 text-white/90">
                I agree to the terms and conditions and confirm that all information provided is accurate
              </label>
            </div>
          </div>

          <div className="flex space-x-4 mt-10">
            <button 
              onClick={() => setCurrentView('candidateDashboard')}
              className="flex-1 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-2xl transition-all duration-300 font-bold text-lg hover:scale-105"
            >
              Submit Application
            </button>
            <button 
              onClick={() => setCurrentView('candidateDashboard')}
              className="px-8 py-4 backdrop-blur-md bg-white/10 text-white rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 font-semibold"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const CandidateDashboard = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <nav className="backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
              <Briefcase className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">Veridia</span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-3 backdrop-blur-md bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300 border border-white/20">
              <Bell className="w-5 h-5 text-white" />
            </button>
            <button className="p-3 backdrop-blur-md bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300 border border-white/20">
              <Settings className="w-5 h-5 text-white" />
            </button>
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg hover:scale-110 transition-all duration-300 cursor-pointer">
              JC
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-10 animate-fade-in">
          <h1 className="text-4xl font-bold text-white mb-2">Welcome back, {candidateData.name}!</h1>
          <p className="text-white/70 text-lg">Track your applications and manage your profile</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-10">
          {[
            { icon: FileText, label: 'Active Applications', value: '1', color: 'from-blue-500 to-cyan-500', delay: '0s' },
            { icon: Clock, label: 'Under Review', value: '1', color: 'from-yellow-500 to-orange-500', delay: '0.1s' },
            { icon: CheckCircle, label: 'Shortlisted', value: '0', color: 'from-green-500 to-emerald-500', delay: '0.2s' },
            { icon: XCircle, label: 'Rejected', value: '0', color: 'from-red-500 to-pink-500', delay: '0.3s' }
          ].map((stat, idx) => (
            <div 
              key={idx}
              className="backdrop-blur-xl bg-white/10 p-6 rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group animate-slide-up"
              style={{ animationDelay: stat.delay }}
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-all duration-300`}>
                <stat.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="backdrop-blur-xl bg-white/10 rounded-2xl border border-white/20 shadow-2xl p-8 mb-8 animate-fade-in">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-white">My Applications</h2>
            <button 
              onClick={() => setCurrentView('applicationForm')}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-2xl transition-all duration-300 font-semibold hover:scale-105 flex items-center space-x-2"
            >
              <FileText className="w-5 h-5" />
              <span>New Application</span>
            </button>
          </div>

          <div className="space-y-4">
            {candidateData.applications.map(app => (
              <div key={app.id} className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6 hover:bg-white/20 hover:shadow-xl transition-all duration-300 group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{app.position}</h3>
                    <p className="text-white/60">Applied on {app.date}</p>
                  </div>
                  <span className="px-5 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full font-semibold shadow-lg">
                    {app.status}
                  </span>
                </div>
                <div className="flex space-x-3">
                  <button className="px-5 py-2 backdrop-blur-md bg-white/20 text-white hover:bg-white/30 rounded-lg font-medium transition-all duration-300 border border-white/30">
                    View Details
                  </button>
                  <button className="px-5 py-2 backdrop-blur-md bg-white/10 text-white/80 hover:bg-white/20 rounded-lg font-medium transition-all duration-300 border border-white/20">
                    Withdraw
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="backdrop-blur-xl bg-white/10 rounded-2xl border border-white/20 shadow-2xl p-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-white mb-6">Profile Information</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Full Name</label>
              <input 
                type="text" 
                value={candidateData.name}
                className="w-full px-4 py-3 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-300"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Email</label>
              <input 
                type="email" 
                value={candidateData.email}
                className="w-full px-4 py-3 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-300"
              />
            </div>
          </div>
          <button className="mt-6 px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-2xl transition-all duration-300 font-semibold hover:scale-105">
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );

  const AdminDashboard = () => {
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredApplications = applications.filter(app => {
      const matchesStatus = filterStatus === 'all' || app.status === filterStatus;
      const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           app.position.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    });

    const getStatusColor = (status: string) => {
      switch(status) {
        case 'Shortlisted': return 'from-green-500 to-emerald-500';
        case 'Under Review': return 'from-yellow-500 to-orange-500';
        case 'Rejected': return 'from-red-500 to-pink-500';
        default: return 'from-gray-500 to-gray-600';
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
        <nav className="backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-lg">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                <Briefcase className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">Veridia Admin</span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-3 backdrop-blur-md bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300 border border-white/20 relative">
                <Bell className="w-5 h-5 text-white" />
                <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
              </button>
              <button className="p-3 backdrop-blur-md bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300 border border-white/20">
                <Settings className="w-5 h-5 text-white" />
              </button>
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg hover:scale-110 transition-all duration-300 cursor-pointer">
                HR
              </div>
            </div>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="mb-10 animate-fade-in">
            <h1 className="text-4xl font-bold text-white mb-2">Applications Dashboard</h1>
            <p className="text-white/70 text-lg">Manage and review candidate applications</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-10">
            {[
              { icon: Users, label: 'Total Applications', value: applications.length, color: 'from-blue-500 to-cyan-500', delay: '0s' },
              { icon: Clock, label: 'Under Review', value: applications.filter(a => a.status === 'Under Review').length, color: 'from-yellow-500 to-orange-500', delay: '0.1s' },
              { icon: CheckCircle, label: 'Shortlisted', value: applications.filter(a => a.status === 'Shortlisted').length, color: 'from-green-500 to-emerald-500', delay: '0.2s' },
              { icon: XCircle, label: 'Rejected', value: applications.filter(a => a.status === 'Rejected').length, color: 'from-red-500 to-pink-500', delay: '0.3s' }
            ].map((stat, idx) => (
              <div 
                key={idx}
                className="backdrop-blur-xl bg-white/10 p-6 rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group animate-slide-up"
                style={{ animationDelay: stat.delay }}
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-all duration-300`}>
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                <p className="text-white/70">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="backdrop-blur-xl bg-white/10 rounded-2xl border border-white/20 shadow-2xl p-8 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <h2 className="text-2xl font-bold text-white">All Applications</h2>
              
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                  <input
                    type="text"
                    placeholder="Search applicants..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-3 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/60 focus:ring-2 focus:ring-purple-500 outline-none w-full md:w-64 transition-all duration-300"
                  />
                </div>
                
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="pl-10 pr-4 py-3 backdrop-blur-md bg-white/20 border border-white/30 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none appearance-none transition-all duration-300"
                  >
                    <option className="bg-slate-800" value="all">All Status</option>
                    <option className="bg-slate-800" value="Under Review">Under Review</option>
                    <option className="bg-slate-800" value="Shortlisted">Shortlisted</option>
                    <option className="bg-slate-800" value="Rejected">Rejected</option>
                  </select>
                </div>

                <button className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl hover:shadow-2xl transition-all duration-300 font-semibold flex items-center justify-center space-x-2 hover:scale-105">
                  <Download className="w-5 h-5" />
                  <span>Export</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="text-left py-4 px-4 font-bold text-white">Candidate</th>
                    <th className="text-left py-4 px-4 font-bold text-white">Position</th>
                    <th className="text-left py-4 px-4 font-bold text-white">Experience</th>
                    <th className="text-left py-4 px-4 font-bold text-white">Applied Date</th>
                    <th className="text-left py-4 px-4 font-bold text-white">Status</th>
                    <th className="text-left py-4 px-4 font-bold text-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApplications.map((app, idx) => (
                    <tr 
                      key={app.id} 
                      className="border-b border-white/10 hover:bg-white/5 transition-all duration-300 animate-slide-up"
                      style={{ animationDelay: `${idx * 0.05}s` }}
                    >
                      <td className="py-5 px-4">
                        <div>
                          <p className="font-semibold text-white">{app.name}</p>
                          <p className="text-sm text-white/60">{app.email}</p>
                        </div>
                      </td>
                      <td className="py-5 px-4 text-white/90">{app.position}</td>
                      <td className="py-5 px-4 text-white/90">{app.experience}</td>
                      <td className="py-5 px-4 text-white/90">{app.date}</td>
                      <td className="py-5 px-4">
                        <span className={`px-4 py-2 bg-gradient-to-r ${getStatusColor(app.status)} text-white rounded-full font-semibold shadow-lg inline-block`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="py-5 px-4">
                        <div className="flex space-x-2">
                          <button className="p-2 backdrop-blur-md bg-white/20 text-white hover:bg-white/30 rounded-lg transition-all duration-300 border border-white/30">
                            <Eye className="w-5 h-5" />
                          </button>
                          <select
                            className="px-3 py-2 backdrop-blur-md bg-white/20 border border-white/30 rounded-lg text-white font-medium focus:ring-2 focus:ring-purple-500 outline-none transition-all duration-300"
                            value={app.status}
                            onChange={(e) => {
                              const newApps = applications.map(a => 
                                a.id === app.id ? {...a, status: e.target.value} : a
                              );
                              setApplications(newApps);
                            }}
                          >
                            <option className="bg-slate-800" value="Under Review">Review</option>
                            <option className="bg-slate-800" value="Shortlisted">Shortlist</option>
                            <option className="bg-slate-800" value="Rejected">Reject</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredApplications.length === 0 && (
              <div className="text-center py-16 animate-fade-in">
                <Users className="w-20 h-20 text-white/30 mx-auto mb-4" />
                <p className="text-white/70 text-lg">No applications found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      {currentView === 'landing' && <LandingPage />}
      {currentView === 'login' && <LoginPage />}
      {currentView === 'register' && <RegisterPage />}
      {currentView === 'applicationForm' && <ApplicationForm />}
      {currentView === 'candidateDashboard' && <CandidateDashboard />}
      {currentView === 'adminDashboard' && <AdminDashboard />}
    </div>
  );
};

export default VeridiaHiringPlatform;