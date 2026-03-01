import React from 'react';
import heroImg from '../assets/hero.png';

const Hero = () => {
    return (
        <section className="hero-section">
            <img src={heroImg} alt="Bank of America" className="hero-image" />
        </section>
    );
};

export default Hero;
