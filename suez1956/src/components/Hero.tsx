import {useState} from 'react';import {motion,AnimatePresence} from 'motion/react';import {ArrowRight} from 'lucide-react';
const links=[['Exhibition','#exhibition'],['Timeline','#timeline'],['About','#about']];
const rise={initial:{y:'110%'},animate:{y:0,transition:{duration:1.2,ease:[0.16,1,0.3,1] as const}}};
export default function Hero(){const[open,setOpen]=useState(false);
return(<section className="relative min-h-screen flex flex-col overflow-hidden grain bg-gradient-to-b from-[#fcfcfc] via-[#e9e1d3] to-[#b6a184]">
<header className="flex justify-between items-start px-6 md:px-16 pt-6 z-20 label"><div>Suez 1956<br/>Historical Exhibition</div>
<nav className="hidden md:flex gap-8">{links.map(([a,h])=><a key={a} href={h} className="hover:underline">{a}</a>)}</nav>
<button aria-label="Menu" onClick={()=>setOpen(!open)} className="md:hidden">{open?'Close':'Menu'}</button></header>
<AnimatePresence>{open&&<motion.div initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="md:hidden absolute top-16 inset-x-0 z-30 bg-[#fcfcfc] p-8 space-y-6 shadow-xl">{links.map(([a,h])=><a key={a} href={h} onClick={()=>setOpen(false)} className="block label text-sm">{a}</a>)}</motion.div>}</AnimatePresence>
<div className="flex-1 flex flex-col justify-end px-6 md:px-16 pb-12 z-10">
<p className="label mb-6">Historical exhibition · Egypt · 1956</p>
<h1 className="flex font-medium leading-[0.8] tracking-[-0.04em] text-[24vw] text-[#111]" aria-label="Suez 1956">{'SUEZ'.split('').map((c,i)=><span key={i} className="overflow-hidden inline-block pb-[2vw]"><motion.span className="inline-block" variants={rise} initial="initial" animate="animate" transition={{delay:i*0.08}}>{c}</motion.span></span>)}</h1>
<div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-6">
<p className="label max-w-xs leading-relaxed text-[#111]">The crisis that changed the world</p>
<a href="#exhibition" className="group inline-flex items-center gap-3 bg-[#111] text-white px-6 py-3.5 text-[13px] font-medium w-fit">ENTER THE EXHIBITION<ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></a></div></div></section>);}