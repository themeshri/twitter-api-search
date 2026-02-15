#!/bin/bash

# TwitterAPI.io Advanced Search Test - Buttcoin
# Testing the /twitter/tweet/advanced_search endpoint

# Load .env file if it exists
if [ -f .env ]; then
    export $(grep -v '^#' .env | xargs)
fi

# Use environment variable or command line argument
API_KEY=${1:-$TWITTER_API_KEY}

if [ -z "$API_KEY" ]; then
    echo "❌ Error: No API key provided"
    echo "Usage: ./buttcoin-search.sh [API_KEY]"
    echo "Or set TWITTER_API_KEY in .env file"
    exit 1
fi

BASE_URL="https://api.twitterapi.io"
SEARCH_TERM="Buttcoin"
QUERY_TYPE="Latest"  # Latest or Top

echo "🔍 Twitter Advanced Search Test"
echo "================================"
echo "Search term: $SEARCH_TERM"
echo "Query type: $QUERY_TYPE"
echo ""

echo "📡 Making API Request..."
echo "------------------------"
echo "GET ${BASE_URL}/twitter/tweet/advanced_search"
echo "Query: $SEARCH_TERM"
echo "Type: $QUERY_TYPE"
echo ""

# Make the request and save response
response=$(curl -X GET "${BASE_URL}/twitter/tweet/advanced_search?query=${SEARCH_TERM}&queryType=${QUERY_TYPE}" \
  -H "X-API-Key: ${API_KEY}" \
  -s)

# Check if we got a valid response
if echo "$response" | jq -e . >/dev/null 2>&1; then
    echo "✅ Valid JSON response received!"
    echo ""
    
    # Check for error
    if echo "$response" | jq -e '.error' >/dev/null 2>&1; then
        echo "❌ API Error:"
        echo "$response" | jq '.'
    else
        # Parse and display the tweets
        echo "📊 Results:"
        echo "-----------"
        
        # Get tweet count
        tweet_count=$(echo "$response" | jq '.data.tweets | length' 2>/dev/null || echo "0")
        echo "Found $tweet_count tweets"
        echo ""
        
        # Display first 3 tweets
        echo "$response" | jq -r '.data.tweets[0:3] | .[] | 
            "🐦 @\(.user_info.username) (\(.user_info.name)):\n   \(.text[0:200])\n   ❤️  \(.favorite_count) likes | 🔄 \(.retweet_count) retweets\n   📅 \(.created_at)\n   🔗 \(.url)\n"' 2>/dev/null || {
            echo "Could not parse tweets. Raw response:"
            echo "$response" | jq '.'
        }
        
        # Show pagination info
        echo ""
        echo "📄 Pagination:"
        next_cursor=$(echo "$response" | jq -r '.data.next_cursor // "none"' 2>/dev/null)
        echo "Next cursor: $next_cursor"
    fi
else
    echo "❌ Invalid response received:"
    echo "$response"
fi

echo ""
echo "💡 Note: Free tier has rate limit of 1 request per 5 seconds"