import React, { useContext, useEffect, useState } from "react";
import { TrustContext } from "../context/TrustContext";
import "./securitylogs.css";

export default function SecurityLogs() {
  const { logs } = useContext(TrustContext); // ✅ must get logs from context

  const [displayLogs, setDisplayLogs] = useState([]);

  useEffect(() => {
    setDisplayLogs([...logs]); // update local state whenever logs change
  }, [logs]);

  return (
    <div className="securitylogs-container">
      <h2>Security Logs</h2>
      {displayLogs.length === 0 ? (
        <p>No security logs yet.</p>
      ) : (
        <table className="logs-table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Message</th>
              <th>Trust Score</th>
            </tr>
          </thead>
          <tbody>
            {displayLogs.map((log, index) => (
              <tr key={index}>
                <td>{log.time}</td>
                <td>{log.message}</td>
                <td>{log.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}