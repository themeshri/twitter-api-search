#!/usr/bin/env node

// Simple Node.js script to test TwitterAPI.io
// Run with: node simple-test.js [API_KEY]

const https = require('https');
require('dotenv').config();

// Get API key from environment or command line
const API_KEY = process.env.TWITTER_API_KEY || process.argv[2];

if (!API_KEY) {
    console.error('❌ Error: No API key provided');
    console.error('Usage: node simple-test.js [API_KEY]');
    console.error('Or set TWITTER_API_KEY in .env file');
    process.exit(1);
}

const BASE_URL = 'api.twitterapi.io';

function makeRequest(path, options = {}) {
  return new Promise((resolve, reject) => {
    const requestOptions = {
      hostname: BASE_URL,
      path: path,
      method: 'GET',
      headers: {
        'X-API-Key': API_KEY,
        'User-Agent': 'TwitterAPI-Test/1.0',
        ...options.headers
      }
    };

    const req = https.request(requestOptions, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          resolve({ status: res.statusCode, data: jsonData });
        } catch (e) {
          resolve({ status: res.statusCode, data: data });
        }
      });
    });

    req.on('error', (e) => {
      reject(e);
    });

    req.end();
  });
}

async function testAPI() {
  console.log('🐦 TwitterAPI.io Node.js Testing');
  console.log('=================================\n');

  // Test 1: User Info
  console.log('1️⃣  Testing User Info (elonmusk)...');
  try {
    const result = await makeRequest('/twitter/user/info?userName=elonmusk');
    console.log('Status:', result.status);
    if (result.status === 200) {
      console.log('✅ Success! User info:');
      console.log({
        username: result.data.username,
        name: result.data.name,
        followers: result.data.followers_count,
        following: result.data.friends_count,
        verified: result.data.verified
      });
    } else {
      console.log('❌ Error:', result.data);
    }
  } catch (error) {
    console.log('❌ Request failed:', error.message);
  }
  
  console.log('\n---\n');

  // Test 2: User Tweets
  console.log('2️⃣  Testing User Tweets (elonmusk)...');
  try {
    const result = await makeRequest('/twitter/user/last_tweets?userName=elonmusk');
    console.log('Status:', result.status);
    if (result.status === 200 && result.data.tweets) {
      console.log('✅ Success! Latest tweets:');
      result.data.tweets.slice(0, 2).forEach((tweet, i) => {
        console.log(`  ${i + 1}. ${tweet.text.substring(0, 100)}...`);
        console.log(`     Likes: ${tweet.favorite_count}, Retweets: ${tweet.retweet_count}`);
      });
    } else {
      console.log('❌ Error:', result.data);
    }
  } catch (error) {
    console.log('❌ Request failed:', error.message);
  }

  console.log('\n---\n');

  // Test 3: Search
  console.log('3️⃣  Testing Tweet Search (SpaceX)...');
  try {
    const result = await makeRequest('/twitter/tweet/advanced_search?query=SpaceX&queryType=Latest');
    console.log('Status:', result.status);
    if (result.status === 200 && result.data.tweets) {
      console.log('✅ Success! SpaceX tweets:');
      result.data.tweets.slice(0, 2).forEach((tweet, i) => {
        console.log(`  ${i + 1}. @${tweet.user_info.username}: ${tweet.text.substring(0, 80)}...`);
        console.log(`     Likes: ${tweet.favorite_count}`);
      });
    } else {
      console.log('❌ Error:', result.data);
    }
  } catch (error) {
    console.log('❌ Request failed:', error.message);
  }

  console.log('\n✅ Testing complete!\n');
  console.log('💡 To use this script:');
  console.log('1. Get your API key from https://twitterapi.io');
  console.log('2. Replace "YOUR_API_KEY" with your real key');
  console.log('3. Run: node simple-test.js');
}

testAPI();