import React from 'react'
import "./GmpAuditsPart1.css";
import { CiGlobe } from "react-icons/ci";

const GmpAuditsPart1 = () => {
  return (
    <div>
        <div className='gmp'>
            <div className='gmppart1'>
                <div className='gmppart1-1-2'>
                    <span>Our Experts</span>
                </div>
                <div className='gmppart1-1-3'>
                    <h1>Meet Our <span>Team</span></h1>
                    <p>The talented professionals behind our success.</p>
                </div>
            </div>

            <div  className='gmppart-2'>
                <div className='gmppart-2-1'>
                    <div className='gmppart-2-2'>
                        <span><CiGlobe /></span>
                    </div>
                    <div>
                        <p>EU GMP</p>
                    </div>
                </div>

                <div className='gmppart-2-1'>
                    <div className='gmppart-2-2'>
                        <span><CiGlobe /></span>
                    </div>
                    <div>
                        <p>ICH Q7</p>
                    </div>
                </div>

                <div className='gmppart-2-1'>
                    <div className='gmppart-2-2'>
                        <span><CiGlobe /></span>
                    </div>
                    <div>
                        <p>21 CFR 210/211</p>
                    </div>
                </div>

                <div className='gmppart-2-1'>
                    <div className='gmppart-2-2'>
                        <span><CiGlobe /></span>
                    </div>
                    <div>
                        <p>ISO Standards</p>
                    </div>
                </div>

                <div className='gmppart-2-1'>
                    <div className='gmppart-2-2'>
                        <span><CiGlobe /></span>
                    </div>
                    <div>
                        <p>WHO GMP</p>
                    </div>
                </div>

                <div className='gmppart-2-1'>
                    <div className='gmppart-2-2'>
                        <span><CiGlobe /></span>
                    </div>
                    <div>
                        <p>Custom Standards</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default GmpAuditsPart1