import React from 'react';
import "./ArticlesPart2.css";
import article1 from "../public/articles1.jpg";
import Article2 from "../public/articles2.jpg";
import article3 from "../public/articles3.jpg";
import article4 from "../public/articles4.jpg";
import article5 from "../public/articles5.jpg";
import article6 from "../public/articles6.jpg";
import article7 from "../public/articles7.jpg";
import article8 from "../public/articles8.jpg";
import article9 from "../public/articles9.jpg";
import { CiBoxList, CiFilter } from 'react-icons/ci';
import { RiKeyboardBoxLine } from 'react-icons/ri';
import { useState } from 'react';
import { MdKeyboardArrowRight } from 'react-icons/md';

const ArticlesPart2 = () => {
    const button = [
    "All Articles",
    "GMP Compliance",
    "GCP Guidelines",
    "Pharmacovigilance",
    "Regulatory Affairs",
    "Quality Management",
    "Data Integrity",
    "Training",
    "Audit Trails",
    "Digital Transformation",
  ];
  const details = [
    {
      img: article1,
      title: "The Future of GMP Compliance in Pharmaceutical Industry",
      desc: "Exploring emerging trends and technologies shaping the future of Good Manufacturing Practices in pharmaceutical manufacturing.",
      author: "Dr. Sarah Johnson",
      duration: "8",
      category: "GMP Compliance",
    },
    {
      img: Article2,
      title: "Digital Transformation in Quality Assurance",
      desc: "How digital technologies are revolutionizing quality assurance processes in the pharmaceutical sector.",
      author: "Michael Chen",
      duration: "6",
      category: "Digital Transformation",
    },
    {
      img: article3,
      title: "Understanding ICH-GCP Guidelines: A Comprehensive Guide",
      desc: "Detailed explanation of International Council for Harmonisation guidelines for Good Clinical Practice.",
      author: "Dr. Emily Watson",
      duration: "10",
      category: "GCP Guidelines",
    },
    {
      img: article4,
      title: "Pharmacovigilance Best Practices for 2024",
      desc: "Essential pharmacovigilance practices that every pharmaceutical company should implement.",
      author: "James Rodriguez",
      duration: "7",
      category: "Pharmacovigilance",
    },
    {
      img: article5,
      title: "Regulatory Submission Strategies: FDA vs EMA",
      desc: "Comparing regulatory submission strategies for FDA and EMA approvals.",
      author: "Lisa Anderson",
      duration: "9",
      category: "Regulatory Affairs",
    },
    {
      img: article6,
      title: "Quality Risk Management in Manufacturing",
      desc: "Implementing effective quality risk management systems in pharmaceutical manufacturing.",
      author: "Robert Kim",
      duration: "8",
      category: "Quality Management",
    },

    {
      img: article7,
      title: "Data Integrity in GxP Environments",
      desc: "Ensuring data integrity across all Good Practices environments.",
      author: "Dr. Maria Garcia",
      duration: "11",
      category: "Data Integrity",
    },
    {
      img: article8,
      title: "Staff Training for GMP Compliance",
      desc: "Developing effective training programs for GMP compliance.",
      author: "Thomas Wilson",
      duration: "6",
      category: "Training",
    },
    {
      img: article9,
      title: "Audit Trail Implementation Best Practices",
      desc: "Best practices for implementing and maintaining audit trails in compliance systems.",
      author: "Jennifer Lee",
      duration: "7",
      category: "Audit Trails",
    },
  ];

  const [viewMode, setViewMode] = useState("grid");

  const [selectedCategory, setSelectedCategory] = useState("All Articles");

  const detail = selectedCategory === "All Articles"
        ? details
        : details.filter((detail) => detail.category == selectedCategory );

  return (
    <div>
        <div className='articlespart2'>
            <div className='articlespart2-1'>
                <div className='articlespart2-1-2'>
                    <div className='articlespart2-1-3'>
                        <CiFilter />
                    </div>
                    {button.map((buttons,index) => (
                        <div key={index} className='articlespart2-1-4'>
                            <button onClick={() => setSelectedCategory(buttons) } className={selectedCategory === buttons ? "active" : "" } >{buttons}</button>
                        </div>    
                    ))}
                </div>
                <div className='articlespart2-1-5'>
                    <div>
                        <p>Showing Of Articals</p>
                    </div>
                    <div className='articlespart2-1-7'>
                        <button onClick={() => setViewMode("grid")} className={viewMode === "grid" ? "active" : ""}><RiKeyboardBoxLine /></button>
                        <button onClick={() => setViewMode("list")} className={viewMode === "list" ? "active" : ""}><CiBoxList /></button>
                    </div>
                </div>
            </div>
        </div>
        
        <div className='articlespart2-2'>
            <div className='articlespart2-2-1'>
                {detail.map((values,index) => (
                    <div className='articlespart2-2-2' key={index}>
                        <div className='articlespart2-2-3'>
                            <img src={values.img} />
                        </div>
                        <div className='articlespart2-2-4'>
                            <div className='articlespart2-2-5'>
                                <span>{values.category}</span>
                                <h3>{values.title}</h3>
                                <p>{values.desc}</p>
                            </div>
                            <div className='articlespart2-2-6'>
                                <p>{values.author}</p>
                                <span>.</span>
                                <p>{values.duration} min read</p>
                            </div>
                            <div className='articlespart2-2-7'>
                                <button>Read More <span><MdKeyboardArrowRight /></span></button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

    </div>
  )
}

export default ArticlesPart2