'use strict';

const varScorecard = [
  {label:'Tanques y agente', parts:[
    {rows:[39,46],columns:'CDFHJL',quantity:'tanks',hydrostatic:true},
    {rows:[51,58],columns:'BDFHJ',quantity:'tanks'},
    {rows:[66,73],columns:'BDFHJ',quantity:'tanks'}
  ]},
  {label:'Distribución · Conexiones y mangueras', parts:[
    {rows:[97,104],columns:'BDFHJ',partial:'BDFHJ',quantity:'tanks'},
    {rows:[109,116],columns:'BDFHJ',partial:'BDFHJ',quantity:'tanks'}
  ]},
  {label:'Sistema de gas propulsor', parts:[
    {rows:[158,165],columns:'BDFHJL',partial:'BDFHJL',quantity:'tanks'},
    {rows:[170,177],columns:'BDFHJ',partial:'BDFHJ',quantity:'tanks'},
    {rows:[185,192],columns:'BDFHJ',partial:'BDFHJ',quantity:'tanks'}
  ]},
  {label:'Activación manual (neumática)', parts:[
    {rows:[215,222],columns:'BDFHJL',quantity:'manual'},
    {rows:[228,235],columns:'BDFHJL',quantity:'manual'}
  ]},
  {label:'Activación EMA', parts:[
    {rows:[276,283],columns:'BDFHJL',quantity:'ema'},
    {rows:[288,295],columns:'BDFHJL',quantity:'ema'}
  ]},
  {label:'SC-N / MP-N compartido', panels:['SC-N','MP-N'], parts:[
    {rows:[338,338],columns:'ACEGIK'},
    {rows:[343,343],columns:'ACEGIK',partial:'CEG'},
    {rows:[348,348],columns:'ACEGIK',weights:{K:5}}
  ]},
  {label:'Solo SC-N', panels:['SC-N'], parts:[{rows:[362,362],columns:'AC'}]},
  {label:'Solo MP-N', panels:['MP-N'], parts:[{rows:[367,367],columns:'ACEGI'}]},
  {label:'Checkfire 110 / 210 compartido', panels:['Checkfire 110','Checkfire 110-D','Checkfire 210','Checkfire 210-D'], parts:[
    {rows:[394,394],columns:'ACEGIK'},
    {rows:[399,399],columns:'ACEGIK',partial:'ACE'},
    {rows:[404,404],columns:'ACEGIK',partial:'GI',weights:{K:5}}
  ]},
  {label:'Solo Checkfire 210', panels:['Checkfire 210','Checkfire 210-D'], parts:[
    {rows:[415,415],columns:'ACEGIK'},
    {rows:[420,420],columns:'ACEGIK',partial:'CGIK'}
  ]},
  {label:'Boquillas 1 a 72', parts:[
    // M527 uses separate row offsets for its three ranges and one combined denominator.
    {rows:[444,467],columns:'BDFHJL',quantity:'nozzles',rowOffset:443,weights:{H:10,J:10}},
    {rows:[473,496],columns:'BDFHJL',quantity:'nozzles',rowOffset:448,weights:{H:10,J:10}},
    {rows:[503,526],columns:'BDFHJL',quantity:'nozzles',rowOffset:454,weights:{H:10,J:10}}
  ], combined:true}
];

const hydrostaticAnswers = ['Vigente','Por vencer','Vencido'];
const scorePercent = Object.fromEntries(['es-CL','en-US'].map(code=>[
  code, new Intl.NumberFormat(code,{style:'percent',minimumFractionDigits:2,maximumFractionDigits:2})
]));
const formatScore = (score, code = locale()) => score === null ? 'N/A' : scorePercent[code].format(score);

function calculateVarScore(items) {
  const value = cell => (items[cell]?.value ?? '').trim();
  const quantity = (...cells) => cells.reduce((total,cell) => total + (Number(value(cell)) || 0),0);
  const quantities = {tanks:quantity('D23','J23'),manual:quantity('C27'),ema:quantity('C26'),nozzles:quantity('D24','J24')};
  const mean = values => {
    const applicable = values.filter(v=>v!==null);
    return applicable.length ? applicable.reduce((sum,v)=>sum+v,0)/applicable.length : null;
  };
  function subtotal(part) {
    const [start,end] = part.rows;
    const last = part.quantity ? Math.min(end,(part.rowOffset ?? start-1)+quantities[part.quantity]) : end;
    let points = 0, maximum = 0;
    for(let row=start;row<=last;row++) {
      for(const column of part.columns) {
        const answer = value(column+row).toUpperCase();
        const weight = part.weights?.[column] ?? 100;
        const hydrostatic = part.hydrostatic && column==='C';
        let fraction;
        if (answer==='SÍ' || answer==='SI' || (hydrostatic && answer==='VIGENTE')) fraction=1;
        else if (answer==='NO' || (hydrostatic && answer==='VENCIDO')) fraction=0;
        else if (hydrostatic && answer==='POR VENCER') fraction=.6;
        else if (!hydrostatic && answer==='PARCIAL' && part.partial?.includes(column)) fraction=.4;
        else continue;
        points += weight*fraction;
        maximum += weight;
      }
    }
    return {points,maximum};
  }
  const rows = varScorecard.map(({label,parts,panels,combined},index) => {
    let score = null;
    let partScores = [];
    if(!panels || panels.includes(value('C19'))) {
      const totals = parts.map(subtotal);
      partScores = totals.map(p=>p.maximum ? p.points/p.maximum : null);
      if(combined) {
        const maximum = totals.reduce((sum,p)=>sum+p.maximum,0);
        if(maximum) score = totals.reduce((sum,p)=>sum+p.points,0)/maximum;
      } else {
        score = mean(partScores);
      }
    }
    return {label,cell:'M'+(570+index),score,partScores};
  });
  const overall = mean(rows.map(r=>r.score));
  const critical = mean(rows.slice(2).map(r=>r.score));
  return {rows,score:critical===null ? overall : overall*.7+critical*.3};
}
