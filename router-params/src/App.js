import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams
} from "react-router-dom";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <h2>TV APPS</h2>

        <div className="tv-icons">
          <Link to="/Netflix">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/69/Netflix_logo.svg"
              alt="Netflix"
            />
          </Link>

          <Link to="/HBO Max">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/1/17/HBO_Max_Logo.svg"
              alt="HBO Max"
            />
          </Link>

          <Link to="/Hulu">
            <img
              className="hu"
              src="https://assetshuluimcom-a.akamaihd.net/h3o/facebook_share_thumb_default_hulu.jpg"
              alt="Hulu"
            />
          </Link>




          <Link to="/Prime Video">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png"
              alt="Prime Video"
            />
          </Link>
        </div>

        {/* Route with a parameter */}
        <Routes>
          <Route path="/:id" element={<Child />} />
        </Routes>
      </div>
    </Router>
  );
}

function Child() {
  // useParams grabs the dynamic piece of the URL (/:id)
  let { id } = useParams();

  return (
    <div className="selection">
      <h3>
        You Selected: <span>{id}</span>
      </h3>
    </div>
  );
}
