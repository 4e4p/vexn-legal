import {useState} from 'react';import {motion,AnimatePresence} from 'motion/react';import {events} from '../data';
export default function Timeline(){const[i,setI]=useState(0);const e=events[i];
return(<section id="timeline" className="px-6 md:px-16 py-24 bg-[#fcfcfc]">
<p className="label text-gray-500">[ 03 ] Timeline · July–December 1956</p>
<div className="mt-10 flex md:grid md:grid-cols-9 overflow-x-auto gap-px bg-gray-300 border border-gray-300">{events.map((v,k)=><button key={v.d} onClick={()=>setI(k)} aria-pressed={k===i} className={`shrink-0 w-28 md:w-auto p-4 text-left label transition-colors ${k===i?'bg-[#111] text-white':'bg-[#fcfcfc] hover:bg-[#e9e1d3]'}`}>{v.d}</button>)}</div>
<AnimatePresence mode="wait"><motion.div key={i} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="mt-12 max-w-3xl">
<h3 className="text-[2rem] md:text-[4rem] font-medium tracking-tight leading-[1.05]">{e.t}</h3><p className="mt-6 text-[15px] leading-relaxed text-gray-700">{e.x}</p></motion.div></AnimatePresence></section>);}