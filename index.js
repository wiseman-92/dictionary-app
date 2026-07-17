const input = document.getElementById('inp');
const results = document.querySelector('.results');
const button = document.getElementById('search');

async function fetchDictionaryData(word) {
    const typedWord = word.trim();
    if (!typedWord) throw new Error('Please enter a word');

    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(typedWord)}`);
    if (!response.ok) throw new Error(`Word "${typedWord}" was not found`);

    return response.json();
}

function getAudioUrl(entry) {
    const phonetics = entry.phonetics || [];
    const audio = phonetics.find((item) => item.audio);
    return audio ? audio.audio : '';
}

function getSynonyms(entry) {
    const synonyms = [];
    const meanings = entry.meanings || [];

    meanings.forEach((meaning) => {
        if (meaning.synonyms) {
            meaning.synonyms.forEach((item) => synonyms.push(item));
        }
        if (meaning.definitions) {
            meaning.definitions.forEach((definition) => {
                if (definition.synonyms) {
                    definition.synonyms.forEach((item) => synonyms.push(item));
                }
            });
        }
    });

    return [...new Set(synonyms)];
}

async function displayResponse() {
    const word = input.value.trim();
    try {
        const data = await fetchDictionaryData(word);
        const entry = data[0] || {};
        const firstMeaning = entry.meanings && entry.meanings[0];
        const definition = firstMeaning && firstMeaning.definitions && firstMeaning.definitions[0]
            ? firstMeaning.definitions[0].definition
            : 'No definition found.';
        const pronunciation = entry.phonetics && entry.phonetics.find((item) => item.text)
            ? entry.phonetics.find((item) => item.text).text
            : '';
        const audioUrl = getAudioUrl(entry);
        const synonyms = getSynonyms(entry);

        results.innerHTML = `
            <h2>${word}</h2>
            ${pronunciation ? `<p><strong>Pronunciation:</strong> ${pronunciation}</p>` : ''}
            <p><strong>Definition:</strong> ${definition}</p>
            ${audioUrl ? `<audio controls src="${audioUrl}"></audio>` : '<p>No audio available.</p>'}
            <p><strong>Synonyms:</strong> ${synonyms.length ? synonyms.join(', ') : 'None found.'}</p>
        `;
    } catch (error) {
        console.error('An error occurred while fetching data:', error);
        results.innerHTML = `<p>${error.message || 'Invalid word'}</p>`;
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
