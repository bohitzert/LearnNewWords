import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import History from './pages/History';
import Navigation from './components/Navigation';
export function App() {
  return <BrowserRouter>
      <div className="flex flex-col w-full min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-6 flex-grow max-w-3xl">
          <h1 className="text-3xl font-bold text-center text-indigo-800 mb-6">
            Daily Word
          </h1>
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/history" element={<History />} />
            <Route path="/" element={<Navigate to="/home" replace />} />
          </Routes>
        </div>
        <Navigation />
      </div>
    </BrowserRouter>;
}