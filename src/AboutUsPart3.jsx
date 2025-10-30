import React from 'react';
import "./AboutUsPart3.css";
import { IoShieldOutline } from "react-icons/io5";
import { FiUsers } from "react-icons/fi";
import { IoBulbOutline } from "react-icons/io5";
import { FaHandshake } from "react-icons/fa6";
import { FaAward } from "react-icons/fa";
import { MdCrisisAlert } from "react-icons/md";

const AboutUsPart3 = () => {
  return (
    <div>
        <div className='aboutuspart3-1'>
            <div className='aboutuspart3-1-2'>
                <span>Our Principles</span>
            </div>
            <div className='aboutuspart3-1-3'>
                <h1>Core <span>Values</span></h1>
                <p>The principles that guide our work and define our culture.</p>
            </div>
        </div>
        <div className='aboutuspart3-2'>
            <div className='aboutuspart3-2-1'>
                <div className='aboutuspart3-2-2'>
                    <div className='aboutuspart3-2-3'>
                        <IoShieldOutline />
                    </div>
                    <div className='aboutuspart3-2-4'>
                        <h4>Integrity</h4>
                        <p>We uphold the highest ethical standards in all our interactions.</p>
                    </div>
                </div>

                <div className='aboutuspart3-2-2'>
                    <div className='aboutuspart3-2-3'>
                        <FiUsers />
                    </div>
                    <div className='aboutuspart3-2-4'>
                        <h4>Collaboration</h4>
                        <p>We work together with our clients and partners to achieve shared goals.</p>
                    </div>
                </div>

                <div className='aboutuspart3-2-2'>
                    <div className='aboutuspart3-2-3'>
                        <IoBulbOutline />
                    </div>
                    <div className='aboutuspart3-2-4'>
                        <h4>Innovation</h4>
                        <p>We embrace new ideas and continuously seek better solutions.</p>
                    </div>
                </div>

                <div className='aboutuspart3-2-2'>
                    <div className='aboutuspart3-2-3'>
                        <FaHandshake />
                    </div>
                    <div className='aboutuspart3-2-4'>
                        <h4>Client Focus</h4>
                        <p>We are dedicated to understanding and meeting our clients' unique needs.</p>
                    </div>
                </div>

                <div className='aboutuspart3-2-2'>
                    <div className='aboutuspart3-2-3'>
                        <FaAward />
                    </div>
                    <div className='aboutuspart3-2-4'>
                        <h4>Expertise</h4>
                        <p>We are a team of seasoned professionals with deep industry knowledge.</p>
                    </div>
                </div>

                <div className='aboutuspart3-2-2'>
                    <div className='aboutuspart3-2-3'>
                        <MdCrisisAlert />
                    </div>
                    <div className='aboutuspart3-2-4'>
                        <h4>Quality</h4>
                        <p>We are committed to the highest quality in everything we do.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AboutUsPart3