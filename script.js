const getJokeBtn = document.getElementById('getJokeBtn');
const copyBtn = document.getElementById('copyBtn');
const jokeText = document.getElementById('jokeText');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const categorySelect = document.getElementById('category');

// Joke API URLs
const jokeAPIs = {
    any: 'https://official-joke-api.appspot.com/random_joke',
    general: 'https://official-joke-api.appspot.com/jokes/general/random',
    programming: 'https://official-joke-api.appspot.com/jokes/programming/random',
    'knock-knock': 'https://official-joke-api.appspot.com/jokes/knock-knock/random'
};

async function fetchJoke() {
    const category = categorySelect.value;
    const apiUrl = jokeAPIs[category];

    loading.classList.add('active');
    error.classList.remove('active');
    getJokeBtn.disabled = true;

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Format the joke based on type
        if (data.type === 'knock-knock') {
            jokeText.textContent = `${data.setup}\n\n${data.delivery}`;
        } else if (data.setup && data.punchline) {
            jokeText.textContent = `${data.setup}\n\n${data.punchline}`;
        } else {
            jokeText.textContent = data.joke;
        }

        loading.classList.remove('active');
    } catch (err) {
        console.error('Error fetching joke:', err);
        error.textContent = `Failed to load joke: ${err.message}`;
        error.classList.add('active');
        jokeText.textContent = 'Oops! Failed to load a joke. Please try again.';
        loading.classList.remove('active');
    } finally {
        getJokeBtn.disabled = false;
    }
}

function copyJoke() {
    const text = jokeText.textContent;
    navigator.clipboard.writeText(text).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        alert('Failed to copy joke to clipboard');
    });
}

// Event listeners
getJokeBtn.addEventListener('click', fetchJoke);
copyBtn.addEventListener('click', copyJoke);

// Load a joke on page load
window.addEventListener('load', fetchJoke);