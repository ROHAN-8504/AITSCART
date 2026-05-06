import { useState, useEffect } from 'react';

function About() {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3000/about')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setAbout(data.aboutUs);
        setLoading(false);
      })
      .catch(error => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center h-screen">Error: {error.message}</div>;
  }

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen">
<div className="container mx-auto p-8">
  <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-lg overflow-hidden">
    <div className="p-8">
      <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white mb-6">{about.title}</h1>
      <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">{about.description}</p>
    </div>
  </div>
</div>
</div>
  );
}

export default About;