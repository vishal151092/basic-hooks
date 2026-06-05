import { useState } from 'react';
import axios from 'axios';

interface Post {
  id: number;
  title: string;
  body: string;
  userId?: number;
}

function pause(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

const API_URL = 'https://jsonplaceholder.typicode.com/posts/1';

export default function FetchAxiosExample() {
  const [fetchPost, setFetchPost] = useState<Post | null>(null);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [axiosPost, setAxiosPost] = useState<Post | null>(null);
  const [axiosLoading, setAxiosLoading] = useState(false);
  const [axiosError, setAxiosError] = useState<string | null>(null);

  const loadPostWithFetch = async () => {
    setFetchLoading(true);
    setFetchError(null);
    setFetchPost(null);

    try {
      await pause(500);
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Fetch failed with status ${response.status}`);
      }

      const data: Post = await response.json();
      setFetchPost(data);
    } catch (error) {
      setFetchError(error instanceof Error ? error.message : String(error));
    } finally {
      setFetchLoading(false);
    }
  };

  const loadPostWithAxios = async () => {
    setAxiosLoading(true);
    setAxiosError(null);
    setAxiosPost(null);

    try {
      await pause(500);
      const response = await axios.get<Post>(API_URL);
      setAxiosPost(response.data);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setAxiosError(error.message || 'Axios request failed');
      } else {
        setAxiosError(String(error));
      }
    } finally {
      setAxiosLoading(false);
    }
  };

  return (
    <div className="example-card">
      <h2>Fetch and Axios Examples</h2>
      <p>These examples use the same API endpoint and demonstrate button-driven requests with fetch and axios.</p>
      <div className="request-row">
        <div className="request-card">
          <h3>Fetch API</h3>
          <p>fetch is built into the browser and returns a Response object. You normally call <code>response.json()</code> to parse JSON.</p>
          <button type="button" onClick={loadPostWithFetch} disabled={fetchLoading}>
            {fetchLoading ? 'Loading...' : 'Fetch post'}
          </button>

          {fetchError && <p className="error-text">Error: {fetchError}</p>}
          {fetchPost ? (
            <div>
              <h4>{fetchPost.title}</h4>
              <p>{fetchPost.body}</p>
            </div>
          ) : (
            !fetchLoading && <p>Click the button to fetch the same sample post with fetch.</p>
          )}
        </div>

        <div className="request-card">
          <h3>Axios</h3>
          <p>Axios is a popular library that returns parsed JSON in <code>response.data</code> and works well with TypeScript.</p>
          <button type="button" onClick={loadPostWithAxios} disabled={axiosLoading}>
            {axiosLoading ? 'Loading...' : 'Axios post'}
          </button>

          {axiosError && <p className="error-text">Error: {axiosError}</p>}
          {axiosPost ? (
            <div>
              <h4>{axiosPost.title}</h4>
              <p>{axiosPost.body}</p>
            </div>
          ) : (
            !axiosLoading && <p>Click the button to fetch the same sample post with Axios.</p>
          )}
        </div>
      </div>
    </div>
  );
}
