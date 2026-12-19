/* Weihnachtszauber — predlošci pisama, preostali znakovi i prilagodba okvira. */
(() => {
  "use strict";
  const languages = {
    hr: {
      label: "Odaberi predložak pisma (neobavezno)",
      placeholder: "Odaberi jedan od pet predložaka…",
      insert: "Umetni predložak",
      help: "Predložak zamjenjuje postojeću poruku. Nakon umetanja slobodno promijenite tekst i dodajte osobne detalje.",
      remaining: n => "Preostalo: " + n + " znakova",
      greet: name => name ? "Pozdrav, " + name + "!" : "Drago dijete!",
      titles: ["Čarobno božićno pismo","Pismo o trudu i uspjesima","Pismo o ljubavi i dobroti","Veselo pismo sa Sjevernog pola","Pismo za stariju djecu"],
      letters: [
        `Dok se na Sjevernom polu pripremamo za najčarobniju noć u godini, moji su mi vilenjaci donijeli posebno lijepu vijest. Ispričali su mi koliko toga sada znaš, koliko novih stvari otkrivaš i koliko se trudiš, čak i onda kada ti nije lako.

Znam da nije svaki dan savršen. Ponekad pogriješimo, naljutimo se ili nam nešto ne uspije iz prvog pokušaja. Ali najvažnije je da ne odustajemo, da znamo reći oprosti i da iz svojih pogrešaka učimo.

Zapamti da najljepši darovi nisu uvijek zamotani u ukrasni papir. Ponekad su to zagrljaj, lijepa riječ ili vrijeme provedeno s osobama koje voliš. Upravo takvi trenuci donose najveću čaroliju u naše domove.

Želim ti da i sljedeće godine vjeruješ u sebe, hrabro slijediš svoje snove i nikada ne zaboraviš koliko si posebna osoba. Sačuvaj radost, znatiželju i čaroliju u srcu.

A sada uživaj u božićnom jutru, darovima i toplini svojega doma. Moji sobovi i ja šaljemo ti veliki zagrljaj sa snježnog Sjevernog pola!

Sretan Božić!`,
        `Ove godine želim ti reći nešto važno: svaki tvoj trud ima vrijednost. U školi, na treningu, kod kuće ili kada učiš nešto novo, svaki mali korak vodi te prema nečemu velikom.

Znam da nije uvijek jednostavno. Ponekad zadaci izgledaju preteško, ponekad se nešto ne dogodi onako kako želiš. Ali uspjeh nije samo dobra ocjena, pobjeda ili nagrada. Pravi uspjeh je kada pokušaš ponovno, vjeruješ u sebe i ne odustaješ.

Sjeti se i svih malih stvari koje činiš za druge: kada nekome pomogneš, podijeliš nešto svoje ili prijatelju pokloniš osmijeh. Upravo takve stvari svijet čine ljepšim.

U sljedećoj godini želim ti mnogo novih otkrića, veselih trenutaka i hrabrosti da ostvaruješ svoje snove. Ne zaboravi pronaći vrijeme i za igru, odmor i obitelj.

Na Sjevernom polu svi ti šaljemo tople pozdrave. Neka ti Božić bude ispunjen radošću i ljubavlju!`,
        `Dok večeras u mojoj radionici sjaje tisuće lampica, mislim na sve male i velike trenutke koji Božić čine posebnim.

Najljepši dar koji možemo pokloniti drugima nije uvijek onaj koji se nalazi ispod bora. To je dobrota koju nosimo u srcu, lijepa riječ kada je nekome potrebna, zagrljaj, pomoć i vrijeme provedeno zajedno.

Želim da znaš da ljubav ne moraš zaslužiti savršenstvom. Vrijediš baš zato što si ti, sa svim svojim snovima, osjećajima, pitanjima i malim nestašlucima.

Kad god ti je teško, sjeti se da se možeš obratiti ljudima koji te vole. Kada osjećaš radost, podijeli je s drugima. I kada netko pogriješi, pokušaj imati razumijevanja, baš kao što želiš da ga drugi imaju za tebe.

Ovaj Božić neka ti donese puno nježnosti, smijeha, lijepih uspomena i toplih zagrljaja. Ponesi malo te čarolije sa sobom u svaki novi dan.

Od srca ti želim najljepši Božić!`,
        `Ho, ho, ho! Pozdrav sa snježnog Sjevernog pola, gdje se upravo događa prava božićna užurbanost!

Vilenjaci su posljednje darove stavili u vreće, sobovi vježbaju polijetanje, a saonice su već okićene zlatnim zvončićima. Rudolfov crveni nos svijetli toliko jako da će nam sigurno osvijetliti put i kroz najgušće oblake.

Dok smo pripremali ovogodišnje putovanje, odlučio sam ti poslati malo posebne božićne čarolije. Nije ona samo u darovima! Prava čarolija skriva se u veselom smijehu, mirisu kolačića, toplim čarapama i trenucima kada se cijela obitelj okupi oko bora.

Nadam se da ćeš ove blagdane puno smijati, igrati se, sanjati i uživati u svim malim čudima. I zapamti, čak i kada se lampice ugase, čarolija može ostati u tvom srcu.

A sada moram požuriti. Čujem zvončiće, sobovi su već nestrpljivi, a čeka nas još mnogo dječjih osmijeha!

Sretan Božić i veliki pozdrav od svih nas!`,
        `Svake godine Božić donosi nešto novo. Kako odrastaš, mijenjaju se tvoje želje, snovi i način na koji gledaš svijet. Možda se i božićna čarolija s vremenom čini drugačijom, ali to ne znači da je nestala.

Čarolija je u malim stvarima: u nekome tko te razumije, u obitelji koja je uz tebe, u smijehu s prijateljima i u osjećaju ponosa kada uspiješ učiniti nešto što ti se prije činilo nemogućim.

Pred tobom su novi izazovi, odluke i prilike. Želim ti da vjeruješ sebi, da se ne uspoređuješ previše s drugima i da uvijek pronađeš hrabrosti biti ono što jesi. Ne moraš imati sve odgovore i u redu je ponekad tražiti pomoć.

Neka te dobrota prati kamo god kreneš. Čuvaj ljude koje voliš, uživaj u trenucima koji te čine sretnom osobom i nikada se nemoj bojati sanjati velike snove.

Želim ti Božić pun mira, topline i osjećaja da si voljena osoba. Neka sljedeća godina donese mnogo razloga za osmijeh. Sretan Božić!`
      ]
    },
    de: {
      label:"Briefvorlage auswählen (optional)",placeholder:"Eine von fünf Vorlagen wählen…",insert:"Vorlage einfügen",
      help:"Die Vorlage ersetzt den bisherigen Text. Danach können Sie persönliche Details ergänzen und alles verändern.",
      remaining:n=>"Noch "+n+" Zeichen verfügbar",
      greet:name=>name?"Hallo "+name+"!":"Hallo, liebes Kind!",
      titles:["Magischer Weihnachtsbrief","Brief über Fleiß und Erfolge","Brief über Liebe und Güte","Fröhliche Post vom Nordpol","Brief für ältere Kinder"],
      letters:[
        `Während wir am Nordpol die zauberhafteste Nacht des Jahres vorbereiten, haben mir die Wichtel erzählt, wie viel Neues du in diesem Jahr entdeckt hast und wie sehr du dich bemühst, auch wenn manches nicht gleich gelingt.

Nicht jeder Tag muss perfekt sein. Manchmal machen wir Fehler, ärgern uns oder brauchen mehrere Anläufe. Wichtig ist, dass wir weiter versuchen, uns entschuldigen können und aus unseren Erfahrungen lernen.

Die schönsten Geschenke sind nicht immer in buntes Papier eingewickelt. Manchmal sind es eine Umarmung, ein freundliches Wort oder Zeit mit Menschen, die wir lieben. Solche Augenblicke bringen den größten Weihnachtszauber in unser Zuhause.

Ich wünsche dir, dass du auch im nächsten Jahr an dich glaubst, mutig deinen Träumen folgst und niemals vergisst, wie besonders du bist.

Genieße den Weihnachtsmorgen, deine Geschenke und die Wärme deines Zuhauses. Meine Rentiere und ich schicken dir eine große Umarmung vom verschneiten Nordpol. Frohe Weihnachten!`,
        `Heute möchte ich dir etwas Wichtiges sagen: Jede deiner Anstrengungen zählt. Ob beim Lernen, beim Sport, zu Hause oder wenn du etwas Neues ausprobierst, jeder kleine Schritt macht einen Unterschied.

Nicht immer läuft alles so, wie wir es uns wünschen. Doch Erfolg bedeutet nicht nur eine gute Note, einen Sieg oder einen Preis. Es bedeutet auch, wieder aufzustehen, an sich zu glauben und weiterzumachen.

Vergiss auch die kleinen Dinge nicht: wenn du jemandem hilfst, etwas teilst oder mit deinem Lächeln einen anderen Menschen aufmunterst. Damit machst du die Welt ein bisschen schöner.

Für das nächste Jahr wünsche ich dir viele schöne Entdeckungen, fröhliche Erlebnisse und Mut, deine Träume zu verfolgen. Nimm dir dabei auch Zeit zum Spielen, Ausruhen und für deine Familie.

Alle am Nordpol schicken dir herzliche Grüße. Ich wünsche dir ein wunderschönes Weihnachtsfest voller Freude und Liebe!`,
        `In meiner Werkstatt leuchten Tausende Weihnachtslichter. Sie erinnern mich an die kleinen und großen Augenblicke, die Weihnachten so besonders machen.

Das schönste Geschenk liegt nicht immer unter dem Weihnachtsbaum. Es kann ein freundliches Wort sein, eine Umarmung, Hilfe für jemanden, der sie braucht, oder Zeit, die wir gemeinsam verbringen.

Du musst nicht perfekt sein, um geliebt zu werden. Du bist wertvoll, genauso wie du bist, mit all deinen Träumen, Fragen, Gefühlen und kleinen Fehlern.

Wenn du traurig bist oder etwas nicht gelingt, kannst du dich an Menschen wenden, denen du vertraust. Teile deine Freude mit anderen und habe Verständnis, wenn jemand einen Fehler macht.

Ich wünsche dir von Herzen ein Weihnachtsfest voller Wärme, Lachen und schöner Erinnerungen. Nimm ein wenig von diesem besonderen Zauber mit in jeden neuen Tag. Frohe Weihnachten!`,
        `Ho, ho, ho! Viele Grüße vom verschneiten Nordpol! Hier herrscht gerade ein fröhliches Weihnachtschaos.

Die Wichtel packen die letzten Geschenke ein, die Rentiere üben das Abheben und mein Schlitten ist schon mit goldenen Glöckchen geschmückt. Rudolfs rote Nase leuchtet so hell, dass wir sicher durch die Wolken finden.

Für dich habe ich dieses Jahr eine kleine Portion Weihnachtszauber vorbereitet. Sie steckt nicht nur in Geschenken, sondern auch im fröhlichen Lachen, im Duft frisch gebackener Plätzchen und in den gemütlichen Stunden mit der Familie.

Ich hoffe, du wirst in diesen Ferien lachen, spielen, träumen und viele kleine Wunder erleben. Auch wenn die Weihnachtslichter irgendwann ausgehen, kann der Zauber in deinem Herzen bleiben.

Jetzt muss ich los, denn die Rentiere werden ungeduldig und viele Kinder warten schon. Frohe Weihnachten und liebe Grüße von uns allen!`,
        `Jedes Jahr bringt etwas Neues. Wenn du älter wirst, verändern sich deine Wünsche, Träume und die Art, wie du die Welt siehst. Vielleicht fühlt sich Weihnachtszauber irgendwann anders an, aber verschwunden ist er nicht.

Er steckt in kleinen Dingen: einem Menschen, der dich versteht, einer Familie, die für dich da ist, dem Lachen mit Freunden und dem Stolz, etwas geschafft zu haben, das du vorher für unmöglich gehalten hast.

Vor dir liegen neue Herausforderungen, Entscheidungen und Chancen. Vertraue dir, vergleiche dich nicht ständig mit anderen und finde den Mut, du selbst zu sein. Du musst nicht alle Antworten kennen, und es ist völlig in Ordnung, Hilfe zu suchen.

Bleib freundlich, schätze die Menschen, die du liebst, und bewahre dir die Freude an den schönen Dingen des Lebens. Hab keine Angst vor großen Träumen.

Ich wünsche dir ein ruhiges, warmes Weihnachtsfest und ein neues Jahr mit vielen Gründen zum Lächeln. Frohe Weihnachten!`
      ]
    },
    en: {
      label:"Choose a letter template (optional)",placeholder:"Choose one of five templates…",insert:"Insert template",
      help:"The template replaces the current message. You can edit it afterwards and add your own personal details.",
      remaining:n=>n+" characters remaining",
      greet:name=>name?"Hello, "+name+"!":"Hello, my dear friend!",
      titles:["Magical Christmas letter","Letter about effort and achievements","Letter about love and kindness","Cheerful mail from the North Pole","Letter for older children"],
      letters:[
        `As we prepare for the most magical night of the year here at the North Pole, my elves have been telling me about all the wonderful new things you have discovered and the effort you make, even when something is difficult.

I know that not every day is perfect. Sometimes we make mistakes, feel upset or need to try again. What matters is that we keep going, say sorry when we need to and learn from our experiences.

The most beautiful gifts are not always wrapped in colourful paper. Sometimes they are a warm hug, a kind word, or time spent with the people we love. Those little moments bring the greatest magic into our homes.

I hope that next year you will keep believing in yourself, bravely follow your dreams and never forget how special you are.

Now enjoy Christmas morning, your gifts and the warmth of your home. My reindeer and I are sending you a big hug from the snowy North Pole. Merry Christmas!`,
        `Today I want to tell you something important: every bit of effort you make matters. Whether you are learning, playing sports, helping at home or trying something new, each little step makes a difference.

Things do not always go the way we hope. But success is not only a good grade, a victory or a prize. It is also getting back up, believing in yourself and trying again.

Remember the little things you do for others too: helping someone, sharing what you have or making a friend smile. These are the things that make our world a brighter place.

Next year, I wish you many wonderful discoveries, happy experiences and the courage to follow your dreams. Make sure to leave time for playing, resting and being with your family.

Everyone at the North Pole sends you warm wishes. May your Christmas be filled with love and joy!`,
        `Tonight, thousands of little Christmas lights are shining in my workshop. They remind me of all the small and big moments that make Christmas so special.

The best gift is not always something under the Christmas tree. It can be a kind word, a hug, helping someone who needs it, or spending time together.

You do not need to be perfect to be loved. You are important just as you are, with all your dreams, feelings, questions and little mistakes.

When life feels difficult, remember that you can turn to the people who care about you. When you are happy, share that joy with others, and try to understand when someone makes a mistake.

I hope this Christmas brings you warmth, laughter, beautiful memories and plenty of hugs. Carry a little bit of that magic with you into every new day.

Wishing you a truly wonderful Christmas!`,
        `Ho, ho, ho! Greetings from the snowy North Pole, where everyone is very busy getting ready for Christmas!

The elves are packing the last presents, the reindeer are practising their take-offs, and my sleigh is decorated with golden bells. Rudolph's red nose is shining so brightly that we will find our way through even the thickest clouds.

This year, I wanted to send you a little extra Christmas magic. It is not only hidden in presents! It is also in happy laughter, the smell of freshly baked cookies and the cosy moments when the whole family gathers around the Christmas tree.

I hope you will laugh, play, dream and enjoy the little wonders of the holidays. Even when the Christmas lights go out, their magic can stay in your heart.

Now I must hurry. The reindeer are getting impatient, and there are so many children's smiles waiting for us!

Merry Christmas from all of us at the North Pole!`,
        `Every year brings something new. As you grow older, your wishes, dreams and the way you see the world change. Perhaps Christmas magic feels a little different now, but that does not mean it has disappeared.

Magic is in the little things: someone who understands you, a family that is there for you, laughter with friends and the pride of accomplishing something you once thought was impossible.

New challenges, choices and opportunities are waiting for you. Trust yourself, try not to compare yourself too much with others, and be brave enough to be who you are. You do not need to have all the answers, and it is always okay to ask for help.

Keep kindness close to your heart. Treasure the people you love and the moments that make you happy, and never be afraid to dream big.

I wish you a peaceful, warm Christmas and a new year filled with reasons to smile. Merry Christmas!`
      ]
    }
  };
  const current = () => languages[document.documentElement.lang] || languages.hr;
  const nameInput = document.querySelector("#childName");
  const message = document.querySelector("#letterText");
  const counter = document.querySelector("#charCount");
  const wrapper = document.createElement("section");
  wrapper.id="christmasTemplates";
  wrapper.style.cssText="display:flex;flex-direction:column;gap:7px;margin:12px 0 16px;";
  const label = document.createElement("label");
  const select = document.createElement("select");
  select.id="christmasTemplateChoice"; label.htmlFor=select.id;
  const options=[];
  for(let i=0;i<6;i++){const o=document.createElement("option");o.value=i===0?"":String(i-1);select.appendChild(o);options.push(o);}
  const button = document.createElement("button");
  button.type="button";button.id="insertChristmasTemplate";button.className="secondary-button";
  const help = document.createElement("small");
  help.style.cssText="opacity:.87;line-height:1.55;font-size:12px;";
  wrapper.appendChild(label);wrapper.appendChild(select);wrapper.appendChild(button);wrapper.appendChild(help);
  const labelRow=message.previousElementSibling;
  labelRow.insertAdjacentElement("beforebegin",wrapper);
  const remainder=document.createElement("small");
  remainder.id="remainingChristmasChars";
  remainder.style.cssText="display:block;text-align:right;font-size:11px;color:#e5cf96;margin-top:3px;";
  const countBox=document.createElement("span");
  counter.parentElement.insertBefore(countBox,counter);
  countBox.appendChild(counter);countBox.appendChild(remainder);
  function refreshRemaining(){const max=message.maxLength>0?message.maxLength:1400;remainder.textContent=current().remaining(Math.max(0,max-message.value.length));}
  function refreshTemplates(){
    const strings=current();
    label.textContent=strings.label;options[0].textContent=strings.placeholder;
    strings.titles.forEach((v,i)=>options[i+1].textContent=v);
    button.textContent=strings.insert;help.textContent=strings.help;
    button.disabled=select.value==="";
    refreshRemaining();
  }
  select.addEventListener("change",()=>{button.disabled=select.value==="";});
  button.addEventListener("click",()=>{
    if(select.value==="")return;
    const strings=current();
    const title=strings.greet(nameInput.value.trim());
    const body=strings.letters[Number(select.value)];
    const combined=title+"\n\n"+body;
    const max=message.maxLength>0?message.maxLength:1400;
    if(combined.length>max){message.value=combined.slice(0,max).replace(/\s+\S*$/,"").trimEnd()+"…";message.value=message.value.slice(0,max);}
    else message.value=combined;
    message.dispatchEvent(new Event("input",{bubbles:true}));
    message.focus();
    refreshRemaining();
  });
  message.addEventListener("input",refreshRemaining);
  new MutationObserver(refreshRemaining).observe(counter,{childList:true,subtree:true,characterData:true});
  new MutationObserver(refreshTemplates).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  refreshTemplates();
  // The letter scrolls as a whole; the double border stays around the whole parchment.
  const style=document.createElement("style");
  style.textContent=`
    .letter-overlay { align-items:start; }
    .letter-overlay .parchment { max-height:none; overflow:visible; margin-block:auto; box-sizing:border-box; }
    html[lang="hr"] #fullLetterSignature {
      height:auto !important; width:100%; max-width:100%;
      background-image:none !important; transform:none; margin-right:0;
      display:flex; justify-content:flex-end;
    }
    #hrSignature { width:min(240px,100%); max-width:100%; height:auto; }
    #hrSignature[hidden], #fullLetterSignatureText[hidden] { display:none !important; }
    .parchment .handwritten-signature { max-width:100%; overflow-wrap:anywhere; }
  `;
  document.head.appendChild(style);
})();
(() => {
  const d = document;
  const texts = {
    hr: ["Po potrebi ispravite ime na kartici (npr. Za Lanu, Za Lukasa, Za Marka).","Osobna rečenica za dijete (neobavezno)","Npr. Znam da si ove sezone zabio 10 golova. Nastavi tako!","Dodaj u pismo","Rečenica će biti dodana prije Djedova potpisa.","Nema dovoljno mjesta. Skratite rečenicu ili tekst pisma.","Prije izrade pisma kliknite Dodaj u pismo."],
    de: ["Bei Bedarf den Namen auf der Karte anpassen (z. B. Für Lukas).","Persönlicher Satz für das Kind (optional)","Z. B. Ich weiß, dass du diese Saison 10 Tore geschossen hast. Weiter so!","Zum Brief hinzufügen","Der Satz wird vor der Unterschrift eingefügt.","Nicht genug Platz. Bitte den Satz oder Brief kürzen.","Bitte zuerst den Satz zum Brief hinzufügen."],
    en: ["Edit the name on the card if needed (e.g. For Lukas).","Personal sentence for the child (optional)","E.g. I know you scored 10 goals this season. Keep it up!","Add to letter","The sentence will appear before Santa’s signature.","Not enough space. Shorten the sentence or the letter.","Please add the sentence to the letter first."]
  };
  const t = () => texts[d.documentElement.lang] || texts.hr;
  const message = d.querySelector("#letterText");
  const field = d.querySelector("#christmasCardName");
  let hint;
  if (field) {
    hint = d.createElement("small");
    hint.style.cssText = "font-size:12px;line-height:1.5;color:#e5cf96";
    hint.id = "cardNameHint";
    field.insertAdjacentElement("afterend", hint);
    field.setAttribute("aria-describedby", hint.id);
    const qr = d.querySelector("#downloadQrButton");
    if (qr) new MutationObserver(() => {
      if (!qr.disabled && d.documentElement.lang === "hr" && field.value === "Za Lukas") field.value = "Za Lukasa";
    }).observe(qr, {attributes:true,attributeFilter:["disabled"]});
  }
  let refresh = () => {};
  if (message) {
    const box = d.createElement("div");
    box.style.cssText = "display:flex;flex-direction:column;gap:6px;margin:12px 0";
    const label = d.createElement("label");
    const note = d.createElement("textarea");
    note.id = "personalChristmasSentence";
    note.rows = 2;
    note.maxLength = 400;
    note.style.minHeight = "64px";
    label.htmlFor = note.id;
    const add = d.createElement("button");
    add.type = "button";
    add.className = "secondary-button";
    const help = d.createElement("small");
    help.style.cssText = "font-size:12px;line-height:1.5";
    help.setAttribute("aria-live","polite");
    box.append(label,note,add,help);
    message.insertAdjacentElement("afterend",box);
    const combined = () => [message.value.trimEnd(),note.value.trim()].filter(Boolean).join("\n\n");
    refresh = () => {
      const s = t();
      label.textContent = s[1];
      note.placeholder = s[2];
      add.textContent = s[3];
      const hasNote = !!note.value.trim();
      const tooLong = hasNote && combined().length > message.maxLength;
      add.disabled = !hasNote || tooLong;
      help.textContent = tooLong ? s[5] : s[4];
      note.setCustomValidity(!hasNote ? "" : tooLong ? s[5] : s[6]);
    };
    note.addEventListener("input",refresh);
    message.addEventListener("input",refresh);
    add.addEventListener("click",() => {
      if (add.disabled) return;
      message.value = combined();
      note.value = "";
      message.dispatchEvent(new Event("input",{bubbles:true}));
      refresh();
    });
    d.querySelector("#sampleButton")?.addEventListener("click",refresh);
  }
  const translate = () => {if(hint) hint.textContent=t()[0];refresh();};
  translate();
  new MutationObserver(translate).observe(d.documentElement,{attributes:true,attributeFilter:["lang"]});
  const overlay = d.querySelector("#letterOverlay");
  if (overlay) {
    const style = d.createElement("style");
    style.textContent = `
      #christmasGoldDust {position:fixed;inset:0;z-index:40;pointer-events:none;overflow:hidden}
      #christmasGoldDust[hidden] {display:none!important}
      #christmasGoldDust i {position:absolute;top:-14px;background:#ffe4a0;border-radius:50%;box-shadow:0 0 5px 1px #e6b64e;animation:goldDustFall var(--duration) linear infinite;animation-delay:var(--delay)}
      @keyframes goldDustFall {0%{transform:translate(0,-12px);opacity:0}12%{opacity:.75}80%{opacity:.55}100%{transform:translate(20px,105vh);opacity:0}}
      @media(prefers-reduced-motion:reduce){#christmasGoldDust{display:none!important}}
    `;
    d.head.appendChild(style);
    const dust = d.createElement("div");
    dust.id = "christmasGoldDust";
    dust.setAttribute("aria-hidden","true");
    dust.hidden = true;
    for(let i=0;i<24;i++){
      const dot=d.createElement("i");
      const size=2+(i%3);
      dot.style.cssText = "left:"+(i%2 ? 87+(i*7%12) : 1+(i*7%12))+"%;width:"+size+"px;height:"+size+"px;--duration:"+(8+i%6)+"s;--delay:-"+(i*.67)+"s";
      dust.appendChild(dot);
    }
    d.body.appendChild(dust);
    const sync = () => {dust.hidden=overlay.hidden || !overlay.classList.contains("is-visible");};
    new MutationObserver(sync).observe(overlay,{attributes:true,attributeFilter:["hidden","class"]});
    sync();
  }
})();
