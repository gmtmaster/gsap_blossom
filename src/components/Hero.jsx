import React, {useRef} from 'react';
import {useGSAP} from "@gsap/react";
import { SplitText } from "gsap/all";
import {gsap} from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {useMediaQuery} from "react-responsive";

gsap.registerPlugin(ScrollTrigger);

function Hero(props) {
    const videoRef = useRef(null);
    const isMobile = useMediaQuery({maxWidth: 767});

    useGSAP(()=> {

        const heroSplit = new SplitText('.title', { type: 'chars, words'});
        const paragraphSplit = new SplitText('.subtitle', { type: 'lines'});

        heroSplit.chars.forEach((char) => char.classList.add('text-gradient'));

        gsap.from(heroSplit.chars, {
            yPercent: 100,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.06
        });

        gsap.from(paragraphSplit.lines, {
            opacity: 0,
            yPercent: 100,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.06,
            delay: 1,
        });

        gsap.timeline({
            scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true,
            }
        })
            .to('.right-leaf', {y: 200}, 0)
            .to('.left-leaf', {y: -200}, 0)

        const startValue = isMobile ? 'top 50%' : 'bottom 90%';
        const endValue = isMobile ? '120% top' : 'bottom 10%';

        const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: 'video',
                        start: startValue,
                        end: endValue,
                        scrub: true,
                        pin: true,
                        markers: false,
                    }
                });

            videoRef.current.onloadedmetadata = () => {
               tl.to(videoRef.current, {
                    currentTime: videoRef.current.duration
                })
            };

        const hero2Split = new SplitText('.blossom', { type: 'chars' });

// Timeline for scroll-scrubbed stagger animation
        gsap.timeline({
            scrollTrigger: {
                trigger: '#blossom-reveal',  // parent section
                start: 'top bottom',
                end: 'top top',
                scrub: true,                 // ← key to scrub with scroll
                pin: true,
                markers: false
            }
        })
            .from(hero2Split.chars, {
                yPercent: 100,
                opacity: 0,
                ease: 'power2.out',
                stagger: {
                    each: 0.1,
                    ease: 'none'
                }
            });



    }, []);

    return (
        <>
        <section id="hero" className="">
            <h1 className="title">BLOSSOM</h1>

            <img
                src="/images/hero-left-leaf.png"
                alt="left-leaf"
                className="left-leaf"
            />
            <img
                src="/images/hero-right-leaf.png"
                alt="right-leaf"
                className="right-leaf"
            />

            <div className="body">
                <div className="content">
                    <div className="space-y-5 hidden md:block">
                        <p>Fresh. Floral. Fearless.</p>
                        <p className="subtitle">
                            Blossom Into<br /> Every Sip
                        </p>
                    </div>

                    <div className="view-cocktails">
                        <p className="subtitle">
                            Each cocktail tells a story of blooming flavors — carefully crafted, beautifully balanced, and bursting with seasonal inspiration. Taste the artistry in every pour.
                        </p>
                        <a href="#cocktails">Explore Creations</a>
                    </div>
                </div>
            </div>

        </section>

            <div className="video absolute inset-0">
                <video  ref={videoRef}
                        src="/videos/output_tree.mp4"
                        muted
                        playsInline
                        preload="auto"
                />
            </div>

            {/* Big foreground text */}
            <div id="blossom-reveal" className="flex items-center justify-center h-screen pointer-events-none">
                <h2 className="text-[20vw] font-bold text-white leading-none blossom-text">
                    BLOSSOM
                </h2>
            </div>

            {/* Canvas or final section where it should settle */}
            <section id="canvas" className="h-screen bg-white flex items-center justify-center">
                <h3 className="text-4xl font-semibold text-black">Welcome to the Canvas</h3>
            </section>
        </>
    );
}

export default Hero;