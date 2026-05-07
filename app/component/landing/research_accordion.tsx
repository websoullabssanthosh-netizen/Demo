'use client'
import { useState } from 'react'
import Image from 'next/image'
import { Star, Info, Play, User, Globe, Share2, X, Calendar } from 'lucide-react'

import { BarChart3, TrendingUp } from 'lucide-react'
import { Check, Package } from 'lucide-react'

import { ArrowRight } from 'lucide-react'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
import Mybuttons from '../MyButton'
import Trust from '../trust'
import Footer from '../footer'
export default function research_accordion() {
  const [showVideo, setShowVideo] = useState(false)
  const videoSrc = 'https://www.youtube.com/embed/VhBl3dHT5SY?autoplay=1'
  let arr = [{
    title: 'User Research',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus.',
    image: '/researchImage.jpg',
    tags: ['Data Insights', 'User Journey', 'User Interviews'],
    projectCount: 40
  }, {
    title: 'Usability Testing',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus.',
    image: '/usabilityImage.jpg',
    tags: ['User Feedback', 'Task Analysis', 'Usability Metrics'],
    projectCount: 30
  }, {
    title: 'Wireframe Design',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus.',
    image: '/wireframeImage.jpg',
    tags: ['Design', 'Prototyping', 'User Interface'],
    projectCount: 20
  }]

  let firstprojects = [
    {
      title: 'Auralink - Streaming Apps',
      category: 'UI/UX Design',
      image: '/people1.jpg'
    },
    {
      title: 'Auralink - Streaming Apps',
      category: 'UI/UX Design',
      image: '/people1.jpg'
    },

  ]
  let secondProjects = [
    {
      title: 'Auralink - Streaming Apps',
      category: 'UI/UX Design',
      image: '/people1.jpg'
    },
    {
      title: 'Auralink - Streaming Apps',
      category: 'UI/UX Design',
      image: '/people1.jpg'
    }
  ]

  let blogPosts = [
    {
      image: '/people1.jpg',
      date: '20',
      month: 'Feb',
      category: 'Design',
      title: 'Turning Ideas Into Reality',
      excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
    },
    {
      image: '/people2.jpg',
      date: '20',
      month: 'Feb',
      category: 'Strategy',
      title: 'Modern Businesses Thrive Online',
      excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
    },
    {
      image: '/people3.jpg',
      date: '20',
      month: 'Feb',
      category: 'UX',
      title: 'Why Startups Trust Design',
      excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
    }
  ]

  const features = [
    'Lorem ipsum dolor sit, consectetur',
    'adipiscing elit, sed do eiusmod',
    'tempor incididunt ut labore',
    'ullamco laboris nisi ut aliquip',
  ]





  return (
    <div className='bg-black '>
      <div className='container m-auto'>
        {/* accordion */}
        <div className="w-full  bg-black text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
            <Accordion type="single" collapsible defaultValue="research" className="w-full">
              {/* User Research */}
              {arr.map((item, index) => {
                return (
                  <AccordionItem key={index} value={`item-${index}`} className="border-gray-700">
                    <AccordionTrigger className="text-gray-400 hover:text-white text-2xl md:text-4xl font-light">
                      {item.title}
                    </AccordionTrigger>
                    <AccordionContent className='h-full'>
                      <div className="  flex flex-col md:flex-row gap-6 md:gap-12 text-center md:text-start py-8 px-0">
                        {/* Left Section - Label & Tabs */}
                        <div className="flex flex-col gap-6 md:gap-8 min-w-fit">
                          <div className="text-xs font-mono text-white">
                            [01]
                          </div>
                          <div className=" w-[200px] flex  gap-2 md:flex-wrap  m-auto  ">
                            {item.tags.map(
                              (tab, index) => (
                                <button key={index} className='text-xs  border-0 rounded-xl p-2 bg-gray-800 hover:bg-gray-600 '>{tab}</button>
                              )
                            )}
                          </div>
                        </div>

                        {/* Center Section - Detail Text */}
                        <div className=" flex flex-col justify-end   flex-1 space-y-3">
                          <p className="text-xs text-white font-mono">Detail :</p>
                          <p className="text-xs text-gray-400 leading-relaxed max-w-md">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex flex-col items-center md:items-end gap-3 justify-end flex-1 space-y-3">
                          <img
                            src={item.image}
                            alt="hello"
                            className="rounded-xl w-full max-w-[250px] h-[200px] object-cover"
                          />
                        </div>

                        <div className=" flex flex-row  md:flex-col justify-between items-center    flex-1 space-y-3">
                          <p className="text-xs text-white font-mono">[{item.projectCount}+ Project]</p>
                          {/* <Circle className="w-8 h-8 md:w-10 md:h-10 text-gray-500" /> */}
                          <ArrowRight className='w-6 md:w-8 h-6 md:h-8 md:h-8 p-1 text-black bg-gray-400 rounded-xl' />
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                )
              })}

            </Accordion>
          </div>
        </div>
        {/* end of accordion */}

        {/* start */}

        <div className=" py-2  px-8">
          <div className="mx-auto max-w-7xl ">
            <div className="flex flex-col  gap-8 md:flex-row md:items-start md:justify-between md:gap-12">
              {/* Left Side - Projects Label */}
              <div className="flex flex-row  justify-center md:justify-end my-2">
                <div className=" text-center flex items-center  gap-2 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-white" />
                  <span className="text-white/60 text-sm tracking-wide">(PROJECTS)</span>
                </div>
              </div>


              {/* Right Side - Description and CTA */}
              <div className="flex  flex-col  items-center md:items-start gap-6 ">
                <p className="text-gray-400 text-base leading-relaxed max-w-lg text-center md:text-left">
                  Lorem  ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
                </p>

                {/* Learn More Button */}
                <Mybuttons text="Learn More" />


              </div>
            </div>
          </div>
        </div>
      </div>
      {/* end */}

      {/* start */}

      <div className="flex flex-col md:grid grid-cols-2 grid-cols-[auto_500px] gap-18 bg-black min-h-screen p-6 md:p-10">
        {firstprojects.map((project, index) => {
          return (


            <div key={index} >

              {/* BIG CARD */}
              <div>
                <img
                  src={project.image}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className=" inset-0 bg-gradient-to-t from-black/80 to-transparent p-6 flex  justify-between">
                <div>
                  <p className="text-xs text-gray-400 mb-1">{project.category}</p>
                  <h2 className="text-white text-lg md:text-xl font-semibold">
                    {project.title}
                  </h2>
                </div>


                <div className=" w-10 h-10 bg-white p-2 rounded-full">
                  →
                </div>
              </div>





            </div>
          )
        })}
      </div>

      {/* end */}

      {/* second grid */}
      <div className="flex flex-col md:grid grid-cols-3 grid-cols-[auto_400px_400px] gap-18 bg-black min-h-screen p-6 md:p-10">
        <div>
          {/* empty div */}
        </div>
        {secondProjects.map((project, index) => {
          return (


            <div key={index} >

              {/* BIG CARD */}
              <div className=" ">
                <img
                  src={project.image}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className=" inset-0 bg-gradient-to-t from-black/80 to-transparent p-6 flex  justify-between">
                <div>
                  <p className="text-xs text-gray-400 mb-1">{project.category}</p>
                  <h2 className="text-white text-lg md:text-xl font-semibold">
                    {project.title}
                  </h2>
                </div>


                <div className=" w-10 h-10 bg-white p-2 rounded-full">
                  →
                </div>
              </div>
            </div>


          )
        })}





      </div>
      {/* end of secondgrid */}

      {/* Affordable packages */}

      <section className="text-center md:text-start w-full bg-slate-950 text-white px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto ">
          {/* Label */}
          <div className="flex m-auto  justify-center md:justify-start items-center gap-2 mb-6 sm:mb-8">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="text-sm sm:text-base text-gray-300">(PRICING)</div>
          </div>

          {/* Main Content Container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center lg:items-center">
            {/* Left Content */}
            <div className="flex flex-col justify-start pt-0 lg:pt-4">
              {/* Heading */}
              <h1 className="text-3xl sm:text-5xl lg:text-5xl    leading-tight mb-6 sm:mb-8 text-white">
                Affordable Packages
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg text-gray-400 mb-8 sm:mb-10 leading-relaxed max-w-md">
                No hidden fees. No long-term contracts. Just scalable performance,{' '}
                <br className="hidden sm:block" />
                tailored to your goals.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                {/* <Mybuttons  text='starter' />
                <Mybuttons text='growth' /> */}
                <button className="px-6 sm:px-7 py-2.5 sm:py-3 bg-white text-black rounded-full font-semibold text-sm sm:text-base flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors">
                  Starter<BarChart3 size={18} />
                  
                </button>
                <button className="px-6 sm:px-7 py-2.5 sm:py-3 bg-slate-800 text-white rounded-full font-semibold text-sm sm:text-base flex items-center justify-center gap-2 hover:bg-slate-700 transition-colors border border-slate-700">
                  Growth<TrendingUp size={18} />
                  
                </button>
              </div>
            </div>

            <div className="flex flex-col items-start lg:items-end lg:pt-4 ">
              <Trust />
            </div>
          </div>
          {/* Right Content - Social Proof */}
          {/*  */}


        </div>
      </section>

      {/* end of affordable packages */}

      {/* review section */}

      <section className="w-full bg-slate-950 text-white px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Left Card - Testimonial */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 flex flex-col">
            {/* Profile Section */}
            <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-blue-400 via-cyan-400 to-purple-500 flex-shrink-0"></div>
              <div className="min-w-0">
                <h3 className="font-semibold text-sm sm:text-base text-white truncate">Juliana Silva</h3>
                <p className="text-xs sm:text-sm text-gray-400">Our Client</p>
              </div>
            </div>

            <div className='bg-white rounded p-4'>

                  {/* Stars */}
            <div className="flex gap-1 mb-4 sm:mb-5">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-lg sm:text-xl text-yellow-400">★</span>
              ))}
            </div>

            {/* Quote */}
            <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 leading-relaxed flex-grow">
              No hidden fees. No long-term contracts. Just scalable performance, tailored to your.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-400 text-black rounded-full text-xs sm:text-sm font-medium hover:bg-gray-700 transition-colors cursor-pointer">
                #Reviews
              </span>
              <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-400 text-black rounded-full text-xs sm:text-sm font-medium hover:bg-gray-700 transition-colors cursor-pointer">
                #Testimonial
              </span>
            </div>
            </div>
            
          </div>

          {/* Middle Card - Pricing */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8 flex flex-col relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)',
              }}></div>
            </div>

            <div className="relative z-10">
              {/* Icon and Title */}
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0">
                  <Package size={20} className="sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm sm:text-base text-white truncate">One Time Project Fee</h3>
                  <p className="text-xs sm:text-sm text-gray-400">Special Price</p>
                </div>
              </div>

              {/* Price */}
              <div className="mb-6 sm:mb-8 pt-4">
                <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-3 sm:mb-4">
                  $3,490
                </h2>
                <p className="text-sm sm:text-base text-gray-400">
                  Lorem ipsum dolor sit amet, consectetur.
                </p>
              </div>

              {/* Button */}
              <button className="w-full px-6 sm:px-8 py-2.5 sm:py-3 bg-gray-300 hover:bg-gray-600 text-black rounded-full font-semibold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors mb-4">
                Choose Plan
                <span className="text-lg">→</span>
              </button>
            </div>
          </div>

          {/* Right Card - Features */}
          <div className="bg-white text-gray-900 rounded-2xl p-6 sm:p-8 flex flex-col">
            {/* Header */}
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-6 sm:mb-8">
              What&apos;s Included?
            </h3>

            {/* Features List */}
            <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-10 flex-grow">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3 sm:gap-4">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Delivery Time */}
            <div className="flex items-center justify-between pt-6 sm:pt-8 border-t border-gray-200">
              <span className="text-xs sm:text-sm font-semibold text-gray-600 uppercase tracking-wide">
                DELIVERY TIME
              </span>
              <span className="text-sm sm:text-base font-semibold text-gray-900">
                2 - 3 Weeks
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
      {/* end of review section */}

      { /*testimonial section */}

      <section className="min-h-screen bg-slate-950 text-white p-4 sm:p-8 lg:p-12">
        {/* Label */}
        

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 items-start">
          {/* Left Column - Testimonials */}
          <div className="space-y-4 sm:space-y-6 order-2  md:order-1">
            {/* First Testimonial Card */}
            
              {/* Client Info */}
              <div className="flex flex-col md:flex-row items-center gap-2 sm:gap-3 mb-4">
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src="/people1.jpg"
                    alt="Juliana Silva"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-white">Juliana Silva</h3>
                  <p className="text-center md:text-left text-xs sm:text-sm text-amber-600">Our Client</p>
                </div>
              </div>

              

            <div className="flex justify-center md:justify-start gap-1 mb-4 sm:mb-5">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-lg sm:text-xl text-yellow-400">★</span>
              ))}
            </div>
            <div className="bg-slate-900 rounded-2xl p-4 sm:p-6 border border-slate-800">
              {/* Testimonial Text */}
              <p className="text-xs sm:text-sm text-gray-300 mb-4 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua
              </p>
              
              {/* Second Testimonial Card */}
            <div >
              {/* Client Info */}
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src="/people2.jpg"
                    alt="Gadis Maddie"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  
                  <h3 className="text-sm sm:text-base font-semibold text-white">Gadis Maddie</h3>
                  <p className="text-xs sm:text-sm text-white">Our Client</p>
                </div>
              </div>
            </div>
              
            </div>

            
          </div>

          {/* Center Column - Large Image */}
          <div className="flex items-center justify-center md:col-span-1 order-3 md:order-2"> 
            <div className="relative w-full aspect-square max-w-sm rounded-3xl overflow-hidden border-2 border-slate-800 shadow-2xl">
              <Image
                src="/people3.jpg"
                alt="Client testimonial professional headshot"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column - Review Info */}
          <div className="text-center md:text-start flex flex-col justify-start gap-6 sm:gap-8 order-1 md:order-3">
            <div className='flex justify-center md:justify-start '>
                <div className="my-2 text-xs sm:text-sm tracking-widest text-gray-400 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  (TESTIMONIAL)
                </div>
            </div>
            
            {/* Heading */}
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-tight text-balance">
                Our Client&apos;s Review
              </h2>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                No hidden fees. No long-term contracts. Just scalable performance, tailored to your goals.
              </p>
            </div>

            {/* Follow Us Section */}
            <div className="flex flex-col md:flex-row justify-between items-baseline pt-4 sm:pt-6 border-t border-slate-800">
              <h3 className="text-sm sm:text-base font-semibold text-white mb-4 sm:mb-5 tracking-wide">
                Follow Us
              </h3>
              <div className="flex gap-3 sm:gap-4">
              <button
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-slate-700 bg-slate-900 flex items-center justify-center hover:bg-slate-800 transition-colors"
                aria-label="Info"
              >
                <Info size={20} className="text-white" />
              </button>
              <button
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-slate-700 bg-slate-900 flex items-center justify-center hover:bg-slate-800 transition-colors"
                aria-label="Twitter"
              >
                <User size={20} className="text-white" />
              </button>
              <button
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-slate-700 bg-slate-900 flex items-center justify-center hover:bg-slate-800 transition-colors"
                aria-label="YouTube"
              >
                <Play size={20} className="text-white" />
              </button>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/*end of testimonial section */}

      {/* FAQ section */}
      <section className="min-h-screen bg-black text-white px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto text-center md:text-start">
          <div className="grid  grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            {/* Left Side - Video/Image */}
            <div className="flex flex-col gap-8">
              <div>
                <h1 className="text-5xl  lg:text-6xl mx-3 md:mx-0   leading-tight mb-6 sm:mb-8">
                  Need Help?<br />Start Here!
                </h1>
              </div>
              
              {/* Video Thumbnail */}
              <div className=" hidden md:block relative w-full aspect-square max-w-md rounded-3xl overflow-hidden cursor-pointer group">
                <img
                  src="/people1.jpg"
                  alt="Help video thumbnail"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition duration-300 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setShowVideo(true)}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors"
                    aria-label="Play video"
                  >
                    <Play size={32} className="text-black ml-1" fill="currentColor" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side - FAQ */}
            <div className="flex flex-col gap-8">

              
              
                


              {/* FAQ Header */}
              <div className='flex flex-col md:flex-row  items-center gap-2'>
                <div>
                  <div className="inline-flex items-center gap-2 mb-6">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span className="text-xs sm:text-sm tracking-widest text-gray-400">(FAQ)</span>
                  </div>
                
                  <p className="hidden md:block w-3/4 text-sm sm:text-base text-gray-300 mb-6 leading-relaxed max-w-md">
                    No hidden fees. No long-term contracts. Just scalable performance.
                  </p>
                </div>
                <p className="md:hidden w-3/4 text-sm sm:text-base text-gray-300 mb-6 leading-relaxed max-w-md">
                    No hidden fees. No long-term contracts. Just scalable performance.
                  </p>

                {/* View More Button */}
                <Mybuttons text="View More" />
              </div>

              <div className="md:hidden  relative w-full aspect-square max-w-md rounded-3xl overflow-hidden cursor-pointer group">
                <img
                  src="/people1.jpg"
                  alt="Help video thumbnail"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition duration-300 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setShowVideo(true)}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors"
                    aria-label="Play video"
                  >
                    <Play size={32} className="text-black ml-1" fill="currentColor" />
                  </button>
                </div>
              </div>

              {/* FAQ Accordion */}
              <div className="space-y-4 sm:space-y-5">
                <Accordion type="single" collapsible className="w-full " >
                  {[
                    {
                      question: 'How To Change My Photo From Admin Dashboard?',
                      answer: 'You can easily update your profile photo from the admin dashboard by navigating to your account settings and selecting the photo upload option.'
                    },
                    {
                      question: 'How To Change My Password Easily?',
                      answer: 'Go to Settings > Security > Change Password. Enter your current password and your new password twice to confirm the change.'
                    },
                    {
                      question: 'How To Change My Subscription Plan Using PayPal',
                      answer: 'Navigate to your billing section, select a new plan, and choose PayPal as your payment method during checkout.'
                    }
                  ].map((faq, index) => (
                    <AccordionItem key={index} value={`faq-${index}`} >
                      <AccordionTrigger className="  text-gray-200 border-gray-700 rounded-full px-3 my-3 hover:text-white text-base sm:text-lg font-medium py-4 sm:py-5">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-400 text-sm sm:text-base leading-relaxed pb-4 sm:pb-5">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/*end of FAQ section */}

      {showVideo ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-black shadow-2xl">
            <button
              onClick={() => setShowVideo(false)}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition"
              aria-label="Close video"
            >
              ×
            </button>
            <div className="aspect-video bg-black">
              <iframe
                className="h-full w-full"
                src={videoSrc}
                title="Help video"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* end */}

      {/* blog section */}
      <section className="bg-black text-white px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center gap-4 text-center">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-white/50">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              (OUR BLOG)
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">
              See Our Latest Blog
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {blogPosts.map((post, index) => (
              <article key={index} className="group overflow-hidden rounded-[32px] bg-slate-950 shadow-[0_30px_80px_rgba(0,0,0,0.35)] transition duration-500 hover:-translate-y-1">
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[340px]"
                  />
                  <div className="absolute left-4 bottom-4 rounded-full bg-white/90 px-3 py-2 text-slate-950 shadow-xl shadow-black/20 flex items-center gap-3">
                    <span className="text-lg font-semibold leading-none">{post.date}</span>
                    <span className="text-[10px] uppercase tracking-[0.35em] font-semibold">{post.month}</span>
                  </div>
                </div>
                <div className="text-center md:text-start space-y-4 p-6 sm:p-8">
                  <div className="text-xs  text-white/50 "><Calendar className="w-4 h-4 inline mx-2" />February 20, 2026</div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-sm leading-6 text-gray-400">
                    {post.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* end of blog section */}
        
        <Footer />
      
      {/* end of footer */}

    </div>
  );
}