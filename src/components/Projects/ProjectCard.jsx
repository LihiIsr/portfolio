import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Tag from '../UI/Tag'
import PageCover from './PageCover'
import { paperFor } from '../Unfold/crumple'

// three.js is downloaded on first contact with a card, so it's ready on click
const loadUnfold = () => import('../Unfold/Unfold')
const Unfold = lazy(loadUnfold)

export default function Card(
  {title
  ,text,
  className,
  mostRecent,
  coverImg,
  tags,
  DownloadFile,
  openProject,
  openGitHub
}) {
  // touch screens have no hover: first tap turns the page, second tap opens
  const [turned, setTurned] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    if (!turned) return;
    const closeOnOutsideTap = (e) => {
      if (!cardRef.current.contains(e.target)) setTurned(false);
    };
    document.addEventListener('pointerdown', closeOnOutsideTap);
    return () => document.removeEventListener('pointerdown', closeOnOutsideTap);
  }, [turned]);

  const [opening, setOpening] = useState(false);

  // prepare the paper shape after the page settles, so the click doesn't wait
  useEffect(() => {
    const timer = setTimeout(() => {
      const { clientWidth, clientHeight } = document.documentElement;
      paperFor(clientWidth / clientHeight);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // runs when the paper has finished unfolding
  const showProject = useCallback(() => {
    setOpening(false);
    const tab = window.open(openProject, "_blank");
    if (tab) tab.opener = null;
    else window.location.assign(openProject); // popup blocked: use this tab
  }, [openProject]);

  const startOpening = () => {
    setTurned(false);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) showProject();
    else setOpening(true);
  };

  return (
    <div ref={cardRef} className={`${className}${turned ? ' is-turned' : ''}`}
      onPointerEnter={loadUnfold}
      onPointerDown={loadUnfold}
      onClick={(e) => {
          if (opening || e.target.closest("a")) return;
          const twoTaps = window.matchMedia(
            "(hover: none) and (prefers-reduced-motion: no-preference)"
          ).matches;
          if (twoTaps && !turned) {
            setTurned(true);
            return;
          }
          startOpening();
        }}  >
      <div className="image-wrapper">
        <PageCover src={coverImg} alt={title} />
      </div>
      <div className='card-text'>
        <h1 className='card-title'>{title}</h1>
        <p style={{textAlign:'right'}}>{text}</p>
        {mostRecent && <p className='most-recent'>#חדש</p>}
        <div className='card-bottom'>
            <div className='card-actions'>
              {DownloadFile && <a className='card-action' href={DownloadFile} download="מסמך אפיון - לומדת בטיחות.pdf">
    להורדת מסמך האפיון
  </a>}
              <a href={openProject} className='card-action'  target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
                  e.preventDefault();
                  startOpening();
                }}>לצפייה בפרוייקט</a>
             {openGitHub && <a href={openGitHub} className='card-action'
                target="_blank"
                rel="noopener noreferrer">לקוד ב- Github</a>}
            </div>
            <div className="tags-container">
            {tags.map((tag)=> <Tag key={tag} name={tag}/>)}
            </div>
        </div>
       
      </div>

      {opening && createPortal(
        <Suspense fallback={null}>
          <Unfold image={coverImg} onDone={showProject} />
        </Suspense>,
        document.body
      )}

    </div>
  )
}
