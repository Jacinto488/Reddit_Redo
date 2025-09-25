const CORS_PROXY = 'https://corsproxy.io/?';
const API_ROOT = 'https://www.reddit.com';

const fetchJson = async (url) => {
  try {
    const response = await fetch(`${CORS_PROXY}${encodeURIComponent(url)}`);
    if (!response.ok) throw new Error('Network response not ok');
    return await response.json();
  } catch (error) {
    console.error('Fetch error:', error);
    return null;
  }
};

export const fetchPosts = async (subreddit = 'popular') => {
  const json = await fetchJson(`${API_ROOT}/r/${subreddit}.json`);
  if (!json || !json.data || !json.data.children) {
    console.error('Invalid data structure returned from Reddit API');
    return [];
  }
  return json.data.children.map(post => post.data);
};

export const fetchComments = async (permalink) => {
  const json = await fetchJson(`${API_ROOT}${permalink}.json`);
  if (!json || !json[1] || !json[1].data || !json[1].data.children) {
    console.error('Invalid data structure returned from Reddit API');
    return [];
  }
  return json[1].data.children.map(child => child.data);
};

export async function searchReddit(query) {
  const json = await fetchJson(`${API_ROOT}/search.json?q=${encodeURIComponent(query)}`);
  if (!json || !json.data || !json.data.children) {
    console.error('Invalid data structure returned from Reddit API');
    return [];
  }
  return json.data.children.map(post => post.data);
}