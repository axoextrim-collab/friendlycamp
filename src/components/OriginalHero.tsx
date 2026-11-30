import React, {useEffect, useState} from 'react';
import {ChevronDown, ChevronLeft, ChevronRight, MapPin, Pause, Play} from 'lucide-react';
import {ManagedText, siteText} from '../cms/PublicContent';
import {useDesignSettings} from '../hooks/useDesignSettings';

const slides=[
 {id:'forest',title:'جنگل‌های بارانی و مه‌آلود',description:'تجربهٔ کمپینگ و همراهی با طبیعت؛ دور از روزمرگی، نزدیک به رفاقت.',image:'/brand-nature-hero-v2.webp',location:'جنگل، آرامش و رفاقت'},
 {id:'waterfall',title:'آبشارهای خروشان در دل جنگل',description:'برای کشف مسیرهای تازه و لحظه‌هایی که در خاطر می‌مانند.',image:'/motion/sources/mountain.png',location:'پیمایش و تماشای طبیعت'},
 {id:'camp',title:'شب‌های کمپ، خاطره‌های ماندگار',description:'زیر آسمان باز، کنار هم؛ سفر را با فرندلی کمپ تجربه کن.',image:'/motion/sources/desert.png',location:'شب‌مانی و کمپینگ'},
 {id:'outdoor',title:'آمادهٔ ماجراجویی بعدی',description:'انتخاب مسیر، تجهیزات و همراهان؛ شروع یک تجربهٔ تازه در طبیعت.',image:'/motion/sources/gear.png',location:'تجهیزات و زندگی در طبیعت'},
];
export function Hero({onNavigateSection}:{onOpenContact:()=>void;onNavigateSection:(id:string)=>void}){
 const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[hovered,setHovered]=useState(false),[visited,setVisited]=useState([0]);
 const [reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
 const settings=useDesignSettings(),hero=settings?.channels.hero;
 useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduced(media.matches);media.addEventListener('change',update);return()=>media.removeEventListener('change',update);},[]);
 useEffect(()=>{setVisited(previous=>previous.includes(index)?previous:[...previous,index]);},[index]);
 useEffect(()=>{if(reduced||paused||hovered||hero?.enabled===false||settings?.slider.autoplay===false)return;const timer=setInterval(()=>{if(document.visibilityState==='visible')setIndex(i=>(i+1)%slides.length);},hero?.interval||settings?.slider.interval||6000);return()=>clearInterval(timer);},[reduced,paused,hovered,hero?.enabled,hero?.interval,settings?.slider.autoplay,settings?.slider.interval]);
 return <section id="hero" className="fc-original-hero" aria-label="اسلایدهای فرندلی کمپ" aria-roledescription="اسلایدر" onPointerEnter={()=>setHovered(true)} onPointerLeave={()=>setHovered(false)} onFocusCapture={()=>setHovered(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setHovered(false);}}>
  {slides.map((slide,i)=><div key={slide.id} className={`fc-original-slide ${index===i?'is-active':''}`} aria-hidden={i!==index}>{(visited.includes(i)||i===index)&&<img src={slide.image} alt={siteText(slide.title)} loading={i===0?'eager':'lazy'} fetchPriority={i===0?'high':'auto'} decoding="async" data-motion="off"/>}</div>)}
  <div className="fc-original-hero-shade"/>
  <div className="fc-original-caption"><p><MapPin size={16}/><ManagedText value={slides[index].location}/></p><h1><ManagedText value={slides[index].title}/></h1><p className="fc-original-subtitle"><ManagedText value={slides[index].description}/></p></div>
  <button type="button" className="fc-original-hero-arrow is-prev" onClick={()=>setIndex(i=>(i-1+slides.length)%slides.length)} aria-label="اسلاید قبلی"><ChevronRight/></button>
  <button type="button" className="fc-original-hero-arrow is-next" onClick={()=>setIndex(i=>(i+1)%slides.length)} aria-label="اسلاید بعدی"><ChevronLeft/></button>
  <div className="fc-original-hero-dots">{slides.map((slide,i)=><button type="button" key={slide.id} aria-label={`نمایش ${siteText(slide.title)}`} aria-pressed={i===index} onClick={()=>setIndex(i)}><span/></button>)}<button type="button" aria-label={paused?'پخش خودکار اسلایدها':'توقف خودکار اسلایدها'} aria-pressed={paused} onClick={()=>setPaused(v=>!v)}>{paused?<Play size={16}/>:<Pause size={16}/>}</button></div>
  <button type="button" className="fc-original-scroll" onClick={()=>onNavigateSection('destinations')}><ManagedText value="کاوش مقاصد"/><ChevronDown size={20}/></button>
 </section>;
}
