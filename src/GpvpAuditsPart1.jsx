import React from 'react';
import "./GpvpAuditsPart1.css";
import { CiCircleCheck } from "react-icons/ci";
import { IoShieldOutline } from "react-icons/io5";
import { PiPulseLight } from "react-icons/pi";
import { FiUsers } from "react-icons/fi";
import { IoDocumentTextOutline } from "react-icons/io5";
import { AiOutlineEye } from "react-icons/ai";
import { BiMessageError } from "react-icons/bi";
import { CiClock2 } from "react-icons/ci";

const GpvpAuditsPart1 = () => {
  return (
    <div>
        <div className='gpvppart1'>
            <div className='gpvpart1-1'>
                <div className='gpvppart1-1-2'>
                    <span>Our Process</span>
                </div>
                <div className='gpvppart1-1-3'>
                    <h1>How We <span>Deliver Excellence</span></h1>
                    <p>Our structured approach ensures clarity, efficiency, and outstanding results.</p>
                </div>
            </div>

            <div className='gpvppart1-2'>
                <div className='gpvppart1-2-1'>
                    <div className='gpvppart1-2-2'>
                        <div className='gpvppart1-2-3'>
                            <CiCircleCheck />
                        </div>
                        <div className='gpvppart1-2-4'>
                            <h3>COMPLIANCE AUDIT</h3>
                            <p>To verify that pharmacovigilance practices and processes comply with regulatory requirements and industry standards. Review adherence to local and global regulations, such as ICH E2E, GVP guidelines, and specific regional requirements.</p>
                        </div>
                    </div>
                </div>

                <div className='gpvppart1-2-1'>
                    <div className='gpvppart1-2-2'>
                        <div className='gpvppart1-2-3'>
                            <IoShieldOutline />
                        </div>
                        <div className='gpvppart1-2-4'>
                            <h3>SYSTEM AUDIT</h3>
                            <p>Evaluate the overall effectiveness and robustness of the pharmacovigilance system. Assess data management, risk assessment procedures, signal detection, and reporting.</p>
                        </div>
                    </div>
                </div>

                <div className='gpvppart1-2-1'>
                    <div className='gpvppart1-2-2'>
                        <div className='gpvppart1-2-3'>
                            <PiPulseLight />
                        </div>
                        <div className='gpvppart1-2-4'>
                            <h3>PV SYSTEMS AND PROCESS AUDITS</h3>
                            <p>Auditing critical areas such as the Qualified Person for Pharmacovigilance (QPPV) and Local Responsible Person (LRP) roles, global safety databases, case management for SUSARs and ICSRs. Our services also include thorough assessments of aggregate reporting processes for PSURs and DSURs, as well as risk management, signal detection, and medical coding.</p>
                        </div>
                    </div>
                </div>

                <div className='gpvppart1-2-1'>
                    <div className='gpvppart1-2-2'>
                        <div className='gpvppart1-2-3'>
                            <FiUsers />
                        </div>
                        <div className='gpvppart1-2-4'>
                            <h3>THIRD-PARTY AUDITS</h3>
                            <p>Auditing commercial partners, service providers, and other vendors are also offered; our consultancy services extend to audit program management, risk-based audit planning, inspection readiness training, and mock inspections. We conduct gap analyses, support QMS development, and manage CAPA (Corrective and Preventive Actions) and EC (Escalation) processes to ensure your systems are fully prepared and compliant.</p>
                        </div>
                    </div>
                </div>

                <div className='gpvppart1-2-1'>
                    <div className='gpvppart1-2-2'>
                        <div className='gpvppart1-2-3'>
                            <IoDocumentTextOutline />
                        </div>
                        <div className='gpvppart1-2-4'>
                            <h3>PROCESS AUDIT</h3>
                            <p>Examine specific pharmacovigilance processes and their efficiency. Focus on processes such as adverse event reporting, data entry and processing, and case management.</p>
                        </div>
                    </div>
                </div>

                <div className='gpvppart1-2-1'>
                    <div className='gpvppart1-2-2'>
                        <div className='gpvppart1-2-3'>
                            <AiOutlineEye />
                        </div>
                        <div className='gpvppart1-2-4'>
                            <h3>VENDOR AUDIT</h3>
                            <p>Assess the pharmacovigilance practices of third-party vendors or service providers. Ensuring that outsourced pharmacovigilance activities are compliant with the company's standards and regulatory requirements.</p>
                        </div>
                    </div>
                </div>

                <div className='gpvppart1-2-1'>
                    <div className='gpvppart1-2-2'>
                        <div className='gpvppart1-2-3'>
                            <BiMessageError />
                        </div>
                        <div className='gpvppart1-2-4'>
                            <h3>REGULATORY INSPECTION PREPARATION AUDIT</h3>
                            <p>Prepare a company for an upcoming regulatory inspection by identifying potential issues and ensuring readiness. This includes mock inspections and comprehensive reviews to address any gaps before an actual regulatory inspection.</p>
                        </div>
                    </div>
                </div>

                <div className='gpvppart1-2-1'>
                    <div className='gpvppart1-2-2'>
                        <div className='gpvppart1-2-3'>
                            <CiClock2 />
                        </div>
                        <div className='gpvppart1-2-4'>
                            <h3>PERIODIC AUDIT</h3>
                            <p>Provide ongoing assurance that pharmacovigilance practices remain effective and compliant over time. This can be conducted at regular intervals to review and update pharmacovigilance practices and systems.</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>
  )
}

export default GpvpAuditsPart1