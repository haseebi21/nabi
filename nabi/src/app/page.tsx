"use client";
import React from "react";

const HomePage = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6">
      {/* Hero Section */}
      <section className="text-center max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-green-700">
          Welcome to Football World
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Experience the passion, energy, and thrill of football.  
          Stay updated with matches, players, and clubs from around the globe.
        </p>
        <button className="mt-6 px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition">
          Explore Now
        </button>
      </section>

      {/* Football Sections */}
      <section className="mt-16 grid gap-8 sm:grid-cols-2 md:grid-cols-3 max-w-6xl w-full">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-green-700">Top Clubs</h3>
          <p className="mt-2 text-gray-600">
            Discover famous football clubs like Real Madrid, Barcelona, and Manchester United.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-green-700">Star Players</h3>
          <p className="mt-2 text-gray-600">
            Learn about legendary players and rising stars shaping the future of football.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-green-700">Upcoming Matches</h3>
          <p className="mt-2 text-gray-600">
            Stay updated with fixtures, live scores, and thrilling match highlights.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm text-center">
        © {new Date().getFullYear()} Football World. All rights reserved.
      </footer>
    </main>
  );
};

export default HomePage;