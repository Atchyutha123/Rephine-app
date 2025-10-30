import React from 'react';
import "./AboutUsPart2.css";
import { useState, useEffect } from 'react';

const AboutUsPart2 = () => {
    const [result, setresult] = useState(0);
    const [result1, setresult1] = useState(0);
    const [result2, setresult2] = useState(0);
    const [result3, setresult3] = useState(0);
    
    useEffect(()=>{
        const interval = setInterval(()=>{
            setresult(prev => {
                if(prev >= 500) {
                    clearInterval(interval);
                    return prev;
                }
                return prev + 1;
            });
        },200);
        return ()=> clearInterval(interval);
    },[]);

    useEffect(()=>{
        const interval = setInterval(()=>{
            setresult1(prev => {
                if(prev >= 25) {
                    clearInterval(interval);
                    return prev;
                }
                return prev + 1;
            });
        },500);
        return ()=> clearInterval(interval);
    },[]);

    useEffect(()=>{
        const interval = setInterval(()=>{
            setresult2(prev => {
                if(prev >= 25) {
                    clearInterval(interval);
                    return prev;
                }
                return prev + 1;
            });
        },500);
        return ()=> clearInterval(interval);
    },[]);

    useEffect(()=>{
        const interval = setInterval(()=>{
            setresult3(prev => {
                if(prev >= 25) {
                    clearInterval(interval);
                    return prev;
                }
                return prev + 1;
            });
        },500);
        return ()=> clearInterval(interval);
    },[]);
    
  return (
    <div>
        <div className='aboutuspart2-1'>
            <div className='aboutuspart2-1-2'>
                <div className='aboutuspart2-1-3'>
                    <div className='aboutuspart2-1-4'>
                        <span>Our Purpose</span>
                    </div>
                    <div className='aboutuspart2-1-5'>
                        <h1>Mission & <span> Vision</span></h1>
                        <p>Our mission is to empower pharmaceutical and biotech companies with the knowledge and tools they need to achieve and sustain GMP compliance. We are committed to delivering exceptional service, fostering a culture of continuous improvement, and contributing to the advancement of global health standards.</p>
                    </div>
                    <div className='aboutuspart2-1-6'>
                        <p>Our vision is to be the trusted partner of choice, setting the industry standard for excellence in GMP auditing and regulatory expertise worldwide.</p>
                    </div>
                </div>
                <div className='aboutuspart2-1-7'>
                    <div className='aboutuspart2-1-8'>
                        <div className='aboutuspart2-1-9'>
                            <h3>{result}+</h3>
                            <p>Successful Audits</p>
                        </div>
                        <div className='aboutuspart2-1-9'>
                            <h3>{result1}+</h3>
                            <p>Countries Served</p>
                        </div>
                        <div className='aboutuspart2-1-9'>
                            <h3>{result2}%</h3>
                            <p>Client Satisfaction</p>
                        </div>
                        <div className='aboutuspart2-1-9'>
                            <h3>{result3}</h3>
                            <p>Years of Experience</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AboutUsPart2