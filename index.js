const input = document.getElementById('inp');
const results = document.querySelector('.results');
const button = document.getElementById('search');

async function fetchDictionaryData(word) {
    const typedWord = word.trim();

    if (!typedWord) {
        throw new Error('Please enter a word');
    }

    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(typedWord)}`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Word "${typedWord}" was not found`);
    }

    return response.json();
}

async function displayResponse() {
    const word = input.value.trim();

    try {
        const definitions = await fetchDictionaryData(word);
        const firstMeaning = definitions?.[0]?.meanings?.[0];
        const firstDefinition = firstMeaning?.definitions?.[0]?.definition || 'No definition found.';
        results.textContent = `${word}: ${firstDefinition}`;
    } catch (error) {
        console.error('An error occurred while fetching data:', error);
        results.textContent = error.message || 'Invalid word';
    }
}

button.addEventListener('click', (event) => {
    event.preventDefault();
    displayResponse();
});

input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        displayResponse();
    }
});
