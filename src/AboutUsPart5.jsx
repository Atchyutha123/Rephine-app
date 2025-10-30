import React from 'react';
import "./AboutUsPart5.css";
import { MdOutlineStarPurple500 } from "react-icons/md";
import { FaQuoteRight } from "react-icons/fa";
import about7 from "../public/about6.jpg";
import about8 from "../public/about7.jpg";
import about9 from "../public/about8.jpg";

const AboutUsPart5 = () => {
  return (
    <div>
        <div className='aboutuspart5-1'>
            <div className='part5'>
                <div className='aboutuspart5-1-2'>
                    <span>Client Feedback</span>
                </div>
                <div className='aboutuspart5-1-3'>
                    <h1>What Our <span>Clients Say</span></h1>
                    <p>Don't just take our word for it. See what leading professionals have to say about our partnership.</p>
                </div>
            </div>

            <div>
                <div className='aboutuspart5-2'>
                    <div className='aboutpart5-2-1'>
                        <div className='aboutpart5-2-2'>
                            <span><FaQuoteRight /></span>
                        </div>
                        <div className='aboutpart5-2-3'>
                            <p>"PharmaCompliance's expertise was instrumental in our successful FDA inspection. Their guidance and support were invaluable."</p>
                        </div>
                        <div className='aboutpart5-2-4'>
                            <div className='aboutpart5-2-5'>
                                <img src={about7} />
                            </div>
                            <div className='aboutpart5-2-6'>
                                <h4>Sarah Lee</h4>
                                <p>Quality Assurance Manager, BioCorp</p>
                            </div>
                        </div>
                        <div className='aboutpart5-2-7'>
                            <MdOutlineStarPurple500 />
                            <MdOutlineStarPurple500 />
                            <MdOutlineStarPurple500 />
                            <MdOutlineStarPurple500 />
                            <MdOutlineStarPurple500 />
                        </div>
                    </div>
                    
                    <div className='aboutpart5-2-1'>
                        <div className='aboutpart5-2-2'>
                            <span><FaQuoteRight /></span>
                        </div>
                        <div className='aboutpart5-2-3'>
                            <p>"We highly recommend PharmaCompliance for their thorough audits and practical solutions. They truly understand the challenges of our industry."</p>
                        </div>
                        <div className='aboutpart5-2-4'>
                            <div className='aboutpart5-2-5'>
                                <img src={about8} />
                            </div>
                            <div className='aboutpart5-2-6'>
                                <h4>Michael Chen</h4>
                                <p>Operations Director, MedTech Solutions</p>
                            </div>
                        </div>
                        <div className='aboutpart5-2-7'>
                            <MdOutlineStarPurple500 />
                            <MdOutlineStarPurple500 />
                            <MdOutlineStarPurple500 />
                            <MdOutlineStarPurple500 />
                            <MdOutlineStarPurple500 />
                        </div>
                    </div>

                    <div className='aboutpart5-2-1'>
                        <div className='aboutpart5-2-2'>
                            <span><FaQuoteRight /></span>
                        </div>
                        <div className='aboutpart5-2-3'>
                            <p>"The regulatory training programs provided by PharmaCompliance have significantly enhanced our team's knowledge and capabilities."</p>
                        </div>
                        <div className='aboutpart5-2-4'>
                            <div className='aboutpart5-2-5'>
                                <img src={about9} />
                            </div>
                            <div className='aboutpart5-2-6'>
                                <h4>Olivia Green</h4>
                                <p>Compliance Officer, InnovaPharma</p>
                            </div>
                        </div>
                        <div className='aboutpart5-2-7'>
                            <MdOutlineStarPurple500 />
                            <MdOutlineStarPurple500 />
                            <MdOutlineStarPurple500 />
                            <MdOutlineStarPurple500 />
                            <MdOutlineStarPurple500 />
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div className='homepart5-1'>
            <div className='homepart5-2'>
                <div className='homepart5-3'>
                    <h2>Ready to Partner With Us?</h2>
                    <p>Contact us today to discuss your GMP auditing and regulatory needs. Let's work together to achieve compliance excellence.</p>
                </div>
                <div className='homepart5-4'>
                    <button>Get In Touch</button>
                </div>
            </div>
        </div>

    </div>
  )
}

export default AboutUsPart5