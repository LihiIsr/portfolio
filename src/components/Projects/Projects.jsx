import  Card  from "./ProjectCard";

import siteCover from '../../assets/images/machtzavim.jpg';
import lomdaCover from '../../assets/images/lomda.jpg';
import lomda2Cover from '../../assets/images/lomda2.jpg';
import riseCover from '../../assets/images/risePhising.jpg';
import claudeCover from '../../assets/images/safetyGame.png';
import safetySpec from '../../assets/files/safety-spec.pdf'



import './Projects.css'

export default function Cards() {
  return (
      <div className="cards">
        <Card
                coverImg={lomdaCover}
                className="card-instance"
                title="לומדת בטיחות (דמו)"
                text={
                  <>
                    לומדת בטיחות ארגונית שפותחה כדמו בשיתוף לקוח, לעובדים חדשים ולרענון.
                    <br />
                  כוללת מפה אינטראקטיבית של המבנה, נעילת התקדמות ושמירתה.
                  </>
                }
                tags={['react', 'javascript', 'css', 'figma']}
                openProject="https://elearning-safety-benatav.web.app/"
                openGitHub="https://github.com/LihiIsr/safety-benatav"
                DownloadFile={safetySpec}
              />
                 <Card
                coverImg={claudeCover}
                className="card-instance"
                title="מבקר הבטיחות"
                text={
                  <>
            
יחידת מיקרולמידה משחקית שפותחה ב־Claude , שבה הלומדים מזהים מפגעים ומקבלים החלטות בטוחות בעבודה.                  <br/>
                                 </>
                }
                mostRecent
                tags={['Claude', 'gemini', 'chatGPT']}
                openProject="https://lihiisr.github.io/office-safety-game/"
                openGitHub="https://github.com/LihiIsr/office-safety-game"
          />
                   <Card
                coverImg={lomda2Cover}
                className="card-instance"
                title="לומדת נגישות"
                text={
                  <>
                    לומדה אינטראקטיבית ב־Storyline שמציגה חסמי נגישות באמצעות מצבים מציאותיים.
                  </>
                }
                
                tags={['storyline', 'figma','gemini', 'chatGPT', 'claude']}
                openProject="https://lihiisr.github.io/accessibility-course/story.html"
          />
         <Card
                coverImg={riseCover}
                className="card-instance"
                title="לדוג את הפיש(ינג)"
                text={
                  <>
יחידת מיקרולמידה ב־Rise לזיהוי ניסיונות פישינג, הבנת הסיכונים ופיתוח הרגלים דיגיטליים בטוחים.                   <br/>
                  </>
                }
                
                tags={['rise', 'canva', 'gemini', 'chatGPT']}
                openProject="https://lihiisr.github.io/phishing-course/#/"
          />

          
              <Card 
              coverImg={siteCover} 
              className="card-instance" 
              title="אתר תדמית"
              text='אתר תדמית ליחידת מחצב״ים בצה״ל, הכולל ממשק ניהול למנהל המערכת (יצירה, צפייה, עדכון ומחיקה) מבוסס Firestore.'
              tags={['vue', 'javascript', 'css','firestore', 'crud-application']}
              openProject="https://machtzavim-site.web.app/"
              openGitHub="https://github.com/LihiIsr/machtzavim-site-origin"
               />
    
              
             
        </div>
  )
}
