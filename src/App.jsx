import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import SearchBar from './components/SearchBar';

function App() {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <NavBar />
      <div className="container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/search" element={<SearchBar />} />
        </Routes>
      </div>
    </div>
  );
}

export default App; 