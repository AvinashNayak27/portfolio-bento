export interface GitHubUser {
  login: string
  name: string
  bio: string
  avatar_url: string
  html_url: string
  blog: string
  twitter_username: string
  public_repos: number
  followers: number
  following: number
}

export interface GitHubRepo {
  id: number
  name: string
  description: string
  html_url: string
  stargazers_count: number
  forks_count: number
  language: string
  topics: string[]
  created_at: string
  updated_at: string
}

const GITHUB_API = 'https://api.github.com'

export async function getGitHubUser(username: string): Promise<GitHubUser> {
  const response = await fetch(`${GITHUB_API}/users/${username}`, {
    next: { revalidate: 3600 }, // Cache for 1 hour
  })
  
  if (!response.ok) {
    throw new Error('Failed to fetch GitHub user')
  }
  
  return response.json()
}

export async function getGitHubRepos(username: string, limit = 6): Promise<GitHubRepo[]> {
  const response = await fetch(
    `${GITHUB_API}/users/${username}/repos?sort=updated&per_page=${limit}`,
    {
      next: { revalidate: 3600 }, // Cache for 1 hour
    }
  )
  
  if (!response.ok) {
    throw new Error('Failed to fetch GitHub repos')
  }
  
  return response.json()
}

export async function getGitHubStats(username: string) {
  const user = await getGitHubUser(username)
  const repos = await getGitHubRepos(username, 100)
  
  const totalStars = repos.reduce((acc, repo) => acc + repo.stargazers_count, 0)
  const totalForks = repos.reduce((acc, repo) => acc + repo.forks_count, 0)
  const languages = Array.from(new Set(repos.map(repo => repo.language).filter(Boolean)))
  
  return {
    user,
    totalRepos: user.public_repos,
    totalStars,
    totalForks,
    languages,
  }
}