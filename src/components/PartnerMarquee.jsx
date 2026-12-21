import { partnerLogos } from '../data/catalog';
import MarqueeControls from './MarqueeControls';
import { withBase } from '../lib/base';

export default function PartnerMarquee({ label = 'Technology partner logos' }) {
  return (
    <MarqueeControls label={label}>
      <div className="marquee partner-marquee">
        <div className="marquee-track">
        {[false, true].map((duplicate) => (
          <ul className="marquee-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
            {partnerLogos.map(([name, src]) => (
              <li className="partner-logo" key={name}>
                <img
                  src={withBase(src)}
                  alt={duplicate ? '' : name}
                  loading="lazy"
                  decoding="async"
                  width="160"
                  height="72"
                />
              </li>
            ))}
          </ul>
        ))}
        </div>
      </div>
    </MarqueeControls>
  );
}
