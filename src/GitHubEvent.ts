export interface GitHubEvent{
    type: string;
    repo: { name: string };
    created_at: string;
    payload: {
        action?: string;
        size?: number;
    }
}