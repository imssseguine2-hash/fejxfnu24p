
import { NavLink, Category } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', path: '/' },
  { name: 'Arcade', path: '/category/arcade' },
  { name: 'Action', path: '/category/action' },
  { name: 'Adventure', path: '/category/adventure' },
  { name: 'Shooting', path: '/category/shooting' },
  { name: 'Girl', path: '/category/girl' },
  { name: 'Puzzle', path: '/category/puzzle' },
  { name: 'Sport', path: '/category/sport' },
  { name: 'Horror', path: '/category/horror' },
  { name: 'Board', path: '/category/board' },
  { name: 'Contact', path: '/contact' },
];

export const CATEGORIES: Category[] = [
  { 
    name: 'Arcade', 
    slug: 'arcade',
    categoryPath: '/category/arcade', 
    articlePath: '/articles/arcade',
    gopiyLink: 'https://gopiy.com/category/arcade',
    title: 'The Timeless Appeal of Arcade Games',
    excerpt: 'Dive into the world of high scores and fast-paced action. Discover why classic and modern arcade games remain a staple for gamers everywhere.'
  },
  { 
    name: 'Action', 
    slug: 'action',
    categoryPath: '/category/action', 
    articlePath: '/articles/action',
    gopiyLink: 'https://gopiy.com/category/action',
    title: 'Get Your Adrenaline Pumping with Action Games',
    excerpt: 'From explosive combat to thrilling chases, action games provide an unmatched rush. Learn about the top genres and what makes them so exciting.'
  },
  { 
    name: 'Adventure', 
    slug: 'adventure',
    categoryPath: '/category/adventure', 
    articlePath: '/articles/adventure',
    gopiyLink: 'https://gopiy.com/category/adventure',
    title: 'Embark on Epic Journeys in Adventure Games',
    excerpt: 'Explore vast worlds, solve intricate puzzles, and uncover compelling stories. Adventure games offer immersive experiences for every player.'
  },
  { 
    name: 'Shooting', 
    slug: 'shooting',
    categoryPath: '/category/shooting', 
    articlePath: '/articles/shooting',
    gopiyLink: 'https://gopiy.com/category/shooting',
    title: 'Master Your Aim in Shooting Games',
    excerpt: 'Whether you prefer tactical first-person shooters or chaotic shoot \'em ups, this category is all about precision, strategy, and quick reflexes.'
  },
  { 
    name: 'Girl', 
    slug: 'girl',
    categoryPath: '/category/girl', 
    articlePath: '/articles/girl',
    gopiyLink: 'https://gopiy.com/category/girl',
    title: 'Creativity and Fun in Games for Girls',
    excerpt: 'Explore a diverse world of games centered around fashion, cooking, decorating, and storytelling. Unleash your creativity and imagination.'
  },
  { 
    name: 'Puzzle', 
    slug: 'puzzle',
    categoryPath: '/category/puzzle', 
    articlePath: '/articles/puzzle',
    gopiyLink: 'https://gopiy.com/category/puzzle',
    title: 'Challenge Your Mind with Puzzle Games',
    excerpt: 'From relaxing brain teasers to complex logical challenges, puzzle games are perfect for sharpening your cognitive skills while having fun.'
  },
  { 
    name: 'Sport', 
    slug: 'sport',
    categoryPath: '/category/sport', 
    articlePath: '/articles/sport',
    gopiyLink: 'https://gopiy.com/category/sport',
    title: 'Experience the Thrill of Competition in Sport Games',
    excerpt: 'Hit the court, field, or track in realistic sports simulations. Compete against others and lead your team to victory.'
  },
  { 
    name: 'Horror', 
    slug: 'horror',
    categoryPath: '/category/horror', 
    articlePath: '/articles/horror',
    gopiyLink: 'https://gopiy.com/category/horror',
    title: 'Survive the Scares in Horror Games',
    excerpt: 'Test your courage with terrifying experiences, from psychological thrillers to jump-scare-filled survival horrors. Can you handle the fear?'
  },
  { 
    name: 'Board', 
    slug: 'board',
    categoryPath: '/category/board', 
    articlePath: '/articles/board',
    gopiyLink: 'https://gopiy.com/category/board',
    title: 'Classic Fun Reimagined: Online Board Games',
    excerpt: 'Enjoy timeless classics like chess, checkers, and more in a digital format. Challenge friends or AI in these games of strategy and skill.'
  },
];

export const LATEST_GAMES: { name: string, category: string }[] = [
    { name: 'Galaxy Invaders', category: 'Arcade' },
    { name: 'Street Fighter VI', category: 'Action' },
    { name: 'Lost Temple', category: 'Adventure' },
    { name: 'Sniper Elite 5', category: 'Shooting' },
    { name: 'Fashion Boutique', category: 'Girl' },
];
