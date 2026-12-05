import React from 'react';
import { ExternalLink, MapPin, MessageSquareQuote } from 'lucide-react';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/WithHuyen+tour/data=!4m2!3m1!1s0x0:0x66dac45d423b659e?sa=X&ved=1t:2428&ictx=111';
const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?output=embed&q=WithHuyen%20tour%20Ho%20Chi%20Minh%20City';

const LocationReviews: React.FC = () => (
  <section id="location" className="location-reviews-section" aria-labelledby="location-reviews-title">
    <div className="location-reviews-shell">
      <header className="location-reviews-heading">
        <span className="location-reviews-kicker">Find Huyen</span>
        <h2 id="location-reviews-title">Local tours, personal stories.</h2>
        <p>Based in Ho Chi Minh City. See the location and read travelers’ reviews on Google Maps.</p>
      </header>

      <div className="location-reviews-grid">
        <article className="location-map-card">
          <div className="location-card-heading">
            <span className="location-icon"><MapPin size={19} aria-hidden="true" /></span>
            <div>
              <span className="location-card-eyebrow">Location</span>
              <h3>Ho Chi Minh City, Vietnam</h3>
            </div>
          </div>
          <div className="location-map-frame">
            <iframe
              title="WithHuyen tour location on Google Maps"
              src={GOOGLE_MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <a className="location-action" href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
            Open location in Google Maps <ExternalLink size={16} aria-hidden="true" />
          </a>
        </article>

        <article className="location-review-card">
          <span className="review-icon"><MessageSquareQuote size={22} aria-hidden="true" /></span>
          <span className="location-card-eyebrow">Guest reviews</span>
          <h3>Travelers’ experiences, in their own words.</h3>
          <p>Read the latest reviews and see more photos from guests on WithHuyen’s Google Maps profile.</p>
          <a className="review-action" href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
            Read Google reviews <ExternalLink size={16} aria-hidden="true" />
          </a>
        </article>
      </div>
    </div>
  </section>
);

export default LocationReviews;
