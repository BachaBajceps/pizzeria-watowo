import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Najlepsza pizza w mieście!</h1>
            <p className="hero-subtitle">
              Świeże składniki, tradycyjna receptura i szybka dostawa
            </p>
            <Link to="/menu" className="btn btn-primary btn-large">
              Zobacz menu
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">Dlaczego my?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🍕</div>
              <h3>Świeże składniki</h3>
              <p>Używamy tylko najświeższych, wysokiej jakości składników</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Szybka dostawa</h3>
              <p>Twoja pizza zawsze gorąca i na czas</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h3>Bezpieczne płatności</h3>
              <p>Płatności online przez Stripe</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Wysoka jakość</h3>
              <p>Tradycyjna receptura i nowoczesne podejście</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Głodny? Zamów już teraz!</h2>
          <p>Szybka dostawa lub odbiór osobisty</p>
          <Link to="/menu" className="btn btn-secondary btn-large">
            Zamów online
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
