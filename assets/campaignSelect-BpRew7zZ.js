import{c,s as t,B as x,e as a,L as d,t as y,a9 as U,P as w,aa as A,ab as N,ac as E,a as r,U as j}from"./index-DPEtHiQh.js";import"./three-CHZCeRrb.js";const D=[{id:"standard",requiresClear:!1},{id:"hurry",requiresClear:!0},{id:"endless",requiresClear:!0}];function H(l,f){let m=c.getCampaign(t.data.selectedCampaign).chapterId;const o=()=>{const C=c.getCampaign(t.data.selectedCampaign),M=c.campaigns.filter(e=>e.chapterId===m),h=t.hasAnyClear(),s=t.getTalentLevel("t_curse");!h&&t.data.selectedMode!=="standard"&&(t.data.selectedMode="standard");const k=x(C);l.innerHTML=`
      <div class="panel-overlay">
        <div class="panel-header">
          <div class="panel-title-wrap">
            <span class="sg-seal">${a(d("图","MAP"))}</span>
            <div>
              <h2 class="panel-title">${a(d("九州舆图","Campaign Map"))}</h2>
              <div class="panel-sub">${a(d("四大史诗地貌（雄关 / 河桥渡口 / 赤壁连环水寨 / 荆蛮毒泽）· 十场三国史实战役","Four Epic Biomes (Fortress / River Bridge / Red Cliffs Fleet / Venom Marsh) · 10 Historical Battles"))}</div>
            </div>
          </div>
          <button class="sg-btn sg-btn-sm" id="btn-camp-back">${a(y("common.backCamp"))}</button>
        </div>

        <div class="chapter-bar">
          ${c.chapters.map(e=>{const i=U(e);return`
              <button class="chapter-card ${e.id===m?"active":""}" data-chapter="${a(e.id)}">
                <div class="chapter-era">${a(i.era)}</div>
                <div class="chapter-name">${a(i.name)}</div>
              </button>
            `}).join("")}
        </div>

        <div class="campaign-grid">
          ${M.map(e=>{const i=x(e),u=c.campaigns.find(n=>n.order===e.order-1),p=t.isCampaignUnlocked(e.id,e.order,u?.id),S=e.id===C.id,v=t.data.clearedCampaigns[e.id],$=typeof v=="number"&&Number.isFinite(v)?Math.max(0,Math.floor(v)):0,g=t.data.bestKills[e.id],b=typeof g=="number"&&Number.isFinite(g)?Math.max(0,Math.floor(g)):0,L=w(e.id),q=j(L),B=Array.from(new Set([...e.bosses,...e.army.commanders])).slice(0,5),F=Array.from(new Set([...e.army.early,...e.army.late,...e.army.cavalry])).slice(0,5);return`
                <div class="campaign-card ${S?"selected":""} ${p?"":"locked"}" data-cid="${a(e.id)}" data-unlocked="${p?"1":"0"}">
                  <div class="campaign-head">
                    <h3 class="campaign-title">${a(i.name)}</h3>
                    <div style="display:flex; gap:6px; align-items:center;">
                      <span class="layout-pill layout-${L}">${a(q)}</span>
                      <span class="troop-pill">${a($>0?d(`已克敌(${$}阶)`,`Cleared (T${$})`):p?y("common.unlocked"):y("common.locked"))}</span>
                    </div>
                  </div>
                  <div class="campaign-desc">${a(i.desc)}</div>
                  <div>
                    <div style="font-size:11px; color:var(--text-muted); margin-bottom:5px;">${a(d("敌军主帅与大将（唯一登场）：","Unique Enemy Bosses & Warlords:"))}</div>
                    <div class="campaign-lineup">
                      ${B.map(n=>`
                          <img class="mini-portrait pixel-img" title="${a(c.getUnitName(n))}" src="${c.portraitUrl(n)}" alt="${a(c.getUnitName(n))}" />
                        `).join("")}
                    </div>
                  </div>
                  <div>
                    <div style="font-size:11px; color:var(--text-muted); margin-bottom:5px;">${a(d("敌军常备多兵种：","Enemy Troop Branches:"))}</div>
                    <div class="campaign-lineup">
                      ${F.map(n=>`<span class="troop-pill">${a(c.getUnitName(n))}</span>`).join("")}
                    </div>
                  </div>
                  ${b>0?`<div style="font-size:11.5px; color:var(--gold);">${a(d(`历史最高斩敌：${b} 卒`,`Best Kills: ${b}`))}</div>`:""}
                </div>
              `}).join("")}
        </div>

        <div class="campaign-footer" style="flex-direction:column; gap:10px; align-items:stretch;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div class="diff-group">
              ${A.map(e=>{const i=N(e.id);return`
                <button class="tab-btn ${t.data.selectedDifficulty===e.id?"active":""}" data-diff="${e.id}" title="${a(i.subtitle)}">
                  ${a(i.name)} · ${a(i.shortBonus)}
                </button>
              `}).join("")}
            </div>

            <div class="mode-bar">
              ${D.map(e=>{const i=e.requiresClear&&!h,u=t.data.selectedMode===e.id,p=E(e.id);return`
                  <button class="tab-btn ${u?"active":""}" data-mode="${e.id}" ${i?"disabled":""} title="${a(i?d("首次通关任意战役后解锁","Clear any campaign once to unlock"):p.desc)}">
                    ${a(p.name)}${i?" 🔒":""}
                  </button>
                `}).join("")}
              ${s>0?`
                    <button class="tab-btn ${t.data.curseEnabled?"active curse-on":""}" id="btn-toggle-curse" title="${a(d(`孤军深入 Lv.${s}：敌军+${s*10}%、敌血+${s*8}%、军功+${s*10}%`,`Deep Behind Lines Lv.${s}: Enemies +${s*10}%, HP +${s*8}%, Merit +${s*10}%`))}">
                      ${a(d(`孤军深入 Lv.${s}：${t.data.curseEnabled?"已开启":"未开启"}`,`Curse Lv.${s}: ${t.data.curseEnabled?"ON":"OFF"}`))}
                    </button>
                  `:""}
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
            <div style="font-size:12px; color:var(--text-dim);">
              ${a(E(t.data.selectedMode).desc)}
              ${s>0&&t.data.curseEnabled?` · <b style="color:#ff9458;">${a(d(`孤军深入 Lv.${s} 生效中 (+${s*10}% 军功)`,`Curse Lv.${s} Active (+${s*10}% Merit)`))}</b>`:""}
            </div>
            <button class="sg-btn sg-btn-primary" id="btn-camp-launch" style="padding:11px 32px; font-size:17px; letter-spacing:3px;">
              ${a(d(`擂鼓出征 · ${k.name}`,`March · ${k.name}`))}
            </button>
          </div>
        </div>
      </div>
    `,l.querySelector("#btn-camp-back")?.addEventListener("click",()=>{r.playClick(),f.onBack()}),l.querySelectorAll("[data-chapter]").forEach(e=>{e.addEventListener("click",()=>{r.playClick(),m=e.dataset.chapter,o()})}),l.querySelectorAll("[data-cid]").forEach(e=>{e.addEventListener("click",()=>{e.dataset.unlocked==="1"&&(r.playClick(),t.data.selectedCampaign=e.dataset.cid,t.persist(),o())})}),l.querySelectorAll("[data-diff]").forEach(e=>{e.addEventListener("click",()=>{r.playClick(),t.data.selectedDifficulty=Number(e.dataset.diff),t.persist(),o()})}),l.querySelectorAll("[data-mode]").forEach(e=>{e.addEventListener("click",()=>{e.disabled||(r.playClick(),t.data.selectedMode=e.dataset.mode,t.persist(),o())})}),l.querySelector("#btn-toggle-curse")?.addEventListener("click",()=>{r.playClick(),t.data.curseEnabled=!t.data.curseEnabled,t.persist(),o()}),l.querySelector("#btn-camp-launch")?.addEventListener("click",()=>{r.playClick(),f.onLaunch()})};o()}export{H as renderCampaignSelect};
