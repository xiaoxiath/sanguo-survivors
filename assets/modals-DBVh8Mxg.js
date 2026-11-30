import{t,e as a,L as N,N as T,a as g,z as P,i as K,c as B,v as G,X as q,J as R,I as z,K as H,q as A,G as U}from"./index-DPEtHiQh.js";import"./three-CHZCeRrb.js";function D(C,e){const v=document.createElement("div");v.className="modal-backdrop",v.style.zIndex="60",v.innerHTML=`
    <div class="dialog-box" style="max-width:440px; text-align:center;">
      <h2 class="dialog-title" style="font-size:22px; color:${e.danger?"#ff8a70":"var(--gold-bright)"};">
        ${a(e.title)}
      </h2>
      <p style="font-size:13.5px; color:var(--text-dim); line-height:1.6; margin:6px 0 16px;">
        ${a(e.body)}
      </p>
      <div class="dialog-actions" style="justify-content:center;">
        <button class="sg-btn sg-btn-sm" id="btn-confirm-cancel">${a(e.cancelLabel??t("common.cancel"))}</button>
        <button class="sg-btn ${e.danger?"":"sg-btn-primary"}" id="btn-confirm-ok" style="${e.danger?"border-color:#d8523e; color:#ff9e8e; background:rgba(128,24,18,0.45);":""}">
          ${a(e.confirmLabel??t("common.confirm"))}
        </button>
      </div>
    </div>
  `,C.appendChild(v);let p=!1;const d=()=>{p||(p=!0,window.removeEventListener("keydown",u,!0),v.remove())},u=c=>{c.code==="Escape"&&(c.preventDefault(),c.stopImmediatePropagation(),d(),e.onCancel?.())};return window.addEventListener("keydown",u,!0),v.querySelector("#btn-confirm-cancel")?.addEventListener("click",()=>{g.playClick(),d(),e.onCancel?.()}),v.querySelector("#btn-confirm-ok")?.addEventListener("click",()=>{g.playClick(),d(),e.onConfirm()}),d}function _(C,e,v,p,d,u){let c=!1;const $=document.createElement("div");$.className="modal-backdrop";const L=i=>i.kind!=="supply"&&i.kind!=="tactic_evo",w=d.banishesLeft>0&&p.some(L);$.innerHTML=`
    <div class="edict-frame">
      <div class="edict-header">
        <h2>${a(e)}</h2>
        <p id="edict-sub">${a(v)}</p>
      </div>
      <div class="edict-cards">
        ${p.map((i,S)=>{const o=u.getBanishWarning?.(i),M=L(i),j=i.evoBranch==="fury"?"branch-fury":i.evoBranch==="domain"?"branch-domain":"";return`
            <button class="edict-card ${i.rarity==="legendary"?"legendary":""} ${j}" data-idx="${S}" data-banishable="${M?"1":"0"}">
              <span class="edict-key-hint">${t("modal.keyHint",{n:S+1})}</span>
              <div class="edict-card-top">
                <div class="edict-icon ${i.kind==="tactic_evo"?"evolved":""}" style="--ico-col:${a(i.colorHex)};">${T(i.id,{size:28,evolved:i.kind==="tactic_evo",fallbackChar:i.iconChar})}</div>
                <div>
                  <div class="edict-badge">${a(i.badge)}</div>
                  <div class="edict-title">${a(i.title)}</div>
                </div>
              </div>
              <div class="edict-desc">${a(i.desc)}</div>
              ${i.synergyHint?`<div class="edict-synergy">${a(i.synergyHint)}</div>`:""}
              ${o?`<div class="edict-banish-warn" style="display:none;">${a(o)}</div>`:""}
              <div class="edict-level">
                <span>${a(i.levelText)}</span>
                <span class="edict-card-cta">${t("modal.edictPick")}</span>
              </div>
            </button>
          `}).join("")}
      </div>
      <div class="edict-controls">
        <button class="sg-btn sg-btn-sm" id="btn-edict-reroll" ${d.canReroll?"":"disabled"}>
          ${t("modal.edictReroll")} <span class="key-hint-text">[R]</span> (${d.rerollsLeft})
        </button>
        <button class="sg-btn sg-btn-sm" id="btn-edict-banish" ${w?"":"disabled"}>
          ${t("modal.edictBanish")} <span class="key-hint-text">[B]</span> (${d.banishesLeft})
        </button>
        <button class="sg-btn sg-btn-sm" id="btn-edict-skip" ${d.skipsLeft>0?"":"disabled"}>
          ${t("modal.edictSkip")} <span class="key-hint-text">[K]</span> (${d.skipsLeft})
        </button>
      </div>
    </div>
  `,C.appendChild($);const y=$.querySelector("#edict-sub"),f=$.querySelector("#btn-edict-banish"),x=Array.from($.querySelectorAll("[data-idx]")),h=()=>{f.classList.toggle("banish-active",c),f.textContent=c?t("modal.edictCancelBanish",{n:d.banishesLeft}):`${t("modal.edictBanish")} [B] (${d.banishesLeft})`,y.textContent=c?t("modal.edictBanishSub"):v,x.forEach(i=>{const S=i.dataset.banishable==="1";i.classList.toggle("banish-mode",c&&S);const o=i.querySelector(".edict-card-cta");o&&(o.textContent=c?S?t("modal.edictBanishCta"):t("modal.edictNoBanish"):t("modal.edictPick"));const M=i.querySelector(".edict-banish-warn");M&&(M.style.display=c&&S?"block":"none")})},b=performance.now(),s=document.body.classList.contains("touch-mode")?450:260;let n=!1;const r=(i,S=!1)=>{if(n||i<0||i>=p.length||performance.now()-b<s)return;const o=p[i];if(c){if(S||!L(o))return;n=!0,E(),u.onBanish(o,d.version);return}n=!0,E(),g.playClick(),u.onSelect(o,d.version)},m=()=>{n||!d.canReroll||performance.now()-b<s||(n=!0,E(),u.onReroll(d.version))},l=()=>{n||d.skipsLeft<=0||performance.now()-b<s||(n=!0,E(),u.onSkip(d.version))},k=i=>{i.repeat||(i.code==="Digit1"?r(0,!0):i.code==="Digit2"?r(1,!0):i.code==="Digit3"?r(2,!0):i.code==="KeyR"?m():i.code==="KeyB"&&w?(g.playClick(),c=!c,h()):i.code==="KeyK"?l():i.code==="Escape"&&c&&(c=!1,h()))};window.addEventListener("keydown",k),x.forEach(i=>{i.addEventListener("click",()=>r(Number(i.dataset.idx),!1))}),$.querySelector("#btn-edict-reroll")?.addEventListener("click",m),f.addEventListener("click",()=>{n||!w||(g.playClick(),c=!c,h())}),$.querySelector("#btn-edict-skip")?.addEventListener("click",l);const E=()=>{window.removeEventListener("keydown",k),$.remove()};return E}function Q(C,e,v){const p=document.createElement("div");p.className="modal-backdrop";const d=e.tier===5?"tier-5":e.tier===3?"tier-3":"tier-1",u=e.tier===5?t("modal.chestTier5"):e.tier===3?t("modal.chestTier3"):t("modal.chestTier1");p.innerHTML=`
    <div class="chest-frame ${d}">
      <div class="chest-header">
        <span class="chest-tier-badge">${a(u)}</span>
        <h2>${a(e.sourceLabel)}</h2>
        <p id="chest-sub">${t("modal.chestRolling")}</p>
      </div>

      <div id="chest-stage" class="chest-stage">
        <div class="chest-emblem" id="chest-emblem">
          <div class="chest-seal-big">${N("符","TT")}</div>
        </div>
      </div>

      <div id="chest-grid" class="chest-grid count-${e.items.length}" style="display:none;">
        ${e.items.map((o,M)=>`
            <div class="chest-item ${o.rarity}" data-reveal-idx="${M}">
              <div class="edict-icon ${o.evolved?"evolved":""}" style="--ico-col:${a(o.colorHex)}; width:44px; height:44px;">${T(o.id,{size:26,evolved:!!o.evolved,fallbackChar:o.iconChar})}</div>
              <div class="chest-item-badge">${a(o.badge)}</div>
              <div class="chest-item-title">${a(o.title)}</div>
              <div class="chest-item-lv">${a(o.levelText)}</div>
            </div>
          `).join("")}
      </div>

      <div class="chest-footer">
        <span class="chest-gold-tag">${t("modal.chestGold",{gold:e.goldBonus})}</span>
        <button id="btn-chest-confirm" class="sg-btn sg-btn-primary" style="min-width:170px;">${t("modal.chestOpenNow")}</button>
      </div>
    </div>
  `,C.appendChild(p);const c=p.querySelector("#chest-stage"),$=p.querySelector("#chest-grid"),L=p.querySelector("#chest-sub"),w=p.querySelector("#btn-chest-confirm"),y=Array.from(p.querySelectorAll("[data-reveal-idx]")),f=performance.now();let x=!1,h=!1,b=!1;const s=[],n=()=>{h||(h=!0,g.playChestFanfare(e.tier))},r=()=>{if(!x){x=!0;for(const o of s)window.clearTimeout(o);s.length=0,c.style.display="none",$.style.display="grid",y.forEach(o=>o.classList.add("shown")),L.textContent=t("modal.chestDoneSub"),w.textContent=t("modal.chestDoneBtn"),n()}},m=()=>{b||(b=!0,S(),g.playClick(),v())},l=e.tier===5?9:e.tier===3?6:3,k=e.tier===5?210:190;for(let o=0;o<l;o++)s.push(window.setTimeout(()=>{!x&&!b&&g.playChestDrum(o,l)},o*k));const E=l*k+120;s.push(window.setTimeout(()=>{x||b||(c.style.display="none",$.style.display="grid",n(),y.forEach((o,M)=>{s.push(window.setTimeout(()=>{b||(o.classList.add("shown"),g.playXp())},M*240))}),s.push(window.setTimeout(()=>{b||(x=!0,L.textContent=t("modal.chestDoneSub"),w.textContent=t("modal.chestDoneBtn"))},y.length*240+80)))},E)),w.addEventListener("click",()=>{performance.now()-f<320||(x?m():r())});const i=o=>{o.repeat||performance.now()-f<380||(o.code==="Space"||o.code==="Enter")&&(o.preventDefault(),x?m():r())};window.addEventListener("keydown",i);const S=()=>{for(const o of s)window.clearTimeout(o);window.removeEventListener("keydown",i),p.remove()};return S}function O(C,e,v){let p="menu",d=null;const u=!!e?.isExpedition,c=document.createElement("div");c.className="modal-backdrop";const $=new Map((e?.tactics??[]).map(f=>[f.id,f])),L=new Map((e?.relics??[]).map(f=>[f.id,f])),w=()=>{const f=Math.floor((e?.elapsed??0)/60),x=Math.floor((e?.elapsed??0)%60),h=`${String(f).padStart(2,"0")}:${String(x).padStart(2,"0")}`;let b="";if(p==="menu")b=`
        ${e?`
            <div class="pause-kpi-row">
              <div><span>${t("common.campaign")}</span><b>${a(e.campaignName)}</b></div>
              <div><span>${t("common.time")}</span><b>${h}</b></div>
              <div><span>${t("common.level")}</span><b>Lv.${e.level}</b></div>
              <div><span>${t("common.kills")}</span><b>${e.kills}</b></div>
            </div>
          `:""}
        <p style="color:var(--text-dim); font-size:12.5px; margin:0 0 14px; text-align:center;">
          ${u?t("pause.expNotice"):t("pause.stdNotice")}
        </p>
        <div style="display:flex; flex-direction:column; gap:10px;">
          <button class="sg-btn sg-btn-primary" id="btn-pause-resume">${t("pause.resume")}</button>
          ${u?`
                <button class="sg-btn" id="btn-pause-settle" style="border-color:#e07246; color:#ffb696;">${t("pause.expSettle")}</button>
                <button class="sg-btn" id="btn-pause-quit" style="border-color:#c84c38; color:#ff9a88;">${t("pause.expQuit")}</button>
              `:`
                <button class="sg-btn" id="btn-pause-settle" style="border-color:var(--gold); color:var(--gold-bright);">${t("pause.settle")}</button>
                <button class="sg-btn" id="btn-pause-restart">${t("pause.restart")}</button>
                <button class="sg-btn" id="btn-pause-quit">${t("pause.quit")}</button>
              `}
        </div>
      `;else if(p==="build"&&e){const s=e.stats,n=Math.round((1-s.cooldownMul)*100),r=A(e.general),m=e.deputy?A(e.deputy):"";b=`
        <div class="pause-hero-strip">
          <img class="pixel-img mini-portrait" src="${B.portraitUrl(e.general.id)}" alt="" />
          ${e.deputy?`<img class="pixel-img mini-portrait" src="${B.portraitUrl(e.deputy.id)}" alt="" />`:""}
          <div style="text-align:left; min-width:0; flex:1;">
            <div style="font-family:var(--font-serif); font-size:15px; font-weight:800; color:var(--gold-bright);">
              ${a(r)}${e.deputy?` + ${a(m)}`:""}
            </div>
            <div style="font-size:11.5px; color:var(--text-dim);">
              ${e.bondName?N(`★ 羁绊【${a(e.bondName)}】：${a(e.bondDesc)}`,`★ Bond [${a(e.bondName)}]: ${a(e.bondDesc)}`):`${a(e.campaignName)} · ${a(e.layoutLabel)}`}
              ${e.signaturePassiveName?`<div style="color:var(--gold); margin-top:2px;">${N(`★ 名将天赋【${a(e.signaturePassiveName)}】：${a(e.signaturePassiveDesc)}`,`★ Signature [${a(e.signaturePassiveName)}]: ${a(e.signaturePassiveDesc)}`)}</div>`:""}
            </div>
          </div>
        </div>

        <div class="pause-stat-grid">
          <div class="pause-stat-cell"><span>${t("pause.statDmg")}</span><b>${Math.round(s.damageMul*100)}%</b></div>
          <div class="pause-stat-cell"><span>${t("pause.statCdr")}</span><b>${n>=0?`+${n}%`:`${n}%`}</b></div>
          <div class="pause-stat-cell"><span>${t("pause.statArea")}</span><b>${Math.round(s.areaMul*100)}%</b></div>
          <div class="pause-stat-cell"><span>${t("pause.statSpeed")}</span><b>${s.moveSpeed.toFixed(1)}</b></div>
          <div class="pause-stat-cell"><span>${t("pause.statCrit")}</span><b>${Math.round(s.critChance*100)}% / ${Math.round(s.critDamage*100)}%</b></div>
          <div class="pause-stat-cell"><span>${t("pause.statArmor")}</span><b>${s.armor.toFixed(0)} / ${s.regen.toFixed(1)}/s</b></div>
          <div class="pause-stat-cell"><span>${t("pause.statProj")}</span><b>+${s.bonusProj}</b></div>
          <div class="pause-stat-cell"><span>${t("pause.statPickup")}</span><b>${s.pickupRadius.toFixed(1)}m / ${Math.round(s.xpMul*100)}%</b></div>
        </div>

        <div class="pause-sec-title">${t("pause.tacticsHead",{cur:e.tactics.length,max:Math.max(e.maxTacticSlots||6,e.tactics.length)})}</div>
        <div class="pause-build-list">
          ${e.tactics.map(l=>`
            <div class="pause-item-chip ${l.evolved?"evolved":""}" style="--ico-col:${a(l.colorHex)};">
              <span class="pause-item-ico">${T(l.id,{size:18,evolved:l.evolved,fallbackChar:l.iconChar})}</span>
              <span class="pause-item-name">${a(l.name)}</span>
              <span class="pause-item-meta">${l.evolved?t("summary.evolvedTag"):`Lv.${l.level}/${l.maxLevel}`} · ${l.damage.toLocaleString()}</span>
            </div>
          `).join("")}
        </div>

        <div class="pause-sec-title" style="margin-top:10px;">${t("pause.relicsHead",{cur:e.relics.length})}</div>
        <div class="pause-build-list">
          ${e.relics.length>0?e.relics.map(l=>`
                <div class="pause-item-chip" style="--ico-col:${a(l.colorHex)};">
                  <span class="pause-item-ico">${T(l.id,{size:18,fallbackChar:l.iconChar})}</span>
                  <span class="pause-item-name">${a(l.name)}</span>
                  <span class="pause-item-meta">Lv.${l.level}/${l.maxLevel}</span>
                </div>
              `).join(""):`<div style="font-size:12px; color:var(--text-muted);">${t("pause.noRelics")}</div>`}
        </div>
      `}else b=`
        <div style="font-size:12px; color:var(--text-dim); margin-bottom:8px; text-align:left;">
          ${t("pause.evoGuide")}
        </div>
        <div class="evo-matrix-grid">
          ${U.map(s=>{const n=s.evolveWith?z.get(s.evolveWith):void 0,r=R(s),m=n?H(n):void 0,l=$.get(s.id),k=n?L.get(n.id):void 0,E=l?.evolved?"evo-done":l&&k?"evo-ready":l||k?"evo-partial":"",i=l?.evolved?t("pause.evoDone"):l&&k?t("pause.evoReady"):l?t("pause.evoNeedRelic"):k?t("pause.evoNeedTactic"):"";return`
              <div class="evo-row ${E}">
                <div class="evo-pair">
                  <span class="evo-chip ${l?"owned":""}" style="color:${a(s.colorHex)};" title="${a(r.name)}">
                    ${T(s.id,{size:16,evolved:l?.evolved,fallbackChar:s.iconChar})}
                    <span>${a(r.name)}</span>
                  </span>
                  <span class="evo-plus">+</span>
                  ${n&&m?`<span class="evo-chip ${k?"owned":""}" style="color:${a(n.colorHex)};" title="${a(m.name)}">
                          ${T(n.id,{size:16,fallbackChar:n.iconChar})}
                          <span>${a(m.name)}</span>
                        </span>`:""}
                </div>
                <div class="evo-result">
                  <span class="evo-arrow">→</span>
                  <strong>${a(r.evolveName)}</strong>
                  ${i?`<span class="evo-state-pill">${a(i)}</span>`:""}
                </div>
              </div>
            `}).join("")}
        </div>
      `;c.innerHTML=`
      <div class="dialog-box pause-dialog-box ${p==="menu"?"compact":"wide"}">
        <div class="pause-header">
          <h2 class="dialog-title" style="margin:0; font-size:23px;">${t("pause.title")}</h2>
          <div class="pause-tabs">
            <button class="tab-btn ${p==="menu"?"active":""}" data-ptab="menu">${t("pause.tabMenu")}</button>
            ${e?`<button class="tab-btn ${p==="build"?"active":""}" data-ptab="build">${t("pause.tabBuild")}</button>`:""}
            <button class="tab-btn ${p==="codex"?"active":""}" data-ptab="codex">${t("pause.tabCodex")}</button>
          </div>
        </div>
        <div class="pause-body">${b}</div>
        ${p!=="menu"?`<div class="dialog-actions" style="margin-top:12px;"><button class="sg-btn sg-btn-primary sg-btn-sm" id="btn-pause-resume">${t("pause.resumeEsc")}</button></div>`:""}
      </div>
    `,c.querySelectorAll("[data-ptab]").forEach(s=>{s.addEventListener("click",()=>{g.playClick(),p=s.dataset.ptab,w()})}),c.querySelector("#btn-pause-resume")?.addEventListener("click",()=>{g.playClick(),y(),v.onResume()}),c.querySelector("#btn-pause-settle")?.addEventListener("click",()=>{if(g.playClick(),u){d?.(),d=D(C,{title:t("pause.confirmSettleTitle"),body:t("pause.confirmSettleBody"),confirmLabel:t("pause.confirmSettleOk"),cancelLabel:t("pause.resume"),danger:!0,onConfirm:()=>{d=null,y(),v.onSettle()},onCancel:()=>{d=null}});return}y(),v.onSettle()}),c.querySelector("#btn-pause-restart")?.addEventListener("click",()=>{g.playClick(),y(),v.onRestart()}),c.querySelector("#btn-pause-quit")?.addEventListener("click",()=>{if(g.playClick(),u){d?.(),d=D(C,{title:t("pause.confirmQuitTitle"),body:t("pause.confirmQuitBody"),confirmLabel:t("pause.confirmQuitOk"),cancelLabel:t("pause.resume"),danger:!0,onConfirm:()=>{d=null,y(),v.onAbandonExpedition?v.onAbandonExpedition():v.onQuit()},onCancel:()=>{d=null}});return}y(),v.onQuit()})};C.appendChild(c);const y=()=>{d?.(),d=null,c.remove()};return w(),y}function W(C,e,v){const p=Math.floor(e.elapsedSec/60),d=e.elapsedSec%60,u=Math.max(1,...e.tactics.map(s=>s.damage)),c=e.dailyStreak?t("lobby.streakSuffix",{n:e.dailyStreak}):"",$=e.expeditionNodeTitle?t("summary.modeExp",{node:e.expeditionNodeTitle}):e.dailyDateKey?t("summary.modeDaily",{date:e.dailyDateKey,streak:c}):e.mode==="hurry"?t("summary.modeHurry"):e.mode==="endless"?t("summary.modeEndless",{cycles:e.endlessCycles}):t("summary.modeStandard"),L=e.promotionsCount&&e.promotionsCount>0?t("summary.promoTag",{n:e.promotionsCount}):"",w=e.expeditionCompleted?t("summary.winExp"):e.mode==="endless"&&e.endlessCycles>0?t("summary.winEndless",{cycles:e.endlessCycles}):e.victory?t("summary.win"):t("summary.lose"),y=`${String(p).padStart(2,"0")}:${String(d).padStart(2,"0")}`,f=t("summary.subLine",{hero:e.generalName,deputy:e.deputyName?t("summary.deputyJoin",{name:e.deputyName}):"",bond:e.bondName?N(`（★${e.bondName}）`,` (★${e.bondName})`):"",campaign:e.campaignName,mode:$,promo:L,lv:e.level,time:y}),x=Math.round(e.tactics.reduce((s,n)=>s+n.damage,0)/Math.max(1,e.elapsedSec)).toLocaleString(),h=document.createElement("div");h.className="modal-backdrop",h.innerHTML=`
    <div class="dialog-box" style="max-height:90vh; overflow-y:auto;">
      <h2 class="dialog-title" style="color:${e.victory?"#ffe28a":"#ff7b6b"};">
        ${a(w)}
      </h2>
      <div style="text-align:center; font-size:13px; color:var(--text-dim);">
        ${a(f)}
      </div>
      ${e.savePersistOk===!1?`<div class="save-warn-banner">${a(e.saveWarning??t("save.warnPersistFail",{error:t("common.unknownError")}))}</div>`:""}

      <div class="summary-grid">
        <div class="summary-cell"><span>${t("summary.totalKills")}</span><b>${e.kills}</b></div>
        <div class="summary-cell"><span>${t("summary.maxCombo")}</span><b>${e.maxCombo}</b></div>
        <div class="summary-cell"><span>${t("summary.mechAssist")}</span><b>${e.mechKills} / ${e.assistsUsed}</b></div>
        <div class="summary-cell"><span>${t("summary.meritEarned")}</span><b>+${e.meritEarned}</b></div>
      </div>

      ${e.streakMilestoneLabel&&e.streakMilestoneMerit?`
          <div class="detail-box" style="margin-bottom:12px; border-color:#62f0a8; background:rgba(24,72,54,0.34); color:#b8fae0; text-align:center;">
            <strong>${a(t("summary.streakChest",{label:e.streakMilestoneLabel}))}</strong>${a(t("summary.streakChestSub",{merit:e.streakMilestoneMerit}))}
          </div>
        `:""}

      ${e.newAchievements.length>0?`
          <div class="detail-box" style="margin-bottom:12px; border-color:var(--gold);">
            <strong>${a(t("summary.newAch",{merit:e.newAchievements.reduce((s,n)=>s+n.rewardMerit,0)}))}</strong>
            <div style="display:flex; gap:6px; margin-top:6px; flex-wrap:wrap;">
              ${e.newAchievements.map(s=>{const n=P(s);return`
                  <span class="troop-pill" style="border-color:var(--gold); color:var(--gold-bright);">
                    ${K()?`【${a(s.iconChar)}】`:"★ "}${a(n.name)} +${s.rewardMerit}
                  </span>
                `}).join("")}
            </div>
          </div>
        `:""}

      ${e.newUnlocks.length>0?`
          <div class="detail-box" style="margin-bottom:12px;">
            <strong>${t("summary.newUnlocks")}</strong>
            <div style="display:flex; gap:8px; margin-top:6px; flex-wrap:wrap;">
              ${e.newUnlocks.map(s=>{const n=B.getGeneral(s),r=n?G(n):"N";return`
                  <span class="troop-pill" style="display:inline-flex; align-items:center; gap:5px;">
                    <img class="pixel-img" src="${B.portraitUrl(s)}" style="width:20px; height:20px;" />
                    <span class="rarity-tag rarity-${r}">${r}</span>
                    ${a(B.getUnitName(s))}
                  </span>
                `}).join("")}
            </div>
          </div>
        `:""}

      ${(e.newCodexTactics?.length??0)+(e.newCodexRelics?.length??0)+(e.newCodexAwakenings?.length??0)>0||(e.newClaimableMilestones??0)>0||(e.newClaimableGenerals??0)>0?`
          <div class="detail-box" style="margin-bottom:12px; border-color:#62f0a8; background:rgba(20,54,42,0.34);">
            <strong style="color:#98fad0;">${a(N("★ 名将录与招降进度更新","★ Compendium & Recruitment Updates"))}</strong>
            <div style="display:flex; gap:6px; margin-top:6px; flex-wrap:wrap;">
              ${(e.newCodexAwakenings??[]).map(s=>{const n=q.get(s);return n?`<span class="troop-pill" style="border-color:var(--gold-bright); color:var(--gold-bright);">★ ${a(R(n).evolveName)}</span>`:""}).join("")}
              ${(e.newCodexTactics??[]).map(s=>{const n=q.get(s);return n?`<span class="troop-pill" style="border-color:#62f0a8; color:#98fad0;">${a(R(n).name)}</span>`:""}).join("")}
              ${(e.newCodexRelics??[]).map(s=>{const n=z.get(s);return n?`<span class="troop-pill" style="border-color:#72c8ff; color:#b2e4ff;">${a(H(n).name)}</span>`:""}).join("")}
            </div>
            ${(e.newClaimableGenerals??0)>0?`<div style="margin-top:6px; font-size:11.5px; color:#98fad0;">${a(N(`★ 点将台 / 名将录共有 ${e.newClaimableGenerals} 位名将已达成免费解锁条件，可一键全部延揽！`,`★ ${e.newClaimableGenerals} warlord(s) ready to claim for free in Roster / Codex!`))}</div>`:""}
            ${(e.newClaimableMilestones??0)>0?`<div style="margin-top:6px; font-size:11.5px; color:#ffe28a;">${a(N(`提示：名将录共有 ${e.newClaimableMilestones} 项收集里程碑军功赏赐待领取！`,`Tip: ${e.newClaimableMilestones} Collection Milestone reward(s) ready to claim in Codex!`))}</div>`:""}
          </div>
        `:""}

      ${e.relics&&e.relics.length>0?`
          <div class="detail-box" style="margin-bottom:12px;">
            <strong>${t("summary.relics",{n:e.relics.length})}</strong>
            <div style="display:flex; gap:6px; margin-top:6px; flex-wrap:wrap;">
              ${e.relics.map(s=>`
                  <span class="evo-chip owned" style="color:${a(s.colorHex)};">
                    ${T(s.id,{size:15,fallbackChar:s.iconChar})}
                    ${a(s.name)} Lv.${s.level}
                  </span>
                `).join("")}
            </div>
          </div>
        `:""}

      <div class="detail-box">
        <strong>${a(t("summary.dpsTitle",{evos:e.evolvedCount,dps:x}))}</strong>
        <div style="margin-top:8px; display:flex; flex-direction:column; gap:7px;">
          ${(()=>{const s=Math.max(1,e.tactics.reduce((r,m)=>r+m.damage,0)),n=Math.max(1,e.elapsedSec);return[...e.tactics].sort((r,m)=>m.damage-r.damage).map(r=>{const m=Math.round(r.damage/s*100),l=Math.round(r.damage/n);return`
                  <div>
                    <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px; margin-bottom:2px; gap:8px;">
                      <span style="display:inline-flex; align-items:center;">${r.id?`<span style="display:inline-flex; vertical-align:middle; margin-right:5px; color:${a(r.colorHex??"#e6be6a")};">${T(r.id,{size:16,evolved:r.evolved,fallbackChar:r.iconChar??"战"})}</span>`:""}${a(r.name)} ${r.evolved?`<b style="color:var(--gold-bright); margin-left:4px;">${t("summary.evolvedTag")}</b>`:`<small style="color:var(--text-muted); margin-left:4px;">Lv.${r.level}</small>`}</span>
                      <span style="color:var(--gold); font-variant-numeric:tabular-nums;">${r.damage.toLocaleString()} · ${l.toLocaleString()}/s (${m}%)</span>
                    </div>
                    <div class="bar-track thin">
                      <div class="bar-fill-xp" style="width:${Math.max(4,Math.round(r.damage/u*100))}%; background:${r.evolved?"linear-gradient(90deg, #c93822, #ffe27a)":"linear-gradient(90deg, #9c3a28, #e0a63b)"};"></div>
                    </div>
                  </div>
                `}).join("")})()}
        </div>
      </div>

      <div class="dialog-actions">
        <button class="sg-btn" id="btn-sum-lobby">${t("summary.backLobby")}</button>
        ${v.onReturnExpedition?`<button class="sg-btn sg-btn-primary" id="btn-sum-exp">${e.expeditionCompleted?t("summary.expVictory"):e.victory?t("summary.expNext"):t("summary.expBackMap")}</button>`:`<button class="sg-btn sg-btn-primary" id="btn-sum-replay">${t("summary.replay")}</button>`}
      </div>
    </div>
  `,C.appendChild(h);const b=()=>h.remove();return h.querySelector("#btn-sum-lobby")?.addEventListener("click",()=>{g.playClick(),b(),v.onReturnLobby()}),h.querySelector("#btn-sum-replay")?.addEventListener("click",()=>{g.playClick(),b(),v.onReplay()}),h.querySelector("#btn-sum-exp")?.addEventListener("click",()=>{g.playClick(),b(),v.onReturnExpedition?.()}),b}export{Q as showChestRouletteModal,D as showConfirmModal,_ as showEdictModal,O as showPauseModal,W as showSummaryModal};
