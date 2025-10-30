import React from 'react'
import "./ReadygmpPart4.css";
import ready3 from "../public/ready3.jpg"

const ReadyGmpPart4 = () => {
  return (
    <div>
        <div className='readygmppart4'>
            <div className='readygmppart4-1'>
                <div className='readygmppart4-1-2'>
                    <span>Gallery</span>
                </div>
                <div className='readygmppart4-1-3'>
                    <h1>Our <span>Work </span>in Action</h1>
                    <p>See examples of our GMP audit reports and documentation.</p>
                </div>
            </div>

            <div>
                <div className='readygmppart4-2'>
                    <img src={ready3} />
                </div>
            </div>

            
        </div>
    </div>
  )
}

export default ReadyGmpPart4