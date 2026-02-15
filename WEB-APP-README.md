# Twitter Search Web Application

A simple, beautiful web application to search Twitter using the TwitterAPI.io API.

## Features

✅ **Clean, Modern UI** - Twitter-like interface
✅ **Real-time Search** - Search any term on Twitter
✅ **Two Search Modes** - Latest or Top tweets
✅ **Rich Tweet Display** - Shows user info, stats, and engagement
✅ **Rate Limit Handling** - Built-in 5-second cooldown for free tier
✅ **Responsive Design** - Works on desktop and mobile

## Setup & Installation

1. **Install dependencies:**
```bash
cd /Users/husammeshri/Desktop/twitter-api-test
npm install
```

2. **Start the server:**
```bash
npm start
```

3. **Open in browser:**
```
http://localhost:3000
```

## How to Use

1. Open http://localhost:3000 in your browser
2. Enter a search term (e.g., "Buttcoin", "SpaceX", "Bitcoin")
3. Choose between "Latest" or "Top" tweets
4. Click Search or press Enter
5. View the results with full tweet information

## File Structure

```
twitter-api-test/
├── index.html       # Main HTML page
├── style.css        # Styling (Twitter-like design)
├── app.js          # Frontend JavaScript
├── server.js       # Express backend server
└── package.json    # Node.js dependencies
```

## API Key Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Edit `.env` and add your API key from https://twitterapi.io:
```
TWITTER_API_KEY=your_api_key_here
```

The app will automatically load the API key from the `.env` file.

## Rate Limits

- **Free Tier**: 1 request per 5 seconds
- The app automatically enforces this limit
- Shows countdown if you search too quickly

## Features in the Web App

### Tweet Display
- User avatar (or initials)
- Username and display name
- Verification badge (blue checkmark)
- Follower count
- Tweet text
- Engagement metrics (likes, retweets, replies, views)
- Timestamp
- Direct link to tweet on Twitter

### Search Options
- **Latest**: Most recent tweets
- **Top**: Most popular tweets

## Troubleshooting

**Port already in use:**
Change the PORT in server.js:
```javascript
const PORT = 3001; // or any other port
```

**Rate limit errors:**
Wait 5 seconds between searches (free tier limitation)

**No results:**
Try a different search term or check your API key

## Testing

Test searches to try:
- Buttcoin
- SpaceX
- Bitcoin
- Elon Musk
- JavaScript
- #coding

## Browser Support

Works in all modern browsers:
- Chrome
- Firefox  
- Safari
- Edge

## Mobile Responsive

The design adapts to mobile screens with:
- Stacked search button
- Responsive tweet cards
- Touch-friendly interface