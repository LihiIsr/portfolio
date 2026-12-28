import { FaLinkedinIn, FaRegEnvelope, FaWhatsapp } from "react-icons/fa6";
import CustomHeader from '../UI/CustomHeader';
import seatedCharacterSrc from '../../assets/images/contactAnim.webp';
import './contactMe.css'

export default function ContactMe({className}) {
  return (
      <> 
        <CustomHeader className='custom-header contact-header'>שנשמור על קשר?</CustomHeader>
          <div className='contact-inner'>
            <img className="contact-character" src={seatedCharacterSrc} alt='seated character'/>
              <div className='contact-box'>
                <p className="characterText">מחכה לשמוע מכם :)</p>

                <div className='contact-icons'>
                  <a className="contact-note" href="https://www.linkedin.com/in/israeli-lihi/" target='_blank' rel="noopener noreferrer" aria-label="LinkedIn">
                      <FaLinkedinIn className='contact-icon' />
                  </a>
                  <a className="contact-note" href="mailto:lihiisr@gmail.com" aria-label="אימייל">
                      <FaRegEnvelope className='contact-icon'/>
                  </a>
                  <a className="contact-note" href="https://wa.me/972502119663" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                      <FaWhatsapp className='contact-icon'/>
                  </a>
                </div>
              </div>
          </div>
     </> 

  )
}
