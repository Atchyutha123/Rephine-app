import React from 'react';
import "./ReadyGmpPart3.css";
import { HiOutlineDocumentSearch } from "react-icons/hi";
import { CiDatabase } from "react-icons/ci";
import { IoDocumentTextOutline } from "react-icons/io5";
import { IoShieldOutline } from "react-icons/io5";
import { FiUsers } from "react-icons/fi";
import { GrDocumentVerified } from "react-icons/gr";

const ReadygmpPart3 = () => {
  return (
    <div>
        < div className='readygmppart3'>
            <div className='readygmppart3-1'>
                <div className='readygmppart3-1-2'>
                    <span>Report Types</span>
                </div>
                <div className='readygmppart3-1-3'>
                    <h1>Our <span>Specialized Reports </span></h1>
                    <p>We offer various types of GMP audit reports tailored to your specific needs:</p>
                </div>
            </div>

            <div className='readygmppart3-2 '>
                <div className='readygmppart3-2-1'>
                    <div className='readygmppart3-2-2'>
                        <div className='readygmppart3-2-3'>
                            <HiOutlineDocumentSearch />
                        </div>
                        <div className='readygmppart3-2-4'>
                            <h3>Pre-Inspection Reports</h3>
                        </div>
                    </div>
                    <p>Comprehensive reports to prepare your facility for regulatory inspections</p>
                </div>

                 <div className='readygmppart3-2-1'>
                    <div className='readygmppart3-2-2'>
                        <div className='readygmppart3-2-3'>
                            <CiDatabase />
                        </div>
                        <div className='readygmppart3-2-4'>
                            <h3>Gap Analysis Reports</h3>
                        </div>
                    </div>
                    <p>Detailed analysis of compliance gaps with prioritized recommendations</p>
                </div>

                <div className='readygmppart3-2-1'>
                    <div className='readygmppart3-2-2'>
                        <div className='readygmppart3-2-3'>
                            <IoDocumentTextOutline />
                        </div>
                        <div className='readygmppart3-2-4'>
                            <h3>CAPA Tracking Reports</h3>
                        </div>
                    </div>
                    <p>Documentation of corrective and preventive actions with implementation tracking</p>
                </div>

                <div className='readygmppart3-2-1'>
                    <div className='readygmppart3-2-2'>
                        <div className='readygmppart3-2-3'>
                            <IoShieldOutline />
                        </div>
                        <div className='readygmppart3-2-4'>
                            <h3>Quality System Reports</h3>
                        </div>
                    </div>
                    <p>Evaluation of your quality management system against regulatory requirements</p>
                </div>

                <div className='readygmppart3-2-1'>
                    <div className='readygmppart3-2-2'>
                        <div className='readygmppart3-2-3'>
                            <FiUsers />
                        </div>
                        <div className='readygmppart3-2-4'>
                            <h3>Supplier Audit Reports</h3>
                        </div>
                    </div>
                    <p>Assessment of supplier compliance with GMP requirements</p>
                </div>

                <div className='readygmppart3-2-1'>
                    <div className='readygmppart3-2-2'>
                        <div className='readygmppart3-2-3'>
                            <GrDocumentVerified />
                        </div>
                        <div className='readygmppart3-2-4'>
                            <h3>Custom Reports</h3>
                        </div>
                    </div>
                    <p>Tailored reports addressing your specific compliance challenges</p>
                </div>
            </div>

        </div>
    </div>
  )
}

export default ReadygmpPart3