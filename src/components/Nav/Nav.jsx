import Hamburger from "./Hamburger";
import NavItem from './NavItem';
import "./Nav.css";

import { useState, useEffect } from 'react';

export default function Nav({onAboutClick, onProjectsClick, onContactClick}){
    const [hamburgerOpen, setHamburgerOpen] = useState(false);


    useEffect(() => {
    const handleScroll = () => {
        setHamburgerOpen(false);
    };

    if (hamburgerOpen) {
        window.addEventListener("scroll", handleScroll);
    }

    return () => {
        window.removeEventListener("scroll", handleScroll);
    };
    }, [hamburgerOpen]);

    const toggleHamburger = () =>{
        setHamburgerOpen(prev => !prev);
    }

    const closeNav = () =>{
        setHamburgerOpen(false);
    }

    return(

        <div>
            <div className="navigation">
               <ul className={hamburgerOpen ? "nav-list-open" : ""}>                 
                <NavItem
                   text="אודות"
                   onChoose={onAboutClick}
                   closeNav={closeNav}
                    />
                   <NavItem
                    text="פרוייקטים"
                    onChoose={onProjectsClick}
                    closeNav={closeNav}
                   />
                   <NavItem
                     text="צרו קשר"
                     onChoose={onContactClick}
                    closeNav={closeNav}
                   />

                    
                </ul>
                    <div className="hamburger" onClick={toggleHamburger}>
                        <Hamburger isOpen={hamburgerOpen}/>
                    </div>
            </div>

             <div className="logo">
                    <div className="my-name">ליהי ישראלי</div>
                    {/* <div className="frontend-developer">Frontend Developer</div> */}
                    <div className="frontend-developer">מפתחת למידה</div>

            </div>

        </div>
    )

}