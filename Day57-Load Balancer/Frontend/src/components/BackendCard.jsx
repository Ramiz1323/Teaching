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
        } catch {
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
    const initialCheck = setTimeout(checkHealth, 0);
    const interval = setInterval(checkHealth, 5000);
    return () => {
      clearTimeout(initialCheck);
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="glass-panel mb-6 p-5 sm:p-6" aria-labelledby="backend-title">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow mb-2">INFRASTRUCTURE</p>
          <h2 className="section-title" id="backend-title">
            Backend servers
          </h2>
        </div>
        <span className="flex items-center gap-2 text-xs text-slate-500">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
          Health checks every 5 seconds
        </span>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {servers.map((server) => {
          const isDown = server.status === "down";
          const isChecking = server.status === "checking...";
          return (
            <article
              className="backend-card"
              key={server.name}
              aria-label={`${server.name} status: ${server.status}`}
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="server-icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="4" y="4" width="16" height="6" rx="2" />
                    <rect x="4" y="14" width="16" height="6" rx="2" />
                    <path d="M8 7h.01M8 17h.01" />
                  </svg>
                </span>
                <span
                  className={`status-pill ${
                    isDown ? "status-down" : isChecking ? "status-checking" : "status-up"
                  }`}
                >
                  <span className="status-dot" />
                  {server.status}
                </span>
              </div>
              <h3 className="text-sm font-medium text-slate-100">{server.name}</h3>
              <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs">
                <span className="text-slate-500">Port</span>
                <span className="font-mono text-slate-300">{server.port}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-slate-500">Last response</span>
                <span className="max-w-[55%] truncate font-mono text-slate-400">
                  {server.lastResponse || "—"}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default BackendCard;
