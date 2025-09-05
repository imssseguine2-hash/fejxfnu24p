
import React from 'react';
import { LATEST_GAMES } from '../constants';

const Sidebar: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold mb-4 border-b pb-2 text-gray-800">Latest Games</h3>
        <ul className="space-y-3">
          {LATEST_GAMES.map((game, index) => (
            <li key={index} className="flex items-center">
              <span className="text-indigo-500 mr-3">&#10148;</span>
              <div>
                <p className="font-semibold text-gray-700">{game.name}</p>
                <p className="text-sm text-gray-500">{game.category}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-indigo-600 text-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold mb-3">Play on Gopiy!</h3>
        <p className="mb-4">
          Discover thousands of free online games. No downloads, just instant fun. Click below to start playing!
        </p>
        <a 
          href="https://gopiy.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="block w-full text-center bg-white text-indigo-600 font-bold py-2 px-4 rounded-md hover:bg-indigo-100 transition duration-300"
        >
          Play Now
        </a>
      </div>
    </div>
  );
};

export default Sidebar;
