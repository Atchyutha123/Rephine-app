import React from 'react';
import "./GpvpAuditsPart2.css";
import { LuAward } from "react-icons/lu";
import { BsGraphUpArrow } from "react-icons/bs";
import { IoShieldOutline } from "react-icons/io5";
import { FiUsers } from "react-icons/fi";
import { FaSignal } from "react-icons/fa6";
import { GoLightBulb } from "react-icons/go";

const GpvpAuditsPart2 = () => {
  return (
    <div>
        <div className='gpvppart2'>
            <div className='gpvpart2-1'>
                <div className='gpvppart2-1-2'>
                    <span>Why Choose Us</span>
                </div>
                <div className='gpvppart2-1-3'>
                    <h1>Our <span>Commitment</span> to Excellence</h1>
                    <p>Our team of experienced professionals is dedicated to conducting rigorous audits that surpass industry standards.</p>
                </div>
            </div>

            <div className='gpvppart2-2'>
                <div className='gpvppart2-2-1'>
                    <div className='gpvppart2-2-2'>
                        <div className='gpvppart2-2-3'>
                            <LuAward />
                        </div>
                        <div className='gpvppart2-2-4'>
                            <h3>Unbeatable Commitment</h3>
                        </div>
                    </div>
                    <p>Our commitment to patient safety and regulatory compliance is unbeatable.</p>
                </div>

                <div className='gpvppart2-2-1'>
                    <div className='gpvppart2-2-2'>
                        <div className='gpvppart2-2-3'>
                            <BsGraphUpArrow />
                        </div>
                        <div className='gpvppart2-2-4'>
                            <h3>Ongoing Enhancement</h3>
                        </div>
                    </div>
                    <p>We offer valuable insights that promote ongoing enhancement of your pharmacovigilance systems.</p>
                </div>

                <div className='gpvppart2-2-1'>
                    <div className='gpvppart2-2-2'>
                        <div className='gpvppart2-2-3'>
                            <IoShieldOutline />
                        </div>
                        <div className='gpvppart2-2-4'>
                            <h3>Resilient Systems</h3>
                        </div>
                    </div>
                    <p>Ensuring that our clients' pharmacovigilance systems are both resilient and effective.</p>
                </div>

                <div className='gpvppart2-2-1'>
                    <div className='gpvppart2-2-2'>
                        <div className='gpvppart2-2-3'>
                            <FiUsers />
                        </div>
                        <div className='gpvppart2-2-4'>
                            <h3>Experienced Professionals</h3>
                        </div>
                    </div>
                    <p>Our team of experienced professionals is dedicated to conducting rigorous audits.</p>
                </div>

                <div className='gpvppart2-2-1'>
                    <div className='gpvppart2-2-2'>
                        <div className='gpvppart2-2-3'>
                            <FaSignal />
                        </div>
                        <div className='gpvppart2-2-4'>
                            <h3>Industry Standards</h3>
                        </div>
                    </div>
                    <p>Our audits surpass industry standards, ensuring the highest quality.</p>
                </div>

                <div className='gpvppart2-2-1'>
                    <div className='gpvppart2-2-2'>
                        <div className='gpvppart2-2-3'>
                            <GoLightBulb />
                        </div>
                        <div className='gpvppart2-2-4'>
                            <h3>Global Expertise</h3>
                        </div>
                    </div>
                    <p>Drawing on our extensive industry expertise and global expertise to deliver value.</p>
                </div>


            </div>
        </div>
    </div>
  )
}

export default GpvpAuditsPart2