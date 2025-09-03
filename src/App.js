import React, { useEffect, useState } from "react";
import ListComponent from "./ListComponent";

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from JSONPlaceholder API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const result = await response.json();
        setData(result.slice(0, 10)); // get first 10 items
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading data...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Fetched Data List</h1>
      <ListComponent
        items={data}
        renderItem={(item) => (
          <div>
            <strong>{item.title}</strong>
            <p>{item.body}</p>
          </div>
        )}
      />
    </div>
  );
};

export default App;
