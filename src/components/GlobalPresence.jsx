
import { Globe2, MapPin } from "lucide-react";
import "../styles/global-presence.css";

const GlobalPresence = () => {
  const locations = [
    "India",
    "United States of America",
    "Ethiopia",
  ];

  return (
    <section className="global-presence-section">
      <div className="container global-presence-container">

        <div className="global-presence-content">
          <span className="global-eyebrow">
            REACHING READERS WORLDWIDE
          </span>

          <h2>
            Our Global <span>Presence</span>
          </h2>

          <div className="accent-line"></div>

          <p>
            Atlantic Book House works towards making quality academic
            publications accessible to readers across the world.
            With an international network and presence in multiple
            countries, we connect authors, researchers and readers.
          </p>

          <div className="global-locations">
            {locations.map((location) => (
              <div className="global-location" key={location}>
                <MapPin size={17} />
                <span>{location}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="global-presence-visual">
          <Globe2 size={180} strokeWidth={0.8} />
          <span className="globe-label">INDIA</span>
          <span className="globe-label">USA</span>
          <span className="globe-label">ETHIOPIA</span>
        </div>

      </div>
    </section>
  );
};

export default GlobalPresence;
