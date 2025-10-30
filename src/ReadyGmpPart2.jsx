import React from 'react';
import "./ReadyGmpPart2.css";
import { BsLightningCharge } from "react-icons/bs";
import { BsGraphUpArrow } from "react-icons/bs";
import { IoShieldOutline } from "react-icons/io5";
import { LuAward } from "react-icons/lu";
import { FaRegCircleCheck } from "react-icons/fa6";
import { FiUsers } from "react-icons/fi";

const ReadyGmpPart2 = () => {
  return (
    <div>
        <div>
            <div className='readygmppart2'>
                <div className='readygmppart2-1'>
                    <div className='readygmppart2-1-2'>
                        <span>Audit Reports Library</span>
                    </div>
                    <div className='readygmppart2-1-3'>
                        <h1>Our <span>Ready Reports </span>Collection</h1>
                        <p>We provide ready GMP audit reports of different suppliers at cost-effective rates</p>
                    </div>
                </div>

                <div className='readygmppart2-2'>
                    <div className='readygmppart2-2-1'>
                        <div className='readygmppart2-2-2'>
                            <div className='readygmppart2-2-3'>
                                <BsLightningCharge />
                            </div>
                            <div className='readygmppart2-2-4'>
                                <h3>Immediately Available</h3>
                            </div>
                        </div>
                        <p>Ready Audit Reports are available for immediate procurement, saving you valuable time.</p>
                    </div>

                    <div className='readygmppart2-2-1'>
                        <div className='readygmppart2-2-2'>
                            <div className='readygmppart2-2-3'>
                                <BsGraphUpArrow />
                            </div>
                            <div className='readygmppart2-2-4'>
                                <h3>Cost Effective</h3>
                            </div>
                        </div>
                        <p>Much more cost-effective than conducting new audits, helping you optimize your budget.</p>
                    </div>

                    <div className='readygmppart2-2-1'>
                        <div className='readygmppart2-2-2'>
                            <div className='readygmppart2-2-3'>
                                <IoShieldOutline />
                            </div>
                            <div className='readygmppart2-2-4'>
                                <h3>Only Option When Needed</h3>
                            </div>
                        </div>
                        <p>The perfect solution when audit is not possible or not accepted by suppliers.</p>
                    </div>

                    <div className='readygmppart2-2-1'>
                        <div className='readygmppart2-2-2'>
                            <div className='readygmppart2-2-3'>
                                <LuAward />
                            </div>
                            <div className='readygmppart2-2-4'>
                                <h3>Fully Acceptable</h3>
                            </div>
                        </div>
                        <p>A reliable option by regulators, QPs and other product holders across the globe.</p>
                    </div>

                    <div className='readygmppart2-2-1'>
                        <div className='readygmppart2-2-2'>
                            <div className='readygmppart2-2-3'>
                                <FaRegCircleCheck />
                            </div>
                            <div className='readygmppart2-2-4'>
                                <h3>Eliminates Hassles</h3>
                            </div>
                        </div>
                        <p>No need to go through the entire auditing process to obtain the audit report.</p>
                    </div>

                    <div className='readygmppart2-2-1'>
                        <div className='readygmppart2-2-2'>
                            <div className='readygmppart2-2-3'>
                                <FiUsers />
                            </div>
                            <div className='readygmppart2-2-4'>
                                <h3>Positive Feedback</h3>
                            </div>
                        </div>
                        <p>Always received positive comments from stakeholders in terms of effectiveness and quality.</p>
                    </div>
                </div>

            </div>
        </div>    
    </div>
  )
}

export default ReadyGmpPart2