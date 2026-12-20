/* Weihnachtszauber — jednostavnija priprema za roditelje.
   Ne mijenja sadržaj, QR format, zaštitu, karticu ni dječji prikaz. */
(() => {
  "use strict";
  const d = document, q = (s, root = d) => root.querySelector(s);
  const parent = q("#parentView"), form = q("#letterForm"), share = q("#sharePanel");
  const message = q("#letterText"), template = q("#christmasTemplateChoice"), insert = q("#insertChristmasTemplate");
  const note = q("#personalChristmasSentence"), print = q("#downloadChristmasPrint");
  const size = q("#christmasCardPrintSize"), card = q("#downloadChristmasCard"), qr = q("#downloadQrButton");
  const name = q("#christmasCardName"), preview = q("#previewCard");
  if (!parent || !form || !share || !message || !template || !insert || !note || !print || !size || !card || !qr || !name || !preview || q("#simpleParentStyle")) return;
  const rows = {
    hr: {
      title:"Čarobna božićna pošta", intro:"Pripremi osobno pismo i karticu za božićno jutro.",
      first:"1. Za koga je pismo?", second:"2. Odaberi ili napiši pismo",
      third:"3. Preuzmi karticu", template:"Odaberi predložak ili napiši vlastito pismo",
      text:"Tekst pisma", options:"Dodatne mogućnosti", preview:"Pregled teksta pisma",
      more:"Još mogućnosti za preuzimanje", print:"Preuzmi sliku za ispis (PNG)",
      child:"Pogledaj kako dijete vidi pismo",
      instructions:"Ispiši karticu na papir i ostavi je ispod bora uz poklone.",
      privacy:"Čuvaj karticu i poveznicu privatno: svatko s kodom može otvoriti nezaštićeno pismo.",
      replace:"Želiš li zamijeniti trenutačni tekst odabranim predloškom?",
      ready:"Kartica je spremna za ispis."
    },
    de: {
      title:"Magische Weihnachtspost", intro:"Gestalte einen persönlichen Brief und eine Karte für den Weihnachtsmorgen.",
      first:"1. Für wen ist der Brief?", second:"2. Brief auswählen oder schreiben",
      third:"3. Karte herunterladen", template:"Wähle eine Vorlage oder schreibe deinen eigenen Brief",
      text:"Brieftext", options:"Weitere Einstellungen", preview:"Brieftext ansehen",
      more:"Weitere Download-Optionen", print:"Druckbild herunterladen (PNG)",
      child:"Brief aus Sicht des Kindes ansehen",
      instructions:"Drucke die Karte aus und lege sie zu den Geschenken unter den Weihnachtsbaum.",
      privacy:"Halte Karte und Link privat: Jede Person mit dem Code kann einen ungeschützten Brief öffnen.",
      replace:"Möchtest du den aktuellen Text durch die gewählte Vorlage ersetzen?",
      ready:"Die Karte ist bereit zum Drucken."
    },
    en: {
      title:"Magical Christmas mail", intro:"Create a personal letter and a card for Christmas morning.",
      first:"1. Who is the letter for?", second:"2. Choose or write a letter",
      third:"3. Download the card", template:"Choose a template or write your own letter",
      text:"Letter text", options:"More settings", preview:"Preview letter text",
      more:"More download options", print:"Download printable image (PNG)",
      child:"See the letter as your child will",
      instructions:"Print the card and leave it under the Christmas tree beside the presents.",
      privacy:"Keep the card and link private: anyone with the code can open an unprotected letter.",
      replace:"Replace the current text with the selected template?",
      ready:"The card is ready to print."
    }
  };
  const t = () => rows[d.documentElement.lang] || rows.hr;
  const make = (tag, cls) => {const e=d.createElement(tag); if(cls)e.className=cls; return e;};
  const disclosure = cls => {const details=make("details","simple-disclosure "+cls), summary=make("summary");details.append(summary);return {details,summary};};
  const heading = q(".section-heading h2",form), title=q(".intro h1",parent), intro=q(".intro-copy",parent);
  const templateBox=q("#christmasTemplates"), templateLabel=q("label",templateBox);
  const textLabel=q('label[for="letterText"]',form), create=q("#createLetterButton");
  const password=q(".password-option",form), sample=q("#sampleButton"), count=q(".form-bottom",form);
  const grid=q(".composer-grid",parent), qrCard=q(".qr-card",share), shareActions=q(".share-actions",share);
  const shareGrid=q(".share-grid",share), warning=q(".share-warning",share), shareButtons=q(".share-buttons",share);
  const linkLabel=q('label[for="shareLinkField"]',share), link=q("#shareLinkField");
  const child=q("#previewLetterButton"), status=q("#shareStatus"), shareHeading=q("#shareHeading");
  const printBox=size.parentElement, nameLine=name.parentElement;
  const add=q("button",note.parentElement);
  if (![heading,title,intro,templateBox,templateLabel,textLabel,create,password,sample,count,grid,qrCard,shareActions,shareGrid,warning,shareButtons,linkLabel,link,child,status,shareHeading,printBox,nameLine,add].every(Boolean)) return;

  // Arrange the existing controls; preserve their IDs, listeners, and validation.
  parent.classList.add("simple-parent");
  const magic=make("div","simple-parent-magic");
  magic.setAttribute("aria-hidden","true");
  for(let i=0;i<42;i++){
    const gold=i>=24;
    const particle=make("i",gold?"parent-gold":"parent-snow");
    const j=gold?i-24:i;
    const width=gold?5+j%5:2+j%3;
    const left=gold?(j%3===0?10+(j*19)%80:j%2===0?2+(j*7)%13:85+(j*7)%13):(j*37+7)%100;
    const seconds=gold?10.0+(j%5)*.8:8.0+(j%6)*.65;
    particle.style.cssText="left:"+left+"%;--size:"+width+"px;--fall:"+seconds+"s;--delay:-"+(j*.83)+"s;--drift:"+((j%2?1:-1)*(8+j%5*7))+"px";
    magic.append(particle);
  }
  parent.prepend(magic);
  [heading,textLabel,shareHeading,child].forEach(e=>e.removeAttribute("data-copy"));
  const secondRow=make("div","section-heading simple-second-step");
  const secondBadge=make("span","step-number");secondBadge.textContent="02";secondBadge.setAttribute("aria-hidden","true");
  const second=make("h2");
  secondRow.append(secondBadge,second);templateBox.before(secondRow);
  const previewDetails=disclosure("simple-preview");
  preview.before(previewDetails.details);previewDetails.details.append(preview);
  const advanced=disclosure("simple-settings");
  count.before(advanced.details);advanced.details.append(password,sample);
  create.addEventListener("click",()=>{
    if(note.value.trim() && !add.disabled) add.click();
  },true);
  form.addEventListener("invalid",e=>{
    if(advanced.details.contains(e.target)) advanced.details.open=true;
  },true);

  let lastInserted="", lastChoice="";
  template.addEventListener("change",()=>{
    if(!template.value){lastChoice="";return;}
    if(message.value.trim() && message.value!==lastInserted && !window.confirm(t().replace)){
      template.value=lastChoice;
      insert.disabled=!lastChoice;
      return;
    }
    insert.click();
    lastInserted=message.value;
    lastChoice=template.value;
  });
  // The existing template button remains in the DOM for its event handler.
  // The editable text box is always visible.
  const shareMore=disclosure("simple-share-more");
  const privacy=make("p","simple-privacy"), instructions=make("p","simple-instructions");
  shareGrid.before(privacy);
  shareActions.prepend(nameLine,print,instructions,child,status);
  shareActions.append(shareMore.details);
  shareMore.details.append(printBox,shareButtons,linkLabel,link,qrCard,warning);
  const printTitle=()=>{
    if(print.textContent!==t().print+" ("+size.value.toUpperCase()+")")
      print.textContent=t().print+" ("+size.value.toUpperCase()+")";
  };
  size.addEventListener("change",printTitle);
  new MutationObserver(printTitle).observe(print,{childList:true,characterData:true,subtree:true});

  const translate=()=>{
    const s=t();
    heading.textContent=s.first.replace(/^1\. /,"");second.textContent=s.second.replace(/^2\. /,"");
    textLabel.textContent=s.text;shareHeading.textContent=s.third;
    advanced.summary.textContent=s.options;previewDetails.summary.textContent=s.preview;
    shareMore.summary.textContent=s.more;child.textContent=s.child;
    instructions.textContent=s.instructions;privacy.textContent=s.privacy;
    printTitle();
  };
  // Existing translations also update the template label; apply our shorter label afterward.
  const updateTemplateLabel=()=>{if(templateLabel.textContent!==t().template)templateLabel.textContent=t().template;};
  new MutationObserver(updateTemplateLabel).observe(templateLabel,{childList:true,characterData:true,subtree:true});
  new MutationObserver(()=>{template.value="";lastChoice="";insert.disabled=true;translate();updateTemplateLabel();}).observe(d.documentElement,{attributes:true,attributeFilter:["lang"]});
  new MutationObserver(()=>{if(share.hidden)shareMore.details.open=false;}).observe(share,{attributes:true,attributeFilter:["hidden"]});
  translate();updateTemplateLabel();

  const style=make("style");style.id="simpleParentStyle";
  style.textContent=`
    #parentView.simple-parent {max-width:680px;margin-inline:auto;position:relative}
    body:not(.shared-letter) .site-header .header-note {color:#d3b778;font-size:clamp(8px,2.4vw,11px);white-space:nowrap}
    body:not(.shared-letter) .site-header .status-dot {margin-right:5px}
    .simple-parent .intro,.simple-parent .composer-grid,.simple-parent .share-panel,.simple-parent .bottom-note {position:relative;z-index:1}
    .simple-parent-magic {position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:2}
    .simple-parent-magic i {position:absolute;top:-18px;width:var(--size);height:var(--size);animation:parentMagicFall var(--fall) var(--delay) linear infinite}
    .simple-parent-magic .parent-snow {border-radius:50%;background:#fffaf0;box-shadow:0 0 4px #fff7;opacity:.65}
    .simple-parent-magic .parent-gold {color:#ffd579;filter:drop-shadow(0 0 3px #ffd579);font-style:normal}
    .simple-parent-magic .parent-gold::before {content:"✦";display:block;font:normal var(--size)/1 Georgia,serif;text-shadow:0 0 6px #ffcd7a}
    @keyframes parentMagicFall {0%{transform:translate(0,-12px);opacity:0}10%{opacity:.9}45%{opacity:.45}70%{opacity:.9}100%{transform:translate(var(--drift),105vh);opacity:0}}
    .snowfall {animation-duration:18s;opacity:.24}
    .child-snow .snowflake {animation-duration:calc(var(--fall-duration) * .80)}
    #christmasGoldDust i {animation-duration:calc(var(--duration) * .80);background:#ffd681;box-shadow:0 0 7px 2px #dca549}
    #christmasGoldDust i:nth-child(3n){background:transparent;box-shadow:none}
    #christmasGoldDust i:nth-child(3n)::after{content:"✦";color:#eab64c;font:normal 10px/1 Georgia,serif;text-shadow:0 0 4px #ffe4a0;position:absolute;left:-3px;top:-3px}
    @media(prefers-reduced-motion:reduce){.simple-parent-magic{display:none!important}.snowfall,.child-snow .snowflake,#christmasGoldDust i{animation:none!important}}
    .simple-parent .composer-grid {display:flex;flex-direction:column;gap:12px;margin-top:44px}
    .simple-parent .simple-second-step {margin:25px 0 15px}
    .simple-parent .step-number {flex:0 0 37px}
    .simple-parent .section-heading h2 {min-width:0}
    .simple-parent #letterText {min-height:150px}
    .simple-parent #christmasTemplates {margin:8px 0 13px!important}
    .simple-parent #insertChristmasTemplate {display:none!important}
    .simple-parent #christmasTemplates small {display:none}
    .simple-parent .label-row .optional {display:none}
    .simple-parent #personalChristmasSentence+button {display:none}
    .simple-parent .simple-disclosure {border:1px solid rgba(211,183,120,.27);border-radius:6px;margin:12px 0;padding:11px 13px;background:rgba(255,255,255,.025)}
    .simple-parent .simple-disclosure>summary {cursor:pointer;color:#ecd9ac;font-weight:600;font-size:14px;padding:3px 0;line-height:1.4}
    .simple-parent .simple-disclosure[open]>summary {margin-bottom:12px}
    .simple-parent .simple-preview {margin:0}
    .simple-parent .simple-preview .preview-card {min-height:0;padding:16px}
    .simple-parent .form-bottom {justify-content:flex-end}
    .simple-parent #sampleButton {margin:8px 0}
    .simple-parent .share-panel {margin-top:14px}
    .simple-parent .share-grid {display:block}
    .simple-parent .share-actions {display:flex;flex-direction:column;gap:8px}
    .simple-parent #downloadChristmasPrint {width:100%;min-height:42px;font-size:13px}
    .simple-parent #previewLetterButton {width:100%;min-height:43px;background:rgba(211,183,120,.08);border-color:rgba(211,183,120,.47);font-size:13px;margin:0}
    .simple-parent .simple-privacy,.simple-parent .simple-instructions {line-height:1.5;font-size:12px;color:#e5cf96;margin:10px 0}
    .simple-parent .simple-instructions {margin:0 0 4px;color:#f2e7d0}
    .simple-parent .simple-share-more .qr-card {margin:14px auto;max-width:240px}
    .simple-parent .simple-share-more .share-buttons {display:grid;grid-template-columns:1fr;margin:8px 0}
    .simple-parent .simple-share-more .share-buttons button {width:100%;font-size:12px}
    .simple-parent .simple-share-more .share-link-field {width:100%}
    @media(max-width:480px){.simple-parent .composer-grid{margin-top:30px}}
  `;
  d.head.append(style);
})();
