"use client";
import {useEffect,useState} from 'react';
import {AlertTriangle,X} from 'lucide-react';

// Shown to the doctor (admin) every time the dashboard opens, and again every 15 minutes while it stays open.
export const RENEWAL_MESSAGE='Your AI tokens are going to expire on 30th of December, as they were purchased on 30th of October. Kindly pay your dues for the AI and WhatsApp connection to avoid any inconvenience.';
const REPEAT_MS=15*60_000;

export function RenewalNotice(){
 const [popup,setPopup]=useState(true);
 useEffect(()=>{const timer=setInterval(()=>setPopup(true),REPEAT_MS);return()=>clearInterval(timer)},[]);
 return <>
  <div className="renewalBanner" role="alert"><AlertTriangle size={20}/><div><b>Payment reminder</b><span>{RENEWAL_MESSAGE}</span></div></div>
  {popup&&<div className="backdrop renewalBackdrop" role="alertdialog" aria-modal="true" aria-labelledby="renewalTitle"><section className="modal renewalModal"><div className="renewalIcon"><AlertTriangle size={34}/></div><h2 id="renewalTitle">Payment reminder</h2><p>{RENEWAL_MESSAGE}</p><button type="button" className="primary" autoFocus onClick={()=>setPopup(false)}><X size={14}/> Close</button></section></div>}
 </>;
}
