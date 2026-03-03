import './App.css';
import { Route, Routes } from 'react-router-dom';

import Food from './Component/Food';
import Recipe from './Component/Recipe';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Food />} />
      <Route path="/:mealid" element={<Recipe />} />
    </Routes>
  );
}

export default App;