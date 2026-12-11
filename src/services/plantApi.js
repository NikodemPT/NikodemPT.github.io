const plantListRequests = new Map()
const plantDetailRequests = new Map()

// Funkcja pobierająca gatunki roślin z API
export async function getPlants(page = 1, query = '') {

  // Odczyt klucza API z pliku .env.local
    const apiKey = import.meta.env.VITE_PERENUAL_API_KEY

  // Test czy klucz został skonfigurowany
    if (!apiKey) {
        throw new Error('Brak konfiguracji klucza API.')
    }


    // adres zapytania
    const url = new URL('https://perenual.com/api/v2/species-list')

    url.searchParams.set('key', apiKey)
    url.searchParams.set('page', page)

    // Jeśli użytkownik wpisał nazwę, dodajemy ją do zapytania
    if (query.trim() !== '') {
        url.searchParams.set('q', query.trim())
    }

    const requestKey = url.toString()

    // Współdzielimy trwające żądanie, aby uniknąć duplikatów przy równoczesnym pobieraniu.
    if (!plantListRequests.has(requestKey)) {
        const request = fetch(url)
            .then(async response => {
                if (response.status === 429) {
                    throw new Error(
                        'Przekroczono limit zapytań Perenual. Spróbuj ponownie później.'
                    )
                    }

                    if (!response.ok) {
                    throw new Error(`Błąd API: ${response.status}`)
                    }
                return response.json()
            })
            .then(data => data.data || [])
            .finally(() => plantListRequests.delete(requestKey))

        plantListRequests.set(requestKey, request)
    }

    return plantListRequests.get(requestKey)
}

export async function getPlantDetails(id) {
  const apiKey = import.meta.env.VITE_PERENUAL_API_KEY

  if (!apiKey) {
    throw new Error('Brak konfiguracji klucza API.')
  }

  const url = new URL(`https://perenual.com/api/v2/species/details/${id}`)
  url.searchParams.set('key', apiKey)
  const requestKey = url.toString()

  if (!plantDetailRequests.has(requestKey)) {
    const request = fetch(requestKey)
      .then(async response => {
        if (response.status === 429) {
          throw new Error('Przekroczono limit zapytań Perenual. Spróbuj ponownie później.')
        }

        if (!response.ok) {
          throw new Error(`Błąd API: ${response.status}`)
        }

        return response.json()
      })
      .finally(() => plantDetailRequests.delete(requestKey))

    plantDetailRequests.set(requestKey, request)
  }

  return plantDetailRequests.get(requestKey)
}