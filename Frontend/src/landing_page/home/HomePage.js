import React from 'react'
import Awards from './Awards';
import Education from './Education';
import Hero from './Hero';

import Stats from './Stats';
import Pricing from './Pricing';

import Openacccount from '../Openaccount';
import Navbar from '../Navbar';
import Footer from '../footer';


function HomePage() {
    return (
        <>
           <Hero />
           <Awards />
           <Stats />
           <Pricing />
           <Education />
           <Openacccount />
        </>
    );

}

export default HomePage;