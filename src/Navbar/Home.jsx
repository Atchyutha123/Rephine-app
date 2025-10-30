import React, { useEffect, useState } from 'react';
import "./Home.css"
import hero from "../../public/hero-medical-223jysi.jpg"
import HomePart1 from '../HomePart1';
import HomePart2 from '../HomePart2';
import HomePart3 from '../HomePart3';
import HomePart4 from '../HomePart4';
import HomePart5 from '../HomePart5';

const Home = () => {
  const [count,setcount] = useState(0);
  const [count1, setcount1] = useState(0);
  const [count2, setcount2] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setcount(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return prev; 
        }
        return prev + 1; 
      });
    }, 200);
    return () => clearInterval(interval);
  }, []);

  useEffect (()=> {
    const interval = setInterval(() => {
      setcount1(prev => {
        if (prev >= 40) {
          clearInterval(interval);
          return prev
        }
        return prev + 1;
      });
    }, 300);
    return () => clearInterval(interval)
  },[])

  useEffect (() => {
    const interval = setInterval(() =>{
      setcount2(prev =>{
        if(prev >= 20){
          clearInterval(interval);
          return prev
        }
        return prev + 1
      })
    }, 400)
    return () => clearInterval(interval)
  },[])

  return (
    <div>
      <div className='Home-1'>
        <div className="home-1-2">
          <div className='home-1-3'>
            <div className='home-1-4'>
              <span>Global Leaders in GxP Excellence</span>
            </div>
            <div className='home-1-5'>
              <h1>
                <span className='homespan'>Pharmaceutical</span><br />
                <span>Compliance</span><br />
                <span>Redefined</span>
              </h1>
              <p>Empowering healthcare companies to achieve world-class regulatory excellence through quality, innovation, and expertise. Explore Services View Case Studies</p>
            </div>
            <div className='home-1-6'>
              <div className='home-1-7'>
                <button>Explore Services</button>
              </div>
              <div className='home-1-8'>
                <button>View Case Studies</button>
              </div>
            </div>
            <div className='home-1-9'>
              <div className='home-1-10'>
                <span>{count}+</span>
                <p>Audits Completed</p>
              </div>
              <div className='home-1-10'>
                <span>{count1}+</span>
                <p>Countries Served</p>
              </div>
              <div className='home-1-10'>
                <span>{count2}+</span>
                <p>Expert Team</p>
              </div>
            </div>
          </div>
          <div className='right'>
            <div className='home-5'>
              <img src={hero} />
            </div>
          </div>
        </div>
      </div>
      <HomePart1 />
      <HomePart2 />
      <HomePart3 />
      <HomePart4 />
      <HomePart5 />
    </div>
  )
}

export default Home