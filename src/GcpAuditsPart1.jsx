import React from 'react'
import "./GcpAuditsPart1.css";
import { CiGlobe } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";

const GcpAuditsPart1 = () => {
  return (
    <div>
        <div className='gcppart1'>
            <div className='gcppart1-1'>
                <div className='gcppart1-1-2'>
                    <span>Global Expertise</span>
                </div>
                <div className='gcppart1-1-3'>
                    <h1>Worldwide <span>Presence</span></h1>
                    <p>With a global reach and a focus on key regions, we provide top-notch GCP auditing services.</p>
                </div>
            </div>

            <div className='gcppart1-2'>
                <div className='gcppart1-2-1'>
                    <div className='gcppart1-2-2'>
                        <CiGlobe />
                    </div>
                    <div className='gcppart1-2-3'>
                        <p>EU</p>
                    </div>
                </div>

                <div className='gcppart1-2-1'>
                    <div className='gcppart1-2-2'>
                        <IoLocationOutline />
                    </div>
                    <div className='gcppart1-2-3'>
                        <p>Uk</p>
                    </div>
                </div>

                <div className='gcppart1-2-1'>
                    <div className='gcppart1-2-2'>
                        <IoLocationOutline />
                    </div>
                    <div className='gcppart1-2-3'>
                        <p>USA</p>
                    </div>
                </div>
                
                <div className='gcppart1-2-1'>
                    <div className='gcppart1-2-2'>
                        <CiGlobe />
                    </div>
                    <div className='gcppart1-2-3'>
                        <p>Asia</p>
                    </div>
                </div>
            </div>

            <div className='gcppart1-3'>
                <div>
                    <p>Our expert team, based locally as well as globally, is proficient in managing the cultural diversity encountered and ensuring thorough and effective audits across diverse locations of investigator sites.</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default GcpAuditsPart1