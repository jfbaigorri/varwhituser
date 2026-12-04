'use strict';

const varPdfPartCells = [
  ['M47','K59','K74'], ['K105','K117'], ['M166','K178','K193'],
  ['M223','M236'], ['M284','M296'], ['L339','L344','L349'],
  ['D363'], ['J368'], ['L395','L400','L405'], ['L416','L421'], ['M527']
];

let exportingVarPdf = false;

async function exportVarPdf() {
  if (exportingVarPdf) return;
  const visit = structuredClone(record);
  exportingVarPdf = true;
  message('Preparando PDF del VAR…',true);
  try {
    const [template,positions] = await Promise.all([
      fetch('./var-pdf-template.pdf').then(response => {
        if(!response.ok) throw Error('Plantilla PDF no disponible');
        return response.arrayBuffer();
      }),
      fetch('./var-pdf-cells.json').then(response => {
        if(!response.ok) throw Error('Mapa de celdas no disponible');
        return response.json();
      })
    ]);
    const fields = [...schema.fields,...schema.groups.flatMap(group=>[
      ...group.units.flat(),{cell:group.comment,kind:'note',label:'Comentarios de '+group.title}
    ]),...schema.closing];
    const evaluation = await buildVarPdf(template,positions,visit.items,fields,title(visit));
    download(evaluation,'application/pdf','pdf',visit);
    message('PDF del VAR generado.');
  } catch {
    message('No se pudo generar el PDF del VAR. Vuelve a intentarlo.',true);
  } finally {
    exportingVarPdf = false;
  }
}

function varPdfText(value,font) {
  return Array.from(String(value ?? '').normalize('NFC').replace(/\r\n?/g,'\n').replace(/\t/g,' '),letter=>{
    if(letter==='\n') return letter;
    try { font.encodeText(letter); return letter; }
    catch { return '?'; }
  }).join('');
}

function wrapVarPdf(text,font,size,width) {
  const lines = [];
  const fits = line => font.widthOfTextAtSize(line,size)<=width;
  for(const paragraph of text.split('\n')) {
    let line = '';
    for(const word of paragraph.trim().split(/ +/)) {
      const next = line ? line+' '+word : word;
      if(fits(next)) { line=next; continue; }
      if(line) lines.push(line);
      line = '';
      for(const letter of word) {
        if(line && !fits(line+letter)) { lines.push(line); line=''; }
        line += letter;
      }
    }
    lines.push(line);
  }
  return lines;
}

function varPdfValues(items) {
  const values = new Map(Object.entries(items).map(([cell,item])=>[cell,item.value]));
  const numeric = cell => Number(values.get(cell)) || 0;
  values.set('M26',numeric('D23')+numeric('J23'));
  values.set('M27',numeric('D24')+numeric('J24'));
  const score = calculateVarScore(items);
  for(const [index,row] of score.rows.entries()) {
    values.set(row.cell,formatScore(row.score,'es-CL'));
    varPdfPartCells[index].forEach((cell,part)=>{
      const result = cell==='M527' ? row.score : row.partScores[part];
      if(result != null) values.set(cell,formatScore(result,'es-CL'));
    });
  }
  values.set('M581',formatScore(score.score,'es-CL'));
  for(let i=0;i<8;i++) {
    const cell = 'B'+(39+i);
    if(values.get(cell)) continue;
    if(i<numeric('D23')) values.set(cell,values.get('D22'));
    else if(i<values.get('M26')) values.set(cell,values.get('J22'));
  }
  for(let i=39;i<=46;i++) {
    const cell = 'C'+i;
    if(values.get(cell)==='Sí') values.set(cell,'Vigente');
    if(values.get(cell)==='No') values.set(cell,'Vencido');
  }
  return values;
}

async function buildVarPdf(template,positions,items,fields,name) {
  const {PDFDocument,StandardFonts,rgb} = PDFLib;
  const document = await PDFDocument.load(template);
  const regular = await document.embedFont(StandardFonts.Helvetica);
  const bold = await document.embedFont(StandardFonts.HelveticaBold);
  const color = rgb(.1,.14,.14);
  const pages = document.getPages();
  const fieldByCell = new Map(fields.map(field=>[field.cell,field]));
  const overflow = new Map();
  document.setTitle('Evaluación VAR · '+name);
  document.setSubject('Informe de Evaluación del Vehículo');

  for(const [cell,value] of varPdfValues(items)) {
    if((value==='' || value==null) || !positions[cell]) continue;
    const field = fieldByCell.get(cell);
    const [index,left,top,right,bottom] = positions[cell];
    const page = pages[index];
    const font = cell==='M581' ? bold : regular;
    const size = field?.kind==='note' ? 10 : 8.5;
    const raw = field?.kind==='date' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value.split('-').reverse().join('-') : value;
    const text = varPdfText(raw,font).trim();
    if(!text) continue;
    const width = right-left-5;
    const capacity = Math.max(1,Math.floor((bottom-top-2)/(size+2)));
    const lines = wrapVarPdf(text,font,size,width);
    if(lines.length>capacity) {
      overflow.set(cell,text);
      const last = capacity-1;
      while(lines[last] && font.widthOfTextAtSize(lines[last]+'…',size)>width) lines[last]=lines[last].slice(0,-1);
      lines[last] += '…';
    }
    const center = field?.kind==='check' || (!field && cell!=='M26' && cell!=='M27');
    for(const [lineIndex,line] of lines.slice(0,capacity).entries()) {
      const x = center ? (left+right-font.widthOfTextAtSize(line,size))/2 : left+2.5;
      const y = page.getHeight()-top-size-1.5-lineIndex*(size+2);
      page.drawText(line,{x,y,size,font,color});
    }
  }

  let annex, y;
  const margin = 50;
  const width = 692;
  function newAnnex() {
    annex = document.addPage([792,612]);
    annex.drawText('Anexo de evidencias VAR',{x:margin,y:565,size:20,font:bold,color});
    const heading = wrapVarPdf(varPdfText(name,regular),regular,10,width)[0];
    annex.drawText(heading,{x:margin,y:545,size:10,font:regular,color});
    annex.drawText(String(document.getPageCount()),{x:margin,y:25,size:9,font:regular,color});
    y=515;
  }
  function reserve(height) {
    if(!annex || y-height<50) newAnnex();
  }
  function paragraph(text,font,size) {
    for(const line of wrapVarPdf(varPdfText(text,font),font,size,width)) {
      reserve(size+4);
      annex.drawText(line,{x:margin,y:y-size,size,font,color});
      y-=size+4;
    }
  }
  for(const field of fields) {
    const item = items[field.cell];
    const continued = overflow.get(field.cell);
    if(!continued && !item?.note?.trim() && !item?.photos?.length) continue;
    reserve(52);
    paragraph(field.cell+' · '+field.label,bold,11);
    if(continued) paragraph('Texto completo: '+continued,regular,10);
    if(item?.note?.trim()) paragraph(item.note,regular,10);
    for(const photo of item?.photos ?? []) {
      try {
        const image = await embedVarEvidence(document,photo.blob);
        const scale = Math.min(1, width/image.width, 340/image.height);
        const w = image.width*scale, h = image.height*scale;
        reserve(h+28);
        paragraph(field.cell+' · '+(photo.name || 'Foto'),regular,9);
        reserve(h);
        annex.drawImage(image,{x:margin,y:y-h,width:w,height:h});
        y-=h+10;
      } catch {
        paragraph('Foto no compatible con PDF: '+(photo.name || 'archivo adjunto'),regular,10);
      }
    }
    y-=14;
  }
  return document.save();
}

async function embedVarEvidence(pdf,blob) {
  if(blob.type==='image/jpeg') {
    if(typeof createImageBitmap==='undefined' && typeof Image==='undefined') return pdf.embedJpg(await blob.arrayBuffer());
    // Decode camera orientation and resize full-resolution photos for the PDF.
  } else if(blob.type==='image/png' && typeof createImageBitmap==='undefined' && typeof Image==='undefined') {
    return pdf.embedPng(await blob.arrayBuffer());
  }
  let bitmap, source;
  if(typeof createImageBitmap==='function') {
    bitmap = await createImageBitmap(blob).catch(()=>null);
  }
  if(bitmap) {
    source=bitmap;
  } else {
    const url = URL.createObjectURL(blob);
    source = new Image();
    try { source.src=url; await source.decode(); }
    finally { URL.revokeObjectURL(url); }
  }
  try {
    const scale = Math.min(1,1600/Math.max(source.width,source.height));
    const canvas = globalThis.document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(source.width*scale));
    canvas.height=Math.max(1,Math.round(source.height*scale));
    const context = canvas.getContext('2d',{alpha:false});
    context.fillStyle='#ffffff';
    context.fillRect(0,0,canvas.width,canvas.height);
    context.drawImage(source,0,0,canvas.width,canvas.height);
    return pdf.embedJpg(canvas.toDataURL('image/jpeg',.84));
  } finally {
    bitmap?.close();
  }
}
