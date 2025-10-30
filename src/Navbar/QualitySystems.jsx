import React from 'react'
import quality from "../../public/quality.jpg";
import "./QualitySystems.css";
import QualitySystemPart1 from '../QualitySystemPart1';
import QualitySystemPart2 from '../QualitySystemPart2';
import GmpAuditsPart5 from '../GmpAuditsPart5';
import GmpAuditsPart6 from '../GmpAuditsPart6';
import GmpAuditsPart7 from '../GmpAuditsPart7';
import HomePart5 from '../HomePart5';

const QualitySystems = () => {
  return (
    <div>
      <div className='quality-1'>
        <div className="quality-1-2">
          <div className='quality-1-3'>
            <div className='quality-1-4'>
              <span>Quality Excellence</span>
            </div>
            <div className='quality-1-5'>
              <h1>
                <span className='qualityspan'>Quality Systems</span><br />
                <span>& Confidentiality</span><br />
              </h1>
              <p>Our comprehensive quality systems and confidentiality solutions help pharmaceutical companies maintain the highest standards of quality and protect sensitive information.</p>
            </div>
            <div className='quality-1-6'>
              <div className='quality-1-7'>
                <button>Request Consultation</button>
              </div>
              <div className='quality-1-8'>
                <button>Downlodad Browser</button>
              </div>
            </div>
          </div>
        <div className='right-5'>
          <div className='quality-5'>
            <img src={quality} />
          </div>
        </div>
      </div>
    </div>
    <QualitySystemPart1 />
    <QualitySystemPart2 />
    <GmpAuditsPart5 />
    <GmpAuditsPart6 />
    <GmpAuditsPart7 />
    <HomePart5 />
    </div>
  )
}

export default QualitySystems