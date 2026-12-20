/* Weihnachtszauber — predlošci pisama, preostali znakovi i prilagodba okvira. */
(() => {
  "use strict";
  const languages = {
    hr: {
      label: "Odaberi predložak pisma (neobavezno)",
      placeholder: "Odaberi jedan od osam predložaka…",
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

Znam da nije uvijek jednostavno. Ponekad zadaci izgledaju preteški, ponekad se nešto ne dogodi onako kako želiš. Ali uspjeh nije samo dobra ocjena, pobjeda ili nagrada. Pravi uspjeh je kada pokušaš ponovno, vjeruješ u sebe i ne odustaješ.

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

Nadam se da ćeš se ovih blagdana puno smijati i igrati, sanjati i uživati u svim malim čudima. I zapamti, čak i kada se lampice ugase, čarolija može ostati u tvom srcu.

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
      label:"Briefvorlage auswählen (optional)",placeholder:"Eine von acht Vorlagen wählen…",insert:"Vorlage einfügen",
      help:"Die Vorlage ersetzt den bisherigen Text. Danach können Sie persönliche Details ergänzen und alles verändern.",
      remaining:n=>"Noch "+n+" Zeichen verfügbar",
      greet:name=>name?"Hallo "+name+"!":"Hallo, liebes Kind!",
      titles:["Magischer Weihnachtsbrief","Brief über Fleiß und Erfolge","Brief über Liebe und Güte","Fröhliche Post vom Nordpol","Brief für ältere Kinder"],
      letters:[
        `Während wir am Nordpol die zauberhafteste Nacht des Jahres vorbereiten, haben mir die Wichtel erzählt, wie viel Neues du in diesem Jahr entdeckt hast und wie sehr du dich bemühst, auch wenn manches nicht gleich gelingt.

Nicht jeder Tag muss perfekt sein. Manchmal machen wir Fehler, ärgern uns oder brauchen mehrere Anläufe. Wichtig ist, dass wir es weiter versuchen, uns entschuldigen können und aus unseren Erfahrungen lernen.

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
      label:"Choose a letter template (optional)",placeholder:"Choose one of eight templates…",insert:"Insert template",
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
  // Further optional templates, without changing any of the original five.
  const extra = {
    hr: {
      titles: ["Kratko i veselo pismo","Pismo o talentima i snovima","Pismo za godinu punu promjena"],
      letters: [
        `Ho, ho, ho! Šaljem ti veliki pozdrav sa snježnog Sjevernog pola!

Moji su vilenjaci upravo zamotali posljednje darove, a Rudolf nestrpljivo čeka da poletimo. Čak su i zvončići na mojim saonicama spremni za najljepšu noć u godini!

Za tebe sam pripremio malo posebne božićne čarolije. Neka ti ovo jutro bude puno smijeha, zagrljaja, iznenađenja i topline doma.

Imam za tebe i jednu malu božićnu misiju: danas barem jednoj osobi izmami osmijeh. Tako i ti možeš širiti čaroliju, baš poput mojih vilenjaka.

Uživaj u svakom trenutku i ne zaboravi da si predivna i jedinstvena osoba.

Sretan Božić!`,
        `Ove božićne noći, dok zvijezde sjaje iznad mojih saonica, želim ti reći nešto važno.

Svatko od nas u sebi nosi neki poseban dar. Možda ga pronalaziš u sportu, glazbi, crtanju, učenju, stvaranju ili u tome kako svojim osmijehom razveseliš druge. Ponekad nam treba malo vremena da otkrijemo što nas istinski raduje.

Nemoj zaboraviti da svaki trening, svaki pokušaj i svaki mali napredak vrijede. Ne moraš uvijek pobijediti niti sve napraviti savršeno. Najljepše je kada nešto radiš srcem i pritom uživaš.

U godini koja dolazi želim ti hrabrosti za nove izazove, strpljenja kada je teško i puno trenutaka u kojima ćeš s ponosom reći: Uspjelo mi je!

Sanjaj velike snove, vjeruj u sebe i ne zaboravi pronaći vrijeme za odmor, igru i smijeh.

Sa Sjevernog pola šaljem ti veliku dozu božićne čarolije!`,
        `Dok danas iz svoje snježne radionice šaljem božićnu poštu, razmišljam o svim malim i velikim promjenama koje jedna godina može donijeti.

Ponekad je pred nama puno lijepih iznenađenja, a ponekad se moramo priviknuti na nešto novo. Nije uvijek lako pokazati hrabrost i sasvim je u redu ako ti ponekad treba zagrljaj, razgovor ili malo vremena.

Želim da znaš da ne moraš sve učiniti samostalno. Uz tebe su ljudi kojima je stalo do tebe i koji ti mogu pružiti podršku.

Ponos možeš pronaći i u malim stvarima: u pokušaju, u novom prijateljstvu, u lijepoj riječi ili u trenutku kada odlučiš ponovno pokušati.

Neka te Božić podsjeti koliko vrijediš i koliko si voljena osoba. Želim ti novu godinu punu radosti, mirnih trenutaka, novih otkrića i toplih uspomena.

S dalekog Sjevernog pola šaljem ti jedan veliki, čarobni zagrljaj!`
      ]
    },
    de: {
      titles:["Kurzer, fröhlicher Brief","Brief über Talente und Träume","Brief für ein Jahr voller Veränderungen"],
      letters:[
        `Ho, ho, ho! Ganz liebe Grüße vom verschneiten Nordpol!

Meine Wichtel haben gerade die letzten Geschenke eingepackt und Rudolf wartet schon ungeduldig auf den Abflug. Sogar die Glöckchen an meinem Schlitten sind bereit für die schönste Nacht des Jahres!

Für dich habe ich ein wenig besonderen Weihnachtszauber vorbereitet. Ich wünsche dir einen Morgen voller Lachen, Umarmungen, Überraschungen und Wärme.

Ich habe auch eine kleine Weihnachtsmission für dich: Bring heute mindestens einen Menschen zum Lächeln. So kannst auch du ein Stück Weihnachtszauber verbreiten, genau wie meine Wichtel.

Genieße jeden Augenblick und vergiss nicht, dass du wunderbar und einzigartig bist.

Frohe Weihnachten!`,
        `Heute Nacht, während die Sterne über meinem Schlitten leuchten, möchte ich dir etwas Wichtiges sagen.

Jeder Mensch trägt eine besondere Gabe in sich. Vielleicht entdeckst du deine beim Sport, in der Musik, beim Malen, Lernen, Gestalten oder darin, anderen ein Lächeln zu schenken. Manchmal braucht es etwas Zeit, herauszufinden, was uns wirklich Freude macht.

Denk daran, dass jedes Training, jeder Versuch und jeder kleine Fortschritt wertvoll sind. Du musst nicht immer gewinnen oder alles perfekt machen. Am schönsten ist es, wenn du etwas mit Freude und von Herzen tust.

Für das kommende Jahr wünsche ich dir Mut für neue Herausforderungen, Geduld, wenn etwas schwierig ist, und viele Momente, in denen du stolz sagen kannst: Ich habe es geschafft!

Träume groß, glaube an dich und vergiss nicht, dich auszuruhen, zu spielen und zu lachen.

Ich schicke dir eine große Portion Weihnachtszauber vom Nordpol!`,
        `Während ich heute aus meiner verschneiten Werkstatt Weihnachtspost verschicke, denke ich an all die großen und kleinen Veränderungen, die ein Jahr mit sich bringen kann.

Manchmal warten schöne Überraschungen auf uns, manchmal müssen wir uns an etwas Neues gewöhnen. Es ist nicht immer leicht, mutig zu sein, und es ist vollkommen in Ordnung, wenn du manchmal eine Umarmung, ein Gespräch oder etwas Zeit brauchst.

Du musst nicht alles allein schaffen. Es gibt Menschen, denen du wichtig bist und die dich unterstützen können.

Auch kleine Dinge können dich stolz machen: ein Versuch, eine neue Freundschaft, ein freundliches Wort oder der Moment, in dem du beschließt, es noch einmal zu versuchen.

Weihnachten soll dich daran erinnern, wie wertvoll du bist und dass du geliebt wirst. Ich wünsche dir ein neues Jahr voller Freude, ruhiger Momente, neuer Entdeckungen und schöner Erinnerungen.

Eine große, zauberhafte Umarmung vom Nordpol!`
      ]
    },
    en: {
      titles:["Short and cheerful letter","Letter about talents and dreams","Letter for a year of changes"],
      letters:[
        `Ho, ho, ho! Warm greetings from the snowy North Pole!

My elves have just wrapped the last presents, and Rudolph is eagerly waiting for take-off. Even the bells on my sleigh are ready for the most magical night of the year!

I have prepared a little extra Christmas magic just for you. I hope this morning is filled with laughter, hugs, surprises and the warmth of home.

I also have a little Christmas mission for you: make at least one person smile today. That way, you can spread a little magic too, just like my elves.

Enjoy every moment and remember that you are wonderful and unique.

Merry Christmas!`,
        `Tonight, as the stars shine above my sleigh, I want to tell you something important.

Every person has a special gift. Perhaps you discover yours in sport, music, drawing, learning, creating, or making others smile. Sometimes it takes a little time to find what truly brings us joy.

Remember that every practice, every attempt and every small step forward matters. You do not always have to win or do everything perfectly. What matters most is finding something you love and doing it with all your heart.

For the coming year, I wish you courage for new challenges, patience when things are difficult, and many moments when you can proudly say: I did it!

Dream big, believe in yourself, and remember to rest, play and laugh along the way.

I am sending you a big helping of Christmas magic from the North Pole!`,
        `As I send Christmas mail from my snowy workshop today, I am thinking about all the small and big changes a year can bring.

Sometimes beautiful surprises await us, and sometimes we have to get used to something new. Being brave is not always easy, and it is perfectly fine to need a hug, a conversation or a little time.

You do not have to do everything on your own. There are people who care about you and can support you.

You can find something to be proud of in the little things too: trying, making a new friend, saying something kind or deciding to give something another go.

May Christmas remind you how important you are and how much you are loved. I wish you a new year filled with joy, peaceful moments, new discoveries and warm memories.

A big, magical hug from the faraway North Pole!`
      ]
    }
  };
  Object.keys(extra).forEach(lang=>{
    languages[lang].titles.push(...extra[lang].titles);
    languages[lang].letters.push(...extra[lang].letters);
  });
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
  for(let i=0;i<=languages.hr.titles.length;i++){const o=document.createElement("option");o.value=i===0?"":String(i-1);select.appendChild(o);options.push(o);}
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
    body:has(#parentView:not([hidden])) {
      background:radial-gradient(ellipse at 50% 0%,rgba(74,114,83,.38),transparent 47rem),radial-gradient(ellipse at 50% 95%,rgba(105,65,57,.15),transparent 36rem),#1c382c;
    }
    #parentView .form-card {background:rgba(30,57,44,.84);border-color:rgba(211,183,120,.25)}
    #parentView .share-panel {background:linear-gradient(145deg,rgba(42,72,54,.93),rgba(25,49,38,.96))}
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
    /* Modern, luminous reading card; the paper still grows with the letter. */
    #letterOverlay {
      background:radial-gradient(ellipse at 50% 12%,rgba(83,101,64,.55),transparent 62%),rgba(10,25,20,.90);
    }
    #letterOverlay .parchment {
      color:#314039;
      border:1px solid #e8cc94;
      border-radius:22px;
      background:
        radial-gradient(ellipse at 0% 0%,#ffe8c9 0%,transparent 34%),
        radial-gradient(ellipse at 100% 100%,#f8e5e1 0%,transparent 34%),
        linear-gradient(155deg,#fffdfa 0%,#fff9ee 56%,#fffdf7 100%);
      box-shadow:0 20px 70px rgba(0,0,0,.4),0 0 34px rgba(229,190,103,.20);
      padding-block:clamp(34px,6vw,58px) 40px;
    }
    #letterOverlay .parchment::before {
      inset:8px;
      border:1px solid rgba(181,137,67,.40);
      border-radius:16px;
      pointer-events:none;
    }
    #letterOverlay .parchment::after {
      inset:12px;
      border:0;
      border-radius:13px;
      background:
        radial-gradient(circle at 3% 3%,#d1a353 0 1px,transparent 2.5px),
        radial-gradient(circle at 5% 7%,#ead4a6 0 1px,transparent 2px),
        radial-gradient(circle at 96% 4%,#e0b679 0 1px,transparent 2.5px),
        radial-gradient(circle at 4% 96%,#e0b679 0 1px,transparent 2.5px),
        radial-gradient(circle at 95% 96%,#d1a353 0 1px,transparent 2.5px);
      pointer-events:none;
    }
    #letterOverlay .parchment-ornament {
      display:flex;align-items:center;justify-content:center;gap:12px;
      width:100%;height:34px;
      margin:0 auto 12px;font-size:0;
    }
    #letterOverlay .parchment-ornament span {font-size:0;margin:0;}
    #letterOverlay .parchment-ornament::before,
    #letterOverlay .parchment-ornament::after,
    #letterOverlay .parchment-ornament span::before {
      content:"✦";display:block;color:#b48640;
      font:normal 13px/1 Georgia,serif;
      text-shadow:0 0 9px rgba(225,172,78,.65);
      animation:letterTwinkle 3s ease-in-out infinite alternate;
    }
    #letterOverlay .parchment-ornament span::before {
      font-size:29px;color:#c3934e;animation-delay:-1.1s;
    }
    #letterOverlay .parchment-ornament::after {animation-delay:-2.1s}
    @keyframes letterTwinkle {0%{opacity:.52}100%{opacity:1}}
    #letterOverlay .letter-kicker {color:#87632e;letter-spacing:.14em;font-size:10px;line-height:1.55}
    #letterOverlay #letterDialogHeading {
      color:#30483d;
      font-size:clamp(30px,6.6vw,42px);
      letter-spacing:-.02em;
      line-height:1.12;
    }
    #letterOverlay .parchment-rule {color:#b98c45;margin:17px 0 23px}
    #letterOverlay .parchment-rule span {font-size:18px}
    #letterOverlay .parchment-rule::before,
    #letterOverlay .parchment-rule::after {background:linear-gradient(90deg,transparent,#d9bc86)}
    #letterOverlay .parchment-rule::after {transform:scaleX(-1)}
    #letterOverlay .full-letter-greeting,
    #letterOverlay .full-letter-message {
      font-family:"DM Sans","Segoe UI",Arial,sans-serif;
      color:#34443c;
      font-size:clamp(16px,2.7vw,18px);
      line-height:1.82;
      font-weight:400;
    }
    #letterOverlay .full-letter-message {text-wrap:pretty;}
    #letterOverlay .full-letter-signature {color:#74583b;margin-top:30px}
    #letterOverlay .parchment-bottom-mark {
      color:#b48640;font-size:14px;letter-spacing:.34em;margin-top:27px;
      text-shadow:0 0 10px rgba(218,167,73,.38);
    }
    #letterOverlay #christmasMusicToggle {
      border-radius:100px!important;background:#fff9ed!important;
      color:#774235!important;border-color:#debd88!important;
    }
    #letterOverlay .close-letter-button {background:#fffaf1;border-color:#debd88;color:#634d36}
    @media(max-width:380px){
      #letterOverlay .parchment {border-radius:17px;padding-inline:24px}
      #letterOverlay .parchment::before {border-radius:12px}
      #letterOverlay .letter-kicker {font-size:9px}
    }
    @media(prefers-reduced-motion:reduce){
      #letterOverlay .parchment-ornament::before,
      #letterOverlay .parchment-ornament::after,
      #letterOverlay .parchment-ornament span::before {animation:none!important}
    }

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

/* A brief introduction only when opening the parent application, never a shared letter. */
(() => {
  "use strict";
  if(window.location.hash.startsWith("#letter=")) return;
  const d=document,parent=d.querySelector("#parentView"),language=d.querySelector("#language");
  if(!parent||parent.hidden||!language||d.querySelector("#christmasWelcome"))return;
  const messages={
    hr:{
      title:"Malo drugačija božićna čarolija",
      intro:"Naša djeca rastu, tehnologija napreduje, ali čarolija Božića ne mora nestati. Djed Božićnjak pronašao je novi put do dječjih srca!",
      steps:[
        "Odaberi jedno od osam pisama sa Sjevernog pola i uredi ga po svome ili napiši potpuno osobno pismo.",
        "Spremi božićnu karticu kao PDF, ispiši je i na božićno jutro ostavi ispod bora uz darove.",
        "Neka dijete svojim mobitelom skenira QR kod na kartici i otkrije čarobno pismo napisano samo za njega."
      ],
      free:"Besplatno, bez registracije i instalacije.",
      start:"Kreni s izradom pisma",close:"Zatvori dobrodošlicu",lang:"Jezik",help:"Kako radi?"
    },
    de:{
      title:"Ein ganz besonderer Weihnachtszauber",
      intro:"Unsere Kinder wachsen, die Technik entwickelt sich, doch der Weihnachtszauber muss nicht verschwinden. Der Weihnachtsmann hat einen neuen Weg in die Herzen der Kinder gefunden!",
      steps:[
        "Wähle einen von acht Briefen vom Nordpol, passe ihn an oder schreibe deinen eigenen persönlichen Brief.",
        "Speichere die Weihnachtskarte als PDF, drucke sie aus und lege sie am Weihnachtsmorgen zu den Geschenken unter den Baum.",
        "Dein Kind scannt den QR-Code auf der Karte mit seinem Handy und entdeckt einen zauberhaften Brief, der nur für es geschrieben wurde."
      ],
      free:"Kostenlos, ohne Anmeldung und Installation.",
      start:"Weihnachtsbrief gestalten",close:"Willkommen schließen",lang:"Sprache",help:"Wie funktioniert es?"
    },
    en:{
      title:"A little different Christmas magic",
      intro:"Our children grow, technology moves forward, but the magic of Christmas does not have to disappear. Santa has found a new way to reach children's hearts!",
      steps:[
        "Choose one of eight letters from the North Pole, personalise it or write your own special letter.",
        "Save the Christmas card as a PDF, print it, and leave it beside the presents under the tree on Christmas morning.",
        "Let your child scan the QR code on the card with their phone and discover a magical letter written just for them."
      ],
      free:"Free, with no registration or installation.",
      start:"Create a Christmas letter",close:"Close welcome",lang:"Language",help:"How does it work?"
    }
  };
  const make=(tag,cls)=>{const e=d.createElement(tag);if(cls)e.className=cls;return e;};
  const dialog=make("dialog");dialog.id="christmasWelcome";dialog.setAttribute("aria-labelledby","christmasWelcomeHeading");dialog.setAttribute("aria-describedby","christmasWelcomeIntro");dialog.setAttribute("aria-modal","true");
  const content=make("div","welcome-content");
  const star=make("div","welcome-stars");star.textContent="✧  ✦  ✧";star.setAttribute("aria-hidden","true");
  const close=make("button","welcome-close");close.type="button";close.textContent="×";
  const title=make("h2");title.id="christmasWelcomeHeading";
  const intro=make("p","welcome-intro");intro.id="christmasWelcomeIntro";
  const steps=make("ol","welcome-steps"), items=[];
  for(let i=0;i<3;i++){const li=make("li");steps.append(li);items.push(li);}
  const free=make("p","welcome-free"),start=make("button","welcome-start");start.type="button";
  const langs=make("div","welcome-languages");langs.setAttribute("role","group");
  const buttons={};
  ["hr","de","en"].forEach(code=>{
    const button=make("button");button.type="button";button.textContent=code.toUpperCase();
    button.lang=code;button.setAttribute("aria-label",({hr:"Hrvatski",de:"Deutsch",en:"English"})[code]);
    button.addEventListener("click",()=>{
      language.value=code;language.dispatchEvent(new Event("change",{bubbles:true}));update();
    });
    buttons[code]=button;langs.append(button);
  });
  content.append(close,star,title,intro,steps,free,start,langs);dialog.append(content);d.body.append(dialog);
  const help=make("button","christmas-welcome-help");
  help.type="button";help.setAttribute("aria-haspopup","dialog");help.setAttribute("aria-controls",dialog.id);
  const parentIntro=parent.querySelector(".intro");
  if(parentIntro)parentIntro.append(help);
  let reopened=false;
  function showWelcome(){
    if(parent.hidden||window.location.hash.startsWith("#letter="))return;
    dialog.hidden=false;
    d.body.classList.add("christmas-welcome-open");
    if(typeof dialog.showModal==="function"){if(!dialog.open)dialog.showModal();}
    else dialog.setAttribute("open","");
  }
  help.addEventListener("click",()=>{reopened=true;update();showWelcome();});
  const update=()=>{
    const code=d.documentElement.lang;
    const s=messages[code]||messages.hr;
    dialog.lang=messages[code]?code:"hr";
    title.textContent=s.title;intro.textContent=s.intro;
    items.forEach((item,i)=>item.textContent=s.steps[i]);
    free.textContent=s.free;start.textContent=s.start;help.textContent=s.help;close.setAttribute("aria-label",s.close);langs.setAttribute("aria-label",s.lang);
    Object.keys(buttons).forEach(key=>buttons[key].setAttribute("aria-pressed",String(key===dialog.lang)));
  };
  const finish=(event)=>{
    if(dialog.open&&typeof dialog.close==="function")dialog.close();
    else dialog.removeAttribute("open");
    dialog.hidden=true;d.body.classList.remove("christmas-welcome-open");
    if(!parent.hidden&&!window.location.hash.startsWith("#letter=")){
      if(reopened)help.focus({preventScroll:true});
      else if(event?.currentTarget===start) d.querySelector("#childName")?.focus({preventScroll:true});
      else {const h=parent.querySelector(".intro h1");if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}
    }
  };
  close.addEventListener("click",finish);start.addEventListener("click",finish);
  dialog.addEventListener("cancel",e=>{e.preventDefault();finish();});
  dialog.addEventListener("keydown",e=>{
    if(e.key==="Escape"){e.preventDefault();finish();}
  });
  window.addEventListener("hashchange",()=>{if(window.location.hash.startsWith("#letter=")&&!dialog.hidden)finish();});
  new MutationObserver(update).observe(d.documentElement,{attributes:true,attributeFilter:["lang"]});
  update();
  const style=make("style");
  style.textContent=`
    #christmasWelcome {position:fixed;inset:0;margin:auto;width:min(460px,calc(100% - 28px));max-width:100%;max-height:calc(100vh - 28px);max-height:calc(100dvh - 28px);border:1px solid #dcbf84;border-radius:20px;padding:0;overflow:auto;background:linear-gradient(145deg,#fffdfa,#fff4e4);color:#30463b;box-shadow:0 20px 70px #0008;z-index:100}
    #christmasWelcome::backdrop {background:rgba(7,22,17,.76);backdrop-filter:blur(4px)}
    #christmasWelcome .welcome-content {position:relative;padding:24px 24px 20px}
    #christmasWelcome .welcome-close {position:absolute;right:11px;top:11px;width:34px;height:34px;border-radius:50%;border:1px solid #d7bc91;background:#fff9ed;color:#6b5639;font-size:23px;line-height:1;cursor:pointer}
    #christmasWelcome .welcome-stars {color:#b88a41;letter-spacing:.28em;text-align:center;font-size:22px;text-shadow:0 0 8px #f1d398}
    #christmasWelcome h2 {font-family:"Playfair Display",Georgia,serif;text-align:center;font-size:clamp(25px,6vw,32px);line-height:1.15;font-weight:500;letter-spacing:-.02em;color:#30463b;margin:10px 0 12px}
    #christmasWelcome .welcome-intro {font-size:14px;line-height:1.6;text-align:center;margin:0 0 17px;color:#516258}
    #christmasWelcome .welcome-steps {margin:0;padding:0;list-style:none;counter-reset:welcome-step;display:grid;gap:12px}
    #christmasWelcome .welcome-steps li {counter-increment:welcome-step;position:relative;min-height:27px;padding-left:34px;font-size:13px;line-height:1.5;color:#354b40}
    #christmasWelcome .welcome-steps li::before {content:counter(welcome-step);position:absolute;left:0;top:1px;width:24px;height:24px;display:grid;place-items:center;border:1px solid #d5b883;border-radius:50%;color:#855e28;background:#fffaf0;font:normal 13px/1 Georgia,serif}
    #christmasWelcome .welcome-free {font-size:11px;color:#796b4e;text-align:center;margin:17px 0 9px}
    #christmasWelcome .welcome-start {width:100%;min-height:45px;padding:9px 13px;border-radius:7px;border:1px solid #8c4a4b;background:linear-gradient(110deg,#8a3944,#70343e);color:#fff8e9;font-size:14px;font-weight:600;cursor:pointer}
    #christmasWelcome .welcome-languages {display:flex;justify-content:center;gap:8px;margin-top:12px}
    #christmasWelcome .welcome-languages button {background:transparent;color:#6b644f;border:1px solid #dec99e;border-radius:5px;font-size:11px;padding:6px 10px;cursor:pointer}
    #christmasWelcome .welcome-languages button[aria-pressed="true"] {background:#ecd6ab;color:#31463b;font-weight:700}
    #parentView .christmas-welcome-help {display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid rgba(211,183,120,.5);border-radius:100px;padding:8px 14px;margin:12px auto 0;background:rgba(211,183,120,.08);color:#ecd7a5;font-size:12px;font-weight:600;cursor:pointer}
    #parentView .christmas-welcome-help::before {content:"?";display:grid;place-items:center;width:16px;height:16px;border:1px solid currentColor;border-radius:50%;font-size:11px}
    #parentView .christmas-welcome-help:hover {background:rgba(211,183,120,.18)}
    body.christmas-welcome-open {overflow:hidden}
    @media(max-width:360px){#christmasWelcome .welcome-content{padding:21px 17px 17px}#christmasWelcome h2{font-size:24px}}
  `;
  d.head.append(style);
  showWelcome();
})();

