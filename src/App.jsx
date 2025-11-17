import React from 'react';
import Header from './components/header';

const pets = [
  {
    id: 1,
    name: 'Whiskers',
    description: 'Friendly 2-year-old cat.',
    image: '/Users/sarinajoshi/Desktop/pet adoption/d2.webp',
  },
  {
    id: 2,
    name: 'Buddy',
    description: 'Playful puppy ready for a home.',
    image: '/Users/sarinajoshi/Desktop/pet adoption/dog.webp',
  },
];

function App() {
  return (
    <>
      <Header />
      <div
        style={{
          maxWidth: 600,
          margin: '2rem auto',
          fontFamily: 'Arial, sans-serif',
          padding: '0 1rem',
          textAlign: 'center',
        }}
      >
        {pets.map((pet) => (
          <div
            key={pet.id}
            style={{
              border: '1px solid #ccc',
              borderRadius: 8,
              padding: 16,
              marginBottom: 16,
              textAlign: 'left',
            }}
          >
            <img
              src={pet.image}
              alt={pet.name}
              style={{ width: '100%', borderRadius: 8 }}
            />
            <h2>{pet.name}</h2>
            <p>{pet.description}</p>
            <button
              onClick={() => alert(`You want to adopt ${pet.name}! 🐾`)}
              style={{
                backgroundColor: '#6c63ff',
                color: 'white',
                border: 'none',
                padding: '8px 16px',
                borderRadius: 6,
                cursor: 'pointer',
              }}
            >
              Adopt
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
