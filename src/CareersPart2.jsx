import React from 'react'
import "./CareersPart2.css";
import { BsCurrencyDollar } from "react-icons/bs";
import { MdDateRange } from "react-icons/md";
import { BsGraphUpArrow } from "react-icons/bs";
import { FiUsers } from "react-icons/fi";
import { FiAward } from "react-icons/fi";
import { IoBulbOutline } from "react-icons/io5";

const CareersPart2 = () => {
  return (
    <div>
        <div className='careerspart2'>
            <div className='careerspart2-1'>
                <div className='careerspart2-1-2'>
                    <span>Why Join Us</span>
                </div>    
                <div className='careerspart2-1-3'>
                    <h1>Benefits & <span>Culture</span></h1>
                    <p>We value our employees and offer a supportive environment where you can thrive professionally.</p>
                </div>
            </div>

            <div className='careerspart2-2'>
                <div className='careerspart2-2-1'>
                    <div className='careerspart2-2-3'>
                        <BsCurrencyDollar />
                    </div>
                    <div className='careerspart2-2-4'>
                        <h3>Competitive Compensation</h3>
                    </div>
                    <div className='careerspart2-2-5'>
                        <p>We offer competitive salaries and performance-based bonuses.</p>
                    </div>
                </div>

                <div className='careerspart2-2-1'>
                    <div className='careerspart2-2-3'>
                        <MdDateRange />
                    </div>
                    <div className='careerspart2-2-4'>
                        <h3>Flexible Work Arrangements</h3>
                    </div>
                    <div className='careerspart2-2-5'>
                        <p>We support work-life balance with flexible schedules and remote options.</p>
                    </div>
                </div>

                <div className='careerspart2-2-1'>
                    <div className='careerspart2-2-3'>
                        <BsGraphUpArrow />
                    </div>
                    <div className='careerspart2-2-4'>
                        <h3>Professional Development</h3>
                    </div>
                    <div className='careerspart2-2-5'>
                        <p>We invest in your growth with training programs and career advancement opportunities.</p>
                    </div>
                </div>

                <div className='careerspart2-2-1'>
                    <div className='careerspart2-2-3'>
                        <FiUsers />
                    </div>
                    <div className='careerspart2-2-4'>
                        <h3>Collaborative Environment</h3>
                    </div>
                    <div className='careerspart2-2-5'>
                        <p>Join a team of passionate professionals who support each other.</p>
                    </div>
                </div>

                <div className='careerspart2-2-1'>
                    <div className='careerspart2-2-3'>
                        <FiAward />
                    </div>
                    <div className='careerspart2-2-4'>
                        <h3>Recognition Programs</h3>
                    </div>
                    <div className='careerspart2-2-5'>
                        <p>We celebrate achievements and contributions through various recognition initiatives.</p>
                    </div>
                </div>

                <div className='careerspart2-2-1'>
                    <div className='careerspart2-2-3'>
                        <IoBulbOutline />
                    </div>
                    <div className='careerspart2-2-4'>
                        <h3>Innovation Culture</h3>
                    </div>
                    <div className='careerspart2-2-5'>
                        <p>We encourage new ideas and innovative approaches to solve challenges.</p>
                    </div>
                </div>

            </div>
        </div>
    </div>
  )
}

export default CareersPart2