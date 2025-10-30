import React, { useEffect, useState } from 'react';
import "./HomePart3.css";
import { FaUsers, FaUserTie, FaClipboardList, FaFileAlt } from "react-icons/fa";
import { IoDocument } from "react-icons/io5";
import { CgFileDocument } from "react-icons/cg";
import HomePart4 from './HomePart4';

const HomePart3 = () => {
    const [result, setresult] = useState(0);
    const [result1, setresult1] = useState(0);
    const [result2, setresult2] = useState(0);
    const [result3, setresult3] = useState(0);
    const [result4, setresult4] = useState(0);

    useEffect(()=>{
        const interval = setInterval(()=>{
            setresult(prev => {
                if(prev >= 700) {
                    clearInterval(interval);
                    return prev;
                }
                return prev + 1;
            });
        },100);
        return ()=> clearInterval(interval);
    },[]);

    useEffect (()=> {
        const interval = setInterval(() => {
          setresult1(prev => {
            if (prev >= 250) {
              clearInterval(interval);
              return prev
            }
            return prev + 1;
          });
        }, 300);
        return () => clearInterval(interval);
      },[]);

      useEffect (()=> {
        const interval = setInterval(() => {
          setresult2(prev => {
            if (prev >= 140) {
              clearInterval(interval);
              return prev
            }
            return prev + 1;
          });
        }, 400);
        return () => clearInterval(interval);
      },[]);

      useEffect (()=> {
        const interval = setInterval(() => {
          setresult3(prev => {
            if (prev >= 4000) {
              clearInterval(interval);
              return prev
            }
            return prev + 1;
          });
        }, 100);
        return () => clearInterval(interval);
      },[]);

      useEffect (()=> {
        const interval = setInterval(() => {
          setresult4(prev => {
            if (prev >= 5000) {
              clearInterval(interval);
              return prev
            }
            return prev + 1;
          });
        }, 100);
        return () => clearInterval(interval);
      },[]);
  return (
    <div>
        <div className='homepart3'>
            <div className='homepart3-1'>
                <div className='homepart3-2'>
                    <h2>Our <span>Impact</span></h2>
                    <p>Numbers that speak to our commitment and expertise in pharmaceutical compliance.</p>
                </div>
                <div className='homepart3-3'>
                    <div className='homepart3-4'>
                        <div className='homepart3-5'>
                            <span><FaClipboardList/></span>
                        </div>
                        <div className='homepart3-6'>
                            <p>{result}+</p>
                        </div>
                        <div className='homepart3-7'>
                            <h3>Clients Worldwide</h3>
                        </div>
                    </div>

                    <div className='homepart3-4'>
                        <div className='homepart3-5'>
                            <span><FaUserTie  /></span>
                        </div>
                        <div className='homepart3-6'>
                            <p>{result1}+</p>
                        </div>
                        <div className='homepart3-7'>
                            <h3>New Clients Yearly</h3>
                        </div>
                    </div>

                    <div className='homepart3-4'>
                        <div className='homepart3-5'>
                            <span><FaUsers /></span>
                        </div>
                        <div className='homepart3-6'>
                            <p>{result2}+</p>
                        </div>
                        <div className='homepart3-7'>
                            <h3>Qualified Auditors</h3>
                        </div>
                    </div>

                    <div className='homepart3-4'>
                        <div className='homepart3-5'>
                            <span><CgFileDocument /></span>
                        </div>
                        <div className='homepart3-6'>
                            <p>{result3}+</p>
                        </div>
                        <div className='homepart3-7'>
                            <h3>New Clients Yearly</h3>
                        </div>
                    </div>

                    <div className='homepart3-4'>
                        <div className='homepart3-5'>
                            <span><IoDocument /></span>
                        </div>
                        <div className='homepart3-6'>
                            <p>{result4}+</p>
                        </div>
                        <div className='homepart3-7'>
                            <h3>New Clients Yearly</h3>
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
    </div>
  )
}

export default HomePart3