import React from 'react';
import { IoLocationOutline } from "react-icons/io5";
import "./ContactPart2.css";

const ContactPart2 = () => {
  return (
    <div>
        <div className='contactpart2'>
            <div className='contactpart2-2'>
                <span><IoLocationOutline /></span>
            </div>
            <div className='contactpart2-2-1'>
                <h3>Interactive Map</h3>
            </div>
            <div className='contactpart2-2-2'>
                <p>123 Compliance Ave, San Francisco, CA 94105</p>
            </div>
        </div>
    </div>
  )
}

export default ContactPart2