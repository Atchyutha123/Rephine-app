import React from 'react'
import "./QualitySystemPart1.css";
import { IoDocumentTextOutline } from "react-icons/io5";
import { FaSignal } from "react-icons/fa6";
import { HiDocumentCheck } from "react-icons/hi2";
import { CiDatabase } from "react-icons/ci";
import { IoShieldOutline } from "react-icons/io5";
import { BsGraphUpArrow } from "react-icons/bs";

const QualitySystemPart1 = () => {
  return (
    <div>
        <div className='qualitypart1'>
            <div className='qualitypart1-1'>
                <div className='qualitypart1-1-2'>
                    <span>Quality Systems</span>
                </div>
                <div className='qualitypart1-1-3'>
                    <h1>Building <span>Robust Quality</span>Systems</h1>
                    <p>Our quality system implementation services ensure your pharmaceutical operations meet the highest industry standards and regulatory requirements.</p>
                </div>
            </div>

            <div className='qualityPart1-2'>
                <div className='qualitypart1-2-1'>
                    <div className='qualitypart1-2-2'>
                        <IoDocumentTextOutline />
                    </div>
                    <div className='qualitypart1-2-3'>
                        <h3>QMS Implementation</h3>
                    </div>
                    <div className='qualitypart1-2-4'>
                        <p>Design and implementation of comprehensive Quality Management Systems tailored to your specific operational needs.</p>
                    </div>
                </div>

                <div className='qualitypart1-2-1'>
                    <div className='qualitypart1-2-2'>
                        <FaSignal />
                    </div>
                    <div className='qualitypart1-2-3'>
                        <h3>CAPA Management</h3>
                    </div>
                    <div className='qualitypart1-2-4'>
                        <p>Effective CAPA systems for tracking, investigating, and resolving quality issues.</p>
                    </div>
                </div>

                <div className='qualitypart1-2-1'>
                    <div className='qualitypart1-2-2'>
                        <HiDocumentCheck />
                    </div>
                    <div className='qualitypart1-2-3'>
                        <h3>Document Control Systems</h3>
                    </div>
                    <div className='qualitypart1-2-4'>
                        <p>Structured systems for creating, reviewing, and maintaining all essential GxP documentation.</p>
                    </div>
                </div>

                <div className='qualitypart1-2-1'>
                    <div className='qualitypart1-2-2'>
                        <CiDatabase />
                    </div>
                    <div className='qualitypart1-2-3'>
                        <h3>Quality Risk Management</h3>
                    </div>
                    <div className='qualitypart1-2-4'>
                        <p>Systems for identifying, assessing, and mitigating quality-related risks.</p>
                    </div>
                </div>

                <div className='qualitypart1-2-1'>
                    <div className='qualitypart1-2-2'>
                        <IoShieldOutline />
                    </div>
                    <div className='qualitypart1-2-3'>
                        <h3>Validation Protocols</h3>
                    </div>
                    <div className='qualitypart1-2-4'>
                        <p>Comprehensive validation protocols for equipment, processes, and analytical methods.</p>
                    </div>
                </div>

                <div className='qualitypart1-2-1'>
                    <div className='qualitypart1-2-2'>
                        <BsGraphUpArrow />
                    </div>
                    <div className='qualitypart1-2-3'>
                        <h3>Continuous Improvement</h3>
                    </div>
                    <div className='qualitypart1-2-4'>
                        <p>Systems for ongoing monitoring and enhancement of quality processes.</p>
                    </div>
                </div>


            </div>
        </div>
    </div>
  )
}

export default QualitySystemPart1