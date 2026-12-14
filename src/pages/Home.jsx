import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <h1>meditARE</h1>
      <p>Uno spazio di calma per fermarti, respirare e ricominciare.</p>
      <Link to="/meditate">Inizia a meditare</Link>
    </main>
  );
}