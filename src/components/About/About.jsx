import './About.css'
import myCv from '../../assets/files/ליהי ישראלי- קוח.pdf'
import cookieSrc from '../../assets/images/cookie.svg';
import characterSrc from '../../assets/images/heroAnim-new.png';

export default function About() {
  return (
    <>
        <div className="about">
              <p>
היי, אני ליהי:) אני מפצחת, מאפיינת ומפתחת חוויות למידה אינטראקטיביות שהופכות מידע מורכב לברור, נגיש ומעניין.
              </p>
              <p>
בעזרת כלים כמו Storyline, Rise ו־ Genially, ובשילוב כלי AI, אני יוצרת פתרונות למידה דיגיטליים שמשלבים עיצוב מחושב ופיתוח עדכני.  
</p>            
                {/* <p>
                  Hi! i'm a front-end developer specializing in UI/UX design and interactive web experiences using modern technologies like React and Vue.js.
                </p>
                <p>
                I'm focused on clean design, responsive interfaces, and thoughtful user experiences.
                </p> */}
                <div className="cookie-row">
                <p className="cookie-text">
החתולה המתוקה שלי, קוקי, מעריכה את ביקורכם באתר :)                </p>
                  {/* phones only: Cookie floats beside her sentence */}
                  <img className="cookie-inline" src={cookieSrc} alt='cookie the kitten'/>
                </div>


          <div className='actions'>
            <div className="frame">
                    <a href="mailto:lihiisr@gmail.com" className="let-s-talk">שנדבר?</a>
                  </div>
          
              <a href={myCv} download="ליהי ישראלי- קוח" target='_blank'  className="download-text">
להורדת מסמך קוח              </a>
          </div>
        </div>
      
        <div className="float-wrapper">
            <img className="cookie" src={cookieSrc} alt='cookie the kitten'/>
        </div>
             
        <img
        className="character"
        src={characterSrc}
        alt="Lihi"
        loading="eager"
        fetchPriority="high"
      />
    </>
  )
}
