import { LeafIcon } from "./icons";

function ValuesGroup() {
  return (
    <div className="values-group">
      <span>EMAGRECIMENTO E ESPORTE</span><LeafIcon />
      <span>EQUILÍBRIO E LEVEZA</span><LeafIcon />
      <span>TREINO · ÁGUA · DESCANSO</span><LeafIcon />
    </div>
  );
}

export function ValuesMarquee() {
  return (
    <div className="values-strip" aria-hidden="true" data-motion-zone>
      <div className="values-track" aria-hidden="true">
        <ValuesGroup />
        <ValuesGroup />
      </div>
    </div>
  );
}
