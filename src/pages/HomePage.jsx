import { useState, useEffect } from 'react';
import { getAllApplications, deleteApplication } from '../api/applicationsApi';
import ApplicationCard from '../components/ApplicationCard';

function HomePage() {
  // 1. La mémoire locale de la page (vide au départ)
  const [applications, setApplications] = useState([]);

  // 2. Au chargement de la page, on va chercher les données sur JSON Server
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const data = await getAllApplications();
        setApplications(data); // On remplit la mémoire locale avec la réponse
      } catch (error) {
        console.error('Erreur lors du chargement :', error);
      }
    };

    fetchApplications();
  }, []); // [] signifie : exécuter une seule fois quand la page s'affiche

  // 3. Fonction déclenchée quand on clique sur "Supprimer"
  const handleDelete = async (id) => {
    try {
      // On demande à JSON Server de supprimer la ligne dans db.json
      await deleteApplication(id);

      // On met à jour l'écran en gardant tout SAUF l'élément supprimé
      setApplications((prev) => prev.filter((app) => app.id !== id));
    } catch (error) {
      console.error('Erreur lors de la suppression :', error);
    }
  };

  return (
    <div>
      <h1>Mes Candidatures ({applications.length})</h1>

      {applications.length === 0 ? (
        <p>Aucune candidature enregistrée.</p>
      ) : (
        applications.map((app) => (
          <ApplicationCard
            key={app.id}
            application={app}
            onDelete={handleDelete}
          />
        ))
      )}
    </div>
  );
}

export default HomePage;
