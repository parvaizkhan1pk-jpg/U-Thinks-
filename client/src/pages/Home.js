import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Welcome to U-Thinks</h1>
          <p className="text-xl text-gray-600 mb-8">Your Journey to Learning Starts Here</p>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            Learn from industry experts, gain new skills, and advance your career with our comprehensive learning platform.
          </p>
          <Link to="/courses" className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-700 transition">
            Explore Courses
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-bold mb-2">Diverse Courses</h3>
            <p className="text-gray-600">Access hundreds of courses across various topics and skill levels.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-4xl mb-4">👨‍🏫</div>
            <h3 className="text-xl font-bold mb-2">Expert Instructors</h3>
            <p className="text-gray-600">Learn from experienced professionals in the industry.</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-xl font-bold mb-2">Certifications</h3>
            <p className="text-gray-600">Earn recognized certificates upon course completion.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
