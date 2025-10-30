import React from 'react'
import "./GpvpAuditsPart3.css";
import gpvp1 from "../public/gpvp1.jpg"

const GpvpAuditsPart3 = () => {
  return (
    <div>
        <div className='gpvppart3'>
            <div className='gpvppart3-1'>
                <div className='gpvppart3-1-2'>
                    <span>Why Choose Us</span>
                </div>
                <div className='gpvppart3-1-3'>
                    <h1>Our <span>Commitment</span> to Excellence</h1>
                    <p>Our team of experienced professionals is dedicated to conducting rigorous audits that surpass industry standards.</p>
                </div>
            </div>

            <div>
                <div className='gpvppart3-2'>
                    <img src={gpvp1} />
                </div>
            </div>
        </div>
    </div>
  )
}

export default GpvpAuditsPart3