import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Emagrecimento com equilíbrio", detail: "Acompanhamento para emagrecer sem punição e sem restrição severa: equilíbrio e leveza, na linha da regra dos 80/20 que a Bruna defende.", Icon: LeafIcon },
  { title: "Esporte e performance", detail: "Nutrição esportiva para quem treina: hipertrofia, performance e constância, alinhando alimentação, treino, hidratação e descanso.", Icon: MotionIcon },
  { title: "Plano alimentar personalizado", detail: "Um plano pensado para a sua rotina e o seu objetivo, com o básico bem feito — e suplementação apenas como complemento, quando fizer sentido.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Simples, eficaz,<br /><em>sem severidade.</em></h2>
          <p className={styles.note} data-reveal>Transformar o estilo de vida não pede perfeição. Pede constância: escolhas conscientes na maior parte do tempo e liberdade para viver — sem culpa e sem depender de uma semana perfeita.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como agendar <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
