import "./support.css";

export default function Support() {
  return (
    <div className="support-container">
      <h2>Customer Support</h2>

      <div className="support-grid">
        <div className="support-card">
          <h3>24/7 Support</h3>
          <p>Our AI & human agents are available anytime.</p>
        </div>

        <div className="support-card">
          <h3>Account Issues</h3>
          <p>Locked account, suspicious activity, recovery.</p>
        </div>

        <div className="support-card">
          <h3>Transaction Help</h3>
          <p>Failed transfer, pending transactions.</p>
        </div>
      </div>
    </div>
  );
}
