const input = document.getElementById('inp');
const results = document.querySelector('.results');
const button = document.getElementById('search');

async function fetchDictionaryData(word) {
    const typedWord = word.trim();
    if (!typedWord) {
        return null;
    }

    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${typedWord}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Word "${typedWord}" was not found`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('An error occurred while fetching data:', error);
        return null;
    }
}

async function displayResponse() {
    const word = input.value;
    const definition = await fetchDictionaryData(word);

    if (!definition) {
        results.textContent = 'Invalid word or no definition found.';
        return;
    }

    const firstEntry = definition[0];
    const firstMeaning = firstEntry?.meanings?.[0];
    const firstDefinition = firstMeaning?.definitions?.[0]?.definition || 'No definition available.';

    results.textContent = `${word}: ${firstDefinition}`;
}

input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        displayResponse();
    }
});

button.addEventListener('click', (event) => {
    event.preventDefault();
    displayResponse();
});
