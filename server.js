const express = require('express');
const https = require('https');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3333;

// Your API key from environment variable
const API_KEY = process.env.TWITTER_API_KEY;
const API_HOST = 'api.twitterapi.io';

// Check if API key is configured
if (!API_KEY) {
    console.error('❌ Error: TWITTER_API_KEY not found in environment variables');
    console.error('   Please create a .env file with: TWITTER_API_KEY=your_api_key_here');
    process.exit(1);
}

// Serve static files
app.use(express.static(path.join(__dirname)));

// Enable CORS
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

// API endpoint for search
app.get('/api/search', (req, res) => {
    const { query, queryType = 'Latest' } = req.query;
    
    if (!query) {
        return res.status(400).json({ error: 'Query parameter is required' });
    }

    const searchPath = `/twitter/tweet/advanced_search?query=${encodeURIComponent(query)}&queryType=${queryType}`;
    
    const options = {
        hostname: API_HOST,
        path: searchPath,
        method: 'GET',
        headers: {
            'X-API-Key': API_KEY,
            'User-Agent': 'TwitterSearch/1.0'
        }
    };

    const apiReq = https.request(options, (apiRes) => {
        let data = '';
        
        apiRes.on('data', (chunk) => {
            data += chunk;
        });
        
        apiRes.on('end', () => {
            try {
                const jsonData = JSON.parse(data);
                
                // Handle rate limit error
                if (apiRes.statusCode === 429) {
                    return res.status(429).json({
                        error: 'Rate limit exceeded',
                        message: 'Free tier: 1 request per 5 seconds. Please wait and try again.'
                    });
                }
                
                // Handle other errors
                if (apiRes.statusCode !== 200) {
                    return res.status(apiRes.statusCode).json(jsonData);
                }
                
                // Process successful response
                if (jsonData.tweets) {
                    // Format the response
                    const formattedTweets = jsonData.tweets.map(tweet => ({
                        id: tweet.id,
                        text: tweet.text,
                        url: tweet.url,
                        createdAt: tweet.createdAt,
                        author: {
                            username: tweet.author?.userName || 'unknown',
                            name: tweet.author?.name || 'Unknown User',
                            verified: tweet.author?.isBlueVerified || false,
                            followers: tweet.author?.followers || 0,
                            profilePicture: tweet.author?.profilePicture || null
                        },
                        stats: {
                            likes: tweet.likeCount || 0,
                            retweets: tweet.retweetCount || 0,
                            replies: tweet.replyCount || 0,
                            views: tweet.viewCount || 0
                        }
                    }));
                    
                    res.json({
                        success: true,
                        count: formattedTweets.length,
                        tweets: formattedTweets
                    });
                } else {
                    res.json({
                        success: true,
                        count: 0,
                        tweets: [],
                        raw: jsonData
                    });
                }
            } catch (error) {
                console.error('Parse error:', error);
                res.status(500).json({ 
                    error: 'Failed to parse API response',
                    details: error.message 
                });
            }
        });
    });
    
    apiReq.on('error', (error) => {
        console.error('API request error:', error);
        res.status(500).json({ 
            error: 'Failed to connect to Twitter API',
            details: error.message 
        });
    });
    
    apiReq.end();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        apiKey: API_KEY.substring(0, 10) + '...',
        timestamp: new Date().toISOString() 
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
    console.log(`🔍 Search endpoint: http://localhost:${PORT}/api/search?query=YOUR_SEARCH`);
    console.log(`\n💡 Open http://localhost:${PORT} in your browser to use the search interface`);
});