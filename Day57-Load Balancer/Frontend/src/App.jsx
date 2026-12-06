import React, { useState } from "react";
import BackendCard from "./components/BackendCard";
import RequestHistory from "./components/RequestHistory";

const App = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendRequest = async () => {
    try {
      const response = await fetch("/api/request");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setHistory((previous) => [
        {
          ...data,
          id: crypto.randomUUID(),
          timestamp: new Date().toISOString(),
        },
        ...previous,
      ]);
    } catch (err) {
      setError(err.message);
    }
  };

  const sendMultipleRequests = async () => {
    setLoading(true);
    setError(null);
    try {
      const results = await Promise.all(
        Array.from({ length: 10 }, async () => {
          const response = await fetch("/api/request");
          if (!response.ok) {
            throw new Error(`One or more requests failed`);
          }
          return await response.json();
        }),
      );

      const formattedResults = results.map((data) => ({
        ...data,
        id: crypto.randomUUID(),
        success: true,
      }));

      setHistory((previous) => [...formattedResults, ...previous]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    setError("");
  };

  const backendCounts = history.reduce((counts, item) => {
    counts[item.instance] = (counts[item.instance] || 0) + 1;
    return counts;
  }, {});

  return (
    <div>
      <h1>NGINX Load Balancer</h1>
      <hr />

      <BackendCard />

      <hr />

      <section>
        <h2>Request Testing</h2>
        <button onClick={sendRequest} disabled={loading}>
          Send Single Request
        </button>
        <button onClick={sendMultipleRequests} disabled={loading}>
          {loading ? "Sending..." : "Send 10 Requests"}
        </button>
        {error && <p role="alert">Error: {error}</p>}
      </section>

      <hr />

      <section>
        <h2>Distribution Statistics</h2>
        <p>Total Requests: {history.length}</p>
        {Object.entries(backendCounts).map(([instance, count]) => (
          <p key={instance}>
            {instance}: {count} request{count > 1 ? "s" : ""}
          </p>
        ))}
      </section>

      <hr />

      <RequestHistory history={history} onClear={clearHistory} />
    </div>
  );
};

export default App;
