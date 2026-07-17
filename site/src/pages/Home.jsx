import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Card from '../components/Card';
import Accordion from '../components/Accordion';
import ContactForm from '../components/ContactForm';
import SafeAccent from '../components/SafeAccent';
import { config } from '../config';
import { areas, areaOrder } from '../data/areas';
import { passos, depoimentos, homeFaq } from '../data/home';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import heroImage from '../assets/priscila.jpg';
import profImage from '../assets/priscila-prof.jpg';
import './Home.css';

export default function Home() {
  const waHero = buildWhatsAppUrl(config.whatsapp, `Olá, ${config.nome}! Vim pelo site e gostaria de conversar sobre o meu caso.`);
  const primeiroNome = config.nome.replace(/^dra?\.?\s*/i, '').split(/\s+/)[0];

  return (
    <>
      <Hero variant="home" eyebrow={`Advocacia Trabalhista · Cível · Previdenciária — ${config.cidade}`} image={heroImage} imageAlt={config.nome}>
        <h1 className="h1 serif hero-t">
          <SafeAccent text="Você" /> cumpriu a sua parte. <em className="hero-em">Agora é a lei que cumpre a dela.</em>
        </h1>
        <p className="lead dim" style={{ marginTop: 20 }}>
          Advocacia para gente de verdade — trabalhadores, aposentados, segurados do INSS e consumidores. Com escuta, estratégia e zero juridiquês: você entende cada passo do seu caso, do início ao fim.
        </p>
        <div className="fx wrap gap12" style={{ marginTop: 30 }}>
          <a className="btn btn-p" href={waHero} target="_blank" rel="noopener noreferrer">Fale comigo no WhatsApp</a>
          <Link className="btn btn-ol" to="/#areas">Conheça as áreas de atuação</Link>
        </div>
        <p className="hero-note">{config.oab} · Atendimento presencial em {config.cidade} e online para todo o Brasil</p>
      </Hero>

      <section className="sec bg-photo bg-tribunal">
        <div className="ct sobre-grid">
          <div className="foto-frame">
            <div className="foto-in">
              <img src={profImage} alt={config.nome} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
          <div>
            <p className="eyebrow">Quem vai cuidar do seu caso</p>
            <h2 className="h2 serif">Prazer, sou a {primeiroNome}.</h2>
            <p style={{ margin: '8px 0 0', fontSize: 13, letterSpacing: '.04em', color: '#8F8052', fontWeight: 600 }}>
              Sócia · @pbarbozaadvocacia · Campinas e região
            </p>
            <p className="lead" style={{ marginTop: 18 }}>
              {config.nome} — {config.oab}. Sócia do P Barboza Advocacia, dedica-se à defesa de trabalhadores, segurados do INSS e consumidores em {config.cidade} e em todo o Brasil. Aqui, cada pessoa é ouvida antes de virar processo.
            </p>
            <div className="difs">
              <div className="dif">
                <span className="dif-b" />
                <div>
                  <b className="dif-t">Atendimento humanizado</b>
                  <p className="dif-d">Quem chega até aqui geralmente está em um momento difícil. Você fala com a advogada — não com um protocolo.</p>
                </div>
              </div>
              <div className="dif">
                <span className="dif-b" />
                <div>
                  <b className="dif-t">Comunicação clara</b>
                  <p className="dif-d">Cada etapa do processo explicada em português simples. Se tem uma palavra que você não entendeu, a culpa é minha — pergunte.</p>
                </div>
              </div>
              <div className="dif">
                <span className="dif-b" />
                <div>
                  <b className="dif-t">Acompanhamento próximo</b>
                  <p className="dif-d">Você recebe atualizações do seu caso sem precisar ficar cobrando. Processo parado no escuro, aqui, não existe.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-paper bg-photo bg-mesa" id="areas">
        <div className="ct">
          <p className="eyebrow">Áreas de atuação</p>
          <h2 className="h2 serif">Onde posso te ajudar.</h2>
          <div className="agrid">
            {areaOrder.map((slug) => (
              <Card as={Link} to={`/area/${slug}`} key={slug} className="card--area">
                <p className="eyebrow">{areas[slug].tag}</p>
                <h3 className="acard-t serif">{areas[slug].nome}</h3>
                <p className="acard-d">{areas[slug].card}</p>
                <span className="alink">Entenda seus direitos <span className="arr">→</span></span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-photo bg-tribunal">
        <div className="ct">
          <p className="eyebrow">Como funciona o atendimento</p>
          <h2 className="h2 serif">Um caminho claro, do primeiro contato à decisão.</h2>
          <div className="steps">
            {passos.map((p) => (
              <div className="step" key={p.n}>
                <div className="step-n serif">{p.n}</div>
                <b className="step-t">{p.t}</b>
                <p className="step-d">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec depo-band">
        <div className="ct">
          <p className="eyebrow">Quem já foi defendido</p>
          <h2 className="h2 serif hd-c">Pessoas ouvidas, direitos respeitados.</h2>
          <div className="dgrid">
            {depoimentos.map((d) => (
              <Card as="figure" className="card--depo" key={d.nome}>
                <div className="depo-q serif">“</div>
                <p className="depo-x">{d.txt}</p>
                <figcaption className="depo-a">
                  <span className="depo-n">{d.nome}</span><br />{d.caso}
                </figcaption>
              </Card>
            ))}
          </div>
          <p className="dnote">Depoimentos ilustrativos — substitua por relatos reais, com autorização por escrito dos clientes.</p>
        </div>
      </section>

      <section className="sec bg-photo bg-mesa">
        <div className="ct">
          <p className="eyebrow">Dúvidas frequentes</p>
          <h2 className="h2 serif">Perguntas que escuto todos os dias.</h2>
          <Accordion items={homeFaq} />
        </div>
      </section>

      <section className="sec sec-areia bg-photo bg-tribunal" id="contato">
        <div className="ct cgrid">
          <div>
            <p className="eyebrow">Contato</p>
            <h2 className="h2 serif">Me conte o que aconteceu.</h2>
            <p className="lead" style={{ margin: '18px 0 34px' }}>
              Preencha o formulário — sua mensagem chega pronta no meu WhatsApp — ou fale comigo direto pelos canais abaixo. Respondo em até 1 dia útil.
            </p>
            <div className="cline"><span className="cl-k">WhatsApp</span><a className="cl-v" href={waHero} target="_blank" rel="noopener noreferrer">{config.whatsapp}</a></div>
            <div className="cline"><span className="cl-k">E-mail</span><a className="cl-v" href={`mailto:${config.email}`}>{config.email}</a></div>
            <div className="cline"><span className="cl-k">Atendimento</span><span className="cl-v">{config.cidade} · presencial e online</span></div>
            <div className="cline"><span className="cl-k">Registro</span><span className="cl-v">{config.oab}</span></div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
