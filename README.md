# Twitter Search Application

A modern web application and CLI tools for searching Twitter using the TwitterAPI.io service.

## 🌟 Features

- **Web Application** - Beautiful, responsive web interface for searching Twitter
- **CLI Tools** - Multiple command-line scripts (Bash, Python, Node.js)
- **Real-time Search** - Search any term on Twitter with Latest or Top results
- **Rich Data Display** - User profiles, engagement metrics, timestamps, and more
- **Rate Limit Handling** - Built-in protection for API rate limits
- **Environment Configuration** - Secure API key management with .env files

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- TwitterAPI.io API key ([Get one here](https://twitterapi.io))

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/twitter-api-search.git
cd twitter-api-search
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment:**
```bash
cp .env.example .env
# Edit .env and add your API key
```

4. **Start the web application:**
```bash
npm start
# Open http://localhost:3333
```

## 📁 Project Structure

```
twitter-api-search/
├── Web Application
│   ├── index.html          # Frontend interface
│   ├── style.css           # Styling
│   ├── app.js              # Client-side JavaScript
│   └── server.js           # Express backend
│
├── CLI Scripts
│   ├── Shell Scripts
│   │   ├── test-api.sh     # Basic API testing
│   │   ├── buttcoin-search.sh  # Search example
│   │   └── clean-search.sh # Formatted output
│   │
│   ├── Python Scripts  
│   │   ├── python-test.py  # Python API testing
│   │   └── buttcoin-search.py  # Python search
│   │
│   └── Node.js Scripts
│       ├── simple-test.js  # Node.js API testing
│       └── buttcoin-search.js  # Node.js search
│
└── Configuration
    ├── .env.example        # Environment template
    ├── .gitignore          # Git ignore rules
    └── package.json        # Node dependencies
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file with:

```env
# Required
TWITTER_API_KEY=your_api_key_here

# Optional
PORT=3333
```

## 🌐 Web Application Usage

1. Start the server:
```bash
npm start
```

2. Open http://localhost:3333 in your browser

3. Enter a search term and click Search

4. View results with:
   - User profiles and verification status
   - Tweet content and engagement metrics
   - Direct links to original tweets

## 💻 CLI Scripts Usage

### Bash Scripts

```bash
# Basic API test
./test-api.sh

# Search for specific term
./buttcoin-search.sh

# Clean formatted output
./clean-search.sh
```

### Python Scripts

```bash
# Install Python dependencies
pip install requests python-dotenv

# Run tests
python3 python-test.py
python3 buttcoin-search.py
```

### Node.js Scripts

```bash
# Run with Node.js
node simple-test.js
node buttcoin-search.js
```

### Using CLI Scripts with API Key

All scripts support three ways to provide the API key:

1. **Environment variable** (recommended):
```bash
export TWITTER_API_KEY=your_key
./test-api.sh
```

2. **Using .env file**:
```bash
# Create .env with TWITTER_API_KEY=your_key
./test-api.sh
```

3. **Command line argument**:
```bash
./test-api.sh your_api_key_here
```

## 📊 API Endpoints

### Local Web Server

- `GET /` - Web interface
- `GET /api/health` - Health check
- `GET /api/search?query=TERM&queryType=Latest|Top` - Search tweets

### TwitterAPI.io Endpoints Used

- `/twitter/user/info` - Get user information
- `/twitter/user/last_tweets` - Get user's recent tweets
- `/twitter/tweet/advanced_search` - Search tweets
- `/twitter/trends` - Get trending topics

## ⚡ Rate Limits

- **Free Tier**: 1 request per 5 seconds
- **Paid Tiers**: Higher limits available

The application automatically handles rate limiting with built-in delays and error messages.

## 🔒 Security

- API keys are stored in environment variables
- `.env` files are excluded from version control
- Never commit API keys to the repository

## 🧪 Testing

Run the health check:
```bash
curl http://localhost:3333/api/health
```

Test search API:
```bash
curl "http://localhost:3333/api/search?query=Bitcoin&queryType=Latest"
```

## 📝 Examples

### Search Examples

- **Cryptocurrency**: Bitcoin, Ethereum, Buttcoin
- **Technology**: SpaceX, JavaScript, Python
- **Trending**: Use any trending hashtag
- **Users**: from:username to get specific user tweets

### Advanced Search Operators

```
from:elonmusk         # Tweets from specific user
to:username           # Replies to user
since:2024-01-01     # After date
until:2024-12-31     # Before date
min_faves:100        # Minimum likes
has:images           # Contains images
-filter:retweets     # Exclude retweets
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [TwitterAPI.io](https://twitterapi.io) for providing the Twitter API service
- Express.js for the web server framework
- The open-source community

## 📞 Support

- Create an issue for bug reports or feature requests
- Check existing issues before creating new ones
- Provide detailed information for bug reports

## 🚦 Status

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)

---

Made with ❤️ using TwitterAPI.io