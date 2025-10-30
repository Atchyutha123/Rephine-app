import React from 'react'
import "./BlogPart2.css";
import blog2 from "../public/blog2.jpg";
import blog3 from "../public/blog3.jpg";
import blog4 from "../public/blog4.jpg";
import blog5 from "../public/blog5.jpg";
import blog6 from "../public/blog6.jpg";
import { FaStar } from 'react-icons/fa';
import { Icon } from 'lucide-react';
import { CiBoxList, CiFilter, CiStar } from 'react-icons/ci';
import { RiKeyboardBoxLine } from "react-icons/ri";
import { useState } from 'react';
import { MdKeyboardArrowLeft } from 'react-icons/md';

const BlogPart2 = () => {

    const categories = ["All insights","Digital Transfromation","GCP Audits","Gpvp Audits","Regulatory Services","Sustainability"];

    const items = [
        {
            id:1,
            categorie:"Digital Transfromation",
            imgage:blog2,
            title:"Digital Transformation Excellence in Pharma QA",
            dec:"Cutting-edge technologies reshaping quality assurance frameworks and creating unprecedented opportunities for operational excellence.",
            dec1:"Emily Rodriguez, MBA•7 min",
            icon:<FaStar />,
            icon1:<CiStar />,
            rating:"4.8",
        },

        {
           id:2,
            categorie:"GCP Audits",
            imgage:blog3,
            title:"GCP Audits: Ensuring Clinical Trial Integrity",
            dec:"Comprehensive frameworks for conducting thorough GCP audits that protect patient safety and ensure data integrity in clinical research.",
            dec1:"Dr. James Wilson, MD•9 min",
            icon:<FaStar />,
            icon1:<CiStar />,
            rating:"4.9", 
        },

        {
           id:3,
            categorie:"Gpvp Audits",
            imgage:blog4,
            title:"Global Pharmacovigilance: Strategic Solutions",
            dec:"Advanced approaches for monitoring drug safety across diverse healthcare systems and regulatory environments worldwide.",
            dec1:"Sophia Martinez, PharmD•10 min",
            icon:<FaStar />,
            icon1:<CiStar />,
            rating:"4.7", 
        },

        {
            id:4,
            categorie:"Regulatory Services",
            imgage:blog5,
            title:"FDA Inspection Mastery: A Strategic Guide",
            dec:"Expert strategies for preparing your facility and team for successful FDA inspections with minimal operational disruptions.",
            dec1:"Dr. Rebecca Lee, PhD•12 min",
            icon:<FaStar />,
            icon1:<CiStar />,
            rating:"4.8", 
        },

        {
            id:5,
            categorie:"Sustainability",
            imgage:blog6,
            title:"Sustainable Excellence in Pharma Manufacturing",
            dec:"Integrating cutting-edge sustainable practices without compromising quality, compliance, or operational efficiency.",
            dec1:"Daniel Green, MSc•7 min",
            icon:<FaStar />,
            icon1:<CiStar />,
            rating:"4.6", 
        },
    ]

    const [viewMode, setViewMode] = useState("grid");

    const [selectedCategory, setSelectedCategory] = useState("All insights");

    const filteredItems =
        selectedCategory === "All insights"
            ? items
            : items.filter((item) => item.categorie === selectedCategory);

  return (
    <div>
        <div className='blogpart2'>
            <div className='blogpart2-1'>
                <div className='blogpart2-1-2'>
                    <div className='blogpart2-1-3'>
                        <CiFilter />
                    </div>
                    {categories.map((categorie,index) => (
                        <div key={index} className='blogpart2-1-4'>
                            <button onClick={() => setSelectedCategory(categorie)} className={selectedCategory === categorie ? "active" :""} >{categorie}</button>
                        </div>    
                    ))}
                </div>
                <div className='blogpart2-1-5'>
                    <div>
                        <p>Showing Of Articals</p>
                    </div>
                    <div className='blogpart2-1-7'>
                        <button onClick={() => setViewMode("grid")} className={viewMode === "grid" ? "active" : ""}><RiKeyboardBoxLine /></button>
                        <button onClick={() => setViewMode("list")} className={viewMode === "list" ? "active" : ""}><CiBoxList /></button>
                    </div>
                </div>
            </div>
        </div>

        <div className='blogpart2-3'>
            <div className={`blogpart2-3-1 ${viewMode === "list" ? "active" : ""}`}>
                {filteredItems.map((categorie,index) => (
                    <div className='blogpart2-3-2' key={index}>                           
                        <div className='blogpart2-3-3'>
                            <img src={categorie.imgage} />
                        </div>
                        <div className='blogpart2-3-4'>
                            <div className='blogpart2-3-5'>
                                <h3>{categorie.title}</h3>
                                <p>{categorie.dec}</p>
                            </div>
                            <div className='blogpart2-3-6'>
                                <div className='blogpart2-3-7'>
                                    <p>{categorie.dec1}</p>
                                </div>
                                <div className='blogpart2-3-8'>
                                    <div>
                                        <span className='blogpart2-3-9'>{categorie.icon}</span>
                                        <span className='blogpart2-3-9'>{categorie.icon}</span>
                                        <span className='blogpart2-3-9'>{categorie.icon}</span>
                                        <span className='blogpart2-3-9'>{categorie.icon}</span>
                                        <span className='blogpart2-3-10'>{categorie.icon1}</span>
                                    </div>
                                    <p>{categorie.rating}</p>
                                </div>
                            </div>
                            <div className='blogpart2-3-11'>
                                <button>Read More <span><MdKeyboardArrowLeft /></span></button>
                            </div>
                        </div>    
                    </div>
                        
                ))}
                
            </div>
        </div>
    </div>
  )
}

export default BlogPart2