import "./profile.css";

export default function Profile() {
  return (
    <div className="page-container">
  <div className="profile-card">
    <h2>User Profile</h2>

    <div className="profile-item">
      <span>Name</span>
      <strong>Shadow User</strong>
    </div>

    <div className="profile-item">
      <span>Email</span>
      <strong>shadow@bank.com</strong>
    </div>

    <div className="profile-item">
      <span>Account Type</span>
      <strong>Premium Savings</strong>
    </div>

    <div className="profile-item">
      <span>KYC Status</span>
      <strong style={{ color: "green" }}>Verified</strong>
    </div>
  </div>
</div>

  );
}
