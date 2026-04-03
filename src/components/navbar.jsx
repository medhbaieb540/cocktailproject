import { navLinks } from "../constants/index"
import gsap from "gsap"
import { useGSAP} from '@gsap/react'
import { ScrollTrigger } from "gsap/all"
const Navbar = () => {
  useGSAP(() => {
    const navTween = gsap.timeline({
        scrollTrigger: {
            trigger: "nav",
            start: "bottom top",
        }
    });
    navTween.fromTo("nav", {backgroundColor: "transparent", duration: 0.5},
        {backgroundColor: "#00000050", 
         backgroundfilter: "blur(10px)",
         duration : 1,
         ease: "power2.out"
        }
    );
  })

  return (
    <nav>
     <div>
        <a href="#" className="flex items-center gap-2">
            <img src="/images/logo.png" alt="logo" className="w-9 h-9 object-contain" />
            <p>COCKTAIL</p>
        </a>
        <ul>
            {navLinks.map((link) => (
                <li key={link.id}>
                    <a href={`#${link.id}`}>{link.title}</a>
                </li>
            ))}
        </ul>
     </div>
    </nav>
  )
}

export default Navbar