import React from 'react';
import "./AboutUsPart4.css";
import aboutp4 from "../public/about1.jpg";
import aboutp1 from "../public/about2.jpg";
import aboutp2 from "../public/about3.jpg";
import aboutp3 from "../public/about4.jpg";
import aboutp5 from "../public/about5.jpg";

const AboutUsPart4 = () => {
  return (
    <div>
        <div className='aboutuspart4-1'>
            <div className='part4'>
                <div className='aboutuspart4-1-2'>
                    <span>Our Experts</span>
                </div>
                <div className='aboutuspart4-1-3'>
                    <h1>Meet Our <span>Team</span></h1>
                    <p>The talented professionals behind our success.</p>
                </div>
            </div>
            <div className='aboutuspart4-2'>
                <div className='aboutuspart4-3'>
                    <div className='aboutuspart4-4'>
                        <img src={aboutp4} />
                    </div>
                    <div className='aboutuspart4-5'>
                        <h4>Dr. Anya Sharma</h4>
                        <p>CEO</p>
                    </div>
                </div>

                <div className='aboutuspart4-3'>
                    <div className='aboutuspart4-4'>
                        <img src={aboutp1} />
                    </div>
                    <div className='aboutuspart4-5'>
                        <h4>Mr. Ben Carter</h4>
                        <p>Head of Auditing</p>
                    </div>
                </div>

                <div className='aboutuspart4-3'>
                    <div className='aboutuspart4-4'>
                        <img src={aboutp2} />
                    </div>
                    <div className='aboutuspart4-5'>
                        <h4>Ms. Chloe Davis</h4>
                        <p>Director of Regulatory Affairs</p>
                    </div>
                </div>

                <div className='aboutuspart4-3'>
                    <div className='aboutuspart4-4'>
                        <img src={aboutp3} />
                    </div>
                    <div className='aboutuspart4-5'>
                        <h4>Mr. David Evans</h4>
                        <p>Senior Consultant</p>
                    </div>
                </div>

                <div className='aboutuspart4-3'>
                    <div className='aboutuspart4-4'>
                        <img src={aboutp5} />
                    </div>
                    <div className='aboutuspart4-5'>
                        <h4>Dr. Emily Foster</h4>
                        <p>Chief Scientific Officer</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AboutUsPart4