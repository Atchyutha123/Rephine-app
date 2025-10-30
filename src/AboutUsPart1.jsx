import React from 'react';
import "./AboutUsPart.css"
import { FaCalendarAlt, FaGlobe, FaCheckCircle, FaAward } from "react-icons/fa";

const AboutUsPart1 = () => {
  return (
    <div>
        <div className='aboutuspart1-1'>
            <div className='aboutuspart1-1-2'>
                <span className='aboutuspart1-1-3'>Our Journey</span>
                <h1>Our <span>Story</span></h1>
                <p>Founded in 2010, PharmaCompliance began with a vision to bridge the gap between regulatory requirements and practical implementation.</p>
            </div>
        </div>
        
        <div className="timeline-container">

            <div className="timeline-item">
                <div className="timeline-left">
                    <div className="timeline-year">2010</div>
                    <div className="timeline-content">
                        <h3>Founding of PharmaCompliance</h3>
                        <p>Established in San Francisco</p>
                    </div>
                </div>
                <div className="timeline-center">
                    <div className="timeline-icon">
                        <FaCalendarAlt />
                    </div>
                    <div className="timeline-line"></div>
                </div>
            </div>

            <div className="timeline-item">
                <div className="timeline-left">
                    <div className="timeline-year">2014</div>
                    <div className="timeline-content">
                        <h3>Expansion into Europe</h3>
                        <p>Opened first European office in London</p>
                    </div>
                </div>
                <div className="timeline-center">
                    <div className="timeline-icon">
                        <FaGlobe />
                    </div>
                    <div className="timeline-line"></div>
                </div>
            </div>

            <div className="timeline-item">
                <div className="timeline-left">
                <div className="timeline-year">2018</div>
                    <div className="timeline-content">
                        <h3>Launch of Advanced Auditing</h3>
                        <p>Enhanced service offerings</p>
                    </div>
                </div>
                <div className="timeline-center">
                    <div className="timeline-icon">
                        <FaCheckCircle />
                    </div>
                    <div className="timeline-line"></div>
                </div>
            </div>

            <div className="timeline-item">
                <div className="timeline-left">
                <div className="timeline-year">2023</div>
                    <div className="timeline-content">
                        <h3>Global Recognition Award</h3>
                        <p>Awarded for excellence in compliance</p>
                    </div>
                </div>
                <div className="timeline-center">
                    <div className="timeline-icon">
                        <FaAward />
                    </div>
                </div>
            </div>
            
        </div>    
    </div>
  )
}

export default AboutUsPart1