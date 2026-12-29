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
    <article className="technique">
      <div className="technique__meta">
        <span className="technique__time">
          {technique.duration}
          <small>min</small>
        </span>
        <span className="eyebrow">{technique.level}</span>
      </div>

      <div className="technique__body">
        <h3 className="technique__title">{technique.title}</h3>
        <p>{technique.description}</p>

        <details className="technique__steps">
          <summary>Come si fa</summary>
          <ol>
            {technique.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </details>

        <button type="button" className="btn btn--outline" onClick={handleTry}>
          Prova per {technique.duration} min
        </button>
      </div>
    </article>
  );
}