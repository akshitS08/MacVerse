import { useEffect, useRef } from "react";

const Hero = () => {

    const videoRef = useRef();

    useEffect(() => {
        if(videoRef.current) videoRef.current.playbackRate = 2;
    }, []);

  return (
    <section id="hero">
        <div>
            <h1>MacVerse</h1>
            <img src="title.png" alt="MacVerse Title" />
        </div>
        
        <video ref={videoRef} src="/videos/hero.mp4" autoPlay muted playsInline />
    </section>
  )
}

export default Hero