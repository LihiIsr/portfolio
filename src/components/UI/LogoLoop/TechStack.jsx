import LogoLoop from './LogoLoop';
import { SiVuedotjs, SiTailwindcss,} from 'react-icons/si'
  import { FaFigma, FaCss3Alt } from 'react-icons/fa';
import { IoLogoFirebase } from "react-icons/io5";
import { FaGitAlt } from "react-icons/fa";
import { FaHtml5 } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { RiNextjsFill } from "react-icons/ri";
import { FaReact } from "react-icons/fa";
import { RiGeminiFill } from "react-icons/ri";
import { RiOpenaiFill } from "react-icons/ri";
import { BsClaude } from "react-icons/bs";


import { useState, useEffect } from 'react';

import storylineLogo from "../../../assets/images/storyline.svg";
import riseLogo from "../../../assets/images/rise.svg";
import geniallyLogo from "../../../assets/images/genieLogo.svg";
import AiLogo from "../../../assets/images/Ai.png";




const techLogos = [
  { node:   <BsClaude />, title: "claude", href: "https://claude.com/product/overview" },

  { node: <FaReact />, title: "React", href: "https://react.dev" },
  { node: <SiVuedotjs />, title: "vue.js", href: "https://vuejs.org/" },
  { node: <FaFigma />, title: "figma", href: "https://www.figma.com/" },
  { node: <RiGeminiFill />, title: "gemini", href: "https://gemini.google/overview/" },

  {
    node: (
      <img
        src={AiLogo}
        alt="Adobe Illustraitor"
        style={{ width: "1.2em", height: "1.2em", clipPath: "inset(8% round 20%)" }}
      />
    ),
    title: "Adobe Illustraitor",
    href: "https://www.adobe.com/il_he/products/illustrator.html"
  },
  { node: <FaCss3Alt />, title: "CSS", href: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
   {
    node: (
      <img
        src={riseLogo}
        alt="Articulate Rise"
        style={{ width: "1.5em", height: "1.5em" }}
      />
    ),
    title: "Articulate Rise",
    href: "https://articulate.com/360/rise"
  },
    { node: <RiOpenaiFill />, title: "chatGPT", href: "https://chatgpt.com/overview/" },

  { node: <IoLogoJavascript />, title: "javascript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  {
    node: (
      <img
        src={storylineLogo}
        alt="Articulate Storyline"
        style={{ width: "1.5em", height: "1.5em" }}
      />
    ),
    title: "Articulate Storyline",
    href: "https://articulate.com/360/storyline"
  },
  { node: <FaHtml5 />, title: "html5", href: "https://en.wikipedia.org/wiki/HTML5" },
  { node: <IoLogoFirebase />, title: "firebase", href: "https://firebase.google.com/" },
  {
    node: (
      <img
        src={geniallyLogo}
        alt="Genially"
        style={{ width: "1.5em", height: "1.5em" }}
      />
    ),
    title: "Genially",
    href: "https://app.genially.com/"
  },
  { node: <RiNextjsFill />, title: "next.js", href: "https://nextjs.org" },
  { node: <FaGitAlt />, title: "git", href: "https://git-scm.com/" },

];

export default function TechStack() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

useEffect(() => {
  const handleResize = () => {
    setIsMobile(window.innerWidth < 768);
  };

  window.addEventListener("resize", handleResize);

  return () => window.removeEventListener("resize", handleResize);
}, []);

  return (
     <div className="logo-loop-container">
      <LogoLoop
        logos={techLogos}
        speed={80}
        direction="left"
        logoHeight={isMobile ? 40 : 60}
        gap={60}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        fadeOutColor="#ffffff1b"
        ariaLabel="Technology partners"
      />
    </div>
  )
}
