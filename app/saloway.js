/* SaloWay — сборка для Google Apps Script. Данных не содержит: они читаются из папки Google Drive. */
(function(){var d=document;var l=d.createElement('link');l.rel='stylesheet';l.href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=swap";d.head.appendChild(l);var s=d.createElement('style');s.textContent="\n:root{color-scheme:light dark;\n--bg:light-dark(#f2f6fc,#0b1220);--card:light-dark(#fff,#121b2b);--col:light-dark(#e8f0fb,#0f1828);--ink:light-dark(#0f1b2d,#e6edf7);--mut:light-dark(#4a5a70,#a9b7cb);--line:light-dark(#d3deec,#2a3a56);\n--teal:light-dark(#0c73fe,#4d9bff);--tealtx:light-dark(#0752b8,#8fbcff);--acc:light-dark(#0a5fd6,#2f7fff);--tealbg:light-dark(#e3eeff,#132849);--sb:#0a5fd6;--sb2:rgba(255,255,255,.16);--sbink:#fff;--sbmut:rgba(255,255,255,.9);\n--pain:light-dark(#c42a1f,#ff8f84);--painbg:light-dark(#fdeceb,#3b1d1b);--joy:light-dark(#0b7a44,#5fe0a6);--joybg:light-dark(#e3f6ec,#12301f);\n--obs:light-dark(#a84f00,#ffb26e);--obsbg:light-dark(#fff1e3,#35261a);--need:light-dark(#08718a,#6fdcf3);--needbg:light-dark(#e1f6fb,#10303a);\n--act:light-dark(#46566c,#b8c4d6);--actbg:light-dark(#edf1f7,#1c2638);--tp:light-dark(#5141d6,#b6abff);--tpbg:light-dark(#efedff,#24204a);\n--sh:0 1px 2px rgba(12,40,90,.06),0 6px 18px rgba(12,40,90,.06);--lw:150px}\n:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}\n*{box-sizing:border-box;min-width:0}\nhtml,body{margin:0}\nbody{background:var(--sb);color:var(--ink);font:15px/1.45 Geist,system-ui,sans-serif;overflow-x:clip}\nbutton,input,select,textarea{font:inherit;color:inherit}\nbutton{cursor:pointer}\n:focus-visible{outline:2px solid var(--teal);outline-offset:2px}\n.ic{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none}\n.icf{width:18px;height:18px;fill:currentColor;flex:none}\n.illo{display:block;flex:none}\n.mut{color:var(--mut)}.sm{font-size:13px}.nw{white-space:nowrap}\n.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n\n/* оболочка */\n.app{display:grid;grid-template-columns:252px minmax(0,1fr);min-height:100vh}\n.sb{background:var(--sb);color:var(--sbink);padding:18px 14px;display:flex;flex-direction:column;gap:2px;position:sticky;top:0;height:100vh;overflow:auto}\n.brand{display:flex;gap:10px;align-items:center;padding:2px 6px 16px}\n.brand .logo{width:36px;height:36px;border-radius:10px;background:#fff;display:grid;place-items:center;color:#0c73fe}\n.brand b{display:block;font-size:16px}.brand small{color:var(--sbmut);font-size:13px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:170px}\n.sbh{font-size:13px;color:var(--sbmut);padding:14px 8px 6px;font-weight:400}\n.nv{display:flex;flex-direction:column;gap:2px}\n.nv a,.nv button{display:flex;gap:10px;align-items:center;padding:9px 10px;border-radius:10px;color:var(--sbink);text-decoration:none;border:0;background:none;text-align:start;font-size:14px;min-height:40px}\n.nv a span,.nv button span{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.nv a:hover,.nv button:hover{background:var(--sb2)}\n.nv a[aria-current],.nv button[aria-pressed=true]{background:#fff;color:#0c73fe;font-weight:500}\n.nv a[aria-current] .ic{color:#0c73fe}\n.nv em{font-style:normal;font-size:12px;background:rgba(255,255,255,.18);border-radius:6px;padding:1px 7px;color:#fff}\n.nv a[aria-current] em,.nv button[aria-pressed=true] em{background:#e3eeff;color:#0c73fe}\n.sdot{box-shadow:0 0 0 2px rgba(255,255,255,.6)}\n.sdot{width:9px;height:9px;border-radius:50%;flex:none;margin:0 4px}\n.sbf{margin-top:auto;padding-top:16px;display:flex;flex-direction:column;gap:10px}\n.stc{background:var(--sb2);border-radius:12px;padding:12px;font-size:13px;position:relative;overflow:hidden}\n.stc b{display:block;font-weight:500}.stc span{color:var(--sbmut);font-size:13px}\n.dsb{display:flex;gap:10px;align-items:center;width:100%;border:0;border-radius:12px;background:var(--sb2);color:#fff;padding:10px 12px;text-align:start;min-height:48px}\n.dsb:hover{background:rgba(255,255,255,.24)}.dsb:disabled{opacity:.6}\n.dsb span{flex:1;display:flex;flex-direction:column}.dsb b{font-weight:500;font-size:14px}.dsb small{font-size:12.5px;color:var(--sbmut)}\n.dsb em{font-style:normal;font-size:12px;background:#fff;color:#0a5fd6;border-radius:6px;padding:1px 7px;font-weight:600}\nbody.ro :is([data-act=add],[data-act=dsync],[data-act=synth],[data-act=opps],[data-act=persona],[data-act=runq],[data-act=reex],[data-act=deliv],[data-act=addo],[data-act=delo],[data-act=edf],[data-act=edp],[data-act=addf],[data-act=delf],[data-act=delpet],[data-act=addpet],[data-act=clsone],[data-act=cls],[data-act=clsall],[data-act=wipe],[data-act=delp],[data-act=txadd],[data-act=txdel],[data-act=txreset],[data-act=adds],[data-act=dels],[data-act=mv],[data-act=defs],[data-act=keepiv],[data-act=ren],[data-act=dcheck]),body.ro #ren,body.ro .ibe{display:none!important}\nbody.ro :is(.wrap input:not([type=search]):not([type=checkbox]),.wrap textarea,.wrap select:not(#ivsp)){pointer-events:none;background:transparent;border-color:transparent;resize:none}\nbody.gas :is([data-act=add],[data-act=runq],[data-act=reex],[data-act=synth],[data-act=persona],[data-act=opps],[data-act=clsone],[data-act=cls],[data-act=clsall],[data-act=dsync],[data-act=dcheck],[data-act=wipe],[data-act=txadd],[data-act=txreset],[data-act=txdel],[data-act=keepiv],[data-act=imp],[data-act=addtext]),body.gas .dsb{display:none!important}\n.paws{display:flex;flex-wrap:wrap;gap:3px;margin-top:8px}.paws .icf{width:14px;height:14px;opacity:.28}.paws .icf.on{opacity:1}\n.stc i{position:absolute;left:12px;bottom:8px;height:3px;border-radius:2px;background:#fff;max-width:calc(100% - 24px)}\n.main{background:var(--bg);margin:8px 8px 8px 0;border-radius:20px;display:flex;flex-direction:column;min-height:calc(100vh - 16px)}\n.topb{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 24px;border-bottom:1px solid var(--line);flex-wrap:wrap}\n.crumbs{display:flex;gap:8px;align-items:center;font-size:14px}\n.cdot{width:16px;height:16px;border-radius:5px;background:var(--teal)}\n.tr{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.srch{display:flex;gap:8px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:0 10px;min-height:40px;color:var(--mut)}\n.srch input{border:0;background:none;outline:0;width:220px;font-size:14px;color:var(--ink)}\n.btn{display:inline-flex;gap:6px;align-items:center;border:1px solid var(--line);background:var(--card);border-radius:10px;padding:8px 14px;min-height:40px;font-size:14px;color:var(--ink);text-decoration:none;box-shadow:0 1px 1px rgba(0,0,0,.03)}\n.btn .ic{width:16px;height:16px}\n.btn.pri{background:var(--acc);border-color:var(--acc);color:#fff;font-weight:500}\n.btn:disabled{opacity:.5;cursor:default}\n.ph{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;padding:20px 24px 6px;flex-wrap:wrap}\n.ph h1{font-size:clamp(24px,2.6vw,32px);line-height:1.15;margin:0;font-weight:600;letter-spacing:-.01em}\n.ph p{margin:6px 0 0;color:var(--mut);max-width:760px}\n.phr{display:flex;gap:10px;align-items:center}\n.avs{display:inline-flex}.avs .av+.av{margin-inline-start:-7px}\n.av{width:26px;height:26px;border-radius:50%;display:inline-grid;place-items:center;color:#fff;font-size:11px;font-weight:600;border:2px solid var(--card);flex:none}\n.av.more{background:var(--actbg);color:var(--act)}\n#view{flex:1;min-width:0}\n@media(max-width:900px){.app{grid-template-columns:minmax(0,1fr)}.sb{position:static;height:auto;flex-direction:row;overflow-x:auto;padding:10px;gap:4px}.brand,.sbh,.seg2,.stc{display:none}.nv{flex-direction:row}.sbf{margin:0;padding:0}.main{margin:0;border-radius:0}.srch input{width:140px}:root{--lw:120px}.nv span,.nv em{display:none}.nv a,.nv button{padding:9px}}\n\n/* баннер, тулбар, фильтры */\n.syn{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:14px 24px 0;padding:10px 14px;border-radius:12px;background:var(--tealbg);font-size:14px}\n.syn>.ic{color:var(--teal)}.syn .grow{flex:1 1 240px}\n.tb{display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 24px}\n.tbl,.tbr{display:flex;gap:6px;flex-wrap:wrap;align-items:center}\n.fchip{display:inline-flex;align-items:center;gap:4px;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:4px 4px 4px 12px;font-size:13px}\n.fchip.plain{padding:6px 12px}\n.fchip button{border:0;background:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;color:var(--mut)}\n.fchip button:hover{background:var(--actbg)}.fchip .ic{width:14px;height:14px}\n.tbtn{display:inline-flex;gap:6px;align-items:center;border:0;background:none;border-radius:10px;padding:8px 12px;min-height:40px;font-size:14px}\n.tbtn:hover,.tbtn[aria-pressed=true]{background:var(--card);box-shadow:var(--sh)}\n.tbtn em{font-style:normal;background:var(--acc);color:#fff;border-radius:6px;font-size:12px;padding:0 6px}\n.fp{margin:0 24px 10px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:6px 14px;box-shadow:var(--sh)}\n.fr2{display:grid;grid-template-columns:120px minmax(0,1fr);gap:10px;align-items:center;padding:8px 0}\n.fr2+.fr2{border-top:1px solid var(--line)}\n.fl{font-size:13px;color:var(--mut);font-weight:500}\n@media(max-width:600px){.fr2{grid-template-columns:minmax(0,1fr)}}\nselect,input,textarea{border:1px solid var(--line);background:var(--card);border-radius:9px;padding:7px 10px;font-size:14px}\ninput[type=search]{font-size:16px}\n.chip{display:inline-flex;gap:6px;align-items:center;border:1px solid var(--line);background:var(--card);border-radius:999px;padding:6px 12px;min-height:36px;font-size:13px}\n.chip[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}\n.chk{display:inline-flex;gap:6px;align-items:center;font-size:14px;padding:4px 6px}\n.empty2{margin:40px 24px;padding:40px;text-align:center;background:var(--card);border-radius:18px;border:1px dashed var(--line)}\n.empty2 h2{margin:0 0 6px}\n.empty2 .illo{margin:0 auto 12px}\n\n/* доска */\n.hint{margin:0 24px 8px;font-size:14px;color:var(--mut)}\n.board{overflow:auto;padding:0 24px 24px 0;margin-left:24px;max-height:calc(100vh - 230px)}\n.bgrid{display:grid;column-gap:12px;min-width:max-content;position:relative}\n.lab{position:sticky;left:0;z-index:4;background:var(--bg);padding:10px 12px 10px 0;margin-right:-12px;font-size:14px;font-weight:500;display:flex;flex-direction:column;gap:6px;border-right:1px solid var(--line);box-shadow:8px 0 12px -10px rgba(12,40,90,.35)}\n.lab.corner{z-index:6;border-right-color:transparent;box-shadow:none}\n.lab.corner{top:0;background:var(--bg)}\n.lt{height:28px}\n.lab.hid{padding:6px 10px 6px 0}\n.lt{display:flex;gap:6px;align-items:center;border:0;background:none;padding:4px 0;font-weight:500;font-size:14px;text-align:start;width:100%}\n.lt .ic{width:15px;height:15px;color:var(--mut)}\n.lt em{font-style:normal;font-weight:500;color:var(--mut);margin-inline-start:auto;font-size:12px}\n.axis{display:block}\n.axis text{font-size:11px;fill:var(--mut)}\n.face circle:not(.fe){fill:var(--card);stroke:var(--mut);stroke-width:1.2}\n.face .fe{fill:var(--mut);stroke:none}\n.face path.ear{fill:light-dark(#f6c999,#7a5534);stroke:var(--mut);stroke-width:1}\n.face path{fill:none;stroke:var(--mut);stroke-width:1.3;stroke-linecap:round}\n.phc{padding:0 0 10px;position:sticky;top:0;z-index:3;background:var(--bg)}\n.phb{background:var(--card);border-radius:12px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;box-shadow:var(--sh);font-size:14px}\n.phb b{font-weight:500}\n.phb.first{background:var(--tealbg)}\n.phb span{font-size:13px;color:var(--mut)}\n.cc{background:var(--col);padding:6px 10px}\n.cc.first{border-radius:14px 14px 0 0;padding-top:10px}\n.cc.last{border-radius:0 0 14px 14px;padding-bottom:12px}\n.cc.thin{padding-block:3px}\n.cc.emo{height:272px}\n.cc.on{box-shadow:inset 2px 0 var(--teal),inset -2px 0 var(--teal);background:light-dark(#f5f9ff,#13203a)}\n.cc.first.on{box-shadow:inset 2px 0 var(--teal),inset -2px 0 var(--teal),inset 0 2px var(--teal)}\n.cc.last.on{box-shadow:inset 2px 0 var(--teal),inset -2px 0 var(--teal),inset 0 -2px var(--teal)}\n.stb{width:100%;display:flex;gap:8px;align-items:center;border:1px solid var(--line);background:var(--card);border-radius:10px;padding:8px 10px;font-size:14px;font-weight:500;color:var(--ink);text-align:start;line-height:1.25;min-height:44px}\n.stb:hover{border-color:var(--teal)}\n.stb[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:#fff}\n.stn{flex:1}.se{font-size:12px;font-weight:600;color:var(--mut)}.stb[aria-pressed=true] .se{color:#fff}\n.sn{width:22px;height:22px;border-radius:7px;background:var(--tealbg);color:var(--tealtx);display:grid;place-items:center;font-size:12px;font-weight:600;flex:none}\n.stb[aria-pressed=true] .sn{background:rgba(255,255,255,.2);color:#fff}\n.kc{background:var(--card);border-radius:12px;padding:10px 12px;box-shadow:var(--sh)}\n.kt{font-size:13px;font-weight:500}\n.kr{display:flex;justify-content:space-between;align-items:flex-end;margin:4px 0 8px}\n.kr b{font-size:28px;font-weight:600;letter-spacing:-.02em;line-height:1}\n.neg{color:var(--pain)}.pos{color:var(--joy)}\n.hist{width:90px;height:36px}\n.kf{display:flex;justify-content:space-between;align-items:center;gap:6px;border-top:1px solid var(--line);padding-top:8px}\n.cell{display:flex;flex-direction:column;gap:8px}\n.cd{display:flex;flex-direction:column;gap:6px;width:100%;text-align:start;border:1px solid var(--line);background:var(--card);border-radius:12px;padding:10px 11px;font-size:14px;line-height:1.4;box-shadow:var(--sh)}\n.cd:hover{border-color:var(--teal)}\n.ct{display:flex;gap:8px;align-items:flex-start;font-weight:400}\n.dot{width:9px;height:9px;border-radius:50%;flex:none;margin-top:4px}\n.dot.pain{background:#e5372b}.dot.joy{background:#12a05a}\n.cd:hover .dot{transform:scale(1.25)}.dot{transition:transform .15s}.dot.obs{background:#f07800}.dot.need{background:#0ea5c6}.dot.act{background:#7d8ba0}.dot.tp{background:#6d5dfc}\n.ring{width:14px;height:14px;border-radius:50%;border:1.6px solid var(--mut);flex:none;margin-top:1px}\n.cd q{display:block;color:var(--mut);font-size:13px;quotes:\"«\" \"»\";padding-inline-start:17px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n.cd .sub{color:var(--mut);font-size:12.5px;padding-inline-start:22px}\n.cf{display:flex;align-items:center;gap:6px;margin-top:2px}\n.fq{font-size:13px;color:var(--mut);margin-inline-start:auto}\n.pill{display:inline-flex;gap:4px;align-items:center;border-radius:6px;padding:2px 8px;font-size:12.5px;font-weight:500;white-space:nowrap}\n.pill .ic{width:13px;height:13px}\n.pill.pain{background:var(--painbg);color:var(--pain)}.pill.joy{background:var(--joybg);color:var(--joy)}.pill.obs{background:var(--obsbg);color:var(--obs)}.pill.need{background:var(--needbg);color:var(--need)}.pill.act{background:var(--actbg);color:var(--act)}.pill.tp{background:var(--tpbg);color:var(--tp)}\n.pill.teal{background:var(--acc);color:#fff}.pill.ghost{background:var(--actbg);color:var(--act)}\n.more{border:0;background:none;color:var(--tealtx);font-size:13px;padding:2px 0;text-align:start;font-weight:500}\n.empty{color:var(--mut);font-size:13px;opacity:.6}\n.emoov{position:relative;z-index:2;pointer-events:none;align-self:start;margin-top:44px}\n.emoov svg{display:block;overflow:visible}\n.gl{stroke:var(--line);stroke-dasharray:3 5}.gl0{stroke:var(--mut);opacity:.35}\n.band{fill:var(--teal);opacity:.08}\n.ed{fill:var(--teal);stroke:var(--card);stroke-width:3}\n.edb{fill:var(--card);stroke:var(--teal);stroke-width:2}\n.edp{fill:var(--teal)}\n.evl{font-size:12px;font-weight:600;fill:var(--ink);text-anchor:middle}\n.ovl{font-size:11px;font-weight:500}\n\n/* обзор */\n.ov{padding:6px 24px 28px;display:flex;flex-direction:column;gap:16px}\n.kg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}\n@media(max-width:1100px){.kg{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.kcard{background:var(--card);border-radius:18px;padding:16px 18px;box-shadow:var(--sh);display:flex;flex-direction:column;gap:2px;min-height:170px;position:relative}\n.kh{display:flex;justify-content:space-between;align-items:center;font-size:14px;margin-bottom:8px}\n.kh .ic{width:34px;height:34px;padding:8px;border-radius:50%;background:var(--bg);color:var(--mut)}\n.kcard>b{font-size:38px;font-weight:600;letter-spacing:-.03em;line-height:1.05}\n.kcard>b.small{font-size:22px;line-height:1.2;letter-spacing:-.01em}\n.deco{width:100%;height:44px;margin-top:auto;padding-top:10px}\n.og{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:14px}\n@media(max-width:1100px){.og{grid-template-columns:minmax(0,1fr)}}\n.panel{background:var(--card);border-radius:18px;padding:18px;box-shadow:var(--sh)}\n.pt{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;margin-bottom:12px;flex-wrap:wrap}\n.pt h2{margin:0;font-size:18px;font-weight:600}.pt p{margin:2px 0 0}\n.col{display:flex;flex-direction:column;gap:14px}\n.ejh,.ejr{display:grid;grid-template-columns:minmax(0,230px) minmax(0,1.3fr) 52px minmax(0,1fr);gap:14px;align-items:center}\n.ejh{padding:0 10px 6px;font-size:13px}\n.ejax{display:flex;justify-content:space-between;color:var(--mut)}\n.ejp{font-size:13px;color:var(--mut);padding:12px 10px 4px;border-top:1px solid var(--line);margin-top:4px}\n.ejp:first-of-type{border-top:0}\n.ejr{width:100%;text-align:start;border:0;background:none;padding:8px 10px;border-radius:10px;font-size:14px;min-height:48px}\n.ejr:hover{background:var(--bg)}\n.ejn{display:flex;gap:8px;align-items:center}\n.ejt{position:relative;height:30px;border-radius:8px;background:linear-gradient(90deg,light-dark(#fdf1f0,#2a1a1a) 0 50%,light-dark(#eef8f2,#142a1f) 50% 100%)}\n.ej0{position:absolute;left:50%;top:-3px;bottom:-3px;width:1.5px;background:var(--mut);opacity:.6}\n.ejb{position:absolute;top:9px;height:12px;border-radius:6px}\n.ejb.n{background:light-dark(#e5574d,#ff8278)}.ejb.p{background:light-dark(#1f9d63,#55d79c)}\n.ejd{position:absolute;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;border:2px solid var(--card);color:#fff;font-size:9.5px;font-weight:600;display:grid;place-items:center}\n.ejv{font-size:16px;font-weight:600;text-align:end}\n.ejr2{font-size:13.5px;line-height:1.35;display:grid;grid-template-columns:72px minmax(0,1fr);gap:8px;align-items:start}\n.ejr2 .pill{justify-content:center}\n@media(max-width:900px){.ejh{display:none}.ejr{grid-template-columns:minmax(0,1fr) 52px}.ejn{grid-column:1/-1}.ejt{grid-column:1}.ejv{grid-column:2;grid-row:2}.ejr2{grid-column:1/-1}}\n.ibp{font-size:13px;color:var(--mut);margin:18px 0 8px}\n.ibp:first-child{margin-top:0}\n.ibs{background:var(--col);border-radius:16px;padding:12px;margin-bottom:12px}\n.ibh{display:flex;gap:10px;align-items:center;padding:2px 2px 12px}\n.ibt{flex:1;display:flex;flex-direction:column}\n.ibt b{font-weight:500;font-size:15px}\n.ibg{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px}\n.idc{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;box-shadow:var(--sh)}\n.idc textarea{border:1px solid transparent;background:none;resize:vertical;width:100%;padding:4px 6px;margin:0 -6px;font-size:14px;line-height:1.4}\n.idc textarea:hover,.idc textarea:focus{border-color:var(--line);background:var(--bg)}\n.idt{font-size:15px!important;font-weight:500}\n.idh{margin:0;font-size:13.5px;color:var(--tealtx)}\n.idp{display:flex;flex-wrap:wrap;gap:4px;align-items:center}\n.idp .mut{width:100%}\n.idf{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:8px}\n.idf select{font-size:13px;max-width:200px}\n.ibe{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin-top:6px}\n.ibe .mut{margin-right:6px}\n.dmw{display:grid;gap:10px}\n.dm{width:100%;height:auto;display:block}\n.dl{font-size:12px;fill:var(--mut)}.dv{font-size:12px;font-weight:600}\n.dleg{display:flex;flex-wrap:wrap;gap:4px 14px;margin:0;padding:0;list-style:none;font-size:13px;color:var(--mut)}\n.dleg b{color:var(--ink);font-weight:500}\n.hbl{display:flex;flex-direction:column;gap:14px}\n.hbr{font-size:14px}\n.hb{height:34px;border-radius:9px;margin-top:6px;background:repeating-linear-gradient(90deg,var(--line) 0 2px,transparent 2px 7px)}\n.hb i{display:flex;justify-content:flex-end;align-items:center;height:100%;border-radius:9px;padding-inline-end:6px}\n.hb b{background:rgba(255,255,255,.85);color:#14201d;font-size:12px;border-radius:6px;padding:2px 6px}\n.lst{display:flex;flex-direction:column;gap:6px}\n.lr{display:flex;gap:12px;align-items:center;border:1px solid var(--line);background:var(--card);border-radius:12px;padding:10px 12px;text-align:start;width:100%}\n.lr:hover{border-color:var(--teal)}\n.lr .ic{color:var(--mut);width:16px;height:16px}\n.lt2{flex:1;display:flex;flex-direction:column;gap:1px;font-size:14px}\n.lt2 b{font-weight:400}.lt2 small{color:var(--mut);font-size:13px}\n\n/* общие элементы других вкладок */\n.wrap{padding:12px 24px 28px}\n.two{display:grid;grid-template-columns:320px minmax(0,1fr);gap:18px;padding:12px 0 28px}\n@media(max-width:900px){.two{grid-template-columns:minmax(0,1fr)}}\n.two>div:last-child{background:var(--card);border-radius:18px;padding:18px;box-shadow:var(--sh)}\n.ivl{display:flex;flex-direction:column;gap:6px}\n.ivi{display:block;text-align:start;width:100%;border:1px solid var(--line);background:var(--card);border-radius:12px;padding:10px 12px;font-size:14px}\n.ivi[aria-current]{border-color:var(--teal);box-shadow:0 0 0 1px var(--teal)}\n.ivi b{display:block;font-weight:500}\n.badge{display:inline-block;font-size:12px;border-radius:6px;padding:1px 7px;background:var(--actbg);color:var(--act)}\n.badge.done{background:var(--joybg);color:var(--joy)}.badge.error{background:var(--painbg);color:var(--pain)}.badge.running{background:var(--tealbg);color:var(--tealtx)}\n.prof{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}\n.pl{display:inline-flex;border:1px solid var(--line);border-radius:14px;padding:3px 10px;font-size:13px;background:var(--card);margin:2px 4px 2px 0;text-align:start}\nbutton.pl:hover{border-color:var(--teal)}\n.fr{display:grid;grid-template-columns:150px 130px minmax(0,1fr) 92px 40px;gap:6px;align-items:start;padding:8px 0;border-top:1px solid var(--line)}\n.fr textarea{width:100%;min-height:40px;resize:vertical;font-size:14px}\n.fr input,.fr select{width:100%;font-size:13px}\n.fr .q{font-size:13px;color:var(--mut);grid-column:3/4}\n@media(max-width:700px){.fr{grid-template-columns:1fr 1fr}.fr textarea,.fr .q{grid-column:1/-1}}\n.ib{border:0;background:none;width:38px;height:38px;border-radius:8px;color:var(--mut);font-size:18px}\n.ib:hover{background:var(--actbg)}\n.tx{white-space:pre-wrap;font-size:13.5px;max-height:420px;overflow:auto;background:var(--bg);border-radius:12px;padding:12px}\nh2.sec{font-size:18px;margin:0 0 10px;font-weight:600}\n.frv{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-top:1px solid var(--line)}\n.frv .dot{margin-top:6px}\n.frb{flex:1;display:flex;flex-direction:column;gap:3px;font-size:14px}\n.frb b{font-weight:400}.frb q{color:var(--mut);font-size:13px;quotes:\"«\" \"»\"}\n.fred{background:var(--bg);border-radius:12px;padding:4px 10px 8px;margin:4px 0}\n.fred .fr{border-top:0}\n.petc{display:inline-flex;gap:6px;align-items:center;background:var(--tealbg);color:var(--tealtx);border-radius:10px;padding:6px 10px;font-size:13.5px;font-weight:500}\n.petc .ic{width:16px;height:16px}\n.pet{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 0;border-top:1px solid var(--line)}\n.pet input,.pet select{font-size:13px}.pet [data-pk=name]{width:120px}.pet [data-pk=breed]{width:150px}.pet [data-pk=kg]{width:84px}\n.pg{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px;padding:12px 0 28px}\n.pc{border-radius:18px;padding:18px;background:var(--card);box-shadow:var(--sh)}\n.pc h3{margin:0;font-size:18px;line-height:1.2;display:flex;gap:8px;align-items:center;font-weight:600}\n.pc h3 i{width:12px;height:12px;border-radius:50%;flex:none}\n.pspc{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--tealbg);color:var(--tealtx);flex:none}\n.pspc .ic{width:18px;height:18px}\n.pc ul{margin:4px 0 10px;padding-inline-start:18px;font-size:14px}\n.pc h4,.drw h4{margin:12px 0 4px;font-size:13px;color:var(--mut);font-weight:500}\n.spark{width:100%;height:60px;display:block}\n.seg{border-top:1px solid var(--line);padding:10px 0}\n.sbar{display:block;height:8px;border-radius:4px;background:repeating-linear-gradient(90deg,var(--line) 0 2px,transparent 2px 6px);margin-top:6px;overflow:hidden}\n.sbar i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#8cc2ff,#0c73fe)}\n.ol{display:flex;flex-direction:column;gap:10px;padding:12px 0 28px}\n.oc{border-radius:16px;padding:16px;display:grid;grid-template-columns:62px minmax(0,1fr) auto;gap:14px;align-items:start;background:var(--card);box-shadow:var(--sh)}\n.oc .sc2{font-size:24px;font-weight:600;text-align:center;line-height:1;background:var(--tealbg);color:var(--tealtx);border-radius:12px;padding:10px 0}\n.oc .sc2 small{display:block;font-size:10.5px;font-weight:500;margin-top:4px}\n.oc h3{margin:0 0 4px;font-size:17px}\n.oc .sel{display:flex;gap:6px;flex-wrap:wrap}\n.oc .sel label{font-size:12px;color:var(--mut);display:flex;flex-direction:column;gap:2px}\n@media(max-width:700px){.oc{grid-template-columns:52px minmax(0,1fr)}.oc .sel{grid-column:1/-1}}\n.stg{display:grid;grid-template-columns:36px minmax(0,.9fr) minmax(0,1fr) minmax(0,1.5fr) 132px;gap:8px;align-items:center;padding:6px 0;border-top:1px solid var(--line)}\n@media(max-width:800px){.stg{grid-template-columns:36px minmax(0,1fr)}.stg>*:nth-child(n+3){grid-column:2}}\n.fset{display:grid;gap:10px;max-width:760px;margin-bottom:24px}\n.fset label{display:flex;flex-direction:column;gap:4px;font-size:14px;font-weight:500}\n.txb{background:var(--card);border-radius:14px;padding:14px;margin-bottom:10px;max-width:1000px;box-shadow:var(--sh)}\n.txb h3{margin:0 0 6px;font-size:16px}\n.txr{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:4px 0}\n.txr [data-tf=name]{width:220px}.txr [data-tf=hint]{flex:1 1 260px}\n.fors{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:14px;margin:4px 0 6px}\n.note{font-size:13px;color:var(--mut);margin-top:8px}\n.tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}\n\n/* шторки и модальное окно */\n.drw{position:fixed;inset:0;display:none;z-index:30}\n.drw.on{display:block}\n.drw .sc{position:absolute;inset:0;background:rgba(8,24,56,.35)}\n.drw .pn{position:absolute;top:8px;right:8px;bottom:8px;width:min(540px,calc(100% - 16px));background:var(--card);border-radius:18px;overflow-y:auto;padding:22px;box-shadow:0 10px 40px rgba(0,0,0,.25)}\n.drw h3{font-size:22px;line-height:1.2;margin:4px 0 8px;font-weight:600}\n.x{float:right;border:0;background:var(--bg);border-radius:50%;font-size:22px;line-height:1;width:40px;height:40px}\n.ev2{border-top:1px solid var(--line);padding:12px 0}\n.drw .ev{border-top:1px solid var(--line);padding:12px 0}\n.drw .ev q{display:block;font-size:15px;quotes:\"«\" \"»\"}\n.drw .ev .who{font-size:13px;color:var(--mut);margin-top:4px}\n.drw .ev .who button{border:0;background:none;color:var(--tealtx);padding:0;font-size:13px}\n.dk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0}\n.dk div{background:var(--bg);border-radius:12px;padding:10px 12px}\n.dk b{display:block;font-size:22px;font-weight:600}.dk span{font-size:12px;color:var(--mut)}\n.modal .pn{left:50%;top:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);width:min(760px,96vw);max-height:90vh}\n.tabs{display:flex;gap:4px;flex-wrap:wrap;margin:10px 0 14px}\n.drop{border:2px dashed var(--line);border-radius:14px;padding:28px;text-align:center}\n.drop.ov2{border-color:var(--teal);background:var(--tealbg)}\n.res{display:flex;flex-direction:column;gap:6px;margin-top:10px;max-height:320px;overflow:auto}\n.res label{display:flex;gap:8px;align-items:flex-start;border:1px solid var(--line);border-radius:10px;padding:8px;font-size:14px}\n.toast{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);background:#0f1b2d;color:#fff;border-radius:12px;padding:10px 14px;display:none;gap:12px;align-items:center;z-index:40;font-size:14px;max-width:92vw}\n.toast.on{display:flex}\n.toast button{border:0;background:none;color:inherit;text-decoration:underline;font-weight:600}\n\n";d.head.appendChild(s);d.title='SaloWay';d.body.innerHTML="\n<div class=\"app\">\n <aside class=\"sb\" id=\"sb\"><div class=\"brand\"><span class=\"logo\"></span><div><b>SaloWay</b><small>Перелёт с питомцем</small></div></div></aside>\n <div class=\"main\">\n  <div class=\"topb\" id=\"top\"><div class=\"crumbs\"><b>Карта пути</b></div></div>\n  <div id=\"view\"><p class=\"mut\" style=\"padding:24px\">Собираем переноску и загружаем проект…</p></div>\n </div>\n</div>\n<div class=\"drw\" id=\"drw\"><div class=\"sc\" data-act=\"close\"></div><div class=\"pn\" id=\"drwp\"></div></div>\n<div class=\"drw modal\" id=\"mdl\"><div class=\"sc\" data-act=\"mclose\"></div><div class=\"pn\" id=\"mdlp\"></div></div>\n<div class=\"toast\" id=\"toast\"><span id=\"tmsg\"></span><button id=\"tbtn\" hidden></button></div>\n<span id=\"store\" hidden></span><span id=\"ttl\" hidden></span><span id=\"hsub\" hidden></span>\n";var j=d.createElement('script');j.type='application/json';j.id='seed';j.textContent="{\"v\": 2, \"stages\": [{\"id\": \"decide\", \"phase\": \"Решение и планирование\", \"name\": \"Решение лететь с питомцем\", \"desc\": \"Почему питомец летит с владельцем, альтернативы (передержка, наземная перевозка), первые страхи\"}, {\"id\": \"plan\", \"phase\": \"Решение и планирование\", \"name\": \"Правила и выбор перевозчика\", \"desc\": \"Где ищут правила перевозки, какие авиакомпании возят животных по маршруту, ограничения по породе, весу, стране\"}, {\"id\": \"search\", \"phase\": \"Поиск и покупка\", \"name\": \"Поиск и выбор рейса\", \"desc\": \"Где ищут билеты, по каким критериям выбирают рейс: пересадки, длительность, квота мест для животных, цена с опциями\"}, {\"id\": \"book\", \"phase\": \"Поиск и покупка\", \"name\": \"Покупка и оформление питомца\", \"desc\": \"Где покупают, как добавляют питомца, оплата перевозки, подтверждение места\"}, {\"id\": \"docs\", \"phase\": \"Подготовка\", \"name\": \"Ветеринарные документы\", \"desc\": \"Чип, прививки, анализ на титры, справки и их сроки, требования страны въезда\"}, {\"id\": \"prep\", \"phase\": \"Подготовка\", \"name\": \"Переноска и подготовка питомца\", \"desc\": \"Выбор и доработка переноски, кормление перед полётом\"}, {\"id\": \"airport\", \"phase\": \"В пути\", \"name\": \"Аэропорт: регистрация и сдача\", \"desc\": \"Ветконтроль на вылете, стойка регистрации, взвешивание, зона негабарита, посадка\"}, {\"id\": \"flight\", \"phase\": \"В пути\", \"name\": \"Полёт и пересадка\", \"desc\": \"Борт, экипаж, состояние питомца, пересадки и выгул\"}, {\"id\": \"arrival\", \"phase\": \"После прилёта\", \"name\": \"Прилёт\", \"desc\": \"Получение питомца, ветеринарный и пограничный контроль по прилёте\"}, {\"id\": \"after\", \"phase\": \"После прилёта\", \"name\": \"После поездки\", \"desc\": \"Впечатления, готовность лететь снова, советы новичкам\"}], \"interviews\": [], \"personas\": [], \"opps\": []}";d.body.appendChild(j);})();

{
/* ---------- константы ---------- */
const LY=[['goal','Цели и задачи'],['action','Действия'],['touchpoint','Точки контакта'],['thought','Мысли и сомнения'],['emo','Эмоции'],['pain','Боли'],['delight','Что радует'],['opp','Возможности']];
const LYN=Object.fromEntries(LY);
const FL=['goal','action','touchpoint','thought','pain','delight'];
const PC=['#ff6d00','#0ea5c6','#6d5dfc','#12a05a','#e0306f','#e89400'];
const DEF_STAGES0=[{"id": "decide", "phase": "Решение и планирование", "name": "Решение лететь с питомцем", "desc": "Почему питомец летит с владельцем, альтернативы (передержка, наземная перевозка), первые страхи"}, {"id": "plan", "phase": "Решение и планирование", "name": "Правила и выбор перевозчика", "desc": "Где ищут правила перевозки, какие авиакомпании возят животных по маршруту, ограничения по породе, весу, стране"}, {"id": "search", "phase": "Поиск и покупка", "name": "Поиск и выбор рейса", "desc": "Где ищут билеты, по каким критериям выбирают рейс: пересадки, длительность, квота мест для животных, цена с опциями"}, {"id": "book", "phase": "Поиск и покупка", "name": "Покупка и оформление питомца", "desc": "Где покупают, как добавляют питомца, оплата перевозки, подтверждение места"}, {"id": "docs", "phase": "Подготовка", "name": "Ветеринарные документы", "desc": "Чип, прививки, анализ на титры, справки и их сроки, требования страны въезда"}, {"id": "prep", "phase": "Подготовка", "name": "Переноска и подготовка питомца", "desc": "Выбор и доработка переноски, кормление перед полётом"}, {"id": "airport", "phase": "В пути", "name": "Аэропорт: регистрация и сдача", "desc": "Ветконтроль на вылете, стойка регистрации, взвешивание, зона негабарита, посадка"}, {"id": "flight", "phase": "В пути", "name": "Полёт и пересадка", "desc": "Борт, экипаж, состояние питомца, пересадки и выгул"}, {"id": "arrival", "phase": "После прилёта", "name": "Прилёт", "desc": "Получение питомца, ветеринарный и пограничный контроль по прилёте"}, {"id": "after", "phase": "После прилёта", "name": "После поездки", "desc": "Впечатления, готовность лететь снова, советы новичкам"}];
const PH0={"decide": "Решение и планирование", "plan": "Решение и планирование", "search": "Поиск и покупка", "book": "Поиск и покупка", "docs": "Подготовка", "prep": "Подготовка", "airport": "В пути", "flight": "В пути", "arrival": "После прилёта", "after": "После прилёта"};
const DEF_STAGES=DEF_STAGES0.map(s=>Object.assign({phase:PH0[s.id]||''},s));
const DRIVE_DEFAULT={url:'',id:''};
const DEF_TAX={"species": [{"id": "cat", "name": "Кошки", "hint": "домашние кошки любых пород"}, {"id": "dog", "name": "Собаки", "hint": "собаки любых пород и метисы"}, {"id": "other", "name": "Другие", "hint": "кролики, хорьки, грызуны, птицы, рептилии и другие животные"}], "dims": [{"id": "breed", "name": "Группа породы", "for": ["dog", "cat"], "opts": [{"id": "brachy", "name": "Брахицефалы", "hint": "короткомордые: мопсы, французские и английские бульдоги, пекинесы, ши-тцу, боксёры, бостон-терьеры; у кошек — персидские, экзотические, гималайские", "for": []}, {"id": "danger", "name": "Потенциально опасные породы", "hint": "питбультерьеры, стаффордширские терьеры, ротвейлеры и другие породы из перечней авиакомпаний и стран", "for": ["dog"]}, {"id": "std", "name": "Без особенностей", "hint": "остальные породы и метисы", "for": []}]}, {"id": "size", "name": "Весовая категория", "for": [], "byKg": true, "opts": [{"id": "s", "name": "До 8 кг", "hint": "обычно может лететь в салоне", "max": 8, "for": []}, {"id": "m", "name": "8–32 кг", "hint": "", "max": 32, "for": []}, {"id": "l", "name": "Больше 32 кг", "hint": "", "max": null, "for": []}]}, {"id": "carry", "name": "Как летит", "for": [], "opts": [{"id": "cabin", "name": "В салоне под сиденьем", "hint": "", "for": []}, {"id": "seat", "name": "На соседнем кресле", "hint": "", "for": []}, {"id": "hold", "name": "В багажном отсеке", "hint": "", "for": []}, {"id": "cargo", "name": "Карго", "hint": "отдельной отправкой, без пассажира", "for": []}]}, {"id": "route", "name": "Маршрут", "for": [], "opts": [{"id": "dom", "name": "Внутренний", "hint": "в пределах одной страны", "for": []}, {"id": "intl", "name": "Международный", "hint": "", "for": []}]}, {"id": "conn", "name": "Пересадки", "for": [], "opts": [{"id": "direct", "name": "Прямой рейс", "hint": "", "for": []}, {"id": "transfer", "name": "С пересадкой", "hint": "", "for": []}]}]};

/* ---------- состояние ---------- */
let S=fresh(); // настройки, персоны, возможности, темы
let IV=new Map(); // интервью
let TX=new Map(); // тексты
let demo=false;
const ui={sel:{k:'all'},pf:{},ov:'personas',q:'',ivq:'',ivsp:'',min:1,hide:{},exp:new Set(),iv:null,busy:false,qmsg:''};
try{Object.assign(ui,JSON.parse(localStorage.getItem('cjmui')||'{}'));ui.exp=new Set();ui.busy=false}catch(e){}
function saveUI(){try{localStorage.setItem('cjmui',JSON.stringify({sel:ui.sel,pf:ui.pf,ov:ui.ov,all:ui.all,min:ui.min,hide:ui.hide,iv:ui.iv}))}catch(e){}}
function fresh(){return{drive:{url:DRIVE_DEFAULT.url,id:DRIVE_DEFAULT.id,last:0},scenario:'Авиаперелёт с питомцем',product:'Онлайн-сервис поиска и покупки авиабилетов',stages:structuredClone(DEF_STAGES),tax:structuredClone(DEF_TAX),personas:[],opps:[],themeMap:{},syncAt:0,v:1}}

/* ---------- утилиты ---------- */
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
const plural=(n,a,b,c)=>{const m=n%10,h=n%100;return n+' '+(m==1&&h!=11?a:m>=2&&m<=4&&(h<10||h>=20)?b:c)};
const stName=id=>(S.stages.find(s=>s.id===id)||{}).name||id;
let tT;
function toast(msg,btn,fn,ms=6000){$('#tmsg').textContent=msg;const b=$('#tbtn');b.hidden=!btn;b.textContent=btn||'';b.onclick=()=>{fn&&fn();$('#toast').classList.remove('on')};$('#toast').classList.add('on');clearTimeout(tT);tT=setTimeout(()=>$('#toast').classList.remove('on'),ms)}

/* ---------- хранилище ---------- */
const st={mode:'mem',db:null,base:'',txp:'/lists/texts',priv:'',ro:false,owner:true,gas:null,rev:null,quiet:false,pend:new Map(),run:new Set()};
const isGas=()=>!!(window.google&&google.script&&google.script.run);
const gasCall=(fn,...a)=>new Promise((res,rej)=>google.script.run.withSuccessHandler(res).withFailureHandler(rej)[fn](...a));
function gasPack(){return{v:1,app:'saloway',savedAt:new Date().toISOString(),S:clean(S),interviews:[...IV.values()].map(clean),texts:Object.fromEntries(TX)}}
window.__salowayPack=()=>JSON.stringify(gasPack());
let gasT=null;
function gasDirty(){if(st.quiet||st.ro)return;clearTimeout(gasT);gasT=setTimeout(gasSave,1500)}
async function gasSave(){if(st.saving){gasDirty();return}st.saving=true;try{const r=await gasCall('saveData',JSON.stringify(gasPack()),st.rev);st.rev=r.rev}catch(e){const m=String(e&&e.message||e);toast(m.includes('CONFLICT')?'Карту только что обновили. Обновите страницу, чтобы не потерять свежие данные':m.includes('READ_ONLY')?'У вас доступ только для просмотра':'Не сохранилось: '+m)}finally{st.saving=false}}
const withTO=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);
async function initStore(){
 if(isGas()){
  try{const r=await gasCall('getData');st.gas=r;st.rev=r.rev;st.ro=!r.canEdit;st.owner=!!r.canEdit;st.mode='gas'}
  catch(e){st.gasErr=String(e&&e.message||e);st.mode='mem';st.ro=true}
  document.body.classList.add('gas');
  $('#store').textContent='Общая карта из папки Google Drive';
  return;
 }
 try{
  if(window.claude&&claude.use){
   const [db,user]=await withTO(Promise.all([claude.use('db'),claude.use('user')]),15000)||[];
   if(db&&user){const id=await withTO(user.id(),10000);if(id){st.db=db;st.base='project';st.txp='transcripts';st.priv='data/users/'+id;st.mode='db';const ow=await withTO(user.isOwner(),10000);st.owner=ow!==false;st.ro=!st.owner}}
  }
 }catch(e){}
 if(st.mode!=='db'){try{localStorage.setItem('cjm-t','1');st.mode='ls'}catch(e){st.mode='mem'}}
 $('#store').textContent={db:'Общая карта проекта',ls:'Хранилище недоступно: данные только в этом браузере',mem:'Хранилище недоступно: данные пропадут при закрытии'}[st.mode];
}
function lsAll(prefix){const out=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('cjm:'+prefix))out.push(JSON.parse(localStorage.getItem(k)))}}catch(e){}return out}
async function load(){
 if(st.mode==='gas'){
  S.seeded=true;
  if(st.gas&&st.gas.data){try{const D=JSON.parse(st.gas.data);S=Object.assign(fresh(),D.S||{});S.seeded=true;(D.interviews||[]).forEach(v=>IV.set(v.id,v));for(const k in (D.texts||{}))TX.set(k,D.texts[k])}catch(e){toast('Файл данных повреждён: '+e.message)}}
  return;
 }
 if(st.mode==='db'){
  const to=setTimeout(()=>toast('Хранилище отвечает медленно…'),10000);
  try{
   const [s,ivs]=await Promise.all([st.db.doc(st.base+'/state').get(),st.db.collection(st.base+'/lists/interviews').get()]);
   if(s.exists)S=Object.assign(fresh(),structuredClone(s.data()));
   ivs.docs.forEach(d=>{const v=structuredClone(d.data());IV.set(v.id,v)});
   if(!s.exists&&!ivs.docs.length&&st.owner&&st.priv){
    // первый запуск общей карты: переносим проект из личного хранилища владельца
    const [ps,pi,pt]=await Promise.all([st.db.doc(st.priv+'/state').get(),st.db.collection(st.priv+'/lists/interviews').get(),st.db.collection(st.priv+'/lists/texts').get()]);
    if(ps.exists||pi.docs.length){
     if(ps.exists)S=Object.assign(fresh(),structuredClone(ps.data()));
     pi.docs.forEach(d=>{const v=structuredClone(d.data());IV.set(v.id,v)});
     const parts={};pt.docs.forEach(d=>{const v=d.data();(parts[v.iid]=parts[v.iid]||[])[v.k]=v.t});
     for(const k in parts)TX.set(k,parts[k].join(''));
     put(st.base+'/state',S);for(const v of IV.values())put(st.base+'/lists/interviews/'+v.id,v);for(const [k,t] of TX)saveTX(k,t);
     st.moved=true;
    }
   }
   if(!st.moved&&st.owner){
    try{const txs=await st.db.collection(st.txp).get();const parts={};txs.docs.forEach(d=>{const v=d.data();(parts[v.iid]=parts[v.iid]||[])[v.k]=v.t});for(const k in parts)TX.set(k,parts[k].join(''))}catch(e){}
   }
   clearTimeout(to);
  }catch(e){clearTimeout(to);toast('Не удалось загрузить проект: '+(e.message||e.code||e))}
 }else if(st.mode==='ls'){
  const s=lsAll('state')[0];if(s)S=Object.assign(fresh(),s);
  lsAll('iv/').forEach(v=>IV.set(v.id,v));
  lsAll('tx/').forEach(v=>TX.set(v.iid,(TX.get(v.iid)||'')+v.t));
 }
}
const clean=o=>JSON.parse(JSON.stringify(o));
function put(path,obj){
 if(demo||st.ro)return;
 if(st.mode==='gas'){gasDirty();return}
 st.pend.set(path,clean(obj));
 if(!st.run.has(path))flush(path);
}
async function flush(path){
 st.run.add(path);
 while(st.pend.has(path)){
  const o=st.pend.get(path);st.pend.delete(path);
  try{
   if(st.mode==='db')await st.db.doc(path).set(o);
   else if(st.mode==='ls')localStorage.setItem('cjm:'+path.slice(st.base.length+1).replace('lists/interviews/','iv/').replace('lists/texts/','tx/'),JSON.stringify(o));
  }catch(e){toast('Не сохранилось: '+(e.message||e.code||'ошибка хранилища'))}
 }
 st.run.delete(path);
}
async function del(path){
 if(demo||st.ro)return;
 if(st.mode==='gas'){gasDirty();return}
 try{
  if(st.mode==='db')await st.db.doc(path).delete();
  else if(st.mode==='ls')localStorage.removeItem('cjm:'+path.slice(st.base.length+1).replace('lists/interviews/','iv/').replace('lists/texts/','tx/'));
 }catch(e){}
}
let sT;
const saveS=()=>{clearTimeout(sT);sT=setTimeout(()=>put(st.base+'/state',S),400)};
const ivT={};
const saveIV=iv=>{clearTimeout(ivT[iv.id]);ivT[iv.id]=setTimeout(()=>put(st.base+'/lists/interviews/'+iv.id,iv),300)};
function saveTX(id,t){const n=Math.ceil(t.length/90000)||1;for(let k=0;k<n;k++)put(st.txp+'/'+id+'_'+k,{iid:id,k,t:t.slice(k*90000,(k+1)*90000)});return n}

/* ---------- Claude ---------- */
async function ai(){if(!(window.claude&&claude.use))return null;try{return await claude.use('sample')}catch(e){return null}}
async function askJSON(prompt,tier){
 const s=await ai();if(!s)throw{code:'no_ai',message:'Claude недоступен в этом просмотре'};
 let v;
 try{v=await s.json(prompt,{modelTier:tier||'default',cache:false})}
 catch(e){if(e&&e.text){v=e.text}else throw e}
 if(typeof v==='string'){const m=v.replace(/```json|```/g,'').trim();const a=m.indexOf('{');v=JSON.parse(m.slice(a,m.lastIndexOf('}')+1))}
 return v;
}
function errMsg(e){
 const c=e&&e.code;
 if(c==='not_granted')return'Вы не разрешили странице обращаться к Claude';
 if(c==='rate_limited')return'Слишком много запросов к Claude, подождите минуту';
 if(c==='no_ai')return e.message;
 return(e&&(e.message||c))||'ошибка';
}

/* ---------- агрегирование ---------- */
const canon=f=>S.themeMap[f.st+'|'+f.ly+'|'+f.th]||f.th;
const done=()=>[...IV.values()].filter(v=>v.status==='done'&&!v.removed);
const rname=iv=>iv.alias||'Респондент';
const nextAlias=()=>'Респондент '+(Math.max(0,...[...IV.values()].map(v=>parseInt(String(v.alias||'').replace(/\D/g,''))||0))+1);
function selIVs(){
 const d=done();let r=d;
 if(ui.sel.k==='persona'){const p=S.personas.find(p=>p.id===ui.sel.id);if(p)r=d.filter(v=>p.iids.includes(v.id));else ui.sel={k:'all'}}
 else if(ui.sel.k==='resp'){const v=IV.get(ui.sel.id);if(v&&v.status==='done')r=[v];else ui.sel={k:'all'}}
 return r.filter(v=>ivMatch(v,ui.pf));
}
function agg(ivs){
 const ids=new Set(S.stages.map(s=>s.id)),m=new Map();
 for(const iv of ivs)for(const f of iv.frags||[]){
  if(!ids.has(f.st)||!FL.includes(f.ly))continue;
  const th=canon(f),k=f.st+'|'+f.ly+'|'+th;
  let g=m.get(k);if(!g)m.set(k,g={k,st:f.st,ly:f.ly,th,resp:new Set(),fr:[],sv:[],em:[]});
  g.resp.add(iv.id);g.fr.push([iv,f]);if(f.sv)g.sv.push(f.sv);if(f.em!=null)g.em.push(f.em);
 }
 for(const g of m.values()){g.n=g.resp.size;g.svA=avg(g.sv);g.emA=avg(g.em)}
 return m;
}
function emoStats(ivs){
 return S.stages.map(s=>{
  const per=[];
  for(const iv of ivs){const e=(iv.frags||[]).filter(f=>f.st===s.id&&f.em!=null).map(f=>+f.em);if(e.length)per.push(avg(e))}
  return per.length?{v:avg(per),lo:Math.min(...per),hi:Math.max(...per),n:per.length}:null;
 });
}
const sg=v=>{const s=Math.round(v*10)/10;return s===0?'0.0':(s>0?'+':'')+s.toFixed(1)};
const score=o=>Math.round((o.impact||3)*(o.confidence||3)/(o.effort||3)*10)/10;

/* ---------- питомцы и таксономия ---------- */
const spName=id=>(S.tax.species.find(s=>s.id===id)||{}).name||'Вид не указан';
const appl=(x,sp)=>!x.for||!x.for.length||!sp||x.for.includes(sp);
const dimsFor=sp=>S.tax.dims.filter(d=>appl(d,sp));
const optsFor=(d,sp)=>d.opts.filter(o=>appl(o,sp));
const optName=(dimId,oid)=>{const d=S.tax.dims.find(d=>d.id===dimId),o=d&&d.opts.find(o=>o.id===oid);return o?o.name:''};
const allDims=()=>[{id:'species',name:'Вид',opts:S.tax.species}].concat(S.tax.dims);
function autoTags(p,force){
 for(const d of dimsFor(p.species)){
  if(d.byKg&&p.kg>0&&(force||!(p.tags||{})[d.id])){const os=optsFor(d,p.species),o=os.find(o=>o.max!=null&&o.max!==''&&p.kg<=+o.max)||os.find(o=>o.max==null||o.max==='');if(o)(p.tags=p.tags||{})[d.id]=o.id}
 }
 return p;
}
function petLabel(p,short){const t=short?[]:dimsFor(p.species).map(d=>optName(d.id,(p.tags||{})[d.id])).filter(Boolean);return[p.name,spName(p.species),p.breed,p.kg?p.kg+' кг':''].concat(t).filter(Boolean).join(' · ')}
function petMatch(p,pf){for(const k in pf){if(k==='species'?p.species!==pf[k]:(p.tags||{})[k]!==pf[k])return false}return true}
const ivMatch=(iv,pf)=>!pf||!Object.keys(pf).length||(iv.pets||[]).some(p=>petMatch(p,pf));
const pfLabel=pf=>Object.entries(pf).map(([k,v])=>k==='species'?spName(v):optName(k,v)).filter(Boolean).join(' · ');
const cntPf=pf=>done().filter(v=>ivMatch(v,pf)).length;
const petGaps=iv=>!(iv.pets||[]).length||(iv.pets||[]).some(p=>!p.species||dimsFor(p.species).some(d=>!(p.tags||{})[d.id]));
function segCounts(ids){
 const c={};
 for(const id of ids){const iv=IV.get(id);if(!iv)continue;const seen=new Set();
  for(const p of iv.pets||[]){if(p.species)seen.add(spName(p.species));for(const d of dimsFor(p.species)){const n=optName(d.id,(p.tags||{})[d.id]);if(n)seen.add(n)}}
  seen.forEach(k=>c[k]=(c[k]||0)+1)}
 return c;
}
function taxText(){
 return'Виды (species): '+S.tax.species.map(s=>`${s.id} — ${s.name}${s.hint?' ('+s.hint+')':''}`).join('; ')+'\nИзмерения (tags):\n'+S.tax.dims.map(d=>`${d.id} — ${d.name}${d.for&&d.for.length?' [только для видов: '+d.for.join(', ')+']':''}${d.byKg?' [по весу питомца]':''}: `+d.opts.map(o=>`${o.id} — ${o.name}${o.hint?' ('+o.hint+')':''}${o.max!=null&&o.max!==''?' [до '+o.max+' кг]':''}${o.for&&o.for.length?' [только '+o.for.join(', ')+']':''}`).join('; ')).join('\n');
}
function cleanPets(arr){
 const sp=new Set(S.tax.species.map(s=>s.id));
 return(arr||[]).map(p=>{
  const species=sp.has(p.species)?p.species:(p.species&&sp.has('other')?'other':'');
  const tags={};for(const d of dimsFor(species)){const v=(p.tags||{})[d.id];if(optsFor(d,species).some(o=>o.id===v))tags[d.id]=v}
  return autoTags({id:uid(),name:String(p.name||''),breed:String(p.breed||''),species,kg:+p.kg>0?+p.kg:null,tags});
 });
}
function petExcerpt(v){const t=TX.get(v.id)||'';const ls=t.split('\n').filter(l=>/пит|соб|кош|кот|пёс|пес|щен|пород|кг|переноск|салон|багаж|клетк|животн|кролик|хорек|хорёк|птиц|dog|cat|pet/i.test(l));return(ls.join('\n')||t).slice(0,4000)}
async function classifyPets(list){
 for(let i=0;i<list.length;i+=15){
  const b=list.slice(i,i+15);
  ui.qmsg=`Размечаю питомцев: ${Math.min(i+15,list.length)} из ${list.length}…`;render();
  const R=b.map(v=>({id:v.id,name:rname(v),summary:(v.profile||{}).summary||null,pets:(v.pets||[]).map(p=>({name:p.name,breed:p.breed,species:p.species,kg:p.kg,tags:p.tags})),excerpt:petExcerpt(v)}));
  const r=await askJSON(`Ты размечаешь питомцев респондентов исследования «${S.scenario}» по таксономии ниже. Для каждого респондента верни всех его питомцев, о которых известно из данных; несколько животных — отдельными записями. Используй только id из таксономии. Если для измерения данных нет — не указывай его. Ничего не выдумывай: вес указывай, только если он назван. Уже заполненные поля сохрани, если данные им не противоречат.
${taxText()}
Верни ТОЛЬКО JSON: {"respondents":[{"id":"…","pets":[{"name":строка|null,"breed":строка|null,"species":"id вида","kg":число|null,"tags":{"id измерения":"id значения"}}]}]}

${JSON.stringify(R)}`,'default');
  for(const x of r.respondents||[]){const v=IV.get(String(x.id));if(v&&Array.isArray(x.pets)&&x.pets.length){v.pets=cleanPets(x.pets);saveIV(v)}}
 }
}
async function petsJob(list){
 if(ui.busy||!list.length)return;
 if(!await ai())return toast('Разметка питомцев недоступна: Claude не подключён к этому просмотру');
 ui.busy=true;render();
 try{await classifyPets(list);toast('Питомцы размечены')}catch(e){toast('Разметка питомцев прервалась: '+errMsg(e))}
 ui.busy=false;ui.qmsg='';render();
}
function migrate(){
 let D0=null;try{D0=JSON.parse(document.getElementById('seed').textContent)}catch(e){}
 if(D0&&S.seeded&&(S.seedV||1)<D0.v){
  // данные из полных транскриптов заменяют разметку по таблице
  const now=Date.now();
  for(const v0 of D0.interviews){const v=structuredClone(v0),t=v.text;delete v.text;v.pets=cleanPets(v.pets);v.addedAt=now;v.doneAt=now;IV.set(v.id,v);TX.set(v.id,t);saveIV(v);saveTX(v.id,t)}
  S.stages=D0.stages;S.personas=D0.personas;S.opps=D0.opps;S.themeMap={};S.seedV=D0.v;S.syncAt=now+1;
  for(const d of DEF_TAX.dims)if(!S.tax.dims.some(x=>x.id===d.id))S.tax.dims.push(structuredClone(d));
  ui.sel={k:'all'};ui.pf={};saveS();
 }
 if(!S.anonV){
  const old={};
  [...IV.values()].sort((a,b)=>(a.addedAt||0)-(b.addedAt||0)||String(a.id).localeCompare(String(b.id))).forEach(v=>{
   if(!v.alias)v.alias=nextAlias();
   const nm=(v.profile||{}).name;if(nm){old[nm]=v.alias;old[nm.split(/\s+/)[0]]=v.alias}
   if(v.title&&v.title!==v.alias)old[v.title]=v.alias;
   v.title=v.alias;if(v.profile)delete v.profile.name;
   const pn=(v.pets||[]).map(p=>p.name).filter(x=>x&&x.length>1);(v.pets||[]).forEach(p=>p.name='');
   if(v.profile&&v.profile.summary)for(const x of pn)v.profile.summary=v.profile.summary.split(' '+x).join('');
   if(pn.length){const t=TX.get(v.id);if(t){let t2=t;for(const x of pn)t2=t2.split(x).join('[кличка]');if(t2!==t){TX.set(v.id,t2);saveTX(v.id,t2)}}}
   const t=TX.get(v.id);if(t&&/^[^\n]*\.(mp4|m4a|mp3|wav|mov)\s*\n/i.test(t)){const t2=t.replace(/^[^\n]*\n/,'Интервью: '+v.alias+'\n');TX.set(v.id,t2);saveTX(v.id,t2)}
   saveIV(v);
  });
  const fix=s=>{let r=String(s||'');for(const [k,a] of Object.entries(old).sort((x,y)=>y[0].length-x[0].length))if(k)r=r.split(k).join(a);return r};
  S.personas.forEach(p=>{p.why=fix(p.why);p.tagline=fix(p.tagline)});
  S.anonV=1;saveS();
 }
 for(const v of IV.values())if(!v.driveId&&D0){const s=D0.interviews.find(x=>x.id===v.id&&x.driveId);if(s){v.driveId=s.driveId;v.driveMod=s.driveMod;v.source='drive';v.ref=s.ref;saveIV(v)}}
 let ch=false;for(const s of S.stages)if(s.phase==null){s.phase=PH0[s.id]||'';ch=true}if(ch)saveS();
 let D=null;try{D=JSON.parse(document.getElementById('seed').textContent)}catch(e){}
 for(const v of IV.values())if(!Array.isArray(v.pets)){const s=D&&v.source==='gsheet'&&D.interviews.find(x=>x.id===v.id);v.pets=s?cleanPets(s.pets):[];saveIV(v)}
}
function petBar(){
 const sp=ui.pf.species||'';
 let h=`<div class="tools"><span class="sm" style="font-weight:600">Питомец</span><select data-pfd="species" aria-label="Вид питомца"><option value="">Любой вид</option>${S.tax.species.map(s=>`<option value="${esc(s.id)}" ${sp===s.id?'selected':''}>${esc(s.name)} · ${cntPf({species:s.id})}</option>`).join('')}</select>`;
 for(const d of dimsFor(sp||null))h+=`<select data-pfd="${esc(d.id)}" aria-label="${esc(d.name)}"><option value="">${esc(d.name)}: любая</option>${optsFor(d,sp||null).map(o=>`<option value="${esc(o.id)}" ${ui.pf[d.id]===o.id?'selected':''}>${esc(o.name)} · ${cntPf(Object.assign({},ui.pf,{[d.id]:o.id}))}</option>`).join('')}</select>`;
 if(Object.keys(ui.pf).length)h+=`<button class="chip" data-act="pfclr">Сбросить фильтр питомца</button>`;
 h+=`<label>Линии на кривой <select id="ov">${[['personas','Персоны']].concat(allDims().map(d=>[d.id,d.name])).concat([['none','Без линий']]).map(([k,n])=>`<option value="${esc(k)}" ${ui.ov===k?'selected':''}>${esc(n)}</option>`).join('')}</select></label></div>`;
 return h;
}
function ovGroups(ivs){
 if(ui.ov==='none')return[];
 if(ui.ov==='personas')return ui.sel.k==='all'?S.personas.map(p=>({name:p.name,ivs:ivs.filter(v=>p.iids.includes(v.id))})).filter(g=>g.ivs.length):[];
 const d=allDims().find(d=>d.id===ui.ov);if(!d)return[];
 return d.opts.map(o=>({name:o.name,ivs:ivs.filter(v=>ivMatch(v,{[d.id]:o.id}))})).filter(g=>g.ivs.length);
}

/* --- вкладка «Питомцы» --- */
function vPets(){
 const d=done(),N=d.length,gaps=d.filter(petGaps);
 let h=`<div class="row" style="justify-content:space-between;margin-bottom:6px"><h2 class="sec" style="margin:0">Питомцы</h2><div class="row"><button class="btn" data-act="cls" ${ui.busy||!gaps.length?'disabled':''}>Доразметить питомцев${gaps.length?' · '+gaps.length:''}</button><button class="btn" data-act="clsall" ${ui.busy||!N?'disabled':''}>Переразметить всех</button></div></div>
 <p class="note" style="margin-top:0">Срезы по виду и измерениям таксономии. Респондент попадает в сегмент, если подходит хотя бы один его питомец. Таксономия настраивается во вкладке «Этапы и контекст».</p>`;
 if(!N)return h+'<p class="mut">Пока нет размеченных интервью.</p>';
 const pains=[...agg(d).values()].filter(g=>g.ly==='pain');
 h+='<div class="pg">'+allDims().map(dim=>{
  const none=d.filter(v=>{const ps=v.pets||[];if(dim.id==='species')return!ps.length||ps.some(p=>!p.species);return ps.some(p=>p.species&&appl(dim,p.species)&&!(p.tags||{})[dim.id])}).length;
  return`<div class="pc"><h3>${esc(dim.name)}</h3>${dim.for&&dim.for.length?`<p class="mut sm" style="margin:2px 0 0">Для: ${dim.for.map(x=>esc(spName(x))).join(', ')}</p>`:''}`+dim.opts.map(o=>{
   const ivs=d.filter(v=>ivMatch(v,{[dim.id]:o.id})),ids=new Set(ivs.map(v=>v.id));
   const top=pains.map(g=>({g,c:[...g.resp].filter(i=>ids.has(i)).length})).filter(x=>x.c).sort((a,b)=>b.c-a.c||(b.g.svA||0)-(a.g.svA||0)).slice(0,3);
   const e=avg(ivs.flatMap(v=>(v.frags||[]).filter(f=>f.em!=null).map(f=>+f.em)));
   return`<div class="seg"><div class="row" style="justify-content:space-between"><b>${esc(o.name)}</b><span class="sm mut">${ivs.length} из ${N}${e!=null?' · эмоция '+sg(e):''}</span></div><span class="sbar"><i style="width:${Math.round(ivs.length/N*100)}%"></i></span>${top.length?`<div style="margin-top:6px">${top.map(x=>`<button class="pl" data-act="ev" data-k="${esc(x.g.k)}">${esc(x.g.th)} · ${x.c}</button>`).join('')}</div>`:''}${ivs.length?`<button class="more" data-act="petseg" data-d="${esc(dim.id)}" data-o="${esc(o.id)}">Открыть CJM сегмента</button>`:''}</div>`;
  }).join('')+(none?`<p class="note">Не размечено: ${plural(none,'респондент','респондента','респондентов')}</p>`:'')+'</div>';
 }).join('')+'</div>';
 if(gaps.length)h+=`<p class="sm" style="margin-top:16px">Питомцы размечены не полностью: ${gaps.map(v=>`<button class="pl" data-act="goiv" data-id="${esc(v.id)}">${esc(rname(v))}</button>`).join('')}</p>`;
 return h;
}

/* ---------- данные из таблицы «Опыт путешествия с питомцем» ---------- */
function importSeed(){
 const D=JSON.parse(document.getElementById('seed').textContent),now=Date.now();
 S.stages=D.stages;S.personas=D.personas;S.opps=D.opps;S.seeded=true;S.seedV=D.v;S.anonV=1;S.syncAt=now+1;
 for(const v of D.interviews){const t=v.text;delete v.text;v.pets=cleanPets(v.pets);v.addedAt=now;v.doneAt=now;IV.set(v.id,v);TX.set(v.id,t);saveIV(v);saveTX(v.id,t)}
 saveS();
}
function leaveDemo(){if(!demo)return;demo=false;const keep={scenario:S.scenario,product:S.product,stages:S.stages};S=Object.assign(fresh(),keep);IV=new Map();TX=new Map();ui.sel={k:'all'};ui.iv=null;saveS()}

/* ---------- роутинг и рендер ---------- */
const VIEWS=['map','overview','interviews','pets','personas','opps','setup'];
const VN={map:'Карта пути',overview:'Обзор',interviews:'Интервью',pets:'Питомцы',personas:'Персоны',opps:'Возможности',setup:'Этапы и таксономия'};
const VD={opps:'Доска идей для продукта, сгруппированная по этапам пути',interviews:'Источники, разметка фрагментов и питомцы каждого респондента',pets:'Срезы по видам и категориям питомцев',personas:'Поведенческие персоны по интервью',setup:'Сценарий, фазы и этапы пути, таксономия питомцев'};
const view=()=>VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):'overview';
const LYS={goal:['need','Цель'],action:['act','Действие'],touchpoint:['tp','Канал'],thought:['obs','Мысль'],pain:['pain','Боль'],delight:['joy','Радует']};
const AVC=['#0c73fe','#ff6d00','#0ea5c6','#6d5dfc','#e0306f','#12a05a','#e89400','#33508f'];
const hashC=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return AVC[Math.abs(h)%AVC.length]};
const ini=n=>String(n||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const avC=id=>{const i=[...IV.keys()].indexOf(id);return i<0?hashC(id):AVC[i%AVC.length]};
const av=iv=>`<span class="av" style="background:${avC(iv.id)}" title="${esc(rname(iv))}">${esc(ini(rname(iv)))}</span>`;
const avs=(ivs,max=3)=>`<span class="avs">${ivs.slice(0,max).map(av).join('')}${ivs.length>max?`<span class="av more">+${ivs.length-max}</span>`:''}</span>`;
const qClean=q=>String(q||'').replace(/^«/,'').replace(/»(\s*\(\d+:\d+(:\d+)?\))?$/,'$1');
const trim=(s,n)=>{s=String(s||'');return s.length>n?s.slice(0,n-1).trimEnd()+'…':s};
const PATHS={
 map:'<path d="M9 4 3 6.5V20l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
 overview:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
 interviews:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
 pets:'<circle cx="6.5" cy="10" r="1.7"/><circle cx="10" cy="6.2" r="1.7"/><circle cx="14.5" cy="6.2" r="1.7"/><circle cx="18" cy="10" r="1.7"/><path d="M8.3 17.2c0-2.9 1.8-5.2 4-5.2s4 2.3 4 5.2c0 1.7-1.6 2.3-4 1.5-2.4.8-4 .2-4-1.5z"/>',
 personas:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.7-3.3 2.9-5 5.5-5s4.8 1.7 5.5 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c2.3-.3 4.2 1.2 4.7 4"/>',
 opps:'<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
 setup:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
 search:'<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
 chev:'<path d="m9 6 6 6-6 6"/>',
 chevd:'<path d="m6 9 6 6 6-6"/>',
 link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 spark:'<path d="M12 4v3M12 17v3M4 12h3M17 12h3M7 7l2 2M15 15l2 2M7 17l2-2M15 9l2-2"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 expand:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 sync:'<path d="M20 11a8 8 0 0 0-14.6-4.5M4 13a8 8 0 0 0 14.6 4.5"/><path d="M4 3.5V7h3.5M20 20.5V17h-3.5"/>',
 folder:'<path d="M3 7.5A2 2 0 0 1 5 5.5h4l2 2h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 collapse:'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
 dog:'<path d="M7 9.5C7 6.5 9.2 4.5 12 4.5s5 2 5 5V13c0 3-2.2 5.5-5 5.5S7 16 7 13z"/><path d="M7.3 7.8 4.6 6.2c-.8-.4-1.6.3-1.4 1.1l1.2 4.7M16.7 7.8l2.7-1.6c.8-.4 1.6.3 1.4 1.1l-1.2 4.7"/><path d="M10.7 14.2h2.6L12 15.5z"/><circle cx="10" cy="10.8" r=".5"/><circle cx="14" cy="10.8" r=".5"/>',
 cat:'<path d="M5 9 4.6 3.8 9 6.6a8 8 0 0 1 6 0l4.4-2.8L19 9c.7 1.1 1 2.3 1 3.6 0 4.1-3.6 6.9-8 6.9s-8-2.8-8-6.9c0-1.3.3-2.5 1-3.6z"/><circle cx="9.3" cy="12" r=".5"/><circle cx="14.7" cy="12" r=".5"/><path d="M11 14.4h2l-1 1zM12 15.4v1"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'
};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${PATHS[n]||''}</svg>`;
const PAW='<ellipse cx="12" cy="16" rx="4.6" ry="3.8"/><ellipse cx="6.2" cy="10.6" rx="1.9" ry="2.4"/><ellipse cx="9.8" cy="6.9" rx="1.9" ry="2.5"/><ellipse cx="14.2" cy="6.9" rx="1.9" ry="2.5"/><ellipse cx="17.8" cy="10.6" rx="1.9" ry="2.4"/>';
const paw=(cls='')=>`<svg class="icf ${cls}" viewBox="0 0 24 24" aria-hidden="true">${PAW}</svg>`;
const spIc=id=>ic(id==='dog'?'dog':id==='cat'?'cat':'pets');
function illo(w=150){
 return`<svg class="illo" width="${w}" viewBox="0 0 150 104" aria-hidden="true">
 <path d="M8 78c22-30 52-44 92-46" fill="none" stroke="var(--tealtx)" stroke-width="1.6" stroke-dasharray="3 5" opacity=".55"/>
 <g transform="translate(104 14) rotate(-14)"><path d="M0 9 34 6c4 0 6 2 6 3.5S38 13 34 13L0 12z" fill="var(--acc)"/><path d="M14 9 6-8h6l10 17zM14 12l6 9h5l-4-9z" fill="var(--acc)"/><path d="M1 8-3 0h4l5 8z" fill="var(--acc)"/></g>
 <rect x="30" y="44" width="78" height="50" rx="14" fill="var(--acc)"/>
 <rect x="56" y="34" width="26" height="12" rx="6" fill="none" stroke="var(--acc)" stroke-width="5"/>
 <rect x="38" y="52" width="42" height="34" rx="9" fill="light-dark(#e3eeff,#1b2f55)"/>
 <path d="M38 60h42M38 69h42M38 78h42M47 52v34M56 52v34M65 52v34M74 52v34" stroke="var(--acc)" stroke-width="1.2" opacity=".35"/>
 <path d="M44 70c0-9 6-14 15-14s15 5 15 14v4c0 6-7 10-15 10s-15-4-15-10z" fill="#f6a24a"/>
 <path d="M46 62 41 46c-.4-1.6 1.2-2.6 2.5-1.6L55 56zM72 62l5-16c.4-1.6-1.2-2.6-2.5-1.6L63 56z" fill="#f6a24a"/>
 <path d="M50 77c3-5 15-5 18 0 0 4-4 7-9 7s-9-3-9-7z" fill="#fff"/>
 <circle cx="53" cy="69" r="2.2" fill="#14202f"/><circle cx="65" cy="69" r="2.2" fill="#14202f"/><path d="M57 74h4l-2 2.2z" fill="#14202f"/>
 <g fill="#fff" opacity=".9" transform="translate(88 58) scale(.62)">${PAW}</g>
 <rect x="99" y="66" width="14" height="10" rx="3" fill="#ff6d00" transform="rotate(12 106 71)"/>
 </svg>`;
}
const dot=c=>`<i class="sdot" style="background:${c}"></i>`;
const PH=PH0;

let rendering=false;
function render(){if(rendering)return;rendering=true;try{renderNow()}finally{rendering=false}}
function renderNow(){
 const v=view();
 document.body.classList.toggle('ro',!!st.ro);
 $('#sb').innerHTML=sbHTML(v);
 $('#top').innerHTML=topBar(v);
 const body=({map:vMap,overview:vOverview,interviews:vIv,pets:vPets,personas:vP,opps:vO,setup:vSet}[v])();
 $('#view').innerHTML=top()+pageHead(v)+(v==='map'||v==='overview'?body:`<div class="wrap">${body}</div>`);
 if(v==='personas')document.querySelectorAll('.spark').forEach(drawSpark);
}
function segOn(k,id){
 const np=Object.keys(ui.pf).length;
 const on=k==='all'?ui.sel.k==='all'&&!np:k==='persona'?ui.sel.k==='persona'&&ui.sel.id===id&&!np:ui.sel.k==='all'&&np===1&&ui.pf.species===id;
 return`aria-pressed="${on}"`;
}
function sbHTML(v){
 const d=done(),pets=d.reduce((a,x)=>a+(x.pets||[]).length,0);
 const nav=[['overview','Обзор'],['map','Карта пути'],['interviews','Интервью',IV.size],['pets','Питомцы',pets],['personas','Персоны',S.personas.length],['opps','Возможности',S.opps.length]];
 return`<div class="brand"><span class="logo">${paw()}</span><div><b>SaloWay</b><small>CJM · ${esc(S.scenario)}</small></div></div>
 <div class="sbh">Исследование</div><nav class="nv">${nav.map(([id,n,c])=>`<a href="#${id}" ${v===id?'aria-current="page"':''}>${ic(id)}<span>${n}</span>${c?`<em>${c}</em>`:''}</a>`).join('')}</nav>
 <div class="sbh">Сегменты</div><div class="nv seg2">
  <button data-act="sbseg" data-k="all" ${segOn('all')}>${dot('#9cc6ff')}<span>Все респонденты</span><em>${d.length}</em></button>
  ${S.personas.map((p,i)=>`<button data-act="sbseg" data-k="persona" data-id="${esc(p.id)}" ${segOn('persona',p.id)}>${dot(PC[i%PC.length])}<span>${esc(p.name)}</span><em>${p.iids.length}</em></button>`).join('')}
  ${S.tax.species.map(s=>{const c=cntPf({species:s.id});return c?`<button data-act="sbseg" data-k="species" data-id="${esc(s.id)}" ${segOn('species',s.id)}>${spIc(s.id)}<span>${esc(s.name)}</span><em>${c}</em></button>`:''}).join('')}
 </div>
 <div class="sbf">${driveBlock()}<nav class="nv"><a href="#setup" ${v==='setup'?'aria-current="page"':''}>${ic('setup')}<span>Этапы и таксономия</span></a></nav>
 <div class="stc"><b>${{gas:st.ro?'Общая карта · просмотр':'Общая карта · можно править',db:st.ro?'Общая карта · просмотр':'Общая карта · вы автор',ls:'Только этот браузер',mem:'Без сохранения'}[st.mode]||'Подключаю хранилище…'}</b><span>${plural(d.length,'интервью','интервью','интервью')} · ${plural(d.reduce((a,x)=>a+(x.frags||[]).length,0),'фрагмент','фрагмента','фрагментов')}</span><span class="paws" title="Каждая лапка — размеченное интервью">${Array.from({length:Math.max(8,Math.min(d.length,16))},(_,k)=>paw(k<d.length?'on':'')).join('')}</span></div></div>`;
}
function topBar(v){
 return`<div class="crumbs"><span class="mut">SaloWay</span><span class="mut">/</span><span class="cdot"></span><b>${esc(VN[v])}</b></div>
 <div class="tr">${v==='map'?`<label class="srch">${ic('search')}<input type="search" id="q" placeholder="Поиск по темам и цитатам" value="${esc(ui.q)}"></label>`:''}
 ${st.ro?'':`<button class="btn pri" data-act="add">${ic('plus')}<span>Добавить интервью</span></button>`}</div>`;
}
function finding(ivs){
 const es=emoStats(ivs);let low=-1,lv=9;es.forEach((e,i)=>{if(e&&e.v<lv){lv=e.v;low=i}});
 const p=[...agg(ivs).values()].filter(g=>g.ly==='pain').sort((a,b)=>b.n-a.n||(b.svA||0)-(a.svA||0))[0];
 return{low,lv,p,txt:(low>=0&&lv<0?`Самая низкая точка — «${S.stages[low].name}» (${sg(lv)}). `:'')+(p?`Главная боль: «${p.th}» — ${p.n} из ${ivs.length}.`:'')};
}
function pageHead(v){
 if(v==='map'||v==='overview'){
  const ivs=selIVs(),f=finding(ivs);
  return`<div class="ph"><div><h1>${esc(S.scenario)}</h1><p>${esc(f.txt||'Добавьте интервью, чтобы увидеть путь.')}</p></div><div class="phr">${v==='overview'?illo(118):''}${ivs.length?avs(ivs,5)+`<span class="mut sm">${plural(ivs.length,'респондент','респондента','респондентов')} в срезе</span>`:''}</div></div>`;
 }
 return`<div class="ph"><div><h1>${esc(VN[v])}</h1><p>${esc(VD[v]||'')}</p></div></div>`;
}
function top(){
 if(st.gasErr)return`<div class="syn">${ic('folder')}<span class="grow">${st.gasErr.includes('NO_ACCESS')?'У вас нет доступа к папке исследования в Google Drive. Попросите автора открыть вам папку и обновите страницу.':'Не удалось загрузить данные из Google Drive: '+esc(st.gasErr)}</span></div>`;
 if(st.mode==='gas'&&!(st.gas&&st.gas.data))return`<div class="syn">${ic('folder')}<span class="grow">В папке Google Drive пока нет размеченных данных. Они появятся после того, как Claude разметит интервью из папки.</span></div>`;
 if(st.mode==='gas'&&!st.ro)return`<div class="syn">${ic('folder')}<span class="grow">Карта собрана из папки Google Drive. Новые интервью из папки размечает Claude; ваши правки сохраняются в общую карту.</span></div>`;
 if(st.ro)return`<div class="syn">${ic('map')}<span class="grow">Вы смотрите общую карту исследования. Её обновляет автор: материалы приходят из папки Google Drive и размечаются автоматически.</span></div>`;
 const db=driveBanner();if(db)return db+topSyn();
 return topSyn();
}
function topSyn(){
 const d=done(),stale=d.filter(v=>(v.doneAt||0)>(S.syncAt||0)).length,q=[...IV.values()].filter(v=>v.status==='new'||v.status==='queued'||v.status==='running').length;
 if(!(window.claude&&claude.use))return'';
 if(!(ui.busy||q||stale||(d.length&&!S.syncAt)))return'';
 return`<div class="syn">${ic('spark')}<span class="grow">${ui.busy?esc(ui.qmsg||'Claude работает…'):q?esc(plural(q,'интервью ждёт','интервью ждут','интервью ждут'))+' разметки':esc(stale?plural(stale,'новое интервью','новых интервью','новых интервью')+' после последнего синтеза. Пересоберите темы, персоны и возможности.':'Синтез ещё не запускали.')}</span>${q&&!ui.busy?'<button class="btn" data-act="runq">Разметить</button>':''}<button class="btn pri" data-act="synth" ${ui.busy||d.length<1?'disabled':''}>Запустить синтез</button></div>`;
}

/* --- фильтры и слои --- */
function nFilters(){return(ui.sel.k!=='all'?1:0)+Object.keys(ui.pf).length+(ui.min>1?1:0)}
function segSummary(){
 const out=[];
 if(ui.sel.k==='persona'){const p=S.personas.find(p=>p.id===ui.sel.id);if(p)out.push(['seg','Персона: '+p.name])}
 if(ui.sel.k==='resp'){const v=IV.get(ui.sel.id);if(v)out.push(['seg','Респондент: '+rname(v)])}
 for(const [k,v] of Object.entries(ui.pf))out.push(['pf:'+k,(k==='species'?'Вид: '+spName(v):((S.tax.dims.find(d=>d.id===k)||{}).name||k)+': '+optName(k,v))]);
 if(ui.min>1)out.push(['min','Не меньше '+ui.min+' респ.']);
 return out;
}
function toolbar(N){
 const nf=nFilters(),ss=segSummary();
 return`<div class="tb"><div class="tbl">${ss.length?ss.map(([k,l])=>`<span class="fchip">${esc(l)}<button data-act="frm" data-k="${esc(k)}" aria-label="Убрать фильтр">${ic('x')}</button></span>`).join(''):`<span class="fchip plain">Все респонденты · ${N}</span>`}</div>
 <div class="tbr">${view()==='map'?`<button class="tbtn" data-act="allc" aria-pressed="${!!ui.all}">${ic(ui.all?'collapse':'expand')}${ui.all?'Свернуть карточки':'Показать все карточки'}</button>`:''}<button class="tbtn" data-act="fo" aria-pressed="${!!ui.fo}">${ic('filter')}Фильтр${nf?`<em>${nf}</em>`:''}</button><button class="tbtn" data-act="lo" aria-pressed="${!!ui.lo}">${ic('layers')}Слои</button></div></div>
 ${ui.fo?filterPanel():''}${ui.lo?layersPanel():''}`;
}
function filterPanel(){
 const d=done(),sp=ui.pf.species||'',N=selIVs().length;
 return`<div class="fp"><div class="fr2"><span class="fl">Сегмент</span><div class="row">
  <button class="chip" data-act="seg" data-k="all" aria-pressed="${ui.sel.k==='all'}">Все · ${d.length}</button>
  ${S.personas.map((p,i)=>`<button class="chip" data-act="seg" data-k="persona" data-id="${esc(p.id)}" aria-pressed="${ui.sel.k==='persona'&&ui.sel.id===p.id}">${dot(PC[i%PC.length])}${esc(p.name)}</button>`).join('')}
  <select id="resp" aria-label="Один респондент"><option value="">Один респондент…</option>${d.map(v=>`<option value="${esc(v.id)}" ${ui.sel.k==='resp'&&ui.sel.id===v.id?'selected':''}>${esc(rname(v))}</option>`).join('')}</select></div></div>
 <div class="fr2"><span class="fl">Питомец</span><div class="row"><select data-pfd="species" aria-label="Вид питомца"><option value="">Любой вид</option>${S.tax.species.map(s=>`<option value="${esc(s.id)}" ${sp===s.id?'selected':''}>${esc(s.name)} · ${cntPf({species:s.id})}</option>`).join('')}</select>
  ${dimsFor(sp||null).map(dd=>`<select data-pfd="${esc(dd.id)}" aria-label="${esc(dd.name)}"><option value="">${esc(dd.name)}: любая</option>${optsFor(dd,sp||null).map(o=>`<option value="${esc(o.id)}" ${ui.pf[dd.id]===o.id?'selected':''}>${esc(o.name)} · ${cntPf(Object.assign({},ui.pf,{[dd.id]:o.id}))}</option>`).join('')}</select>`).join('')}</div></div>
 <div class="fr2"><span class="fl">Частота</span><div class="row"><label class="sm">Тема упомянута не меньше чем у <select id="min">${[1,2,3,4,5,10].filter(n=>n<=Math.max(N,1)).map(n=>`<option ${n==ui.min?'selected':''}>${n}</option>`).join('')}</select> респ.</label>${nFilters()?'<button class="chip" data-act="fclr">Сбросить всё</button>':''}</div></div></div>`;
}
function layersPanel(){
 return`<div class="fp"><div class="fr2"><span class="fl">Строки карты</span><div class="row">${LY.map(([k,n])=>`<label class="chk"><input type="checkbox" data-ly="${k}" ${ui.hide[k]?'':'checked'}> ${n}</label>`).join('')}</div></div>
 <div class="fr2"><span class="fl">Кривая эмоций</span><div class="row"><label class="sm">Дополнительные линии <select id="ov">${[['personas','Персоны']].concat(allDims().map(d=>[d.id,d.name])).concat([['none','Без линий']]).map(([k,n])=>`<option value="${esc(k)}" ${ui.ov===k?'selected':''}>${esc(n)}</option>`).join('')}</select></label></div></div></div>`;
}

/* --- карта-доска --- */
const CW=252,GAP=12,EH=220;
function phases(){const out=[];S.stages.forEach((s,i)=>{const p=s.phase||'';const l=out[out.length-1];if(l&&l.name===p)l.span++;else out.push({name:p,start:i,span:1})});return out}
function hist(ivs,sid){
 const c=[0,0,0,0,0];for(const v of ivs)for(const f of v.frags||[])if(f.st===sid&&f.em!=null)c[f.em+2]++;
 const mx=Math.max(1,...c),col=['var(--pain)','#f0a08f','var(--mut)','#8fd1b1','var(--joy)'];
 return`<svg class="hist" viewBox="0 0 90 36" aria-label="Распределение эмоций">${c.map((n,i)=>`<rect x="${i*18+2}" y="${34-Math.max(2,n/mx*32)}" width="13" height="${Math.max(2,n/mx*32)}" rx="3" fill="${col[i]}" opacity="${n?1:.25}"><title>${i-2>0?'+':''}${i-2}: ${n}</title></rect>`).join('')}</svg>`;
}
function face(v,x,y){
 // мордочка корги: уши, глаза и рот меняются вместе с эмоцией
 const p=(dx,dy)=>`${(x+dx).toFixed(1)},${(y+dy).toFixed(1)}`;
 const D='#2a2430',ear=v>=1?`M${p(-8,-3)}L${p(-10,-14)}L${p(-2,-8.5)}ZM${p(8,-3)}L${p(10,-14)}L${p(2,-8.5)}Z`
  :v===0?`M${p(-8,-4)}L${p(-13,-11)}L${p(-3,-8.5)}ZM${p(8,-4)}L${p(13,-11)}L${p(3,-8.5)}Z`
  :`M${p(-6,-8)}Q${p(-14,-7)} ${p(-12.5,2.5)}Q${p(-9,3.5)} ${p(-7,-2)}ZM${p(6,-8)}Q${p(14,-7)} ${p(12.5,2.5)}Q${p(9,3.5)} ${p(7,-2)}Z`;
 const inner=v>=1?`<path d="M${p(-7.6,-5)}L${p(-8.8,-11.5)}L${p(-4,-8.2)}ZM${p(7.6,-5)}L${p(8.8,-11.5)}L${p(4,-8.2)}Z" fill="#f7c4bd"/>`:'';
 let eyes;
 if(v===2)eyes=`<path d="M${p(-5.2,-1)}q1.5,-2.2 3,0M${p(2.2,-1)}q1.5,-2.2 3,0" fill="none" stroke="${D}" stroke-width="1.3" stroke-linecap="round"/>`;
 else if(v===-2)eyes=`<path d="M${p(-5.2,-2.2)}q1.5,1.8 3,0M${p(2.2,-2.2)}q1.5,1.8 3,0" fill="none" stroke="${D}" stroke-width="1.3" stroke-linecap="round"/><path d="M${p(-4.6,0)}q-1.6,2.3 0,3.1q1.6,-.8 0,-3.1z" fill="#4aa3ff"/>`;
 else eyes=`<circle cx="${x-3.7}" cy="${y-1.4}" r="1.35" fill="${D}"/><circle cx="${x+3.7}" cy="${y-1.4}" r="1.35" fill="${D}"/>`+(v===1?`<circle cx="${x-3.3}" cy="${y-1.9}" r=".45" fill="#fff"/><circle cx="${x+4.1}" cy="${y-1.9}" r=".45" fill="#fff"/>`:'')+(v===-1?`<path d="M${p(-5.8,-4)}L${p(-2.4,-5.2)}M${p(5.8,-4)}L${p(2.4,-5.2)}" stroke="${D}" stroke-width="1.1" stroke-linecap="round"/>`:'');
 const mouth=v===2?`<path d="M${p(-2.9,3.3)}q2.9,4 5.8,0z" fill="#8a2f3b"/><ellipse cx="${x}" cy="${y+5.4}" rx="1.5" ry="1.3" fill="#ff8ea2"/>`
  :v===1?`<path d="M${p(-2.7,3.5)}q1.35,1.7 2.7,0q1.35,1.7 2.7,0" fill="none" stroke="${D}" stroke-width="1.1" stroke-linecap="round"/>`
  :v===0?`<path d="M${p(-2,4.4)}h4" stroke="${D}" stroke-width="1.1" stroke-linecap="round"/>`
  :`<path d="M${p(-2.5,5.4)}q2.5,${v===-2?-2.8:-2} 5,0" fill="none" stroke="${D}" stroke-width="1.1" stroke-linecap="round"/>`;
 const blush=v>=1?`<circle cx="${x-6.2}" cy="${y+2.4}" r="1.5" fill="#ff9aab" opacity=".75"/><circle cx="${x+6.2}" cy="${y+2.4}" r="1.5" fill="#ff9aab" opacity=".75"/>`:'';
 return`<g class="pf"><path d="${ear}" fill="#d9813d"/>${inner}<circle cx="${x}" cy="${y}" r="9" fill="#f5a55c"/><path d="M${p(-1.3,-9)}q1.3,-.5 2.6,0l-.5,6.5h-1.6z" fill="#fff"/><ellipse cx="${x}" cy="${y+3.4}" rx="5.8" ry="4.6" fill="#fff"/>${blush}${eyes}<ellipse cx="${x}" cy="${y+1.6}" rx="1.6" ry="1.15" fill="${D}"/>${mouth}</g>`;
}
const ey=v=>EH/2-v*44;
const smooth=p=>p.map((q,i)=>{if(!i)return`M${q[0]},${q[1]}`;const p0=p[i-2]||p[i-1],p1=p[i-1],p3=p[i+1]||q;return`C${p1[0]+(q[0]-p0[0])/6},${p1[1]+(q[1]-p0[1])/6} ${q[0]-(p3[0]-p1[0])/6},${q[1]-(p3[1]-p1[1])/6} ${q[0]},${q[1]}`}).join(' ');
function emoChart(ivs){
 const n=S.stages.length,W=n*CW+(n-1)*GAP,x=i=>i*(CW+GAP)+CW/2,es=emoStats(ivs);
 let o=[-2,-1,0,1,2].map(v=>`<line x1="0" x2="${W}" y1="${ey(v)}" y2="${ey(v)}" class="${v?'gl':'gl0'}"/>`).join('');
 if(ivs.length>1){const up=es.map((e,i)=>e&&[x(i),ey(e.hi)]).filter(Boolean),dn=es.map((e,i)=>e&&[x(i),ey(e.lo)]).filter(Boolean).reverse();if(up.length>1)o+=`<polygon points="${up.concat(dn).map(p=>p.join(',')).join(' ')}" class="band"/>`}
 ovGroups(ivs).forEach((g,i)=>{const pts=emoStats(g.ivs).map((e,j)=>e&&[x(j),ey(e.v)]).filter(Boolean);if(pts.length>1){const l=pts[pts.length-1];o+=`<path d="${smooth(pts)}" fill="none" stroke="${PC[i%PC.length]}" stroke-width="1.6" stroke-dasharray="5 4"/><text x="${l[0]+10}" y="${l[1]+4}" class="ovl" fill="${PC[i%PC.length]}">${esc(trim(g.name,26))} · ${g.ivs.length}</text>`}});
 const pts=es.map((e,i)=>e&&[x(i),ey(e.v)]).filter(Boolean);
 if(pts.length>1)o+=`<path d="${smooth(pts)}" fill="none" stroke="var(--teal)" stroke-width="2.6"/>`;
 es.forEach((e,i)=>{if(e)o+=`<circle cx="${x(i)}" cy="${ey(e.v)}" r="11" class="edb"/><g class="edp" transform="translate(${x(i)-8},${ey(e.v)-8.5}) scale(.68)">${PAW}</g><text x="${x(i)}" y="${ey(e.v)+(e.v>1.3?28:-17)}" class="evl">${sg(e.v)}</text>`});
 return`<svg width="${W}" height="${EH}" viewBox="0 0 ${W} ${EH}" role="img" aria-label="Кривая эмоций по этапам">${o}</svg>`;
}
function vMap(){
 const d=done(),ivs=selIVs(),N=ivs.length;
 if(!d.length)return`<div class="empty2">${illo()}<h2>Карта появится после первого интервью</h2><p class="mut">Загрузите транскрипт, заметки или таблицу с разметкой: Claude разложит интервью по этапам, слоям и эмоциям.</p><button class="btn pri" data-act="add">${ic('plus')}Добавить интервью</button></div>`;
 let h=toolbar(N);
 if(!N)return h+`<div class="empty2"><h2>В срезе нет респондентов</h2><p class="mut">Ослабьте фильтр или сбросьте его.</p><button class="btn" data-act="fclr">Сбросить фильтры</button></div>`;
 const m=agg(ivs),gs=[...m.values()],es=emoStats(ivs),n=S.stages.length,q=ui.q.trim().toLowerCase(),mn=N>1?ui.min:1;
 const C=[];let r=1;
 const put=(row,col,cls,html,span)=>C.push(`<div class="${cls}" style="grid-row:${row};grid-column:${col}${span?' / span '+span:''}">${html}</div>`);
 const cc=(i,extra)=>`cc ${extra||''} ${ui.focus===S.stages[i].id?'on':''}`;
 put(r,1,'lab corner','');
 phases().forEach((p,k)=>put(r,p.start+2,'phc',`<div class="phb ${k===0?'first':''}"><b>${esc(p.name||'Без фазы')}</b><span>${plural(p.span,'этап','этапа','этапов')}</span></div>`,p.span));
 r++;
 put(r,1,'lab','<span>Этапы</span>');
 S.stages.forEach((s,i)=>put(r,i+2,cc(i,'first'),`<button class="stb" data-act="stage" data-id="${esc(s.id)}" aria-pressed="${ui.focus===s.id}" title="Открыть сводку этапа"><span class="sn">${i+1}</span><span class="stn">${esc(s.name)}</span></button>`));
 r++;
 const ROWS=['goal','action','touchpoint','emo','thought','pain','delight','opp'];
 for(const ly of ROWS){
  const ln=LYN[ly],hid=!!ui.hide[ly],last=ly===ROWS[ROWS.length-1];
  const cnt=ly==='opp'?S.opps.length:ly==='emo'?'':gs.filter(g=>g.ly===ly).length;
  put(r,1,'lab'+(hid?' hid':''),`<button class="lt" data-act="lyt" data-k="${ly}" aria-expanded="${!hid}">${ic(hid?'chev':'chevd')}<span>${ln}</span>${cnt?`<em>${cnt}</em>`:''}</button>${ly==='emo'&&!hid?`<svg class="axis" width="60" height="${EH}" aria-hidden="true">${[2,1,0,-1,-2].map(v=>face(v,15,ey(v))+`<text x="34" y="${ey(v)+4}">${v>0?'+'+v:v}</text>`).join('')}</svg>`:''}`);
  if(hid){S.stages.forEach((s,i)=>put(r,i+2,cc(i,'thin'+(last?' last':'')),''));r++;continue}
  if(ly==='emo'){
   S.stages.forEach((s,i)=>put(r,i+2,cc(i,'emo'+(last?' last':'')),''));
   C.push(`<div class="emoov" style="grid-row:${r};grid-column:2 / span ${n}">${emoChart(ivs)}</div>`);r++;continue;
  }
  S.stages.forEach((s,i)=>{
   let items;
   if(ly==='opp'){
    items=S.opps.filter(o=>o.stage===s.id&&(ui.sel.k!=='persona'||!o.personas||!o.personas.length||o.personas.includes(ui.sel.id))).filter(o=>!q||(o.title+o.hmw).toLowerCase().includes(q)).map(oppCard);
   }else{
    items=gs.filter(g=>g.st===s.id&&g.ly===ly&&g.n>=mn&&(!q||g.th.toLowerCase().includes(q)||g.fr.some(([,f])=>(f.q+f.tx).toLowerCase().includes(q)))).sort((a,b)=>b.n-a.n||(b.svA||0)-(a.svA||0)).map(g=>card(g,N));
   }
   put(r,i+2,cc(i,last?'last':''),cellItems(s.id+'|'+ly,items));
  });
  r++;
 }
 h+=`<p class="hint">Нажмите на этап — откроется его сводка, на карточку — цитаты. Строки сворачиваются по стрелке слева.</p><div class="board"><div class="bgrid" style="grid-template-columns:var(--lw) repeat(${n},${CW}px)">${C.join('')}</div></div>`;
 if(N===1)h+=`<p class="note" style="padding:0 24px">Срез по одному респонденту: на карте всё, что он сказал.</p>`;
 return h;
}
function cellItems(key,arr){
 if(!arr.length)return'<span class="empty">—</span>';
 const lim=ui.all||ui.exp.has(key)?999:4;
 return`<div class="cell">${arr.slice(0,lim).join('')}${arr.length>lim?`<button class="more" data-act="exp" data-k="${esc(key)}">Ещё ${arr.length-lim}</button>`:''}</div>`;
}
function card(g,N){
 const [c,lab]=LYS[g.ly],who=[...g.resp].map(id=>IV.get(id)).filter(Boolean);
 const qf=g.fr.find(([,f])=>f.q);
 const qt=['thought','pain','delight'].includes(g.ly)&&qf?`<q>${esc(trim(qf[1].q.replace(/\s*\(\d+:\d+(:\d+)?\)\s*$/,'').replace(/^«|»$/g,''),110))}</q>`:'';
 return`<button class="cd" data-act="ev" data-k="${esc(g.k)}"><span class="ct"><i class="dot ${c}"></i><span>${esc(g.th)}</span></span>${qt}<span class="cf">${avs(who)}${g.ly==='pain'&&g.svA>=2.5?'<span class="pill pain">Критично</span>':''}<span class="fq">${g.n} из ${N}</span></span></button>`;
}
function oppCard(o){
 return`<button class="cd op" data-act="opp" data-id="${esc(o.id)}"><span class="ct"><i class="ring"></i><span>${esc(o.title)}</span></span>${o.hmw?`<span class="sub">${esc(trim(o.hmw,90))}</span>`:''}${(o.pains||[]).length?`<span class="cf"><span class="pill ghost">${ic('link')}${plural((o.pains||[]).length,'боль','боли','болей')}</span></span>`:''}</button>`;
}
function openStage(id){
 const ivs=selIVs(),i=S.stages.findIndex(s=>s.id===id),s=S.stages[i];if(!s)return;
 const gs=[...agg(ivs).values()].filter(g=>g.st===id),e=emoStats(ivs)[i];
 const sec=(ly,t)=>{const a=gs.filter(g=>g.ly===ly).sort((x,y)=>y.n-x.n||(y.svA||0)-(x.svA||0));return a.length?`<h4>${t} · ${a.length}</h4><div>${a.map(g=>`<button class="pl" data-act="ev" data-k="${esc(g.k)}">${esc(g.th)} · ${g.n}</button>`).join('')}</div>`:''};
 const os=S.opps.filter(o=>o.stage===id);
 $('#drwp').innerHTML=`<button class="x" data-act="close" aria-label="Закрыть">×</button><div class="mut sm">${esc(s.phase||'')} · этап ${i+1}</div><h3>${esc(s.name)}</h3>${s.desc?`<p class="mut sm">${esc(s.desc)}</p>`:''}
 <div class="dk"><div><b>${e?sg(e.v):'—'}</b><span>эмоция</span></div><div><b>${gs.filter(g=>g.ly==='pain').length}</b><span>болей</span></div><div><b>${ivs.filter(v=>(v.frags||[]).some(f=>f.st===id)).length}/${ivs.length}</b><span>охват</span></div></div>
 ${sec('pain','Боли')}${sec('delight','Что радует')}${sec('goal','Цели')}${sec('thought','Мысли и сомнения')}${sec('action','Действия')}${sec('touchpoint','Каналы')}
 ${os.length?`<h4>Возможности · ${os.length}</h4><div>${os.map(o=>`<button class="pl" data-act="opp" data-id="${esc(o.id)}">${esc(o.title)}</button>`).join('')}</div>`:''}`;
 $('#drw').classList.add('on');
}

/* --- обзор --- */
function dotCols(vals,color,H=44){
 const mx=Math.max(1,...vals),n=vals.length,W=n*16;
 let o='';vals.forEach((v,i)=>{const k=Math.round(v/mx*6);for(let j=0;j<6;j++)o+=`<circle cx="${i*16+6}" cy="${H-4-j*7}" r="2.6" fill="${j<k?color:'var(--line)'}"/>`});
 return`<svg class="deco" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">${o}</svg>`;
}
function ticks(vals,color){
 const mx=Math.max(1,...vals),W=vals.length*10;
 return`<svg class="deco" viewBox="0 0 ${W} 44" preserveAspectRatio="none" aria-hidden="true">${vals.map((v,i)=>`<rect x="${i*10+2}" y="${42-Math.max(4,v/mx*38)}" width="6" height="${Math.max(4,v/mx*38)}" rx="1.7" fill="${v?color:'var(--line)'}"/>`).join('')}</svg>`;
}
function vOverview(){
 const d=done(),ivs=selIVs(),N=ivs.length;
 if(!d.length)return vMap();
 let h=toolbar(N);
 if(!N)return h+`<div class="empty2"><h2>В срезе нет респондентов</h2><button class="btn" data-act="fclr">Сбросить фильтры</button></div>`;
 const m=agg(ivs),gs=[...m.values()],es=emoStats(ivs),f=finding(ivs);
 const pains=gs.filter(g=>g.ly==='pain').sort((a,b)=>b.n-a.n||(b.svA||0)-(a.svA||0)),crit=pains.filter(g=>g.svA>=2.5).length;
 const allE=avg(ivs.flatMap(v=>(v.frags||[]).filter(x=>x.em!=null).map(x=>+x.em)));
 const F=ivs.reduce((a,v)=>a+(v.frags||[]).length,0);
 const painBy=S.stages.map(s=>pains.filter(g=>g.st===s.id).reduce((a,g)=>a+g.n,0));
 const sp=es.map((e,i)=>e&&[i*20+6,22-e.v*9]).filter(Boolean);
 h+=`<div class="ov"><div class="kg">
  <div class="kcard"><div class="kh"><span>Интервью в срезе</span>${ic('interviews')}</div><b>${N}</b><span class="mut sm">из ${d.length} · ${plural(F,'фрагмент','фрагмента','фрагментов')}</span>${dotCols(S.stages.map(s=>ivs.reduce((a,v)=>a+(v.frags||[]).filter(f=>f.st===s.id).length,0)),'var(--ink)')}</div>
  <div class="kcard"><div class="kh"><span>Средняя эмоция пути</span>${ic('spark')}</div><b class="${allE<-.3?'neg':allE>.3?'pos':''}">${allE!=null?sg(allE):'—'}</b><span class="mut sm">шкала от −2 до +2</span><svg class="deco" viewBox="0 0 ${S.stages.length*20} 44" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="${S.stages.length*20}" y1="22" y2="22" stroke="var(--line)"/>${sp.length>1?`<path d="${smooth(sp)}" fill="none" stroke="var(--teal)" stroke-width="2.5" vector-effect="non-scaling-stroke"/>`:''}</svg></div>
  <div class="kcard"><div class="kh"><span>Боли</span>${ic('filter')}</div><b>${pains.length}</b><span class="mut sm">${crit?plural(crit,'критичная','критичных','критичных'):'критичных нет'}</span>${ticks(painBy,'var(--pain)')}</div>
  <div class="kcard"><div class="kh"><span>Самая низкая точка</span>${ic('map')}</div><b class="small">${f.low>=0&&f.lv<0?esc(S.stages[f.low].name):'—'}</b><span class="mut sm">${f.low>=0&&f.lv<0?'эмоция '+sg(f.lv):'негативных этапов нет'}</span><svg class="deco" viewBox="0 0 ${S.stages.length*16} 44" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">${S.stages.map((s,i)=>`<circle cx="${i*16+8}" cy="34" r="5" fill="${i===f.low&&f.lv<0?'var(--ink)':'var(--line)'}"/>`).join('')}</svg></div>
 </div>
 <div class="panel">${emoJourney(ivs,es,gs)}</div>
 <div class="og">
  <div class="panel"><div class="pt"><div><h2>Главные боли</h2><p class="mut sm">По числу респондентов и силе</p></div><button class="btn" data-act="lyonly" data-k="pain">Только боли на карте</button></div><div class="lst">${pains.slice(0,8).map(g=>`<button class="lr" data-act="ev" data-k="${esc(g.k)}">${avs([...g.resp].map(id=>IV.get(id)).filter(Boolean),2)}<span class="lt2"><b>${esc(g.th)}</b><small>${esc(stName(g.st))}</small></span><span class="pill ${g.svA>=2.5?'pain':g.svA>=1.5?'obs':'act'}">${g.svA>=2.5?'Критично':g.svA>=1.5?'Заметно':'Неудобство'}</span><span class="mut sm nw">${g.n} из ${N}</span>${ic('chev')}</button>`).join('')||'<p class="mut">Болей в срезе нет.</p>'}</div></div>
  <div class="col"><div class="panel"><div class="pt"><div><h2>Питомцы в срезе</h2><p class="mut sm">Доля респондентов, у кого есть такой питомец</p></div></div>${petBreak(ivs)}</div><div class="panel"><div class="pt"><div><h2>Респонденты</h2><p class="mut sm">Последние добавленные</p></div><a class="btn" href="#interviews">Все ${ic('chev')}</a></div><div class="lst">${[...ivs].sort((a,b)=>(b.addedAt||0)-(a.addedAt||0)).slice(0,6).map(v=>`<button class="lr" data-act="goiv" data-id="${esc(v.id)}">${av(v)}<span class="lt2"><b>${esc(rname(v))}</b><small>${esc((v.pets||[]).map(p=>petLabel(p,true)).join('; ')||'питомцы не размечены')}</small></span><span class="pill ${v.status==='done'?'joy':'act'}">${STS[v.status]||v.status}</span>${ic('chev')}</button>`).join('')}</div></div></div>
 </div></div>`;
 return h;
}
function emoJourney(ivs,es,gs){
 const N=ivs.length,pos=v=>(v+2)/4*100;
 const neg=es.filter(e=>e&&e.v<-.05).length,tot=es.filter(Boolean).length;
 let lo=-1,hi=-1;es.forEach((e,i)=>{if(!e)return;if(lo<0||e.v<es[lo].v)lo=i;if(hi<0||e.v>es[hi].v)hi=i});
 const title=tot?`Эмоции ниже нуля на ${neg} из ${tot} этапов`:'Эмоций пока нет';
 const sub=tot?`Самая низкая точка — «${S.stages[lo].name}» (${sg(es[lo].v)}), самая высокая — «${S.stages[hi].name}» (${sg(es[hi].v)}).`:'';
 let h=`<div class="pt"><div><h2>${esc(title)}</h2><p class="mut sm">${esc(sub)}</p></div><button class="btn" data-act="tomap">Открыть карту ${ic('chev')}</button></div>
 <div class="ejh"><span></span><div class="ejax"><span>−2 сильный негатив</span><span>0</span><span>+2 восторг</span></div><span></span><span class="mut sm">Почему так</span></div>`;
 let ph=null;
 S.stages.forEach((s,i)=>{
  if(s.phase!==ph){ph=s.phase;h+=`<div class="ejp">${esc(ph||'Без фазы')}</div>`}
  const e=es[i];
  const per=ivs.map(v=>{const a=(v.frags||[]).filter(f=>f.st===s.id&&f.em!=null).map(f=>+f.em);return a.length?{v,e:avg(a)}:null}).filter(Boolean);
  const pick=ly=>gs.filter(g=>g.st===s.id&&g.ly===ly).sort((a,b)=>b.n-a.n||(b.svA||0)-(a.svA||0)||(ly==='pain'?(a.emA||0)-(b.emA||0):(b.emA||0)-(a.emA||0)))[0];
  const th=gs.filter(g=>g.st===s.id&&g.ly==='thought'&&g.emA!=null).sort((a,b)=>e&&e.v<0?a.emA-b.emA:b.emA-a.emA)[0];
  const pn=pick('pain'),dl=pick('delight'),drv=!e?null:e.v<0?(pn&&['pain','Боль',pn])||(th&&['obs','Мысль',th]):(dl&&['joy','Радует',dl])||(th&&['obs','Мысль',th])||(pn&&['pain','Боль',pn]);
  let bar='';
  if(e){const x=pos(e.v),l=Math.min(x,50),w=Math.abs(x-50);bar=`<i class="ejb ${e.v<0?'n':'p'}" style="left:${l}%;width:${Math.max(w,.6)}%"></i>`}
  const dots=per.map(p=>`<span class="ejd" style="left:${pos(p.e)}%;background:${avC(p.v.id)}" title="${esc(rname(p.v))}: ${sg(p.e)}">${esc(ini(rname(p.v)))}</span>`).join('');
  h+=`<button class="ejr" data-act="stage" data-id="${esc(s.id)}" data-go="1" aria-label="Этап ${i+1}: ${esc(s.name)}, эмоция ${e?sg(e.v):'нет данных'}"><span class="ejn"><span class="sn">${i+1}</span>${esc(s.name)}</span><span class="ejt"><i class="ej0"></i>${bar}${dots}</span><b class="ejv ${e?(e.v<-.05?'neg':e.v>.05?'pos':''):''}">${e?sg(e.v):'—'}</b><span class="ejr2">${drv?`<span class="pill ${drv[0]}">${drv[1]}</span><span>${esc(drv[2].th)}</span>`:'<span></span><span class="mut">нет данных</span>'}</span></button>`;
 });
 h+=`<p class="note">Полоса — средняя эмоция этапа по всем респондентам. Кружки с инициалами — эмоция каждого респондента на этом этапе: если они далеко друг от друга, опыт сильно различается. Нажмите на этап, чтобы открыть его сводку.</p>`;
 return h;
}
function dotMatrix(es,pains){
 const n=S.stages.length,cw=64,W=n*cw,H=250,z=128,R=9;
 let o=`<line x1="0" x2="${W}" y1="${z}" y2="${z}" stroke="var(--line)"/>`;
 es.forEach((e,i)=>{
  const k=e?Math.round(Math.abs(e.v)/2*R):0,neg=e&&e.v<0,x0=i*cw+14;
  for(let c=0;c<4;c++)for(let j=1;j<=R;j++){
   const yU=z-j*10,yD=z+j*10,on=j<=k;
   o+=`<circle cx="${x0+c*10}" cy="${yU}" r="2.2" fill="${on&&!neg?'var(--teal)':'var(--line)'}" opacity="${on&&!neg?1:.7}"/><circle cx="${x0+c*10}" cy="${yD}" r="2.2" fill="${on&&neg?'var(--pain)':'var(--line)'}" opacity="${on&&neg?1:.7}"/>`;
  }
  const pn=pains.filter(g=>g.st===S.stages[i].id).length;
  o+=`<rect x="${i*cw+4}" y="4" width="${cw-8}" height="${H-30}" fill="transparent"><title>${esc(S.stages[i].name)}: ${e?'эмоция '+sg(e.v)+', респондентов '+e.n:'нет данных'}, болей ${pn}</title></rect><text x="${x0+15}" y="${H-6}" class="dl" text-anchor="middle">${i+1}</text>${e?`<text x="${x0+15}" y="14" class="dv" text-anchor="middle" fill="${neg?'var(--pain)':e.v>0?'var(--teal)':'var(--ink)'}">${sg(e.v)}</text>`:''}`;
 });
 return`<div class="dmw"><svg viewBox="0 0 ${W} ${H}" class="dm" role="img" aria-label="Эмоции по этапам">${o}</svg><ol class="dleg">${S.stages.map((s,i)=>`<li><b>${i+1}</b> ${esc(s.name)}</li>`).join('')}</ol></div>`;
}
const HB=[['#0c73fe','#7db8ff'],['#38b6ff','#a8dcff'],['#5b8cff','#b3ccff'],['#16b6d9','#a6e8f5'],['#3d6fe0','#9fc2ff']];
function petBreak(ivs){
 const N=ivs.length,rows=[];
 for(const s of S.tax.species){const c=ivs.filter(v=>ivMatch(v,{species:s.id})).length;if(c)rows.push([s.name,c])}
 for(const d of S.tax.dims)for(const o of d.opts){const c=ivs.filter(v=>ivMatch(v,{[d.id]:o.id})).length;if(c)rows.push([o.name,c,d.name])}
 if(!rows.length)return'<p class="mut">Питомцы не размечены.</p>';
 return'<div class="hbl">'+rows.map(([n,c,dn],i)=>{const p=Math.round(c/N*100),g=HB[i%HB.length];return`<div class="hbr"><div class="row" style="justify-content:space-between"><span>${esc(n)}${dn?` <span class="mut sm">${esc(dn)}</span>`:''}</span><span class="mut sm">${c} из ${N}</span></div><div class="hb"><i style="width:${Math.max(p,8)}%;background:repeating-linear-gradient(120deg,rgba(255,255,255,.28) 0 5px,transparent 5px 10px),linear-gradient(90deg,${g[0]},${g[1]})"><b>${p}%</b></i></div></div>`}).join('')+'</div>';
}

/* --- доказательства --- */
function openEv(k){
 const g=agg(done()).get(k);if(!g)return;
 const N=done().length;
 const ps=S.personas.map((p,i)=>{const c=[...g.resp].filter(id=>p.iids.includes(id)).length;return c?`<span class="pl"><i style="width:8px;height:8px;border-radius:50%;background:${PC[i%PC.length]};margin:6px 6px 0 0"></i>${esc(p.name)}: ${c}</span>`:''}).join('');
 const sc=Object.entries(segCounts(g.resp)).sort((a,b)=>b[1]-a[1]).map(([n,c])=>`<span class="pl">${esc(n)}: ${c}</span>`).join('');
 const opps=S.opps.filter(o=>(o.pains||[]).includes(k));
 $('#drwp').innerHTML=`<button class="x" data-act="close" aria-label="Закрыть">×</button><div class="mut sm">${esc(stName(g.st))} · ${esc(LYN[g.ly])}</div><h3>${esc(g.th)}</h3>
 <p class="sm" style="margin:0 0 8px">${g.n} из ${N} респондентов${g.svA?' · сила '+g.svA.toFixed(1)+' из 3':''}${g.emA!=null?' · эмоция '+sg(g.emA):''}</p><div>${ps}</div>${sc?`<div class="sm" style="margin-top:6px"><span class="mut">Питомцы:</span> ${sc}</div>`:''}
 ${opps.length?`<p class="sm"><b>Возможности:</b> ${opps.map(o=>`<button class="pl" data-act="opp" data-id="${esc(o.id)}">${esc(o.title)}</button>`).join('')}</p>`:''}
 <div class="row" style="margin:12px 0"><input id="ren" value="${esc(g.th)}" style="flex:1" aria-label="Название темы"><button class="btn" data-act="ren" data-k="${esc(k)}">Переименовать</button></div>
 <p class="note" style="margin-top:-4px">Если ввести название другой темы того же этапа и слоя, темы объединятся.</p>
 ${g.fr.map(([iv,f])=>`<div class="ev">${f.q?`<q>${esc(qClean(f.q))}</q>`:''}${f.tx?`<div class="sm" style="margin-top:4px">${esc(f.tx)}</div>`:''}<div class="who"><button data-act="goiv" data-id="${esc(iv.id)}">${esc(rname(iv))}</button>${f.em!=null?' · эмоция '+(f.em>0?'+':'')+f.em:''}${f.sv?' · сила '+f.sv:''}${f.th!==g.th?' · исходно: «'+esc(f.th)+'»':''}</div></div>`).join('')}`;
 $('#drw').classList.add('on');
}
function openOpp(id){
 const o=S.opps.find(o=>o.id===id);if(!o)return;
 const m=agg(done());
 $('#drwp').innerHTML=`<button class="x" data-act="close" aria-label="Закрыть">×</button><div class="mut sm">${esc(stName(o.stage))} · идея</div><h3>${esc(o.title)}</h3>
 ${o.hmw?`<p><b>${esc(o.hmw)}</b></p>`:''}${o.idea?`<p>${esc(o.idea)}</p>`:''}
 ${(o.personas||[]).length?`<p class="sm">Персоны: ${o.personas.map(pid=>esc((S.personas.find(p=>p.id===pid)||{}).name||'')).filter(Boolean).join(', ')}</p>`:''}
 <h4>Опирается на боли</h4>${(o.pains||[]).map(k=>{const g=m.get(k);return g?`<button class="pl" data-act="ev" data-k="${esc(k)}">${esc(g.th)} · ${g.n}</button>`:''}).join('')||'<span class="mut sm">Связанных болей нет</span>'}
 <p style="margin-top:16px"><a href="#opps" data-act="close">Открыть доску идей</a></p>`;
 $('#drw').classList.add('on');
}

/* --- интервью --- */
const SRC={file:'Файл',text:'Текст',table:'Таблица',gsheet:'Google Таблица',drive:'Google Drive',transcript:'Транскрипт',fireflies:'Fireflies',notion:'Notion',confluence:'Confluence',zoom:'Zoom',demo:'Демо'};
const STS={new:'Ждёт разметки',queued:'В очереди',running:'Размечается',done:'Размечено',error:'Ошибка'};
function vIv(){
 const all=[...IV.values()].sort((a,b)=>(b.addedAt||0)-(a.addedAt||0)),qq=ui.ivq.trim().toLowerCase();
 const list=all.filter(v=>(!ui.ivsp||(v.pets||[]).some(p=>p.species===ui.ivsp))&&(!qq||(rname(v)+' '+(v.pets||[]).map(p=>petLabel(p)).join(' ')).toLowerCase().includes(qq)));
 if(!ui.iv||!IV.get(ui.iv))ui.iv=list[0]&&list[0].id;
 const cur=IV.get(ui.iv);
 let h=`<div class="two"><div><div class="row" style="margin-bottom:10px"><button class="btn pri" data-act="add">Добавить интервью</button>${window.claude&&claude.use&&S.drive&&S.drive.id?`<button class="btn" data-act="dsync" ${ui.busy?'disabled':''}>${ic('sync')}Google Drive${planN(ui.dplan)?' · '+planN(ui.dplan):''}</button>`:''}${list.some(v=>v.status==='new'||v.status==='error')&&!ui.busy?'<button class="btn" data-act="runq">Разметить все</button>':''}</div>${all.length>3?`<div class="row" style="margin-bottom:8px"><input type="search" id="ivq" placeholder="Поиск по имени и питомцу" value="${esc(ui.ivq)}" style="flex:1"><select id="ivsp" aria-label="Вид питомца"><option value="">Все виды</option>${S.tax.species.map(s=>`<option value="${esc(s.id)}" ${ui.ivsp===s.id?'selected':''}>${esc(s.name)}</option>`).join('')}</select></div><p class="note" style="margin:0 0 6px">Показано ${list.length} из ${all.length}</p>`:''}<div class="ivl">`;
 h+=list.map(v=>`<button class="ivi" data-act="iv" data-id="${esc(v.id)}" ${v.id===ui.iv?'aria-current="true"':''}><b>${esc(rname(v))}</b>${v.removed?'<span class="badge error">Удалён из папки</span>':`<span class="badge ${v.status}">${STS[v.status]||v.status}</span>`} <span class="mut sm">${esc(SRC[v.source]||v.source)}${v.frags&&v.frags.length?' · '+plural(v.frags.length,'фрагмент','фрагмента','фрагментов'):''}</span>${(v.pets||[]).length?`<span class="sm" style="display:block;margin-top:2px">${esc((v.pets||[]).map(p=>petLabel(p,true)).join('; '))}</span>`:''}</button>`).join('')||'<p class="mut">Интервью пока нет.</p>';
 h+='</div></div><div>';
 if(cur){
  const p=cur.profile||{},pers=S.personas.find(x=>x.iids.includes(cur.id));
  const lab={experience:{first:'Летит впервые',few:'Летал пару раз',frequent:'Летает часто'},route:{domestic:'Внутренние рейсы',international:'Международные рейсы',both:'Внутренние и международные'}};
  const chips=['experience','route'].map(k=>p[k]?`<span class="pl">${esc(lab[k][p[k]]||p[k])}</span>`:'').join('');
  h+=`<div class="row"><input id="ivname" value="${esc(rname(cur))}" style="font-size:20px;font-weight:600;flex:1" aria-label="Обозначение респондента"><span class="badge ${cur.status}">${STS[cur.status]}</span></div>
  <div class="mut sm" style="margin-top:6px">${esc(SRC[cur.source]||cur.source)}${cur.driveMod?' · файл изменён '+esc(fmtT(cur.driveMod)):''}${cur.ref&&String(cur.ref).startsWith('https://')?` · <a href="${esc(cur.ref)}" target="_blank" rel="noopener">открыть файл</a>`:''}${cur.err?' · '+esc(cur.err):''}</div>${cur.removed?`<div class="syn" style="margin:10px 0 0">${ic('folder')}<span class="grow">${cur.manualHide?'Интервью скрыто с карты.':'Файл удалён из папки Google Drive, поэтому интервью скрыто с карты.'}</span><button class="btn" data-act="keepiv" data-id="${esc(cur.id)}">Вернуть на карту</button></div>`:''}
  <div class="prof">${chips}</div>${p.summary?`<p style="margin:0 0 8px">${esc(p.summary)}</p>`:''}
  <div class="row" style="margin:10px 0"><label class="sm">Персона <select id="ivp"><option value="">— без персоны —</option>${S.personas.map(x=>`<option value="${esc(x.id)}" ${pers&&pers.id===x.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label>
  ${TX.get(cur.id)&&!ui.busy&&!demo?`<button class="btn" data-act="reex" data-id="${esc(cur.id)}">${cur.status==='done'?'Разметить заново':'Разметить'}</button>`:''}${cur.status==='done'?`<button class="btn" data-act="segiv" data-id="${esc(cur.id)}">Карта респондента</button>`:''}<button class="btn" data-act="deliv" data-id="${esc(cur.id)}">Удалить</button></div>`;
  const pets=cur.pets||[];
  h+=`<div class="row" style="justify-content:space-between;margin-top:16px"><h2 class="sec" style="margin:0;font-size:18px">Питомцы${pets.length?' · '+pets.length:''}</h2><button class="btn" data-act="edp">${ic('edit')}${ui.edp?'Готово':'Изменить'}</button></div>`;
  h+=ui.edp?pets.map((pt,i)=>`<div class="pet" data-pi="${i}"><input data-pk="name" value="${esc(pt.name)}" placeholder="Кличка" aria-label="Кличка"><input data-pk="breed" value="${esc(pt.breed)}" placeholder="Порода" aria-label="Порода"><select data-pk="species" aria-label="Вид"><option value="">Вид?</option>${S.tax.species.map(s=>`<option value="${esc(s.id)}" ${pt.species===s.id?'selected':''}>${esc(s.name)}</option>`).join('')}</select><input data-pk="kg" type="number" min="0" step="0.1" value="${pt.kg??''}" placeholder="Вес, кг" aria-label="Вес, кг">${dimsFor(pt.species).map(d=>`<select data-pt="${esc(d.id)}" aria-label="${esc(d.name)}"><option value="">${esc(d.name)}?</option>${optsFor(d,pt.species).map(o=>`<option value="${esc(o.id)}" ${(pt.tags||{})[d.id]===o.id?'selected':''}>${esc(o.name)}</option>`).join('')}</select>`).join('')}<button class="ib" data-act="delpet" aria-label="Удалить питомца">×</button></div>`).join('')+`<div class="row" style="margin-top:6px"><button class="btn" data-act="addpet">Добавить питомца</button>${TX.get(cur.id)&&!ui.busy?`<button class="btn" data-act="clsone" data-id="${esc(cur.id)}">Определить питомцев через Claude</button>`:''}</div>`:(pets.length?`<div class="prof">${pets.map(pt=>`<span class="petc">${spIc(pt.species)}${esc(petLabel(pt))}</span>`).join('')}</div>`:`<p class="mut sm">Питомцы не указаны.${st.ro?'':' Нажмите «Изменить», чтобы добавить.'}</p>`)+(!ui.edp&&TX.get(cur.id)&&!ui.busy&&petGaps(cur)?`<button class="more" data-act="clsone" data-id="${esc(cur.id)}">Определить питомцев через Claude</button>`:'');
  const fr=cur.frags||[];
  if(fr.length){
   h+=`<h2 class="sec" style="margin-top:20px">Разметка · ${fr.length}</h2>${st.ro?'':`<p class="note" style="margin-top:-4px">Карандаш открывает правку фрагмента, изменения сохраняются сразу.</p>`}`;
   for(const s of S.stages.concat([{id:'__',name:'Без этапа'}])){
    const fs=fr.filter(f=>s.id==='__'?!S.stages.some(x=>x.id===f.st):f.st===s.id);if(!fs.length)continue;
    h+=`<h3 style="font-size:16px;margin:16px 0 4px">${esc(s.name)}</h3>`;
    h+=fs.map(f=>ui.edf===f.id?`<div class="fred">${`<div class="fr" data-fid="${esc(f.id)}"><select data-f="st" aria-label="Этап">${S.stages.map(x=>`<option value="${esc(x.id)}" ${x.id===f.st?'selected':''}>${esc(x.name)}</option>`).join('')}</select><select data-f="ly" aria-label="Слой">${FL.map(l=>`<option value="${l}" ${l===f.ly?'selected':''}>${LYN[l]}</option>`).join('')}</select><textarea data-f="th" aria-label="Тема">${esc(f.th)}</textarea><select data-f="em" aria-label="Эмоция"><option value="">эмоция</option>${[-2,-1,0,1,2].map(e=>`<option value="${e}" ${f.em===e?'selected':''}>${e>0?'+'+e:e}</option>`).join('')}</select><button class="ib" data-act="delf" aria-label="Удалить фрагмент">×</button>${f.q||f.tx?`<div class="q">${f.q?'«'+esc(qClean(f.q))+'»':''} ${f.tx?esc(f.tx):''}${f.ly==='pain'?` <select data-f="sv" aria-label="Сила боли" style="width:auto;display:inline-block;font-size:13px;padding:2px 4px"><option value="">сила</option>${[1,2,3].map(x=>`<option ${f.sv===x?'selected':''}>${x}</option>`).join('')}</select>`:''}</div>`:''}</div>`}<button class="more" data-act="edf" data-id="${esc(f.id)}">Готово</button></div>`:`<div class="frv"><i class="dot ${LYS[f.ly][0]}"></i><div class="frb"><b>${esc(f.th)}</b>${f.q?`<q>${esc(qClean(f.q))}</q>`:''}${f.tx?`<span class="sm">${esc(f.tx)}</span>`:''}<span class="sm mut">${LYS[f.ly][1]}${f.em!=null?' · эмоция '+(f.em>0?'+':'')+f.em:''}${f.sv?' · сила '+f.sv+' из 3':''}</span></div><button class="ib" data-act="edf" data-id="${esc(f.id)}" aria-label="Изменить фрагмент">${ic('edit')}</button></div>`).join('');
   }
   h+=`<button class="btn" data-act="addf" style="margin-top:10px">Добавить фрагмент вручную</button>`;
  }else if(cur.status==='done')h+=`<p class="mut">В этом интервью не нашлось фрагментов про путь с питомцем.</p><button class="btn" data-act="addf">Добавить фрагмент вручную</button>`;
  const t=TX.get(cur.id);
  if(t)h+=`<details style="margin-top:18px"><summary>Исходный текст · ${plural(t.length,'символ','символа','символов')}</summary><div class="tx">${esc(t.slice(0,60000))}${t.length>60000?'\n…':''}</div></details>`;
 }
 return h+'</div></div>';
}

/* --- персоны --- */
function vP(){
 const d=done();
 let h=`<div class="row" style="justify-content:space-between;margin-bottom:12px"><h2 class="sec" style="margin:0">Персоны</h2>${demo?'':`<button class="btn" data-act="persona" ${ui.busy||d.length<2?'disabled':''}>${S.personas.length?'Пересобрать персоны':'Выделить персоны'}</button>`}</div>`;
 if(!S.personas.length)return h+`<p class="mut">${d.length<2?'Нужно хотя бы два размеченных интервью.':'Claude сгруппирует респондентов по поведению, потребностям и страхам: вид и размер питомца, салон или багаж, опыт перелётов. Персоны можно переименовать и поправить состав.'}</p>`;
 if(d.length<5)h+=`<p class="note" style="margin-top:-6px">Интервью пока ${d.length}. Персоны на такой выборке — рабочая гипотеза, перепроверьте их на следующих интервью.</p>`;
 const m=agg(d);
 h+='<div class="pg">'+S.personas.map((p,i)=>{
  const ivs=d.filter(v=>p.iids.includes(v.id));
  const pp=[...m.values()].filter(g=>g.ly==='pain').map(g=>({g,c:[...g.resp].filter(id=>p.iids.includes(id)).length})).filter(x=>x.c).sort((a,b)=>b.c-a.c||(b.g.svA||0)-(a.g.svA||0)).slice(0,4);
  const spx=[...new Set(ivs.flatMap(v=>(v.pets||[]).map(x=>x.species)).filter(Boolean))];
  return`<div class="pc"><h3><i style="background:${PC[i%PC.length]}"></i>${spx.map(s=>`<span class="pspc" title="${esc(spName(s))}">${spIc(s)}</span>`).join('')}<input data-pn="${esc(p.id)}" value="${esc(p.name)}" style="font-size:19px;font-weight:600;border:0;padding:2px;background:none;flex:1" aria-label="Название персоны"></h3>
  <p class="mut sm" style="margin:6px 0">${esc(p.tagline||'')}</p>
  <svg class="spark" data-p="${esc(p.id)}" data-c="${PC[i%PC.length]}" aria-label="Кривая эмоций персоны"></svg>
  ${(p.traits||[]).length?`<h4>Признаки</h4><ul>${p.traits.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}
  ${(p.needs||[]).length?`<h4>Потребности</h4><ul>${p.needs.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}
  ${(p.fears||[]).length?`<h4>Страхи</h4><ul>${p.fears.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}
  ${pp.length?`<h4>Главные боли</h4>${pp.map(x=>`<button class="pl" data-act="ev" data-k="${esc(x.g.k)}">${esc(x.g.th)} · ${x.c}</button>`).join('')}`:''}
  <h4>Респонденты · ${ivs.length}</h4>${ivs.map(v=>`<button class="pl" data-act="goiv" data-id="${esc(v.id)}">${esc(rname(v))}</button>`).join('')}
  ${p.why?`<p class="note">${esc(p.why)}</p>`:''}
  <div class="row" style="margin-top:10px"><button class="btn pri" data-act="seg" data-k="persona" data-id="${esc(p.id)}" data-go="1">Открыть CJM персоны</button>${demo?'':`<button class="btn" data-act="delp" data-id="${esc(p.id)}">Удалить</button>`}</div></div>`;
 }).join('')+'</div>';
 const free=d.filter(v=>!S.personas.some(p=>p.iids.includes(v.id)));
 if(free.length)h+=`<p class="sm" style="margin-top:16px">Без персоны: ${free.map(v=>`<button class="pl" data-act="goiv" data-id="${esc(v.id)}">${esc(rname(v))}</button>`).join('')}</p>`;
 return h;
}
function drawSpark(svg){
 const p=S.personas.find(p=>p.id===svg.dataset.p);if(!p)return;
 const W=svg.clientWidth||300,H=60,n=S.stages.length,es=emoStats(done().filter(v=>p.iids.includes(v.id)));
 const x=i=>(i+.5)*W/n,y=v=>H/2-v*(H/2-6)/2;
 const pts=es.map((e,i)=>e?x(i)+','+y(e.v):null).filter(Boolean);
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 svg.innerHTML=`<line x1="0" x2="${W}" y1="${H/2}" y2="${H/2}" stroke="currentColor" opacity=".15"/><polyline points="${pts.join(' ')}" fill="none" stroke="${svg.dataset.c}" stroke-width="2"/>`+es.map((e,i)=>e?`<circle cx="${x(i)}" cy="${y(e.v)}" r="3" fill="${svg.dataset.c}"><title>${esc(S.stages[i].name)}: ${e.v.toFixed(1)}</title></circle>`:'').join('');
}

/* --- возможности --- */
function vO(){
 const d=done(),m=agg(d);
 let h=`<div class="row" style="justify-content:space-between;margin-bottom:14px"><p class="mut" style="margin:0;max-width:680px">Каждая идея привязана к этапу пути и к болям из интервью, на которые она отвечает. Нажмите на боль, чтобы увидеть цитаты.</p><button class="btn pri" data-act="opps" ${ui.busy||!d.length?'disabled':''}>${ic('spark')}${S.opps.length?'Предложить идеи заново':'Предложить идеи по болям'}</button></div>`;
 const withI=S.stages.filter(s=>S.opps.some(o=>o.stage===s.id)),without=S.stages.filter(s=>!S.opps.some(o=>o.stage===s.id));
 if(!S.opps.length)h+=`<div class="empty2">${illo()}<h2>Идей пока нет</h2><p class="mut">Claude возьмёт боли с карты и предложит идеи в формате «Как мы могли бы…». Идею можно добавить и вручную на любой этап ниже.</p></div>`;
 let ph=null;
 h+='<div class="ibd">'+withI.map(s=>{
  const i=S.stages.indexOf(s),os=S.opps.filter(o=>o.stage===s.id),pn=[...m.values()].filter(g=>g.st===s.id&&g.ly==='pain').length;
  const head=s.phase!==ph?(ph=s.phase,`<div class="ibp">${esc(ph||'Без фазы')}</div>`):'';
  return head+`<section class="ibs"><div class="ibh"><span class="sn">${i+1}</span><div class="ibt"><b>${esc(s.name)}</b><span class="mut sm">${plural(os.length,'идея','идеи','идей')} · ${plural(pn,'боль','боли','болей')} на этапе</span></div><button class="btn" data-act="addo" data-st="${esc(s.id)}">${ic('plus')}Идея</button></div><div class="ibg">${os.map(o=>ideaCard(o,m)).join('')}</div></section>`;
 }).join('')+'</div>';
 if(without.length)h+=`<div class="ibe"><span class="mut sm">Добавить идею на этап без идей:</span>${without.map(s=>`<button class="pl" data-act="addo" data-st="${esc(s.id)}">+ ${esc(s.name)}</button>`).join('')}</div>`;
 return h;
}
function ideaCard(o,m){
 const ps=(o.personas||[]).map(pid=>(S.personas.find(p=>p.id===pid)||{}).name).filter(Boolean);
 return`<article class="idc" data-oid="${esc(o.id)}">
 <textarea data-o="title" class="idt" rows="2" aria-label="Идея">${esc(o.title)}</textarea>
 ${o.hmw?`<p class="idh">${esc(o.hmw)}</p>`:''}
 <textarea data-o="idea" class="idd" rows="3" placeholder="Как это может работать" aria-label="Описание идеи">${esc(o.idea||'')}</textarea>
 ${(o.pains||[]).length?`<div class="idp"><span class="mut sm">Отвечает на боли</span>${(o.pains||[]).map(k=>{const g=m.get(k);return g?`<button class="pl" data-act="ev" data-k="${esc(k)}">${esc(g.th)}</button>`:''}).join('')}</div>`:''}
 ${ps.length?`<p class="mut sm" style="margin:0">Сильнее касается: ${esc(ps.join(', '))}</p>`:''}
 <div class="idf"><label class="sm mut">Этап <select data-o="stage">${S.stages.map(s=>`<option value="${esc(s.id)}" ${s.id===o.stage?'selected':''}>${esc(s.name)}</option>`).join('')}</select></label><button class="ib" data-act="delo" aria-label="Удалить идею">×</button></div>
 </article>`;
}

/* --- этапы и контекст --- */
function vSet(){
 return`<h2 class="sec">Сценарий и контекст</h2><div class="fset"><label>Сценарий карты<input data-s="scenario" value="${esc(S.scenario)}"></label><label>Продукт, для которого ищем возможности<input data-s="product" value="${esc(S.product)}"></label></div>
 <h2 class="sec">Фазы и этапы пути</h2><p class="note" style="margin-top:-6px">Соседние этапы с одинаковой фазой объединяются на карте под общим заголовком. Описание этапа подсказывает Claude, что к нему относить. После изменения этапов разметьте интервью заново.</p>
 <div>${S.stages.map((s,i)=>`<div class="stg" data-sid="${esc(s.id)}"><b>${i+1}</b><input data-g="phase" value="${esc(s.phase||'')}" placeholder="Фаза" aria-label="Фаза"><input data-g="name" value="${esc(s.name)}" aria-label="Название этапа"><input data-g="desc" value="${esc(s.desc||'')}" aria-label="Описание этапа"><div class="row"><button class="ib" data-act="mv" data-d="-1" aria-label="Выше">↑</button><button class="ib" data-act="mv" data-d="1" aria-label="Ниже">↓</button><button class="ib" data-act="dels" aria-label="Удалить этап">×</button></div></div>`).join('')}</div>
 <div class="row" style="margin-top:10px"><button class="btn" data-act="adds">Добавить этап</button><button class="btn" data-act="defs">Вернуть этапы по умолчанию</button></div>
 ${driveSettings()}
 <h2 class="sec" style="margin-top:28px">Таксономия питомцев</h2><p class="note" style="margin-top:-6px">Виды и измерения задают срезы карты и подсказывают Claude, как размечать питомцев. Для измерения «по весу» укажите верхнюю границу значения в кг, последнее значение оставьте без границы. После изменений нажмите «Переразметить всех» во вкладке «Питомцы».</p>
 <div class="txb"><h3>Виды</h3>${S.tax.species.map((s,i)=>`<div class="txr"><input data-tx="sp" data-i="${i}" data-tf="name" value="${esc(s.name)}" aria-label="Название вида"><input data-tx="sp" data-i="${i}" data-tf="hint" value="${esc(s.hint||'')}" placeholder="Какие животные сюда относятся" aria-label="Подсказка"><button class="ib" data-act="txdel" data-k="sp" data-i="${i}" aria-label="Удалить вид">×</button></div>`).join('')}<button class="more" data-act="txadd" data-k="sp">Добавить вид</button></div>
 ${S.tax.dims.map((d,i)=>`<div class="txb"><div class="row"><input data-tx="dim" data-i="${i}" data-tf="name" value="${esc(d.name)}" style="font-weight:600;flex:1" aria-label="Название измерения"><label class="sm"><input type="checkbox" data-tx="dim" data-i="${i}" data-tf="byKg" ${d.byKg?'checked':''}> по весу</label><button class="ib" data-act="txdel" data-k="dim" data-i="${i}" aria-label="Удалить измерение">×</button></div>
 <div class="fors"><span class="mut">Для видов:</span>${S.tax.species.map(s=>`<label><input type="checkbox" data-tx="dimfor" data-i="${i}" data-sp="${esc(s.id)}" ${(d.for||[]).includes(s.id)?'checked':''}> ${esc(s.name)}</label>`).join('')}<span class="mut">ничего не отмечено — для всех</span></div>
 ${d.opts.map((o,j)=>`<div class="txr"><input data-tx="opt" data-i="${i}" data-j="${j}" data-tf="name" value="${esc(o.name)}" aria-label="Значение"><input data-tx="opt" data-i="${i}" data-j="${j}" data-tf="hint" value="${esc(o.hint||'')}" placeholder="Подсказка для разметки: примеры пород и т. п." aria-label="Подсказка">${d.byKg?`<input type="number" data-tx="opt" data-i="${i}" data-j="${j}" data-tf="max" value="${o.max??''}" placeholder="до, кг" style="width:90px" aria-label="Верхняя граница, кг">`:''}<select data-tx="optfor" data-i="${i}" data-j="${j}" aria-label="Для какого вида"><option value="">все виды</option>${S.tax.species.map(s=>`<option value="${esc(s.id)}" ${(o.for||[])[0]===s.id?'selected':''}>только ${esc(s.name.toLowerCase())}</option>`).join('')}</select><button class="ib" data-act="txdel" data-k="opt" data-i="${i}" data-j="${j}" aria-label="Удалить значение">×</button></div>`).join('')}<button class="more" data-act="txadd" data-k="opt" data-i="${i}">Добавить значение</button></div>`).join('')}
 <div class="row"><button class="btn" data-act="txadd" data-k="dim">Добавить измерение</button><button class="btn" data-act="txreset">Вернуть таксономию по умолчанию</button></div>
 ${demo?'':`<h2 class="sec" style="margin-top:28px">Проект</h2><div class="row"><input id="wipe" placeholder="Напишите УДАЛИТЬ" aria-label="Подтверждение удаления"><button class="btn" data-act="wipe">Удалить все интервью и синтез</button></div>`}`;
}

/* ---------- добавление интервью ---------- */
let mTab=(window.claude&&window.claude.use)?'drive':'file',found=[];
function openAdd(tab){
 mTab=tab||mTab;found=[];
 const T=[['drive','Google Drive'],['file','Файлы'],['text','Вставить текст'],['fireflies','Fireflies'],['zoom','Zoom'],['notion','Notion'],['confluence','Confluence']];
 let b='';
 if(mTab==='file')b=`<div class="drop" id="drop"><p style="margin:0 0 10px">Перетащите файлы сюда</p><label class="btn pri" style="display:inline-flex;align-items:center">Выбрать файлы<input type="file" id="fin" multiple accept=".txt,.md,.docx,.csv,.tsv,.xlsx,.xls,.json,.vtt,.srt" hidden></label></div>
 <p class="note">Транскрипты и заметки: .txt, .md, .docx, .vtt, .srt — по одному интервью в файле. Готовая разметка: .csv или .xlsx с колонками «Респондент», «Этап», «Слой», «Тема» или «Текст»; по желанию «Цитата», «Эмоция» (−2…2 или 1…5), «Сила», «Персона». Таблица попадает на карту без Claude.</p>`;
 if(mTab==='text')b=`<div class="fset" style="margin:0"><label>Имя респондента или название<input id="tt" placeholder="Имя респондента"></label><label>Текст интервью или заметки<textarea id="tb" rows="12"></textarea></label><div><button class="btn pri" data-act="addtext">Добавить</button></div></div>`;
 if(mTab==='fireflies')b=`<div class="row"><input id="fq" placeholder="Поиск: питомец, кошка, перевозка животных" style="flex:1" value="питомец"><button class="btn pri" data-act="ffs">Найти</button></div><div id="fres" class="res"></div>`;
 if(mTab==='zoom')b=`<label class="sm">ID встреч Zoom, по одному в строке<textarea id="zq" rows="4" style="width:100%" placeholder="85746312345"></textarea></label><button class="btn pri" data-act="zoomgo" style="margin-top:8px">Импортировать</button><p class="note">Берутся AI-сводка, заметки и расшифровка из ресурсов встречи, если они доступны вам как организатору или участнику.</p>`;
 if(mTab==='notion')b=`<div class="row"><input id="nq" placeholder="Ссылка на страницу или поиск" style="flex:1"><button class="btn pri" data-act="ns">Найти</button></div><div id="fres" class="res"></div>`;
 if(mTab==='drive')b=`<p style="margin:0 0 10px">Материалы исследования лежат в папке Google Drive. Синхронизация загрузит новые и изменённые файлы и запустит разметку.</p><div class="row">${S.drive&&S.drive.id?`<button class="btn pri" data-act="dsync" ${ui.busy?'disabled':''}>${ic('sync')}Синхронизировать сейчас</button><a class="btn" href="${esc((S.drive.url||'').startsWith('https://')?S.drive.url:'#')}" target="_blank" rel="noopener">${ic('folder')}Открыть папку</a>`:''}<a class="btn" href="#setup" data-act="mclose">Настроить папку</a></div>${planN(ui.dplan)?`<p class="note">Сейчас в папке ${planN(ui.dplan)} изменений к загрузке.</p>`:''}${S.drive&&S.drive.last?`<p class="note">Последняя синхронизация: ${esc(fmtT(S.drive.last))}</p>`:''}`;
 if(mTab==='confluence')b=`<label class="sm">Ссылки на страницы Confluence, по одной в строке<textarea id="cq" rows="4" style="width:100%" placeholder="https://your-site.atlassian.net/wiki/spaces/…/pages/123456/…"></textarea></label><button class="btn pri" data-act="cfgo" style="margin-top:8px">Импортировать</button>`;
 $('#mdlp').innerHTML=`<button class="x" data-act="mclose" aria-label="Закрыть">×</button><h3 style="font-size:22px;margin:4px 0">Добавить интервью</h3><div class="tabs">${T.map(([k,n])=>`<button class="chip" data-act="mtab" data-k="${k}" aria-pressed="${k===mTab}">${n}</button>`).join('')}</div>${b}<div id="mst" class="note"></div>`;
 $('#mdl').classList.add('on');
 const dz=$('#drop');
 if(dz){dz.ondragover=e=>{e.preventDefault();dz.classList.add('ov2')};dz.ondragleave=()=>dz.classList.remove('ov2');dz.ondrop=e=>{e.preventDefault();dz.classList.remove('ov2');files([...e.dataTransfer.files])};$('#fin').onchange=e=>files([...e.target.files])}
}
const mst=t=>{const e=$('#mst');if(e)e.textContent=t};
function addIV(title,source,text,ref){
 leaveDemo();
 if(text.length>400000){text=text.slice(0,400000);toast('Текст интервью обрезан до 400 тысяч символов')}
 const id=uid(),al=nextAlias(),iv={id,alias:al,title:al,source,ref:ref||'',status:'new',addedAt:Date.now(),profile:{},frags:[]};
 IV.set(id,iv);TX.set(id,text);saveTX(id,text);saveIV(iv);ui.iv=id;return iv;
}
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('не загрузилась библиотека'));document.body.appendChild(s)})}
function csv(t){
 const d=[';',',','\t'].sort((a,b)=>t.split('\n')[0].split(b).length-t.split('\n')[0].split(a).length)[0];
 const rows=[];let r=[],c='',q=false;
 for(let i=0;i<t.length;i++){const ch=t[i];
  if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}
  else if(ch==='"')q=true;else if(ch===d){r.push(c);c=''}else if(ch==='\n'){r.push(c);rows.push(r);r=[];c=''}else if(ch!=='\r')c+=ch}
 if(c||r.length){r.push(c);rows.push(r)}
 return rows.filter(r=>r.some(x=>x.trim()));
}
async function files(fs){
 let n=0;
 for(const f of fs){
  const ext=f.name.split('.').pop().toLowerCase(),base=f.name.replace(/\.[^.]+$/,'');
  try{
   mst('Читаю '+f.name+'…');
   if(ext==='docx'){if(!window.mammoth)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js');const r=await mammoth.extractRawText({arrayBuffer:await f.arrayBuffer()});addIV(base,'file',r.value);n++}
   else if(ext==='xlsx'||ext==='xls'){if(!window.XLSX)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js');const wb=XLSX.read(await f.arrayBuffer());const rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:''}).map(r=>r.map(String));n+=table(rows,base)}
   else if(ext==='csv'||ext==='tsv'){n+=table(csv(await f.text()),base)}
   else{let t=await f.text();if(ext==='vtt'||ext==='srt')t=t.split('\n').filter(l=>!/-->/.test(l)&&!/^\d+\s*$/.test(l)&&l.trim()!=='WEBVTT').join('\n');addIV(base,'file',t);n++}
  }catch(e){toast('Не удалось прочитать '+f.name+': '+(e.message||e))}
 }
 mst('');
 if(n){$('#mdl').classList.remove('on');toast('Добавлено: '+n);render();runQ()}
}
function table(rows,name,extra){
 if(rows.length<2)throw new Error('пустая таблица');
 const H=rows[0].map(h=>h.toLowerCase().trim());
 const col=keys=>H.findIndex(h=>keys.some(k=>h.includes(k)));
 const C={r:col(['респондент','respondent','участник','интервью','interview','user','имя','name']),st:col(['этап','stage','шаг','step','фаза','phase']),ly:col(['слой','тип','type','layer','категор','category']),th:col(['тема','theme','инсайт','insight','кластер','cluster']),tx:col(['текст','text','описание','description','наблюдение','observation','note','заметк']),q:col(['цитат','quote','verbatim']),em:col(['эмоц','emotion','настроен','sentiment','оценк','score']),sv:col(['сила','severity','критичн','важност','impact']),p:col(['персона','persona','сегмент','segment']),sp:H.findIndex(h=>/^вид$|вид живот|вид питом|species|^животное/.test(h)),br:H.findIndex(h=>/порода|breed/.test(h)),kg:H.findIndex(h=>/^вес|weight/.test(h))};
 if(C.st<0||(C.th<0&&C.tx<0)){
  // не разметка — считаем текстом
  addIV(name,'file',rows.map(r=>r.join(' | ')).join('\n'));return 1;
 }
 leaveDemo();
 const get=(r,i)=>i>=0?String(r[i]??'').trim():'';
 const lyOf=v=>{v=v.toLowerCase();return /бол|pain|проблем|барьер|frustr/.test(v)?'pain':/цел|goal|задач|jtbd|потребн|need/.test(v)?'goal':/действ|action|делает/.test(v)?'action':/точк|touch|канал|channel/.test(v)?'touchpoint':/рад|delight|позитив|gain|плюс|wow/.test(v)?'delight':'thought'};
 const vals=[...new Set(rows.slice(1).map(r=>get(r,C.st)).filter(Boolean))];
 const stOf={};
 for(const v of vals){
  const lv=v.toLowerCase(),num=parseInt(v);
  let s=S.stages.find(s=>s.name.toLowerCase()===lv)||S.stages.find(s=>s.name.toLowerCase().includes(lv)||lv.includes(s.name.toLowerCase()));
  if(!s&&String(num)===v&&S.stages[num-1])s=S.stages[num-1];
  if(!s){s={id:'s'+uid().slice(0,6),name:v,desc:''};S.stages.push(s)}
  stOf[v]=s.id;
 }
 const emOf=v=>{if(v==='')return null;const x=parseFloat(String(v).replace(',','.'));if(isNaN(x)){const l=v.toLowerCase();return /негат|плох|neg/.test(l)?-1:/позит|хорош|pos/.test(l)?1:null}return x>=1&&x<=5&&!String(v).includes('-')&&C.em>=0&&rows.slice(1).some(r=>parseFloat(get(r,C.em))>2)?Math.round(x-3):Math.max(-2,Math.min(2,Math.round(x)))};
 const by=new Map(),pmap=new Map();
 rows.slice(1).forEach(r=>{
  const rn=get(r,C.r)||name,stv=get(r,C.st);if(!stv)return;
  if(!by.has(rn)){const al=nextAlias();by.set(rn,Object.assign({id:uid(),alias:al,title:al,source:'table',ref:name,status:'done',addedAt:Date.now(),doneAt:Date.now(),profile:{},frags:[]},extra||{}));IV.set(by.get(rn).id,by.get(rn))}
  const iv=by.get(rn),tx=get(r,C.tx),q=get(r,C.q);
  const th=get(r,C.th)||(tx.length>70?tx.slice(0,68)+'…':tx)||q.slice(0,68);
  const ly=lyOf(get(r,C.ly));
  const sv=parseInt(get(r,C.sv));
  iv.frags.push({id:uid(),st:stOf[stv],ly,th,tx:get(r,C.th)?tx:'',q,em:emOf(get(r,C.em)),sv:ly==='pain'&&sv>=1?Math.min(3,sv):null});
  const spv=get(r,C.sp).toLowerCase(),brv=get(r,C.br),kgv=parseFloat(get(r,C.kg).replace(',','.'));
  if(spv||brv){const sid=(S.tax.species.find(s=>s.name.toLowerCase()===spv||s.id===spv)||{}).id||(/кош|кот|cat/.test(spv)?'cat':/соб|пёс|пес|щен|dog/.test(spv)?'dog':spv?'other':'');const key=sid+'|'+brv+'|'+(kgv||'');iv._pk=iv._pk||new Set();if(!iv._pk.has(key)){iv._pk.add(key);(iv._pets=iv._pets||[]).push({breed:brv,species:sid,kg:kgv>0?kgv:null,tags:{}})}}
  const pn=get(r,C.p);if(pn){if(!pmap.has(pn))pmap.set(pn,new Set());pmap.get(pn).add(iv.id)}
 });
 for(const iv of by.values()){iv.pets=cleanPets(iv._pets||[]);delete iv._pets;delete iv._pk;IV.set(iv.id,iv);saveIV(iv);TX.set(iv.id,'');}
 for(const [pn,ids] of pmap){let p=S.personas.find(p=>p.name===pn);if(!p){p={id:uid(),name:pn,tagline:'Из таблицы',traits:[],needs:[],fears:[],iids:[]};S.personas.push(p)}S.personas.forEach(x=>x.iids=x.iids.filter(i=>!ids.has(i)));p.iids.push(...ids)}
 saveS();ui.iv=[...by.values()][0]&&[...by.values()][0].id;
 return by.size;
}

/* --- коннекторы --- */
async function mcpCall(server,tool,input){
 if(!(window.claude&&claude.use))throw{code:'capability_disabled'};
 const m=await claude.use('mcp');if(!m)throw{code:'capability_disabled'};
 return m.callTool(server,tool,input);
}
function mcpErr(e,server){
 const c=e&&e.code;
 return({needs_reauth:`Переподключите ${server} в настройках claude.ai → Коннекторы`,server_not_connected:`${server} не подключён — проверьте настройки claude.ai → Коннекторы`,selection_required:`Выберите, какой из коннекторов ${server} использовать`,not_in_manifest:`Доступ к ${server} для этой страницы не разрешён`,blocked_by_policy:`Этот инструмент ${server} недоступен`,approval_required:'Нужно ваше разрешение на вызов. Нажмите кнопку ещё раз и разрешите',server_unavailable:`${server} сейчас не отвечает, попробуйте позже`,response_too_large:'Ответ слишком большой для страницы',capability_disabled:'Коннекторы недоступны в этом просмотре — откройте страницу на claude.ai',not_granted:'Коннекторы недоступны в этом просмотре',held_export:e.message||'Коннекторы недоступны для этой страницы',tool_error:'Сервис вернул ошибку: '+String(e.message||'').slice(0,160)})[c]||('Ошибка: '+(e&&(e.message||c)||''));
}
function resText(r){const t=(r.content||[]).filter(b=>b.type==='text').map(b=>b.text).join('\n\n');return t||JSON.stringify(r.payload??r.structuredContent??'',null,1)}
function findItems(r){
 const out=[],seen=new Set();
 const walk=x=>{if(Array.isArray(x))x.forEach(walk);else if(x&&typeof x==='object'){const id=x.id||x.transcriptId||x.url||x.uuid;const t=x.title||x.name||x.topic;if(id&&typeof t==='string'&&!seen.has(String(id))){seen.add(String(id));out.push({id:String(id),url:typeof x.url==='string'?x.url:'',title:t,date:x.dateString||x.date||x.timestamp||x.last_edited_time||x.created_time||''})}else Object.values(x).forEach(walk)}};
 walk(r.structuredContent);walk(r.payload);
 for(const b of r.content||[])if(b.type==='text'){try{walk(JSON.parse(b.text))}catch(e){}}
 return out;
}
function showFound(kind){
 const el=$('#fres');if(!el)return;
 el.innerHTML=found.length?found.map((f,i)=>`<label><input type="checkbox" data-i="${i}"><span><b>${esc(f.title)}</b><br><span class="mut">${esc(fmtD(f.date))}</span></span></label>`).join('')+`<div><button class="btn pri" data-act="imp" data-k="${kind}">Импортировать выбранные</button></div>`:'<p class="mut sm">Ничего не нашлось.</p>';
}
function fmtD(d){if(!d)return'';const n=+d;const x=new Date(isNaN(n)?d:n);return isNaN(x)?String(d):x.toLocaleDateString('ru-RU')}
async function ffSearch(){
 const q=$('#fq').value.trim();if(!q)return;mst('Ищу в Fireflies…');
 try{const r=await mcpCall('Fireflies','fireflies_search',{query:q.includes(':')?q:`keyword:"${q.replace(/"/g,'')}" limit:30`,format:'json'});found=findItems(r);mst('');showFound('ff')}
 catch(e){mst(mcpErr(e,'Fireflies'))}
}
async function nSearch(){
 const q=$('#nq').value.trim();if(!q)return;
 if(/^https?:\/\//.test(q)){found=[{id:q,title:q}];return importSel('notion',[0])}
 mst('Ищу в Notion…');
 try{const r=await mcpCall('Notion','notion-search',{query:q,page_size:25});found=findItems(r);mst('');showFound('notion')}
 catch(e){mst(mcpErr(e,'Notion'))}
}
async function importSel(kind,idx){
 const pick=idx||[...document.querySelectorAll('#fres input:checked')].map(i=>+i.dataset.i);
 if(!pick.length)return mst('Отметьте хотя бы одно');
 let n=0;
 for(const i of pick){
  const f=found[i];mst(`Загружаю ${n+1} из ${pick.length}: ${f.title}`);
  try{
   if(kind==='ff'){const r=await mcpCall('Fireflies','fireflies_get_transcript',{transcriptId:f.id});addIV(f.title,'fireflies',resText(r),f.id)}
   if(kind==='notion'){const r=await mcpCall('Notion','notion-fetch',{id:f.url||f.id,include_transcript:true});const t=resText(r);const tm=t.match(/title[">:\s]+([^\n"<]{3,120})/i);addIV(f.title.startsWith('http')&&tm?tm[1]:f.title,'notion',t,f.url||f.id)}
   n++;
  }catch(e){mst(mcpErr(e,kind==='ff'?'Fireflies':'Notion'));return}
 }
 $('#mdl').classList.remove('on');toast('Импортировано: '+n);render();runQ();
}
async function lines(sel,fn,server){
 const ls=$(sel).value.split('\n').map(s=>s.trim()).filter(Boolean);if(!ls.length)return;
 let n=0;
 for(const l of ls){mst(`Загружаю ${n+1} из ${ls.length}…`);try{await fn(l);n++}catch(e){mst(mcpErr(e,server));return}}
 $('#mdl').classList.remove('on');toast('Импортировано: '+n);render();runQ();
}
const zoomOne=async id=>{const r=await mcpCall('Zoom for Claude','get_meeting_assets',{meetingId:id.replace(/\s/g,'')});const p=r.payload||{};addIV((p.topic||p.meeting_topic||(p.meeting_summary&&p.meeting_summary.title))||'Zoom '+id,'zoom',resText(r),id)};
const cfOne=async u=>{let host;try{host=new URL(u).hostname}catch(e){throw{code:'x',message:'некорректная ссылка'}}const r=await mcpCall('Atlassian MCP','getConfluenceContent',{cloudId:host,contentUrl:u,detail:'full',content_format:'markdown'});const p=r.payload||{};addIV(p.title||u,'confluence',resText(r),u)};

/* ---------- Google Drive: синхронизация с папкой ---------- */
const GD='Google Drive';
const folderIdOf=u=>{u=String(u||'').trim();const m=u.match(/folders\/([\w-]{10,})/)||u.match(/[?&]id=([\w-]{10,})/)||u.match(/^([\w-]{20,})$/);return m?m[1]:''};
const fmtT=t=>t?new Date(t).toLocaleString('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'';
function kindOf(f){
 const mt=f.mimeType||'',ext=String(f.fileExtension||(f.title||'').split('.').pop()||'').toLowerCase();
 if(mt==='application/vnd.google-apps.folder')return null;
 if(mt==='application/vnd.google-apps.spreadsheet'||/spreadsheetml|ms-excel|opendocument\.spreadsheet|text\/csv|tab-separated/.test(mt)||['csv','tsv','xlsx','xls','ods'].includes(ext))return'table';
 if(/^text\//.test(mt)||mt==='application/vnd.google-apps.document'||/pdf|msword|wordprocessingml|opendocument\.text|rtf/.test(mt)||['md','txt','docx','doc','pdf','rtf','odt','vtt','srt'].includes(ext))return'text';
 if(/^(video|audio)\//.test(mt))return'media';
 return null;
}
const driveOn=()=>!!(window.claude&&claude.use&&S.drive&&S.drive.id);
async function driveList(){
 const out=[];let tok;
 for(let i=0;i<10;i++){
  const r=await mcpCall(GD,'search_files',Object.assign({query:`'${S.drive.id}' in ancestors and trashed = false`,excludeContentSnippets:true,pageSize:100},tok?{pageToken:tok}:{}));
  let p=r.payload;if(!p||!p.files){try{p=JSON.parse(resText(r))}catch(e){p={}}}
  out.push(...(p.files||[]));tok=p.nextPageToken;if(!tok)break;
 }
 return out.filter(f=>f&&f.id&&kindOf(f));
}
function drivePlan(files){
 const by=new Map();for(const v of IV.values())if(v.driveId){if(!by.has(v.driveId))by.set(v.driveId,[]);by.get(v.driveId).push(v)}
 const ids=new Set(files.map(f=>f.id));
 return{
  add:files.filter(f=>!by.has(f.id)),
  chg:files.filter(f=>by.has(f.id)&&f.modifiedTime&&by.get(f.id).some(v=>!v.removed&&(!v.driveMod||f.modifiedTime>v.driveMod))),
  back:files.filter(f=>by.has(f.id)&&by.get(f.id).some(v=>v.removed&&!v.manualHide)),
  gone:[...by.entries()].filter(([id,vs])=>!ids.has(id)&&vs.some(v=>!v.removed&&!v.keep)).map(([id,vs])=>({id,vs})),
  total:files.length
 };
}
const planN=p=>p?p.add.length+p.chg.length+p.gone.length+p.back.length:0;
function driveText(r){
 let t=resText(r);
 try{const j=JSON.parse(t);t=j.content??j.text??j.fileContent??j.body??t}catch(e){}
 return typeof t==='string'?t:JSON.stringify(t);
}
const scrubHead=(t,al)=>t.replace(/^[^\n]*\.(mp4|m4a|mp3|wav|mov|webm|mkv)\s*\n/i,'Интервью: '+al+'\n');
function tableRows(t){
 // ищем в тексте таблицу с колонками «Этап» и «Тема»/«Текст»; Sheets и XLSX приходят как CSV или Markdown, иногда по листам
 const parts=t.split(/^#{1,3} .*$/m).map(s=>s.trim()).filter(Boolean);
 for(const s of parts.length?parts:[t]){
  const ls=s.split('\n').filter(l=>l.trim());
  let rows=ls.filter(l=>l.trim().startsWith('|')).length>1?ls.filter(l=>l.trim().startsWith('|')&&!/^\|?[\s:|-]+\|?$/.test(l.trim())).map(l=>l.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim())):csv(s);
  if(rows.length<2)continue;
  const H=rows[0].map(x=>String(x).toLowerCase());
  const has=ks=>H.some(x=>ks.some(k=>x.includes(k)));
  if(has(['этап','stage','шаг','step','фаза','phase'])&&has(['тема','theme','инсайт','insight','кластер','текст','text','описание','наблюдение','заметк']))return rows;
 }
 return null;
}
async function driveCheck(){
 if(!driveOn()||ui.busy)return;
 try{ui.dplan=drivePlan(await driveList());ui.derr='';}
 catch(e){ui.dplan=null;ui.derr=mcpErr(e,GD)}
 render();
}
async function driveSync(silent){
 if(st.ro)return;
 if(ui.busy)return;
 if(!(window.claude&&claude.use))return toast('Синхронизация с Google Drive работает, когда SaloWay открыт в Claude');
 if(!S.drive||!S.drive.id){location.hash='setup';return toast('Укажите папку Google Drive в «Этапах и таксономии»')}
 ui.busy=true;ui.qmsg='Проверяю папку Google Drive…';render();
 const res={add:0,chg:0,gone:0,back:0,err:[]};
 try{
  const P=drivePlan(await driveList());
  for(const f of P.back){for(const v of IV.values())if(v.driveId===f.id&&v.removed&&!v.manualHide){v.removed=false;saveIV(v)}res.back++}
  for(const g of P.gone){g.vs.forEach(v=>{if(!v.keep){v.removed=true;saveIV(v)}});res.gone++}
  const todo=[...P.add.map(f=>[f,'add']),...P.chg.map(f=>[f,'chg'])];
  let k=0;
  for(const [f,mode] of todo){
   ui.qmsg=`Загружаю файлы из Google Drive: ${++k} из ${todo.length}…`;render();
   try{
    let t=driveText(await mcpCall(GD,'read_file_content',{fileId:f.id}));
    if(!t||!t.trim())throw new Error(kindOf(f)==='media'?'у записи нет расшифровки':'пустой файл');
    const extra={source:'drive',ref:f.viewUrl||'',driveId:f.id,driveMod:f.modifiedTime||''};
    const old=[...IV.values()].filter(v=>v.driveId===f.id);
    const rows=kindOf(f)==='table'?tableRows(t):null;
    if(rows){
     for(const v of old){IV.delete(v.id);TX.delete(v.id);S.personas.forEach(p=>p.iids=p.iids.filter(x=>x!==v.id));del(st.base+'/lists/interviews/'+v.id)}
     leaveDemo();table(rows,'Google Drive',extra);
    }else if(old.length){
     const v=old[0];t=scrubHead(t,v.alias);if(t.length>400000)t=t.slice(0,400000);
     TX.set(v.id,t);saveTX(v.id,t);Object.assign(v,extra,{status:'new',err:'',removed:false});saveIV(v);
    }else{
     const v=addIV('','drive',t,extra.ref),t2=scrubHead(TX.get(v.id),v.alias);
     if(t2!==TX.get(v.id)){TX.set(v.id,t2);saveTX(v.id,t2)}
     Object.assign(v,extra);saveIV(v);
    }
    mode==='chg'?res.chg++:res.add++;
   }catch(e){res.err.push(e.message||mcpErr(e,GD))}
  }
  S.drive.last=Date.now();saveS();ui.dplan=drivePlan(await driveList().catch(()=>[]));
 }catch(e){ui.busy=false;ui.qmsg='';render();return toast(mcpErr(e,GD),null,null,9000)}
 ui.busy=false;ui.qmsg='';render();
 const parts=[res.add&&plural(res.add,'новый файл','новых файла','новых файлов'),res.chg&&plural(res.chg,'изменённый','изменённых','изменённых'),res.gone&&plural(res.gone,'удалён из папки','удалены из папки','удалены из папки'),res.back&&plural(res.back,'вернулся','вернулись','вернулись')].filter(Boolean);
 if(!silent||parts.length||res.err.length) toast(parts.length?'Google Drive: '+parts.join(', ')+(res.err.length?'. Не удалось прочитать: '+res.err.length:''):(res.err.length?'Не удалось прочитать файлы: '+res.err.join('; '):'Google Drive: новых изменений нет'),null,null,9000);
 runQ();
}
function driveBlock(){
 if(!(window.claude&&claude.use)||st.ro)return'';
 const n=planN(ui.dplan);
 return`<button class="dsb" data-act="dsync" ${ui.busy?'disabled':''} title="Забрать новые и изменённые файлы из папки">${ic('sync')}<span><b>Синхронизировать</b><small>${S.drive&&S.drive.id?(S.drive.last?'Google Drive · '+fmtT(S.drive.last):'Google Drive · ещё не синхронизировали'):'Папка не указана'}</small></span>${n?`<em>${n}</em>`:''}</button>`;
}
function driveBanner(){
 if(!driveOn()||ui.busy)return'';
 if(ui.derr)return`<div class="syn">${ic('folder')}<span class="grow">Не удалось проверить папку Google Drive: ${esc(ui.derr)}</span><button class="btn" data-act="dcheck">Проверить снова</button></div>`;
 const p=ui.dplan;if(!planN(p))return'';
 const parts=[p.add.length&&plural(p.add.length,'новый файл','новых файла','новых файлов'),p.chg.length&&plural(p.chg.length,'изменённый','изменённых','изменённых'),p.gone.length&&plural(p.gone.length,'удалён','удалены','удалены'),p.back.length&&plural(p.back.length,'вернулся','вернулись','вернулись')].filter(Boolean);
 return`<div class="syn">${ic('folder')}<span class="grow">В папке Google Drive: ${esc(parts.join(', '))}. Синхронизация загрузит их и запустит разметку.</span><button class="btn pri" data-act="dsync">${ic('sync')}Синхронизировать сейчас</button></div>`;
}
function driveSettings(){
 const on=window.claude&&claude.use;
 return`<h2 class="sec" style="margin-top:28px">Источник данных: папка Google Drive</h2>
 <p class="note" style="margin-top:-6px">Все материалы исследования лежат в одной папке. Кнопка «Синхронизировать» забирает из неё новые и изменённые файлы, включая вложенные папки, и запускает разметку. ${on?'':'<b>Синхронизация работает, только когда SaloWay открыт как артефакт в Claude с коннектором Google Drive.</b>'}</p>
 <div class="fset"><label>Ссылка на папку<input id="dfold" value="${esc((S.drive&&S.drive.url)||'')}" placeholder="https://drive.google.com/drive/folders/…"></label></div>
 <div class="txb"><h3>Как обрабатываются файлы</h3><ul class="sm" style="margin:4px 0;padding-inline-start:18px;line-height:1.6">
  <li><b>Транскрипты и заметки</b> (Google Docs, .md, .txt, .docx, .pdf) — по одному интервью в файле, Claude размечает их сам.</li>
  <li><b>Таблицы с готовой разметкой</b> (Google Sheets, .xlsx, .csv) в формате SaloWay — сразу попадают на карту. Таблица без колонок «Этап» и «Тема» или «Текст» считается транскриптом.</li>
  <li><b>Записи встреч</b> (видео и аудио) — если у Google есть их расшифровка.</li>
  <li><b>Файл изменился</b> — интервью размечается заново, ручные правки его разметки пропадут.</li>
  <li><b>Файл удалён из папки</b> — интервью скрывается с карты и помечается; его можно вернуть во вкладке «Интервью».</li>
  <li><b>Синтез</b> (темы, персоны, идеи) после синхронизации не запускается сам — нажмите «Запустить синтез», когда будете готовы.</li>
  <li><b>Имена</b> из названий файлов и текстов не сохраняются: каждое интервью получает обозначение «Респондент N».</li>
 </ul><div class="row" style="margin-top:8px">${on?`<button class="btn pri" data-act="dsync" ${ui.busy?'disabled':''}>${ic('sync')}Синхронизировать сейчас</button>`:''}${S.drive&&S.drive.last?`<span class="mut sm">Последняя синхронизация: ${esc(fmtT(S.drive.last))}</span>`:''}${S.drive&&S.drive.url?`<a class="btn" href="${esc(S.drive.url.startsWith('https://')?S.drive.url:'#')}" target="_blank" rel="noopener">${ic('folder')}Открыть папку</a>`:''}</div></div>`;
}

/* ---------- разметка через Claude ---------- */
function exPrompt(iv,chunk,k,n){
 return`Ты — опытный UX-исследователь. Разметь фрагмент транскрипта глубинного интервью для карты пути клиента (CJM) по сценарию «${S.scenario}».

Этапы пути (id — название — что сюда относится):
${S.stages.map(s=>`${s.id} — ${s.name} — ${s.desc||''}`).join('\n')}

Слои:
goal — цель или задача человека на этапе (что он пытается сделать, JTBD)
action — что он делает
touchpoint — канал или точка контакта (сайт или приложение, колл-центр, ветклиника, стойка регистрации, чат, форум…)
thought — мысль, сомнение, вопрос в голове
pain — проблема, барьер, страх, лишнее усилие
delight — что понравилось, помогло, сняло тревогу

Правила:
- Только опыт респондента. Вопросы и реплики интервьюера не размечай.
- Ничего не выдумывай. Каждый пункт подтверждён цитатой q: дословный отрывок из текста, до 200 символов.
- th — короткая обобщённая тема из 3–7 слов, понятная без контекста и одинаковая по смыслу у разных людей. Пример: «Непонятно, какие справки нужны», а не «Маша не знала про справку».
- tx — одно предложение пересказа конкретики этого человека.
- em — эмоция от -2 (сильный негатив) до 2 (восторг), null, если неясно.
- sv — только для pain: 1 — неудобство, 2 — заметная проблема, 3 — блокер или риск отказаться от поездки. Для остальных слоёв null.
- Если фрагмент не относится ни к одному этапу, пропусти его. Один и тот же момент можно разметить в нескольких слоях.
- Профиль заполни по тому, что сказано в этом фрагменте; чего нет — null. Не указывай имена людей и клички питомцев: исследование анонимное.
- pets — все питомцы респондента, о которых говорится в этом фрагменте, по таксономии ниже. Только id из таксономии; измерение без данных не указывай; вес — только если назван. Нет данных — пустой массив.

Таксономия питомцев:
${taxText()}

Верни ТОЛЬКО JSON без пояснений:
{"profile":{"experience":"first"|"few"|"frequent"|null,"route":"domestic"|"international"|"both"|null,"summary":"1–2 предложения о человеке и его поездке"|null},"pets":[{"name":строка|null,"breed":строка|null,"species":"id вида","kg":число|null,"tags":{"id измерения":"id значения"}}],"items":[{"st":"id этапа","ly":"слой","th":"тема","tx":"пересказ","q":"цитата","em":число|null,"sv":число|null}]}

Интервью «${iv.title}», часть ${k} из ${n}.
ТРАНСКРИПТ:
<<<
${chunk}
>>>`;
}
function chunks(t,size=36000){const out=[];let i=0;while(i<t.length){let j=Math.min(t.length,i+size);if(j<t.length){const nl=t.lastIndexOf('\n',j);if(nl>i+size*.6)j=nl}out.push(t.slice(i,j));i=j}return out.length?out:['']}
async function extract(iv){
 const t=TX.get(iv.id)||'';const cs=chunks(t),ids=new Set(S.stages.map(s=>s.id));
 iv.status='running';iv.err='';render();
 const frags=[],prof={};let pets=[];
 for(let k=0;k<cs.length;k++){
  ui.qmsg=`Размечаю «${iv.title}»${cs.length>1?`: часть ${k+1} из ${cs.length}`:''}…`;render();
  const r=await askJSON(exPrompt(iv,cs[k],k+1,cs.length),'default');
  for(const [a,b] of Object.entries(r.profile||{}))if(b!=null&&b!==''&&prof[a]==null)prof[a]=b;
  if(Array.isArray(r.pets)&&r.pets.length>pets.length)pets=r.pets;
  for(const x of r.items||[]){
   if(!ids.has(x.st)||!FL.includes(x.ly)||!x.th)continue;
   const em=x.em==null||x.em===''?null:Math.max(-2,Math.min(2,Math.round(+x.em)));
   frags.push({id:uid(),st:x.st,ly:x.ly,th:String(x.th).trim(),tx:String(x.tx||''),q:String(x.q||''),em:isNaN(em)?null:em,sv:x.ly==='pain'&&x.sv?Math.max(1,Math.min(3,Math.round(+x.sv))):null});
  }
 }
 iv.profile=Object.assign({},iv.profile&&iv.profile.name?{name:iv.profile.name}:{},prof);
 delete iv.profile.name;
 const cp=cleanPets(pets);if(cp.length||!(iv.pets||[]).length)iv.pets=cp;
 iv.frags=frags;iv.status='done';iv.doneAt=Date.now();saveIV(iv);
}
async function runQ(){
 if(ui.busy||demo)return;
 const q=[...IV.values()].filter(v=>v.status==='new'||v.status==='queued');
 if(!q.length)return;
 if(!await ai()){toast('Разметка недоступна: Claude не подключён к этому просмотру. Откройте страницу на claude.ai или загрузите готовую таблицу.');return}
 ui.busy=true;q.forEach(v=>v.status='queued');render();
 let ok=0;
 for(const iv of q){
  try{await extract(iv);ok++}
  catch(e){iv.status='error';iv.err=errMsg(e);saveIV(iv);if(e&&(e.code==='not_granted'||e.code==='rate_limited'))break}
  render();
 }
 ui.busy=false;ui.qmsg='';
 [...IV.values()].forEach(v=>{if(v.status==='queued')v.status='new'});
 render();
 if(ok)toast(`Размечено интервью: ${ok}. Запустите синтез, чтобы обновить темы, персоны и возможности.`,'Запустить синтез',synth,10000);
}

/* ---------- синтез ---------- */
async function normThemes(){
 const d=done(),groups={};
 for(const iv of d)for(const f of iv.frags||[]){const k=f.st+'|'+f.ly;(groups[k]=groups[k]||new Set()).add(canon(f))}
 const G=Object.entries(groups).filter(([,s])=>s.size>1).map(([k,s])=>({key:k,stage:stName(k.split('|')[0]),layer:LYN[k.split('|')[1]],themes:[...s]}));
 const batches=[];let cur=[],cnt=0;
 for(const g of G){if(cnt+g.themes.length>220&&cur.length){batches.push(cur);cur=[];cnt=0}cur.push(g);cnt+=g.themes.length}
 if(cur.length)batches.push(cur);
 let i=0;
 for(const b of batches){
  ui.qmsg=`Свожу похожие темы${batches.length>1?` (${++i} из ${batches.length})`:''}…`;render();
  const r=await askJSON(`Ты синтезируешь результаты интервью для CJM «${S.scenario}». Ниже — формулировки тем, сгруппированные по этапу и слою карты. Внутри каждой группы объедини синонимы и темы об одном и том же в одну каноническую формулировку: 3–7 слов, нейтрально, по-русски, без имён. Разные проблемы не объединяй. Если формулировка уже хорошая, оставь её как есть.
Верни ТОЛЬКО JSON: {"groups":[{"key":"ключ группы","map":{"исходная формулировка":"каноническая",...}}]}. В map должны быть все исходные формулировки группы.

${JSON.stringify(b.map(g=>({key:g.key,stage:g.stage,layer:g.layer,themes:g.themes})))}`,'default');
  for(const g of r.groups||[]){
   const [st,ly]=String(g.key).split('|');
   for(const [from,to] of Object.entries(g.map||{})){
    if(!to||from===to)continue;
    for(const iv of d)for(const f of iv.frags)if(f.st===st&&f.ly===ly&&canon(f)===from)S.themeMap[st+'|'+ly+'|'+f.th]=String(to);
   }
  }
 }
}
async function makePersonas(){
 const d=done();if(d.length<2)return;
 ui.qmsg='Выделяю персоны…';render();
 const m=agg(d),top=(iv,ly,n)=>[...m.values()].filter(g=>g.ly===ly&&g.resp.has(iv.id)).sort((a,b)=>(b.svA||0)-(a.svA||0)).slice(0,n).map(g=>g.th+' ('+stName(g.st)+(g.svA?', сила '+g.svA.toFixed(0):'')+')');
 const R=d.map(iv=>({id:iv.id,name:rname(iv),profile:iv.profile,pets:(iv.pets||[]).map(p=>petLabel(p)),pains:top(iv,'pain',10),goals:top(iv,'goal',5),thoughts:top(iv,'thought',5),delights:top(iv,'delight',4)}));
 const r=await askJSON(`Ты — UX-исследователь. По профилям респондентов и их ключевым темам выдели поведенческие персоны для сценария «${S.scenario}». Группируй по различиям в потребностях, страхах и поведении (например, вид питомца и его категории из таксономии — порода, вес, способ перевозки, — опыт перелётов, международный маршрут), а не по демографии. Каждый респондент — ровно в одной персоне. Респондентов ${R.length}: при 2–3 сделай 1–2 персоны, при 4–8 — 2–3, больше — до 5.
Верни ТОЛЬКО JSON: {"personas":[{"name":"короткое имя-архетип, 2–4 слова","tagline":"одна фраза: кто это и как летит","traits":["3–5 отличительных признаков"],"needs":["2–3 ключевые потребности"],"fears":["2–3 страха"],"iids":["id респондентов"],"why":"почему эти люди вместе, одно предложение"}]}

${JSON.stringify(R)}`,'complex');
 const ids=new Set(d.map(v=>v.id)),used=new Set();
 const ps=(r.personas||[]).map(p=>({id:uid(),name:String(p.name||'Персона'),tagline:String(p.tagline||''),traits:(p.traits||[]).map(String),needs:(p.needs||[]).map(String),fears:(p.fears||[]).map(String),why:String(p.why||''),iids:(p.iids||[]).map(String).filter(id=>ids.has(id)&&!used.has(id)&&used.add(id))})).filter(p=>p.iids.length);
 if(ps.length){S.personas=ps;if(ui.sel.k==='persona')ui.sel={k:'all'}}
}
async function makeOpps(){
 const d=done();if(!d.length)return;
 ui.qmsg='Ищу возможности по болям…';render();
 const m=agg(d);
 const P=[...m.values()].filter(g=>g.ly==='pain').sort((a,b)=>b.n-a.n||(b.svA||0)-(a.svA||0)).slice(0,60).map(g=>({key:g.k,stage:g.st,theme:g.th,respondents:g.n,of:d.length,severity:g.svA&&+g.svA.toFixed(1),personas:S.personas.filter(p=>[...g.resp].some(id=>p.iids.includes(id))).map(p=>p.id),pets:segCounts(g.resp),quotes:g.fr.slice(0,2).map(([,f])=>f.q).filter(Boolean)}));
 if(!P.length)return;
 const r=await askJSON(`Ты — продуктовый исследователь. По болям из CJM «${S.scenario}» сформулируй возможности (opportunities) для продукта: ${S.product}. Объединяй близкие боли в одну возможность. Если боль вне прямого влияния продукта, всё равно предложи, чем продукт может помочь, и поставь высокие усилия.
Для каждой возможности: stage (id этапа), title (3–8 слов, что сделать), hmw («Как мы могли бы…»), idea (1–2 предложения решения), pains (массив key болей из входа), personas (id персон, которых это касается сильнее всего; пустой массив — всех). Не оценивай и не приоритизируй идеи.
Сделай 6–14 возможностей, в первую очередь по частым и сильным болям. Поле pets у боли — сколько респондентов с какими питомцами её назвали; если боль характерна для вида или категории питомца (например, брахицефалов), отрази это в формулировке.
Этапы: ${JSON.stringify(S.stages.map(s=>({id:s.id,name:s.name})))}
Персоны: ${JSON.stringify(S.personas.map(p=>({id:p.id,name:p.name})))}
Верни ТОЛЬКО JSON: {"opps":[{...}]}

Боли: ${JSON.stringify(P)}`,'complex');
 const keys=new Set(P.map(p=>p.key)),sids=new Set(S.stages.map(s=>s.id)),pids=new Set(S.personas.map(p=>p.id));
 const cl=v=>Math.max(1,Math.min(5,Math.round(+v)||3));
 const os=(r.opps||[]).map(o=>({id:uid(),stage:sids.has(o.stage)?o.stage:(String((o.pains||[])[0]||'').split('|')[0]||S.stages[0].id),title:String(o.title||''),hmw:String(o.hmw||''),idea:String(o.idea||''),pains:(o.pains||[]).filter(k=>keys.has(k)),personas:(o.personas||[]).filter(p=>pids.has(p)),impact:cl(o.impact),confidence:cl(o.confidence),effort:cl(o.effort),ai:true})).filter(o=>o.title);
 if(os.length)S.opps=S.opps.filter(o=>!o.ai).concat(os);
}
async function synth(what){
 if(ui.busy||demo)return;
 if(!await ai())return toast('Синтез недоступен: Claude не подключён к этому просмотру');
 ui.busy=true;render();
 try{
  if(!what||what==='themes')await normThemes();
  if(!what||what==='personas')await makePersonas();
  if(!what||what==='opps')await makeOpps();
  if(!what)S.syncAt=Date.now();
  saveS();toast(what?'Готово':'Синтез готов: темы сведены, персоны и возможности обновлены');
 }catch(e){toast('Синтез прервался: '+errMsg(e))}
 ui.busy=false;ui.qmsg='';render();
}

/* ---------- события ---------- */
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const a=b.dataset.act,id=b.dataset.id;
 if(a==='close'){$('#drw').classList.remove('on');if(ui.focus){ui.focus=null;render()}return}
 if(a==='mclose'){$('#mdl').classList.remove('on');return}
 if(a==='seg'){ui.sel=b.dataset.k==='all'?{k:'all'}:{k:b.dataset.k,id};ui.exp.clear();saveUI();if(b.dataset.go)location.hash='map';render();return}
 if(a==='segiv'){ui.sel={k:'resp',id};saveUI();location.hash='map';return}
 if(a==='exp'){ui.exp.add(b.dataset.k);render();return}
 if(a==='ev'){openEv(b.dataset.k);return}
 if(a==='opp'){openOpp(id);return}
 if(a==='goiv'){ui.iv=id;saveUI();$('#drw').classList.remove('on');location.hash='interviews';render();return}
 if(a==='ren'){
  const k=b.dataset.k,[st,ly]=k.split('|'),nv=$('#ren').value.trim(),g=agg(done()).get(k);if(!nv||!g)return;
  for(const [,f] of g.fr)S.themeMap[f.st+'|'+f.ly+'|'+f.th]=nv;
  const nk=st+'|'+ly+'|'+nv;S.opps.forEach(o=>{o.pains=[...new Set((o.pains||[]).map(p=>p===k?nk:p))]});
  saveS();render();openEv(nk);return;
 }
 if(a==='add'){openAdd();return}
 if(a==='mtab'){openAdd(b.dataset.k);return}
 if(a==='addtext'){const t=$('#tb').value.trim();if(!t)return mst('Вставьте текст');addIV($('#tt').value.trim()||'Интервью '+(IV.size+1),'text',t);$('#mdl').classList.remove('on');render();runQ();return}
 if(a==='ffs'){ffSearch();return}
 if(a==='ns'){nSearch();return}
 if(a==='imp'){importSel(b.dataset.k);return}
 if(a==='zoomgo'){lines('#zq',zoomOne,'Zoom for Claude');return}
 if(a==='cfgo'){lines('#cq',cfOne,'Atlassian');return}
 if(a==='runq'){IV.forEach(v=>{if(v.status==='error'&&TX.get(v.id))v.status='new'});runQ();return}
 if(a==='synth'){synth();return}
 if(a==='persona'){synth('personas');return}
 if(a==='opps'){synth('opps');return}
 if(a==='iv'){ui.iv=id;ui.edf=null;ui.edp=false;saveUI();render();return}
 if(a==='reex'){const v=IV.get(id);v.status='new';runQ();return}
 if(a==='deliv'){
  const v=IV.get(id),t=TX.get(id),pin=S.personas.filter(p=>p.iids.includes(id));
  IV.delete(id);TX.delete(id);pin.forEach(p=>p.iids=p.iids.filter(x=>x!==id));
  del(st.base+'/lists/interviews/'+id);for(let k=0;k<Math.ceil((t||'').length/90000);k++)del(st.txp+'/'+id+'_'+k);
  saveS();ui.iv=null;render();
  toast('Интервью удалено','Вернуть',()=>{IV.set(id,v);if(t){TX.set(id,t);saveTX(id,t)}pin.forEach(p=>p.iids.push(id));saveIV(v);saveS();ui.iv=id;render()});
  return;
 }
 if(a==='delf'){
  const iv=IV.get(ui.iv),fid=b.closest('.fr').dataset.fid,i=iv.frags.findIndex(f=>f.id===fid),f=iv.frags[i];
  iv.frags.splice(i,1);saveIV(iv);render();toast('Фрагмент удалён','Вернуть',()=>{iv.frags.splice(i,0,f);saveIV(iv);render()});return;
 }
 if(a==='addf'){const iv=IV.get(ui.iv);iv.frags.push({id:uid(),st:S.stages[0].id,ly:'pain',th:'Новая тема',tx:'',q:'',em:null,sv:null});iv.doneAt=Date.now();if(iv.status!=='done')iv.status='done';saveIV(iv);render();return}
 if(a==='delp'){const i=S.personas.findIndex(p=>p.id===id),p=S.personas[i];S.personas.splice(i,1);if(ui.sel.id===id)ui.sel={k:'all'};saveS();render();toast('Персона удалена','Вернуть',()=>{S.personas.splice(i,0,p);saveS();render()});return}
 if(a==='addo'){S.opps.push({id:uid(),stage:b.dataset.st||S.stages[0].id,title:'Новая идея',hmw:'',idea:'',pains:[],personas:[]});saveS();render();return}
 if(a==='delo'){const oid=b.closest('[data-oid]').dataset.oid,i=S.opps.findIndex(o=>o.id===oid),o=S.opps[i];S.opps.splice(i,1);saveS();render();toast('Идея удалена','Вернуть',()=>{S.opps.splice(i,0,o);saveS();render()});return}
 if(a==='mv'){const sid=b.closest('.stg').dataset.sid,i=S.stages.findIndex(s=>s.id===sid),j=i+ +b.dataset.d;if(j<0||j>=S.stages.length)return;[S.stages[i],S.stages[j]]=[S.stages[j],S.stages[i]];saveS();render();return}
 if(a==='dels'){
  if(S.stages.length<2)return;
  const sid=b.closest('.stg').dataset.sid,i=S.stages.findIndex(s=>s.id===sid),s=S.stages[i];
  const n=[...IV.values()].reduce((a,v)=>a+(v.frags||[]).filter(f=>f.st===sid).length,0);
  S.stages.splice(i,1);saveS();render();
  toast(`Этап удалён${n?'. '+plural(n,'фрагмент остался','фрагмента остались','фрагментов остались')+' без этапа':''}`,'Вернуть',()=>{S.stages.splice(i,0,s);saveS();render()});return;
 }
 if(a==='adds'){S.stages.push({id:'s'+uid().slice(0,6),phase:(S.stages[S.stages.length-1]||{}).phase||'',name:'Новый этап',desc:''});saveS();render();return}
 if(a==='defs'){const old=S.stages;S.stages=structuredClone(DEF_STAGES);saveS();render();toast('Этапы сброшены','Вернуть',()=>{S.stages=old;saveS();render()});return}
 if(a==='pfclr'){ui.pf={};saveUI();render();return}
 if(a==='dsync'){$('#mdl').classList.remove('on');driveSync();return}
 if(a==='dcheck'){ui.derr='';driveCheck();return}
 if(a==='keepiv'){const v=IV.get(id);v.removed=false;v.keep=true;v.manualHide=false;saveIV(v);render();return}
 if(a==='allc'){ui.all=!ui.all;ui.exp.clear();saveUI();render();return}
 if(a==='fo'){ui.fo=!ui.fo;ui.lo=false;render();return}
 if(a==='lo'){ui.lo=!ui.lo;ui.fo=false;render();return}
 if(a==='fclr'){ui.sel={k:'all'};ui.pf={};ui.min=1;ui.exp.clear();saveUI();render();return}
 if(a==='frm'){const k=b.dataset.k;if(k==='seg')ui.sel={k:'all'};else if(k==='min')ui.min=1;else if(k.startsWith('pf:')){const x=k.slice(3);delete ui.pf[x];if(x==='species')for(const d of S.tax.dims)if(ui.pf[d.id]&&!appl(d,undefined))delete ui.pf[d.id]}saveUI();render();return}
 if(a==='sbseg'){const k=b.dataset.k;ui.pf={};ui.sel={k:'all'};if(k==='persona')ui.sel={k:'persona',id};if(k==='species')ui.pf={species:id};ui.exp.clear();saveUI();if(view()!=='map'&&view()!=='overview')location.hash='map';render();return}
 if(a==='stage'){if(b.dataset.go){ui.focus=id;render();openStage(id);return}if(ui.focus===id){ui.focus=null;render();return}ui.focus=id;render();openStage(id);return}
 if(a==='edf'){ui.edf=ui.edf===id?null:id;render();return}
 if(a==='edp'){ui.edp=!ui.edp;render();return}
 if(a==='lyt'){const k=b.dataset.k;ui.hide[k]=!ui.hide[k];saveUI();render();return}
 if(a==='tomap'){location.hash='map';return}
 if(a==='lyonly'){for(const l of FL)ui.hide[l]=l!==b.dataset.k;saveUI();location.hash='map';return}
 if(a==='petseg'){ui.pf={[b.dataset.d]:b.dataset.o};ui.sel={k:'all'};ui.exp.clear();saveUI();location.hash='map';render();return}
 if(a==='cls'){petsJob(done().filter(petGaps));return}
 if(a==='clsall'){petsJob(done());return}
 if(a==='clsone'){petsJob([IV.get(id)]);return}
 if(a==='addpet'){const iv=IV.get(ui.iv);(iv.pets=iv.pets||[]).push({id:uid(),name:'',breed:'',species:'',kg:null,tags:{}});saveIV(iv);render();return}
 if(a==='delpet'){const iv=IV.get(ui.iv),i=+b.closest('.pet').dataset.pi,p=iv.pets[i];iv.pets.splice(i,1);saveIV(iv);render();toast('Питомец удалён','Вернуть',()=>{iv.pets.splice(i,0,p);saveIV(iv);render()});return}
 if(a==='txadd'){
  const k=b.dataset.k,nid=p=>p+uid().slice(0,6);
  if(k==='sp')S.tax.species.push({id:nid('sp'),name:'Новый вид',hint:''});
  if(k==='dim')S.tax.dims.push({id:nid('d'),name:'Новое измерение',for:[],opts:[{id:nid('o'),name:'Значение',hint:'',for:[]}]});
  if(k==='opt')S.tax.dims[+b.dataset.i].opts.push({id:nid('o'),name:'Новое значение',hint:'',for:[]});
  saveS();render();return;
 }
 if(a==='txdel'){
  const k=b.dataset.k,i=+b.dataset.i,j=+b.dataset.j,old=structuredClone(S.tax);
  if(k==='sp'){if(S.tax.species.length<2)return;S.tax.species.splice(i,1)}
  if(k==='dim')S.tax.dims.splice(i,1);
  if(k==='opt'){if(S.tax.dims[i].opts.length<2)return;S.tax.dims[i].opts.splice(j,1)}
  ui.pf={};saveS();render();toast('Удалено из таксономии','Вернуть',()=>{S.tax=old;saveS();render()});return;
 }
 if(a==='txreset'){const old=S.tax;S.tax=structuredClone(DEF_TAX);ui.pf={};saveS();render();toast('Таксономия сброшена','Вернуть',()=>{S.tax=old;saveS();render()});return}
 if(a==='wipe'){
  if($('#wipe').value.trim().toUpperCase()!=='УДАЛИТЬ')return toast('Напишите УДАЛИТЬ в поле рядом с кнопкой');
  for(const [id,v] of IV){del(st.base+'/lists/interviews/'+id);for(let k=0;k<Math.ceil((TX.get(id)||'').length/90000);k++)del(st.txp+'/'+id+'_'+k)}
  IV=new Map();TX=new Map();const keep={scenario:S.scenario,product:S.product,stages:S.stages,tax:S.tax,seeded:true};S=Object.assign(fresh(),keep);saveS();ui.sel={k:'all'};ui.pf={};render();toast('Проект очищен');return;
 }
});
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.id==='resp'){ui.sel=t.value?{k:'resp',id:t.value}:{k:'all'};saveUI();render();return}
 if(t.id==='dfold'){const u=t.value.trim(),fid=folderIdOf(u);if(u&&!fid){toast('Не похоже на ссылку на папку Google Drive');return}S.drive=Object.assign(S.drive||{},{url:u,id:fid});saveS();ui.dplan=null;render();if(fid)driveCheck();return}
 if(t.id==='ov'){ui.ov=t.value;saveUI();render();return}
 if(t.id==='ivsp'){ui.ivsp=t.value;render();return}
 if(t.dataset.pfd){const k=t.dataset.pfd;if(t.value)ui.pf[k]=t.value;else delete ui.pf[k];if(k==='species')for(const d of S.tax.dims)if(ui.pf[d.id]&&(!appl(d,ui.pf.species)||!optsFor(d,ui.pf.species).some(o=>o.id===ui.pf[d.id])))delete ui.pf[d.id];ui.exp.clear();saveUI();render();return}
 if(t.dataset.pk||t.dataset.pt){
  const iv=IV.get(ui.iv),p=iv.pets[+t.closest('.pet').dataset.pi];
  if(t.dataset.pt){if(t.value)(p.tags=p.tags||{})[t.dataset.pt]=t.value;else delete p.tags[t.dataset.pt]}
  else{const k=t.dataset.pk;if(k==='kg'){p.kg=+t.value>0?+t.value:null;autoTags(p,true)}else p[k]=t.value.trim();if(k==='species'){const ok=new Set(dimsFor(p.species).map(d=>d.id));for(const x in p.tags||{})if(!ok.has(x))delete p.tags[x];autoTags(p)}}
  saveIV(iv);if(t.dataset.pk!=='name'&&t.dataset.pk!=='breed')render();return;
 }
 if(t.dataset.tx){
  const k=t.dataset.tx,i=+t.dataset.i,j=+t.dataset.j,f=t.dataset.tf;
  if(k==='sp')S.tax.species[i][f]=t.value.trim();
  if(k==='dim')S.tax.dims[i][f]=f==='byKg'?t.checked:t.value.trim();
  if(k==='dimfor'){const d=S.tax.dims[i];d.for=(d.for||[]).filter(x=>x!==t.dataset.sp);if(t.checked)d.for.push(t.dataset.sp)}
  if(k==='opt'){const o=S.tax.dims[i].opts[j];o[f]=f==='max'?(t.value===''?null:+t.value):t.value.trim()}
  if(k==='optfor')S.tax.dims[i].opts[j].for=t.value?[t.value]:[];
  saveS();if(!(k==='sp'||(k==='opt'&&f!=='max')||(k==='dim'&&f==='name')))render();return;
 }
 if(t.id==='min'){ui.min=+t.value;saveUI();render();return}
 if(t.dataset.ly){ui.hide[t.dataset.ly]=!t.checked;saveUI();render();return}
 if(t.id==='ivname'){const iv=IV.get(ui.iv);iv.alias=t.value.trim()||iv.alias;iv.title=iv.alias;saveIV(iv);render();return}
 if(t.id==='ivp'){S.personas.forEach(p=>p.iids=p.iids.filter(x=>x!==ui.iv));const p=S.personas.find(p=>p.id===t.value);if(p)p.iids.push(ui.iv);saveS();return}
 if(t.dataset.f){
  const iv=IV.get(ui.iv),f=iv.frags.find(f=>f.id===t.closest('.fr').dataset.fid),k=t.dataset.f;
  f[k]=k==='em'||k==='sv'?(t.value===''?null:+t.value):t.value.trim();
  if(k==='ly'&&f.ly!=='pain')f.sv=null;
  iv.doneAt=Date.now();saveIV(iv);if(k==='st'||k==='ly')render();return;
 }
 if(t.dataset.pn){const p=S.personas.find(p=>p.id===t.dataset.pn);p.name=t.value.trim()||p.name;saveS();return}
 if(t.dataset.o){const o=S.opps.find(o=>o.id===t.closest('[data-oid]').dataset.oid),k=t.dataset.o;o[k]=['impact','confidence','effort'].includes(k)?+t.value:t.value;saveS();if(k!=='idea'&&k!=='title')render();return}
 if(t.dataset.g){const s=S.stages.find(s=>s.id===t.closest('.stg').dataset.sid);s[t.dataset.g]=t.value.trim();saveS();return}
 if(t.dataset.s){S[t.dataset.s]=t.value.trim()||S[t.dataset.s];saveS();render();return}
});
let qT;
document.addEventListener('input',e=>{if(e.target.id==='ivq'){clearTimeout(qT);qT=setTimeout(()=>{ui.ivq=e.target.value;const p=e.target.selectionStart;render();const n=$('#ivq');if(n){n.focus();n.setSelectionRange(p,p)}},250);return}if(e.target.id==='q'){clearTimeout(qT);qT=setTimeout(()=>{ui.q=e.target.value;const p=e.target.selectionStart;render();const n=$('#q');n.focus();n.setSelectionRange(p,p)},250)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#drw').classList.remove('on');$('#mdl').classList.remove('on')}if(e.key==='Enter'&&(e.target.id==='fq'||e.target.id==='nq')){e.target.id==='fq'?ffSearch():nSearch()}});
window.addEventListener('hashchange',render);

/* ---------- старт ---------- */
(async()=>{
 await initStore();
 await load();
 st.quiet=st.mode==='gas';
 if(!IV.size&&!S.seeded)importSeed();
 migrate();
 st.quiet=false;
 render();
 setTimeout(()=>{if(!st.ro&&driveOn())driveSync(true)},1200);
 if(!demo&&[...IV.values()].some(v=>v.status==='running'||v.status==='queued')){IV.forEach(v=>{if(v.status==='running'||v.status==='queued')v.status='new'});render()}
})();
}
