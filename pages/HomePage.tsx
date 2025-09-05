
import React from 'react';
import ArticleCard from '../components/ArticleCard';
import { CATEGORIES } from '../constants';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-12">
      <section className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to the Gopiy Blog!</h1>
        <p className="text-lg text-gray-600 mb-4">
          Your ultimate destination for discovering and playing the latest and greatest free online games. At Gopiy, we believe in the power of play, offering a vast, curated collection of games across every genre imaginable. Whether you're here to kill time, challenge your skills, or embark on an epic quest, Gopiy has something for everyone.
        </p>
        <div className="prose max-w-none text-gray-600">
          <p>
            Dive into our collection of fast-paced <a href="https://gopiy.com/category/arcade" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-semibold">Arcade</a> games for a dose of nostalgia, or get your heart racing with intense <a href="https://gopiy.com/category/action" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-semibold">Action</a> titles. If storytelling is your passion, you'll love our immersive <a href="https://gopiy.com/category/adventure" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-semibold">Adventure</a> games that transport you to new worlds.
          </p>
          <p>
            Test your aim in our competitive <a href="https://gopiy.com/category/shooting" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-semibold">Shooting</a> games, or explore creativity and fun with our vibrant collection of <a href="https://gopiy.com/category/girl" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-semibold">Girl</a> games. For those who love a mental challenge, our <a href="https://gopiy.com/category/puzzle" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-semibold">Puzzle</a> and <a href="https://gopiy.com/category/board" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-semibold">Board</a> games are perfect for sharpening your mind. And for the sports fanatics and thrill-seekers, we have exciting <a href="https://gopiy.com/category/sport" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-semibold">Sport</a> games and spine-chilling <a href="https://gopiy.com/category/horror" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-semibold">Horror</a> experiences.
          </p>
           <p>
            For more interesting content, also check out <a href="https://sites.google.com/view/my-supermarkets/accueil" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-semibold">My Supermarkets</a>.
           </p>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b-2 border-indigo-500 pb-2">From the Blog</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((category) => (
            <ArticleCard key={category.slug} category={category} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
