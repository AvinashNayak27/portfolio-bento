import { NextResponse } from 'next/server'
import { getGitHubUser, getGitHubRepos, getGitHubStats } from '@/lib/github'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const username = searchParams.get('username') || 'AvinashNayak27'
  const type = searchParams.get('type') || 'repos'
  
  try {
    let data
    
    switch (type) {
      case 'user':
        data = await getGitHubUser(username)
        break
      case 'repos':
        data = await getGitHubRepos(username)
        break
      case 'stats':
        data = await getGitHubStats(username)
        break
      default:
        data = await getGitHubRepos(username)
    }
    
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch GitHub data' },
      { status: 500 }
    )
  }
}