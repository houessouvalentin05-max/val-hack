import { Link } from 'react-router-dom';

function ApplicationCard({ application, onDelete }) {
  return (
    <div>
      <h3>{application.company} - {application.position}</h3>
      <p>Statut : {application.status}</p>

      {/* Lien vers la page de modification avec l'ID de cette candidature */}
      <Link to={`/modifier/${application.id}`}>Modifier</Link>

      {' | '}

      {/* Bouton qui appelle la fonction de suppression en lui donnant l'ID */}
      <button onClick={() => onDelete(application.id)}>
        Supprimer
      </button>

      <hr />
    </div>
  );
}

export default ApplicationCard;
