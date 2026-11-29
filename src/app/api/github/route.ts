import type { GitHubRepository } from "@/lib/github";

const username = "3cvvh";
const repositoriesPerPage = 100;

type GitHubUserResponse = {
  login: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
};

type GitHubRepositoryResponse = {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics: string[];
  archived: boolean;
  fork: boolean;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseGitHubUser(value: unknown): GitHubUserResponse {
  if (
    !isRecord(value) ||
    typeof value.login !== "string" ||
    typeof value.html_url !== "string" ||
    typeof value.public_repos !== "number" ||
    typeof value.followers !== "number" ||
    typeof value.following !== "number"
  ) {
    throw new Error("GitHub returned an invalid profile response.");
  }

  return {
    login: value.login,
    html_url: value.html_url,
    public_repos: value.public_repos,
    followers: value.followers,
    following: value.following,
  };
}

function parseGitHubRepositories(value: unknown): GitHubRepositoryResponse[] {
  if (!Array.isArray(value)) {
    throw new Error("GitHub returned an invalid repository response.");
  }

  return value.map((repository): GitHubRepositoryResponse => {
    if (
      !isRecord(repository) ||
      typeof repository.id !== "number" ||
      typeof repository.name !== "string" ||
      typeof repository.full_name !== "string" ||
      !(typeof repository.description === "string" || repository.description === null) ||
      typeof repository.html_url !== "string" ||
      !(typeof repository.homepage === "string" || repository.homepage === null) ||
      !(typeof repository.language === "string" || repository.language === null) ||
      typeof repository.stargazers_count !== "number" ||
      typeof repository.forks_count !== "number" ||
      typeof repository.updated_at !== "string" ||
      !Array.isArray(repository.topics) ||
      !repository.topics.every((topic) => typeof topic === "string") ||
      typeof repository.archived !== "boolean" ||
      typeof repository.fork !== "boolean"
    ) {
      throw new Error("GitHub returned an invalid repository entry.");
    }

    return {
      id: repository.id,
      name: repository.name,
      full_name: repository.full_name,
      description: repository.description,
      html_url: repository.html_url,
      homepage: repository.homepage,
      language: repository.language,
      stargazers_count: repository.stargazers_count,
      forks_count: repository.forks_count,
      updated_at: repository.updated_at,
      topics: repository.topics,
      archived: repository.archived,
      fork: repository.fork,
    };
  });
}

async function fetchGitHubJson(url: string): Promise<unknown> {
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "3cvvh-portfolio",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    cache: "force-cache",
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status}.`);
  }

  return response.json();
}

function toSafeHttpUrl(value: string | null): string | null {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

export async function GET() {
  try {
    const [userData, firstPageData] = await Promise.all([
      fetchGitHubJson(`https://api.github.com/users/${username}`),
      fetchGitHubJson(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=${repositoriesPerPage}&page=1`,
      ),
    ]);

    const user = parseGitHubUser(userData);
    const repositories = parseGitHubRepositories(firstPageData);

    for (let page = 2; repositories.length >= (page - 1) * repositoriesPerPage; page += 1) {
      const pageData = await fetchGitHubJson(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=${repositoriesPerPage}&page=${page}`,
      );
      const nextPage = parseGitHubRepositories(pageData);
      repositories.push(...nextPage);

      if (nextPage.length < repositoriesPerPage) {
        break;
      }
    }

    const normalizedRepositories: GitHubRepository[] = repositories.map(
      (repository) => ({
        id: repository.id,
        name: repository.name,
        fullName: repository.full_name,
        description: repository.description,
        htmlUrl: toSafeHttpUrl(repository.html_url) ?? "",
        homepage: toSafeHttpUrl(repository.homepage),
        language: repository.language,
        stars: repository.stargazers_count,
        forks: repository.forks_count,
        updatedAt: repository.updated_at,
        topics: repository.topics,
        archived: repository.archived,
        fork: repository.fork,
      }),
    );

    if (normalizedRepositories.some((repository) => !repository.htmlUrl)) {
      throw new Error("GitHub returned an invalid repository URL.");
    }

    return Response.json({
      profile: {
        username: user.login,
        htmlUrl: toSafeHttpUrl(user.html_url) ?? "https://github.com/3cvvh",
        publicRepos: user.public_repos,
        followers: user.followers,
        following: user.following,
      },
      repositories: normalizedRepositories,
      stats: {
        stars: normalizedRepositories.reduce(
          (total, repository) => total + repository.stars,
          0,
        ),
        forks: normalizedRepositories.reduce(
          (total, repository) => total + repository.forks,
          0,
        ),
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected GitHub API error.";
    console.error("Failed to fetch GitHub portfolio data:", message);
    return Response.json(
      { error: "GitHub data is temporarily unavailable." },
      { status: 502 },
    );
  }
}
