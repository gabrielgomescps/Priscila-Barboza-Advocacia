import { useParams, Navigate } from 'react-router-dom';
import Hero from '../components/Hero';
import Accordion from '../components/Accordion';
import SafeAccent from '../components/SafeAccent';
import { config } from '../config';
import { getArea } from '../data/areas';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import './AreaPage.css';

export default function AreaPage() {
  const { area: slug } = useParams();
  const area = getArea(slug);

  if (!area) return <Navigate to="/" replace />;

  const waUrl = buildWhatsAppUrl(config.whatsapp, `Olá, ${config.nome}! Vim pelo site e preciso de ajuda com uma questão de ${area.nome}.`);

  return (
    <>
      <Hero variant="area" eyebrow={area.tag}>
        <h1 className="h1 serif" style={{ maxWidth: 900 }}><SafeAccent text={area.hero} /></h1>
        <p className="lead" style={{ marginTop: 18 }}>{area.lead}</p>
        <div className="fx wrap gap12" style={{ marginTop: 28 }}>
          <a className="btn btn-d" href={waUrl} target="_blank" rel="noopener noreferrer">Fale comigo no WhatsApp</a>
        </div>
      </Hero>

      <section className="sec bg-photo bg-tribunal">
        <div className="ct">
          <p className="eyebrow">Direitos mais comuns</p>
          <h2 className="h2 serif">O que a lei garante — em <SafeAccent text="português" /> claro.</h2>
          <div className="dlist">
            {area.direitos.map((d) => (
              <div className="drow" key={d.n}>
                <span className="drow-n serif">{d.n}</span>
                <b className="drow-t">{d.t}</b>
                <p className="drow-d">{d.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-paper bg-photo bg-mesa">
        <div className="ct">
          <p className="eyebrow">Casos atendidos</p>
          <h2 className="h2 serif">Situações que chegam até mim com <SafeAccent text="frequência" />.</h2>
          <div className="chips">
            {area.casos.map((c) => <span className="chip" key={c}>{c}</span>)}
          </div>
        </div>
      </section>

      <section className="sec bg-photo bg-tribunal">
        <div className="ct">
          <p className="eyebrow">Dúvidas desta área</p>
          <h2 className="h2 serif">O que costumam me perguntar.</h2>
          <Accordion items={area.faq} />
        </div>
      </section>

      <section className="ctaband">
        <div className="ct fx ac jb wrap gap24">
          <div>
            <h2 className="cta-t serif">{area.cta}</h2>
            <p className="dim cta-s">Primeira conversa sem compromisso. Resposta em até 1 dia útil.</p>
          </div>
          <a className="btn btn-p" href={waUrl} target="_blank" rel="noopener noreferrer" style={{ flexShrink: 0 }}>Fale comigo no WhatsApp</a>
        </div>
      </section>
    </>
  );
}
