import { FormEvent } from "react";
import { useNavigate } from "../lib/router";

/** Home-page newsletter block. Submitting continues the double opt-in flow on /bulten/onay. */
export function Newsletter() {
  const navigate = useNavigate();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate("/bulten/onay");
  };
  return (
    <section className="newsletter" id="newsletter">
      <div className="newsletter-copy">
        <h2>Oyun gündemini kaçırma</h2>
        <p>
          En yeni oyun haberleri, incelemeler, e-spor gelişmeleri ve Monster fırsatları her hafta
          e-posta kutunda.
        </p>
      </div>
      <form onSubmit={submit}>
        <label>
          <span className="sr-only">E-posta adresi</span>
          <input type="email" required placeholder="E-POSTA ADRESİNİZ" />
        </label>
        <button>ABONE OL</button>
      </form>
    </section>
  );
}
