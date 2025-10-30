import React from 'react';
import "./ArticlesPart1.css";
import article1 from "../public/articles1.jpg";
import Article2 from "../public/articles2.jpg";
import { CiClock2, CiHeart, CiShare2, CiUser } from 'react-icons/ci';
import { RiArrowLeftSLine } from 'react-icons/ri';

const ArticlesPart1 = () => {
    const items = [
        {
            image:article1,
            title:"GMP Compliance",
            maintitle:"The Future of GMP Compliance in Pharmaceutical Industry",
            dec:"Exploring emerging trends and technologies shaping the future of Good Manufacturing Practices in pharmaceutical manufacturing.",
            icon:<CiUser />,
            dec1:"Dr. Sarah Johnson",
            icon1:<CiClock2 />,
            dec2:"8 min read",
        },

        {
            image:Article2,
            title:"Digital Transformation",
            maintitle:"Digital Transformation in Quality Assurance",
            dec:"How digital technologies are revolutionizing quality assurance processes in the pharmaceutical sector.",
            icon:<CiUser />,
            dec1:"Michael Chen",
            icon1:<CiClock2 />,
            dec2:"6 min read",
        },

    ]
  return (
    <div>
        <div className='articlespart1'>
            <div className='articlespart1-1'>
                <div className='articlespart1-1-2'>
                    <span>Featured Articles</span>
                </div>    
                <div className='articlespart1-1-3'>
                    <h1>Latest <span>Insights</span></h1>
                    <p>Discover our most popular articles on pharmaceutical compliance and regulatory excellence.</p>
                </div>
            </div>

            <div className='articalpart1-2'>
                <div className='articalpart1-2-1'>
                    {items.map((value,index) => (
                        <div key={index} className='articalpart1-2-2'>
                            <div className='articalpart1-2-3'>
                                <img src={value.image} />
                            </div>
                            <div className='articalpart1-2-4'>
                                <div className='articlapart1-2-5'>
                                    <span>{value.title}</span>
                                    <h3>{value.maintitle}</h3>
                                    <p>{value.dec}</p>
                                </div>
                                <div className='articalpart1-2-6'>
                                    <div className='articalpart1-2-7'>
                                        <span>{value.icon}</span>
                                        <p>{value.dec1}</p>
                                    </div>
                                    <div className='articalpart1-2-8'>
                                        <span>{value.icon1}</span>
                                        <p>{value.dec2}</p>
                                    </div>
                                </div>
                                <div className='articalpart1-2-9'>
                                    <button>Read More <span><RiArrowLeftSLine /></span></button>
                                    <span><CiHeart /></span>
                                    <span><CiShare2 /></span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    </div>
  )
}

export default ArticlesPart1