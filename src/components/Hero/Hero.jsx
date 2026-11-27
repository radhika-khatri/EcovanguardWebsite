import "./Hero.css";
import { motion } from "framer-motion";

function Hero(){

return(

<section className="hero" id="hero">

<div className="overlay"></div>

<div className="heroContent">

<motion.h1

initial={{opacity:0,y:60}}

animate={{opacity:1,y:0}}

transition={{duration:1}}

>

Fueling the Future


</motion.h1>

<motion.p

initial={{opacity:0}}

animate={{opacity:1}}

transition={{delay:.5}}

>

EcoVanguard is a sustainability driven startup delivering smart waste management solutions for commercial buildings and farms through AI powered segregation, IoT integration, and automated sorting systems that reduce landfill waste and improve efficiency.
</motion.p>

<motion.div

initial={{opacity:0}}

animate={{opacity:1}}

transition={{delay:1}}

>

<a href="#wss">

<button>

Explore Solution

</button>

</a>

</motion.div>

</div>

<div className="scroll">

Scroll ↓

</div>

</section>

)

}

export default Hero;