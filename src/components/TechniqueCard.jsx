import { useNavigate } from "react-router-dom";
import { useMeditation } from "../context/MeditationContext";

export default function TechniqueCard({ technique }) {
  const { timer } = useMeditation();
  const navigate = useNavigate();

  function handleTry() {
    timer.changeDuration(technique.duration * 60);
    navigate("/meditate");
  }

  return (
    <article className="card">
      <div className="card__media">
        {technique.image && (
          <img
            src={`${import.meta.env.BASE_URL}${technique.image}`}
            alt=""
            loading="lazy"
          />
        )}
      </div>

      <div className="card__body">
        <h3 className="card__title">{technique.title}</h3>
        <p className="card__meta">
          {technique.level} · {technique.duration} min
        </p>
        <p>{technique.description}</p>

        <details className="card__steps">
          <summary>Come si fa</summary>
          <ol>
            {technique.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </details>

        <button type="button" className="btn btn--primary" onClick={handleTry}>
          Prova per {technique.duration} min
        </button>
      </div>
    </article>
  );
}