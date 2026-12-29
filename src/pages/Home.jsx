import { Link, useNavigate } from "react-router-dom";
import { useMeditation } from "../context/MeditationContext";


const HERO_IMAGE = null; // in caso inserire un immagine *//
const QUICK_START = [5, 10, 15];

const STEPS = [
  { title: "Scegli la durata", text: "Da 5 a 180 minuti, come preferisci." },
  { title: "Scegli un suono", text: "Pioggia, foresta, onde o silenzio." },
  { title: "Respira", text: "Premi Avvia e lascia che il timer faccia il resto." },
];

export default function Home() {
  const { timer } = useMeditation();
  const navigate = useNavigate();

  function handleQuickStart(minutes) {
    timer.changeDuration(minutes * 60);
    navigate("/meditate");
  }

  return (
    <main className="page home">
      <section className="hero">
        <div className="hero__text">
          <h1 className="home-hero__title">
            Fermati un momento. <em>Respira.</em>
          </h1>
          <p className="home-hero__lead">
            Scegli quanto tempo hai, un suono che ti piace, e lascia che il
            timer faccia il resto.
          </p>
          <Link to="/meditate" className="btn btn--primary btn--link">
            Inizia a meditare
          </Link>
        </div>

        <div className="hero__media">
          {HERO_IMAGE ? (
            <img src={`${import.meta.env.BASE_URL}${HERO_IMAGE}`} alt="" />
          ) : (
            <div className="hero__art" aria-hidden="true" />
          )}
        </div>
      </section>

      <section className="quick" aria-labelledby="quick-title">
        <h2 id="quick-title">Avvio rapido</h2>
        <div className="chips">
          {QUICK_START.map((minutes) => (
            <button
              key={minutes}
              type="button"
              className="chip"
              onClick={() => handleQuickStart(minutes)}
            >
              {minutes} min
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="steps-title">
        <h2 id="steps-title">Come funziona</h2>
        <ol className="steps">
          {STEPS.map((step, index) => (
            <li key={step.title} className="step">
              <span className="step__number" aria-hidden="true">
                {index + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}