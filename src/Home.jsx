import {Link} from "react-router-dom";
import {ProductList} from "./productlist.jsx"

export default function Home() {
  return (
    <div className="main">
        <h2>Welcome to GreenHouse Co.</h2>
        <h3>
          Your cozy plant boutique where nature meets home. We offer a curated
          selection of indoor plants designed to bring freshness, calm, and
          beauty into your space. Whether you're a seasoned plant lover or just
          starting your green journey, we're here to help you grow a healthier,
          happier home.
        </h3>

        <Link to="/products">
          <button>Get Stared</button>
        </Link>

        <footer>
          <p>© 2024 GreenHouse Co. All rights reserved.</p>
        </footer>
    </div>
  )}
