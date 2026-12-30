import  Card  from "./ProjectCard";

import { projectLinks } from './projectLinks';
import safetySpec from '../../assets/files/safety-spec.pdf'



import './Projects.css'

export default function Cards() {
  return (
      <div className="cards">

                 <Card
                {...projectLinks.inspector}
                className="card-instance"
                title="מבקר הבטיחות"
                text={
                  <>
            
יחידת מיקרולמידה משחקית שפותחה ב־Claude , שבה הלומדים מזהים מפגעים ומקבלים החלטות בטוחות בעבודה.                  <br/>
                                 </>
                }
                
                tags={['Claude', 'gemini', 'chatGPT']}
                openGitHub="https://github.com/LihiIsr/office-safety-game"
          />
          <Card
                {...projectLinks.generator}
                className="card-instance"
                title="מחולל משחקון נכון/לא נכון"
                text={
                  <>
אתר עזר שפותח ב־Claude, המאפשר למדריכים ליצור ולעצב משחקוני נכון/לא נכון בקלות, ללא צורך בידע קודם בפיתוח,
<br />
 ולהפיץ אותם למשתמשים באמצעות קישור.
                                 </>
                }
                mostRecent
                tags={['Claude']}
          />
                   <Card
                {...projectLinks.accessibility}
                className="card-instance"
                title="לומדת נגישות"
                text={
                  <>
                    לומדה אינטראקטיבית ב־Storyline שמציגה חסמי נגישות באמצעות מצבים מציאותיים.
                  </>
                }
                
                tags={['storyline', 'figma','gemini', 'chatGPT', 'claude']}
          />
                  <Card
                {...projectLinks.safety}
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
                openGitHub="https://github.com/LihiIsr/safety-benatav"
                DownloadFile={safetySpec}
              />
         <Card
                {...projectLinks.phishing}
                className="card-instance"
                title="לדוג את הפיש(ינג)"
                text={
                  <>
יחידת מיקרולמידה ב־Rise לזיהוי ניסיונות פישינג, הבנת הסיכונים ופיתוח הרגלים דיגיטליים בטוחים.                   <br/>
                  </>
                }
                
                tags={['rise', 'canva', 'gemini', 'chatGPT']}
          />

          
              <Card 
                {...projectLinks.machtzavim} 
              className="card-instance" 
              title="אתר תדמית"
              text='אתר תדמית ליחידת מחצב״ים בצה״ל, הכולל ממשק ניהול למנהל המערכת (יצירה, צפייה, עדכון ומחיקה) מבוסס Firestore.'
              tags={['vue', 'javascript', 'css','firestore', 'crud-application']}
              openGitHub="https://github.com/LihiIsr/machtzavim-site-origin"
               />
    
              
             
        </div>
  )
}
