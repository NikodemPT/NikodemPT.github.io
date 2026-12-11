// baza gatunków z Perenual API

// Importujemy hooki Reacta do zarządzania stanem i efektami
import { useEffect, useState } from 'react'

// Importuje funkcję pobierającą rośliny z API
import { getPlantDetails, getPlants } from '../services/plantApi'

// Funkcja pomocnicza do przetwarzania wartości wymagań pielęgnacyjnych
function getCareValues(value) {
  const values = Array.isArray(value) ? value : [value]
  return values
    .filter(item => item !== null && item !== undefined)
    .map(item => String(item).trim())
    .filter(item => item !== '' && item.toLowerCase() !== 'null')
}

function formatWatering(value) {
    const labels = {
        frequent: 'Częste',
        average: 'Umiarkowane',
        minimum: 'Minimalne',
        none: 'Brak podlewania',
    }
    const values = getCareValues(value)

    return values
        .map(item => labels[item.toLowerCase()] || item)
        .join(', ')
}

function formatSunlight(value) {
    const labels = {
        'full sun': 'Pełne słońce',
        'part shade': 'Półcień',
        'full shade': 'Pełny cień',
        'filtered shade': 'Pełny cień',
        'part sun/part shade': 'Słońce / półcień',
    }

    return getCareValues(value)
        .map(item => labels[item.toLowerCase()] || item)
        .join(', ')
}

// Funkcja generuje unikalne opcje nasłonecznienia na podstawie danych roślin i wybranych wartości
function getSunlightOptions(plants, selectedValues) {
    const values = plants.flatMap(plant => getCareValues(plant.sunlight))
    const uniqueValues = new Map(
        values.map(value => [value.toLowerCase(), value])
    )

    selectedValues.forEach(value => {
        if (!uniqueValues.has(value)) {
        uniqueValues.set(value, value)
        }
    })

    const labels = {
        'full sun': 'Pełne słońce',
        'part shade': 'Półcień',
        'filtered shade': 'Pełny cień',
        'part sun/part shade': 'Słońce / półcień',
    }

    return [...uniqueValues].map(([value, label]) => ({
        value,
        label: labels[value] || label,
    }))
}

const wateringOptions = [
    { value: 'frequent', label: 'Częste' },
    { value: 'average', label: 'Umiarkowane' },
    { value: 'minimum', label: 'Minimalne' },
    { value: 'none', label: 'Brak podlewania' },
]

function PlantDatabase() {
    // Przechowujemy listę roślin pobranych z API
    const [plants, setPlants] = useState([])

    // Przechowujemy tekst wpisany przez użytkownika
    const [searchTerm, setSearchTerm] = useState('')

    // Informacja, czy trwa pobieranie danych
    const [loading, setLoading] = useState(true)

    // Przechowywanie komunikatu o ewentualnym błędzie
    const [error, setError] = useState('')

    const [selectedWatering, setSelectedWatering] = useState([])
    const [selectedSunlight, setSelectedSunlight] = useState([])
    
    // Funkcja pobierająca rośliny z API
    async function loadPlants(query = '') {
        // Włączanie komunikatu ładowania
    setLoading(true)

    // wyczyszczenie komunitaku
    setError('')

        try {
        // Pobieranie roślin, przekazując tekst wyszukiwania
        const results = await getPlants(1, query)

        const detailResults = await Promise.all(
            results.map(async plant => {
                try {
                    const details = await getPlantDetails(plant.id)
                    return { ...plant, watering: details.watering, sunlight: details.sunlight }
                } catch {
                    return plant
                }
            })
        )

        // Zapisujemy otrzymane wyniki w stanie komponentu
        setPlants(detailResults)
        } catch (err) {
        // Wyświetla informację jeśli pobieranie się nie uda
        setError(err.message || 'Nie udało się pobrać roślin.')
        setPlants([])
        } finally {
        // Wyłącza komunikat ładowania niezależnie od wyniku
        setLoading(false)
        }
    }

    // Pobiera początkową listę roślin po otwarciu strony
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        loadPlants()
    }, [])

    // Obsługa formularza wyszukiwania
    function handleSearch(event) {
        // Zapobiega przeładowaniu strony przez formularz
        event.preventDefault()

        // Pobiera rośliny pasujące do wpisanej nazwy
        loadPlants(searchTerm)
    }

    function toggleFilter(setSelected, value) {
        setSelected(current =>
            current.includes(value)
                ? current.filter(item => item !== value)
                : [...current, value]
        )
    }

    const sunlightOptions = getSunlightOptions(plants, selectedSunlight)

    const filteredPlants = plants.filter(plant => {
        const wateringValues = getCareValues(plant.watering).map(value => value.toLowerCase())
        const sunlightValues = getCareValues(plant.sunlight).map(value => value.toLowerCase())
        const matchesWatering = selectedWatering.length === 0 ||
            wateringValues.some(value => selectedWatering.includes(value))
        const matchesSunlight = selectedSunlight.length === 0 ||
            sunlightValues.some(value => selectedSunlight.includes(value))

        return matchesWatering && matchesSunlight
    })

// główny return komponentu, który renderuje stronę bazy roślin
    return (
        <main className="database-page">
        {/* Nagłówek strony */}
        <header className="database-header">
            <h1>Baza roślin 🌱</h1>
            <p>Odkrywaj rośliny i poznawaj ich podstawowe wymagania.</p>
        </header>

        {/* Formularz wyszukiwania */}
        <form className="search-form" onSubmit={handleSearch}>
            <input
            type="text"
            placeholder="Wpisz nazwę rośliny..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            />

        {/* Filtry wymagań pielęgnacyjnych */}
        <div className="care-filter">
        <fieldset className="care-filter-group">
            <legend>Podlewanie</legend>
            {wateringOptions.map((option, index) => (
                <label key={option.value} htmlFor={`watering-${index}`}>
                    <input
                        id={`watering-${index}`}
                        type="checkbox"
                        checked={selectedWatering.includes(option.value)}
                        onChange={() => toggleFilter(setSelectedWatering, option.value)}
                    />
                    {option.label}
                </label>
            ))}
        </fieldset>

        <fieldset className="care-filter-group">
            <legend>Nasłonecznienie</legend>
            {sunlightOptions.map((option, index) => (
                <label key={option.value} htmlFor={`sunlight-${index}`}>
                    <input
                        id={`sunlight-${index}`}
                        type="checkbox"
                        checked={selectedSunlight.includes(option.value)}
                        onChange={() => toggleFilter(setSelectedSunlight, option.value)}
                    />
                    {option.label}
                </label>
            ))}
        </fieldset>
        </div>

            <button type="submit">
            Szukaj
            </button>
        </form>

        {/* Komunikat podczas pobierania danych */}
        {loading && (
            <p className="loading-message">
            Pobieranie roślin...
            </p>
        )}

        {/* Komunikat o błędzie */}
        {!loading && error && (
            <p className="error-message">
            {error}
            </p>
        )}

        
            {/* Lista roślin */}
            {!loading && !error && (
            <>
                {filteredPlants.length === 0 ? (
                <p className="empty-message">
                    Nie znaleziono roślin spełniających wybrane kryteria.
                </p>
                ) : (
                <section className="database-grid">
                    {filteredPlants.map((plant) => {
                    // Pobieramy nazwę rośliny.
                    const plantName =
                        plant.common_name ||
                        plant.scientific_name?.[0] ||
                        'Nieznana roślina'

                    // Pobiera nazwę naukową
                    const scientificName = Array.isArray(plant.scientific_name)
                        ? plant.scientific_name.join(', ')
                        : plant.scientific_name

                    // Pobiera zdjęcie rośliny
                    const imageUrl =
                        plant.default_image?.medium_url ||
                        plant.default_image?.thumbnail

                    return (
                        <article className="database-card" key={plant.id}>
                        {/* Zdjęcie rośliny */}
                        {imageUrl ? (
                            <img src={imageUrl} alt={plantName} />
                        ) : (
                            <div className="plant-placeholder">
                            🌿
                            </div>
                        )}

                        {/* Informacje o roślinie */}
                        <div className="plant-info">
                            <h2>{plantName}</h2>

                            {scientificName && (
                            <p className="scientific-name">
                                {scientificName}
                            </p>
                            )}

                            <p>
                            <strong>Podlewanie:</strong>{' '}
                            {formatWatering(plant.watering) || 'Brak informacji'}
                            </p>

                            <p>
                            <strong>Nasłonecznienie:</strong>{' '}
                            {formatSunlight(plant.sunlight) || 'Brak informacji'}
                            </p>
                        </div>
                        </article>
                    )
                    })}
                </section>
                )}
            </>
        )}
        </main>
    )
}

export default PlantDatabase
