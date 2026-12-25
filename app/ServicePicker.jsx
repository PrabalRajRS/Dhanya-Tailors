"use client";
import { useState } from "react";
import { shop, services } from "./data";

export default function ServicePicker() {
  const [id, setId] = useState(services[0].id);
  const [date, setDate] = useState("");
  const active = services.find((s) => s.id === id);
  const msg = `Hello ${shop.name}, I would like to enquire about ${active.name}.` +
    (date ? ` I need it by ${date.split("-").reverse().join("/")}.` : "");

  return (
    <div className="picker">
      <div className="swatches" role="group" aria-label="Choose a service">
        {services.map((s, index) => (
          <button key={s.id} aria-pressed={s.id === id} onClick={() => setId(s.id)}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{s.name}</strong>
            <i aria-hidden="true">↗</i>
          </button>
        ))}
      </div>
      {/* All descriptions stay in the HTML so search engines can read them */}
      {services.map((s) => (
        <article key={s.id} hidden={s.id !== id} className="detail">
          <h3>{s.name}</h3>
          <p>{s.text}</p>
          <p><strong>What to bring:</strong> {s.bring}</p>
        </article>
      ))}
      <div className="enquire">
        <label>
          <span>Needed by <small>(optional)</small></span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <a className="btn whatsapp" href={`https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(msg)}`}>
          Ask on WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
