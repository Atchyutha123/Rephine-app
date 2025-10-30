import React from 'react';
import "./GcpAudits.css";
import gcp1 from "../../public/gcp.jpeg";
import GcpAuditsPart1 from '../GcpAuditsPart1';
import GcpAuditsPart2 from '../GcpAuditsPart2';
import GmpAuditsPart3 from '../GmpAuditsPart3';
import GmpAuditsPart4 from '../GmpAuditsPart4';
import GmpAuditsPart5 from '../GmpAuditsPart5';
import GmpAuditsPart6 from '../GmpAuditsPart6';
import GmpAuditsPart7 from '../GmpAuditsPart7';

const GcpAudits = () => {
  return (
    <div>
      <div className='gcp-1'>
        <div className="gcp-1-2">
          <div className='gcp-1-3'>
            <div className='gcp-1-4'>
              <span>PHARMALANE UK</span>
            </div>
            <div className='gcp-1-5'>
              <h1>
                <span className='gcpspan'>GCP Audits</span><br />
                <span>Ensuring Clinical Trial</span><br />
                <span>Integrity</span>
              </h1>
              <p>Our highly experienced, trained, and competent GCP auditors conduct comprehensive GCP auditing services across various therapeutic areas, complying with international and national regulations.</p>
            </div>
            <div className='gcp-1-6'>
              <div className='gcp-1-7'>
                <button>Request Consultation</button>
              </div>
              <div className='gcp-1-8'>
                <button>Downlodad Browser</button>
              </div>
            </div>
          </div>
          <div className='right-3'>
            <div className='gcp-5'>
              <img src={gcp1} />
            </div>
          </div>
        </div>
      </div>

      <GcpAuditsPart1 />
      <GcpAuditsPart2 />
      <GmpAuditsPart3 />
      <GmpAuditsPart4 />
      <GmpAuditsPart5 />
      <GmpAuditsPart6 />
      <GmpAuditsPart7 />
    </div>
  )
}

export default GcpAudits