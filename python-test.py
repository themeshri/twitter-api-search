#!/usr/bin/env python3

"""
Simple Python script to test TwitterAPI.io
Run with: python3 python-test.py [API_KEY]
"""

import requests
import json
import os
import sys
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Get API key from environment or command line
API_KEY = os.getenv('TWITTER_API_KEY') or (sys.argv[1] if len(sys.argv) > 1 else None)

if not API_KEY:
    print("❌ Error: No API key provided")
    print("Usage: python3 python-test.py [API_KEY]")
    print("Or set TWITTER_API_KEY in .env file")
    sys.exit(1)

BASE_URL = 'https://api.twitterapi.io'

def make_request(endpoint, params=None):
    """Make a request to TwitterAPI.io"""
    headers = {
        'X-API-Key': API_KEY,
        'User-Agent': 'TwitterAPI-Test-Python/1.0'
    }
    
    url = f"{BASE_URL}{endpoint}"
    
    try:
        response = requests.get(url, headers=headers, params=params, timeout=10)
        return {
            'status': response.status_code,
            'data': response.json() if response.headers.get('content-type', '').startswith('application/json') else response.text
        }
    except requests.exceptions.RequestException as e:
        return {'status': 'error', 'data': str(e)}

def test_api():
    print('🐦 TwitterAPI.io Python Testing')
    print('================================\n')
    
    # Test 1: User Info
    print('1️⃣  Testing User Info (elonmusk)...')
    result = make_request('/twitter/user/info', {'userName': 'elonmusk'})
    print(f'Status: {result["status"]}')
    
    if result['status'] == 200:
        data = result['data']
        print('✅ Success! User info:')
        print(f'  Username: @{data.get("username", "N/A")}')
        print(f'  Name: {data.get("name", "N/A")}')
        print(f'  Followers: {data.get("followers_count", "N/A"):,}')
        print(f'  Following: {data.get("friends_count", "N/A"):,}')
        print(f'  Verified: {data.get("verified", "N/A")}')
        print(f'  Bio: {data.get("description", "N/A")[:100]}...')
    else:
        print(f'❌ Error: {result["data"]}')
    
    print('\n---\n')
    
    # Test 2: User Tweets
    print('2️⃣  Testing User Tweets (elonmusk)...')
    result = make_request('/twitter/user/last_tweets', {'userName': 'elonmusk'})
    print(f'Status: {result["status"]}')
    
    if result['status'] == 200 and 'tweets' in result['data']:
        tweets = result['data']['tweets'][:2]  # Get first 2 tweets
        print('✅ Success! Latest tweets:')
        for i, tweet in enumerate(tweets, 1):
            print(f'  {i}. {tweet.get("text", "")[:100]}...')
            print(f'     📅 {tweet.get("created_at", "N/A")}')
            print(f'     ❤️  {tweet.get("favorite_count", 0):,} likes')
            print(f'     🔄 {tweet.get("retweet_count", 0):,} retweets\n')
    else:
        print(f'❌ Error: {result["data"]}')
    
    print('---\n')
    
    # Test 3: Search Tweets
    print('3️⃣  Testing Tweet Search (SpaceX)...')
    result = make_request('/twitter/tweet/advanced_search', {
        'query': 'SpaceX',
        'queryType': 'Latest'
    })
    print(f'Status: {result["status"]}')
    
    if result['status'] == 200 and 'tweets' in result['data']:
        tweets = result['data']['tweets'][:2]  # Get first 2 tweets
        print('✅ Success! SpaceX tweets:')
        for i, tweet in enumerate(tweets, 1):
            user = tweet.get('user_info', {})
            print(f'  {i}. @{user.get("username", "unknown")}: {tweet.get("text", "")[:80]}...')
            print(f'     ❤️  {tweet.get("favorite_count", 0):,} likes\n')
    else:
        print(f'❌ Error: {result["data"]}')
    
    print('---\n')
    
    # Test 4: Trends
    print('4️⃣  Testing Trends (US)...')
    result = make_request('/twitter/trends', {'woeid': 2418046})  # US woeid
    print(f'Status: {result["status"]}')
    
    if result['status'] == 200 and isinstance(result['data'], list):
        trends = result['data'][:3]  # Get first 3 trends
        print('✅ Success! Top trends:')
        for i, trend in enumerate(trends, 1):
            print(f'  {i}. {trend.get("name", "N/A")} - {trend.get("meta_description", "N/A")}')
    else:
        print(f'❌ Error: {result["data"]}')
    
    print('\n✅ Testing complete!\n')
    print('💡 To use this script:')
    print('1. Get your API key from https://twitterapi.io')
    print('2. Replace "YOUR_API_KEY" with your real key')
    print('3. Run: python3 python-test.py')

if __name__ == '__main__':
    test_api()