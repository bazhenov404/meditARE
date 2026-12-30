import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="page not-found">
      <p className="eyebrow">Errore 404</p>
      <h1>Questa pagina si è persa</h1>
      <p>L'indirizzo che hai aperto non esiste. Torna alla Home e ricomincia da lì.</p>
      <Link to="/" className="btn btn--outline btn--link">
        Torna alla Home
      </Link>
    </main>
  );
}