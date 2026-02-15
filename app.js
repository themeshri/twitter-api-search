// DOM elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const statsDiv = document.getElementById('stats');
const tweetCountSpan = document.getElementById('tweetCount');

// Rate limiting variables
let lastSearchTime = 0;
const RATE_LIMIT_MS = 5000; // 5 seconds for free tier

// Search function
async function searchTweets() {
    const query = searchInput.value.trim();
    if (!query) {
        showError('Please enter a search term');
        return;
    }

    // Check rate limit
    const now = Date.now();
    if (now - lastSearchTime < RATE_LIMIT_MS) {
        const waitTime = Math.ceil((RATE_LIMIT_MS - (now - lastSearchTime)) / 1000);
        showError(`Rate limit: Please wait ${waitTime} seconds before searching again`);
        return;
    }

    // Get query type
    const queryType = document.querySelector('input[name="queryType"]:checked').value;

    // Show loading state
    showLoading();
    hideError();
    hideResults();

    try {
        lastSearchTime = Date.now();
        
        const response = await fetch(`/api/search?query=${encodeURIComponent(query)}&queryType=${queryType}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || data.error || 'Search failed');
        }

        if (data.success && data.tweets) {
            displayResults(data.tweets);
            showStats(data.count);
        } else {
            showError('No results found');
        }
    } catch (error) {
        console.error('Search error:', error);
        showError(error.message || 'Failed to search tweets. Please try again.');
    } finally {
        hideLoading();
    }
}

// Display search results
function displayResults(tweets) {
    if (tweets.length === 0) {
        resultsDiv.innerHTML = '<div class="no-results">No tweets found</div>';
        resultsDiv.classList.remove('hidden');
        return;
    }

    const tweetsHTML = tweets.map(tweet => {
        const initials = tweet.author.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
        const date = new Date(tweet.createdAt).toLocaleString();
        
        return `
            <div class="tweet">
                <div class="tweet-header">
                    <div class="avatar">
                        ${tweet.author.profilePicture ? 
                            `<img src="${tweet.author.profilePicture}" alt="${tweet.author.name}" onerror="this.style.display='none'; this.parentElement.innerHTML='${initials}'">` : 
                            initials
                        }
                    </div>
                    <div class="user-info">
                        <div class="user-name">
                            ${tweet.author.name}
                            ${tweet.author.verified ? '<span class="verified">✓</span>' : ''}
                        </div>
                        <div class="username">@${tweet.author.username} · ${formatNumber(tweet.author.followers)} followers</div>
                    </div>
                </div>
                
                <div class="tweet-date">${date}</div>
                
                <div class="tweet-text">${escapeHtml(tweet.text)}</div>
                
                <div class="tweet-stats">
                    <span class="stat">❤️ ${formatNumber(tweet.stats.likes)}</span>
                    <span class="stat">🔄 ${formatNumber(tweet.stats.retweets)}</span>
                    <span class="stat">💬 ${formatNumber(tweet.stats.replies)}</span>
                    <span class="stat">👁️ ${formatNumber(tweet.stats.views)}</span>
                </div>
                
                <a href="${tweet.url}" target="_blank" class="tweet-link">View on Twitter →</a>
            </div>
        `;
    }).join('');

    resultsDiv.innerHTML = tweetsHTML;
    resultsDiv.classList.remove('hidden');
}

// Helper functions
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showLoading() {
    loadingDiv.classList.remove('hidden');
}

function hideLoading() {
    loadingDiv.classList.add('hidden');
}

function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
}

function hideError() {
    errorDiv.classList.add('hidden');
}

function hideResults() {
    resultsDiv.classList.add('hidden');
    statsDiv.classList.add('hidden');
}

function showStats(count) {
    tweetCountSpan.textContent = count;
    statsDiv.classList.remove('hidden');
}

// Event listeners
searchBtn.addEventListener('click', searchTweets);

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchTweets();
    }
});

// Auto-search on page load if there's a query in URL
window.addEventListener('load', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');
    if (query) {
        searchInput.value = query;
        searchTweets();
    }
});

// Display initial message
resultsDiv.innerHTML = `
    <div style="text-align: center; padding: 40px; color: #536471;">
        <h3>Ready to search Twitter!</h3>
        <p>Enter a search term above to find tweets.</p>
        <p style="margin-top: 10px; font-size: 14px;">
            Try searching for: <strong>Buttcoin</strong>, <strong>SpaceX</strong>, or <strong>Bitcoin</strong>
        </p>
    </div>
`;