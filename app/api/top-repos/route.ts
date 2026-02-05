export const dynamic = 'force-dynamic';

export async function GET() {
    const username = "SwatiMalik25";
    const token = process.env.GITHUB_TOKEN;
    const url = `https://api.github.com/users/${username}/repos?sort=updated&per_page=10`;

    try {
        const response = await fetch(url, {
            headers: {
                Authorization: `token ${token}`,
                Accept: 'application/vnd.github.v3+json',
            },
        });

        if (!response.ok) {
            return new Response(JSON.stringify({ error: 'Failed to fetch' }), { status: response.status });
        }

        const repos = await response.json();
        const mappedRepos = repos.map((repo: any) => ({
            name: repo.name,
            body: repo.description || 'No description provided.',
            slug: repo.name,
            image: '/images/githubstar.webp', // Using actual repo image if available or placeholder
        }));

        return new Response(JSON.stringify(mappedRepos), { status: 200 });
    } catch (error) {
        return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
    }
}
