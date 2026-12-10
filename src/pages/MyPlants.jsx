// kolekcja użytkownika

import { useState } from 'react'

function MyPlants({ plants, setPlants }) {
// Stan przechowujący tekst wpisany przez użytkownika w formularzu.
    const [plantName, setPlantName] = useState('')

function addPlant(event) {

    // Zapobiega domyślnemu przeładowaniu strony po wysłaniu formularza
    event.preventDefault()

    // Sprawdzanie, czy użytkownik nie wpisał pustego tekstu lub samych spacji
    if (plantName.trim() === '') return

    const newPlant = {
      id: Date.now(), // Unikalny identyfikator oparty na aktualnym czasie.
      name: plantName.trim() // Nazwa rośliny bez zbędnych spacji.
}

    setPlants(currentPlants => [...currentPlants, newPlant])
    // wyczysc pole po dodaniu
    setPlantName('')
  }

function deletePlant(id) {
    // filter tworzy nową tablicę, pomijając roślinę o podanym ID
    setPlants(currentPlants => currentPlants.filter(plant => plant.id !== id))
}

  return (
    <main className="my-plants">

      {/* Nagłówek strony */}
      <h1>Moje rośliny 🌿</h1>
      <p>Zarządzaj swoją domową kolekcją.</p>

      {/* Formularz dodawania rośliny */}
      <form onSubmit={addPlant} className="plant-form">

        <input
          type="text"
          placeholder="Nazwa rośliny..."
          value={plantName}

          // Każda zmiana tekstu aktualizuje stan
          onChange={event => setPlantName(event.target.value)}
        />

        {/* Przycisk wysyłający formularz */}
        <button type="submit">Dodaj roślinę</button>
        </form>

        {/* Sekcja wyświetlająca kolekcję roślin */}
        <section className="plants-list">

        {plants.length === 0 ? (
            <p>Twoja kolekcja jest jeszcze pusta.</p>
        ) : (

            // jeśli rośliny istnieją, wyświetla każdą z nich
            plants.map(plant => (
            <div className="plant-item" key={plant.id}>

                {/* Wyświetla nazwę konkretnej rośliny */}
                <h3>🪴 {plant.name}</h3>

                {/* Przycisk usuwa roślinę o odpowiednim ID  */}
                <button onClick={() => deletePlant(plant.id)}>
                    Usuń
                </button>

            </div>
          ))
        )}

      </section>
    </main>
  )
}

export default MyPlants