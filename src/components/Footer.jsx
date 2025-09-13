import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {


    return (
        <div className="px-6 md:px-16 lg:px-36 mt-40 w-full text-gray-300">
            <div className="flex flex-col md:flex-row justify-between w-full gap-10
             border-b border-gray-500 pb-14">
                <div className="md:max-w-96">
                    <img alt="logo" 
                      className="w-36 h-auto" src={assets.logo} />
                    <p className="mt-6 text-sm">
                        List your Show  Got a show, event, activity or a great experience? Partner with us & get listed on QuickShow
                    </p>
                    <div className="flex items-center gap-2 mt-4">
                        <img src={assets.googlePlay} alt="google play" 
                        className="h-9 w-auto" />
                        <img src={assets.appStore} alt="app store" 
                        className="h-9 w-auto" />
                    </div>
                </div>
                <div className="flex-1 flex items-start md:justify-end gap-20 md:gap-40">
                    <div>
                        <h2 className="font-semibold mb-5">Company</h2>
                        <ul className="text-sm space-y-2">
                            <li><a href="/">Home</a></li>
                            <li><a href="#">About us</a></li>
                            <li><a href="#">Contact us</a></li>
                            <li><a href="#">Privacy policy</a></li>
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-semibold mb-5">Get in touch</h2>
                        <div className="text-sm space-y-2">
                            <p className='cursor-pointer'>+91 8072482601</p>
                            <p className='cursor-pointer'>quickshow@example.com</p>
                        </div>
                    </div>
                </div>
            </div>
            <p className="pt-4 text-center text-sm pb-5">
                Copyright {new Date().getFullYear()} © <a href="https://prebuiltui.com"> QuickShow</a>. All Right Reserved.
            </p>
        </div>
    )
  
}

export default Footer