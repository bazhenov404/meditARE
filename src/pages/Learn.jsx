import { useEffect, useState } from "react";
import axios from "axios";
import TechniqueCard from "../components/TechniqueCard";

export default function Learn() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    axios
      .get(`${import.meta.env.BASE_URL}data/techniques.json`, {
        signal: controller.signal,
      })
      .then((response) => {
        const content = response.data;

        const isValid =
          content &&
          typeof content === "object" &&
          content.intro &&
          Array.isArray(content.benefits) &&
          Array.isArray(content.techniques);

        if (!isValid) {
          setStatus("error");
          return;
        }

        setData(content);
        setStatus("success");
      })
      .catch((error) => {
        if (axios.isCancel(error)) return;
        setStatus("error");
      });

    return () => controller.abort();
  }, [attempt]);

  function handleRetry() {
    setStatus("loading");
    setAttempt((n) => n + 1);
  }

  if (status === "loading") {
    return (
      <main className="page">
        <h1>Impara</h1>
        <p role="status">Caricamento in corso…</p>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className="page">
        <h1>Impara</h1>
        <p role="alert">
          Non riesco a caricare i contenuti. Controlla la connessione e riprova.
        </p>
        <button type="button" className="btn btn--primary" onClick={handleRetry}>
          Riprova
        </button>
      </main>
    );
  }

  return (
    <main className="page learn">
      <header className="learn__header">
        <p className="eyebrow">Impara</p>
        <h1 className="learn__title">{data.intro.title}</h1>
        <p className="learn__lead">{data.intro.text}</p>
      </header>

      <section className="learn__section" aria-labelledby="benefits-title">
        <h2 id="benefits-title" className="eyebrow">
          Perché meditare
        </h2>
        <ol className="benefits">
          {data.benefits.map((benefit, index) => (
            <li key={benefit.id} className="benefit">
              <span className="benefit__n" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="learn__section" aria-labelledby="techniques-title">
        <h2 id="techniques-title" className="eyebrow">
          Tecniche da provare
        </h2>
        <div className="techniques">
          {data.techniques.map((technique) => (
            <TechniqueCard key={technique.id} technique={technique} />
          ))}
        </div>
      </section>

      <p className="learn__note">{data.note}</p>
    </main>
  );
}