/* Local A4 PDF, with the selected card size and a vector QR code. */
(() => {
  "use strict";
  const canvasBlob=(canvas,type,quality)=>new Promise((resolve,reject)=>{
    canvas.toBlob(blob=>blob?resolve(blob):reject(new Error("Image encoding failed")),type,quality);
  });
  async function buildChristmasPdf(rendered) {
    const {canvas,qrPlacement}=rendered;
    const jpeg=await canvasBlob(canvas,"image/jpeg",.97);
    const bytes=new Uint8Array(await jpeg.arrayBuffer());
    const W=595.28,H=841.89,sx=W/canvas.width,sy=H/canvas.height;
    const f=n=>n.toFixed(5);
    let drawing="q\n"+W+" 0 0 "+H+" 0 0 cm\n/Im0 Do\nQ\n";
    if(qrPlacement){
      const {x,y,size,modules,image}=qrPlacement;
      const sample=document.createElement("canvas");
      sample.width=sample.height=modules;
      const sc=sample.getContext("2d");sc.imageSmoothingEnabled=false;
      sc.drawImage(image,0,0,modules,modules);
      const pixels=sc.getImageData(0,0,modules,modules).data;
      const dark=(r,c)=>pixels[(r*modules+c)*4]<128;
      const cell=size/modules;
      drawing+="1 1 1 rg\n"+[x*sx,H-(y+size)*sy,size*sx,size*sy].map(f).join(" ")+" re f\n";
      drawing+="0.063 0.145 0.118 rg\n";
      for(let r=0;r<modules;r++){
        for(let c=0;c<modules;){
          if(!dark(r,c)){c++;continue;}
          const begin=c;
          while(c<modules&&dark(r,c))c++;
          drawing+=[(x+begin*cell)*sx,H-(y+(r+1)*cell)*sy,(c-begin)*cell*sx,cell*sy].map(f).join(" ")+" re\n";
        }
      }
      drawing+="f\n";
    }
    const enc=new TextEncoder(), chunks=[], offsets=[0];let pos=0;
    const write=v=>{const b=typeof v==="string"?enc.encode(v):v;chunks.push(b);pos+=b.byteLength;};
    const obj=(n,...parts)=>{offsets[n]=pos;write(n+" 0 obj\n");parts.forEach(write);write("\nendobj\n");};
    write("%PDF-1.4\n");write(new Uint8Array([37,226,227,207,211,10]));
    obj(1,"<< /Type /Catalog /Pages 2 0 R >>");
    obj(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
    obj(3,"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+W+" "+H+"] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>");
    obj(4,"<< /Type /XObject /Subtype /Image /Width "+canvas.width+" /Height "+canvas.height+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+bytes.byteLength+" >>\nstream\n",bytes,"\nendstream");
    const content=enc.encode(drawing);
    obj(5,"<< /Length "+content.byteLength+" >>\nstream\n",content,"endstream");
    const xref=pos;
    write("xref\n0 6\n0000000000 65535 f \n");
    offsets.slice(1).forEach(n=>write(String(n).padStart(10,"0")+" 00000 n \n"));
    write("trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n");
    return new Blob(chunks,{type:"application/pdf"});
  }
  window.buildChristmasPdf=buildChristmasPdf;
  const d=document,q=(s,root=d)=>root.querySelector(s);
  const share=q("#sharePanel"), qr=q("#downloadQrButton"),image=q("#shareQrImage");
  const name=q("#christmasCardName"), size=q("#christmasCardPrintSize"),print=q("#downloadChristmasPrint"),actions=q(".share-actions"),more=q(".simple-share-more");
  if(!share||!qr||!image||!name||!size||!print||!actions||!more||typeof window.renderChristmasCard!=="function")return;
  const text={
    hr:{preview:"Pregled božićne kartice",save:"Spremi karticu kao PDF",open:"Otvori PDF",send:"Podijeli PDF",building:"Pripremam karticu i PDF…",ready:"PDF je spreman. Spremi ga ili podijeli.",failed:"PDF nije moguće pripremiti. Pokušaj ponovno.",retry:"Pokušaj ponovno",hint:"PDF je na A4 listu. Odabrana veličina određuje koliko će kartica biti velika. Pri ispisu odaberi A4 i stvarnu veličinu (100 %).",browser:"Ako si u Messengeru ili drugoj aplikaciji i spremanje ne radi, otvori stranicu u Safariju ili Chromeu prije izrade pisma.",shareFallback:"Dijeljenje nije dostupno u ovom pregledniku. Otvori ili spremi PDF, pa ga priloži e-mailu ili poruci.",saveHint:"Ako nemaš pisač, spremi PDF i pošalji ga u kopiraonicu. Karte s QR kodom čuvaj privatno.",sizeWarning:"Za malu A6 karticu obavezno provjeri skeniranje nakon ispisa.",copyHelp:"Kopirana poveznica nije datoteka: možeš je zalijepiti u poruku."},
    de:{preview:"Vorschau der Weihnachtskarte",save:"Karte als PDF speichern",open:"PDF öffnen",send:"PDF teilen",building:"Karte und PDF werden vorbereitet…",ready:"Das PDF ist bereit. Speichere oder teile es.",failed:"Das PDF konnte nicht erstellt werden. Bitte erneut versuchen.",retry:"Erneut versuchen",hint:"Das PDF ist ein A4-Blatt. Die Auswahl bestimmt die Kartengröße. Beim Drucken A4 und tatsächliche Größe (100 %) wählen.",browser:"Falls das Speichern in Messenger oder einer anderen App nicht klappt, öffne die Seite vor der Brieferstellung in Safari oder Chrome.",shareFallback:"Teilen ist in diesem Browser nicht verfügbar. Öffne oder speichere das PDF und hänge es an eine E-Mail oder Nachricht an.",saveHint:"Ohne Drucker kannst du das PDF speichern und an einen Copyshop senden. Karten mit QR-Code bitte privat halten.",sizeWarning:"Bei einer kleinen A6-Karte den QR-Code nach dem Druck unbedingt testen.",copyHelp:"Der kopierte Link ist keine Datei: Du kannst ihn in eine Nachricht einfügen."},
    en:{preview:"Christmas card preview",save:"Save card as PDF",open:"Open PDF",send:"Share PDF",building:"Preparing your card and PDF…",ready:"Your PDF is ready to save or share.",failed:"The PDF could not be created. Please try again.",retry:"Try again",hint:"The PDF is an A4 sheet. The selected size determines the card size. Print on A4 at actual size (100%).",browser:"If saving fails in Messenger or another app, open this page in Safari or Chrome before creating the letter.",shareFallback:"Sharing is unavailable in this browser. Open or save the PDF, then attach it to an email or message.",saveHint:"No printer? Save the PDF and send it to a print shop. Keep cards with QR codes private.",sizeWarning:"Always test the printed QR code on a small A6 card.",copyHelp:"The copied link is not a file: you can paste it into a message."}
  };
  const t=()=>text[d.documentElement.lang]||text.hr;
  const make=(tag,cls)=>{let x=d.createElement(tag);if(cls)x.className=cls;return x;};
  const box=make("div","simple-pdf-box"),title=make("h3"),preview=make("img","simple-card-preview"),control=make("div","simple-pdf-controls");
  preview.hidden=true;
  const sizeLabel=q('label[for="christmasCardPrintSize"]');
  const save=make("button","simple-pdf-save"),open=make("a","simple-pdf-open"),send=make("button","secondary-button"),retry=make("button","secondary-button");
  save.type=send.type=retry.type="button";save.id="downloadChristmasPdf";open.target="_blank";open.rel="noopener";
  const info=make("p","simple-pdf-info"),hint=make("p","simple-pdf-info"),printAdvice=make("p","simple-pdf-info"),sizeWarning=make("p","simple-pdf-info"),status=make("p","simple-pdf-status");
  status.setAttribute("role","status");status.setAttribute("aria-live","polite");
  control.append(sizeLabel,size,save,open,send,retry);
  box.append(title,preview,control,status,info,hint,sizeWarning,printAdvice);
  print.before(box);more.append(print);
  const copyHelp=make("p","simple-pdf-info");q(".share-buttons",share).after(copyHelp);
  const browserHelp=make("p","simple-pdf-browser");
  const intro=q(".intro",q("#parentView"));
  const inApp=/FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\/|MicroMessenger/i.test(navigator.userAgent);
  if(inApp){intro.append(browserHelp);}else browserHelp.hidden=true;
  const appleMobile=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(/Mac/i.test(navigator.platform||"")&&navigator.maxTouchPoints>1);
  const appleText={
    hr:{save:"Spremi ili podijeli PDF",hint:"Na iPhoneu odaberi ‘Spremi u Datoteke’ (Save to Files) za spremanje PDF-a ili WhatsApp, Mail i slično za slanje. Šalje se PDF datoteka, ne poveznica.",png:"Spremi ili podijeli sliku (PNG)",pngPrint:"Spremi ili podijeli sliku za ispis (PNG)",prepare:"Pripremam sliku…",tap:"Slika je spremna. Dodirni tipku još jednom za spremanje ili dijeljenje.",unsupported:"Spremanje datoteka nije dostupno u ovom pregledniku. Otvori aplikaciju izravno u Safariju.",failure:"Slika nije pripremljena. Pokušaj ponovno."},
    de:{save:"PDF speichern oder teilen",hint:"Auf dem iPhone zum Speichern ‘In Dateien sichern’ wählen oder die PDF-Datei über WhatsApp, Mail usw. versenden. Es wird eine PDF-Datei geteilt, kein Link.",png:"Bild (PNG) speichern oder teilen",pngPrint:"Druckbild (PNG) speichern oder teilen",prepare:"Bild wird vorbereitet…",tap:"Bild bereit. Zum Speichern oder Teilen erneut tippen.",unsupported:"Dateien können hier nicht gespeichert werden. Öffne die Anwendung direkt in Safari.",failure:"Bild konnte nicht erstellt werden. Bitte erneut versuchen."},
    en:{save:"Save or share PDF",hint:"On iPhone, choose Save to Files to save the PDF, or WhatsApp, Mail and more to send it. This shares the actual PDF file, not a link.",png:"Save or share image (PNG)",pngPrint:"Save or share print image (PNG)",prepare:"Preparing image…",tap:"Image ready. Tap the button again to save or share.",unsupported:"File sharing is not available here. Open the app directly in Safari.",failure:"Image could not be prepared. Please try again."}
  };
  const at=()=>appleText[d.documentElement.lang]||appleText.hr;
  const nativeAvailable=()=>typeof File==="function"&&typeof navigator.share==="function"&&typeof navigator.canShare==="function";
  function fileFor(blob,name,type){try{return new File([blob],name,{type});}catch(e){return null;}}
  function canSend(file){try{return !!file&&nativeAvailable()&&navigator.canShare({files:[file]});}catch(e){return false;}}
  let applePdfFile=null;
  const pngResetters=[];
  let generation=0,timer=null,running=false,queued=false,pdf=null,url="",previewUrl="",filename="",state="idle",customStatus="";
  function release(){
    if(url)URL.revokeObjectURL(url);
    if(previewUrl)URL.revokeObjectURL(previewUrl);
    url=previewUrl="";pdf=null;filename="";applePdfFile=null;
    preview.removeAttribute("src");preview.hidden=true;
    open.removeAttribute("href");
  }
  function paint(){
    const s=t();
    title.textContent=s.preview;preview.alt=s.preview;
    const nativeApple=appleMobile&&canSend(applePdfFile);
    save.textContent=nativeApple?at().save:s.save;open.textContent=s.open;send.textContent=s.send;retry.textContent=s.retry;
    send.hidden=nativeApple;
    hint.textContent=s.hint;info.textContent=nativeApple?at().hint:s.saveHint;printAdvice.textContent=s.browser;browserHelp.textContent=s.browser;
    sizeWarning.textContent=s.sizeWarning;sizeWarning.hidden=size.value!=="a6";copyHelp.textContent=s.copyHelp;
    save.disabled=send.disabled=!pdf;
    open.hidden=!pdf||nativeApple;retry.hidden=state!=="failed";
    status.textContent=customStatus||({building:s.building,ready:s.ready,failed:s.failed}[state]||"");
  }
  function schedule(){
    generation++;
    pngResetters.forEach(reset=>reset());
    clearTimeout(timer);queued=false;release();customStatus="";
    if(share.hidden||qr.disabled||!image.getAttribute("src")){state="idle";paint();return;}
    state="building";paint();
    timer=setTimeout(()=>{queued=true;pump();},180);
  }
  async function pump(){
    if(running||!queued)return;
    queued=false;running=true;const rev=generation;
    try{
      const rendered=await window.renderChristmasCard(true);
      if(rev!==generation)return;
      const p=await buildChristmasPdf(rendered);
      const small=d.createElement("canvas");
      small.width=Math.min(800,rendered.cardCanvas.width);
      small.height=Math.round(rendered.cardCanvas.height*small.width/rendered.cardCanvas.width);
      small.getContext("2d").drawImage(rendered.cardCanvas,0,0,small.width,small.height);
      const jpg=await canvasBlob(small,"image/jpeg",.94);
      if(rev!==generation)return;
      pdf=p;filename=rendered.baseName+"-A4-"+rendered.paperSize.toUpperCase()+".pdf";
      applePdfFile=appleMobile?fileFor(pdf,filename,"application/pdf"):null;
      url=URL.createObjectURL(pdf);previewUrl=URL.createObjectURL(jpg);
      preview.src=previewUrl;preview.hidden=false;open.href=url;
      state="ready";paint();
    }catch(error){if(rev===generation){console.error("Christmas PDF",error);state="failed";paint();}}
    finally{running=false;if(queued)pump();}
  }
  save.addEventListener("click",()=>{
    if(!pdf)return;
    if(appleMobile&&canSend(applePdfFile)){sendPdf();return;}
    const a=make("a");a.href=url;a.download=filename;d.body.append(a);a.click();a.remove();
    customStatus=t().saveHint;paint();
  });
  async function sendPdf(){
    if(!pdf)return;
    try{
      const file=applePdfFile||fileFor(pdf,filename,"application/pdf");
      if(!canSend(file))throw new Error("Cannot share file");
      await navigator.share({files:[file],title:t().preview});
    }catch(error){if(error.name!=="AbortError"){customStatus=appleMobile?at().unsupported:t().shareFallback;paint();}}
  }
  send.addEventListener("click",sendPdf);
  // On iPhone the in-app browser may ignore blob downloads. Prepare a real PNG,
  // then offer the native share sheet on a second direct tap (user activation).
  if(appleMobile&&nativeAvailable()){
    for(const [button,isPrint] of [[q("#downloadChristmasCard"),false],[print,true]]){
      if(!button)continue;
      const pngStatus=make("p","simple-pdf-status");pngStatus.setAttribute("role","status");button.after(pngStatus);
      let prepared=null,rev=-1,busy=false;
      const label=()=>isPrint?at().pngPrint:at().png;
      function refresh(){button.textContent=busy?at().prepare:label();}
      pngResetters.push(()=>{prepared=null;pngStatus.textContent="";refresh();});
      button.addEventListener("click",async event=>{
        if(button.disabled)return;
        event.preventDefault();event.stopImmediatePropagation();
        if(busy)return;
        if(prepared&&rev===generation){
          try {if(!canSend(prepared))throw new Error("Unavailable");await navigator.share({files:[prepared]});}
          catch(error){if(error.name!=="AbortError"&&pngStatus)pngStatus.textContent=at().unsupported;}
          return;
        }
        busy=true;rev=generation;refresh();if(pngStatus)pngStatus.textContent=at().prepare;
        try{
          const rendered=await window.renderChristmasCard(isPrint);
          const blob=await canvasBlob(rendered.canvas,"image/png");
          if(rev!==generation){prepared=null;return;}
          const filename=rendered.baseName+(isPrint?"-A4-"+rendered.paperSize.toUpperCase():"")+".png";
          prepared=fileFor(blob,filename,"image/png");
          if(!canSend(prepared)){prepared=null;pngStatus.textContent=at().unsupported;return;}
          if(pngStatus)pngStatus.textContent=at().tap;
        }catch(error){prepared=null;if(pngStatus)pngStatus.textContent=at().failure;}
        finally{busy=false;refresh();}
      },true);
      new MutationObserver(()=>{prepared=null;refresh();}).observe(d.documentElement,{attributes:true,attributeFilter:["lang"]});
      // Card scripts may translate their own labels after input updates.
      new MutationObserver(()=>{if(button.textContent!==(busy?at().prepare:label()))refresh();}).observe(button,{childList:true,characterData:true,subtree:true});
      refresh();
    }
  }
  retry.addEventListener("click",schedule);
  name.addEventListener("input",schedule);size.addEventListener("change",schedule);
  new MutationObserver(schedule).observe(qr,{attributes:true,attributeFilter:["disabled"]});
  new MutationObserver(schedule).observe(image,{attributes:true,attributeFilter:["src"]});
  new MutationObserver(schedule).observe(share,{attributes:true,attributeFilter:["hidden"]});
  new MutationObserver(schedule).observe(d.documentElement,{attributes:true,attributeFilter:["lang"]});
  window.addEventListener("pagehide",()=>{generation++;clearTimeout(timer);queued=false;pngResetters.forEach(reset=>reset());release();});
  window.addEventListener("pageshow",e=>{if(e.persisted)schedule();});
  const style=make("style");
  style.textContent=`
    .simple-parent .simple-pdf-box{display:flex;flex-direction:column;gap:12px;padding:13px;border:1px solid rgba(211,183,120,.35);border-radius:8px;background:rgba(255,255,255,.025)}
    .simple-parent .simple-pdf-box h3{margin:0;color:#f0d7a4;font-size:17px}
    .simple-parent .simple-card-preview{display:block;width:min(100%,360px);height:auto;margin:auto;border-radius:4px;box-shadow:0 6px 20px #0005}
    .simple-parent .simple-pdf-controls{display:flex;flex-direction:column;gap:8px}
    .simple-parent .simple-pdf-controls label{margin:0}
    .simple-parent .simple-pdf-save{width:100%;min-height:49px;padding:10px;border:1px solid #e0c58c;border-radius:5px;background:#e8c68a;color:#243b2c;font-size:15px;font-weight:700}
    .simple-parent .simple-pdf-save:disabled{opacity:.5}
    .simple-parent .simple-pdf-controls [hidden]{display:none!important}
    .simple-parent .simple-pdf-open{display:block;text-align:center;border:1px solid #b99b63;padding:10px;border-radius:4px;color:#f5e5bb;font-size:14px;text-decoration:none}
    .simple-parent .simple-pdf-controls .secondary-button{min-height:43px;font-size:14px;width:100%}
    .simple-parent .simple-pdf-info,.simple-parent .simple-pdf-status{margin:0;font-size:12px;line-height:1.55;color:#e5cf96}
    .simple-parent .simple-pdf-status{font-weight:600;font-size:13px}
    .simple-parent .simple-pdf-browser{margin:12px 0;padding:10px;text-align:left;border:1px solid #ad8c52;border-radius:4px;color:#f3e5cb;font-size:12px;line-height:1.5}
  `;
  d.head.append(style);schedule();
})();
