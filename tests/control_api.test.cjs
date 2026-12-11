const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');

function loadGame(){
 const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
 const match=html.match(/\(\(\) => \{[\s\S]*?\}\)\(\);/);
 assert.ok(match,'inline game script not found');
 const noop=()=>{},drawing=new Proxy({createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(target,key)=>target[key]??noop,set:(target,key,value)=>{target[key]=value;return true}});
 const elements=new Map();
 const makeElement=id=>({
  id,textContent:'',innerHTML:'',hidden:false,disabled:false,className:'',width:0,height:0,
  classList:{add:noop,remove:noop,contains:()=>false},style:{},children:[],
  getContext:()=>drawing,getBoundingClientRect:()=>({width:1200,height:760}),
  addEventListener:noop,setAttribute:noop,focus:noop,replaceChildren:noop,
  append(...items){this.children.push(...items)},querySelector:()=>null,
 });
 const get=id=>{if(!elements.has(id))elements.set(id,makeElement(id));return elements.get(id)};
 const listeners={},events=[];
 class CustomEvent{constructor(type,options={}){this.type=type;this.detail=options.detail}}
 const sandbox={
  document:{getElementById:get,createElement:tag=>makeElement(tag),addEventListener:noop},
  localStorage:{getItem:()=>null,setItem:noop},
  innerWidth:1200,innerHeight:760,devicePixelRatio:1,
  performance:{now:()=>0},
  requestAnimationFrame:()=>1,cancelAnimationFrame:noop,
  addEventListener:(type,handler)=>{if(type===':event')return;(listeners[type]??=[]).push(handler)},
  dispatchEvent:event=>{events.push(event);return true},
  CustomEvent,console,
 };
 sandbox.window=sandbox;
 const context=vm.createContext(sandbox);
 vm.runInContext(match[0],context);
 return {run:code=>vm.runInContext(code,context),events,fire:(type,event={})=>(listeners[type]||[]).forEach(handler=>handler(event))};
}

test('permanent control API exposes version and plain state',()=>{
 const {run}=loadGame();
 assert.equal(run('rooftopRush.version'),1);
 for(const name of ['getState','startDemo','stopDemo','restart'])assert.equal(run(`typeof rooftopRush.control.${name}`),'function');
 const state=run('rooftopRush.control.getState()');
 assert.equal(state.state,'ready');assert.equal(state.demo,false);
 assert.equal(typeof state.score,'number');assert.equal(state.lane,null);
});

test('startDemo begins a run and stopDemo returns control',()=>{
 const {run}=loadGame();
 run('rooftopRush.control.startDemo()');
 let state=run('rooftopRush.control.getState()');
 assert.equal(state.state,'playing');assert.equal(state.demo,true);assert.equal(state.lane,1);
 assert.equal(run('rooftopRush.control.stopDemo()'),true);
 state=run('rooftopRush.control.getState()');
 assert.equal(state.demo,false);assert.equal(state.state,'playing');
});

test('any real key input stops the demo',()=>{
 const {run,fire}=loadGame();
 run('rooftopRush.control.startDemo()');
 fire('keydown',{key:'ArrowLeft',preventDefault(){}});
 assert.equal(run('rooftopRush.control.getState().demo'),false);
});

test('demo start dispatches a versioned state event',()=>{
 const {run,events}=loadGame();
 run('rooftopRush.control.startDemo()');
 const event=events.filter(item=>item.type==='rooftopRush:event').pop();
 assert.ok(event,'expected a rooftopRush:event');
 assert.equal(event.detail.v,1);
 assert.equal(event.detail.type,'state');
 assert.equal(event.detail.demo,true);
});
