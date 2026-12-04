'use strict';

const voiceModels = {
  es:{cache:'var-voice-es-v1',parts:['a','b','c'].map(p=>'./voice-es-0.42-'+p+'.bin')},
  en:{cache:'var-voice-en-v1',parts:['a','b','c','d'].map(p=>'./voice-en-0.15-'+p+'.bin')}
};
const voiceLibrary = './vosk-0.0.8.js';
const maxAudioBytes = 12*1024*1024;
const voiceCaptureSeconds = 60;
let voiceLibraryPromise, activeVoiceCapture;

async function cachedVoiceResource(path, cache) {
  const request = new Request(new URL(path,document.baseURI));
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (!response.ok || response.headers.get('content-type')?.includes('text/html')) {
    throw Error('Recurso de voz no disponible');
  }
  await cache.put(request,response.clone());
  return response;
}

async function prepareVoiceResources(code) {
  const resource = voiceModels[code];
  const common = await caches.open(voiceModels.es.cache);
  await cachedVoiceResource(voiceLibrary,common);
  const cache = await caches.open(resource.cache);
  const chunks = [];
  for (const path of resource.parts) chunks.push(await cachedVoiceResource(path,cache));
  return chunks;
}

function loadVoiceLibrary() {
  if (globalThis.Vosk) return Promise.resolve();
  return voiceLibraryPromise ||= new Promise((resolve,reject)=>{
    const script = document.createElement('script');
    script.onload = () => { script.remove(); resolve(); };
    script.onerror = () => { script.remove(); reject(Error('Voice library unavailable')); };
    script.src = voiceLibrary;
    document.head.append(script);
  }).catch(error=>{ voiceLibraryPromise = undefined; throw error; });
}

async function loadVoiceModel(code) {
  const responses = await prepareVoiceResources(code);
  await loadVoiceLibrary();
  const chunks = await Promise.all(responses.map(response=>response.blob()));
  const url = URL.createObjectURL(new Blob(chunks,{type:'application/gzip'}));
  try {
    return await new Promise((resolve,reject)=>{
      const model = new Vosk.Model(url,-1);
      const timeout = setTimeout(()=>fail(Error('Tiempo agotado al cargar español')),90000);
      function fail(reason) {
        clearTimeout(timeout);
        model.terminate();
        reject(reason);
      }
      model.on('load', event=>{
        if (!event.result) { fail(Error('No se pudo cargar español')); return; }
        clearTimeout(timeout);
        resolve(model);
      });
      model.on('error',event=>fail(Error(event.error)));
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function transcribeVoice(blob,code = 'es') {
  const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!Audio) throw Error('Audio no disponible');
  const context = new Audio();
  let decoded;
  try {
    decoded = await context.decodeAudioData(await blob.arrayBuffer());
  } finally {
    await context.close();
  }
  if (decoded.duration>120) throw Error('Audio demasiado largo');
  const rate = 16000;
  const OfflineAudio = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext;
  if (!OfflineAudio) throw Error('Conversión de audio no disponible');
  const render = new OfflineAudio(1,Math.max(1,Math.ceil(decoded.duration*rate)),rate);
  const source = render.createBufferSource();
  source.buffer = decoded;
  source.connect(render.destination);
  source.start();
  const audio = await render.startRendering();
  const model = await loadVoiceModel(code);
  let recognizer;
  try {
    recognizer = new model.KaldiRecognizer(rate);
    return await new Promise((resolve,reject)=>{
      let flushing = false;
      const phrases = [];
      const timer = setTimeout(()=>reject(Error('Tiempo agotado al transcribir')),120000);
      function flush() {
        if (flushing) return;
        flushing = true;
        recognizer.retrieveFinalResult();
      }
      recognizer.on('error',event=>{ clearTimeout(timer); reject(Error(event.error)); });
      recognizer.on('partialresult',flush);
      recognizer.on('result',event=>{
        const text = event.result?.text?.trim();
        if (text) phrases.push(text);
        if (flushing) {
          clearTimeout(timer);
          resolve(phrases.join(' '));
        } else {
          flush();
        }
      });
      try { recognizer.acceptWaveform(audio); }
      catch (error) { clearTimeout(timer); reject(error); }
    });
  } finally {
    recognizer?.remove();
    model.terminate();
  }
}

function stopVoiceCapture(container) {
  const capture = activeVoiceCapture;
  if (!capture || (container && !container.contains(capture.control))) return;
  capture.stop();
}

function dictationControls(note,item,owner) {
  const uiLanguage = language;
  const voiceText = text=>tr(text,uiLanguage);
  const hint = el('p',{class:'dictation-hint',role:'status'});
  const audioLanguage = el('select',{'aria-label':uiLanguage==='en'?'Audio Language':'Idioma del audio',onchange:checkPrepared},
    el('option',{value:'es',lang:'es'},'Español'),el('option',{value:'en',lang:'en'},'English'));
  audioLanguage.value = item.audio ? (item.audio.language === 'en' ? 'en' : 'es') : uiLanguage;
  hint.textContent = uiLanguage==='en'
    ? 'Record or attach audio. For offline transcription, prepare its language once while online (about 45 MB per language).'
    : 'Graba o adjunta audio. Para transcribir sin conexión, prepara su idioma una vez con internet (unos 45 MB por idioma).';
  const player = el('div');
  const recordButton = button('Grabar nota de voz',recordVoice);
  const prepareButton = button(uiLanguage==='en'?'Prepare Offline Language':'Preparar idioma sin conexión',prepare);
  const transcribeButton = button('Transcribir audio',()=>transcribe(item.audio));
  const file = el('input',{type:'file',class:'file',accept:'audio/*,.m4a,.webm,.mp3,.wav',
    onchange:event=>{
      const audio = event.currentTarget.files[0];
      event.currentTarget.value = '';
      if (audio) storeAudio(audio);
    }});
  let playbackUrl, preparing = false, transcribing = false;
  const area = el('div',{class:'dictation'},el('div',{class:'toolbar'},
    recordButton,el('label',{class:'button'},voiceText('Adjuntar audio'),file),prepareButton,transcribeButton),
    el('label',{class:'field voice-language'},uiLanguage==='en'?'Audio Language':'Idioma del audio',audioLanguage),player,hint);
  refresh();
  checkPrepared();
  return area;

  async function checkPrepared() {
    const code = audioLanguage.value;
    prepareButton.hidden = false;
    try {
      const resources = voiceModels[code];
      const [common,cache] = await Promise.all([caches.open(voiceModels.es.cache),caches.open(resources.cache)]);
      const files = await Promise.all([
        common.match(new URL(voiceLibrary,document.baseURI)),
        ...resources.parts.map(path=>cache.match(new URL(path,document.baseURI)))
      ]);
      if (audioLanguage.value===code) prepareButton.hidden = files.every(Boolean);
    } catch {}
  }

  function refresh() {
    if (playbackUrl) {
      URL.revokeObjectURL(playbackUrl);
      urls = urls.filter(url=>url!==playbackUrl);
      playbackUrl = undefined;
    }
    transcribeButton.hidden = !item.audio || Boolean(item.audio.transcribed);
    if (!item.audio) { player.replaceChildren(); return; }
    playbackUrl = URL.createObjectURL(item.audio.blob);
    urls.push(playbackUrl);
    player.replaceChildren(el('audio',{controls:'',src:playbackUrl,preload:'metadata','aria-label':voiceText('Nota de voz guardada')}));
  }

  async function prepare() {
    if (preparing) return;
    preparing = true;
    prepareButton.disabled = true;
    const code = audioLanguage.value;
    audioLanguage.disabled = true;
    hint.textContent = uiLanguage==='en'?'Preparing offline transcription…':'Preparando el idioma sin conexión…';
    try {
      await prepareVoiceResources(code);
      prepareButton.hidden = true;
      hint.textContent = uiLanguage==='en'?'Ready. You can now transcribe offline.':'Idioma listo. Ya puedes transcribir sin conexión.';
    } catch {
      hint.textContent = uiLanguage==='en'?'The language could not be prepared. Check your connection and try again.':'No se pudo preparar el idioma. Revisa la conexión e inténtalo otra vez.';
    } finally {
      preparing = false;
      audioLanguage.disabled = false;
      prepareButton.disabled = false;
    }
  }

  async function storeAudio(blob) {
    if (!blob.size || blob.size>maxAudioBytes) {
      hint.textContent = voiceText('El audio debe pesar menos de 12 MB.');
      return;
    }
    const type = blob.type.startsWith('audio/') || blob.type==='video/webm' || blob.type==='video/mp4' ? blob.type :
      ({m4a:'audio/mp4',mp3:'audio/mpeg',wav:'audio/wav',webm:'audio/webm'})[blob.name?.split('.').at(-1).toLowerCase()];
    if (!type) { hint.textContent = voiceText('Selecciona un archivo de audio M4A, MP3, WAV o WebM.'); return; }
    if (item.audio && !confirm(voiceText('¿Reemplazar el audio guardado en este ítem?'))) return;
    item.audio = {blob:blob.type===type ? blob : new Blob([blob],{type}),transcribed:false,language:audioLanguage.value};
    if (area.isConnected) refresh();
    try {
      await save(owner,true);
      if (area.isConnected) hint.textContent = voiceText('Audio guardado. Pulsa Transcribir audio para agregar el texto.');
    } catch {
      if (area.isConnected) hint.textContent = voiceText('El audio está abierto, pero falló el guardado. Exporta un respaldo antes de salir.');
    }
  }

  async function transcribe(audio) {
    if (!audio || audio.transcribed || transcribing) return;
    transcribing = true;
    const code = audioLanguage.value;
    audioLanguage.disabled = true;
    transcribeButton.disabled = true;
    hint.textContent = voiceText('Transcribiendo el audio en este dispositivo…');
    try {
      const text = await transcribeVoice(audio.blob,code);
      if (item.audio!==audio) return;
      if (!text) { hint.textContent = voiceText('No se detectó voz clara. El audio sigue guardado.'); return; }
      const transcript = text[0].toUpperCase()+text.slice(1);
      item.note = [item.note.trimEnd(),transcript].filter(Boolean).join(' ');
      audio.transcribed = true;
      audio.language = code;
      note.value = item.note;
      await save(owner,true);
      hint.textContent = voiceText('Texto agregado. Revisa la transcripción en Nota del ítem.');
    } catch {
      hint.textContent = voiceText('No se completó la transcripción. Conservas el audio. Si es primera vez, prepara el idioma con internet.');
    } finally {
      transcribing = false;
      audioLanguage.disabled = false;
      transcribeButton.disabled = false;
      if (area.isConnected) refresh();
    }
  }

  async function recordVoice() {
    if (activeVoiceCapture?.control===recordButton) { stopVoiceCapture(); return; }
    if (!navigator.mediaDevices?.getUserMedia || !globalThis.MediaRecorder) {
      hint.textContent = voiceText('Abre VAR Terreno directamente en Safari o Chrome para grabar. También puedes adjuntar un audio del celular.');
      return;
    }
    stopVoiceCapture();
    let stream, recorder, timer, failed = false, stopped = false;
    const capture = {control:recordButton,stop};
    activeVoiceCapture = capture;
    recordButton.disabled = true;
    hint.textContent = voiceText('Solicitando acceso al micrófono…');
    const chunks = [];
    function release() {
      clearTimeout(timer);
      stream?.getTracks().forEach(track=>track.stop());
      if (activeVoiceCapture===capture) activeVoiceCapture = undefined;
      recordButton.disabled = false;
      recordButton.textContent = voiceText('Grabar nota de voz');
    }
    function stop() {
      if (stopped) return;
      stopped = true;
      if (recorder?.state==='recording') {
        recordButton.disabled = true;
        recorder.stop();
      } else {
        release();
      }
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({audio:true});
      if (stopped || !area.isConnected || activeVoiceCapture!==capture) { release(); return; }
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = event=>{if(event.data.size) chunks.push(event.data);};
      recorder.onerror = () => {
        failed = true;
        release();
        hint.textContent = voiceText('La grabación falló. Intenta de nuevo o adjunta un audio.');
      };
      recorder.onstop = () => {
        release();
        if (!failed) storeAudio(new Blob(chunks,{type:recorder.mimeType || chunks[0]?.type}));
      };
      recorder.start();
      recordButton.textContent = voiceText('Detener y guardar');
      recordButton.disabled = false;
      hint.textContent = voiceText('Grabando. Pulsa Detener y guardar al terminar. Máximo 1 minuto.');
      timer = setTimeout(stop,voiceCaptureSeconds*1000);
    } catch {
      release();
      hint.textContent = voiceText('El navegador no pudo acceder al micrófono. Revisa el permiso o adjunta un audio grabado en el celular.');
    }
  }
}
