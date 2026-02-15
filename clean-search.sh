#!/bin/bash

# Clean TwitterAPI.io Search Test
# Formatted output for "Buttcoin" search results

# Load .env file if it exists
if [ -f .env ]; then
    export $(grep -v '^#' .env | xargs)
fi

# Use environment variable or command line argument
API_KEY=${1:-$TWITTER_API_KEY}

if [ -z "$API_KEY" ]; then
    echo "❌ Error: No API key provided"
    echo "Usage: ./clean-search.sh [API_KEY]"
    echo "Or set TWITTER_API_KEY in .env file"
    exit 1
fi

BASE_URL="https://api.twitterapi.io"
SEARCH_TERM="Buttcoin"
QUERY_TYPE="Latest"

echo "🐦 Twitter Search: $SEARCH_TERM"
echo "================================"
echo ""

# Make the API call
response=$(curl -s -X GET "${BASE_URL}/twitter/tweet/advanced_search?query=${SEARCH_TERM}&queryType=${QUERY_TYPE}" \
  -H "X-API-Key: ${API_KEY}")

# Parse and display formatted results
echo "$response" | jq -r '.tweets[0:5] | to_entries[] | 
"Tweet \(.key + 1): 
━━━━━━━━━━━━━━━━━━━━━
👤 @\(.value.author.userName) (\(.value.author.name))
   Followers: \(.value.author.followers)
   Verified: \(.value.author.isBlueVerified)

📝 \(.value.text)

📊 Stats:
   ❤️  \(.value.likeCount) likes
   🔄 \(.value.retweetCount) retweets  
   💬 \(.value.replyCount) replies
   👁️  \(.value.viewCount) views

📅 \(.value.createdAt)
🔗 \(.value.url)
"'

echo ""
echo "✅ Search complete! Showing first 5 results for \"$SEARCH_TERM\""