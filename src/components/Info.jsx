import React from 'react';
import {useGSAP} from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);



function Info() {

    useGSAP(() => {

        let tween = gsap.timeline({

            scrollTrigger: {
                trigger: '#brand',
                start: 'top center',
                end: 'bottom top',
                scrub: true,
                pin: true,
            }
        });

        tween.fromTo('.brand', {
            scale: 4,
            opacity: 0,
        }, {
            opacity: 1,

            scale: 1,
            ease: 'power1.inOut'
        });

    }, []);


    return (
        <section className="scale-[200vh]">
            <div>
                <h1 id="brand" className="brand flex text-center text-[10vw] font-bold text-white leading-none blossom-text ">Let us introduce you our new brand</h1>
            </div>

        </section>

    );
}

export default Info;