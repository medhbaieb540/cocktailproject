import React from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);
import { cocktailLists , mockTailLists } from '../constants/index'
const Cocktails = () => {
    useGSAP(() => {
       const hover =  gsap.timeline({
         scrollTrigger: {
            trigger: "#cocktails",
            start: "top 30%",
            end: "bottom 80%",
            scrub: true,
        }
    })
    hover .from("#c-left-leaf", {x:-200, opacity: 0, duration: 1})
          .from("#c-right-leaf", {x:200, opacity: 0, duration: 1}, 0)
        
    },[]);
  return (
    <section id="cocktails" className="noisy py-20">
        <img src="/images/cocktail-left-leaf.png" alt="left-leaf" id='c-left-leaf' />
        <img src="/images/cocktail-right-leaf.png" alt="right-leaf" id='c-right-leaf' />
      <div className="list">
        <div className="popular">
          <h2>Popular Cocktails</h2>
          <ul>
            {cocktailLists.map((drink)=>(
              <li key={drink.name} >
                <div className='md:me-28'>
                <h3>{drink.name} </h3>
                <p>{drink.country} | {drink.detail}</p>
                </div>
                <span>-- {drink.price} --</span>  
              </li>
            ))}
          </ul>
        </div>
        <div className="loved">
          <h2>loved Cocktails</h2>
          <ul>
            {mockTailLists.map((drink)=>(
              <li key={drink.name} >
                <div className='md:me-28'>
                <h3>{drink.name} </h3>
                <p>{drink.country} | {drink.detail}</p>
                </div>
                <span>-- {drink.price} --</span>  
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Cocktails
