import type { GitHubProfile, GitHubRepo } from './types';
import fallbackProfile from '../data/profile.json';

const CACHE_DURATION = 60 * 60 * 1000; // 1 hour

async function fetchWithCache<T>(cacheKey: string, url: string, fallback: T): Promise<T> {
  if (typeof window !== 'undefined') {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      try {
        const { data, timestamp } = JSON.parse(cached);
        if (Date.now() - timestamp < CACHE_DURATION) return data;
      } catch {
        localStorage.removeItem(cacheKey);
      }
    }
  }

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: T = await res.json();
    if (typeof window !== 'undefined') {
      localStorage.setItem(cacheKey, JSON.stringify({ data, timestamp: Date.now() }));
    }
    return data;
  } catch (err) {
    console.warn(`GitHub fetch failed for ${cacheKey}, using fallback:`, err);
    return fallback;
  }
}

export function getProfile(username: string): Promise<GitHubProfile> {
  return fetchWithCache<GitHubProfile>(
    `gh_profile_${username}`,
    `https://api.github.com/users/${username}`,
    {
      name: fallbackProfile.fullName,
      login: username,
      avatar_url: fallbackProfile.avatarUrl,
      bio: fallbackProfile.bio,
      location: fallbackProfile.address,
      html_url: `https://github.com/${username}`
    }
  );
}

export function getRepos(username: string): Promise<GitHubRepo[]> {
  return fetchWithCache<GitHubRepo[]>(
    `gh_repos_${username}`,
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
    []
  );
}
