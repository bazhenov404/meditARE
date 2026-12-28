import { useEffect, useState } from "react";
import axios from "axios";
import TechniqueCard from "../components/TechniqueCard";

export default function Learn() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const url = `${import.meta.env.BASE_URL}data/techniques.json`;

    axios
      .get(url, { signal: controller.signal })
      .then((response) => {
        const content = response.data;

        const isValid =
          content &&
          typeof content === "object" &&
          content.intro &&
          Array.isArray(content.benefits) &&
          Array.isArray(content.techniques);

        if (!isValid) {
          console.warn("DIAGNOSI: contenuto non valido da", url, "→", typeof content, content);
          setStatus("error");
          return;
        }

        setData(content);
        setStatus("success");
      })
      .catch((error) => {
        if (axios.isCancel(error)) return;
        console.error("DIAGNOSI: richiesta fallita per", url, "→", error);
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
        <p role="alert">Non riesco a caricare i contenuti. Controlla la connessione e riprova.</p>
        <button type="button" className="btn btn--primary" onClick={handleRetry}>
          Riprova
        </button>
      </main>
    );
  }

  return (
    <main className="page learn">
      <h1>Impara</h1>

      <section className="learn__intro">
        <h2>{data.intro.title}</h2>
        <p>{data.intro.text}</p>
      </section>

      <section aria-labelledby="benefits-title">
        <h2 id="benefits-title">Perché meditare</h2>
        <div className="learn__grid learn__grid--benefits">
          {data.benefits.map((benefit) => (
            <article key={benefit.id} className="benefit">
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="techniques-title">
        <h2 id="techniques-title">Tecniche da provare</h2>
        <div className="learn__grid">
          {data.techniques.map((technique) => (
            <TechniqueCard key={technique.id} technique={technique} />
          ))}
        </div>
      </section>

      <p className="learn__note">{data.note}</p>
    </main>
  );
}