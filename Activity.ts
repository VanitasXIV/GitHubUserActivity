import type { GitHubEvent } from "./GitHubEvent.js";

/* 
    1. Accept Gh username as an argument
    2. fetch user's activity
    3. display activity in the terminal

    command: github-activity <username>

*/

async function fetchUserActivity(username: string): Promise<GitHubEvent[]>{
    const response = await fetch(`https://api.github.com/users/${username}/events`);

    if(!response.ok){
        if (response.status === 404){
            throw new Error(`User "${username}" not found`);
        }
        throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }

    return (await response.json()) as GitHubEvent[];
}

async function displayActivity(username: string): Promise<void>{
    try{
        const events = await fetchUserActivity(username);
        for (const event of events){
            console.log(`- ${event.type} in ${event.repo.name}`)
        }
    }catch(error){
        console.error(error instanceof Error ? error.message :error);
    }
}