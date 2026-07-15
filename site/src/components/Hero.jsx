import './Hero.css';

export default function Hero({ variant = 'home', eyebrow, image, imageAlt, children }) {
  return (
    <section className={`hero hero--${variant}`}>
      {image && (
        <>
          <img className="hero-bg" src={image} alt={imageAlt || ''} />
          <div className="hero-ov" />
        </>
      )}
      <div className="ct">
        <div className="hero-c">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
