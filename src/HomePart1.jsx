import React from 'react';
import "./HomePart1.css";
import { Activity , Microscope, StickyNote, ShieldCheck} from "lucide-react";
import { ChevronRight } from "lucide-react";

const HomePart1 = () => {
  return (
    <div>
        <div className='homepart-1'>
            <div className='homepart-1-2'>
                <span className='homepart'>Our Services</span>
                <h1>Comprehensive <span>Compliance Solutions</span></h1>
                <p>We offer a full range of services to ensure your pharmaceutical operations meet and exceed regulatory standards.</p>
            </div>
        </div>

        <div className='homepart-2'>
            <div className='homepart-2-1'>
                <div className='homepart-2-2'>
                    <div className='homepart-2-3'>
                        <span><Activity color="#fff" strokeWidth={2.5} /></span>
                    </div>
                </div>
                <div className='homepart-2-4'>
                    <h3>GMP Auditing</h3>
                    <p>Comprehensive GMP audit services to ensure your manufacturing processes comply with regulatory sandards</p>
                    <div className='homepart-2-5'>
                        <button>Click Here <span><ChevronRight color="#fff" /></span></button>
                    </div>
                </div>
            </div>

            <div className='homepart-2-1'>
                <div className='homepart-2-2'>
                    <div className='homepart-2-3'>
                        <span><Microscope color="#fff" strokeWidth={2.5} /></span>
                    </div>
                </div>
                <div className='homepart-2-4'>
                    <h3>GCP Audits</h3>
                    <p>Specialized audits for GCP, GPvP, and other Good Practice guidelines beyond manufacturing.</p>
                    <div className='homepart-2-5'>
                        <button>Click Here <span><ChevronRight color="#fff" /></span></button>
                    </div>
                </div>
            </div>

            <div className='homepart-2-1'>
                <div className='homepart-2-2'>
                    <div className='homepart-2-3'>
                        <span><StickyNote color="#fff" strokeWidth={2.5} /></span>
                    </div>
                </div>
                <div className='homepart-2-4'>
                    <h3>GPVP Audits</h3>
                    <p>Pre-prepared audit reports for immediate implementation, saving time and resources.</p>
                    <div className='homepart-2-5'>
                        <button>Click Here <span><ChevronRight color="#fff" /></span></button>
                    </div>
                </div>
            </div>

            <div className='homepart-2-1'>
                <div className='homepart-2-2'>
                    <div className='homepart-2-3'>
                        <span><ShieldCheck color="#fff" strokeWidth={2.5} /></span>
                    </div>
                </div>
                <div className='homepart-2-4'>
                    <h3>Ready GMP Audit Reports</h3>
                    <p>End-to-end compliance solutions tailored to your specific pharmaceutical needs.</p>
                    <div className='homepart-2-5'>
                        <button>Click Here <span><ChevronRight color="#fff" /></span></button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default HomePart1