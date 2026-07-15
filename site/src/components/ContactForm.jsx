import { config } from '../config';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { buildContactMessage } from '../utils/contactMessage';
import './ContactForm.css';

export default function ContactForm() {
  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    const message = buildContactMessage(config.nome, {
      nome: data.get('nome'),
      email: data.get('email'),
      zap: data.get('zap'),
      area: data.get('area'),
      msg: data.get('msg'),
    });
    window.open(buildWhatsAppUrl(config.whatsapp, message), '_blank');
  }

  return (
    <form className="frm" onSubmit={handleSubmit}>
      <div>
        <label className="lbl" htmlFor="f-nome">Seu nome</label>
        <input className="inp" id="f-nome" name="nome" required placeholder="Como você se chama?" />
      </div>
      <div className="f2">
        <div>
          <label className="lbl" htmlFor="f-email">E-mail</label>
          <input className="inp" id="f-email" name="email" type="email" placeholder="voce@email.com" />
        </div>
        <div>
          <label className="lbl" htmlFor="f-zap">WhatsApp</label>
          <input className="inp" id="f-zap" name="zap" required placeholder="(DDD) 90000-0000" />
        </div>
      </div>
      <div>
        <label className="lbl" htmlFor="f-area">Área do problema</label>
        <select className="inp" id="f-area" name="area" defaultValue="Trabalhista">
          <option>Trabalhista</option>
          <option>Cível</option>
          <option>Previdenciário</option>
          <option>Não sei informar</option>
        </select>
      </div>
      <div>
        <label className="lbl" htmlFor="f-msg">Mensagem</label>
        <textarea className="inp" id="f-msg" name="msg" rows={4} required placeholder="Conte em poucas linhas o que aconteceu." />
      </div>
      <button className="btn btn-d w100" type="submit">Enviar e abrir no WhatsApp</button>
      <p className="frm-note">Ao enviar, o WhatsApp abre com sua mensagem pronta — é só confirmar. Seus dados não ficam armazenados neste site.</p>
    </form>
  );
}
