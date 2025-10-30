import React from 'react';
import gmp from "../../public/gmp.jpg";
import "./GmpAudits.css";
import GmpAuditsPart1 from '../GmpAuditsPart1';
import GmpAuditsPart2 from '../GmpAuditsPart2';
import GmpAuditsPart3 from '../GmpAuditsPart3';
import GmpAuditsPart4 from '../GmpAuditsPart4';
import GmpAuditsPart5 from '../GmpAuditsPart5';
import GmpAuditsPart6 from '../GmpAuditsPart6';
import HomePart5 from '../HomePart5';
import GmpAuditsPart7 from '../GmpAuditsPart7';

const GmpAudits = () => {
  return (
    <div>
      <div className='gmp-1'>
        <div className="gmp-1-2">
          <div className='gmp-1-3'>
            <div className='gmp-1-4'>
              <span>Global GMP Auditing Services</span>
            </div>
            <div className='gmp-1-5'>
              <h1>
                <span className='gmpspan'>GMP Audits</span><br />
                <span>Worldwide Compliance</span><br />
                <span>Excellence</span>
              </h1>
              <p>We conduct high standards of GMP audits across the globe as per different regulatory standards (EU GMP, ICH Q7, 21 CFR 210/211, ISO etc.) with detailed, top-quality reports accepted globally by regulators.</p>
            </div>
            <div className='gmp-1-6'>
              <div className='gmp-1-7'>
                <button>Request Consultation</button>
              </div>
              <div className='gmp-1-8'>
                <button>Downlodad Browser</button>
              </div>
            </div>
          </div>
          <div className='right-1'>
            <div className='gmp-5'>
              <img src={gmp} />
            </div>
          </div>
        </div>
      </div>

      <GmpAuditsPart1 />
      <GmpAuditsPart2 />
      <GmpAuditsPart3 />
      <GmpAuditsPart4 />
      <GmpAuditsPart5 />
      <GmpAuditsPart6 />
      <GmpAuditsPart7 />
      <HomePart5 />
    </div>
  )
}

export default GmpAudits