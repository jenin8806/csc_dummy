import React, { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Images, UsersRound, X } from 'lucide-react';
import { pastEvents } from './eventAlbums';
import './EventArchive.css';

export default function PastEvents() {
  const { state } = useLocation();
  const [selected, select] = useState(() => pastEvents.find(item => item.id === state?.event) || pastEvents[0]);
  const dialog = useRef(null);

  return (
    <div className="past-showcase">
      <div className="past-copy">
        <div key={selected.id} aria-live="polite">
          <span className="archive-label">{selected.category}</span>
          <h3>{selected.title}</h3>
          <p>{selected.subtitle}</p>
        </div>
        <button type="button" className="story-link" aria-haspopup="dialog"
          onClick={() => dialog.current.showModal()}>
          View <ArrowUpRight size={19} aria-hidden="true" />
        </button>
      </div>
      <div className="past-panels" role="group" aria-label="Choose a past event">
        {pastEvents.map((item, i) => (
          <button type="button" key={item.id} aria-pressed={selected === item}
            onClick={() => select(item)} aria-label={item.title}>
            <img src={item.image} alt="" decoding="async" />
            <span aria-hidden="true">0{i + 1}</span>
            <strong>{item.name}</strong>
          </button>
        ))}
      </div>
      <dialog className="event-dialog" ref={dialog} aria-labelledby="event-title"
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        <article>
          <button type="button" className="archive-close" aria-label="Close details" onClick={() => dialog.current.close()}><X /></button>
          <img src={selected.image} alt="" />
          <div>
            <span className="archive-label">{selected.category}</span>
            <h3 id="event-title">{selected.title}</h3>
            <div className="event-attendance"><UsersRound size={17} />{selected.participants}</div>
            <p>{selected.description}</p>
            <Link className="cyber-btn cyber-btn-primary" to={'/events/' + selected.id + '/gallery'}>
              View gallery <Images size={17} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </dialog>
    </div>
  );
}
