window.addEventListener("error",function(e){var a=document.getElementById("app");if(a)a.insertAdjacentHTML("afterbegin","<pre style=\"color:#e05555;font-size:12px;white-space:pre-wrap\">JS-Fehler: "+e.message+" (Zeile "+e.lineno+")</pre>");});
(function(){
var css='.tw{--gr:#2e9e4f;--grt:#1f7a3a;--grb:rgba(46,158,79,.14)}@media(prefers-color-scheme:dark){.tw{--grt:#fff;--grb:rgba(76,199,111,.22)}}.tw *{box-sizing:border-box}'
+'.tw .bn{display:flex;align-items:center;gap:14px;padding:26px 18px;border-radius:14px;margin:0 0 10px;background:var(--bg-accent)}.tw .bn .ic{flex:none;width:40px;height:40px;border-radius:10px;background:var(--fill-accent);color:var(--on-accent);display:flex;align-items:center;justify-content:center;font-size:21px}.tw .bn .ic span{font-size:16px;font-weight:500}.tw.saved .bn{background:var(--bg-success)}.tw.saved .bn .ic{background:var(--gr);color:#fff}'
+'.tw .bx{flex:1;min-width:0}.tw .b1{font-size:17px;font-weight:500;line-height:1.3;color:var(--text-primary)}.tw .b2{font-size:13px;line-height:1.4;color:var(--text-secondary)}'
+'.tw .card{background:var(--surface-2);border:.5px solid var(--border);border-radius:14px;margin:0 0 10px;overflow:hidden}.tw .card.off,.tw .sub.off{opacity:.5}.tw .card.off .sub.off{opacity:1}'
+'.tw .hd{display:flex;gap:12px;padding:14px;align-items:flex-start;cursor:pointer}'
+'.tw .ck{flex:none;width:24px;height:24px;border-radius:50%;border:1.5px solid var(--border-stronger);background:transparent;padding:0;display:flex;align-items:center;justify-content:center;color:var(--on-accent);font-size:15px}.tw .ck.on{background:var(--fill-accent);border-color:var(--fill-accent)}.tw.saved .ck{cursor:default}.tw.saved .ck.on{background:var(--gr);border-color:var(--gr);color:#fff}.tw .ck.sm{width:20px;height:20px;font-size:12px;margin-top:1px}'
+'.tw .tr{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}.tw .t{font-size:16px;font-weight:500;line-height:1.35}.tw .st{font-size:14px;font-weight:500;line-height:1.35}.tw .dn{text-decoration:line-through;color:var(--text-secondary)}.tw .t.del{text-decoration:line-through;color:var(--text-secondary)}.tw .d{font-size:13px;color:var(--text-secondary);line-height:1.4}.tw .sd{font-size:12px;color:var(--text-secondary);line-height:1.4}'
+'.tw .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.tw .chip{font-size:12px;line-height:1;padding:5px 9px;border-radius:99px;background:var(--bg-neutral);color:var(--text-secondary);white-space:nowrap}.tw .chip.ok{background:var(--bg-success);color:var(--text-success)}.tw .cv{font-size:18px;color:var(--text-muted);margin-top:3px}'
+'.tw .ed{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:8px;padding:0 14px 14px}.tw .ed.se{padding:0 0 10px}.tw .fw{min-width:0}.tw .full{grid-column:1/-1}'
+'.tw .f{display:flex;align-items:center;gap:8px;min-width:0}.tw .f .e{flex:none;width:20px;text-align:center;font-size:15px}.tw .f select,.tw .f input{flex:1;min-width:0;height:36px}.tw .dr{flex:none;font-size:12px;color:var(--text-muted)}'
+'.tw .hn{border-top:.5px solid var(--border);padding-top:10px;margin-top:2px;font-size:13px;line-height:1.45;color:var(--text-secondary)}'
+'.tw .subs{border-top:.5px solid var(--border);padding:4px 14px 8px}.tw .sub{margin-left:11px;padding-left:20px;border-left:1.5px solid var(--border-strong)}.tw .srow{display:flex;align-items:flex-start;gap:10px;padding:9px 0;cursor:pointer}.tw .sh{font-size:13px;color:var(--text-secondary);align-items:center;cursor:default}.tw .sh i{font-size:16px}.tw .mt{font-size:12px;color:var(--text-secondary);white-space:nowrap;margin-top:2px}'
+'.tw .dot{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:5px;vertical-align:1px}'
+'.tw .g{font-size:13px;color:var(--text-secondary);margin:4px 4px 8px;line-height:1.45}.tw .g:empty{display:none}.tw .fc{font-size:12px;color:var(--text-muted);padding:8px 4px 6px}.tw .fbx{padding:10px 10px 10px 14px}'
+'.tw #imp{flex:none;width:36px;height:36px;padding:0;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:17px}.tw #imp:not(:disabled){background:var(--fill-accent)!important;border-color:var(--fill-accent)!important;color:var(--on-accent)!important}.tw #imp:disabled{color:var(--text-disabled);cursor:default}'
+'.tw .gw{display:flex;justify-content:center;padding-top:8px}.tw #gb{height:44px;padding:0 26px;border-radius:99px;background:var(--grb)!important;border:1.5px solid var(--gr)!important;color:var(--grt)!important;font-size:16px;font-weight:500;display:flex;align-items:center;gap:8px}.tw #gb i{font-size:20px}.tw #gb:hover,.tw.saved #gb{background:var(--gr)!important;color:#fff!important}.tw.saved #gb{cursor:default;transform:none}'
+'.tw .bg{display:inline-block;font-size:11px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;padding:3px 10px;border-radius:999px;color:var(--c);background:color-mix(in srgb,var(--c) 16%,transparent);margin:0 0 6px}'
+'.tw .vn{margin:0 14px 12px;border:.5px solid var(--border);border-radius:12px;overflow:hidden}.tw .vn div{display:flex;gap:10px;padding:10px 12px;font-size:15px;line-height:1.35;align-items:baseline}.tw .vn div+div{border-top:.5px solid var(--border)}.tw .vn i{font-style:normal;flex:none;width:66px;font-size:11px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;color:var(--text-secondary)}.tw .vn b{font-weight:500}.tw .vn .fr b{font-weight:400;text-decoration:line-through;color:var(--text-secondary)}.tw .vn .to b{color:#2e9e4f}.tw .vn span{color:var(--text-secondary)}'
+'.tw .uk{margin:0 14px 12px;padding:10px 12px;border-radius:12px;border:.5px solid #ba7517;background:#faeeda;color:#633806;font-size:14px;line-height:1.45}.tw .sub .uk{margin:0 0 10px}.tw .uk b{display:block;font-size:11px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;margin-bottom:2px}'
+'.tw .wn{margin:0 0 10px;padding:10px 14px;border-radius:12px;border:.5px solid #ba7517;background:#faeeda;color:#633806;font-size:13px;line-height:1.5}.tw .wn b{display:block;font-size:11px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;margin-bottom:2px}@media(prefers-color-scheme:dark){.tw .uk,.tw .wn{background:#33260f;border-color:#ef9f27;color:#fac775}.tw .vn .to b{color:#4cc76f}}'
+'.tw .lc{flex:1;min-width:0;display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:36px}.tw .lp{width:auto;min-height:0;margin:0;padding:6px 12px;font-size:13px;line-height:1.3;border-radius:999px;border:.5px solid var(--border);color:var(--text-primary,inherit);background:color-mix(in srgb,#378add 16%,transparent);cursor:pointer}.tw .lp.al{background:var(--bg-neutral)}.tw .lp[data-on="0"]{text-decoration:line-through;color:var(--text-muted);background:transparent}'
+'.tw .oc{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;margin:4px 0 0;font-size:12px;line-height:1.4;color:var(--text-muted)}.tw .oc s{text-decoration:line-through}.tw .oc.fo{margin:3px 0 0 28px}'
+'.tw.sent .bn{background:var(--bg-neutral)}.tw.sent .bn .ic{background:var(--border-stronger);color:var(--text-secondary)}.tw.sent .b1,.tw.sent .b2{color:var(--text-secondary)}.tw.sent #L,.tw.sent #K{opacity:.55;filter:grayscale(1)}.tw.sent .ed,.tw.sent .sub,.tw.sent .cv,.tw.sent .uk,.tw.sent .vn{display:none!important}.tw.sent .chips{display:flex!important}.tw.sent .hd,.tw.sent .srow,.tw.sent .ck{cursor:default}.tw.sent #gb{background:var(--bg-neutral)!important;border-color:var(--border-strong)!important;color:var(--text-secondary)!important;cursor:default}';
var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);
var $=function(i){return document.getElementById(i)};
var MD=window.MODE||"todo",PR=window.PRJ||(window.MODE?null:["📥 Inbox","☘️ Allgemein","🚗 Auto","🏡 Haus / Allgemein","🏊 Haus / Garten","🪣 Haushalt","💻 MacBook Pro","📱 iPhone","📲 iPad","⌚ Apple Watch","⚽️ U9 / F-Jugend","👦🏼 Mino","👦🏼 Nevio","👩🏻‍💼 Schatz","📺 Anschauen","📖 Lesen","🛍 Einkaufsliste","🛍 Einkaufsliste / DM","🛍 Einkaufsliste / Apotheke","🛍 Einkaufsliste / IKEA","🛍 Einkaufsliste / Action","🛍 Einkaufsliste / Metzger Spirkl"]);
var BL=window.VERB||"Speichern",RV=window.VERB||"Anlegen",TI=window.TITLE||(MD=="cal"?"Termine":MD=="meal"?"Essensplan":"To-Dos"),HD=window.HEAD||"Prüfen, bei Bedarf anpassen, dann speichern.",HO=window.HANDED||"Änderungen übergeben.",SV=window.SAVED||(MD=="cal"?"Im Kalender gespeichert.":MD=="meal"?"Gespeichert.":"In Todoist gespeichert."),OP=MD=="cal"||MD=="meal",DN=window.DONE?1:0,saved=0;
var CKI='<i class="ti ti-check" aria-hidden="true"></i>',A=$("app");A.classList.add("tw");
A.innerHTML='<div class="bn"><div class="ic">'+(window.NUM?'<span>'+window.NUM+'</span>':'<i class="ti ti-list-check" id="bi" aria-hidden="true"></i>')+'</div><div class="bx"><div class="b1">'+TI+'</div><div class="b2" id="bd">'+HD+'</div></div></div><div id="L"></div><div id="K"></div><div id="W"></div><p class="g" id="S"></p><div id="fb"><div class="fc">Feedback zu den Vorschlägen</div><div class="card fbx"><div class="f"><span class="e">📝</span><input type="text" id="gc" placeholder="Kommentar für alle Vorschläge"><button type="button" id="imp" disabled aria-label="Kommentar übernehmen und Vorschläge verbessern" onclick="go(0)"><i class="ti ti-sparkles" aria-hidden="true"></i></button></div></div></div><div class="gw"><button type="button" id="gb" onclick="go(1)"><i class="ti ti-device-floppy" id="gi" aria-hidden="true"></i><span id="gl">'+BL+'</span></button></div>';
var Q=[["P1","🔴 P1"],["P2","🟠 P2"],["P3","🔵 P3"],["P4","⚪️ P4"]],U=["–","2m","5m","10m","15m","20m","30m","45m","1h","2h"],W=["So","Mo","Di","Mi","Do","Fr","Sa"],PC={P1:"var(--text-danger)",P2:"var(--text-warning)",P3:"var(--text-accent)",P4:"var(--text-muted)"};
var SK=window.SKIP||[],DL=window.DEL||0;
function lab(v){if(!v||v=="ohne")return "ohne Datum";var d=new Date(v+"T12:00");return W[d.getDay()]+" "+d.getDate()+"."+(d.getMonth()+1)+"."}
function rel(v){var n=new Date(),z=new Date(n.getFullYear(),n.getMonth(),n.getDate()),d=Math.round((new Date(v+"T12:00")-z)/864e5-.5);return d==0?"heute":d==1?"morgen":d==2?"übermorgen":d==-1?"gestern":lab(v)}
function sb(t){return t[0].indexOf("↳")==0}
function fx(v){return String(v).replace(/\d{4}-\d\d-\d\d/g,function(m){return lab(m)})}
function ov(t,k){var o=t[10];if(!o||Array.isArray(o)||!o[k])return"";return '<p class="oc fo"><s>'+fx(o[k])+'</s></p>'}
function oc(t){var o=t[10];if(!o||!Array.isArray(o)||!o.length)return"";return '<p class="oc">'+o.map(function(x){return '<s>'+fx(x)+'</s>'}).join('')+'</p>'}
T.forEach(function(t){if(t[4]&&typeof t[4]=="string"&&U.indexOf(t[4])<0)U.push(t[4])});
function ea(x){return String(x).replace(/&/g,"&amp;").replace(/"/g,"&quot;")}
function fl(e,h,c,x){return '<div class="fw'+(c?' '+c:'')+'"><div class="f"><span class="e">'+e+'</span>'+h+'</div>'+(x||'')+'</div>'}
function sel(e,id,a,v,c,x){return fl(e,'<select id="'+id+'" onchange="calc()">'+a.map(function(o){o=typeof o=="string"?[o,o]:o;return '<option value="'+ea(o[0])+'"'+(o[0]==v?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select>',c,x)}
var IB="📥 Inbox";
function pa(t){var r=[],a=[t[7]||IB].concat(t[8]||[],[IB],PR||[]);a.forEach(function(x){if(r.indexOf(x)<0)r.push(x)});return r}
function lb(t,i){var a=t[9];if(!a||!a.length)return"";return fl("🏷",'<div class="lc" id="lb'+i+'">'+a.map(function(x){x=typeof x=="string"?[x,"neu"]:x;return '<button type="button" class="lp'+(x[1]=="alt"?' al':'')+'" data-on="1" data-n="'+ea(x[0])+'" onclick="tl(this)">'+x[0]+'</button>'}).join("")+'</div>',"full",ov(t,"l"))}
window.tl=function(e){if(saved)return;e.dataset.on=e.dataset.on=="1"?"0":"1"};
function ls(i){var e=$("lb"+i);return e?" | Labels: "+[].filter.call(e.querySelectorAll(".lp"),function(b){return b.dataset.on=="1"}).map(function(b){return b.dataset.n}).join(", "):""}
var on=T.map(function(){return 1}),par=[];
(function(){var p=-1;T.forEach(function(t,i){if(sb(t))par[i]=p;else{par[i]=-1;p=i}})})();
var AC={"NEU":["🆕","Neu","#2e9e4f"],"VERSCHOBEN":["🔀","Verschoben","#378add"],"ÄNDERN":["✏️","Geändert","#ba7517"],"LÖSCHEN":["🗑️","Löschen","#e05555"]};
function uk(h){return /^unklar/i.test(h||"")}
var TD=(function(){var n=new Date(),z=function(x){return(x<10?"0":"")+x};return n.getFullYear()+"-"+z(n.getMonth()+1)+"-"+z(n.getDate())})();
function row(t,i){var v=t[11]&&MD=="todo"?TD:t[3]=="ohne"?"":t[3],b=sb(t),ne=par[i]>=0,x=MD=="cal"&&t[7],a=x&&AC[x.a],fs,ex="";
if(MD=="cal"){fs=x&&(x.a=="VERSCHOBEN"||x.a=="LÖSCHEN")?'<input type="hidden" id="n'+i+'" value="'+ea(t[2])+'">':fl("✏️",'<input type="text" id="n'+i+'" value="'+ea(t[2])+'">',"full");
if(x)ex='<div class="vn">'+(x.von?'<div'+(x.nach?' class="fr"':'')+'><i>'+(x.nach?'Von':'Wann')+'</i><b>'+x.von+'</b></div>':'')+(x.nach?'<div class="to"><i>Nach</i><b>'+x.nach+'</b></div>':'')+(x.kal?'<div><i>Kalender</i><span>'+x.kal+'</span></div>':'')+(x.ort?'<div><i>Ort</i><span>'+x.ort+'</span></div>':'')+'</div>'}
else if(MD=="meal")fs=sel("🍽️","n"+i,t[2],t[2][0],"full");
else fs=(PR&&!b?sel("📁","j"+i,pa(t),t[7]||IB,"",ov(t,"p")):"")+(MD=="dur"?"":sel("🚦","q"+i,Q,t[2],"",ov(t,"q"))+fl("📅",'<input type="date" id="d'+i+'" value="'+v+'" onchange="calc();rl('+i+')"><span class="dr" id="dr'+i+'"></span>',"",ov(t,"d")))+sel("⏱️","u"+i,U,t[4],"",ov(t,"u"))+lb(t,i);
var tt=x?(t[0]=="Neu"?t[2]:t[0]):b?t[0].replace(/^↳\s*/,""):t[0];
var ck='<button type="button" class="ck'+(ne?' sm':'')+' on" id="k'+i+'" onclick="tk(event,'+i+')" aria-label="Auswählen">'+CKI+'</button>';
var ti='<div class="tr"><span class="'+(ne?'st':'t')+(x&&x.a=="LÖSCHEN"?' del':'')+'" id="t'+i+'">'+tt+'</span>'+(t[11]&&MD=="todo"?'<span class="chip ok" id="sc'+i+'">✅ '+t[11]+'</span>':'')+'<span class="chip" id="ns'+i+'" style="display:none">nicht gespeichert</span></div>';
var ds=x?'':'<div class="'+(ne?'sd':'d')+'">'+t[1]+'</div>'+oc(t);
var hu=uk(t[5])?'<div class="uk"><b>❓ Unklar</b>'+t[5].replace(/^unklar:?\s*/i,"")+'</div>':'';
var ed='<div class="ed'+(ne?' se':'')+'" id="e'+i+'"'+(OP?'':' style="display:none"')+'>'+fs+fl("💬",'<input type="text" id="c'+i+'" placeholder="Kommentar oder Änderung">',"full")+(t[5]&&!uk(t[5])?'<div class="fw full hn">💡 '+t[5]+'</div>':'')+'</div>';
if(ne)return '<div class="sub" id="r'+i+'"><div class="srow" onclick="op('+i+')">'+ck+'<div class="bx">'+ti+ds+'</div><span class="mt" id="ch'+i+'"></span></div>'+hu+ed+'</div>';
var su=T.map(function(u,j){return par[j]==i?row(u,j):''}).join('');
return '<div class="card" id="r'+i+'"><div class="hd" onclick="op('+i+')">'+ck+'<div class="bx">'+(a?'<span class="bg" style="--c:'+a[2]+'">'+a[0]+' '+a[1]+'</span>':'')+ti+ds+(OP?'':'<div class="chips" id="ch'+i+'"></div>')+'</div>'+(OP?'':'<i class="ti ti-chevron-down cv" id="cv'+i+'" aria-hidden="true"></i>')+'</div>'+ex+hu+ed+(su?'<div class="subs"><div class="srow sh"><i class="ti ti-subtask" aria-hidden="true"></i><span id="sh'+i+'"></span></div>'+su+'</div>':'')+'</div>'}
$("L").innerHTML=T.map(function(t,i){return par[i]<0?row(t,i):''}).join("");
if(SK.length)$("K").innerHTML='<p class="g">🗑️ Nicht angelegt, Reminder wird gelöscht ('+SK.length+'): '+SK.join(" · ")+'</p>';
window.rl=function(i){var e=$("dr"+i),d=$("d"+i);if(!e||!d)return;e.textContent=d.value?"("+rel(d.value)+")":""};
T.forEach(function(t,i){if(MD=="todo")rl(i)});
window.op=function(i){if(OP||A.classList.contains("sent"))return;var e=$("e"+i),o=e.style.display=="none";e.style.display=o?"":"none";var c=$("cv"+i),h=$("ch"+i);if(c)c.className="ti ti-chevron-"+(o?"up":"down")+" cv";if(h&&par[i]<0)h.style.display=o?"none":""};
function sk(i,v){on[i]=v?1:0;var k=$("k"+i);k.classList.toggle("on",!!v);k.innerHTML=v?CKI:"";$("r"+i).classList.toggle("off",!v)}
window.tg=function(i,v){if(saved)return;sk(i,v);if(par[i]<0)T.forEach(function(t,j){if(par[j]==i)sk(j,v)});sy();calc()};
window.tk=function(e,i){e.stopPropagation();tg(i,!on[i])};
window.all=function(v){T.forEach(function(t,i){tg(i,v)})};
function mn(v){var m=/^(?:(\d+)h)?(?:(\d+)m)?$/.exec(v||"");return m?(+m[1]||0)*60+(+m[2]||0):0}
function fm(m){return m>=60?Math.floor(m/60)+"h"+(m%60?" "+m%60+"m":""):m+"m"}
var BG={P1:60,P2:90,P3:120,P4:90};
function fd(m){return m<=0?"–":m>=60?Math.floor(m/60)+"h"+(m%60?m%60+"m":""):m+"m"}
window.sy=function(){if(MD!="todo")return;var s={};T.forEach(function(t,i){var p=par[i];if(p>=0)s[p]=(s[p]||0)+(on[i]?mn($("u"+i).value):0)});for(var k in s){var e=$("u"+k);if(!e)continue;var v=fd(s[k]);if(![].some.call(e.options,function(o){return o.value==v})){var o=document.createElement("option");o.value=v;o.textContent=v;e.appendChild(o)}e.value=v}};
T.forEach(function(t,i){var e=par[i]>=0&&$("u"+i);if(e)e.addEventListener("change",function(){sy();calc()})});
function dot(q){return '<span class="dot" style="background:'+(PC[q]||PC.P4)+'"></span>'+q}
function up(){if(OP)return;var cn={},sm={};T.forEach(function(t,i){var q=$("q"+i),d=$("d"+i),u=$("u"+i),j=$("j"+i),c=$("ch"+i),p=par[i];if(p>=0){cn[p]=(cn[p]||0)+1;sm[p]=(sm[p]||0)+(on[i]&&u?mn(u.value):0)}if(!c)return;
if(p>=0)c.innerHTML=[q?dot(q.value):"",u?u.value:"",d&&d.value?rel(d.value):""].filter(function(x){return x}).join(" · ");
else c.innerHTML=(j?'<span class="chip">'+j.value+'</span>':'')+(q?'<span class="chip">'+dot(q.value)+'</span>':'')+(d?'<span class="chip">📅 '+(d.value?rel(d.value):"ohne")+'</span>':'')+(u?'<span class="chip">⏱ '+u.value+'</span>':'')});
for(var k in cn){var e=$("sh"+k);if(e)e.textContent=cn[k]+(cn[k]==1?" Unteraufgabe":" Unteraufgaben")+(MD=="todo"||MD=="dur"?" · "+fm(sm[k]):"")}}
window.calc=function(){var by={},w=[];T.forEach(function(t,i){var p=par[i];if(!on[i])return;var d=$("d"+i);if(!d||!d.value)return;var q=$("q"+i).value,m=mn($("u"+i).value);if(p>=0){var pd=$("d"+p);if(pd&&pd.value==d.value&&on[p])return;if(pd&&pd.value&&on[p]){var pq=$("q"+p).value;by[pd.value]=by[pd.value]||{};by[pd.value][pq]=(by[pd.value][pq]||0)-m}}by[d.value]=by[d.value]||{};by[d.value][q]=(by[d.value][q]||0)+m});
for(var d in by)for(var q in BG)if(by[d][q]>BG[q])w.push('<br>'+lab(d)+' · '+q+': '+fm(by[d][q])+' von '+fm(BG[q]));
$("W").innerHTML=w.length?'<div class="wn"><b>⚠️ Tagesbudget überschritten</b>Zeit pro Priorität, nur diese Tasks:'+w.join("")+'</div>':"";
$("S").textContent=DL?"🗑️ "+DL+" Reminders werden gelöscht":"";up()};
sy();calc();
$("gc").addEventListener("input",function(){$("imp").disabled=!this.value.trim()});
function lock(){saved=1;A.classList.add(DN?"saved":"sent");var b=$("bi");if(b)b.className=DN?"ti ti-check":"ti ti-send";$("bd").textContent=DN?SV:HO;[].forEach.call($("L").querySelectorAll("input,select,.lp"),function(e){e.disabled=true});$("fb").style.display="none";$("W").style.display="none";if(DN)$("gb").parentNode.style.display="none";else{$("gi").className="ti ti-send";$("gl").textContent="Übergeben"}
T.forEach(function(t,i){var k=$("k"+i);if(k)k.setAttribute("aria-label",on[i]?(DN?"Gespeichert":"Übergeben"):(DN?"Nicht gespeichert":"Nicht übergeben"));if(!on[i]){var n=$("ns"+i);if(n){n.style.display="";if(!DN)n.textContent="nicht übergeben"}}else if(DN&&t[11]&&MD=="todo"){var c=$("sc"+i),e=$("t"+i);if(c)c.textContent="✅ abgehakt";if(e)e.classList.add("dn")}})}
var KY="td2:"+MD+":"+T.map(function(t){return t[0]}).join("|");
window.go=function(m){if(saved)return;var l=T.map(function(t,i){var n=i+1+": ",id=t[6]?t[6]+" | ":"",c=$("c"+i).value.trim(),k=c?" | Kommentar: "+c:"";if(!on[i])return n+id+t[0]+" | nicht übernehmen";
if(MD=="cal"){var x=t[7];return n+id+t[0]+" → "+$("n"+i).value.trim()+(x?" | "+x.a+(x.von?": "+x.von:"")+(x.nach?" → "+x.nach:""):"")+k}if(MD=="meal")return n+id+t[0]+" → "+$("n"+i).value+k;
var j=$("j"+i);return n+id+t[0]+(MD=="dur"?"":" | "+$("q"+i).value+" | "+($("d"+i).value||"ohne"))+" | "+$("u"+i).value+(j?" | Projekt: "+j.value:"")+ls(i)+(t[11]?" | Status: "+t[11]:"")+k}),g=$("gc").value.trim();
sendPrompt((m?RV:"Verbessern")+" mit folgenden Einstellungen:\n"+l.join("\n")+(g?"\nKommentar für alle: "+g:""));
if(m){try{localStorage.setItem(KY,JSON.stringify(on))}catch(e){}lock()}};
if(DN)lock();else{var z=null;try{z=JSON.parse(localStorage.getItem(KY))}catch(e){}if(z&&z.length==T.length){T.forEach(function(t,i){if(par[i]<0)tg(i,z[i])});T.forEach(function(t,i){if(par[i]>=0&&on[i]!=z[i]){sk(i,z[i])}});sy();calc();lock()}}
})();
