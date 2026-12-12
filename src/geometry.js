/* SVGer geometry: SVG 2 path syntax, absolute expanded commands. No DOM dependency. */
(function(root){
'use strict';
const copy=x=>JSON.parse(JSON.stringify(x));
const n=x=>{if(!Number.isFinite(x))throw Error('A coordinate is not finite.');return Number(x.toFixed(7));};
const end=c=>c.v.slice(-2);
function parse(d){
 if(typeof d!=='string'||d.length>2000000)throw Error('Path data exceeds 2 MB.');
 let p=0,cmd='',x=0,y=0,sx=0,sy=0,prev='',control=null,out=[];
 const skip=()=>{while(/[\s,]/.test(d[p]||'!'))p++;};
 const number=flag=>{skip();if(flag){const c=d[p++];if(c!=='0'&&c!=='1')throw Error('Arc flags must be 0 or 1 at '+p);return +c;}const m=d.slice(p).match(/^[-+]?(?:(?:\d+\.?\d*)|(?:\.\d+))(?:[eE][-+]?\d+)?/);if(!m)throw Error('Expected a number at character '+(p+1));p+=m[0].length;const v=+m[0];if(!Number.isFinite(v)||Math.abs(v)>1e12)throw Error('Coordinate outside supported range.');return v;};
 const count={M:2,L:2,H:1,V:1,C:6,S:4,Q:4,T:2,A:7,Z:0};
 while(true){skip();if(p>=d.length)break;if(/[a-z]/i.test(d[p]))cmd=d[p++];else if(!cmd)throw Error('Expected a path command at '+(p+1));
 let t=cmd.toUpperCase(),rel=t!==cmd;if(!(t in count))throw Error('Unknown path command '+cmd);if(!out.length&&t!=='M')throw Error('A path must start with moveto (M).');
 if(t==='Z'){out.push({t:'Z',v:[]});x=sx;y=sy;prev='Z';control=null;cmd='';continue;}
 let v=Array.from({length:count[t]},(_,i)=>number(t==='A'&&(i===3||i===4))),type=t;
 if(t==='H'){type='L';v=[v[0]+(rel?x:0),y];}else if(t==='V'){type='L';v=[x,v[0]+(rel?y:0)];}else if(t==='A'){if(v[0]<0||v[1]<0)throw Error('Arc radii cannot be negative.');v[5]+=rel?x:0;v[6]+=rel?y:0;}else for(let i=0;i<v.length;i+=2){v[i]+=rel?x:0;v[i+1]+=rel?y:0;}
 if(t==='S'){type='C';v=[...(prev==='C'&&control?[2*x-control[0],2*y-control[1]]:[x,y]),...v];}
 if(t==='T'){type='Q';v=[...(prev==='Q'&&control?[2*x-control[0],2*y-control[1]]:[x,y]),...v];}
 if(type==='M'){sx=v[0];sy=v[1];} [x,y]=v.slice(-2);control=type==='C'?v.slice(2,4):type==='Q'?v.slice(0,2):null;prev=type;out.push({t:type,v});if(t==='M')cmd=rel?'l':'L';if(out.length>100000)throw Error('Too many path commands.');
 }return out;
}
const stringify=cs=>cs.map(c=>c.t+(c.v.length?c.v.map(n).join(' '):'')).join(' ');
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function starts(cs){let p=[0,0],s=p;return cs.map(c=>{let before=p;if(c.t==='M')s=end(c);p=c.t==='Z'?s:end(c);return before;});}
function arcInfo(p,c){let [rx,ry,deg,large,sweep,x,y]=c.v;rx=Math.abs(rx);ry=Math.abs(ry);if(!rx||!ry||Math.hypot(p[0]-x,p[1]-y)<1e-12)return null;const phi=deg*Math.PI/180,co=Math.cos(phi),si=Math.sin(phi),dx=(p[0]-x)/2,dy=(p[1]-y)/2,xp=co*dx+si*dy,yp=-si*dx+co*dy;const lambda=xp*xp/(rx*rx)+yp*yp/(ry*ry);if(lambda>1){rx*=Math.sqrt(lambda);ry*=Math.sqrt(lambda);}const a=rx*rx,b=ry*ry,den=a*yp*yp+b*xp*xp,f=(large===sweep?-1:1)*Math.sqrt(Math.max(0,(a*b-a*yp*yp-b*xp*xp)/den)),cxp=f*rx*yp/ry,cyp=-f*ry*xp/rx,cx=co*cxp-si*cyp+(p[0]+x)/2,cy=si*cxp+co*cyp+(p[1]+y)/2;const u=[(xp-cxp)/rx,(yp-cyp)/ry],v=[(-xp-cxp)/rx,(-yp-cyp)/ry];let theta=Math.atan2(u[1],u[0]),delta=Math.atan2(u[0]*v[1]-u[1]*v[0],u[0]*v[0]+u[1]*v[1]);if(!sweep&&delta>0)delta-=2*Math.PI;if(sweep&&delta<0)delta+=2*Math.PI;return {rx,ry,phi,co,si,cx,cy,theta,delta};}
function arcPoint(a,t){const z=a.theta+a.delta*t;return [a.cx+a.co*a.rx*Math.cos(z)-a.si*a.ry*Math.sin(z),a.cy+a.si*a.rx*Math.cos(z)+a.co*a.ry*Math.sin(z)];}
function at(p,c,t){if(c.t==='C'){const a=lerp(p,c.v.slice(0,2),t),b=lerp(c.v.slice(0,2),c.v.slice(2,4),t),d=lerp(c.v.slice(2,4),end(c),t);return lerp(lerp(a,b,t),lerp(b,d,t),t);}if(c.t==='Q')return lerp(lerp(p,c.v.slice(0,2),t),lerp(c.v.slice(0,2),end(c),t),t);if(c.t==='A'){const a=arcInfo(p,c);if(a)return arcPoint(a,t);}return lerp(p,end(c),t);}
function split(p,c,t=.5){if(!(t>0&&t<1))throw Error('Split position must lie inside a segment.');const e=end(c);if(c.t==='C'){const a=lerp(p,c.v.slice(0,2),t),b=lerp(c.v.slice(0,2),c.v.slice(2,4),t),d=lerp(c.v.slice(2,4),e,t),f=lerp(a,b,t),g=lerp(b,d,t),h=lerp(f,g,t);return [{t:'C',v:[...a,...f,...h]},{t:'C',v:[...g,...d,...e]}];}if(c.t==='Q'){const a=lerp(p,c.v.slice(0,2),t),b=lerp(c.v.slice(0,2),e,t),h=lerp(a,b,t);return [{t:'Q',v:[...a,...h]},{t:'Q',v:[...b,...e]}];}if(c.t==='A'){const a=arcInfo(p,c);if(a){const mid=arcPoint(a,t),head=c.v.slice(0,5);head[0]=a.rx;head[1]=a.ry;return [{t:'A',v:[...head.slice(0,3),Math.abs(a.delta*t)>Math.PI?1:0,head[4],...mid]},{t:'A',v:[...head.slice(0,3),Math.abs(a.delta*(1-t))>Math.PI?1:0,head[4],...e]}];}}return [{t:'L',v:lerp(p,e,t)},{t:'L',v:e}];}
function cubic(p,c){if(c.t==='C'||c.t==='M'||c.t==='Z')return [copy(c)];const e=end(c);if(c.t==='Q')return [{t:'C',v:[...lerp(p,c.v.slice(0,2),2/3),...lerp(e,c.v.slice(0,2),2/3),...e]}];if(c.t==='A'){const a=arcInfo(p,c);if(a){const count=Math.ceil(Math.abs(a.delta)/(Math.PI/2)),result=[];for(let k=0;k<count;k++){const t0=k/count,t1=(k+1)/count,z0=a.theta+a.delta*t0,z1=a.theta+a.delta*t1,h=4/3*Math.tan((z1-z0)/4),start=arcPoint(a,t0),finish=arcPoint(a,t1),der=z=>[-a.co*a.rx*Math.sin(z)-a.si*a.ry*Math.cos(z),-a.si*a.rx*Math.sin(z)+a.co*a.ry*Math.cos(z)],d0=der(z0),d1=der(z1);result.push({t:'C',v:[start[0]+h*d0[0],start[1]+h*d0[1],finish[0]-h*d1[0],finish[1]-h*d1[1],...finish]});}return result;}}return [{t:'C',v:[...lerp(p,e,1/3),...lerp(p,e,2/3),...e]}];}
function subpaths(cs){const out=[];for(let i=0;i<cs.length;i++){if(cs[i].t==='M')out.push({start:i,end:i,closed:false});if(!out.length)throw Error('Missing moveto.');const a=out[out.length-1];a.end=i;a.closed=cs[i].t==='Z';}return out;}
function reverse(cs){const out=[];for(const s of subpaths(cs)){const seg=cs.slice(s.start+1,s.closed?s.end:s.end+1),points=[end(cs[s.start]),...seg.map(end)];out.push({t:'M',v:points.at(-1).slice()});for(let j=seg.length-1;j>=0;j--){const c=copy(seg[j]),e=points[j];if(c.t==='C')c.v=[...c.v.slice(2,4),...c.v.slice(0,2),...e];else if(c.t==='Q')c.v=[...c.v.slice(0,2),...e];else if(c.t==='A')c.v=[...c.v.slice(0,4),1-c.v[4],...e];else c.v=e.slice();out.push(c);}if(s.closed)out.push({t:'Z',v:[]});}return out;}
function closest(p,c,q){let best={t:0,d:Infinity};for(let i=0;i<=64;i++){const t=i/64,a=at(p,c,t),d=Math.hypot(a[0]-q[0],a[1]-q[1]);if(d<best.d)best={t,d};}let lo=Math.max(0,best.t-1/64),hi=Math.min(1,best.t+1/64);for(let i=0;i<30;i++){const a=lo+(hi-lo)/3,b=hi-(hi-lo)/3,dist=t=>Math.hypot(...at(p,c,t).map((v,j)=>v-q[j]));if(dist(a)<dist(b))hi=b;else lo=a;}return (lo+hi)/2;}
function transform(cs,m){const p=starts(cs);return cs.flatMap((c,i)=>c.t==='A'?cubic(p[i],c):[copy(c)]).map(c=>{for(let i=0;i<c.v.length;i+=2){const x=c.v[i],y=c.v[i+1];c.v[i]=m[0]*x+m[2]*y+m[4];c.v[i+1]=m[1]*x+m[3]*y+m[5];}return c;});}
const api={parse,stringify,end,starts,split,at,cubic,reverse,subpaths,closest,transform,copy,n,arcInfo};
if(typeof module!=='undefined'&&module.exports)module.exports=api;root.SVGGeometry=api;
})(typeof globalThis!=='undefined'?globalThis:this);
