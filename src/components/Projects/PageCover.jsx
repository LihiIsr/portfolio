import './PageCover.css';

// The cover is cut into nested vertical strips. Each one bends a little
// more than its parent, so the page curves like paper.
const STRIPS = 10;

function Strip({ index }) {
  if (index >= STRIPS) return null;
  const x = ((STRIPS - 1 - index) / (STRIPS - 1)) * 100;

  return (
    <div className="strip" style={{ '--i': index, '--x': `${x}%` }}>
      <div className="face front" />
      <div className="face back" />
      <Strip index={index + 1} />
    </div>
  );
}

export default function PageCover({ src, alt }) {
  return (
    <div className="page" style={{ '--img': `url("${src}")`, '--n': STRIPS }}>
      {/* invisible: gives the page its height and alt text */}
      <img className="page-sizer" src={src} alt={alt} />
      <div className="page-under">
        <span className="hint-hover">לחץ<br />לפתיחה</span>
        <span className="hint-touch">לחץ שוב<br />לפתיחה</span>
      </div>
      <div className="leaf" aria-hidden="true">
        <Strip index={0} />
      </div>
    </div>
  );
}
