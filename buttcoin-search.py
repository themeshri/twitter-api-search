#!/usr/bin/env python3

"""
TwitterAPI.io Advanced Search Test - Buttcoin
Testing the /twitter/tweet/advanced_search endpoint
"""

import requests
import json
import os
import sys
from datetime import datetime
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# API Configuration
API_KEY = os.getenv('TWITTER_API_KEY') or (sys.argv[1] if len(sys.argv) > 1 else None)

if not API_KEY:
    print("❌ Error: No API key provided")
    print("Usage: python3 buttcoin-search.py [API_KEY]")
    print("Or set TWITTER_API_KEY in .env file")
    sys.exit(1)

BASE_URL = "https://api.twitterapi.io"
SEARCH_TERM = "Buttcoin"
QUERY_TYPE = "Latest"  # Latest or Top

def search_tweets(query, query_type="Latest", cursor=""):
    """Search for tweets using advanced search"""
    
    url = f"{BASE_URL}/twitter/tweet/advanced_search"
    headers = {
        "X-API-Key": API_KEY,
        "User-Agent": "TwitterAPI-Test/1.0"
    }
    params = {
        "query": query,
        "queryType": query_type
    }
    if cursor:
        params["cursor"] = cursor
    
    print(f"🔍 Searching for: {query}")
    print(f"📊 Query type: {query_type}")
    print("-" * 50)
    
    try:
        response = requests.get(url, headers=headers, params=params, timeout=10)
        
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            
            # Check if we have tweet data
            if 'data' in data and 'tweets' in data['data']:
                tweets = data['data']['tweets']
                print(f"✅ Found {len(tweets)} tweets\n")
                
                # Display first 5 tweets
                for i, tweet in enumerate(tweets[:5], 1):
                    user = tweet.get('user_info', {})
                    print(f"Tweet {i}:")
                    print(f"  👤 @{user.get('username', 'N/A')} ({user.get('name', 'N/A')})")
                    print(f"  📝 {tweet.get('text', '')[:200]}...")
                    print(f"  ❤️  {tweet.get('favorite_count', 0):,} likes")
                    print(f"  🔄 {tweet.get('retweet_count', 0):,} retweets")
                    print(f"  💬 {tweet.get('reply_count', 0):,} replies")
                    print(f"  📅 {tweet.get('created_at', 'N/A')}")
                    if 'url' in tweet:
                        print(f"  🔗 {tweet['url']}")
                    print()
                
                # Pagination info
                if 'next_cursor' in data['data']:
                    print(f"\n📄 Next cursor available: {data['data']['next_cursor'][:20]}...")
                    return data['data']['next_cursor']
                    
            elif 'error' in data:
                print(f"❌ API Error: {data['error']}")
                if 'message' in data:
                    print(f"   Message: {data['message']}")
            else:
                print("⚠️  Unexpected response structure:")
                print(json.dumps(data, indent=2))
                
        elif response.status_code == 429:
            print("⏳ Rate limit exceeded. Free tier: 1 request per 5 seconds")
        elif response.status_code == 401:
            print("❌ Authentication failed. Check your API key")
        else:
            print(f"❌ Request failed: {response.status_code}")
            print(response.text)
            
    except requests.RequestException as e:
        print(f"❌ Request error: {e}")
    
    return None

def main():
    print("🐦 TwitterAPI.io Advanced Search Test")
    print("=" * 50)
    print(f"API Key: {API_KEY[:20]}...")
    print(f"Endpoint: /twitter/tweet/advanced_search")
    print()
    
    # Search for Buttcoin tweets
    next_cursor = search_tweets(SEARCH_TERM, QUERY_TYPE)
    
    # Optional: Get next page
    if next_cursor:
        print("\n" + "=" * 50)
        print("Want to see more results? Uncomment the next line:")
        print("# search_tweets(SEARCH_TERM, QUERY_TYPE, next_cursor)")
        
        # Uncomment to fetch next page (remember rate limit!)
        # import time
        # print("\n⏳ Waiting 5 seconds for rate limit...")
        # time.sleep(5)
        # search_tweets(SEARCH_TERM, QUERY_TYPE, next_cursor)

if __name__ == "__main__":
    main()