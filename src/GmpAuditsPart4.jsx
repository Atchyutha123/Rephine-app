import React from 'react';
import "./GmpAuditsPart4.css";
import { VscGraph } from "react-icons/vsc";
import { IoShieldOutline } from "react-icons/io5";
import { IoDocumentText } from "react-icons/io5";
import { LuTestTube } from "react-icons/lu";
import { BsFileBarGraph } from "react-icons/bs";
import { IoBulbOutline } from "react-icons/io5";

const GmpAuditsPart4 = () => {
  return (
    <div>
        <div className='gmppart4'>
            <div className='gmppart4-1'>
                <div className='gmppart4-1-2'>
                    <span>Key Features</span>
                </div>
                <div className='gmppart4-1-3'>
                    <h1>What We <span>Offer</span></h1>
                    <p>Our comprehensive GMP audit services include:</p>
                </div>
            </div>

            <div className='gmppart4-2'>
                <div className='gmppart4-2-1'>
                    <div className='gmppart4-2-2'>
                        <div className='gmppart4-2-3'>
                            <VscGraph />
                        </div>
                        <div className='gmppart4-2-4'>
                            <h3>Comprehensive facility assessments</h3>
                            <p>Thorough evaluation of manufacturing facilities, equipment, and environmental controls</p>
                        </div>
                    </div>
                </div>

                <div>
                    <div className='gmppart4-2-2'>
                        <div className='gmppart4-2-3'>
                            <IoDocumentText />
                        </div>
                        <div className='gmppart4-2-4'>
                            <h3>Documentation review and validation</h3>
                            <p>Detailed assessment of SOPs, batch records, and quality management documentation</p>
                        </div>
                    </div>
                </div>

                <div>
                    <div className='gmppart4-2-2'>
                        <div className='gmppart4-2-3'>
                            <LuTestTube />
                        </div>
                        <div className='gmppart4-2-4'>
                            <h3>Process validation evaluation</h3>
                            <p>Verification of manufacturing processes to ensure consistent product quality</p>
                        </div>
                    </div>
                </div>

                <div>
                    <div className='gmppart4-2-2'>
                        <div className='gmppart4-2-3'>
                            <BsFileBarGraph />
                        </div>
                        <div className='gmppart4-2-4'>
                            <h3>Quality system gap analysis</h3>
                            <p>Identification of gaps between current practices and regulatory requirements</p>
                        </div>
                    </div>
                </div>

                <div>
                    <div className='gmppart4-2-2'>
                        <div className='gmppart4-2-3'>
                            <IoShieldOutline />   
                        </div>
                        <div className='gmppart4-2-4'>
                            <h3>Regulatory compliance verification</h3>
                            <p>Assessment of compliance with FDA, EMA, and other global regulatory standards</p>
                        </div>
                    </div>
                </div>

                <div>
                    <div className='gmppart4-2-2'>
                        <div className='gmppart4-2-3'>
                            <IoBulbOutline />
                        </div>
                        <div className='gmppart4-2-4'>
                            <h3>Corrective action recommendations</h3>
                            <p>Actionable recommendations to address identified compliance issues</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default GmpAuditsPart4