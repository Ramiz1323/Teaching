import { useEffect, useState } from "react";

const BACKENDS = [
  { name: "Backend-1", port: 8081 },
  { name: "Backend-2", port: 8082 },
  { name: "Backend-3", port: 8083 },
];

const BackendCard = () => {
  const [servers, setServers] = useState(
    BACKENDS.map((server) => ({
      ...server,
      status: "checking...",
    })),
  );

  const checkHealth = async () => {
    const updatedServers = await Promise.all(
      BACKENDS.map(async (server) => {
        try {
          const response = await fetch("/api/health");

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }

          const data = await response.json();

          return {
            ...server,
            status: data.status,
            lastResponse: data.instance,
          };
        } catch (error) {
          return {
            ...server,
            status: "down",
            lastResponse: null,
          };
        }
      }),
    );
    setServers(updatedServers);
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section>
      <h2>Backend Servers</h2>
      {servers.map((server) => (
        <div key={server.name}>
          <h3>{server.name}</h3>
          <p>Port: {server.port}</p>
          <p>Status: {server.status}</p>
          {server.lastResponse && <p>Responded as: {server.lastResponse}</p>}
        </div>
      ))}
    </section>
  );
};

export default BackendCard;
