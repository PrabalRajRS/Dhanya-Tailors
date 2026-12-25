import Image from "next/image";
import ServicePicker from "./ServicePicker";
import { shop, services } from "./data";

// Aari-style neckline: rings of thread and beads
function Neckline() {
  return (
    <div className="neckline-art" aria-label="Illustration of an embroidered blouse neckline">
      <div className="art-glow" aria-hidden="true" />
      <svg viewBox="0 0 400 440" className="neckline" role="img" aria-label="Embroidered blouse neckline design">
        <defs>
          <linearGradient id="blouse" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#b51a5b" />
            <stop offset=".55" stopColor="#8c1247" />
            <stop offset="1" stopColor="#5d0b31" />
          </linearGradient>
          <filter id="shadow">
            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#031f25" floodOpacity=".38" />
          </filter>
        </defs>
        <path d="M40 30 H130 C110 250 290 250 270 30 H360 L390 410 H10 Z" fill="url(#blouse)" filter="url(#shadow)" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} className={i % 2 ? "beads" : "thread"}
            d={`M${118 - i * 17} 30 C${92 - i * 28} ${272 + i * 40} ${308 + i * 28} ${272 + i * 40} ${282 + i * 17} 30`} />
        ))}
        <circle cx="200" cy="278" r="7" className="jewel" />
        <circle cx="200" cy="278" r="18" className="jewel-ring" />
      </svg>
      <span className="art-tag">Made for you</span>
    </div>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: shop.name,
    url: shop.websiteUrl,
    telephone: shop.phone,
    address: { "@type": "PostalAddress", streetAddress: shop.street, addressLocality: shop.city, addressRegion: shop.state, postalCode: shop.pin, addressCountry: "IN" },
    makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="nav">
        <a className="brand" href="#" aria-label={`${shop.name} home`}>
          <Image className="brand-logo" src="/dhanya-tailors-logo.svg" width={44} height={44} alt="" priority />
          <span>{shop.name}</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#process">Our process</a>
          <a className="nav-call" href={`tel:${shop.phone.replace(/\s/g, "")}`}>Call us</a>
        </nav>
      </header>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Bespoke tailoring in {shop.city}</p>
            <h1>Made to fit.<br /><em>Made to feel like you.</em></h1>
            <p className="hero-lede">{shop.name} creates designer blouses, delicate aari work and everyday garments with careful measurements and an eye for detail.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#services">Explore our stitching <span aria-hidden="true">↗</span></a>
              <a className="text-link" href={`tel:${shop.phone.replace(/\s/g, "")}`}>Call {shop.phone}</a>
            </div>
            <div className="hero-proof" aria-label="Shop highlights">
              <div><strong>Custom</strong><span>fit & finish</span></div>
              <div><strong>Hand</strong><span>embroidered detail</span></div>
              <div><strong>Honest</strong><span>pricing & timing</span></div>
            </div>
          </div>
          <Neckline />
        </section>
        <div className="marquee" aria-hidden="true">
          <div>
            <span>Designer blouses</span><i>✦</i><span>Aari work</span><i>✦</i><span>Perfect fits</span><i>✦</i>
            <span>Designer blouses</span><i>✦</i><span>Aari work</span><i>✦</i><span>Perfect fits</span><i>✦</i>
          </div>
        </div>
        <section id="services" className="block">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark"><span /> Our craft</p>
              <h2>What would you like<br /><em>made for you?</em></h2>
            </div>
            <p>Choose a service to see what to bring. Then send a quick WhatsApp enquiry with your preferred date.</p>
          </div>
          <ServicePicker />
        </section>
        <section id="process" className="block steps">
          <div className="section-heading light">
            <div>
              <p className="eyebrow"><span /> From fabric to finish</p>
              <h2>A simple path to<br /><em>your perfect fit.</em></h2>
            </div>
            <p>Clear conversations, careful work and no surprises. We agree on the details before we begin.</p>
          </div>
          <ol>
            <li><span>01</span><div><h3>Measure</h3><p>Bring your fabric. We take measurements and note every detail of your design.</p></div></li>
            <li><span>02</span><div><h3>Stitch</h3><p>We agree on the price and delivery date before we start cutting.</p></div></li>
            <li><span>03</span><div><h3>Fit</h3><p>Try it on at collection and tell us if anything needs a final adjustment.</p></div></li>
          </ol>
        </section>
      </main>
      <footer id="visit" className="block footer">
        <div>
          <p className="eyebrow"><span /> Come say hello</p>
          <h2>Let’s make<br /><em>something beautiful.</em></h2>
        </div>
        <div className="visit-card">
          <div>
            <span>Visit us</span>
            <address>{shop.street}<br />{shop.city}, {shop.state} {shop.pin}</address>
          </div>
          <div>
            <span>Opening hours</span>
            <p>{shop.hours}</p>
          </div>
          <a className="btn btn-primary" href={`tel:${shop.phone.replace(/\s/g, "")}`}>Call {shop.phone} <span aria-hidden="true">↗</span></a>
          <div className="location-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7833.283058097141!2d76.92583516158784!3d10.990406941005835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859000353af53%3A0x310800fea7b87883!2sShree%20Dhanya%20Tailors!5e0!3m2!1sen!2sin!4v1798195833817!5m2!1sen!2sin"
              title={`Map showing ${shop.name} in ${shop.city}`}
              width={600}
              height={450}
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <a className="map-link" href={shop.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps <span aria-hidden="true">↗</span></a>
        </div>
        <p className="footer-note">© {new Date().getFullYear()} {shop.name}. Crafted with care.</p>
      </footer>
    </>
  );
}
