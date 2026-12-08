export type Post = {
    userId: number
    id: number
    title: string
    body: string
}

export async function getPosts(page: number, signal: AbortSignal): Promise<Post[]> {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=10`, { signal })

    if(!response.ok) {
         throw new Error(`HTTP error: ${response.status}`);
    }

     const data: Post[] = await response.json();

  return data;
}

export async function getPost(id: number, signal: AbortSignal): Promise<Post> {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, { signal })

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`)
    }

    const data: Post = await response.json()
    return data
}