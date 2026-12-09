import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  createApplication,
  getApplicationById,
  updateApplication,
} from '../api/applicationsApi';

function FormPage() {
  // 1. Outils de navigation et de lecture de l'URL
  const { id } = useParams(); // Récupère ":id" si on est sur /modifier/:id (sinon undefined)
  const navigate = useNavigate(); // Permet de rediriger vers l'accueil après validation
  const isEditMode = Boolean(id); // true si on modifie, false si on ajoute

  // 2. La mémoire des champs du formulaire
  const [company, setCompany] = useState('');
  const [position, setPosition] = useState('');
  const [status, setStatus] = useState('En attente');

  // 3. Si on est en mode modification, on charge les anciennes données dans les champs
  useEffect(() => {
    if (isEditMode) {
      const loadApplication = async () => {
        try {
          const data = await getApplicationById(id);
          setCompany(data.company);
          setPosition(data.position);
          setStatus(data.status);
        } catch (error) {
          console.error('Erreur lors du chargement de la candidature :', error);
        }
      };

      loadApplication();
    }
  }, [id, isEditMode]);

  // 4. Fonction déclenchée quand on valide le formulaire
  const handleSubmit = async (e) => {
    e.preventDefault(); // Empêche le navigateur de recharger toute la page

    const applicationData = { company, position, status };

    try {
      if (isEditMode) {
        // Modification (PATCH)
        await updateApplication(id, applicationData);
      } else {
        // Création (POST)
        await createApplication(applicationData);
      }

      // Une fois enregistré dans db.json, on retourne sur la page d'accueil
      navigate('/');
    } catch (error) {
      console.error('Erreur lors de la sauvegarde :', error);
    }
  };

  return (
    <div>
      <h1>{isEditMode ? 'Modifier la candidature' : 'Nouvelle candidature'}</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Entreprise : </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <label>Poste : </label>
          <input
            type="text"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <label>Statut : </label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="En attente">En attente</option>
            <option value="Entretien">Entretien</option>
            <option value="Refusé">Refusé</option>
            <option value="Accepté">Accepté</option>
          </select>
        </div>

        <br />

        <button type="submit">
          {isEditMode ? 'Enregistrer les modifications' : 'Ajouter'}
        </button>
      </form>
    </div>
  );
}

export default FormPage;
