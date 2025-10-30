import React from 'react';
import "./GmpAuditsPart3.css"
import { HiMiniDocumentCheck } from "react-icons/hi2";
import { IoMdTime } from "react-icons/io";
import { ImStarEmpty } from "react-icons/im";
import gmpp3 from "../public/about9.jpg";

const GmpAuditsPart3 = () => {
  return (
    <div>
        <div className='gmppart3'>
            <div className='gmppart3-1'>
                <div className='gmppart3-1-2'>
                    <span>Supplier Audits</span>
                </div>
                <div className='gmppart3-1-3'>
                    <h1>Types of <span>Suppliers</span> We Audit</h1>
                    <p>We conduct GMP audits of various supplier types across the pharmaceutical industry:</p>
                </div>
            </div>

            <div className='gmppart3-2'>
                <div className='gmppart3-2-1'>
                    <div className='gmppart3-2-2'>
                        <div className='gmppart3-2-3'>
                            <div className='gmppart3-2-4'>
                                <HiMiniDocumentCheck />
                            </div>
                            <div className='gmppart3-2-5'>
                                <h3>Detailed Audit Reports</h3>
                                <p>Our comprehensive audit reports include detailed findings, observations, and recommendations to help you improve your GMP compliance.</p>
                            </div>
                        </div>
                    </div>

                    <div className='gmppart3-2-2'>
                        <div className='gmppart3-2-3'>
                            <div className='gmppart3-2-4'>
                                <IoMdTime />
                            </div>
                            <div className='gmppart3-2-5'>
                                <h3>Timely Delivery</h3>
                                <p>We provide the comprehensive audit report package within 4-5 weeks post audit. In case of urgency, reporting can be expedited much before the standard timeline.</p>
                            </div>
                        </div>
                    </div>

                    <div className='gmppart3-2-2'>
                        <div className='gmppart3-2-3'>
                            <div className='gmppart3-2-4'>
                                <ImStarEmpty />
                            </div>
                            <div className='gmppart3-2-5'>
                                <h3>Industry Leader</h3>
                                <p>We are an industry leader in GMP auditing, providing ready audit reports with respect to quality and cost-effective pricing.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <div className='gmppart3-3'>
                        <img src={gmpp3} />
                    </div>
                </div>
            </div>
        </div>    
    </div>
  )
}

export default GmpAuditsPart3