import { useState, useEffect } from 'react';
import superHeros from './SuperHeros.json';

function App() {
  const nom = "Toto";
  const [compteur, setCompteur] = useState(0);
  const [recherche, setRecherche] = useState('');

  useEffect(() => {
    document.title = `Compteur: ${compteur}`;
  }, [compteur]);

  // Filtrer les super-héros selon ce qu'on tape dans la recherche
  const herosFiltres = superHeros.filter(hero =>
    hero.name.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div style={{ padding: '20px' }}>
      <h1>Bonjour {nom}, je découvre React !</h1>
      <p>Compteur : {compteur}</p>
      <button onClick={() => setCompteur(compteur + 1)}>+</button>
      <button onClick={() => setCompteur(0)}>Réinitialiser</button>
      
      <p>Il y a {superHeros.length} super-héros dans la base.</p>
      
      {/* Champ de recherche */}
      <input
        type="text"
        placeholder="Rechercher un super-héros..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        style={{ margin: '10px 0', padding: '5px' }}
      />
      
      {/* Liste des super-héros */}
      <ul>
        {herosFiltres.map(hero => (
          <li key={hero.id}>{hero.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;