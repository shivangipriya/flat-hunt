// Optional, opt-in visit and action counts. Nothing loads, and no request is made, until a visitor presses Allow.
// Only event names, a coarse source bucket and Mixpanel's required fields are sent. See ANALYTICS.md.
export type Choice='on'|'off'|null;
export type EventName='visit'|'place_added'|'check_used'|'example_tried';
const KEY='flathunt-analytics';
const TOKEN=(import.meta as any).env?.VITE_MIXPANEL_TOKEN as string|undefined;
// Fields that may leave the browser. Everything else Mixpanel adds is dropped before sending.
export const ALLOWED_FIELDS=['token','distinct_id','$device_id','time','$insert_id','source'] as const;
export const analyticsAvailable=()=>typeof window!=='undefined'&&!!TOKEN;
export function readChoice():Choice{try{const v=localStorage.getItem(KEY);return v==='on'||v==='off'?v:null;}catch{return null;}}
function writeChoice(v:'on'|'off'){try{localStorage.setItem(KEY,v);}catch{/* blocked storage: choice lasts for this visit only */}}
export function sourceBucket(ref:string,own:string):'linkedin'|'other'|'direct'{
 if(!ref)return 'direct';let h='';try{h=new URL(ref).hostname.toLowerCase();}catch{return 'other';}
 if(h===own)return 'direct';
 return h==='linkedin.com'||h.endsWith('.linkedin.com')||h==='lnkd.in'?'linkedin':'other';
}
export function allowlist(payload:{event:string;properties:Record<string,unknown>}){
 const out:Record<string,unknown>={};for(const k of ALLOWED_FIELDS)if(k in payload.properties)out[k]=payload.properties[k];
 return {event:payload.event,properties:out};
}
type Mp={init:(t:string,c:Record<string,unknown>)=>void;opt_in_tracking:(o?:Record<string,unknown>)=>void;opt_out_tracking:()=>void;track:(n:string,p?:Record<string,unknown>)=>void;reset:()=>void};
let mp:Mp|null=null,loading:Promise<Mp|null>|null=null;const once=new Set<string>();
async function load():Promise<Mp|null>{
 if(!analyticsAvailable())return null;if(mp)return mp;
 loading??=import('mixpanel-browser').then(m=>{const lib=(m as any).default as Mp;
  lib.init(TOKEN!,{api_host:'https://api-eu.mixpanel.com',autocapture:false,batch_requests:false,track_pageview:false,record_sessions_percent:0,ip:false,
   persistence:'localStorage',stop_utm_persistence:true,opt_out_tracking_by_default:true,property_blacklist:[],
   hooks:{before_send_events:(p:{event:string;properties:Record<string,unknown>})=>allowlist(p)}});mp=lib;return lib;}).catch(()=>null);
 return loading;
}
export async function allow(){writeChoice('on');const lib=await load();if(!lib)return;lib.opt_in_tracking({track:false});}
export async function deny(){writeChoice('off');if(mp)mp.opt_out_tracking();}
// A returning visitor who already pressed Allow: the library remembers that choice itself, so no extra event is sent.
export async function resume(){if(readChoice()==='on')await load();}
// once:true sends the event at most once per page visit.
export async function track(name:EventName,props?:{source?:string},o?:{once?:boolean}){
 if(readChoice()!=='on')return;if(o?.once){if(once.has(name))return;once.add(name);}
 const lib=await load();if(lib)lib.track(name,props?{source:props.source}:undefined);
}
