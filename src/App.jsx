import { useState, useEffect } from "react";
import Foods from "./Foods.jsx";
import "./assets/bootstrap.min.css";
import "./app.css";

const DEFAULT_USER = {
  user_id: 1,
  full_name: "Food Lover",
  role: "customer"
};

// Landing page
function LandingPage({ onEnter }) {
  return (
    <div className="landing-container">
      <h1 className="landing-title">🍔 FoodZone</h1>
      <p className="text-white mb-4">
        Taste the best foods from around the world!
      </p>
      <button className="enter-btn" onClick={onEnter}>
        Enter Food Store
      </button>
    </div>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showLanding, setShowLanding] = useState(true);
  const [user] = useState(DEFAULT_USER);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 200);
  }, []);

  if (isLoading)
    return (
      <div className="loading-screen">
        <h4>Loading...</h4>
      </div>
    );

  if (showLanding)
    return <LandingPage onEnter={() => setShowLanding(false)} />;

  return (
    <div className="phone-store-app">
      <nav className="store-navbar">
        <div className="nav-left">
          <span className="brand-logo">🍕 FoodZone</span>
        </div>

        <div className="nav-right">
          <button
            className="btn btn-sm btn-outline-light"
            onClick={() => setShowLanding(true)}
          >
            ← Back
          </button>
        </div>
      </nav>

      <main className="store-content">
        <Foods user={user} />
      </main>

      <footer className="store-footer">
        © {new Date().getFullYear()} FoodZone — All rights reserved
      </footer>
    </div>
  );
}

export default App;
