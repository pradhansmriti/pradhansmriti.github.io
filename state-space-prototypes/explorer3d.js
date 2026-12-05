/* A small perspective renderer. Content and navigation remain in app.js. */
const landscapeDepthScale=1.6;
const defaultCamera3d={yaw:Math.PI,pitch:1.3,zoom:1};
const camera3d={...defaultCamera3d,drag:null,moved:false};
// Spread the layout while using curated relationships as weak proximity constraints.
function layout3dEntries(entries){
 const out=entries.map(p=>({...p,homeX:p.x,homeY:p.y}));
 if(out.length<2||out[0].kind==='region')return out;
 for(let k=0;k<160;k++){const forces=out.map(()=>({x:0,y:0}));for(let i=0;i<out.length;i++)for(let j=i+1;j<out.length;j++){const a=out[i],b=out[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.max(1,Math.hypot(dx,dy)),linked=relationships.some(([x,y])=>x===a.id&&y===b.id||x===b.id&&y===a.id),minimum=linked?105:190;let force=d<minimum?(minimum-d)*.055:linked?(d-minimum)*.012:0;if(d<minimum){forces[i].x-=dx/d*force;forces[i].y-=dy/d*force;forces[j].x+=dx/d*force;forces[j].y+=dy/d*force}else if(linked){forces[i].x+=dx/d*force;forces[i].y+=dy/d*force;forces[j].x-=dx/d*force;forces[j].y-=dy/d*force}}for(let i=0;i<out.length;i++){out[i].x+=forces[i].x+(out[i].homeX-out[i].x)*.006;out[i].y+=forces[i].y+(out[i].homeY-out[i].y)*.006}}
 return out;
}
// Editorial levels reflect available material and Smriti's current emphasis, not measured energy.
const contentDepth={research:3,engineering:3,playground:2,notebook:2,beyond:2,'hbv-enm':2,'hbv-mc':2,msm:2,binding:3,workspace:2,vmd:2,rare:1,gaming:2,voice:2,learning:1};
function attractorDepth(id){return ({1:.45,2:.90,3:2.10})[contentDepth[id]??1]}
// Editorial connection strengths create passes; they are not measured correlations.
function landscapeHeight(u,v,wells,edges){let sum=0;for(const p of wells){const x=(u-p.u)/.34,y=(v-p.v)/.34;sum+=attractorDepth(p.id)*Math.exp(-(x*x+y*y))}for(const edge of edges){const dx=edge.b.u-edge.a.u,dy=edge.b.v-edge.a.v,length2=dx*dx+dy*dy;if(length2<1e-8)continue;const t=((u-edge.a.u)*dx+(v-edge.a.v)*dy)/length2;if(t<=0||t>=1)continue;const distance=Math.hypot(u-(edge.a.u+t*dx),v-(edge.a.v+t*dy));sum+=edge.strength*.85*Math.exp(-(distance*distance)/(.16*.16))*Math.sin(Math.PI*t)**2}return -.42*landscapeDepthScale*(1-Math.exp(-sum))}
function render3DScene(){
 svg.replaceChildren();const width=svg.clientWidth||1000,viewportHeight=svg.clientHeight||640,viewHeight=Math.max(400,Math.min(1400,1000*viewportHeight/width));svg.setAttribute('viewBox',`0 0 1000 ${viewHeight}`);
 const all=lensPositions();let entries=[];
 if(level==='world'){const places=[[255,225],[500,225],[745,225],[377,415],[623,415]];entries=Object.entries(regions).map(([id,r],i)=>({id,title:r.title,verb:r.verb,x:places[i][0],y:places[i][1],kind:'region'}))}
 else if(level==='region'){entries=all.filter(p=>{const c=content.find(i=>i.id===p.id);return c.membership[region]&&c.type!=='Research method'}).map(p=>({...p,title:content.find(i=>i.id===p.id).short,kind:'item'}))}
 else if(selected){const ids=[selected,...related(selected).map(r=>r.item.id)];entries=all.filter(p=>ids.includes(p.id)).map(p=>({...p,title:content.find(i=>i.id===p.id).short,kind:p.id===selected?'selected':'connection'}))}
 if(!entries.length)return;entries=layout3dEntries(entries);
 const minX=Math.min(...entries.map(p=>p.x))-65,maxX=Math.max(...entries.map(p=>p.x))+65,minY=Math.min(...entries.map(p=>p.y))-65,maxY=Math.max(...entries.map(p=>p.y))+65,cx=(minX+maxX)/2,cy=(minY+maxY)/2,extent=Math.max(maxX-minX,maxY-minY,240), sx=(maxX-minX)/extent,sy=(maxY-minY)/extent;
 const wells=entries.map(p=>({...p,u:(p.x-cx)/extent*2,v:(p.y-cy)/extent*2}));
 const edges=relationships.flatMap(([a,b,,strength])=>{const first=wells.find(p=>p.id===a),second=wells.find(p=>p.id===b);return first&&second?[{a:first,b:second,strength:Math.max(0,Math.min(1,strength??.7))}]:[]});
 function height(u,v){return landscapeHeight(u,v,wells,edges)}
 function project(u,v,z){const c=Math.cos(camera3d.yaw),s=Math.sin(camera3d.yaw),x=c*u-s*v,y=s*u+c*v,cp=Math.cos(camera3d.pitch),sp=Math.sin(camera3d.pitch),vertical=y*cp-z*sp,depth=y*sp+z*cp,perspective=3.5/(3.5+depth*.35),scale=400*camera3d.zoom*perspective;return {x:500+x*scale,y:viewHeight/2+vertical*scale*(viewHeight/640),depth}}
 const mesh=element('g',{class:'terrain-3d','aria-hidden':'true'}),n=72,faces=[];const terrainWidth=Math.max(sx*2.25,1.8),terrainDepth=Math.max(sy*2.25,1.8);
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){let u=-terrainWidth+2*terrainWidth*i/n,v=-terrainDepth+2*terrainDepth*j/n,du=2*terrainWidth/n,dv=2*terrainDepth/n,coords=[[u,v],[u+du,v],[u+du,v+dv],[u,v+dv]],vertices=coords.map(([a,b])=>project(a,b,height(a,b)));faces.push({vertices,depth:vertices.reduce((a,p)=>a+p.depth,0)/4,h:coords.reduce((a,p)=>a+height(...p),0)/4})}
 faces.sort((a,b)=>b.depth-a.depth);for(const f of faces){const t=Math.max(0,Math.min(1,-f.h/(.42*landscapeDepthScale))),stops=[[0,[20,18,23]],[.18,[62,57,73]],[.36,[111,90,135]],[.55,[179,119,160]],[.75,[230,171,198]],[1,[252,235,242]]];let i=0;while(i<stops.length-2&&t>stops[i+1][0])i++;const [lo,a]=stops[i],[hi,b]=stops[i+1],x=Math.max(0,Math.min(1,(t-lo)/(hi-lo))),smooth=x*x*(3-2*x),rgb=a.map((v,j)=>Math.round(v+(b[j]-v)*smooth));element('polygon',{points:f.vertices.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '),fill:`rgb(${rgb.join(',')})`,stroke:`rgb(${rgb.join(',')})`},mesh)}
 const labels=wells.map(p=>{const pos=project(p.u,p.v,height(p.u,p.v));return {p,x:pos.x,y:pos.y,width:Math.max(88,p.title.length*9+30)}});
 // Keep names readable where nearby wells project onto the same area.
 for(let pass=0;pass<18;pass++)for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++){const a=labels[i],b=labels[j],overlapX=(a.width+b.width)/2+8-Math.abs(a.x-b.x),overlapY=36-Math.abs(a.y-b.y);if(overlapX>0&&overlapY>0){const sign=a.y<=b.y?-1:1,shift=Math.min(5,overlapY*.3);a.y+=sign*shift;b.y-=sign*shift}}
 for(const label of labels){const p=label.p,item=content.find(c=>c.id===p.id),node=element('g',{class:'node terrain-marker'+(p.kind==='selected'?' is-selected':''),tabindex:'0',role:'button','aria-label':`${p.kind==='region'?'Explore':'Select'} ${item?item.title:p.title}`,[p.kind==='region'?'data-region':p.kind==='connection'?'data-connection':'data-item']:p.id});element('rect',{x:label.x-label.width/2,y:label.y-18,width:label.width,height:36,rx:8,class:'terrain-label-background'},node);const text=textNode(node,label.x,label.y+6,p.title,'terrain-label');text.setAttribute('text-anchor','middle')}

 svg.setAttribute('aria-label',level==='world'?'Three-dimensional field landscape. Select a field.':level==='region'?'Three-dimensional project landscape. Select a project.':'Selected project and related work in a three-dimensional landscape.');
}
function setup3DExplorer(){
 const svg=document.querySelector('#map');function adjust(action){if(action==='left')camera3d.yaw-=.25;if(action==='right')camera3d.yaw+=.25;if(action==='up')camera3d.pitch=Math.min(1.3,camera3d.pitch+.12);if(action==='down')camera3d.pitch=Math.max(.35,camera3d.pitch-.12);if(action==='reset')Object.assign(camera3d,defaultCamera3d);render3DScene()}
 document.querySelectorAll('[data-camera]').forEach(b=>b.addEventListener('click',()=>adjust(b.dataset.camera)));
 svg.addEventListener('pointerdown',e=>{if(e.button!==0)return;camera3d.drag={x:e.clientX,y:e.clientY};camera3d.moved=false});svg.addEventListener('pointermove',e=>{if(!camera3d.drag)return;const dx=e.clientX-camera3d.drag.x,dy=e.clientY-camera3d.drag.y;if(Math.abs(dx)+Math.abs(dy)>1)camera3d.moved=true;camera3d.yaw+=dx*.008;camera3d.pitch=Math.max(.35,Math.min(1.3,camera3d.pitch+dy*.006));camera3d.drag={x:e.clientX,y:e.clientY};if(camera3d.moved)render3DScene()});window.addEventListener('pointerup',()=>{camera3d.drag=null});window.addEventListener('resize',render3DScene);svg.addEventListener('click',e=>{if(camera3d.moved){e.stopImmediatePropagation();camera3d.moved=false}},{capture:true});
}
