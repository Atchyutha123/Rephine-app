import React from 'react';
import "./ReadyGmpAudits.css";
import ready2 from "../public/ready2.jpg";
import { CiDatabase } from "react-icons/ci";
import { CiStar } from "react-icons/ci";
import { CiGlobe } from "react-icons/ci";
import { CiMail } from "react-icons/ci";

const ReadyGmpAuditsPart1 = () => {
  return (
    <div>
      <div className='readygmppart1'>
        <div className='readygmppart1-1'>
          <div className='readygmppart1-1-2'>
            <span>Audit Reports Library</span>
          </div>
          <div className='readygmppart1-1-3'>
            <h1>Our <span>Ready Reports </span>Collection</h1>
            <p>We provide ready GMP audit reports of different suppliers at cost-effective rates</p>
          </div>
        </div>

        <div className='readygmppart1-2'>
          <div>
            <div className='readygmppart1-2-1'>
              <img src={ready2} />
            </div>
          </div>

          <div className='readygmppart1-2-3'>
            <div className='readygmppart1-2-4'>
              <div className='readygmppart1-2-5'>
                  <CiDatabase />
              </div>
              <div className='readygmppart1-2-6'>
                <h3>Extensive Collection</h3>
                <p>We have over 600 (and increasing monthly) ready valid audit reports of different suppliers available for immediate procurement.</p>
              </div>
            </div>

            <div className='readygmppart1-2-4'>
              <div className='readygmppart1-2-5'>
                <CiStar />
              </div>
              <div className='readygmppart1-2-6'>
                <h3>Expert Quality</h3>
                <p>Audit reports prepared by our Qualified/Certified Lead Auditors are detailed and provide a full overview of suppliers.</p>
              </div>
            </div>

            <div className='readygmppart1-2-4'>
              <div className='readygmppart1-2-5'>
                <CiGlobe />
              </div>
              <div className='readygmppart1-2-6'>
                <h3>Global Acceptance</h3>
                <p>Our reports are well acceptable to regulatory authorities, EU QPs, and pharmaceutical professionals worldwide.</p>
              </div>
            </div>
          </div>
        </div>

        <div className='readygmppart1-3'>
          <div className='readygmppart1-3-1'>
            <p>Click here to access our AUDIT REPORTS LIBRARY to check whether the supplier you want to qualify is already listed there.</p>
          </div>
          <div className='readygmppart1-3-2'>
            <div className='readygmppart1-3-3'>
              <button>Access Report Library</button>
            </div>
            <div className='readygmppart1-3-4'>
              <p><span><CiMail /></span>Or write to us at: audit@pharmalaneuk.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReadyGmpAuditsPart1