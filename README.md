# 🎭 Random Joke Generator

A fun, interactive joke generator web application that fetches random jokes from an external API.

## Features

- 🎲 Generate random jokes from multiple categories
- 📋 Copy jokes to clipboard with one click
- 🎨 Beautiful gradient UI with smooth animations
- 📱 Fully responsive design
- ⚡ Fast and lightweight
- 🚀 Built with vanilla JavaScript (no dependencies!)

## Categories

- **Any** - Random jokes from all categories
- **General** - General humor jokes
- **Programming** - Tech and programming jokes
- **Knock Knock** - Classic knock-knock jokes

## Demo

Simply open `index.html` in your browser to use the joke generator!

## How It Works

The app uses the **[Official Joke API](https://official-joke-api.appspot.com/)**, a free, open-source API that provides:
- Random joke generation
- Category-based filtering
- Setup/punchline format
- Knock-knock jokes

## File Structure

```
joke-generator/
├── index.html      # HTML structure
├── styles.css      # Styling and animations
├── script.js       # JavaScript logic
└── README.md       # Documentation
```

## Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Gradients, flexbox, animations
- **JavaScript (ES6+)** - Async/await, Fetch API
- **Official Joke API** - External data source

## Usage

1. Open `index.html` in your web browser
2. Click "Get Joke" to fetch a random joke
3. Select a category from the dropdown to filter jokes
4. Click "Copy" to copy the joke to your clipboard

## API Used

- **API:** Official Joke API
- **Endpoint:** https://official-joke-api.appspot.com/
- **Rate Limit:** No rate limit for casual use
- **Documentation:** https://official-joke-api.appspot.com/

## Installation (Optional - Local Server)

If you want to run this on a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (with http-server)
npx http-server
```

Then visit `http://localhost:8000`

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to fork this repository and make improvements!

### Ideas for Enhancement
- Add dark mode toggle
- Add joke history/favorites
- Add more joke categories
- Add joke difficulty rating
- Add sound effects
- Share jokes on social media

## Author

Created by Palak Saini

## Support

If you encounter any issues, please open an issue on GitHub or check if the Joke API is accessible.