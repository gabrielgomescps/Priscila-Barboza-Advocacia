import { useState } from 'react';
import { Link } from 'react-router-dom';
import { config } from '../config';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import logo from '../assets/pb-logo-transparent.png';
import './Header.css';

const NAV_LINKS = [
  { label: 'Início', to: '/' },
  { label: 'Trabalhista', to: '/area/trabalhista' },
  { label: 'Cível', to: '/area/civel' },
  { label: 'Previdenciário', to: '/area/previdenciario' },
  { label: 'Mentoria', to: '/mentoria' },
  { label: 'Contato', to: '/#contato' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const waUrl = buildWhatsAppUrl(config.whatsapp, `Olá, ${config.nome}! Vim pelo site e gostaria de conversar sobre o meu caso.`);

  return (
    <>
      <header className="hdr">
        <div className="ct fx ac jb hdr-i">
          <Link className="logo fx ac" to="/">
            <img className="logo-img" src={logo} alt="Barboza Advocacia" />
          </Link>
          <nav className="nav-d">
            {NAV_LINKS.map((link) => (
              <Link key={link.label} className="nav-l" to={link.to}>{link.label}</Link>
            ))}
          </nav>
          <div className="fx ac gap10">
            <a className="btn btn-p btn-sm" href={waUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <button className="ham" type="button" onClick={() => setMenuOpen((v) => !v)} aria-label="Abrir menu" aria-expanded={menuOpen}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      {menuOpen && (
        <div className="mmenu">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} className="mm-l" to={link.to} onClick={() => setMenuOpen(false)}>{link.label}</Link>
          ))}
        </div>
      )}
    </>
  );
}
