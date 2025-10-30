import React from 'react';
import "./QualitySystemPart2.css";
import { CiLock } from "react-icons/ci";
import { RiKey2Fill } from "react-icons/ri";
import { IoShieldCheckmarkSharp } from "react-icons/io5";
import { HiMiniDocumentCheck } from "react-icons/hi2";
import { CiDatabase } from "react-icons/ci";
import { IoEyeOutline } from "react-icons/io5";

const QualitySystemPart2 = () => {
  return (
    <div>
        <div className='qualitypart2'>
            <div className='qualitypart2-1'>
                <div className='qualitypart2-1-2'>
                    <span>Confidentiality</span>
                </div>
                <div className='qualitypart2-1-3'>
                    <h1>Protecting Your <span>Sensitive Information</span></h1>
                    <p>Our confidentiality solutions help safeguard your sensitive data and intellectual property while maintaining compliance with regulatory requirements.</p>
                </div>
            </div>

            <div className='qualitypart2-2'>
                <div className='qualitypart2-2-1'>
                    <div className='qualitypart2-2-2'>
                        <CiLock />
                    </div>
                    <div className='qualitypart2-2-3'>
                        <h3>Data Protection</h3>
                    </div>
                    <div className='qualitypart2-2-4'>
                        <p>Advanced encryption and access control systems to protect sensitive data from unauthorized access.</p>
                    </div>
                </div>

                <div className='qualitypart2-2-1'>
                    <div className='qualitypart2-2-2'>
                        <RiKey2Fill />
                    </div>
                    <div className='qualitypart2-2-3'>
                        <h3>Information Classification</h3>
                    </div>
                    <div className='qualitypart2-2-4'>
                        <p>Proper classification of information according to sensitivity and regulatory requirements.</p>
                    </div>
                </div>

                <div className='qualitypart2-2-1'>
                    <div className='qualitypart2-2-2'>
                        <IoShieldCheckmarkSharp />
                    </div>
                    <div className='qualitypart2-2-3'>
                        <h3>Access Control</h3>
                    </div>
                    <div className='qualitypart2-2-4'>
                        <p>Role-based access controls to ensure users only see information relevant to their roles.</p>
                    </div>
                </div>

                <div className='qualitypart2-2-1'>
                    <div className='qualitypart2-2-2'>
                        <HiMiniDocumentCheck />
                    </div>
                    <div className='qualitypart2-2-3'>
                        <h3>Secure Document Management</h3>
                    </div>
                    <div className='qualitypart2-2-4'>
                        <p>Secure systems for creating, storing, and managing confidential documents.</p>
                    </div>
                </div>

                <div className='qualitypart2-2-1'>
                    <div className='qualitypart2-2-2'>
                        <CiDatabase />
                    </div>
                    <div className='qualitypart2-2-3'>
                        <h3>Audit Trail Protection</h3>
                    </div>
                    <div className='qualitypart2-2-4'>
                        <p>Tamper-proof audit trails that maintain integrity while protecting sensitive information.</p>
                    </div>
                </div>

                <div className='qualitypart2-2-1'>
                    <div className='qualitypart2-2-2'>
                        <IoEyeOutline />
                    </div>
                    <div className='qualitypart2-2-3'>
                        <h3>Privacy Compliance</h3>
                    </div>
                    <div className='qualitypart2-2-4'>
                        <p>Solutions designed to meet privacy regulations like GDPR and HIPAA.</p>
                    </div>
                </div>

            </div>
        </div>
    </div>
  )
}

export default QualitySystemPart2