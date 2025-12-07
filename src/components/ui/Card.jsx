import React from 'react'

const Card = ({cardItem}) => {
    const{ img  , title , description , color , bgColor }=cardItem
    
  return (
    <div className='bg-white text-black p-6 rounded-md'>
    <span className='p-3 text-xl inline-block rounded-md' style={{color:color , backgroundColor:bgColor}}>{img}</span>
    <h2 className='my-1.5 text-xl text-[#252842]'>{title}</h2>
    <span className="line block w-16 rounded font-semibold h-0.5 bg-[#e74040]"></span>
    <p className='mt-3'>{description}</p>

    </div>
  )
}

export default Card