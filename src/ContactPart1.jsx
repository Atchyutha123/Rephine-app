import React from 'react'
import { PiTelegramLogoLight } from "react-icons/pi";
import { MdOutlineMail } from "react-icons/md";
import { CiClock2 } from "react-icons/ci";
import { IoCallOutline } from "react-icons/io5";
import { IoLocationOutline } from "react-icons/io5";
import "./ContactPart1.css";

const ContactPart1 = () => {
  return (
    <div>
        <div className='contactpart1'>
            <div className='contactpart1-1'>
                <div className='contactpart1-1-2'>
                    <p>Send us a <span>Message</span></p>
                </div>
                <div className='contact1-1-3'>
                    <form>
                        <div className='contactpart1-1-4'>
                            <div className='contactpart1-1-5'>
                                <label>Your Name</label>
                                <input type="text" />
                            </div>
                            <div className='contactpart1-1-5'>
                                <label>Your Email</label>
                                <input type="email" name="" id="" />
                            </div>
                        </div>
                        <div className='contactpart1-1-6'>
                            <label>Subject</label>
                            <input type="text" />
                        </div>
                        <div className='contactpart1-1-7'>
                            <label>Message</label>
                            <input type="text" />
                        </div>
                        <div className='contactpart1-1-8'>
                            <button><span><PiTelegramLogoLight /> Send Message</span></button>
                        </div>
                    </form>
                </div>
            </div>
            <div className='contactpart1-2'>
                <div className='contactpart1-2-1'>
                    <p>Contact Information</p>
                </div>
                <div className='contactpart1-2-2'>
                    <div className='contactpart1-2-3'>
                        <span><MdOutlineMail /></span>
                    </div>
                    <div className='contactpart1-2-4'>
                        <p>Email Us</p>
                        <h3>info@pharmacompliance.com</h3>
                    </div>
                </div>
                <div className='contactpart1-2-2'>
                    <div className='contactpart1-2-3'>
                        <span><IoCallOutline /></span>
                    </div>
                    <div className='contactpart1-2-4'>
                        <p>Call Us</p>
                        <h3>+15551234567</h3>
                    </div>
                </div>
                <div className='contactpart1-2-2'>
                    <div className='contactpart1-2-3'>
                        <span><IoLocationOutline /></span>
                    </div>
                    <div className='contactpart1-2-4'>
                        <p>Visit Us</p>
                        <h3>123 Compliance Ave, San Francisco, CA94105</h3>
                    </div>
                </div>

                <div className='contactpart1-3'>
                    <div className='contactpart1-3-1'>
                        <p><span><CiClock2 /></span> Business Hours</p>
                    </div>
                    <div className='contactpart1-3-2'>
                        <p>Monday - Friday: 9:00 AM - 6:00 PM PST</p>
                        <p>Saturday - Sunday: Closed</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ContactPart1