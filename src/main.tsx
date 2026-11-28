import React,{useEffect} from 'react';
import {createRoot,hydrateRoot} from 'react-dom/client';
import {App} from './App';
import {Story} from './Story';
import './style.css';
const STORY_PATH='/why-i-built-this/';
const onStory=()=>location.pathname.replace(/\/+$/,'')===STORY_PATH.replace(/\/+$/,'');
// Old links used /#story. Send them to the real page.
if(location.hash==='#story'&&!onStory())location.replace(STORY_PATH);
function Root(){
 useEffect(()=>{const f=()=>{if(location.hash==='#story')location.assign(STORY_PATH);};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f);},[]);
 return onStory()?<Story/>:<App/>;
}
const tree=<React.StrictMode><Root/></React.StrictMode>;
const rootEl=document.getElementById('root')!;
if(rootEl.hasChildNodes())hydrateRoot(rootEl,tree);
else{createRoot(rootEl).render(tree);}
