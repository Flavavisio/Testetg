(()=>{
'use strict';
const geo=window.FTGeo, districts=window.FTDistricts;
if(!geo||!districts)return;
const unknown='Sem distrito', islands=['Madeira','Açores'];
const labels={vencido:'Vencido',a_vencer:'Por vencer',sem:'Sem data',em_dia:'OK'};
const colors={vencido:'#d74040',a_vencer:'#f5ad29',em_dia:'#119574',sem:'#7c8da4'};
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
function inside([x,y],ring){
 let hit=false;
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[i],[c,d]=ring[j];
  if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;
 }
 return hit
}
function locate(site){
 const pin=String(site?.pinMapa||'').match(/(?:^|@|[?&]q=|!3d)\s*(\d{2}\.\d+)(?:,\s*|!4d)(-\d{1,2}\.\d+)/);
 if(pin){
  const pt=[pin[2]*10000,pin[1]*10000];
  const found=geo.find(g=>g[3].some(r=>inside(pt,r)));
  if(found)return found
 }
 const district=districts.find(d=>norm(d[0])===norm(site?.distrito))?.[0];
 for(const value of [site?.concelho,site?.cidade,site?.morada?.split(',').pop()]){
  const town=norm(value).replace(/^.*\b\d{4}-\d{3}\s*/,'');
  const matches=geo.filter(([d,m])=>(!district||d===district)&&norm(m)===town);
  if(matches.length===1)return matches[0]
 }
 return [district||unknown,'Sem concelho']
}
function shapes(items,x,y,w,h,counts,selected,detail){
 let left=Infinity,top=-Infinity,right=-Infinity,bottom=Infinity;
 for(const item of items)for(const ring of item[3])for(const [a,b] of ring){
  left=Math.min(left,a);right=Math.max(right,a);top=Math.max(top,b);bottom=Math.min(bottom,b)
 }
 const scale=Math.min(w/((right-left)*.77),h/(top-bottom));
 const project=([a,b])=>[+(x+w/2+(a-(right+left)/2)*.77*scale).toFixed(1),+(y+h/2+((top+bottom)/2-b)*scale).toFixed(1)];
 let paths='',texts='';
 for(const [,name,center,rings] of items){
  const info=counts.get(name),n=info?.size||0;
  const [cx,cy]=project(center), title=name+' · '+n;
  const path=rings.map(r=>'M'+r.map(project).join('L')+'Z').join('');
  paths+='<path data-zone="'+name+'" aria-label="'+title+'" d="'+path+'" fill="'+(colors[worst(info)]||'#dae3ec')+'" stroke="'+(name===selected?'#172845':'white')+'" stroke-width="'+(name===selected?3:1.3)+'"><title>'+title+'</title></path>';
  const offsets={'Bragança':[12,0],'Vila Real':[0,9],'Braga':[-10,-2],'Aveiro':[-9,2],'Santarém':[-12,-5],'Portalegre':[8,4]};
  const [dx,dy]=detail?[0,0]:offsets[name]||[0,0];
  if((n||!detail)&&w>100)texts+='<text x="'+(cx+dx)+'" y="'+(cy+4+dy)+'">'+(detail?(n&&name.length<10&&cx>50&&cx<w-50?name+' · '+n:n):name+(n?' · '+n:''))+'</text>'
 }
 return paths+texts
}
function worst(contracts){
 const states=new Set(contracts?.values());
 return Object.keys(labels).find(k=>states.has(k))
}
function aggregate(rows){
 const result=new Map();
 for(const r of rows){
  const old=result.get(r.c.id);
  if(!old||Object.keys(labels).indexOf(r.status)<Object.keys(labels).indexOf(old))result.set(r.c.id,r.status)
 }
 return result
}
function mapView(counts,d,m){
 const detail=d&&d!==unknown;
 let svg=detail?shapes(geo.filter(g=>g[0]===d),14,15,392,410,counts,m,true):
 shapes(districts.filter(g=>!islands.includes(g[0])),120,10,290,420,counts,'',false);
 if(!detail)islands.forEach((name,i)=>{
  const y=170*i+52;
  const island=districts.find(g=>g[0]===name).slice();
  if(!i)island[3]=island[3].filter(r=>r[0][1]>325000);
  svg+='<rect data-zone="'+name+'" x="4" y="'+y+'" width="112" height="140" rx="10" fill="white"/>'+shapes([island],10,y+6,100,92,counts,'',true)+'<text x="60" y="'+(y+120)+'">'+name+' · '+(counts.get(name)?.size||0)+'</text>'
 });
 return '<svg viewBox="0 0 420 440" aria-label="Mapa de '+(detail?d:'Portugal')+'">'+svg+'</svg>'
}
window.makeFTMap=()=>{
 let d='',m='',status='',validity=false;
 const cache=new Map();
 function prepare(rows,owner){
  const scoped=key=>(dados[key]||[]).filter(s=>s.adminId===owner&&!s.apagadoSuperAdmin);
  const clients=new Map(scoped('clientes').map(s=>[s.id,s])),sites=new Map(scoped('locais').map(s=>[s.id,s]));
  const locations=new Map();
  for(const r of rows){
   const site=r.localId?sites.get(r.localId):clients.get(r.customer);
   const target=r.localId&&site?.clienteId!==r.customer?null:site;
   if(!locations.has(target))locations.set(target,locate(target));
   [r.district,r.town]=locations.get(target);
   r.valid=estadoManutencao(r.c?.validadeContrato,r.c?.gestaoManutencao?.alertas?.avisoDias??30)
  }
  cache.clear()
 }
 function draw(el,rows,update){
  const detail=d&&d!==unknown;
  const zone=r=>detail?r.town:r.district;
  const contracts=rows.filter(r=>r.c);
  for(const r of contracts)r.status=(validity?r.valid:r.state).chave;
  const within=contracts.filter(r=>!d||r.district===d);
  const local=within.filter(r=>!m||r.town===m);
  const all=aggregate(local);
  const filtered=new Set(local.filter(r=>!status||all.get(r.c.id)===status));
  const counts=new Map();
  for(const r of detail?within:contracts){
   const k=zone(r);
   if(!counts.has(k))counts.set(k,[]);
   counts.get(k).push(r)
  }
  for(const [k,group] of counts){
   const summary=aggregate(group);
   if(status)for(const [id,s] of summary)if(s!==status)summary.delete(id);
   counts.set(k,summary)
  }
  const opts=(names,val)=>names.sort((a,b)=>a.localeCompare(b,'pt')).map(k=>'<option '+(val===k?'selected':'')+'>'+k+'</option>').join('');
  const chip=(key,label,n)=>'<button data-state="'+key+'" aria-pressed="'+(status===key)+'"><i style="background:'+(colors[key]||'#234266')+'"></i>'+label+' <b>'+n+'</b></button>';
  const key=JSON.stringify([d,m,status,validity,contracts.map(r=>r.key)]);
  if(!cache.has(key)){if(cache.size>6)cache.clear();cache.set(key,mapView(counts,d,m))}
  el.innerHTML='<div class="ft-chart">'+cache.get(key)+'<small>DGT · CAOP simplificada</small></div><div class="ft-side"><small>CONTRATOS SCIE</small><h3>'+(m||d||'Portugal')+' · '+aggregate(filtered).size+'</h3>'+
  '<select aria-label="Prazo" data-choose="date"><option>Próxima manutenção</option><option '+(validity?'selected':'')+'>Validade do contrato</option></select>'+
  '<div class="ft-chips">'+chip('','Todos',all.size)+['vencido','a_vencer','em_dia','sem'].map(k=>chip(k,labels[k],[...all.values()].filter(s=>s===k).length)).join('')+'</div>'+
  '<select aria-label="Distrito ou região" data-choose="district"><option value="">Portugal inteiro</option>'+opts([...districts.map(g=>g[0]),unknown],d)+'</select>'+
  (detail?'<select aria-label="Concelho" data-choose="town"><option value="">Todos os concelhos</option>'+opts([...geo.filter(g=>g[0]===d).map(g=>g[1]),...(counts.has('Sem concelho')?['Sem concelho']:[])],m)+'</select>':'')+
  '<p>'+(detail?'Seleciona um concelho':'Seleciona um distrito ou região para ampliar')+'. A cor indica o prazo mais urgente.</p><div class="ft-zones">'+
  [...counts].filter(([,v])=>v.size).sort((a,b)=>b[1].size-a[1].size).map(([k,v])=>'<button data-zone="'+k+'" aria-pressed="'+((detail?m:d)===k)+'"><i style="background:'+colors[worst(v)]+'"></i>'+k+' · '+v.size+'</button>').join('')+'</div>'+
  '<button data-reset>Ver Portugal</button> <button data-list>Ver lista ↓</button></div>';
  function select(v){if(detail)m=m===v?'':v;else{d=v;m=''}}
  el.onclick=e=>{
   const b=e.target.closest('[data-zone],[data-state],[data-reset],[data-list]');if(!b)return;
   if(b.hasAttribute('data-list'))return el.nextElementSibling.scrollIntoView({block:'start'});
   if(b.hasAttribute('data-reset'))d=m=status='';
   else if(b.hasAttribute('data-state'))status=b.dataset.state;
   else select(b.dataset.zone);
   update()
  };
  el.onchange=e=>{
   const s=e.target;
   if(s.dataset.choose==='date'){validity=!!s.selectedIndex;status=''}
   else if(s.dataset.choose==='district'){d=s.value;m=''}
   else m=s.value;
   update()
  };
  return r=>filtered.has(r)||(!r.c&&!d&&!status&&!validity)
 }
 return {draw,prepare}
}
})();
