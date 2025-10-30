import React from 'react';
import { FaFacebook } from "react-icons/fa";
import { BiLogoInstagram } from "react-icons/bi";
import { FaTwitter } from "react-icons/fa6";
import { IoLogoLinkedin } from "react-icons/io";
import { Link } from 'react-router-dom';
import { IoLocation } from "react-icons/io5";
import { FaPhoneVolume } from "react-icons/fa6";
import { MdMessage } from "react-icons/md";
import "./FooterPage.css";
import { LuAward } from "react-icons/lu";
import { CiGlobe } from "react-icons/ci";

const FooterPage = () => {
  return (
    <div>
        <div className='footerpage-1'>
            <div className='footerpage-1-2'>
                <div className='footerpage-1-3'>
                    <h3>Rephine</h3>
                </div>
                <div className='footerpage-1-4'>
                    <p>Rephine Limited is a global pharmaceutical consulting firm providing audits, regulatory expertise, and tailored solutions to ensure compliance and drive innovation in healthcare worldwide.</p>
                </div>
                <div className='footerpage-1-5'>
                    <h3>Subscribe to our newsletter</h3>
                    <div className='footerpage-1-6'>
                        <div>
                            <input type="email" name="" placeholder='Enter your Mail Address'/>
                        </div>
                        <div>
                            <button>Subscribe</button>
                        </div>
                    </div>
                </div>
                <div className='footerpage-1-7'>
                    <FaFacebook />
                    <BiLogoInstagram />
                    <FaTwitter />
                    <IoLogoLinkedin />
                </div>
            </div>

            <div className='footerpage-1-8'>
                <div className='footerpage-1-9'>
                    <h3>Pages</h3>
                </div>
                <div className='footerpage-1-10'>
                    <ul>
                        <div><li><Link to={"/"}>Home</Link></li></div>
                        <div><li><Link to={"/AboutUs"}>About Us</Link></li></div>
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
            </div>

            <div className='footerpage-1-8'>
                <div className='footerpage-1-9'>
                    <h3>Services</h3>
                </div>
                <div className='footerpage-1-10'>
                    <ul>
                        <div><li><Link to={"/GmpAudits"} >GMP Audits</Link></li></div>
                        <div><li><Link to={"/OtherGxpAudits"}>Other Gxp Audits</Link></li></div>
                        <li><Link to={"/GcpAudits"}>GCP Audits</Link></li>
                        <li><Link to={"/GpvpAudits"}>GPVP Audits</Link></li>
                        <li><Link to={"/ReadyGmpAudits"}>Ready GMP Audits</Link></li>
                    </ul>
                </div>
            </div>

            <div className='footerpage-2'>
                <div className='footerpage-2-1'>
                    <h3>Get In Touch</h3>
                </div>
                <div className='footerpage-2-2'>
                    <div className='footerpage-2-3'>
                        <IoLocation />
                    </div>
                    <div className='footerpage-2-4'>
                        <h3>Asia OFFICE</h3>
                        <p>806, The Empire, SG highway, Sola, Ahmedabad, Gujarat, INDIA</p>
                        <p><span><FaPhoneVolume /></span> +91 842 508 8000</p>
                        <p><span><MdMessage /></span> info@rephine.com</p>
                    </div>
                </div>
            </div>
        </div>

        <div className='footerpage-3'>
            <div className='footerpage-3-1'>
                <div className='footerpage-3-2'>
                    <div className='footerpage-3-3'>
                        <p><span><LuAward /></span> ISO 9001</p>
                    </div>
                    <div className='footerpage-3-3'>
                        <p><span><LuAward /></span> GMP Certified</p>
                    </div>
                    <div className='footerpage-3-3'>
                        <p><span><LuAward /></span> FDA Compliant</p>
                    </div>
                </div>
                <div className='footerpage-3-4'>
                    <div>
                        <CiGlobe />
                    </div>
                    <div className='footerpage-3-5'>
                        <p>EN</p>
                    </div>
                    <div className='footerpage-3-5'>
                        <p>ES</p>
                    </div>
                    <div className='footerpage-3-5'>
                        <p>FR</p>
                    </div>
                    <div className='footerpage-3-5'>
                        <p>DE</p>
                    </div>
                    <div className='footerpage-3-5'>
                        <p>ZH</p>
                    </div>
                    <div className='footerpage-3-5'>
                        <p>JA</p>
                    </div>
                </div>
            </div>

            <div className='footerpage-4'>
                <div className='footerpage-4-1'>
                    <p>© 2025 Rephine Limited. All rights reserved.</p>
                </div>
                <div className='footerpage-4-2'>
                    <div className='footerpage-4-3'>
                        <p>Privacy Policy</p>
                    </div>
                    <div className='footerpage-4-3'>
                        <p>Terams of Services</p>
                    </div>
                    <div className='footerpage-4-3'>
                        <p>Cookie Policy</p>
                    </div>
                    <div className='footerpage-4-3'>
                        <p>Accessblityu</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default FooterPage