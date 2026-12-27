const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const categories=[['Badezimmer','Modernisieren · Sanieren · Neu planen'],['Küche','Wasser · Anschlüsse · Modernisierung'],['Heizung','Modernisieren · Ersetzen · Warten'],['Wärmepumpe','Planung · Austausch · Installation'],['Photovoltaik','Eigene Energie erzeugen'],['Solar','Solare Energielösungen'],['Sanitär','Installationen · Modernisierung'],['Reparatur / Service','Aktuelles Problem beheben'],['Sonstiges','Noch nicht genauer festgelegt']];
const options={Badezimmer:['Komplettsanierung','Teilmodernisierung','Dusche','Badewanne','Waschtisch','Barrierefreies Bad','Sonstiges','Ich bin mir noch nicht sicher'],Heizung:['Neue Heizung','Heizung modernisieren','Wärmepumpe','Heizungswartung','Reparatur','Beratung','Noch unentschlossen'],Photovoltaik:['Neue PV-Anlage','PV erweitern','Batteriespeicher','Beratung','Kombination mit anderer Lösung','Noch unentschlossen'],Wärmepumpe:['Neubau','Austausch bestehender Heizung','Planung','Beratung','Noch unentschlossen'],Solar:['Solarthermie','Warmwasser','Kombination mit Heizung','Beratung','Noch unentschlossen'],Küche:['Neue Anschlüsse','Modernisierung','Wasserinstallation','Beratung','Noch unentschlossen'],Sanitär:['Installation','Modernisierung','Reparatur','Beratung','Noch unentschlossen'],'Reparatur / Service':['Sanitär','Heizung','Solar / PV','Sonstiges'],'Sonstiges':['Ich weiß schon genau, was ich brauche','Ich möchte beraten werden']};
const newState=(pref='')=>({step:0,category:pref,subcategories:[],projectStatus:'',description:'',images:[],street:'',zip:'',city:'',firstName:'',lastName:'',email:'',phone:'',preferredContact:'Egal',preferredTime:'Egal'});let state=newState();
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function openWizard(pref){state=newState(pref);renderWizard();$('#wizard').classList.remove('hidden');document.body.style.overflow='hidden'}function closeWizard(){$('#wizard').classList.add('hidden');document.body.style.overflow='';state=newState();$('#wizard').innerHTML=''}
$$('[data-start]').forEach(b=>b.addEventListener('click',()=>openWizard(b.dataset.category||'')));
function progress(){return `<div class="progress">${['Projekt','Details','Beschreibung','Bilder','Kontakt','Übersicht'].map((x,i)=>`<i class="${i<=state.step?'active':''}" title="${x}"></i>`).join('')}</div>`}
function shell(content){return `<div class="wizard"><div class="wizard-top"><div class="brand"><span>SHK KONZEPT</span><small>PROJEKTANFRAGE</small></div><button class="close" aria-label="Schließen" onclick="closeWizard()">×</button></div>${progress()}${content}</div>`}
function choices(arr,group){
  const multi=group==='subcategories';
  return '<div class="choice-grid">'+arr.map(x=>{
    const active=multi?state.subcategories.includes(x):state[group]===x;
    return '<button class="choice '+(active?'selected':'')+'" data-choice="'+encodeURIComponent(x)+'" data-group="'+group+'" aria-pressed="'+active+'"><strong>'+esc(x)+'</strong><span>'+(multi?'Mehrfachauswahl möglich':'Eine Option wählen')+'</span></button>';
  }).join('')+'</div>';
}
function renderWizard(){let c='';if(state.step===0)c=`<div class="eyebrow">Schritt 01 / Projekt</div><h2>Erzählen Sie uns von <em>Ihrem Projekt.</em></h2><p class="wizard-sub">Ob neues Badezimmer, moderne Heizung oder eigene Energieversorgung – beschreiben Sie uns Schritt für Schritt, was Sie vorhaben.</p><div class="choice-grid">${categories.map(([a,b])=>`<button class="choice ${state.category===a?'selected':''}" data-cat="${a}"><strong>${a}</strong><span>${b}</span></button>`).join('')}</div><div class="wizard-actions"><span></span><button class="btn btn-dark btn-xl" id="next">Zum nächsten Schritt →</button></div>`;
else if(state.step===1){const opts=options[state.category]||['Planung','Modernisierung','Austausch','Reparatur','Beratung','Noch unentschlossen'];c=`<div class="eyebrow">Schritt 02 / Details</div><h2>Was möchten Sie <em>umsetzen?</em></h2><p class="wizard-sub">Mehrfachauswahl ist möglich, wenn mehrere Punkte zu Ihrem Projekt gehören.</p>${choices(opts,'subcategories')}<div class="eyebrow">Projektstatus</div>${choices(['Ich habe erst eine Idee','Ich plane bereits','Ich möchte bald starten','Ich benötige eine Reparatur','Ich bin mir noch nicht sicher'],'projectStatus')}<div class="wizard-actions"><button class="btn btn-light" id="back">Zurück</button><button class="btn btn-dark btn-xl" id="next">Zum nächsten Schritt →</button></div>`}
else if(state.step===2)c=`<div class="eyebrow">Schritt 03 / Beschreibung</div><h2>Was möchten Sie uns noch zu <em>Ihrem Projekt</em> erzählen?</h2><div class="field"><textarea id="desc" placeholder="Beschreiben Sie kurz, was Sie planen, was aktuell vorhanden ist oder wobei Sie Unterstützung benötigen …">${esc(state.description)}</textarea></div><div class="wizard-actions"><button class="btn btn-light" id="back">Zurück</button><button class="btn btn-dark btn-xl" id="next">Bilder hinzufügen →</button></div>`;
else if(state.step===3)c=`<div class="eyebrow">Schritt 04 / Bilder</div><h2>Zeigen Sie uns <em>Ihr Projekt.</em></h2><p class="wizard-sub">Hier lässt sich die Bildvorschau mit Beispieldateien ausprobieren. Bilder bleiben im Browser.</p><div class="upload"><input id="files" type="file" accept="image/jpeg,image/png,image/webp" multiple hidden><button class="btn btn-dark" onclick="$('#files').click()">Projektbilder hinzufügen</button><p>Mehrere Bilder · JPG, PNG oder WEBP · max. 8 Bilder mit je 8 MiB</p><p id="file-note" role="status"></p></div><div class="thumbs">${state.images.map((im,i)=>`<div class="thumb"><img alt="Projektbild" src="${im.data}"><button aria-label="Bild entfernen" onclick="removeImg(${i})">×</button></div>`).join('')}</div><div class="wizard-actions"><button class="btn btn-light" id="back">Zurück</button><button class="btn btn-dark btn-xl" id="next">Standort eingeben →</button></div>`;
else if(state.step===4)c=`<div class="eyebrow">Schritt 05 / Kontakt</div><h2>Wo befindet sich <em>Ihr Projekt?</em></h2><div class="two"><div class="field"><label for="street">Straße & Hausnummer</label><input id="street" value="${esc(state.street)}"></div><div class="field"><label for="zip">PLZ</label><input id="zip" value="${esc(state.zip)}"></div></div><div class="field"><label for="city">Ort *</label><input id="city" value="${esc(state.city)}" placeholder="z. B. Göppingen"></div><h2 style="font-size:42px;margin-top:45px">Beispiel-Kontaktdaten <em>eingeben.</em></h2><div class="two"><div class="field"><label for="firstName">Vorname *</label><input id="firstName" value="${esc(state.firstName)}"></div><div class="field"><label for="lastName">Nachname *</label><input id="lastName" value="${esc(state.lastName)}"></div></div><div class="two"><div class="field"><label for="email">E-Mail *</label><input id="email" type="email" value="${esc(state.email)}"></div><div class="field"><label for="phone">Telefon *</label><input id="phone" type="tel" inputmode="tel" value="${esc(state.phone)}"></div></div><div class="eyebrow">Bevorzugter Kontakt</div>${choices(['Telefon','E-Mail','Egal'],'preferredContact')}<div class="eyebrow">Wann erreichen wir Sie am besten?</div>${choices(['Vormittags','Nachmittags','Abends','Egal'],'preferredTime')}<div class="wizard-actions"><button class="btn btn-light" id="back">Zurück</button><button class="btn btn-dark btn-xl" id="next">Anfrage prüfen →</button></div>`;
else c=`<div class="eyebrow">Schritt 06 / Übersicht</div><h2>Ihre <em>Projektanfrage.</em></h2><p class="wizard-sub">Prüfen Sie Ihre Beispieldaten. Es wird nichts versendet.</p><div class="summary">${[['Projekt',state.category],['Vorhaben',state.subcategories.join(', ')||'Noch offen'],['Projektstatus',state.projectStatus||'Noch offen'],['Beschreibung',state.description||'Keine zusätzliche Beschreibung'],['Bilder',state.images.length+' Bilder'],['Standort',[state.street,state.zip,state.city].filter(Boolean).join(', ')],['Kontakt',`${state.firstName} ${state.lastName} · ${state.email}`],['Telefon',state.phone],['Kontaktwunsch',state.preferredContact],['Erreichbarkeit',state.preferredTime]].map(x=>`<div class="summary-row"><small>${x[0]}</small><b>${esc(x[1])}</b></div>`).join('')}</div><div class="field"><label><input type="checkbox" id="privacy"> Ich verwende nur Beispieldaten und verstehe, dass nichts versendet wird.</label></div><div id="send-error"></div><div class="wizard-actions"><button class="btn btn-light" id="back">Zurück</button><button class="btn btn-dark btn-xl" id="send">Anfrage simulieren ↗</button></div>`;
$('#wizard').innerHTML=shell(c);bindWizard()}
function bindWizard(){const next=$('#next'),back=$('#back');if(next)next.onclick=()=>{saveFields();if(state.step===0&&!state.category)return alertInline('Bitte wählen Sie einen Projektbereich.');if(state.step===1&&!state.projectStatus)return alertInline('Bitte wählen Sie Ihren Projektstatus.');if(state.step===4&&(!state.city||!state.firstName||!state.lastName||!state.email||!state.phone))return alertInline('Bitte füllen Sie die Pflichtfelder aus.');if(state.step===4){
  const email=$('#email'), phone=$('#phone');
  if(email.validity?.typeMismatch || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(state.email)){
    email.focus();return alertInline('Bitte geben Sie eine gültige E-Mail-Adresse ein, z. B. test@example.org.');
  }
  if(!/^\+?[\d ()/.-]+$/.test(state.phone)||!/^\d{5,15}$/.test(state.phone.replace(/\D/g,''))){
    phone.focus();return alertInline('Bitte geben Sie eine Telefonnummer mit 5 bis 15 Ziffern ein.');
  }
}
state.step++;renderWizard()};if(back)back.onclick=()=>{saveFields();state.step--;renderWizard()};$$('[data-cat]').forEach(b=>b.onclick=()=>{if(state.category!==b.dataset.cat){state.category=b.dataset.cat;state.subcategories=[];state.projectStatus=''}$$('[data-cat]').forEach(x=>x.classList.remove('selected'));b.classList.add('selected')});$$('[data-choice]').forEach(b=>b.onclick=()=>{
  const {group,choice}=b.dataset, x=decodeURIComponent(choice);
  if(group==='subcategories'){
    state.subcategories=state.subcategories.includes(x)?state.subcategories.filter(y=>y!==x):[...state.subcategories,x];
  } else state[group]=x;
  for(const z of $$('[data-choice]')){
    if(z.dataset.group!==group)continue;
    const value=decodeURIComponent(z.dataset.choice);
    const active=group==='subcategories'?state.subcategories.includes(value):state[group]===value;
    z.classList.toggle('selected',active);
    z.setAttribute('aria-pressed',String(active));
  }
});
const f=$('#files');
if(f)f.onchange=async()=>{
  const session=state, errors=[], files=Array.from(f.files);
  f.disabled=true;
  next.disabled=back.disabled=true;
  $('#file-note').textContent='Bilder werden geprüft …';
  for(const file of files){
    if(session!==state)return;
    if(session.images.length>=8){errors.push('Maximal 8 Bilder möglich. Weitere Dateien wurden übersprungen.');break}
    if(file.size>8*1024*1024){errors.push(file.name+' ist zu groß. Maximal 8 MiB je Bild.');continue}
    if(!['image/jpeg','image/webp','image/png'].includes(file.type)){errors.push(file.name+' hat kein unterstütztes Format.');continue}
    try {
      const data=await new Promise((resolve,reject)=>{
        const reader=new FileReader();
        reader.onload=()=>resolve(reader.result);
        reader.onerror=reader.onabort=reject;
        reader.readAsDataURL(file);
      });
      const preview=new Image();
      preview.src=data;
      await preview.decode();
      if(session!==state)return;
      session.images.push({name:file.name,data});
    } catch {errors.push(file.name+' konnte nicht als Bild gelesen werden.')}
  }
  if(session!==state)return;
  renderWizard();
  $('#file-note').textContent=errors.join(' ');
};
const send=$('#send');if(send)send.onclick=submitInquiry}
function saveFields(){[['desc','description'],['street','street'],['zip','zip'],['city','city'],['firstName','firstName'],['lastName','lastName'],['email','email'],['phone','phone']].forEach(([a,b])=>{const e=$('#'+a);if(e)state[b]=e.value.trim()})}
function removeImg(i){state.images.splice(i,1);renderWizard()}function alertInline(t){const e=$('#send-error')||$('.wizard-actions');const d=document.createElement('div');d.setAttribute('role','alert');d.textContent=t;d.style.cssText='background:#f4d8d2;padding:12px;margin:10px 0;color:#7d3025';e.before(d);d.scrollIntoView({block:'nearest'});setTimeout(()=>d.remove(),6000)}
function submitInquiry(){
 saveFields();
 if(!$('#privacy').checked)return alertInline('Bitte bestätigen Sie den Demo-Hinweis.');
 state=newState();
 $('#wizard').innerHTML=`<div class="wizard success"><div><div class="check">✓</div><div class="eyebrow">Demo abgeschlossen</div><h2>Ihre <em>Beispielanfrage</em> ist fertig.</h2><p class="wizard-sub">Es wurde nichts versendet oder gespeichert. Der Ablauf demonstriert lediglich die Bedienung einer digitalen Projektanfrage.</p><button class="btn btn-dark btn-xl" style="margin-top:28px" onclick="closeWizard()">Zur Startseite</button></div></div>`;
}
const demoProjects=[
 ['Badmodernisierung','Sanitär','Eine offene Dusche ersetzt die Wanne. Waschtisch und Stauraum bleiben gut erreichbar.','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85'],
 ['Moderne Wärmepumpe','Heizung','Vor dem Heizungstausch werden Wärmebedarf, Heizflächen und Aufstellort geprüft.','https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1400&q=85'],
 ['PV auf Wohnhaus','Photovoltaik','Dachfläche, Verschattung und Stromverbrauch bestimmen die Planung der Anlage.','https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=85']
];
$('#project-grid').innerHTML=demoProjects.map(([title,category,description,image])=>`<article class="project"><img src="${image}" alt="" loading="lazy"><div><small>${category} · Demo</small><h3>${title}</h3><p>${description}</p></div></article>`).join('');
const menu=$('.menu');menu.addEventListener('click',()=>{const open=$('.nav').classList.toggle('menu-open');menu.setAttribute('aria-expanded',String(open))});
$$('.nav nav a').forEach(a=>a.addEventListener('click',()=>{$('.nav').classList.remove('menu-open');menu.setAttribute('aria-expanded','false')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#wizard').classList.contains('hidden'))closeWizard()});
