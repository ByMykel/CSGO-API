export const getJson = async url => {
    const token = process.env.GITHUB_TOKEN;
    const useToken = token && url.startsWith("https://api.github.com/");
    const res = await fetch(url, { headers: useToken ? { Authorization: `Bearer ${token}` } : {} });
    if (!res.ok) throw new Error(`Request failed with status ${res.status}: ${url}`);
    return res.json();
};
