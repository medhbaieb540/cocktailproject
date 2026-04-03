import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function Hero() {
    const videoRef = useRef();
 
     /*const isMobile = useMediaQuery({ maxWidth: 767 });*/
    
    useGSAP(() => {
        gsap.to("#main", { opacity: 1, y: 0, duration: 1 , ease: "power1.inOut" , delay: 0.05 });
        gsap.to("#intro", { opacity: 1, y: 0, duration: 1 , ease: "power1.inOut" , delay: 0.15 });
        gsap.to("#view-cocktails", { opacity: 1, y: 0, duration: 1 , ease: "power1.inOut" , delay: 0.25 });
        gsap.timeline({
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
        }
    })
    .to(".left-leaf", {y:-200}, 0)
    .to(".right-leaf", {y:200}, 0);
   /* const startValue = isMobile ? "top 50%" : "center 60%";
	const endValue = isMobile ? "120% top" : "bottom top";*/
	const startValue = "center 60%";
    const endValue = "bottom top";
  let tl = gsap.timeline({
	 scrollTrigger: {
		trigger: "video",
		start: startValue,
		end: endValue,
		scrub: true,
		pin: true,
	 },
	});
	
	videoRef.current.onloadedmetadata = () => {
	 tl.to(videoRef.current, {
		currentTime: videoRef.current.duration,
	 });
  };
 
    


    },[]);
    
  return (
    <>
        <section id = "hero" className='noisy'> 
            <h1 id='main' className='text-8xl opacity-0 translate-y-10' >CITRON BEL KHOUKH</h1>
            <img src="/images/hero-left-leaf.png" alt="left-leaf" className='left-leaf' />
            <img src="/images/hero-right-leaf.png" alt="right-leaf" className='right-leaf' />
            <div className='body'>
                <div className='content'>
                  <div id='intro' className='space-y-5 hidden md:block opacity-0 translate-y-10'>
                    <p>Cool . refreshing , smooth</p>
                    <p className='subtitle'>sip the spirit<br /> of summer</p>
                  </div>
                  <div id='view-cocktails' className='view-cocktails opacity-0 translate-y-10'>
                    <p className='subtitle'>
                        every cocktail in our menu has been crafted with the finest ingredients and a touch of passion. <br />
                    </p>
                    <a href="#cocktails" >view cocktails</a>

                  </div>
                </div>
            </div>
        </section>
        <div className='video absolute inset-0 '>
            <video
          ref={videoRef}
            src="/videos/input.mp4"
            muted
            playsInline
            preload="auto"
            ></video>
        </div>
    </>
  )
}

export default Hero