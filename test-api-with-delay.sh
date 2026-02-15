#!/bin/bash

# TwitterAPI.io Terminal Testing Script with Rate Limit Handling
# For free tier: 1 request per 5 seconds

# Load .env file if it exists
if [ -f .env ]; then
    export $(grep -v '^#' .env | xargs)
fi

# Use environment variable or command line argument
API_KEY=${1:-$TWITTER_API_KEY}

if [ -z "$API_KEY" ]; then
    echo "❌ Error: No API key provided"
    echo "Usage: ./test-api-with-delay.sh [API_KEY]"
    echo "Or set TWITTER_API_KEY in .env file"
    exit 1
fi

BASE_URL="https://api.twitterapi.io"

echo "🐦 TwitterAPI.io Terminal Testing (Free Tier - with 5s delays)"
echo "=============================================================="
echo ""

# Test 1: Get User Info
echo "1️⃣  Testing User Info (elonmusk)..."
echo "-----------------------------------"
curl -X GET "${BASE_URL}/twitter/user/info?userName=elonmusk" \
  -H "X-API-Key: ${API_KEY}" \
  -s | jq '{
    username: .data.userName,
    name: .data.name,
    followers: .data.followers,
    following: .data.following,
    tweets: .data.statusesCount,
    verified: .data.isBlueVerified,
    bio: .data.description,
    created: .data.createdAt
  }'
echo ""

echo "⏳ Waiting 5 seconds for rate limit..."
sleep 5

# Test 2: Get User Tweets  
echo "2️⃣  Testing User Tweets (elonmusk)..."
echo "--------------------------------------"
response=$(curl -X GET "${BASE_URL}/twitter/user/last_tweets?userName=elonmusk" \
  -H "X-API-Key: ${API_KEY}" \
  -s)

echo "$response" | jq '.data.tweets[0:3] | .[] | {
  text: .text[0:100],
  created: .created_at,
  likes: .favorite_count,
  retweets: .retweet_count
}' 2>/dev/null || echo "$response" | jq '.'
echo ""

echo "⏳ Waiting 5 seconds for rate limit..."
sleep 5

# Test 3: Search Tweets
echo "3️⃣  Testing Tweet Search (SpaceX latest)..."
echo "-------------------------------------------"
response=$(curl -X GET "${BASE_URL}/twitter/tweet/advanced_search?query=SpaceX&queryType=Latest" \
  -H "X-API-Key: ${API_KEY}" \
  -s)

echo "$response" | jq '.data.tweets[0:2] | .[] | {
  user: .user_info.username,
  text: .text[0:100],
  likes: .favorite_count,
  created: .created_at
}' 2>/dev/null || echo "$response" | jq '.'
echo ""

echo "⏳ Waiting 5 seconds for rate limit..."
sleep 5

# Test 4: Get Trends
echo "4️⃣  Testing Trends (United States)..."
echo "-------------------------------------"
curl -X GET "${BASE_URL}/twitter/trends?woeid=2418046" \
  -H "X-API-Key: ${API_KEY}" \
  -s | jq '.data[0:5] | .[] | {
  trend: .name,
  tweets: .meta_description
}' 2>/dev/null || curl -X GET "${BASE_URL}/twitter/trends?woeid=2418046" \
  -H "X-API-Key: ${API_KEY}" \
  -s | jq '.'
echo ""

echo "✅ All tests complete!"
echo ""
echo "📊 Rate Limits:"
echo "  - Free tier: 1 request per 5 seconds"
echo "  - To remove delays, upgrade at https://twitterapi.io"