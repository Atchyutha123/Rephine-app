import React from 'react'
import "./GmpAuditsPart7.css";
import gmppart7 from "../public/about10.jpg";

const GmpAuditsPart7 = () => {
  return (
    <div>
        <div className='gmppart7'>
            <div className='gmppart7-1'>
                <div className='gmppart7-1-2'>
                    <span>Gallery</span>
                </div>
                <div className='gmppart7-1-3'>
                    <h1>Our <span>Work</span> in Action</h1>
                    <p>See how we've helped companies achieve manufacturing compliance excellence.</p>
                </div>
            </div>
            <div>
                <div className='gmppart7-2'>
                    <img src={gmppart7} />
                </div>
            </div>
        </div>
    </div>
  )
}

export default GmpAuditsPart7