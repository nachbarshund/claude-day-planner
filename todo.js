window.addEventListener("error",function(e){var a=document.getElementById("app");if(a)a.insertAdjacentHTML("afterbegin","<pre style=\"color:#e05555;font-size:12px;white-space:pre-wrap\">JS-Fehler: "+e.message+" (Zeile "+e.lineno+")</pre>");});
(function(){
var css='.ay{background:#e3f6e6;border:1.5px solid #2e9e4f;border-left:6px solid #2e9e4f;border-radius:14px;padding:12px 14px;margin:0 0 12px;color:#0f3d1c;font-size:15px;font-weight:600}@media(prefers-color-scheme:dark){.ay{background:#14301c;border-color:#4cc76f;color:#d8f7e0}}.ay b{display:block;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}'
+'.r{padding:14px 0;border-top:.5px solid var(--border)}.r.off{opacity:.45}.r.sub{padding:10px 0 10px 18px}'
+'.top{display:flex;gap:10px;align-items:flex-start}.top input{width:20px;height:20px;margin:4px 0 0;flex:none}'
+'.t{font-size:18px;font-weight:500;margin:0;line-height:1.35}.sub .t{font-size:16px}.d,.g{font-size:13px;color:var(--text-secondary);margin:4px 0 0;line-height:1.45}'
+'.f{display:flex;flex-direction:column;gap:8px;margin:12px 0 0 30px}.fl{display:flex;align-items:center;gap:10px}.fl span{width:28px;text-align:center;font-size:20px;flex:none}'
+'.fx{flex:1;min-width:0;width:100%;height:48px;min-height:48px;max-height:48px;box-sizing:border-box;padding:0 12px;margin:0;font-size:16px;line-height:normal;text-align:left;color:var(--text-primary,inherit);background-color:var(--bg-secondary,rgba(128,128,128,.12));border:.5px solid var(--border);border-radius:10px;-webkit-appearance:none;appearance:none;display:flex;align-items:center;overflow:hidden}'
+'select.fx{display:block;padding:0 34px 0 12px;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'16\' viewBox=\'0 0 12 16\'%3E%3Cpath d=\'M2 6l4-4 4 4M2 10l4 4 4-4\' fill=\'none\' stroke=\'%23999\' stroke-width=\'1.5\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center}'
+'input.fx[type=text]{display:block}input.fx::-webkit-date-and-time-value{text-align:left;margin:0;min-height:0;line-height:normal}input.fx::-webkit-datetime-edit{padding:0;display:flex;align-items:center}'
+'.fl .dr{flex:none;width:auto;min-width:84px;text-align:left;font-size:14px;color:var(--text-secondary);white-space:nowrap}'
+'.h{font-size:12px;color:var(--text-muted);margin:8px 0 0 30px;line-height:1.45}.bt{margin-top:14px}.bt .bb{display:flex;gap:10px}.bt button{flex:1;min-width:0;min-height:50px;padding:6px 10px;font-size:15px;font-weight:600;line-height:1.25;border-radius:12px}.bt .pb{background:#2e9e4f;border-color:#2e9e4f;color:#fff}.bt .bd{font-size:12px;line-height:1.4;color:var(--text-secondary);margin:8px 0 12px;text-align:center}'
+'.bg{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;padding:3px 10px;border-radius:999px;color:var(--c);background:color-mix(in srgb,var(--c) 16%,transparent);margin:0 0 6px}.t.del{text-decoration:line-through;opacity:.6}'
+'.vn{margin:10px 0 0 30px;border:.5px solid var(--border);border-radius:12px;overflow:hidden}.vn div{display:flex;gap:10px;padding:10px 12px;font-size:15px;line-height:1.35;align-items:baseline}.vn div+div{border-top:.5px solid var(--border)}.vn i{font-style:normal;flex:none;width:66px;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--text-secondary)}.vn b{font-weight:600}.vn .fr b{font-weight:400;text-decoration:line-through;opacity:.6}.vn .to b{color:#2e9e4f}.vn span{color:var(--text-secondary)}'
+'.uk{margin:10px 0 0 30px;padding:10px 12px;border-radius:12px;border:.5px solid #ba7517;border-left:4px solid #ba7517;background:#faeeda;color:#633806;font-size:14px;line-height:1.45}.uk b{display:block;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;margin-bottom:2px}@media(prefers-color-scheme:dark){.uk{background:#33260f;border-color:#ef9f27;color:#fac775}.vn .to b{color:#4cc76f}}'
+'.wn{margin:12px 0 0;padding:10px 14px;border-radius:12px;border:.5px solid #ba7517;border-left:4px solid #ba7517;background:#faeeda;color:#633806;font-size:13px;line-height:1.5}.wn b{display:block;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;margin-bottom:2px}@media(prefers-color-scheme:dark){.wn{background:#33260f;border-color:#ef9f27;color:#fac775}}'
+'.lc{flex:1;min-width:0;display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:48px;box-sizing:border-box}.lp{width:auto;min-height:0;margin:0;padding:6px 12px;font-size:14px;line-height:1.3;border-radius:999px;border:.5px solid var(--border);color:var(--text-primary,inherit);background:color-mix(in srgb,#378add 16%,transparent);cursor:pointer;-webkit-appearance:none;appearance:none}.lp.al{background:var(--bg-secondary,rgba(128,128,128,.12))}.lp[data-on="0"]{text-decoration:line-through;opacity:.45;background:transparent}'
+'.stz{flex:1;min-width:0;display:flex;align-items:center;gap:8px;height:48px;box-sizing:border-box;padding:0 12px;font-size:16px;font-weight:600;border-radius:10px;border:.5px solid #2e9e4f;background:#d3f0d9;color:#0f3d1c}'
+'.oc{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;margin:6px 0 0;font-size:13px;line-height:1.4;color:var(--text-secondary)}.oc i{font-style:normal;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}.oc s{text-decoration:line-through;opacity:.75}.oc.fo{margin:-2px 0 0 38px}';
var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);
var $=function(i){return document.getElementById(i)};
var MD=window.MODE||"todo",PR=window.PRJ||(window.MODE?null:["📥 Inbox","☘️ Allgemein","🚗 Auto","🏡 Haus / Allgemein","🏊 Haus / Garten","🪣 Haushalt","💻 MacBook Pro","📱 iPhone","📲 iPad","⌚ Apple Watch","⚽️ U9 / F-Jugend","👦🏼 Mino","👦🏼 Nevio","👩🏻‍💼 Schatz","📺 Anschauen","📖 Lesen","🛍 Einkaufsliste","🛍 Einkaufsliste / DM","🛍 Einkaufsliste / Apotheke","🛍 Einkaufsliste / IKEA","🛍 Einkaufsliste / Action","🛍 Einkaufsliste / Metzger Spirkl"]),CH=!window.MODE&&T.length>0&&T.every(function(t){var o=t[10];return o&&(Array.isArray(o)?o.length:Object.keys(o).length)}),VB=window.VERB||(CH?"Änderungen speichern":"Anlegen"),HD=window.HEAD||"Tasks prüfen und bestätigen",NA=MD=="todo"?" Tasks":" Einträge";
$("app").innerHTML='<div class="ay"><b>👉 Aktion erforderlich</b>'+HD+'</div><div id="hd" class="g"></div><div id="L"></div><div id="K"></div><div class="fl" style="margin-top:12px"><span>📝</span><input class="fx" id="gc" placeholder="Kommentar für alle"></div><div id="W"></div><p class="g" id="S"></p><div class="bt"><div class="bb"><button onclick="go(0)">✏️ Verbessern ↗</button><button class="pb" onclick="go(1)">✅ '+VB+' ↗</button></div><p class="bd">'+VB+': wird sofort ausgeführt, Kommentare fließen mit ein · Verbessern: Vorschlag neu anzeigen, nichts wird geschrieben</p></div>';
var Q=[["P1","🔴 P1"],["P2","🟠 P2"],["P3","🔵 P3"],["P4","⚪️ P4"]],U=["–","2m","5m","10m","15m","20m","30m","45m","1h","2h"],W=["So","Mo","Di","Mi","Do","Fr","Sa"];
var SK=window.SKIP||[],DL=window.DEL||0;
function lab(v){if(!v||v=="ohne")return "ohne Datum";var d=new Date(v+"T12:00");return W[d.getDay()]+" "+d.getDate()+"."+(d.getMonth()+1)+"."}
function sb(t){return t[0].indexOf("↳")==0}
function st(t){var q=t[11];return q?'<div class="fl"><span>✔️</span><div class="stz">Status: '+q+'</div></div>':""}
function ov(t,k){var o=t[10];if(!o||Array.isArray(o)||!o[k])return"";var v=String(o[k]).replace(/\d{4}-\d\d-\d\d/g,function(m){return lab(m)});return '<p class="oc fo"><s>'+v+'</s></p>'}
function oc(t){var o=t[10];if(!o||!Array.isArray(o)||!o.length)return"";return '<p class="oc">'+o.map(function(x){return '<s>'+String(x).replace(/\d{4}-\d\d-\d\d/g,function(m){return lab(m)})+'</s>'}).join('')+'</p>'}
T.forEach(function(t){if(t[4]&&U.indexOf(t[4])<0)U.push(t[4])});
function ea(x){return String(x).replace(/&/g,"&amp;").replace(/"/g,"&quot;")}
function sel(e,id,a,v){return '<div class="fl"><span>'+e+'</span><select class="fx" id="'+id+'" onchange="calc()">'+a.map(function(o){o=typeof o=="string"?[o,o]:o;return '<option value="'+o[0]+'"'+(o[0]==v?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select></div>'}
var IB="📥 Inbox";
function pa(t){var r=[],a=[t[7]||IB].concat(t[8]||[],[IB],PR||[]);a.forEach(function(x){if(r.indexOf(x)<0)r.push(x)});return r}
function pf(t,i){return sel("📁","j"+i,pa(t),t[7]||IB)}
function lb(t,i){var a=t[9];if(!a||!a.length)return"";return '<div class="fl"><span>🏷</span><div class="lc" id="lb'+i+'">'+a.map(function(x){x=typeof x=="string"?[x,"neu"]:x;return '<button type="button" class="lp'+(x[1]=="alt"?' al':'')+'" data-on="1" data-n="'+ea(x[0])+'" onclick="tl(this)">'+x[0]+'</button>'}).join("")+'</div></div>'}
window.tl=function(e){e.dataset.on=e.dataset.on=="1"?"0":"1"};
function ls(i){var e=$("lb"+i);return e?" | Labels: "+[].filter.call(e.querySelectorAll(".lp"),function(b){return b.dataset.on=="1"}).map(function(b){return b.dataset.n}).join(", "):""}
var on=T.map(function(){return 1});
var AC={"NEU":["🆕","Neu","#2e9e4f"],"VERSCHOBEN":["🔀","Verschoben","#378add"],"ÄNDERN":["✏️","Geändert","#ba7517"],"LÖSCHEN":["🗑️","Löschen","#e05555"]};
function uk(h){return /^unklar/i.test(h||"")}
function hn(h){if(!h)return"";return uk(h)?'<div class="uk"><b>❓ Unklar</b>'+h.replace(/^unklar:?\s*/i,"")+'</div>':'<p class="h">💡 '+h+'</p>'}
var TD=(function(){var n=new Date(),z=function(x){return(x<10?"0":"")+x};return n.getFullYear()+"-"+z(n.getMonth()+1)+"-"+z(n.getDate())})();
$("L").innerHTML=T.map(function(t,i){var v=t[11]&&MD=="todo"?TD:t[3]=="ohne"?"":t[3],b=sb(t),fs,x=MD=="cal"&&t[7],a=x&&AC[x.a],hd='<p class="t">'+t[0]+'</p><p class="d">'+t[1]+'</p>'+oc(t),ex="";
if(MD=="cal"){fs=x&&(x.a=="VERSCHOBEN"||x.a=="LÖSCHEN")?'<input type="hidden" id="n'+i+'" value="'+ea(t[2])+'">':'<div class="fl"><span>✏️</span><input class="fx" type="text" id="n'+i+'" value="'+ea(t[2])+'"></div>';
if(x){hd=(a?'<span class="bg" style="--c:'+a[2]+'">'+a[0]+' '+a[1]+'</span>':'')+'<p class="t'+(x.a=="LÖSCHEN"?' del':'')+'">'+(t[0]=="Neu"?t[2]:t[0])+'</p>';
ex='<div class="vn">'+(x.von?'<div'+(x.nach?' class="fr"':'')+'><i>'+(x.nach?'Von':'Wann')+'</i><b>'+x.von+'</b></div>':'')+(x.nach?'<div class="to"><i>Nach</i><b>'+x.nach+'</b></div>':'')+(x.kal?'<div><i>Kalender</i><span>'+x.kal+'</span></div>':'')+(x.ort?'<div><i>Ort</i><span>'+x.ort+'</span></div>':'')+'</div>'}}
else if(MD=="meal")fs=sel("🍽️","n"+i,t[2],t[2][0]);else fs=st(t)+(PR&&!b?pf(t,i)+ov(t,"p"):"")+(MD=="dur"?"":sel("🚦","q"+i,Q,t[2])+ov(t,"q")+('<div class="fl"><span>📅</span><input class="fx" type="date" id="d'+i+'" value="'+v+'" onchange="calc();rl('+i+')"><span class="dr" id="dr'+i+'"></span></div>'+ov(t,"d")))+sel("⏱️","u"+i,U,t[4])+ov(t,"u")+lb(t,i)+ov(t,"l");
return '<div class="r'+(b?' sub':'')+'" id="r'+i+'"><div class="top"><input type="checkbox" checked onchange="tg('+i+',this.checked)"><div>'+hd+'</div></div>'+ex+(uk(t[5])?hn(t[5]):'')+'<div class="f">'+fs+'<div class="fl"><span>💬</span><input class="fx" type="text" id="c'+i+'" placeholder="Kommentar oder Änderung"></div></div>'+(uk(t[5])?'':hn(t[5]))+'</div>'}).join("");
if(SK.length)$("K").innerHTML='<p class="g">🗑️ Nicht angelegt, Reminder wird gelöscht ('+SK.length+'): '+SK.join(" · ")+'</p>';
window.rl=function(i){var e=$("dr"+i),v=$("d"+i).value;if(!e)return;if(!v){e.textContent="";return}var n=new Date(),z=new Date(n.getFullYear(),n.getMonth(),n.getDate()),d=Math.round((new Date(v+"T12:00")-z)/864e5-.5);e.textContent="("+(d==0?"heute":d==1?"morgen":d==2?"übermorgen":d==-1?"gestern":W[new Date(v+"T12:00").getDay()])+")"};
T.forEach(function(t,i){if(MD=="todo")rl(i)});
window.tg=function(i,v){on[i]=v?1:0;$("r"+i).classList.toggle("off",!v);if(sb(T[i]))sy();calc()};
window.all=function(v){T.forEach(function(t,i){tg(i,v);$("r"+i).querySelector("input").checked=v})};
function mn(v){var m=/^(?:(\d+)h)?(?:(\d+)m)?$/.exec(v||"");return m?(+m[1]||0)*60+(+m[2]||0):0}
function fm(m){return m>=60?Math.floor(m/60)+"h"+(m%60?" "+m%60+"m":""):m+"m"}
var BG={P1:60,P2:90,P3:120,P4:90};
function fd(m){return m<=0?"–":m>=60?Math.floor(m/60)+"h"+(m%60?m%60+"m":""):m+"m"}
window.sy=function(){if(MD!="todo")return;var p=-1,s={};T.forEach(function(t,i){if(!sb(t)){p=i}else if(p>=0){s[p]=(s[p]||0)+(on[i]?mn($("u"+i).value):0)}});for(var k in s){var e=$("u"+k);if(!e)continue;var v=fd(s[k]);if(![].some.call(e.options,function(o){return o.value==v})){var o=document.createElement("option");o.value=v;o.textContent=v;e.appendChild(o)}e.value=v}};
T.forEach(function(t,i){var e=sb(t)&&$("u"+i);if(e)e.addEventListener("change",function(){sy();calc()})});
window.calc=function(){var n=0,by={},w=[],p=-1;T.forEach(function(t,i){if(!sb(t))p=i;if(!on[i])return;n++;var d=$("d"+i);if(!d||!d.value)return;var q=$("q"+i).value,m=mn($("u"+i).value);if(sb(t)&&p>=0){var pd=$("d"+p);if(pd&&pd.value==d.value&&on[p])return;if(pd&&pd.value&&on[p]){var pq=$("q"+p).value;by[pd.value][pq]=(by[pd.value][pq]||0)-m}}by[d.value]=by[d.value]||{};by[d.value][q]=(by[d.value][q]||0)+m});
for(var d in by)for(var q in BG)if(by[d][q]>BG[q])w.push('<br>'+lab(d)+' · '+q+': '+fm(by[d][q])+' von '+fm(BG[q]));
$("hd").innerHTML=n+NA+' · <a href="#" onclick="all(1);return false">alle</a> / <a href="#" onclick="all(0);return false">keine</a>';
$("W").innerHTML=w.length?'<div class="wn"><b>⚠️ Tagesbudget überschritten</b>Zeit pro Priorität, nur diese Tasks:'+w.join("")+'</div>':"";
$("S").textContent=DL?"🗑️ "+DL+" Reminders werden gelöscht":""};
sy();calc();
window.go=function(m){var l=T.map(function(t,i){var n=i+1+": ",id=t[6]?t[6]+" | ":"",c=$("c"+i).value.trim(),k=c?" | Kommentar: "+c:"";if(!on[i])return n+id+t[0]+" | nicht übernehmen";
if(MD=="cal"){var x=t[7];return n+id+t[0]+" → "+$("n"+i).value.trim()+(x?" | "+x.a+(x.von?": "+x.von:"")+(x.nach?" → "+x.nach:""):"")+k}if(MD=="meal")return n+id+t[0]+" → "+$("n"+i).value+k;
var j=$("j"+i);return n+id+t[0]+(MD=="dur"?"":" | "+$("q"+i).value+" | "+($("d"+i).value||"ohne"))+" | "+$("u"+i).value+(j?" | Projekt: "+j.value:"")+ls(i)+(t[11]?" | Status: "+t[11]:"")+k}),g=$("gc").value.trim();
sendPrompt((m?(window.VERB||"Anlegen"):"Verbessern")+" mit folgenden Einstellungen:\n"+l.join("\n")+(g?"\nKommentar für alle: "+g:""))};
})();
