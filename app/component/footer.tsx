import { Star, Info, Play, User, Globe, Share2, X, Calendar } from 'lucide-react'

import Mybuttons from "./MyButton"
import { ArrowRight } from "lucide-react"
export default function footer(){
    return (
        <div>
            {/* footer */}
      <footer className="relative overflow-hidden bg-black text-white px-4 sm:px-6 lg:px-8 py-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),transparent_35%)] opacity-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 xl:gap-16">
            <div className="space-y-6 ">
                  <h2 className="inline  text-4xl sm:text-5xl lg:text-6xl  leading-tight">
                    Got A Project?<br />Let’s Talk.
                    <div className="inline flex items-center gap-3">
                      <button className="inline-flex items-center justify-center rounded-full border border-white/10 bg-gray-300 p-2 text-black">
                        <ArrowRight  />
                      </button>
                    </div>
                  </h2>
            </div>
            <Mybuttons text="Let's join us" />
          </div>
          
            <div className="text-center md:text-start md:grid grid-cols-1 md:grid-cols-[auto_auto_auto] gap-12 mt-16">
                 
              <div className=" flex justify-center md:justify-start items-center gap-3">
                <a href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10">
                    <Globe className="h-4 w-4" />
                </a>
                <a href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10">
                    <X className="h-4 w-4" />
                </a>
                <a href="#" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10">
                    <Share2 className="h-4 w-4" />
                </a>
              </div>
              <div className="space-y-3 my-6">
                    <p className="text-sm  text-white/50">Contact Us</p>
                    <p className="text-sm md:text-3xl font-semibold">+1 234-567-890</p>
                  </div>
              <div>
                {/* empty */}
              </div>
              <div className="my-6 flex   md:justify-start justify-center flex-wrap gap-4 text-sm text-white/70">
                  {['Home', 'About Us', 'Services', 'Work', 'Pricing', 'Blog', 'Terms & Conditions'].map((link, index) => (
                    <span key={index} className="after:content-['/'] last:after:content-[''] after:ml-4 after:text-white/40 underline underline-offset-4 hover:text-white transition cursor-pointer">
                      {link}
                    </span>
                  ))}
              </div>
              <div className="space-y-3 my-6">
                    <p className="text-sm  text-white/50">Location</p>
                    <p className="text-sm md:text-3xl font-semibold">2971 Al-Hamra Street,<br />Damascus, Syria</p>
                  </div>
                  <div className="space-y-3 my-6">
                    <p className="text-sm  text-white/50">Email Address</p>
                    <p className="text-sm md:text-3xl font-semibold">Hello@Uxora.Studio</p>
                  </div>
              
                  
                  
            </div>
            <div className="border-t border-white/10 pt-8 text-center md:text-start text-sm text-white/50">
              Copyright © 2026 Uxora | Template Kit by Kitpro
            </div>
          
        </div>
      </footer>
        </div>
    )
}