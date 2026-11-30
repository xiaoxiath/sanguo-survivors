import{s as l,c as $,V as rt,W as Pe,X as nt,Y as it,Z as ot,n as Ie,_ as ct,$ as qe,a0 as Ne,a1 as dt,j as ut,a2 as pt,a3 as mt,r as le,u as re,H as $t,a4 as vt,q as A,L as t,e as s,t as xe,a5 as yt,O as de,m as Ce,C as gt,k as Be,v as Y,i as He,p as ne,w as bt,a as b,x as je,R as ue,B as ft,G as Se,a6 as Le,a7 as we,o as pe,a8 as ht}from"./index-DPEtHiQh.js";import{g as kt}from"./signaturePassives-VYL8XADt.js";import"./three-CHZCeRrb.js";const xt=["全部","蜀","魏","吴","黄巾","群"];function Ct(c){const C=He()?["兵力","武力","统防","智谋","策防","疾速"]:["HP","ATK","DEF","INT","RES","SPD"],d=[c.stats.hp,c.stats.atk,c.stats.def,c.stats.spa,c.stats.spd,c.stats.spe],k=110,f=96,I=64,M=(q,u)=>{const h=-Math.PI/2+q/6*Math.PI*2;return[k+Math.cos(h)*I*u,f+Math.sin(h)*I*u]},B=[.33,.66,1].map(q=>`<polygon points="${Array.from({length:6},(h,j)=>M(j,q).map(R=>R.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="rgba(184,146,84,0.32)" stroke-width="1"/>`),G=Array.from({length:6},(q,u)=>{const[h,j]=M(u,1),[R,z]=M(u,1.24);return`
      <line x1="${k}" y1="${f}" x2="${h.toFixed(1)}" y2="${j.toFixed(1)}" stroke="rgba(184,146,84,0.28)" stroke-width="1"/>
      <text x="${R.toFixed(1)}" y="${(z+4).toFixed(1)}" text-anchor="middle" fill="#d8c394" font-size="11">${C[u]} ${d[u]}</text>
    `}),_=d.map((q,u)=>M(u,Math.max(.18,Math.min(1,q/150))).map(h=>h.toFixed(1)).join(",")).join(" ");return`
    <svg width="220" height="192" viewBox="0 0 220 192">
      ${B.join("")}
      ${G.join("")}
      <polygon points="${_}" fill="rgba(218, 72, 48, 0.36)" stroke="#f0c864" stroke-width="2"/>
    </svg>
  `}function Ge(c){const C=$.generals.filter(k=>k.family===c);if(C.length===0)return;const d=C.filter(k=>l.isGeneralUnlocked(k.id));return d.length>0?(d.sort((k,f)=>f.evoStage-k.evoStage||f.bst-k.bst),d[0]):(C.sort((k,f)=>k.evoStage-f.evoStage||k.bst-f.bst),C[0])}function ze(c){const C=new Set,d=[];for(const k of $.generals){if(k.family===c||C.has(k.family))continue;C.add(k.family);const f=Ge(k.family);f&&d.push(f)}return d}function Gt(c,C){let d="main",k="全部",f="all",I="all",M="default",B="",G=C.initialFocusId??l.data.selectedGeneral,_=null,q=!1,u=null,h="warn",j=!1;const R=x=>$.getGeneral(x),z=x=>je(x,l.data,$.generals,$.campaigns,l.sandboxUnlockAll),Ee=(x,S)=>{const L=B.trim().toLowerCase(),F=o=>L?o.name.toLowerCase().includes(L)||o.archetype.toLowerCase().includes(L)||A(o).toLowerCase().includes(L)||ne(o.archetype).toLowerCase().includes(L):!0,D=o=>{if(f==="all")return!0;const p=S.get(o.id)??z(o);return f==="unlocked"?p.unlocked:f==="claimable"?p.canClaimFree:f==="locked"?!p.unlocked:f==="mastered"?(l.data.generalRecords?.[String(o.id)]?.clears??0)>0:!0},a=o=>I==="all"?!0:Y(o)===I;if(d==="main"){const o=$.generals.filter(p=>k!=="全部"&&p.faction!==k||!a(p)||!D(p)?!1:F(p));return M==="rarity"?o.sort((p,y)=>ue[Y(y)].rank-ue[Y(p)].rank||y.bst-p.bst||p.id-y.id):M==="bst"&&o.sort((p,y)=>y.bst-p.bst||p.id-y.id),o}const n=ze(x.family).filter(o=>k!=="全部"&&o.faction!==k||!a(o)||!D(o)?!1:F(o));return M==="rarity"?n.sort((o,p)=>ue[Y(p)].rank-ue[Y(o)].rank||p.bst-o.bst):M==="bst"?n.sort((o,p)=>p.bst-o.bst||o.id-p.id):n.sort((o,p)=>{const y=le(x,o).active,O=le(x,p).active,H=S.get(o.id)??z(o),W=S.get(p.id)??z(p),Q=(y?.isHistorical?100:y?20:0)+(H.unlocked?40:H.canClaimFree?30:0);return(O?.isHistorical?100:O?20:0)+(W.unlocked?40:W.canClaimFree?30:0)-Q||p.bst-o.bst}),n},Ae=(x,S,L,F,D)=>x.length===0?`<div style="grid-column:1/-1; padding:28px 12px; text-align:center; color:var(--text-dim); font-size:13px;">${t("未找到符合条件的武将，请切换筛选条件或清空搜索词","No matching warlords found. Adjust filters or clear the search query.")}</div>`:x.map(a=>{const n=D.get(a.id)??z(a),o=n.unlocked,p=d==="deputy"?a.family===F.family:a.id===F.id,y=L&&L.family===a.family,O=d==="main"&&S.id===a.id,H=l.data.generalRecords?.[String(a.id)],W=!!(H&&H.clears>0),Q=o&&Pe(l.getGeneralLoadout(a.id),a),U=d==="deputy"?le(S,a).active:null,X=U?.isHistorical?`<span class="bond-badge">★${s(re(U).name)}</span>`:y?`<span class="bond-badge jade">${t("已任命","Deputy")}</span>`:O?`<span class="bond-badge jade">${t("当前主帅","Main")}</span>`:W?`<span class="bond-badge gold">${t("★制霸","★Master")}</span>`:"",V=o?Q?`<span class="general-card-custom">${t("自定","Custom")}</span>`:"":n.canClaimFree?`<span class="general-card-lock-left claimable">${t("★可领","★Claim")}</span>`:X?`<span class="general-card-lock-left">${n.canBuyWithMerit?t("可募","Open"):t("🔒条件","🔒Cond")}</span>`:`<span class="general-card-lock">${n.canBuyWithMerit?t("可招募","Recruit"):t("🔒未解锁","🔒Locked")}</span>`,J=A(a),Z=Y(a);return`
          <div class="general-card rarity-${Z} ${p?"selected":""} ${o?"":"locked"} ${n.canClaimFree?"claimable":""}" data-gid="${a.id}">
            ${V}${X}
            <img class="pixel-img" loading="lazy" src="${$.portraitUrl(a.id)}" alt="${s(J)}" />
            <div class="general-card-name"><span class="rarity-tag rarity-${Z}">${Z}</span>${s(J)}</div>
            <span class="faction-tag faction-${a.faction}">${s(Ce(a.faction))} · ${s(ne(a.archetype))}</span>
          </div>
        `}).join(""),g=()=>{const x=$.getGeneral(l.data.selectedGeneral)??$.generals[0],S=l.data.selectedDeputy?$.getGeneral(l.data.selectedDeputy)??null:null,L=new Map;let F=0;for(const e of $.generals){const r=z(e);L.set(e.id,r),r.canClaimFree&&F++}const D=Ee(x,L);let a;if(_!==null&&(a=D.find(e=>e.family===_)??Ge(_),_=null),!a){const e=$.getGeneral(G),r=D.find(v=>v.id===G),i=f!=="all"||k!=="全部"||I!=="all"||B.trim().length>0;d==="deputy"&&e&&D.some(v=>v.family===e.family)?a=e:r?a=r:i&&D.length>0?a=D[0]:a=e??(d==="deputy"&&S?S:void 0)??D[0]??$.generals[0]}G=a.id;const n=L.get(a.id)??z(a),o=n.unlocked,p=l.getGeneralLoadout(a.id),y=o?rt(a,l.data,$.generals,l.sandboxUnlockAll):a,O=o&&Pe(p,a),H=nt.get(y.starterTactic),W=it.get(y.ultId),Q=ot(y.archetype),U=Ie(y.archetype),X=kt(a.family),V=X?ct(X):null,J=H?qe(H,y):null,Z=W?Ne(W,y):null,Me=l.data.capturePity?.[String(a.id)]??0,_e=l.getTalentLevel("t_pity")>0,me=y.evoTo?$.getGeneral(y.evoTo):void 0,ie=a.evoTo?$.getGeneral(a.evoTo):void 0,oe=dt(a.archetype),P=l.data.generalRecords?.[String(a.id)],$e=ut(l.data,$.generals,l.sandboxUnlockAll),ve=pt(l.data,$.generals,l.sandboxUnlockAll),Fe=mt(l.data,$.generals,l.sandboxUnlockAll),Oe=new Map(Fe.map(e=>[e.archetype,e])),Te=d==="deputy"?$.generals.filter(e=>e.family===a.family&&l.isGeneralUnlocked(e.id)).sort((e,r)=>e.evoStage-r.evoStage||e.bst-r.bst):[],ye=le(x,S),ee=d==="deputy"?le(x,a):ye,De=ye.active?re(ye.active):null,ge=ee.active?re(ee.active):null,be=ee.secondaryNames.map(e=>{const r=$t.find(i=>i.name===e);return r?re(r).name:e}),Ue=vt(a.family),We=d==="main"&&S!==null&&a.family===S.family,fe=A(x),he=S?A(S):t("未任命","None"),w=A(a),Ke=l.data.loadoutPresets??[],te=n.prereqGeneralId?$.getGeneral(n.prereqGeneralId):void 0,Ye=Math.min(100,Math.round(n.progressCurrent/Math.max(1,n.progressTarget)*100)),Qe=()=>{if(!o||d!=="main")return"";const e=p?.starterTactic??a.starterTactic,r=p?.ultId??a.ultId,i=p?.archetypeOverride??a.archetype,v=!!p?.lockForm,E=Fe.filter(m=>m.styleUnlocked).length;return`
        <div class="detail-box custom-loadout-box">
          <div class="custom-loadout-head">
            <button type="button" class="custom-toggle-btn" id="btn-toggle-customize">
              <span>${j?"▾":"▸"} ${t("角色自由配装 · 战法/绝技/流派定制","Character Freedom · Custom Kit")}</span>
              ${O?`<span class="troop-pill custom-active-pill">${t("已自定义","Custom")}</span>`:""}
            </button>
            ${O?`<button type="button" class="sg-btn sg-btn-sm" id="btn-reset-loadout" style="padding:3px 9px; font-size:11px;">${t("恢复原配","Reset")}</button>`:""}
          </div>
          ${j?`
                <div class="custom-loadout-body">
                  <div class="custom-field">
                    <label for="sel-custom-tactic">
                      <strong>${t("本命战法（享 +25% 专精）","Core Tactic (+25% Mastery)")}</strong>
                      <small>${t(`已点亮 ${$e.size}/${Se.length}`,`${$e.size}/${Se.length} unlocked`)}</small>
                    </label>
                    <select id="sel-custom-tactic" class="sg-input custom-select">
                      ${Se.map(m=>{const T=m.id===a.starterTactic,N=T||$e.has(m.id),K=qe(m,a),se=T?t(" [原配]"," [Native]"):N?"":t(" 🔒 局内拾取或招募点亮"," 🔒 Discover in battle");return`<option value="${s(m.id)}" ${e===m.id?"selected":""} ${N?"":"disabled"}>${s(K.name)} (${s(K.tag)})${s(se)}</option>`}).join("")}
                    </select>
                  </div>

                  <div class="custom-field">
                    <label for="sel-custom-ult">
                      <strong>${t("无双绝技 [R]","Musou Ultimate [R]")}</strong>
                      <small>${t(`已点亮 ${ve.size}/${Le.length}`,`${ve.size}/${Le.length} unlocked`)}</small>
                    </label>
                    <select id="sel-custom-ult" class="sg-input custom-select">
                      ${Le.map(m=>{const T=m.id===a.ultId,N=T||ve.has(m.id),K=Ne(m,a),se=T?t(" [原配]"," [Native]"):N?"":t(" 🔒 招募对应名将点亮"," 🔒 Recruit matching warlord");return`<option value="${s(m.id)}" ${r===m.id?"selected":""} ${N?"":"disabled"}>${s(K.name)}${s(se)}</option>`}).join("")}
                    </select>
                  </div>

                  <div class="custom-field">
                    <label for="sel-custom-arch">
                      <strong>${t("战斗流派与轻功 [Space]","Role & Signature Dash [Space]")}</strong>
                      <small>${t(`已精通 ${E}/${we.length}`,`${E}/${we.length} styles`)}</small>
                    </label>
                    <select id="sel-custom-arch" class="sg-input custom-select">
                      ${we.map(m=>{const T=m===a.archetype,N=Oe.get(m),K=T||!!N?.styleUnlocked,se=Ie(m),st=t(` 🔒 需该定位胜1场或募${pe}人 (${N?.recruited??0}/${pe})`,` 🔒 Win 1 or recruit ${pe} (${N?.recruited??0}/${pe})`),lt=T?t(" [原配]"," [Native]"):K?"":st;return`<option value="${s(m)}" ${i===m?"selected":""} ${K?"":"disabled"}>${s(ne(m))} · ${s(se.dashName)}${s(lt)}</option>`}).join("")}
                    </select>
                  </div>

                  ${ie?`
                        <label class="custom-check-row">
                          <input type="checkbox" id="chk-lock-form" ${v?"checked":""} />
                          <span>${t(`锁定当前形态（不于 Lv.${a.evoLevel} 晋升为 ${A(ie)}，保留当前外观）`,`Lock Current Form (skip Lv.${a.evoLevel} ascension into ${A(ie)})`)}</span>
                        </label>
                      `:""}
                  <div style="font-size:11px; color:var(--text-muted); line-height:1.45;">
                    ${t("提示：自由配装在主线、疾战、无尽与征战天下中完全生效（每日演武保持固定公平配置）。收集更多名将与战法可持续扩充可切换库！","Tip: Custom builds apply in Standard, Blitz, Endless & Conquest (Daily Skirmish stays standardized). Collect more warlords & tactics to expand your pool!")}
                  </div>
                </div>
              `:`<div style="font-size:11.5px; color:var(--text-dim); margin-top:4px;">${t("点击展开：可自由更换本命起手战法、无双绝技、轻功流派与形态锁定。","Expand to freely swap Core Tactic, Musou Ultimate, Dash Role, and Form Lock.")}</div>`}
        </div>
      `},Ze=()=>o?"":`
        <div class="detail-box unlock-rule-box ${n.canClaimFree?"ready":""}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:5px;">
            <strong style="color:${n.canClaimFree?"#78f5b8":"var(--gold-bright)"};">
              ${t("解锁途径 · ","Unlock Path · ")}${s(n.conditionTitle)}
            </strong>
            <span class="troop-pill" style="${n.canClaimFree?"border-color:#62f0a8; color:#8ef5c0;":"border-color:var(--gold); color:var(--gold-bright);"}">
              ${s(n.pathBadge)}
            </span>
          </div>
          <div style="font-size:12px; color:var(--text-dim); line-height:1.5;">
            ${s(n.conditionDesc)}
          </div>
          <div class="unlock-prog-row">
            <div class="bar-track thin" style="flex:1;">
              <div class="bar-fill-xp" style="width:${Math.max(4,Ye)}%; background:${n.canClaimFree?"linear-gradient(90deg, #2ca870, #78f5b8)":"linear-gradient(90deg, #9c4a28, #e6b84c)"};"></div>
            </div>
            <span class="unlock-prog-label">${s(n.progressLabel)}</span>
          </div>
          ${n.campaigns.length>0?`
                <div style="margin-top:6px; display:flex; flex-wrap:wrap; gap:4px; align-items:center;">
                  <span style="font-size:11px; color:var(--text-muted);">${t("出没战役：","Appears in: ")}</span>
                  ${n.campaigns.map(e=>`<span class="troop-pill" style="font-size:10.5px;">${s(ft(e).name)}</span>`).join("")}
                </div>
              `:""}
          ${te&&!l.isGeneralUnlocked(te.id)?`
                <div style="margin-top:7px;">
                  <button type="button" class="sg-btn sg-btn-sm" id="btn-jump-prereq" data-prereq-id="${te.id}" style="width:100%;">
                    ${t(`前往查看前置形态【${A(te)}】`,`Inspect Prior Form [${A(te)}]`)}
                  </button>
                </div>
              `:""}
          ${n.meritGateDesc?`<div style="margin-top:6px; font-size:11px; color:${n.meritGateMet?"#98e8c8":"var(--text-muted)"};">${s(n.meritGateDesc)}</div>`:""}
          ${_e&&n.campaigns.length>0?`<div style="margin-top:4px; color:#8ef5c0; font-size:11px;">${t(`招降兵符保底进度：${Math.min(3,Me)} / 3（满 3 次后击破必招降）`,`Recruit Pity: ${Math.min(3,Me)} / 3 (guaranteed capture at 3)`)}</div>`:""}
          ${n.canClaimFree?`
                <div style="margin-top:8px;">
                  <button type="button" class="sg-btn sg-btn-primary" data-claim-free-hero="1" style="width:100%;">
                    ${t("★ 条件已成 · 立即免费延揽入麾","★ Condition Met · Claim Free Now")}
                  </button>
                </div>
              `:n.canBuyWithMerit&&n.meritCost>0?`
                <div style="margin-top:8px;">
                  <button type="button" class="sg-btn sg-btn-primary" data-recruit-hero="1" style="width:100%;" ${l.data.merit<n.meritCost?"disabled":""}>${t(`耗费 ${n.meritCost} 军功招募此将`,`Recruit for ${n.meritCost} Merit`)}</button>
                </div>
              `:""}
        </div>
      `;c.innerHTML=`
      <div class="panel-overlay">
        <div class="panel-header">
          <div class="panel-title-wrap">
            <span class="sg-seal">${d==="main"?t("将","HQ"):t("副","DP")}</span>
            <div>
              <h2 class="panel-title">${d==="main"?t("点将台 · 主将挂帅与自由定制","Warlord Roster · Main & Customization"):t("点将台 · 副将助阵与史实羁绊","Warlord Roster · Deputy & Bonds")}</h2>
              <div class="panel-sub">
                ${t("主将","Main")} <b style="color:var(--gold-bright);">${s(fe)}</b>
                · ${t("副将","Deputy")} <b style="color:${S?"#8cf0c0":"var(--text-muted)"};">${s(he)}</b>
                ${De?`· <b style="color:#ffe47a;">★ ${s(De.name)}</b>`:""}
                · ${xe("common.merit")} ${l.data.merit}
              </div>
            </div>
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <button class="tab-btn ${d==="main"?"active":""}" id="tab-slot-main">${t("主将位","Main Slot")}</button>
            <button class="tab-btn ${d==="deputy"?"active":""}" id="tab-slot-deputy">${t("副将助阵位","Deputy Slot")}</button>
            <button class="sg-btn sg-btn-sm" id="btn-roster-back">${xe("common.backCamp")}</button>
          </div>
        </div>

        <div class="panel-body">
          <div class="roster-left">
            <div class="roster-presets-bar">
              <span class="preset-label">${t("军阵预设：","Squad Presets:")}</span>
              ${Array.from({length:yt},(e,r)=>{const i=Ke[r];if(!i)return`<button type="button" class="preset-slot empty" data-save-preset="${r}">${t(`+ 存为阵型 ${r+1}`,`+ Save Slot ${r+1}`)}</button>`;const v=$.getGeneral(i.generalId),E=v?de(v):`#${i.generalId}`,m=i.deputyId?$.getGeneral(i.deputyId):void 0;return`
                  <div class="preset-slot filled">
                    <button type="button" class="preset-load-btn" data-load-preset="${r}" title="${s(t("点击一键切换主副将与自定义配装","Click to apply saved main, deputy & custom kit"))}">
                      ${v?`<img class="pixel-img" src="${$.portraitUrl(v.id)}" alt="" />`:""}
                      <span>${s(E)}${m?`＋${s(de(m))}`:""}</span>
                    </button>
                    <button type="button" class="preset-overwrite-btn" data-save-preset="${r}" title="${s(t("用当前阵容覆盖此预设","Overwrite slot with current squad"))}">↻</button>
                    <button type="button" class="preset-del-btn" data-del-preset="${r}" title="${s(t("删除此预设","Delete preset"))}">✕</button>
                  </div>
                `}).join("")}
            </div>

            <div class="roster-filters">
              ${xt.map(e=>`<button class="tab-btn ${k===e?"active":""}" data-faction="${s(e)}">${s(Ce(e))}</button>`).join("")}
              <input class="sg-input" id="roster-search" placeholder="${s(t("搜索名将或定位（如 赵云 / 军师）","Search warlord or role (e.g. Zhao Yun / Strategist)"))}" value="${s(B)}" />
            </div>

            <div class="roster-status-filters">
              <button class="status-pill ${I==="all"?"active":""}" data-rarity="all">${t("全部品阶","All Tiers")}</button>
              ${gt.map(e=>`<button class="status-pill rarity-pill-${e} ${I===e?"active":""}" data-rarity="${e}">${e} ${s(Be(e).label)}</button>`).join("")}
              <select id="roster-sort" class="sg-input rarity-sort-select">
                <option value="default" ${M==="default"?"selected":""}>${t("排序：默认","Sort: Default")}</option>
                <option value="rarity" ${M==="rarity"?"selected":""}>${t("排序：稀有度↓","Sort: Rarity ↓")}</option>
                <option value="bst" ${M==="bst"?"selected":""}>${t("排序：总评↓","Sort: BST ↓")}</option>
              </select>
            </div>

            <div class="roster-status-filters">
              <button class="status-pill ${f==="all"?"active":""}" data-status="all">${t("全部","All")}</button>
              <button class="status-pill ${f==="unlocked"?"active":""}" data-status="unlocked">${t("已招募","Recruited")} (${l.sandboxUnlockAll?$.generals.length:l.data.unlockedGenerals.length})</button>
              <button class="status-pill ${f==="claimable"?"active":""} ${F>0?"highlight":""}" data-status="claimable">${t("★ 可免费解锁","★ Claimable")} (${F})</button>
              ${F>0?`<button type="button" class="status-pill claim-all-pill" id="btn-claim-all-free">${t(`★ 一键全部延揽 (${F})`,`★ Claim All (${F})`)}</button>`:""}
              <button class="status-pill ${f==="locked"?"active":""}" data-status="locked">${t("未解锁","Locked")}</button>
              <button class="status-pill ${f==="mastered"?"active":""}" data-status="mastered">${t("★ 已制霸","★ Mastered")}</button>
            </div>

            <div class="roster-grid" id="roster-grid">
              ${Ae(D,x,S,a,L)}
            </div>
          </div>

          <aside class="roster-detail">
            ${(()=>{const e=Y(a),r=Be(e);return`
                <div class="detail-hero-head">
                  <img class="detail-portrait pixel-img rarity-portrait-${e}" src="${$.portraitUrl(a.id)}" alt="${s(w)}" />
                  <div>
                    <h3 class="detail-name">${s(w)}</h3>
                    <div class="detail-tags">
                      <span class="rarity-tag rarity-${e} lg">${s(r.fullLabel)}</span>
                      <span class="faction-tag faction-${s(a.faction)}">${s(He()?`${a.faction}阵营`:Ce(a.faction))}</span>
                      <span class="troop-pill">${s(ne(y.archetype))}${y.archetype!==a.archetype?"*":""}</span>
                      <span class="troop-pill">${t("总评","BST")} ${a.bst}</span>
                      ${P&&P.clears>0?`<span class="troop-pill" style="border-color:var(--gold); color:var(--gold-bright);">${t("★ 制霸","★ Mastered")}</span>`:""}
                    </div>
                    <div class="rarity-perk-line" style="color:${s(r.color)};">${s(r.perk)}</div>
                    ${P?`<div style="font-size:11px; color:var(--text-muted); margin-top:3px;">${t(`出征 ${P.runs} · 胜 ${P.clears} · 最高斩敌 ${P.bestKills} · Lv.${P.maxLevel}`,`Runs ${P.runs} · Wins ${P.clears} · Best ${P.bestKills} Kills · Lv.${P.maxLevel}`)}</div>`:""}
                  </div>
                </div>
              `})()}

            ${u?`<div class="${h==="ok"?"save-ok-banner":"save-warn-banner"}" style="margin:2px 0; padding:7px 10px; font-size:11.5px;">${s(u)}</div>`:""}

            ${o?`
                  <div class="roster-top-actions">
                    ${d==="main"?`
                          <button type="button" class="sg-btn sg-btn-primary sg-btn-sm" data-deploy-hero="1" style="flex:1;">
                            ${a.id===x.id?t("✓ 当前主帅 · 挥师出征","✓ Active Main · March"):t("点将挂帅 · 挥师出征","Deploy & March")}
                          </button>
                          ${a.id!==x.id?`<button type="button" class="sg-btn sg-btn-sm" data-select-hero="1">${t("设为大营主帅","Set Main")}</button>`:""}
                        `:`
                          <button type="button" class="sg-btn sg-btn-primary sg-btn-sm" data-set-deputy="1" style="flex:1;">
                            ${S?.id===a.id?t("✓ 当前副将 · 立刻出征","✓ Active Deputy · March"):t("任命为助阵副将","Assign Deputy")}
                          </button>
                          ${S?`<button type="button" class="sg-btn sg-btn-sm" data-clear-deputy="1">${t("卸下副将","Unassign")}</button>`:""}
                        `}
                  </div>
                `:""}

            ${Ze()}

            <div class="radar-wrap">${Ct(a)}</div>

            ${Qe()}

            ${d==="deputy"?`
                  <div class="detail-box" style="border-color:var(--gold);">
                    <div><strong>${t("副将光环：","Deputy Aura: ")}</strong>${s(oe.label)}</div>
                    <div style="margin-top:5px;"><strong>${t(`援护招式 [Q] · ${oe.assistName}：`,`Assist [Q] · ${oe.assistName}: `)}</strong>${s(oe.assistDesc)}</div>
                    ${Te.length>1?`
                          <div style="margin-top:7px;">
                            <div style="font-size:11px; color:var(--text-dim); margin-bottom:4px;">${t("切换已解锁形态（决定援护招式定位）：","Switch unlocked form (sets Assist skill role):")}</div>
                            <div style="display:flex; flex-wrap:wrap; gap:5px;">
                              ${Te.map(e=>`
                                  <button class="form-pill ${e.id===a.id?"active":""}" data-form-id="${e.id}">
                                    ${s(A(e))} (${s(ne(e.archetype))})
                                  </button>
                                `).join("")}
                            </div>
                          </div>
                        `:""}
                    ${ee.active&&ge?`
                          <div style="margin-top:6px; color:var(--gold-bright);">
                            <strong>${ee.active.isHistorical?t("★ 史实羁绊","★ Historical Bond"):t("同袍羁绊","Faction Bond")} · ${s(ge.name)}${t("：",": ")}</strong>
                            ${s(ge.desc)}
                          </div>
                          ${be.length>0?`<div style="margin-top:3px; font-size:11px; color:var(--text-muted);">${t(`（同组另满足：${be.join("、")}，默认生效最高优先级）`,`(Also matches: ${be.join(", ")}; highest priority applies)`)}</div>`:""}
                        `:`<div style="margin-top:6px; color:var(--text-muted);">${t(`与当前主将【${fe}】暂无专属羁绊（可切换同阵营或带金标名将激活）`,`No active bond with Main General [${fe}] (pair same faction or gold-star partners)`)}</div>`}
                  </div>
                `:`
                  <div class="detail-box roster-kit-box" style="border-left:3px solid ${s(U.accentHex)};">
                    <div class="roster-kit-tag" style="color:${s(U.accentHex)};">◆ ${s(U.styleTag)}</div>
                    ${U.statBadges.length>0?`<div class="roster-stat-chips">${U.statBadges.map(e=>`<span class="roster-stat-chip ${e.tone}">${s(e.label)}</span>`).join("")}</div>`:""}
                    <div style="margin-top:6px;">
                      <strong>${t(`专属轻功 [Space] · ${U.dashName}：`,`Signature Dash [Space] · ${U.dashName}: `)}</strong>${s(U.dashDesc)}
                    </div>
                  </div>
                  <div class="detail-box">
                    ${V?`<div style="color:var(--gold-bright); margin-bottom:6px;"><strong>${t("★ 名将专属 · ","★ Signature · ")}${s(V.name)}${t("：",": ")}</strong>${s(V.desc)}</div>`:""}
                    <div><strong>${t("定位被动 · ","Role Passive · ")}${s(Q.name)}${t("：",": ")}</strong>${s(Q.desc)}</div>
                    <div style="margin-top:6px;"><strong>${t("★ 本命战法（+25% 威力）：","★ Core Tactic (+25% DMG): ")}</strong>${s(J?.name??y.starterTactic)}${y.starterTactic!==a.starterTactic?` <span class="troop-pill custom-active-pill">${t("已自定","Custom")}</span>`:""} — ${s(J?.desc??"")}</div>
                    <div style="margin-top:6px;"><strong>${t("无双绝技：","Musou Ultimate: ")}</strong>${s(Z?.name??y.ultId)}${y.ultId!==a.ultId?` <span class="troop-pill custom-active-pill">${t("已自定","Custom")}</span>`:""} — ${s(Z?.desc??"")}</div>
                    ${me?`<div style="margin-top:6px;"><strong>${t("阵前晋升：","Battlefield Ascension: ")}</strong>${t(`标准 Lv.${y.evoLevel} / 疾战 Lv.${Math.max(1,Math.round((y.evoLevel??13)*.75))} 晋阶为 <strong>${s(A(me))}</strong>`,`Standard Lv.${y.evoLevel} / Blitz Lv.${Math.max(1,Math.round((y.evoLevel??13)*.75))} ascends into <strong>${s(A(me))}</strong>`)}</div>`:p?.lockForm&&ie?`<div style="margin-top:6px; color:#8ef5c0;"><strong>${t("形态已锁定：","Form Locked: ")}</strong>${t(`保持【${w}】形态不出晋升`,`Keeps [${w}] form without ascending`)}</div>`:""}
                    ${We?`<div style="margin-top:6px; color:#ffb47a; font-size:11.5px;">${t(`提示：设为主帅后将自动卸下同家族副将【${s(he)}】`,`Note: Assigning as Main General will unassign same-family Deputy [${s(he)}]`)}</div>`:""}
                  </div>
                `}

            ${d==="main"&&Ue.length>0?`
                  <div class="detail-box">
                    <div style="font-size:12px; color:var(--gold-bright); margin-bottom:6px;"><strong>${t(`★ 【${s(w)}】可触发史实羁绊伙伴：`,`★ Historical Bond Partners for [${s(w)}]:`)}</strong></div>
                    <div style="display:flex; flex-wrap:wrap; gap:6px;">
                      ${Ue.map(({family:e,bond:r})=>{const i=Ge(e);if(!i)return"";const v=l.isGeneralUnlocked(i.id),E=A(i),m=re(r).name;return`
                            <button class="partner-chip ${v?"":"locked-silhouette"}" data-jump-family="${e}" title="${s(v?t(`点击前往任命为副将激活「${m}」`,`Assign as Deputy to activate "${m}"`):t(`招募 ${E} 可激活「${m}」`,`Recruit ${E} to activate "${m}"`))}">
                              <img class="pixel-img" src="${$.portraitUrl(i.id)}" />
                              <span>${s(de(i))} · ${s(m)}${v?"":"🔒"}</span>
                            </button>
                          `}).join("")}
                    </div>
                  </div>
                `:`<div class="detail-box">${s(bt(a))}</div>`}

            <div class="roster-detail-actions">
              ${o?d==="main"?`
                    <button class="sg-btn sg-btn-primary" id="btn-deploy-hero" data-deploy-hero="1" style="width:100%;">${t("点将挂帅 · 挥师出征","Deploy as Main General")}</button>
                    <button class="sg-btn sg-btn-sm" id="btn-select-hero" data-select-hero="1" style="width:100%;">${t("设为大营主帅并返回","Set Main & Return")}</button>
                  `:`
                    <button class="sg-btn sg-btn-primary" id="btn-set-deputy" data-set-deputy="1" style="width:100%;">
                      ${S?.id===a.id?t("已任命为当前副将 · 立刻出征","Assigned as Deputy · March Now"):t(`任命【${s(w)}】为助阵副将`,`Assign [${s(w)}] as Deputy`)}
                    </button>
                    ${S?`<button class="sg-btn sg-btn-sm" id="btn-clear-deputy" data-clear-deputy="1" style="width:100%;">${t("卸下当前副将","Unassign Current Deputy")}</button>`:""}
                  `:n.canClaimFree?`
                      <button class="sg-btn sg-btn-primary" id="btn-claim-free-hero" data-claim-free-hero="1" style="width:100%;">
                        ${t("★ 条件已成 · 免费延揽入麾","★ Condition Met · Claim Free")}
                      </button>
                    `:n.canBuyWithMerit&&n.meritCost>0?`
                      <button class="sg-btn sg-btn-primary" id="btn-recruit-hero" data-recruit-hero="1" style="width:100%;" ${l.data.merit<n.meritCost?"disabled":""}>${t(`耗费 ${n.meritCost} 军功招募此将`,`Recruit for ${n.meritCost} Merit`)}</button>
                    `:`
                      <button class="sg-btn" disabled style="width:100%; opacity:0.65;">
                        ${t("🔒 尚未达成解锁前置条件","🔒 Unlock Prerequisite Not Met")}
                      </button>
                    `}
            </div>
          </aside>
        </div>
      </div>
    `;const ke=c.querySelector("#roster-grid");ke?.addEventListener("click",e=>{const r=e.target?.closest("[data-gid]");if(!r)return;const i=Number(r.dataset.gid);if(G=i,u=null,b.playClick(),b.playCry(i),d==="main"&&(C.onPreviewGeneral(i),l.isGeneralUnlocked(i)&&l.data.selectedGeneral!==i)){const v=l.data.selectedDeputy,E=l.setSelectedGeneral(i,R),m=R(i),T=m?A(m):`#${i}`;E?(h="ok",u=v!==null&&l.data.selectedDeputy===null?t(`✓ 已切换主帅为【${T}】（已自动卸下同家族副将）`,`✓ Main General switched to [${T}] (same-family deputy cleared)`):t(`✓ 已切换主帅为【${T}】`,`✓ Main General switched to [${T}]`)):(h="warn",u=t(`⚠ 切换主帅保存失败（${l.lastPersistError??"存储受限"}），请稍后重试。`,`⚠ Failed to switch Main General (${l.lastPersistError??"storage error"}).`))}g()}),c.querySelector("#btn-roster-back")?.addEventListener("click",()=>{b.playClick(),C.onPreviewGeneral(l.data.selectedGeneral),C.onBack()}),c.querySelector("#tab-slot-main")?.addEventListener("click",()=>{b.playClick(),d="main",G=l.data.selectedGeneral,u=null,g()}),c.querySelector("#tab-slot-deputy")?.addEventListener("click",()=>{b.playClick(),d="deputy",G=l.data.selectedDeputy??G,u=null,g()}),c.querySelectorAll("[data-faction]").forEach(e=>{e.addEventListener("click",()=>{b.playClick(),k=e.dataset.faction,g()})}),c.querySelectorAll("[data-status]").forEach(e=>{e.addEventListener("click",()=>{b.playClick();const r=e.dataset.status;f=r,r==="claimable"&&d==="deputy"&&F>0&&(ze(x.family).some(v=>L.get(v.id)?.canClaimFree)||(d="main")),g()})}),c.querySelector("#btn-claim-all-free")?.addEventListener("click",()=>{const e=l.claimAllFreeGenerals($.generals,$.campaigns);if(!e.ok||e.claimedIds.length===0){h="warn",u=e.conflict?t("⚠ 检测到另一标签页更新了存档，请重试。","⚠ Another tab updated the save; please retry."):t("⚠ 当前暂无可免费领取的名将或存档写入失败。","⚠ No claimable warlords or failed to save."),g();return}const r=e.achievementsUnlocked.length>0?t(` · 同步达成 ${e.achievementsUnlocked.length} 项战功 (+${e.meritGained} 军功)`,` · +${e.achievementsUnlocked.length} achievement(s) (+${e.meritGained} Merit)`):"";h="ok",u=t(`★ 一键成功延揽 ${e.claimedIds.length} 位名将入麾！${r}`,`★ Claimed ${e.claimedIds.length} warlord(s) for free!${r}`),f==="claimable"&&(f="unlocked",G=e.claimedIds[0]),b.playLevelUp(),b.playCry(e.claimedIds[0]),g()}),c.querySelectorAll("[data-rarity]").forEach(e=>{e.addEventListener("click",()=>{b.playClick(),I=e.dataset.rarity,g()})}),c.querySelector("#roster-sort")?.addEventListener("change",e=>{b.playClick(),M=e.target.value,g()}),c.querySelectorAll("[data-save-preset]").forEach(e=>{e.addEventListener("click",()=>{const r=Number(e.dataset.savePreset),i=$.getGeneral(l.data.selectedGeneral)??x,v=l.saveLoadoutPreset(r,{name:de(i),generalId:i.id,deputyId:l.data.selectedDeputy,loadout:l.getGeneralLoadout(i.id)});b.playLevelUp(),h=v?"ok":"warn",u=v?t(`已将当前主副将及配装保存至【阵型 ${r+1}】！`,`Saved current squad & kit to [Slot ${r+1}]!`):t("保存预设失败，请稍后重试。","Failed to save preset."),g()})}),c.querySelectorAll("[data-load-preset]").forEach(e=>{e.addEventListener("click",()=>{const r=Number(e.dataset.loadPreset);l.applyLoadoutPreset(r,R)?(b.playLevelUp(),G=l.data.selectedGeneral,C.onPreviewGeneral(G),h="ok",u=t(`已切换至【阵型 ${r+1}】！`,`Switched to [Slot ${r+1}]!`)):(h="warn",u=t("应用预设失败（目标主将尚未解锁）。","Failed to load preset.")),g()})}),c.querySelectorAll("[data-del-preset]").forEach(e=>{e.addEventListener("click",()=>{const r=Number(e.dataset.delPreset);b.playClick(),l.deleteLoadoutPreset(r),g()})});const ce=e=>{const r={...l.getGeneralLoadout(a.id)??{},...e};r.starterTactic===a.starterTactic&&delete r.starterTactic,r.ultId===a.ultId&&delete r.ultId,r.archetypeOverride===a.archetype&&delete r.archetypeOverride,r.lockForm||delete r.lockForm,l.setGeneralLoadout(a.id,Object.keys(r).length>0?r:null)&&(b.playClick(),h="ok",u=t("自由配装已生效并保存！","Custom build saved!")),g()};c.querySelector("#btn-toggle-customize")?.addEventListener("click",()=>{b.playClick(),j=!j,g()}),c.querySelector("#btn-reset-loadout")?.addEventListener("click",()=>{b.playClick(),l.setGeneralLoadout(a.id,null),h="ok",u=t("已恢复该将原配战法、绝技与流派。","Restored native kit."),g()}),c.querySelector("#sel-custom-tactic")?.addEventListener("change",e=>{ce({starterTactic:e.target.value})}),c.querySelector("#sel-custom-ult")?.addEventListener("change",e=>{ce({ultId:e.target.value})}),c.querySelector("#sel-custom-arch")?.addEventListener("change",e=>{ce({archetypeOverride:e.target.value})}),c.querySelector("#chk-lock-form")?.addEventListener("change",e=>{ce({lockForm:e.target.checked})}),c.querySelector("#btn-jump-prereq")?.addEventListener("click",e=>{const r=Number(e.currentTarget.dataset.prereqId);r&&(b.playClick(),k="全部",f="all",I="all",B="",G=r,C.onPreviewGeneral(r),g())});const ae=c.querySelector("#roster-search"),Re=()=>{if(!ae||!ke)return;B=ae.value;const e=Ee(x,L);ke.innerHTML=Ae(e,x,S,a,L)};ae?.addEventListener("compositionstart",()=>{q=!0}),ae?.addEventListener("compositionend",()=>{q=!1,Re()}),ae?.addEventListener("input",e=>{q||e.isComposing||Re()}),c.querySelectorAll("[data-form-id]").forEach(e=>{e.addEventListener("click",()=>{b.playClick(),G=Number(e.dataset.formId),g()})}),c.querySelectorAll("[data-jump-family]").forEach(e=>{e.addEventListener("click",()=>{b.playClick(),d==="main"&&a.id!==x.id&&l.isGeneralUnlocked(a.id)&&(l.setSelectedGeneral(a.id,R),C.onPreviewGeneral(a.id)),d="deputy",k="全部",f="all",B="",_=Number(e.dataset.jumpFamily),g()})});const Xe=()=>{if(b.playClick(),!l.setSelectedGeneral(a.id,R)){h="warn",u=t(`⚠ 切换主帅失败（${l.lastPersistError??"请确认已解锁或存储可用"}）。`,`⚠ Failed to set Main General (${l.lastPersistError??"storage error"}).`),g();return}C.onPreviewGeneral(a.id),C.onStartWithGeneral()},Ve=e=>{if(b.playClick(),!l.setSelectedGeneral(a.id,R)){h="warn",u=t(`⚠ 切换主帅失败（${l.lastPersistError??"请确认已解锁或存储可用"}）。`,`⚠ Failed to set Main General (${l.lastPersistError??"storage error"}).`),g();return}C.onPreviewGeneral(a.id),e?C.onBack():(h="ok",u=t(`✓ 已设为大营主帅：【${w}】！`,`✓ Main General set to [${w}]!`),g())},Je=()=>{if(b.playClick(),S?.id===a.id){C.onStartWithGeneral();return}l.setSelectedDeputy(a.id,R)?(h="ok",u=t(`✓ 已任命【${w}】为助阵副将！`,`✓ Assigned [${w}] as Deputy!`),b.playLevelUp(),g()):(h="warn",u=t("⚠ 无法任命该副将（不可与当前主帅同家族，或存档写入受限）。","⚠ Cannot assign Deputy (cannot share family with Main General, or save failed)."),g())},et=()=>{b.playClick(),l.setSelectedDeputy(null),h="ok",u=t("已卸下当前助阵副将。","Deputy unassigned."),g()},tt=()=>{const e=l.claimFreeGeneral(a.id,$.generals,$.campaigns);if(!e.ok||!e.claimed){h="warn",u=e.conflict?t("⚠ 检测到另一标签页更新了存档，请重试。","⚠ Another tab updated the save file; please retry."):t("⚠ 领取失败，请确认解锁条件已满足。","⚠ Claim failed; verify prerequisites."),g();return}const r=e.achievementsUnlocked.length>0?t(` · 达成 ${e.achievementsUnlocked.length} 项战功 (+${e.meritGained} 军功)`,` · +${e.achievementsUnlocked.length} achievement(s) (+${e.meritGained} Merit)`):"";h="ok",u=t(`★ 成功延揽【${w}】入麾！点击「设为大营主帅」即可出战${r}`,`★ Claimed [${w}] for free! Click "Set Main" to deploy${r}`),b.playLevelUp(),b.playCry(a.id),g()},at=()=>{const e=n.meritCost;if(!n.canBuyWithMerit||e<=0||l.data.merit<e)return;const r=()=>l.commitTransaction(v=>{const E=je(a,v,$.generals,$.campaigns,l.sandboxUnlockAll);if(!E.canBuyWithMerit||E.meritCost<=0||v.merit<E.meritCost||v.unlockedGenerals.includes(a.id))return!1;v.merit-=E.meritCost,v.unlockedGenerals.push(a.id),v.seenGenerals.includes(a.id)||v.seenGenerals.push(a.id);const m=ht(v,{kills:0,maxCombo:0,level:1,commandersSlain:0,evolvedCount:0,shrinesClaimed:0,totemsDestroyed:0,rescuesCompleted:0,endlessCycles:0,mode:"standard",victory:!1,campaignId:""},!1);return m.length>0&&l.commitAchievements(m,!1,v),!0});let i=r();if(!i.ok&&i.conflict&&(l.load(),i=r()),!i.ok||!i.value){h="warn",u=i.conflict?t("⚠ 检测到另一标签页更新了存档，招募已中止，请刷新页面后重试。","⚠ Another tab updated the save file. Recruitment aborted; please refresh and retry."):t(`⚠ 存档写入失败（${i.error??"存储配额不足或隐私模式"}），招募未生效，军功已原样保留。`,`⚠ Failed to save (${i.error??xe("common.unknownError")}). Recruitment cancelled and Merit preserved.`),g();return}h="ok",u=t(`已招募【${w}】入麾！点击「设为大营主帅」即可出战`,`Recruited [${w}]! Click "Set Main" to deploy`),b.playLevelUp(),b.playCry(a.id),g()};c.querySelectorAll("[data-deploy-hero]").forEach(e=>e.addEventListener("click",Xe)),c.querySelectorAll("[data-select-hero]").forEach(e=>e.addEventListener("click",()=>Ve(e.id==="btn-select-hero"))),c.querySelectorAll("[data-set-deputy]").forEach(e=>e.addEventListener("click",Je)),c.querySelectorAll("[data-clear-deputy]").forEach(e=>e.addEventListener("click",et)),c.querySelectorAll("[data-claim-free-hero]").forEach(e=>e.addEventListener("click",tt)),c.querySelectorAll("[data-recruit-hero]").forEach(e=>e.addEventListener("click",at))};g()}export{Gt as renderRoster};
