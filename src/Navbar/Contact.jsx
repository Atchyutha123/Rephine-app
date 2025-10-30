import React from 'react';
import "./Contact.css";
import ContactPart1 from '../ContactPart1';
import ContactPart2 from '../ContactPart2';
import ContactPart3 from '../ContactPart3';
import HomePart5 from '../HomePart5';

const Contact = () => {
  return (
    <div>
      <div className='contact-1'>
        <div className="contact-1-2">
          <div className='contact-1-3'>
            <div className='contact-1-4'>
              <span>Get In Touch</span>
            </div>
            <div className='contact-1-5'>
              <h1>
                <span className='contactspan'>We're Here to</span> <br />
                <span>Help</span>
              </h1>
              <p>Have a question or need a consultation? Reach out to our team of experts. We're ready to assist you on your compliance journey.</p>
            </div>
          </div>
        </div>
      </div>

      <ContactPart1 />
      <ContactPart2 />
      <ContactPart3 />
      <HomePart5 />
    </div>
  )
}

export default Contact