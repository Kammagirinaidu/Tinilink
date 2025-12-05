import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import LinkForm from '../components/LinkForm';
import LinkTable from '../components/LinkTable';

export default function Home() {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchLinks() {
    setLoading(true);
    try {
      const res = await fetch('/api/links');
      const data = await res.json();
      setLinks(data);
    } catch (e) {
      setError('Failed to load');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchLinks() }, []);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-4">TinyLink Dashboard</h1>
        <div className="mb-6"><LinkForm onCreate={fetchLinks} /></div>
        <div>
          {loading ? <p>Loading...</p> : error ? <p>{error}</p> : <LinkTable links={links} onDelete={fetchLinks} />}
        </div>
      </div>
    </Layout>
  );
}
