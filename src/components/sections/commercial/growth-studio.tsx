"use client";
import {useId,useState,useRef} from "react";
import {motion,useInView} from "framer-motion";
import {usePrefersReducedMotion} from "@/components/motion/reduced-motion";
import {ResilientImage} from "@/components/ui/resilient-media";
import {defaultArtwork,artworkAccents,resolveArtworkLook,type PackageArtworks} from "@/lib/content/package-artwork";
import {ArrowUpLeft,ArrowLeft,ArrowRight,Check,X,Sparkles,Layers,Play,TrendingUp,Rocket} from "lucide-react";
import {useMarketingMotionPaused} from "@/components/motion/marketing-motion-context";
import {LeadOpenButton} from "@/components/lead/lead-open-button";
import type {PublicPackageCard} from "@/server/services/commercial-landing.service";
import styles from "./growth-studio.module.css";

const looks=[{color:"#c4b5fd",word:"LAUNCH",icon:Rocket},{color:"#67e8f9",word:"CREATE",icon:Layers},{color:"#27e8c7",word:"SHOW UP",icon:Sparkles},{color:"#c4b5fd",word:"CONTENT",icon:Play},{color:"#67e8f9",word:"GROW",icon:TrendingUp}] as const;
const slugs=["launch-kit","starter-presence","brand-presence","content-engine","growth-partner"];
function lookFor(pkg:PublicPackageCard,index:number){const match=slugs.indexOf(pkg.slug);return match>=0?match:index%looks.length;}
function priceText(amount:string,currency:string){const number=Number(amount);try{return new Intl.NumberFormat("en-EG",{style:"currency",currency,maximumFractionDigits:2,minimumFractionDigits:0}).format(number)}catch{return amount+" "+currency}}
function Artwork({kind,paused}:{kind:number;paused:boolean}){
 const ref=useRef<HTMLDivElement>(null);const inView=useInView(ref,{amount:0.1});const moving=inView&&!paused;
 const {word,icon:Icon}=looks[kind];
 return <div ref={ref} aria-hidden="true" className={styles.stage} data-kind={kind} data-moving={moving} dir="ltr">
 <span className={styles.stageKicker}>CM / CREATIVE LAB</span><span className={styles.stageWord}>{word}.</span><div className={styles.orbit}/><div className={styles.platform}/>
 <div className={styles.floatLeft}><div className={styles.posterLeft}><span>MAKE IT</span><strong>REAL.</strong><div className={styles.posterCircle}/><small>VISUAL CONCEPT</small></div></div>
 <div className={styles.floatRight}><div className={styles.posterRight}><span>CREATIVE / 0{kind+1}</span><Icon size={45} strokeWidth={1.6}/><strong>{word}.</strong><small>BUILT TO GROW</small></div></div>
 <div className={styles.heroObject}>
 <div className={styles.objectFace}><span>CREATIVE<br/>MARKETING.</span><div className={styles.objectIcon}><Icon size={60} strokeWidth={1.45}/></div><strong>{word}<br/>MODE.</strong><div className={styles.objectLine}/></div></div>
 <span className={styles.stageCaption}>DESIGN CONCEPT / NOT CLIENT WORK</span></div>;
}
export function GrowthStudio({packages,preview=false,artworks={}}:{packages:PublicPackageCard[];preview?:boolean;artworks?:PackageArtworks}){
 const [chosen,setChosen]=useState<string|null>(null);
 const uid=useId(), reduced=usePrefersReducedMotion(),globalPaused=useMarketingMotionPaused();
 const paused=Boolean(reduced||globalPaused);
 const selected=packages.find(p=>p.id===chosen)??packages.find(p=>p.isFeatured)??packages[0];
 if(!selected)return null;
 const index=packages.findIndex(p=>p.id===selected.id),art=artworks[selected.id]??defaultArtwork,kind=resolveArtworkLook(art.look,lookFor(selected,index)),look=looks[kind],accent=art.accent==="auto"?look.color:artworkAccents[art.accent];
 const included=selected.features.filter(f=>f.included),excluded=selected.features.filter(f=>!f.included);
 const move=(delta:number)=>{const next=packages[index+delta];if(next)setChosen(next.id)};
 const formatIndex=(i:number)=>String(i).padStart(2,"0");
 return <div className={styles.studio} style={{"--growth-accent":accent} as React.CSSProperties} data-growth-studio data-paused={paused?"true":"false"}>
 <div className={styles.selectorHeader}><span>CHOOSE YOUR NEXT MOVE</span><span dir="ltr">{formatIndex(index+1)} / {formatIndex(packages.length)}</span></div>
 <div className={styles.selector} role="group" aria-label="اختيار الباقة">{packages.map((pkg,i)=><button key={pkg.id} type="button" aria-pressed={pkg.id===selected.id} aria-controls={uid} onClick={()=>setChosen(pkg.id)} className={styles.choice}><span dir="ltr">{formatIndex(i+1)} / {pkg.name}</span><strong dir="ltr">{priceText(pkg.offerPrice??pkg.originalPrice,pkg.currency)}</strong><small>{pkg.billingPeriod||"السعر"}</small></button>)}</div>
 <div className={styles.spotlight} id={uid} data-active-package={selected.slug}>
 <motion.div key={selected.id+"-art"} initial={paused?false:{opacity:.5,scale:.97}} animate={{opacity:1,scale:1}} transition={{duration:paused?0:.4}} className={styles.visual}>{art.image?<div className={styles.customArtwork}><ResilientImage src={art.image} alt={art.alt||selected.name} sizes="(max-width:850px) 90vw, 45vw"/></div>:<Artwork kind={kind} paused={paused}/>} </motion.div>
 <motion.div key={selected.id+"-copy"} initial={paused?false:{opacity:.55,y:12}} animate={{opacity:1,y:0}} transition={{duration:paused?0:.32}} className={styles.copy}>
 <div className={styles.meta}><span dir="ltr">{selected.name}</span>{selected.isFeatured&&<span className={styles.featured}>الباقة المميزة</span>}</div>
 <h3>{selected.tagline||selected.name}</h3><p className={styles.ideal}>{selected.idealFor}</p>
 <div className={styles.price}>{selected.offerPrice&&<s dir="ltr">{priceText(selected.originalPrice,selected.currency)}</s>}<div><strong dir="ltr">{priceText(selected.offerPrice??selected.originalPrice,selected.currency)}</strong>{selected.billingPeriod&&<span> / {selected.billingPeriod}</span>}</div>{selected.offerPrice&&selected.savingPercent!=null&&<span className={styles.saving}>توفير {selected.savingPercent}%</span>}</div>
 <p className={styles.description}>{selected.description}</p>
 <ul className={styles.features} aria-label={"مميزات "+selected.name}>{included.map(feature=><li key={feature.id}><Check size={17} aria-hidden="true"/><span>{feature.title}{feature.description&&<small>{feature.description}</small>}</span></li>)}</ul>
 {excluded.length>0&&<details className={styles.excluded}><summary>غير مشمول في الباقة</summary><ul>{excluded.map(f=><li key={f.id}><X size={15}/>{f.title}</li>)}</ul></details>}
 {(selected.startTimeText||selected.revisionCount!==null)&&<p className={styles.note}>{selected.startTimeText&&"بداية متوقعة: "+selected.startTimeText}{selected.startTimeText&&selected.revisionCount!==null?" · ":""}{selected.revisionCount!==null&&"جولات المراجعة: "+selected.revisionCount}</p>}
 <div className={styles.cta}>{preview?<span className={styles.previewCta}>اختر {selected.name} <ArrowUpLeft size={19}/><small>معاينة فقط</small></span>:<LeadOpenButton source="package_card" packageId={selected.id} variant="primary" className={styles.buy}>اختر {selected.name}<ArrowUpLeft size={19} aria-hidden="true"/></LeadOpenButton>}</div>
 </motion.div></div>
 <div className={styles.footer}><span role="status" className={styles.status}>{selected.name} · {formatIndex(index+1)} من {formatIndex(packages.length)}</span>{packages.length>1&&<div className={styles.arrows}><button type="button" aria-label="الباقة السابقة" disabled={index===0} onClick={()=>move(-1)}><ArrowRight size={21}/></button><button type="button" aria-label="الباقة التالية" disabled={index===packages.length-1} onClick={()=>move(1)}><ArrowLeft size={21}/></button></div>}</div>
 </div>;
}
