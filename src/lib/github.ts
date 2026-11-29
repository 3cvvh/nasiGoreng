export type GitHubRepository = {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  topics: string[];
  archived: boolean;
  fork: boolean;
};

export type GitHubPortfolioData = {
  profile: {
    username: string;
    htmlUrl: string;
    publicRepos: number;
    followers: number;
    following: number;
  };
  repositories: GitHubRepository[];
  stats: {
    stars: number;
    forks: number;
  };
};

export type GitHubPortfolioState =
  | { status: "loading" }
  | { status: "ready"; data: GitHubPortfolioData }
  | { status: "error"; message: string };
