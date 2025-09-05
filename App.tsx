
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ArcadePage from './pages/ArcadePage';
import ActionPage from './pages/ActionPage';
import AdventurePage from './pages/AdventurePage';
import ShootingPage from './pages/ShootingPage';
import GirlPage from './pages/GirlPage';
import PuzzlePage from './pages/PuzzlePage';
import SportPage from './pages/SportPage';
import HorrorPage from './pages/HorrorPage';
import BoardPage from './pages/BoardPage';

import ArcadeArticlePage from './pages/articles/ArcadeArticlePage';
import ActionArticlePage from './pages/articles/ActionArticlePage';
import AdventureArticlePage from './pages/articles/AdventureArticlePage';
import ShootingArticlePage from './pages/articles/ShootingArticlePage';
import GirlArticlePage from './pages/articles/GirlArticlePage';
import PuzzleArticlePage from './pages/articles/PuzzleArticlePage';
import SportArticlePage from './pages/articles/SportArticlePage';
import HorrorArticlePage from './pages/articles/HorrorArticlePage';
import BoardArticlePage from './pages/articles/BoardArticlePage';


const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          
          <Route path="category/arcade" element={<ArcadePage />} />
          <Route path="category/action" element={<ActionPage />} />
          <Route path="category/adventure" element={<AdventurePage />} />
          <Route path="category/shooting" element={<ShootingPage />} />
          <Route path="category/girl" element={<GirlPage />} />
          <Route path="category/puzzle" element={<PuzzlePage />} />
          <Route path="category/sport" element={<SportPage />} />
          <Route path="category/horror" element={<HorrorPage />} />
          <Route path="category/board" element={<BoardPage />} />

          <Route path="articles/arcade" element={<ArcadeArticlePage />} />
          <Route path="articles/action" element={<ActionArticlePage />} />
          <Route path="articles/adventure" element={<AdventureArticlePage />} />
          <Route path="articles/shooting" element={<ShootingArticlePage />} />
          <Route path="articles/girl" element={<GirlArticlePage />} />
          <Route path="articles/puzzle" element={<PuzzleArticlePage />} />
          <Route path="articles/sport" element={<SportArticlePage />} />
          <Route path="articles/horror" element={<HorrorArticlePage />} />
          <Route path="articles/board" element={<BoardArticlePage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
