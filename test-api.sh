#!/bin/bash

# TwitterAPI.io Terminal Testing Script
# Usage: ./test-api.sh [API_KEY]
# If no API key provided, uses TWITTER_API_KEY environment variable

# Load .env file if it exists
if [ -f .env ]; then
    export $(grep -v '^#' .env | xargs)
fi

# Use environment variable or command line argument
API_KEY=${1:-$TWITTER_API_KEY}

if [ -z "$API_KEY" ]; then
    echo "❌ Error: No API key provided"
    echo "Usage: ./test-api.sh [API_KEY]"
    echo "Or set TWITTER_API_KEY in .env file"
    exit 1
fi

BASE_URL="https://api.twitterapi.io"

echo "🐦 TwitterAPI.io Terminal Testing"
echo "================================="
echo ""

# Test 1: Get User Info
echo "1️⃣  Testing User Info (elonmusk)..."
echo "curl -X GET \"${BASE_URL}/twitter/user/info?userName=elonmusk\" \\"
echo "  -H \"X-API-Key: ${API_KEY}\""
echo ""
echo "Response:"
curl -X GET "${BASE_URL}/twitter/user/info?userName=elonmusk" \
  -H "X-API-Key: ${API_KEY}" \
  -s | jq '.' 2>/dev/null || curl -X GET "${BASE_URL}/twitter/user/info?userName=elonmusk" -H "X-API-Key: ${API_KEY}" -s
echo ""
echo "---"
echo ""

# Test 2: Get User Tweets  
echo "2️⃣  Testing User Tweets (elonmusk latest 5)..."
echo "curl -X GET \"${BASE_URL}/twitter/user/last_tweets?userName=elonmusk\" \\"
echo "  -H \"X-API-Key: ${API_KEY}\""
echo ""
echo "Response:"
curl -X GET "${BASE_URL}/twitter/user/last_tweets?userName=elonmusk" \
  -H "X-API-Key: ${API_KEY}" \
  -s | jq '.tweets[0:2] | .[] | {text: .text, created_at: .created_at, likes: .favorite_count}' 2>/dev/null || curl -X GET "${BASE_URL}/twitter/user/last_tweets?userName=elonmusk" -H "X-API-Key: ${API_KEY}" -s
echo ""
echo "---"
echo ""

# Test 3: Search Tweets
echo "3️⃣  Testing Tweet Search (SpaceX)..."
echo "curl -X GET \"${BASE_URL}/twitter/tweet/advanced_search?query=SpaceX&queryType=Latest\" \\"
echo "  -H \"X-API-Key: ${API_KEY}\""
echo ""
echo "Response:"
curl -X GET "${BASE_URL}/twitter/tweet/advanced_search?query=SpaceX&queryType=Latest" \
  -H "X-API-Key: ${API_KEY}" \
  -s | jq '.tweets[0:2] | .[] | {user: .user_info.username, text: .text, likes: .favorite_count}' 2>/dev/null || curl -X GET "${BASE_URL}/twitter/tweet/advanced_search?query=SpaceX&queryType=Latest" -H "X-API-Key: ${API_KEY}" -s
echo ""
echo "---"
echo ""

# Test 4: Get Trends
echo "4️⃣  Testing Trends (US - woeid: 2418046)..."
echo "curl -X GET \"${BASE_URL}/twitter/trends?woeid=2418046\" \\"
echo "  -H \"X-API-Key: ${API_KEY}\""
echo ""
echo "Response:"
curl -X GET "${BASE_URL}/twitter/trends?woeid=2418046" \
  -H "X-API-Key: ${API_KEY}" \
  -s | jq '.[0:3] | .[] | {name: .name, tweet_count: .meta_description}' 2>/dev/null || curl -X GET "${BASE_URL}/twitter/trends?woeid=2418046" -H "X-API-Key: ${API_KEY}" -s
echo ""
echo "---"
echo ""

echo "✅ Testing complete!"
echo ""
echo "💡 To use this script:"
echo "1. Get your API key from https://twitterapi.io"
echo "2. Replace 'YOUR_API_KEY' in this script with your real key"
echo "3. Run: chmod +x test-api.sh && ./test-api.sh"
