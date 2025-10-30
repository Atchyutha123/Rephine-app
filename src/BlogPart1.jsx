import React from 'react';
import Blog1 from "../public/blog1.jpg";
import { LuAward } from 'react-icons/lu';
import { CiClock2, CiStar, CiUser } from 'react-icons/ci';
import "./BlogPart1.css";
import { FaStar } from 'react-icons/fa';
import { icons } from 'lucide-react';

const BlogPart1 = () => {
    const BlogPart1 = [
        {
            image:Blog1,
            icon :<LuAward />,
            title:"Featured Article",
            subtitle:"AI-Powered GMP Auditing: The Next Frontier",
            dec:"Revolutionary artificial intelligence systems are transforming pharmaceutical compliance, setting new standards for quality assurance and regulatory excellence.",
            icon1:<CiUser />,
            subdec:"Dr. Sarah Johnson, PhD",
            icon2:<CiClock2 />,
            subdec1:"8 min read",
            icon3:<FaStar />,
            icon4:<CiStar />,
            rateing:"4.9",
        }
    ]
  return (
    <div>
        <div>
            {BlogPart1.map((value,index) => (
                <div key={index}>
                    <div className='blogpart1'>
                        <div className='blogpart1-1'>
                            <div className='blogpart1-2'>
                                <img src={value.image} />
                            </div>
                            <div className='blogpart1-2-1'>
                                <div className='blogpart1-2-2'>
                                    <p><span>{value.icon}</span> {value.title}</p>
                                </div>
                                <div className='blogpart1-2-3'>
                                    <h2>{value.subtitle}</h2>
                                    <p>{value.dec}</p>
                                </div>
                                <div className='blogpart1-2-4'>
                                    <div className='blogpart1-2-5'>
                                        <p><span>{value.icon1}</span>{value.subdec}</p>
                                        <p><span>{value.icon2}</span>{value.subdec1}</p>
                                    </div>    
                                    <div className='blogpart1-2-6'>
                                        <div className='blogpart1-2-'>
                                            <span className='blogpart1-2-7'>{value.icon3}</span>
                                            <span className='blogpart1-2-7'>{value.icon3}</span>
                                            <span className='blogpart1-2-7'>{value.icon3}</span>
                                            <span className='blogpart1-2-7'>{value.icon3}</span>
                                            <span className='blogpart1-2-8'>{value.icon4}</span>
                                        </div>
                                        <p>{value.rateing}</p>
                                    </div>
                                </div>
                                <div className='blogpart1-2-9'>
                                    <button>Read Premium Artical</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default BlogPart1