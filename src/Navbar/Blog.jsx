import React, { useEffect, useState } from 'react';
import "./Blog.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { BsGraphUpArrow } from "react-icons/bs";
import { CiSearch } from "react-icons/ci";
import BlogPart1 from '../BlogPart1';
import BlogPart2 from '../BlogPart2';
import BlogPart3 from '../BlogPart3';

const Blog = () => {
  const settings = {
    dots: false,
    arrows:false,            
    infinite: true,        
    speed: 800,            
    slidesToShow: 1,       
    slidesToScroll: 1,     
    autoplay: true,        
    autoplaySpeed: 1000,   
    vertical: true,        
    verticalSwiping: true,
  };

  const [blog1, setblog1] = useState(0);
  const [blog2, setblog2] = useState(0);
  const [blog3, setblog3] = useState(0);

  useEffect(()=>{
    const interval = setInterval(()=>{
      setblog1(prev => {
        if(prev >= 500) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    },100);
    return ()=> clearInterval(interval);
  },[]);

  useEffect(() => {
    const interval = setInterval(() => {
      setblog2(prev =>{
        if(prev >= 40) {
          clearInterval(interval);
          return prev
        }
        return prev + 1;
      });
    },300);
    return () => clearInterval(interval)
  },[])

  useEffect(() => {
    const interval = setInterval(() => {
      setblog3(prev =>{
        if(prev >= 99) {
          clearInterval(interval);
          return prev
        }
        return prev + 1;
      });
    },300);
    return () => clearInterval(interval)
  },[])

  return (
    <div>
      <div className='blog-1'>
        <div className="blog-1-2">
          <div className='blog-1-3'>
            <div className='blog-1-4'>
              <span>Regulatory Insights</span>
            </div>
            <div className='blog-1-5'>
              <h1>
                <span className='blogspan'>Regulatory</span> Excellence<span>Redefined</span>
              </h1>
              <p>Exclusive insights from industry leaders on pharmaceutical compliance and global regulatory excellence.</p>
            </div>

            <div style={{ width: "400px", margin: "20px auto", color:"rgb(59, 178, 115)" }}>
              <Slider {...settings}>
                <div><h3 style={{textAlign:"center"}}> <span><BsGraphUpArrow /></span> Digital QA</h3></div>
                <div><h3 style={{textAlign:"center"}}> <span><BsGraphUpArrow /></span> Clinical Innovation</h3></div>
                <div><h3 style={{textAlign:"center"}}> <span><BsGraphUpArrow /></span> AI in Compliance</h3></div>
                <div><h3 style={{textAlign:"center"}}> <span><BsGraphUpArrow /></span> GMP Excellence</h3></div>
              </Slider>
            </div>

            <div>
              <div className='blog1-6'>
                <input type="search" name="" placeholder='Search Insight and Topics' /> 
                <CiSearch  className='blog1-7'/>
              </div>
            </div>

            <div className='blog1-8'>
              <div className='blog1-9'>
                <h3>{blog1}+</h3>
                <p>Audits</p>
              </div>
              <div className='blog1-9'>
                <h3>{blog2}+</h3>
                <p>Countries</p>
              </div>
              <div className='blog1-9'>
                <h3>{blog3}%</h3>
                <p>Success</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      <BlogPart1 />
      <BlogPart2 />
      <BlogPart3 />
    </div>
  )
}

export default Blog