import { useState } from 'react';
import './Accordion.css';

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <div className="faq">
      {items.map((item, i) => (
        <div className="fitem" key={item.q}>
          <button className="fq" type="button" aria-expanded={openIndex === i} onClick={() => setOpenIndex((cur) => (cur === i ? -1 : i))}>
            <span>{item.q}</span>
            <span className="fplus">{openIndex === i ? '−' : '+'}</span>
          </button>
          {openIndex === i && <p className="fa">{item.a}</p>}
        </div>
      ))}
    </div>
  );
}
