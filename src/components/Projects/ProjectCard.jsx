import Tag from '../UI/Tag'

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
  return (
    <div className={className}  
      onClick={(e) => {
          if (e.target.closest("a")) return;
          window.open(openProject, "_blank");
        }}  >
      <div className="image-wrapper">
        <img className="card-img" src={coverImg} alt={title} />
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
                rel="noopener noreferrer">לצפייה בפרוייקט</a>
             {openGitHub && <a href={openGitHub} className='card-action'
                target="_blank"
                rel="noopener noreferrer">לקוד ב- Github</a>}
            </div>
            <div className="tags-container">
            {tags.map((tag)=> <Tag key={tag} name={tag}/>)}
            </div>
        </div>
       
      </div>

    </div>
  )
}
