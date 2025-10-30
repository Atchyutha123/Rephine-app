import React from 'react'
import { Activity} from "lucide-react";
import { Link } from 'react-router-dom';
import "./Header.css";
import { ChevronDown } from "lucide-react";
import Hamburger from "hamburger-react";
import { useState } from 'react';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
        <div className='body-1'>
            <div className='body-1-2'>
                <Activity color="#22c55e" strokeWidth={2.5} />
                <span>Logo</span>
            </div>

            <div className="hamburger">
                <Hamburger toggled={isOpen} toggle={setIsOpen} />
            </div>

            <div className={`body-1-3 ${isOpen ? "active" : " "}`}>
                <ul>
                    <div><li><Link to={"/"}>Home</Link></li></div>
                    <div><li><Link to={"/AboutUs"}>About Us</Link></li></div>
                    <div className='body-1-4'>
                        <li><Link to={"#"}>Services <ChevronDown size={16} style={{ marginLeft: "5px" }} /></Link></li>
                        <div className='body-1-5'>
                            <li><Link to={"/GmpAudits"} >GMP Audits</Link></li>
                            <div className='body-1-6'>
                                <li><Link to={"/OtherGxpAudits"}>Other Gxp Audits <ChevronDown size={16} style={{ marginLeft: "3px" }} /></Link></li>
                                <div className='body-1-7'>
                                    <li><Link to={"/GcpAudits"}>GCP Audits</Link></li>
                                    <li><Link to={"/GpvpAudits"}>GPVP Audits</Link></li>
                                </div>
                            </div>
                            <li><Link to={"/ReadyGmpAudits"}>Ready GMP Audits</Link></li>
                        </div>
                    </div>
                    <div>
                        <li><Link to={"/Articles"}>Articles</Link></li>
                    </div>
                    <div>
                        <li><Link to={"/Careers"}>Careers</Link></li>
                    </div>
                    <div>
                        <li><Link to={"/QualitySystems"}>Quality Systems</Link></li>
                    </div>
                    <div>
                        <li><Link to={"/Blog"}>Blog</Link></li>
                    </div>
                    <div>
                        <li><Link to={"/Contact"}>Contact</Link></li>
                    </div>
                </ul>
            </div>
            <div className='body-1-8'>
                <button>Request Consultation</button>
            </div>
        </div>
    </div>
  )
}

export default Header