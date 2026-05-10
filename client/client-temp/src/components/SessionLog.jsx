import React, { useContext } from "react";
import { TrustContext } from "../context/TrustContext";
import "./sessionlog.css";

const SessionLog = () => {
  const { logs } = useContext(TrustContext);

  return (
    <div className="logs-wrapper">

      <h2 className="logs-title">🔐 Security Activity Logs</h2>

      {!logs || logs.length === 0 ? (
        <div className="no-logs">No activity recorded yet.</div>
      ) : (
        <div className="logs-container">
          {logs.map((log, index) => (
            <div 
  key={index} 
  className={`log-card ${
    log.score < 40 ? "high-risk" : log.score < 70 ? "medium-risk" : "low-risk"
  }`}
><p><strong>Risk:</strong> 
  {log.score < 40 ? "High" : log.score < 70 ? "Medium" : "Low"}
</p>

              <div className="log-header">
                <span className="log-time">{log.time}</span>
                <span className="log-score">Trust: {log.score}</span>
              </div>

              <div className="log-message">
                {log.message}
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default SessionLog;