import {useEffect,useState} from 'react';import {motion,AnimatePresence} from 'motion/react';import {ArrowUpRight} from 'lucide-react';import {chapters} from '../data';
const tones=['#6b5d47','#8a6a3f','#3d3a36','#4a5560','#7d7566'];
export default function Chapters(){const[a,setA]=useState(0);const[auto,setAuto]=useState(true);
useEffect(()=>{if(!auto)return;const id=setInterval(()=>setA(p=>(p+1)%chapters.length),5000);return()=>clearInterval(id);},[auto]);
const c=chapters[a];
return(<section id="exhibition" className="bg-[#0a0a0a] text-white scroll-mt-0">
<div className="px-6 md:px-16 pt-24 pb-12"><p className="label text-gray-400">[ 02 ] The Exhibition</p>
<h2 className="mt-6 text-[2rem] md:text-[3.5rem] font-medium tracking-tight leading-[1.1] max-w-4xl">Five chapters on the 1956 Suez Crisis.</h2></div>
<div className="flex flex-col md:flex-row border-t border-gray-800">
<div className="md:w-[40%] min-h-[320px] md:min-h-[520px] relative border-b md:border-b-0 md:border-r border-gray-800 overflow-hidden">
<AnimatePresence mode="wait"><motion.div key={a} initial={{opacity:0,scale:1.06}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:.8}} className="absolute inset-0 grain" style={{background:`linear-gradient(160deg,${tones[a]},#0a0a0a)`}}>
<span className="absolute bottom-16 left-6 label text-gray-300">Archival image to be added</span></motion.div></AnimatePresence>
<span className="absolute bottom-6 left-6 label text-gray-400 z-10">{c.n} / 05</span></div>
<div className="md:w-[60%]"><ul>{chapters.map((ch,i)=><li key={ch.n} className="border-b border-gray-800/80">
<button onClick={()=>{setA(i);setAuto(false);}} aria-pressed={i===a} className={`w-full text-left px-6 md:px-10 py-7 flex justify-between items-center transition-colors ${i===a?'text-white':'text-[#555] hover:text-[#aaa]'}`}>
<span><span className="label mr-4">{ch.n}</span><span className="text-xl md:text-[1.9rem] font-medium tracking-tight">{ch.name}</span></span>{i===a&&<ArrowUpRight size={22} strokeWidth={1}/>}</button></li>)}</ul>
<AnimatePresence mode="wait"><motion.p key={a} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="px-6 md:px-10 py-8 text-[14px] leading-relaxed text-gray-300 max-w-xl">{c.text}</motion.p></AnimatePresence></div></div></section>);}