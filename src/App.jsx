import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import FormPage from './pages/FormPage';

function App() {
  return (
    <BrowserRouter>
      {/* Barre de navigation visible sur toutes les pages */}
      <nav>
        <Link to="/">Accueil</Link> |{' '}
        <Link to="/ajouter">Ajouter une candidature</Link>
      </nav>

      <hr />

      {/* Zone dynamique qui change selon l'URL */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ajouter" element={<FormPage />} />
        <Route path="/modifier/:id" element={<FormPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
