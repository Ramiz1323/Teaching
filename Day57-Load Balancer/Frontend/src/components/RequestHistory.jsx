import React from "react";

const RequestHistory = ({ history, onClear }) => {
  return (
    <section>
        <h2>Request History</h2>
        <hr />

        <button onClick={onClear}>Clear History</button>
        <p>Total Requests: {history.length}</p>

        {history.length === 0 && (
            <p>No requests in history.</p>
        )}

        {history.map((item) => (
            <div key={item.id}>
                <p>Request ID: {item.id}</p>
                <p>Backend: {item.instance}</p>
                <p>Port: {item.port}</p>
                <p>Status: {item.success ? "Success" : "Failed"}</p>
                <p>Timestamp: {new Date(item.timestamp).toLocaleString()}</p>
            </div>
        ))}
    </section>
  );
};

export default RequestHistory;
