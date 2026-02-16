import { useState, useCallback } from 'react'
import { Button } from './components/ui/button'
import { Input } from './components/ui/input'
import { ScrollArea } from './components/ui/scroll-area'
import { Separator } from './components/ui/separator'
import './App.css'

interface Tweet {
  id: string
  text: string
  url: string
  createdAt: string
  author: {
    username: string
    name: string
    verified: boolean
    followers: number
    profilePicture?: string
  }
  stats: {
    likes: number
    retweets: number
    replies: number
    views: number
  }
}

// Rate limiting
let lastSearchTime = 0
const RATE_LIMIT_MS = 5000

function App() {
  const [query, setQuery] = useState('')
  const [queryType, setQueryType] = useState<'Latest' | 'Top'>('Latest')
  const [tweets, setTweets] = useState<Tweet[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [totalFound, setTotalFound] = useState(0)

  const handleSearch = useCallback(async () => {
    if (!query.trim()) {
      setError('Enter a search term')
      return
    }

    // Rate limit check
    const now = Date.now()
    if (now - lastSearchTime < RATE_LIMIT_MS) {
      const waitTime = Math.ceil((RATE_LIMIT_MS - (now - lastSearchTime)) / 1000)
      setError(`Wait ${waitTime}s before searching again`)
      return
    }

    setLoading(true)
    setError(null)
    lastSearchTime = now

    try {
      const response = await fetch(
        `/api/search?query=${encodeURIComponent(query)}&queryType=${queryType}`
      )
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || data.error || 'Search failed')
      }

      if (data.success && data.tweets) {
        setTweets(data.tweets)
        setTotalFound(data.count)
      } else {
        setTweets([])
        setTotalFound(0)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search')
      setTweets([])
    } finally {
      setLoading(false)
    }
  }, [query, queryType])

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    
    if (diffHours < 1) {
      const diffMins = Math.floor(diffMs / (1000 * 60))
      return `${diffMins}m ago`
    }
    if (diffHours < 24) {
      return `${diffHours}h ago`
    }
    const diffDays = Math.floor(diffHours / 24)
    if (diffDays < 7) {
      return `${diffDays}d ago`
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header - minimal, no gradient */}
      <header className="border-b">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <h1 className="text-lg font-normal">Twitter Search</h1>
        </div>
      </header>

      {/* Search bar - functional, no excessive styling */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex gap-2">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search Twitter"
            className="flex-1 border-gray-300"
          />
          
          <select 
            value={queryType} 
            onChange={(e) => setQueryType(e.target.value as 'Latest' | 'Top')}
            className="h-10 w-[100px] rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
          >
            <option value="Latest">Latest</option>
            <option value="Top">Top</option>
          </select>

          <Button 
            onClick={handleSearch}
            disabled={loading}
            variant="default"
            size="default"
            className="bg-black text-white hover:bg-gray-800"
          >
            {loading ? 'Searching...' : 'Search'}
          </Button>
        </div>

        {error && (
          <div className="mt-2 text-sm text-red-600">
            {error}
          </div>
        )}

        {totalFound > 0 && !loading && (
          <div className="mt-2 text-sm text-gray-600">
            {totalFound} results
          </div>
        )}
      </div>

      {/* Results - no cards, minimal layout */}
      <div className="max-w-4xl mx-auto px-4">
        <ScrollArea className="h-[calc(100vh-200px)]">
          {tweets.length > 0 ? (
            <div className="space-y-0">
              {tweets.map((tweet, index) => (
                <div key={tweet.id}>
                  <div className="py-4">
                    {/* User info - compact */}
                    <div className="flex items-start gap-3 mb-2">
                      {tweet.author.profilePicture ? (
                        <img 
                          src={tweet.author.profilePicture} 
                          alt={tweet.author.name}
                          className="w-10 h-10 rounded-full"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none'
                          }}
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium">
                          {tweet.author.name[0]?.toUpperCase()}
                        </div>
                      )}
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1 text-sm">
                          <span className="font-medium truncate">{tweet.author.name}</span>
                          <span className="text-gray-500">@{tweet.author.username}</span>
                          <span className="text-gray-400">·</span>
                          <span className="text-gray-500">{formatDate(tweet.createdAt)}</span>
                        </div>
                        
                        {/* Tweet text - clean typography */}
                        <p className="mt-1 text-[15px] leading-normal whitespace-pre-wrap break-words">
                          {tweet.text}
                        </p>
                        
                        {/* Stats - minimal, functional */}
                        <div className="mt-3 flex items-center gap-6 text-sm text-gray-500">
                          <button className="hover:text-gray-700">
                            <span className="tabular-nums">{formatNumber(tweet.stats.replies)}</span> replies
                          </button>
                          <button className="hover:text-gray-700">
                            <span className="tabular-nums">{formatNumber(tweet.stats.retweets)}</span> retweets
                          </button>
                          <button className="hover:text-gray-700">
                            <span className="tabular-nums">{formatNumber(tweet.stats.likes)}</span> likes
                          </button>
                          <a 
                            href={tweet.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-auto hover:text-gray-700"
                          >
                            View
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {index < tweets.length - 1 && <Separator className="bg-gray-200" />}
                </div>
              ))}
            </div>
          ) : !loading && query ? (
            <div className="py-8 text-center text-gray-500">
              No results found
            </div>
          ) : !loading ? (
            <div className="py-8 text-gray-500">
              <div className="space-y-2 text-sm">
                <p>Search operators:</p>
                <div className="font-mono text-xs space-y-1 text-gray-600">
                  <div>from:username - Tweets from user</div>
                  <div>to:username - Replies to user</div>
                  <div>since:2024-01-01 - After date</div>
                  <div>min_faves:100 - Minimum likes</div>
                  <div>has:images - Contains images</div>
                </div>
              </div>
            </div>
          ) : null}
        </ScrollArea>
      </div>
    </div>
  )
}

export default App