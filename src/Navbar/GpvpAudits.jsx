import React from 'react';
import "./GpvpAudits.css";
import gpvp from "../../public/gpvp.jpg"
import GpvpAuditsPart1 from '../GpvpAuditsPart1';
import GpvpAuditsPart2 from '../GpvpAuditsPart2';
import GpvpAuditsPart3 from '../GpvpAuditsPart3';
import HomePart5 from '../HomePart5';

const GpvpAudits = () => {
  return (
    <div>
      <div className='gpvp-1'>
        <div className="gpvp-1-2">
          <div className='gpvp-1-3'>
            <div className='gpvp-1-4'>
              <span>PHARMALANE UK</span>
            </div>
            <div className='gpvp-1-5'>
              <h1>
                <span className='gpvpspan'>GpvP Audits</span><br />
                <span>Unwavering</span><br />
                <span>Commitment to Quality</span>
              </h1>
              <p>PHARMALANE UK stands out for its unwavering commitment to quality and excellence in pharmacovigilance. Our commitment to patient safety and regulatory compliance is unbeatable.</p>
            </div>
            <div className='gpvp-1-6'>
              <div className='gpvp-1-7'>
                <button>Contact Us Now</button>
              </div>
              <div className='gpvp-1-8'>
                <button>Learn More</button>
              </div>
            </div>
          </div>
          <div className='right-4'>
            <div className='gpvp-5'>
              <img src={gpvp} />
            </div>
          </div>
        </div>
      </div>

      <div className='gpvp-2'>
        <p>As a part of our dedication to maintaining the highest standards of pharmacovigilance, we conduct thorough Good Pharmacovigilance Practices (GPvP) audit Services for our clients. Our GPvP audit services cover a wide range of activities, including comprehensive evaluations of pharmacovigilance systems and thorough assessments of the site against the regulatory requirements. Drawing on our extensive industry expertise and global expertise, we offer valuable insights that promote ongoing enhancement.</p>
      </div>

      <GpvpAuditsPart1 />
      <GpvpAuditsPart2 />
      <GpvpAuditsPart3 />
      <HomePart5 />
    </div>
  )
}

export default GpvpAudits