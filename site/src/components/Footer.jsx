import { Link } from 'react-router-dom';
import { config } from '../config';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import logo from '../assets/pb-logo-transparent.png';
import './Footer.css';

export default function Footer() {
  const waUrl = buildWhatsAppUrl(config.whatsapp, `Olá, ${config.nome}! Vim pelo site e gostaria de conversar sobre o meu caso.`);
  const year = new Date().getFullYear();

  return (
    <footer className="ftr">
      <div className="ct fgrid">
        <div>
          <img src={logo} alt="Barboza Advocacia" style={{ height: 58, width: 'auto', display: 'block', objectFit: 'contain', margin: '0 0 12px -2px' }} />
          <p className="ftr-d">Advocacia trabalhista, cível e previdenciária em {config.cidade} — atendimento presencial e online para todo o Brasil.</p>
          <p className="ftr-d">{config.oab}</p>
        </div>
        <div>
          <h4 className="ftr-h">Navegação</h4>
          <nav className="fnav">
            <Link className="f-l" to="/">Início</Link>
            <Link className="f-l" to="/mentoria">Mentoria</Link>
            <Link className="f-l" to="/#contato">Contato</Link>
          </nav>
        </div>
        <div>
          <h4 className="ftr-h">Áreas</h4>
          <nav className="fnav">
            <Link className="f-l" to="/area/trabalhista">Trabalhista</Link>
            <Link className="f-l" to="/area/civel">Cível</Link>
            <Link className="f-l" to="/area/previdenciario">Previdenciário</Link>
          </nav>
        </div>
        <div>
          <h4 className="ftr-h">Contato</h4>
          <nav className="fnav">
            <a className="f-l" href={waUrl} target="_blank" rel="noopener noreferrer">WhatsApp · {config.whatsapp}</a>
            <a className="f-l" href={`mailto:${config.email}`}>{config.email}</a>
            <span className="f-l">{config.cidade}</span>
          </nav>
        </div>
      </div>
      <div className="ct legal">
        © {year} {config.nome} · {config.oab}. Todos os direitos reservados.<br />
        Site de caráter meramente informativo, em conformidade com o Código de Ética e Disciplina da OAB e com o Provimento nº 205/2021 do Conselho Federal da OAB. Nenhum conteúdo desta página constitui promessa de resultado.
      </div>
    </footer>
  );
}
