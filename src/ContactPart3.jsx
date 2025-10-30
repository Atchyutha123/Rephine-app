import React from 'react';
import "./ContactPart3.css";
import { FiChevronDown } from "react-icons/fi";
import { useState } from 'react';

const ContactPart3 = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };
  return (
    <div>
        <div className='contactpart3'>
            <div className='contactpart3-1'>
                <div className='contactpart3-1-2'>
                    <span>FAQ</span>
                </div>
                <div className='contactpart3-1-3'>
                    <h1>Frequently Asked <span>Questions</span></h1>
                </div>
            </div>
            
            <div className='contactpart3-2'>
                <div className='contactpart3-2-1'>
                    <button className='contactpart3-2-2' onClick={() =>toggleAccordion(1)}>
                        <span>What services do you offer?</span>
                        <FiChevronDown />
                    </button>
                    <div className='contactpart3-2-3' style={{display: activeIndex === 1 ? "block" : "none"}}>
                        <p>We offer a comprehensive range of GxP auditing, regulatory consulting, quality system implementation, and staff training services tailored to the pharmaceutical and biotech industries.</p>
                    </div>
                </div>
            </div>

            <div className='contactpart3-2'>
                <div className='contactpart3-2-1'>
                    <button className='contactpart3-2-2' onClick={() =>toggleAccordion(2)}>
                        <span>How can I request a consultation?</span>
                        <FiChevronDown />
                    </button>
                    <div className='contactpart3-2-3' style={{display: activeIndex === 2 ? "block" : "none"}}>
                        <p>You can request a consultation by filling out the contact form below, calling us directly, or emailing our team. We'll get back to you within 24 hours to schedule a meeting.</p>
                    </div>
                </div>
            </div>

            <div className='contactpart3-2'>
                <div className='contactpart3-2-1'>
                    <button className='contactpart3-2-2' onClick={() =>toggleAccordion(3)}>
                        <span>Do you serve international clients?</span>
                        <FiChevronDown />
                    </button>
                    <div className='contactpart3-2-3' style={{display: activeIndex === 3 ? "block" : "none"}}>
                        <p>Absolutely. We have a proven track record of serving clients in over 40 countries, with expertise in various international regulatory standards including FDA, EMA, and more.</p>
                    </div>
                </div>
            </div>

        </div>
    </div>
  )
}

export default ContactPart3