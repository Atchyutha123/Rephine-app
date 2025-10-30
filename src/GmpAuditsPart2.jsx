import React from 'react'
import "./GmpAuditsPart2.css";
import {
  FaCube,
  FaShieldAlt,
  FaHeartbeat,
  FaFlask,
  FaUsers,
  FaBoxOpen,
  FaExclamationCircle,
  FaIndustry,
} from "react-icons/fa";

const GmpAuditsPart2 = () => {
  return (
    <div>
        <div className='gmppart2'>
            <div className='gmppart2-1'>
                <div className='gmppart2-1-2'>
                    <span>Supplier Audits</span>
                </div>
                <div className='gmppart2-1-3'>
                    <h1>Types of <span>Suppliers</span> We Audit</h1>
                    <p>We conduct GMP audits of various supplier types across the pharmaceutical industry:</p>
                </div>
            </div>

            <div className="categories-container">
                <div className="category-card">
                    <div className="category-icon"><FaCube /></div>
                    <div>
                        <h3>API / API Intermediates</h3>
                        <p>Sterile/Non-sterile</p>
                    </div>
                </div>

                <div className="category-card">
                    <div className="category-icon"><FaShieldAlt /></div>
                    <div>
                        <h3>Formulated Medicinal Products</h3>
                        <p>Sterile/Non-sterile</p>
                    </div>
                </div>

                <div className="category-card">
                    <div className="category-icon"><FaHeartbeat /></div>
                    <div>
                        <h3>Biological Products</h3>
                        <p>Fermentation-based APIs and formulations</p>
                    </div>
                </div>

                <div className="category-card">
                    <div className="category-icon"><FaIndustry /></div>
                    <div>
                        <h3>Excipients / Raw Materials</h3>
                        <p>KSMs, cosmetics</p>
                    </div>
                </div>

                <div className="category-card">
                    <div className="category-icon"><FaFlask /></div>
                    <div>
                        <h3>Contract Testing Laboratories</h3>
                        <p>Quality control and analysis</p>
                    </div>
                </div>

                <div className="category-card">
                    <div className="category-icon"><FaUsers /></div>
                    <div>
                        <h3>Service Providers</h3>
                        <p>Various GMP-related services</p>
                    </div>
                </div>

                <div className="category-card">
                    <div className="category-icon"><FaBoxOpen /></div>
                    <div>
                        <h3>Distributors</h3>
                        <p>GDP compliance</p>
                    </div>
                </div>

                <div className="category-card">
                    <div className="category-icon"><FaCube /></div>
                    <div>
                        <h3>Packaging Materials</h3>
                        <p>Primary and secondary packaging</p>
                    </div>
                </div>

                <div className="category-card">
                    <div className="category-icon"><FaExclamationCircle /></div>
                    <div>
                        <h3>Processing Sites</h3>
                        <p>Micronization, sterilization, radiation</p>
                    </div>
                </div>

            </div>
        </div>
    </div>
  )
}

export default GmpAuditsPart2