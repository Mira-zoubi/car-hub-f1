'use client';
import React from 'react'
import ButtonProps from '@/Types'

const CustomButton = ({title,containerStyle, handleClick, btnType  } : ButtonProps) => {
  
  return (
   
      <button 
      disabled={true}
      type={btnType}
      className={`custom-btn ${containerStyle}` }
      onClick={handleClick}
      > 
        <span className={`flex-1`}>{title}</span>
      </button>

  )
}

export default CustomButton
