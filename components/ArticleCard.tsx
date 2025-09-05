
import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../types';

interface ArticleCardProps {
  category: Category;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ category }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out">
      <img className="h-48 w-full object-cover" src={`https://picsum.photos/seed/${category.slug}/600/400`} alt={`${category.name} games`} />
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-gray-800">{category.title}</h3>
        <p className="text-gray-600 mb-4">{category.excerpt}</p>
        <Link 
          to={category.articlePath}
          className="inline-block bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-indigo-700 transition duration-300"
        >
          Read More &rarr;
        </Link>
      </div>
    </div>
  );
};

export default ArticleCard;
