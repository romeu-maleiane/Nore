/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowUpRight, ArrowDown, Instagram, Facebook, Asterisk, Plus, Twitter, Linkedin, Youtube, MoveUpRight } from "lucide-react";

export default function App() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center 0.25"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const xLeft = useTransform(smoothProgress, [0, 1], [-200, 200]);
  const xRight = useTransform(smoothProgress, [0, 1], [200, -200]);
  const yCenter = useTransform(smoothProgress, [0, 1], [150, -150]);

  const card1Rotate = useTransform(smoothProgress, [0, 1], [-4, -20]);
  const card1X = useTransform(smoothProgress, [0, 1], [0, -120]);
  const card1Y = useTransform(smoothProgress, [0, 1], [0, 40]);

  const card2Rotate = useTransform(smoothProgress, [0, 1], [4, 20]);
  const card2X = useTransform(smoothProgress, [0, 1], [0, 120]);
  const card2Y = useTransform(smoothProgress, [0, 1], [0, 40]);

  const card3Scale = useTransform(smoothProgress, [0, 1], [0.9, 1.05]);

  return (
    <div className="relative min-h-screen bg-[#050505] text-white font-sans selection:bg-white selection:text-black overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-[14px] md:px-12 flex items-center justify-between mix-blend-difference">
        
        {/* Left: Socials */}
        <div className="flex items-center gap-3 flex-1">
          <a href="#" className="w-[35px] h-[35px] rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-black transition-colors">
            <Instagram size={18} strokeWidth={1.5} />
          </a>
          <a href="#" className="w-[35px] h-[35px] rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-black transition-colors">
            <Facebook size={18} strokeWidth={1.5} />
          </a>
          <a href="#" className="w-[35px] h-[35px] rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-black transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>
          </a>
        </div>

        {/* Center: Logo */}
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="text-2xl md:text-3xl font-logo tracking-widest flex justify-center uppercase shrink-0"
        >
          NORE
        </motion.div>
        
        {/* Right: Button */}
        <div className="flex items-center justify-end flex-1">
          <a href="#" className="bg-white text-black px-5 py-[10px] rounded-full text-[10px] md:text-xs font-sans font-semibold uppercase tracking-widest hover:bg-gray-200 transition-colors">
            Get Nore Now!
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative w-full">
        
        {/* Hero Section */}
        <section className="relative w-full h-screen flex items-center justify-center pt-20 overflow-hidden">
          
          {/* Background Big Typography */}
          <div className="absolute inset-0 z-0 pointer-events-none pt-32 md:pt-40 pb-20 md:pb-24 px-6 md:px-12 opacity-90">
            <div className="w-full flex flex-col md:flex-row md:justify-between md:items-start gap-2 md:gap-0">
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[15vw] md:text-[12vw] leading-[0.8] tracking-tight lowercase text-white"
              >
                where
              </motion.div>
              <div className="flex flex-col items-end">
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[11vw] md:text-[8vw] leading-[0.8] tracking-tight lowercase flex items-center gap-4 text-white uppercase"
                >
                  <span className="text-[6vw] leading-[0.8] mb-[1vw] font-sans font-light">-</span> a style
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-[15vw] md:text-[12vw] leading-[0.8] tracking-tight lowercase text-white mt-[0vw] md:mt-[0vw]"
                >
                  moment
                </motion.div>
              </div>
            </div>
          </div>

          {/* Center Image */}
          <motion.div 
            initial={{ opacity: 0, y: 100, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[320px] md:max-w-[480px] h-[60vh] md:h-[80vh] translate-y-16 md:translate-y-24"
          >
            <motion.img 
              initial={{ scale: 1.05 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
              src="https://res.cloudinary.com/dsifzbr67/image/upload/t_focus/ChatGPT_Image_2_05_2026_01_29_00_bvkr7v.png" 
              alt="Model" 
              className="w-full h-full md:w-[480px] md:h-[470px] object-contain object-bottom scale-125 md:scale-150 origin-bottom"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Floating HUD Elements */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
            className="absolute top-[50%] left-8 md:left-12 z-20 text-xs font-mono tracking-widest opacity-60 uppercase"
          >
            [©2026]
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, rotate: -45 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.1, type: "spring" }}
            className="absolute top-[50%] left-32 md:left-48 z-20"
          >
            <Asterisk size={48} strokeWidth={1} className="bg-black text-[#189ef4]" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-12 md:bottom-24 left-8 md:left-24 z-20 max-w-[200px] md:max-w-[240px]"
          >
            <p className="text-[12px] leading-[17.75px] font-sans font-light opacity-80 text-white">
              From everyday essentials to statement pieces, our curated collection is designed to celebrate your style, wherever life takes you.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="absolute top-[15%] right-8 md:right-12 z-20"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center gap-2 text-[10px] md:text-xs font-mono tracking-widest opacity-60 uppercase"
            >
              [SCROLL DOWN]
              <ArrowDown size={14} className="opacity-80" />
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.25 }}
            className="absolute top-[65%] right-4 md:right-16 lg:right-32 z-20 hidden lg:block"
          >
            <p className="text-[10px] font-sans tracking-widest opacity-80 uppercase">// FASHION</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.3 }}
            className="absolute top-[68%] right-12 md:right-32 lg:right-48 z-20 hidden lg:flex flex-col items-start min-w-[180px]"
          >
            <p className="text-4xl md:text-5xl font-sans font-normal tracking-tight mb-2 text-left w-full">320K</p>
            <p className="text-[10px] uppercase tracking-widest opacity-80 text-left w-full">INFLUENCED PEOPLE</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-6 md:bottom-12 right-4 md:right-16 z-20 lg:max-w-[200px] max-w-[160px] text-left"
          >
            <p className="text-[12px] leading-[17.75px] font-sans font-light opacity-80 text-white">
              Step into effortless elegance with Nore Streetwear
            </p>
          </motion.div>

          {/* Bottom Blur Overlay */}
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#050505] to-transparent z-30 pointer-events-none" />
        </section>

        {/* New Section: Styles come and go */}
        <section ref={containerRef} className="relative w-full min-h-screen py-16 md:py-20 px-6 md:px-12 flex flex-col justify-center bg-[#050505]">
          <div className="max-w-[1400px] mx-auto w-full relative">
            
            {/* Split Decorative Title */}
            <div className="relative mb-20 md:mb-28 overflow-hidden py-10">
              <div className="flex justify-between items-start">
                <motion.h2 
                  style={{ x: xLeft }}
                  className="font-display italic text-[12vw] md:text-[8vw] leading-none tracking-tighter"
                >
                  Styles
                </motion.h2>
                <motion.h2 
                  style={{ x: xRight }}
                  className="font-display text-[12vw] md:text-[8vw] leading-none tracking-tighter text-right"
                >
                  come and go,
                </motion.h2>
              </div>

              <div className="flex justify-center my-4">
                <motion.h2 
                  style={{ y: yCenter }}
                  className="font-display text-[12vw] md:text-[8vw] leading-none tracking-tighter"
                >
                  but fashion will evolve
                </motion.h2>
              </div>

              <div className="flex justify-end">
                <motion.h2 
                  style={{ x: xRight }}
                  className="font-display italic text-[12vw] md:text-[8vw] leading-none tracking-tighter"
                >
                  according to the times
                </motion.h2>
              </div>
            </div>

            {/* Central Photo Stack */}
            <div className="flex justify-center mb-20 relative">
              <div 
                className="relative group flex items-center justify-center w-full min-h-[400px] md:min-h-[650px] overflow-visible"
              >
                {/* Background Image 1 (Left) */}
                <motion.div 
                  style={{ rotate: card1Rotate, x: card1X, y: card1Y }}
                  className="absolute z-0 w-[240px] h-[320px] md:w-[380px] md:h-[520px] overflow-hidden border-[4px] md:border-[8px] border-white/5 rounded-sm bg-[#111] shadow-2xl origin-bottom"
                >
                  <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=800" alt="Model 1" className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                </motion.div>

                {/* Background Image 2 (Right) */}
                <motion.div 
                  style={{ rotate: card2Rotate, x: card2X, y: card2Y }}
                  className="absolute z-0 w-[240px] h-[320px] md:w-[380px] md:h-[520px] overflow-hidden border-[4px] md:border-[8px] border-white/5 rounded-sm bg-[#111] shadow-2xl origin-bottom"
                >
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800" alt="Model 2" className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                </motion.div>
                
                {/* Main Image Container */}
                <motion.div 
                  style={{ scale: card3Scale }}
                  className="relative z-10 w-[280px] h-[380px] md:w-[450px] md:h-[600px] overflow-hidden border-[8px] border-white/5 rounded-sm bg-[#111] shadow-2xl"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800" 
                    alt="Fashion Evolution" 
                    className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Decorative Plus Icon */}
                  <div className="absolute top-4 right-4">
                    <Plus className="text-white opacity-50" size={24} />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Bottom Content Bar */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 pt-12">
              <div className="max-w-[500px]">
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-sm md:text-base leading-relaxed opacity-60 font-light"
                >
                  Discover unique pieces that elevate your fashion statement, reflecting the essence of who you are. Embrace the journey of self-expression and redefine your style narrative with us.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <a 
                  href="#" 
                  className="group flex items-center gap-2 text-sm uppercase tracking-[0.2em] font-medium border-b border-white/40 pb-1 hover:border-white transition-all"
                >
                  Detail more
                  <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </motion.div>
            </div>

          </div>
        </section>

        {/* OUR COLLECTION Section */}
        <section className="relative w-full py-16 md:py-20 px-6 md:px-12 bg-[#050505]">
          <div className="max-w-[1400px] mx-auto">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="font-display text-[10vw] md:text-[6vw] uppercase leading-none tracking-tighter"
              >
                Our Collection
              </motion.h2>
              
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="max-w-[300px] text-right"
              >
                <div className="flex justify-end gap-1 text-[#189ef4] mb-2">
                  <Asterisk size={24} /><Asterisk size={24} />
                </div>
                <p className="text-xs uppercase tracking-widest opacity-60 leading-relaxed font-light">
                  Experience the joy of looking and feeling your best in our fabulous summer collection.
                </p>
              </motion.div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-20">
              {[
                { id: 1, cat: "OUTER", title: "AURIA SHAWL COLLAR BLAZER", img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800" },
                { id: 2, cat: "CARDIGANS", title: "BAYLEIGH LONG CARDIGAN", img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800" },
                { id: 3, cat: "TOPS", title: "JAELIA CROP TOPS CAMISOLE", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800" },
                { id: 4, cat: "PANTS", title: "LAYLIA TAILORED LIL SHORTS", img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800" },
                { id: 5, cat: "SHORTS", title: "AMITA TAILORED COTTON SHORTS", img: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&q=80&w=800" },
                { id: 6, cat: "SKIRT", title: "ELINIE PLEATED MIDDI SKIRT", img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=800" }
              ].map((item, idx) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative flex flex-col"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#111] rounded-sm mb-6">
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-90 grayscale-[20%] group-hover:grayscale-0"
                    />
                    
                    {/* Floating Info */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-white text-black px-3 py-1 text-[10px] font-bold uppercase rounded-full">
                        {item.cat}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 group-hover:opacity-100 transition-opacity">
                      <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-3 py-1 text-[10px] font-bold uppercase rounded-full">
                        $149.00
                      </span>
                    </div>

                    {/* Hover Overlay Icon */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black">
                         <Plus size={20} />
                       </div>
                    </div>
                  </div>

                  {/* Title Area */}
                  <div className="relative">
                    <h3 className="font-display text-4xl leading-none uppercase tracking-tighter mb-1 pr-12">
                      {item.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* View More Button */}
            <div className="flex justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-12 py-6 rounded-full border border-white/20 flex items-center gap-4 hover:bg-white hover:text-black transition-all duration-300"
              >
                <span className="font-display text-2xl uppercase tracking-tighter">View More Collection</span>
                <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.button>
            </div>

          </div>
        </section>

        {/* Marquee Section */}
        <div className="w-full overflow-hidden bg-[#050505] py-8">
          <motion.div 
            className="flex whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 20, ease: "linear", repeat: Infinity }}
          >
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center gap-8 px-4 font-display text-4xl md:text-6xl uppercase tracking-tighter">
                <span>GOOD QUALITY</span>
                <div className="flex -space-x-3 md:-space-x-4">
                  <div className="w-8 h-8 md:w-12 md:h-12 rounded-full border border-white" />
                  <div className="w-8 h-8 md:w-12 md:h-12 rounded-full border border-white" />
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Winter Hero Section */}
        <section className="relative w-full px-6 md:px-12 pb-20 md:pb-32 bg-[#050505]">
          <div className="max-w-[1400px] mx-auto">
            <div className="relative w-full aspect-square md:aspect-[21/9] rounded-[2rem] overflow-hidden bg-[#111]">
              <img
                src="https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=2000"
                alt="Winter Collection"
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center shadow-lg">
                <h2 className="font-display text-[13vw] md:text-[9vw] uppercase leading-[0.85] tracking-tighter text-white text-center">
                  Get yourself a <br />
                  something to <br />
                  wear in this <br />
                  winter
                </h2>
              </div>
            </div>
          </div>
        </section>
        
        {/* Premium Footer Section */}
        <footer className="relative w-full bg-[#050505] text-white pt-32 pb-8 px-6 md:px-12 border-t border-white/10 z-20 overflow-hidden">
          <div className="max-w-[1400px] mx-auto">
            {/* Top Statement */}
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-24 lg:mb-32">
              {/* Premium abstract logo recreation */}
              <motion.div 
                initial={{ opacity: 0, rotate: -90 }}
                whileInView={{ opacity: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-20 h-20 md:w-24 md:h-24 grid grid-cols-2 grid-rows-2 gap-1 flex-shrink-0"
              >
                <div className="bg-white rounded-tl-full rounded-tr-full rounded-bl-full flex items-center justify-center"></div>
                <div className="border-[3px] border-white rounded-full"></div>
                <div className="border-[3px] border-white rounded-full bg-transparent flex items-end overflow-hidden">
                   <div className="w-full h-1/2 bg-white" />
                </div>
                <div className="bg-white rounded-br-full rounded-tr-full text-black flex items-center justify-center"></div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="font-display text-3xl md:text-5xl lg:text-7xl leading-[1.1] tracking-tighter max-w-[50rem]">
                  Creating fashion products that are <span className="italic opacity-60">innovative</span>, high-quality, and in accordance with the latest trends.
                </h3>
              </motion.div>
            </div>

            {/* Links Grid */}
            <div className="flex flex-col md:flex-row justify-between w-full gap-12 lg:gap-8 mb-24">
              <div className="flex flex-col">
                <p className="text-[10px] font-sans font-bold tracking-[0.2em] uppercase opacity-40 mb-6 md:mb-10">Call Center</p>
                <a href="#" className="group flex items-center gap-2 text-sm md:text-base font-light hover:text-white transition-colors mb-3 w-fit border-b border-transparent hover:border-white pb-1">
                  hello@norestreetwear.com
                </a>
                <a href="#" className="group flex items-center gap-2 text-sm md:text-base font-light hover:text-white transition-colors w-fit border-b border-transparent hover:border-white pb-1">
                  +1 765 001 2424
                </a>
              </div>

              <div className="flex flex-col">
                <p className="text-[10px] font-sans font-bold tracking-[0.2em] uppercase opacity-40 mb-6 md:mb-10">House of Nore</p>
                <p className="text-sm md:text-base font-light mb-3 opacity-80">80 East 20th Street</p>
                <p className="text-sm md:text-base font-light opacity-80">Los Angeles, 70500</p>
              </div>

              <div className="flex flex-col lg:items-end">
                <div className="flex gap-6 mb-8 md:mb-10">
                  <a href="#" className="opacity-60 hover:opacity-100 transition-all hover:-translate-y-1">
                    <Twitter size={20} strokeWidth={1.5} />
                  </a>
                  <a href="#" className="opacity-60 hover:opacity-100 transition-all hover:-translate-y-1">
                    <Instagram size={20} strokeWidth={1.5} />
                  </a>
                  <a href="#" className="opacity-60 hover:opacity-100 transition-all hover:-translate-y-1">
                    <Linkedin size={20} strokeWidth={1.5} />
                  </a>
                  <a href="#" className="opacity-60 hover:opacity-100 transition-all hover:-translate-y-1">
                    <Youtube size={20} strokeWidth={1.5} />
                  </a>
                </div>
                <div className="flex flex-col lg:items-end gap-3 text-[10px] uppercase font-bold tracking-[0.1em] opacity-40">
                  <a href="#" className="hover:opacity-100 transition-opacity">Terms & Conditions</a>
                  <a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a>
                </div>
              </div>
            </div>

            {/* Bottom Giant Brand Text & Copyright */}
            <div className="relative pt-12 mt-12 flex flex-col items-center">
              <div className="w-full flex justify-between items-center absolute top-0 text-[9px] md:text-[10px] uppercase font-mono tracking-widest opacity-40 z-10">
                <span>©2026 NORE ALL RIGHT RESERVED</span>
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 hover:opacity-100 transition-opacity">
                  Back to top <MoveUpRight size={12} />
                </button>
              </div>
              
              {/* Massive NORE text */}
              <motion.div 
                initial={{ y: "50%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="w-full flex justify-center -mb-8 mt-12 overflow-hidden"
              >
                <h1 className="font-display text-[35vw] leading-[0.75] tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-black select-none pointer-events-none text-center">
                  NORE
                </h1>
              </motion.div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

