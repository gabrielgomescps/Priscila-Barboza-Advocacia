import Hero from '../components/Hero';
import SafeAccent from '../components/SafeAccent';
import Card from '../components/Card';
import Accordion from '../components/Accordion';
import { config } from '../config';
import { pqSim, pqNao, pilares, bonus, mentoriaDepoimentos, mentoriaFaq } from '../data/mentoria';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import profImage from '../assets/priscila-prof.jpg';
import heroImage from '../assets/priscila-mentoria.jpg';
import './Mentoria.css';

export default function Mentoria() {
  const waMentoria = buildWhatsAppUrl(config.whatsapp, `Olá, ${config.nome}! Tenho interesse na mentoria e gostaria de saber mais.`);

  return (
    <>
      <Hero variant="mentoria" image={heroImage} imageAlt={config.nome}>
        <span className="mbadge">Método Priscila Barboza · Vagas limitadas</span>
        <h1 className="h1 serif hero-t" style={{ marginTop: 24 }}>
          Novos advogados: <em className="hero-em">do zero ao seu primeiro escritório.</em>
        </h1>
        <p className="lead dim" style={{ marginTop: 18 }}>
          A mentoria prática e estratégica que revela o caminho real — o mesmo que percorri para sair do zero, conquistar clientes, formar equipe e viver da advocacia. Sem depender de indicação, sorte ou tentativa e erro.
        </p>
        <p className="serif" style={{ marginTop: 14, fontSize: 23, fontStyle: 'italic', color: 'var(--color-gold-light)' }}>
          Se eu consegui, <SafeAccent text="você" /> também consegue.
        </p>
        <div className="fx wrap gap12" style={{ marginTop: 30 }}>
          <a className="btn btn-p" href={waMentoria} target="_blank" rel="noopener noreferrer">Quero entrar na mentoria</a>
          <a className="btn btn-ol" href="#investimento">Ver investimento</a>
        </div>
      </Hero>

      <section className="sec bg-photo bg-tribunal">
        <div className="ct">
          <p className="eyebrow">É para você?</p>
          <h2 className="h2 serif">Mentoria certa, para a pessoa certa.</h2>
          <div className="pqgrid">
            <div className="pq pq-sim">
              <h3 className="pq-t serif hd-c">Para quem é</h3>
              <ul className="pql">
                {pqSim.map((i) => <li className="pql-i" key={i}><span className="ck">✓</span><span>{i}</span></li>)}
              </ul>
            </div>
            <div className="pq pq-nao">
              <h3 className="pq-t serif">Para quem não é</h3>
              <ul className="pql">
                {pqNao.map((i) => <li className="pql-i" key={i}><span className="xk">✕</span><span>{i}</span></li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-paper bg-photo bg-mesa">
        <div className="ct">
          <p className="eyebrow">O programa</p>
          <h2 className="h2 serif">Em 4 encontros online, <SafeAccent text="você" /> vai aprender:</h2>
          <div className="igrid">
            {pilares.map((i) => (
              <div className="step" key={i.n}>
                <div className="step-n serif">{i.n}</div>
                <b className="step-t">{i.t}</b>
                <p className="step-d">{i.d}</p>
              </div>
            ))}
          </div>
          <p className="eyebrow" style={{ marginTop: 54 }}>Você ainda recebe</p>
          <div className="chips">
            {bonus.map((b) => <span className="chip" key={b}>{b}</span>)}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="ct sobre-grid">
          <div className="foto-lux">
            <div className="foto-lux-in">
              <img className="foto-lux-img" src={profImage} alt={config.nome} />
              <div className="foto-lux-plaque">
                <p className="foto-lux-nome serif">{config.nome}</p>
                <p className="foto-lux-esp">Mentora · Método Priscila Barboza</p>
              </div>
            </div>
          </div>
          <div>
            <p className="eyebrow">Sua mentora</p>
            <h2 className="h2 serif">Quem ensina aqui, atende todos os dias.</h2>
            <p className="lead" style={{ marginTop: 18 }}>
              {config.nome}, sócia do P Barboza Advocacia em {config.cidade} e região, atua nas três áreas que ensina — Trabalhista, Cível e Previdenciário — com casos reais, todos os dias. Na mentoria, você aprende o que funciona na prática: do primeiro atendimento à precificação, da petição ao fechamento do contrato.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec-paper bg-photo bg-tribunal">
        <div className="ct">
          <p className="eyebrow">Quem já passou por aqui</p>
          <h2 className="h2 serif">Resultados de quem colocou em prática.</h2>
          <div className="mdgrid">
            {mentoriaDepoimentos.map((d) => (
              <Card as="figure" className="card--depo card--depo-light" key={d.nome}>
                <div className="depo-q serif">“</div>
                <p className="depo-x">{d.txt}</p>
                <figcaption className="depo-a"><span className="depo-n">{d.nome}</span><br />{d.caso}</figcaption>
              </Card>
            ))}
          </div>
          <p className="mnote">Depoimentos ilustrativos — substitua por relatos reais e autorizados de mentorados.</p>
        </div>
      </section>

      <section className="sec sec-areia bg-photo bg-mesa" id="investimento">
        <div className="ct">
          <p className="eyebrow">Investimento</p>
          <h2 className="h2 serif">Um passo que se paga no primeiro cliente.</h2>
          <div className="price">
            <p className="price-k">Acesso completo à mentoria</p>
            <div className="price-v serif">{config.valorMentoria}</div>
            <p className="price-p">ou {config.parcelasMentoria} no cartão</p>
            <a className="btn btn-p w100" style={{ marginTop: 22 }} href={waMentoria} target="_blank" rel="noopener noreferrer">Quero entrar na mentoria</a>
            <p className="price-g"><b>{config.garantiaDias} dias de garantia incondicional.</b> Entrou e sentiu que não é para você? Devolvo o investimento, sem perguntas.</p>
          </div>
        </div>
      </section>

      <section className="sec bg-photo bg-tribunal">
        <div className="ct">
          <p className="eyebrow">Dúvidas sobre a mentoria</p>
          <h2 className="h2 serif">Antes de decidir, esclareça tudo.</h2>
          <Accordion items={mentoriaFaq} />
        </div>
      </section>
    </>
  );
}
