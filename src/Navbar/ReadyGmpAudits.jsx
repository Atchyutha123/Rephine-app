import React from 'react';
import "./ReadyGmpAudits.css";
import ready from "../../public/ready1.jpg"
import ReadyGmpAuditsPart1 from '../ReadyGmpAuditsPart1';
import ReadyGmpPart2 from '../ReadyGmpPart2';
import GmpAuditsPart4 from '../GmpAuditsPart4';
import ReadygmpPart3 from '../ReadygmpPart3';
import ReadyGmpPart4 from '../ReadyGmpPart4';
import HomePart5 from '../HomePart5';

const ReadyGmpAudits = () => {
  return (
    <div>
      <div className='readygmp-1'>
        <div className="readygmp-1-2">
          <div className='readygmp-1-3'>
            <div className='readygmp-1-4'>
              <span>Documentation Excellence</span>
            </div>
            <div className='readygmp-1-5'>
              <h1>
                <span className='readygmpspan'>GMP Audit Reports</span><br />
                <span>Ready Reports Library</span><br />
                <span></span>
              </h1>
              <p>Access our extensive library of over 600 ready GMP audit reports at cost-effective rates, eliminating the hassles of conducting new audits.</p>
            </div>
            <div className='readygmp-1-6'>
              <div className='readygmp-1-7'>
                <button>Access Report Library</button>
              </div>
              <div className='readygmp-1-8'>
                <button>Request Consulting</button>
              </div>
            </div>
          </div>
          <div className='right-2'>
            <div className='readygmp-5'>
              <img src={ready} />
            </div>
          </div>
        </div>
      </div>

      <ReadyGmpAuditsPart1 />
      <ReadyGmpPart2 />
      <GmpAuditsPart4 />
      <ReadygmpPart3 />
      <ReadyGmpPart4 />
      <HomePart5 />
    </div>
  )
}

export default ReadyGmpAudits