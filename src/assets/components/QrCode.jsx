import React, { Component } from 'react'


function QrCode(){    return(
    <div className="card flex flex-col items-center justify-center w-[320px] h-[499px] bg-[var(--white)] rounded-[20px]  shadow-lg p-[16px]">
       
        
            <div className="w-[288px]  h-[288px] flex items-center justify-center bg-[var(--color-blue)] rounded-[10px] overflow-hidden mb-[24px]">
                <img className='w-full h-full object-contain ' src="src/assets/images/image-qr-code.png" alt="" />
            </div> 
            <div className="text-container width-[288px] height-[131px]">
                <h1 className="text-center text-[22px] leading-tight font-bold mb-[24px] text-[var(--slate-900)]">Improve your front-end skills by building projects</h1>
                <p className=" mx-[16px] text-center text-[15px] text-[var(--slate-500)] mb-[40px]">Scan the QR code to visit Frontend Mentor and take your coding skills to the next level</p>
            </div>
    </div>
    )
    
}
export default QrCode;