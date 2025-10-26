import React from 'react'

const Footer = () => {
    return (
        <section className="-space pt-7 pb-3 border-t border-black-300 flex justify-center items-center flex-wrap gap-5" >
            <div className="text-white-500 flex gap-2 ">
                <p>Terms & Conditions</p>
                <p>|</p>
                <p>Privacy Policy</p>
            </div>

            <div className="flex gap-3">
                <div className="social-icon">
                    <img src="/assets/github.svg" alt="github" className="w-1/2 h-1/2"/>
                </div>
                <div className="social-icon">
                    <img src="/assets/twitter.svg" alt="twitter" className="w-1/2 h-1/2"/>
                </div>
                <div className="social-icon">
                    <img src="/assets/instagram.svg" alt="instagram" className="w-1/2 h-1/2"/>
                </div>
            </div>
            <p className="text-white-500"> ©2025 SerraAksoy. Tüm hakları saklıdır.</p>
        </section>
    )
}
export default Footer
