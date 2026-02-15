#!/usr/bin/env node

/**
 * TwitterAPI.io Advanced Search Test - Buttcoin
 * Testing the /twitter/tweet/advanced_search endpoint
 */

const https = require('https');
require('dotenv').config();

// API Configuration
const API_KEY = process.env.TWITTER_API_KEY || process.argv[2];

if (!API_KEY) {
    console.error('❌ Error: No API key provided');
    console.error('Usage: node buttcoin-search.js [API_KEY]');
    console.error('Or set TWITTER_API_KEY in .env file');
    process.exit(1);
}

const BASE_URL = 'api.twitterapi.io';
const SEARCH_TERM = 'Buttcoin';
const QUERY_TYPE = 'Latest'; // Latest or Top

function searchTweets(query, queryType = 'Latest', cursor = '') {
    return new Promise((resolve, reject) => {
        // Build query string
        let queryString = `query=${encodeURIComponent(query)}&queryType=${queryType}`;
        if (cursor) {
            queryString += `&cursor=${encodeURIComponent(cursor)}`;
        }
        
        const options = {
            hostname: BASE_URL,
            path: `/twitter/tweet/advanced_search?${queryString}`,
            method: 'GET',
            headers: {
                'X-API-Key': API_KEY,
                'User-Agent': 'TwitterAPI-Test/1.0'
            }
        };
        
        console.log(`🔍 Searching for: ${query}`);
        console.log(`📊 Query type: ${queryType}`);
        console.log('-'.repeat(50));
        
        const req = https.request(options, (res) => {
            let data = '';
            
            res.on('data', (chunk) => {
                data += chunk;
            });
            
            res.on('end', () => {
                console.log(`Status Code: ${res.statusCode}`);
                
                try {
                    const jsonData = JSON.parse(data);
                    
                    if (res.statusCode === 200) {
                        if (jsonData.data && jsonData.data.tweets) {
                            const tweets = jsonData.data.tweets;
                            console.log(`✅ Found ${tweets.length} tweets\n`);
                            
                            // Display first 5 tweets
                            tweets.slice(0, 5).forEach((tweet, i) => {
                                const user = tweet.user_info || {};
                                console.log(`Tweet ${i + 1}:`);
                                console.log(`  👤 @${user.username || 'N/A'} (${user.name || 'N/A'})`);
                                console.log(`  📝 ${(tweet.text || '').substring(0, 200)}...`);
                                console.log(`  ❤️  ${(tweet.favorite_count || 0).toLocaleString()} likes`);
                                console.log(`  🔄 ${(tweet.retweet_count || 0).toLocaleString()} retweets`);
                                console.log(`  💬 ${(tweet.reply_count || 0).toLocaleString()} replies`);
                                console.log(`  📅 ${tweet.created_at || 'N/A'}`);
                                if (tweet.url) {
                                    console.log(`  🔗 ${tweet.url}`);
                                }
                                console.log();
                            });
                            
                            // Pagination info
                            if (jsonData.data.next_cursor) {
                                console.log(`\n📄 Next cursor available: ${jsonData.data.next_cursor.substring(0, 20)}...`);
                                resolve(jsonData.data.next_cursor);
                            }
                        } else if (jsonData.error) {
                            console.log(`❌ API Error: ${jsonData.error}`);
                            if (jsonData.message) {
                                console.log(`   Message: ${jsonData.message}`);
                            }
                        } else {
                            console.log('⚠️  Unexpected response structure:');
                            console.log(JSON.stringify(jsonData, null, 2));
                        }
                    } else if (res.statusCode === 429) {
                        console.log('⏳ Rate limit exceeded. Free tier: 1 request per 5 seconds');
                    } else if (res.statusCode === 401) {
                        console.log('❌ Authentication failed. Check your API key');
                    } else {
                        console.log(`❌ Request failed: ${res.statusCode}`);
                        console.log(data);
                    }
                    
                    resolve(null);
                } catch (e) {
                    console.log('❌ Failed to parse response:', e.message);
                    console.log('Raw response:', data);
                    resolve(null);
                }
            });
        });
        
        req.on('error', (e) => {
            console.log(`❌ Request error: ${e.message}`);
            reject(e);
        });
        
        req.end();
    });
}

async function main() {
    console.log('🐦 TwitterAPI.io Advanced Search Test');
    console.log('='.repeat(50));
    console.log(`API Key: ${API_KEY.substring(0, 20)}...`);
    console.log(`Endpoint: /twitter/tweet/advanced_search`);
    console.log();
    
    // Search for Buttcoin tweets
    const nextCursor = await searchTweets(SEARCH_TERM, QUERY_TYPE);
    
    // Optional: Get next page
    if (nextCursor) {
        console.log('\n' + '='.repeat(50));
        console.log('Want to see more results? Uncomment the next lines in the code');
        console.log('// Remember: Free tier has 5 second rate limit between requests');
        
        // Uncomment to fetch next page
        // console.log('\n⏳ Waiting 5 seconds for rate limit...');
        // await new Promise(resolve => setTimeout(resolve, 5000));
        // await searchTweets(SEARCH_TERM, QUERY_TYPE, nextCursor);
    }
}

main().catch(console.error);