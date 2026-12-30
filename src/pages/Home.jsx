import { Link, useNavigate } from "react-router-dom";
import { useMeditation } from "../context/MeditationContext";

const QUICK_START = [5, 10, 15];

export default function Home() {
  const { timer } = useMeditation();
  const navigate = useNavigate();

  function handleQuickStart(minutes) {
    timer.changeDuration(minutes * 60);
    navigate("/meditare");
  }

  return (
    <main className="page home">
      <section className="home-hero">
        <div className="orb" aria-hidden="true">
          <div className="orb__halo" />
          <div className="orb__core" />
          <span className="orb__word orb__word--in">Inspira</span>
          <span className="orb__word orb__word--out">Espira</span>
        </div>

        <div className="home-hero__text">
          <h1 className="home-hero__title">
            Fermati un momento. <em>Respira.</em>
          </h1>
          <p className="home-hero__lead">
            Scegli quanto tempo hai e un suono che ti piace.
            Al resto pensa il timer.
          </p>
        </div>

        <Link to="/meditare" className="btn btn--primary btn--large btn--link">
          Inizia a meditare
        </Link>

        <div className="quiet-start">
          <p>oppure parti subito con</p>
          <div className="quiet-start__list">
            {QUICK_START.map((minutes) => (
              <button
                key={minutes}
                type="button"
                className="quiet"
                onClick={() => handleQuickStart(minutes)}
              >
                {minutes} min
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}