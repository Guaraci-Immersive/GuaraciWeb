import { Link } from "react-router-dom";
import { brand } from "@/shared/config/brand";
import "./NotFoundPage.css";

/** Fallback (*) para rotas inexistentes. Não depende de sessão. */
export function NotFoundPage() {
  return (
    <main className="not-found">
      <img className="not-found__logo" src={brand.logo} alt={brand.clinicName} />
      <p className="not-found__code">404</p>
      <h1 className="not-found__title">Página não encontrada</h1>
      <p className="not-found__text">O endereço que você tentou abrir não existe ou foi movido.</p>
      <Link to="/" className="not-found__link">
        Voltar ao início
      </Link>
    </main>
  );
}
