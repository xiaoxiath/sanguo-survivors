import{s as a,t as v,a as m,b as be,M as ne,c as u,r as se,g as ye,d as fe,A as _,T as oe,L as t,l as he,i as Z,e as l,f as xe,h as ke,j as Ce,k as ee,m as Q,n as we,o as Se,p as W,q as U,H as re,u as ce,v as J,w as de,x as te,R as pe,y as ae,z as Le,B as le,C as Ee,D as Ae,E as Me,F as Fe,G as qe,I as Re,J as Te,K as Ue,N as ve,O as Ge,P as Ie,Q as ue,S as Ne,U as je}from"./index-DPEtHiQh.js";import{showConfirmModal as me}from"./modals-DBVh8Mxg.js";import"./three-CHZCeRrb.js";function We(d,A){let f="talents",n="全部",r="";const p=()=>{const y=new Set(a.data.achievements),k=Object.values(a.data.talents).reduce((s,S)=>s+S,0),F=ye(),x=fe(a.data.dailyClearedDates??[],F),T=[...a.data.dailyHistory??[]].sort((s,S)=>S.date.localeCompare(s.date)),j=n==="全部"?_:_.filter(s=>s.category===n),C=Z()?f==="talents"?"阁":f==="achievements"?"功":"榜":f==="talents"?"AR":f==="achievements"?"FT":"RK",V=f==="talents"?t("军机阁","War Armory"):f==="achievements"?t("战功成就殿","Hall of Feats"):t("演武 14 日个人战绩榜","14-Day Daily Skirmish Board");d.innerHTML=`
      <div class="panel-overlay">
        <div class="panel-header">
          <div class="panel-title-wrap">
            <span class="sg-seal">${C}</span>
            <div>
              <h2 class="panel-title">${V}</h2>
              <div class="panel-sub">
                ${t("当前可用军功","Available Merit")} <b style="color:var(--gold-bright);">${a.data.merit}</b>
                · ${t(`已习天赋 ${k} 级`,`Talents Lv.${k}`)}
                · ${t("战功成就","Feats")} ${y.size} / ${_.length}
                ${x>0?`· ${t("演武连胜","Daily Streak")} <b style="color:#8ef5c0;">${t(`${x} 天`,`${x}d`)}</b>`:""}
              </div>
            </div>
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <button class="tab-btn ${f==="talents"?"active":""}" id="tab-armory-talents">${t("军机研习","Talents")} (${oe.length})</button>
            <button class="tab-btn ${f==="achievements"?"active":""}" id="tab-armory-ach">${t("战功成就","Feats")} (${y.size}/${_.length})</button>
            <button class="tab-btn ${f==="daily"?"active":""}" id="tab-armory-daily">${t("演武周榜","Daily Board")} (${T.length})</button>
            ${f==="talents"&&k>0?`<button class="sg-btn sg-btn-sm" id="btn-armory-refund" style="border-color:#e09a42; color:#ffd88a;">${t("免费全额洗点","Free Full Refund")}</button>`:""}
            <button class="sg-btn sg-btn-sm" id="btn-armory-back">${v("common.backCamp")}</button>
          </div>
        </div>

        <div class="panel-body" style="flex-direction:column; gap:14px;">
          ${r?`<div class="save-warn-banner">${l(r)}</div>`:""}
          ${f==="talents"?`
                <div class="talent-grid">
                  ${oe.map(s=>{const S=Math.max(0,Math.min(s.maxLevel,Math.floor(Number(a.getTalentLevel(s.id))||0))),q=S>=s.maxLevel,R=s.baseCost+S*s.costStep,N=!q&&a.data.merit>=R,c=he(s),P=Z()?s.iconChar:c.name.slice(0,2).toUpperCase();return`
                      <div class="talent-card ${s.isUnlockNode?"unlock-node":""}">
                        <div class="talent-head">
                          <span class="sg-seal">${l(P)}</span>
                          <div>
                            <div style="font-family:var(--font-serif); font-size:17px; font-weight:800; color:var(--gold-bright);">
                              ${l(c.name)}${s.isUnlockNode?`<span class="talent-unlock-badge">${t("功能解锁","Unlock")}</span>`:""}
                            </div>
                            <div style="font-size:12px; color:var(--text-dim);">Lv.${S} / ${s.maxLevel}</div>
                          </div>
                        </div>
                        <div style="font-size:13px; color:var(--text-dim); line-height:1.5;">${l(c.desc)}</div>
                        <div class="talent-pips">
                          ${Array.from({length:s.maxLevel},(z,B)=>`<div class="talent-pip ${B<S?"filled":""}"></div>`).join("")}
                        </div>
                        <button class="sg-btn ${N?"sg-btn-primary":""} sg-btn-sm" data-buy="${s.id}" ${N?"":"disabled"}>
                          ${q?s.isUnlockNode?t("已永久解锁","Permanently Unlocked"):t("已臻化境","Maxed Out"):t(`研习升级 · ${R} 军功`,`Upgrade · ${R} Merit`)}
                        </button>
                      </div>
                    `}).join("")}
                </div>
              `:f==="achievements"?`
                <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                  <div style="display:flex; gap:6px; flex-wrap:wrap;">
                    ${["全部","战斗","构筑","探索","战役"].map(s=>`<button class="tab-btn ${n===s?"active":""}" data-ach-cat="${s}">${l(ae(s))}</button>`).join("")}
                  </div>
                  <div style="font-size:12.5px; color:var(--gold);">
                    ${t(`累计已达成 ${y.size} / ${_.length} 项战功（局内自动即时落账发奖）`,`Completed ${y.size} / ${_.length} Feats (auto-credited immediately in battle)`)}
                  </div>
                </div>
                <div class="ach-grid">
                  ${j.map(s=>{const S=y.has(s.id),q=Le(s),R=s.unlockGeneralId?u.getUnitName(s.unlockGeneralId):null,N=Z()?s.iconChar:S?"★":ae(s.category).slice(0,2).toUpperCase();return`
                        <div class="ach-card ${S?"done":""}">
                          <span class="sg-seal" style="${S?"":"opacity:0.42; filter:grayscale(0.7);"}">${l(N)}</span>
                          <div style="flex:1; min-width:0;">
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                              <strong style="font-family:var(--font-serif); font-size:15px; color:${S?"var(--gold-bright)":"var(--text-main)"};">${l(q.name)}</strong>
                              <span class="troop-pill" style="${S?"border-color:var(--gold); color:var(--gold-bright);":""}">${S?t("★ 已达成","★ Cleared"):l(ae(s.category))}</span>
                            </div>
                            <div style="font-size:12.5px; color:var(--text-dim); margin-top:4px;">${l(q.desc)}</div>
                            <div style="font-size:11.5px; color:var(--gold); margin-top:6px;">
                              ${t("赏赐：","Reward: ")}+${s.rewardMerit} ${v("common.merit")}${R?t(` · 解锁名将【${l(R)}】`,` · Unlocks [${l(R)}]`):""}
                            </div>
                          </div>
                        </div>
                      `}).join("")}
                </div>
              `:`
                <div class="codex-lead" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                  <span>${t("每日演武采用固定地图与刷兵种子、零永久天赋公平竞技；连续通关 <b>3 日</b> 额外赏 <b>+240 军功</b>，连续 <b>7 日</b> 再赏 <b>+600 军功</b>！","Daily Skirmish uses a fixed terrain & spawn seed with zero permanent talents. Clear <b>3 days</b> in a row for <b>+240 Merit</b>, and <b>7 days</b> for <b>+600 Merit</b>!")}</span>
                  <span class="troop-pill" style="border-color:#62f0a8; color:#8ef5c0;">${t(`当前连胜：${x} 天`,`Current Streak: ${x}d`)}</span>
                </div>
                ${T.length>0?`
                      <div class="daily-board-grid">
                        ${T.map(s=>{const S=s.campaignId?le(u.getCampaign(s.campaignId)).name:t("每日演武","Daily Skirmish"),q=Math.floor(s.timeSec/60),R=s.timeSec%60;return`
                              <div class="daily-board-row ${s.cleared?"cleared":""}">
                                <div style="display:flex; justify-content:space-between; align-items:center;">
                                  <strong style="color:var(--gold-bright);">${l(s.date)}</strong>
                                  <span class="troop-pill" style="${s.cleared?"border-color:#62f0a8; color:#8ef5c0;":""}">${s.cleared?t("★ 已克敌","★ Cleared"):t("参战记录","Attempted")}</span>
                                </div>
                                <div style="font-size:12.5px; color:var(--text-dim);">${l(S)}</div>
                                <div style="font-size:12px; color:var(--gold);">${t("最高斩敌","Best Kills")} <b>${s.kills}</b> · ${t("历时","Time")} ${String(q).padStart(2,"0")}:${String(R).padStart(2,"0")}</div>
                              </div>
                            `}).join("")}
                      </div>
                    `:`<div style="padding:28px; text-align:center; color:var(--text-dim); font-size:13px;">${t("尚未留下每日演武战绩，快去主营参与今日演武吧！","No Daily Skirmish records yet. Join today's challenge from the camp!")}</div>`}
              `}
        </div>
      </div>
    `,d.querySelector("#btn-armory-back")?.addEventListener("click",()=>{m.playClick(),A()}),d.querySelector("#tab-armory-talents")?.addEventListener("click",()=>{m.playClick(),f="talents",r="",p()}),d.querySelector("#tab-armory-ach")?.addEventListener("click",()=>{m.playClick(),f="achievements",r="",p()}),d.querySelector("#tab-armory-daily")?.addEventListener("click",()=>{m.playClick(),f="daily",r="",p()}),d.querySelector("#btn-armory-refund")?.addEventListener("click",()=>{m.playClick(),me(d,{title:t("免费全额洗点","Free Full Talent Refund"),body:t("确定要退还全部已投入军机阁的军功吗？所有天赋等级将归零，军功 100% 原额退回。","Refund 100% of all Merit invested in the Armory? All talent levels will reset to 0."),confirmLabel:t("确认洗点","Confirm Refund"),cancelLabel:v("common.cancel"),onConfirm:()=>{a.refundAllTalents()>0?(r="",m.playLevelUp(),p()):a.lastPersistError&&(r=t(`洗点未写盘：${a.lastPersistError}`,`Refund not saved: ${a.lastPersistError}`),p())}})}),d.querySelectorAll("[data-buy]").forEach(s=>{s.addEventListener("click",()=>{a.buyTalent(s.dataset.buy)?(r="",m.playLevelUp(),p()):a.lastPersistError&&(r=t(`天赋升级未写盘：${a.lastPersistError}`,`Upgrade not saved: ${a.lastPersistError}`),p())})}),d.querySelectorAll("[data-ach-cat]").forEach(s=>{s.addEventListener("click",()=>{m.playClick(),n=s.dataset.achCat,p()})})};p()}function D(d){return d.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ze(d){const A=u.generals.filter(n=>n.family===d);if(A.length===0)return;const f=A.filter(n=>a.isGeneralUnlocked(n.id));return f.length>0?(f.sort((n,r)=>r.evoStage-n.evoStage||r.bst-n.bst),f[0]):(A.sort((n,r)=>n.evoStage-r.evoStage||n.bst-r.bst),A[0])}function Be(d,A,f){const n=p=>{const y=A.filter(k=>k.family===p&&f(k.id));if(y.length!==0)return y.sort((k,F)=>F.evoStage-k.evoStage||F.bst-k.bst),y[0]};if(d.matchMode==="anchor"&&d.anchorFamily!==void 0){const p=n(d.anchorFamily);if(!p)return null;for(const y of d.families){if(y===d.anchorFamily)continue;const k=n(y);if(k&&se(p,k).active?.id===d.id)return[p,k]}return null}const r=[];for(const p of d.families){const y=n(p);y&&r.push(y)}for(let p=0;p<r.length;p++)for(let y=p+1;y<r.length;y++)if(se(r[p],r[y]).active?.id===d.id)return[r[p],r[y]];return null}function ge(d){return Be(d,u.generals,A=>a.isGeneralUnlocked(A))}function _e(d,A,f){let n="overview",r="",p="",y="全部",k="all",F="default",x="all",T="",j=!1,C=a.data.selectedGeneral;const V=["全部","蜀","魏","吴","黄巾","群"],s=()=>{const S=new Set(a.data.seenGenerals),q=u.getGeneral(a.data.selectedGeneral),R=a.data.selectedDeputy?u.getGeneral(a.data.selectedDeputy)??null:null,N=q?se(q,R).active:null,c=xe(a.data,u.generals,u.campaigns,a.sandboxUnlockAll),P=ke(c.activeBonuses),z=Ce(a.data,u.generals,a.sandboxUnlockAll),B=new Set(a.data.discoveredRelics??[]),L=new Set(a.data.discoveredAwakenings??[]),G=new Map;if(n==="generals")for(const e of u.generals)G.set(e.id,te(e,a.data,u.generals,u.campaigns,a.sandboxUnlockAll));const H=()=>{const e=T.trim().toLowerCase(),i=u.generals.filter(o=>{if(y!=="全部"&&o.faction!==y||k!=="all"&&J(o)!==k)return!1;const g=G.get(o.id)??te(o,a.data,u.generals,u.campaigns,a.sandboxUnlockAll),$=g.unlocked,w=$||S.has(o.id),E=a.data.generalRecords?.[String(o.id)];return x==="unlocked"&&!$||x==="claimable"&&!g.canClaimFree||x==="seen"&&(!w||$)||x==="unseen"&&w||x==="mastered"&&!(E&&E.clears>0)?!1:e?o.name.toLowerCase().includes(e)||o.archetype.toLowerCase().includes(e)||U(o).toLowerCase().includes(e)||W(o.archetype).toLowerCase().includes(e):!0});return F==="rarity"?i.sort((o,g)=>pe[J(g)].rank-pe[J(o)].rank||g.bst-o.bst||o.id-g.id):F==="bst"&&i.sort((o,g)=>g.bst-o.bst||o.id-g.id),i},Y=(e,i)=>e.length===0?`<div style="grid-column:1/-1; padding:26px 12px; text-align:center; color:var(--text-dim); font-size:13px;">${t("当前筛选下暂无符合条件的名将","No warlords match the current filter.")}</div>`:e.map(o=>{const g=G.get(o.id),$=g.unlocked,w=$||S.has(o.id),E=a.data.generalRecords?.[String(o.id)],h=!!(E&&E.clears>0),M=U(o),b=J(o),I=g.canClaimFree?`<span class="general-card-lock-left claimable">${t("★可领","★Claim")}</span>`:$?h?`<span class="bond-badge gold">${t("★制霸","★Master")}</span>`:"":`<span class="general-card-lock">${w?t("曾交锋","Fought"):t("未遇","Unseen")}</span>`;return`
            <div class="general-card rarity-${b} ${o.id===i?"selected":""} ${$?"":"locked"} ${g.canClaimFree?"claimable":""}" data-codex-gid="${o.id}" title="${l(de(o))}">
              ${I}
              <img class="pixel-img" loading="lazy" src="${u.portraitUrl(o.id)}" alt="${l(M)}" />
              <div class="general-card-name"><span class="rarity-tag rarity-${b}">${b}</span>${l(M)}</div>
              <span class="faction-tag faction-${l(o.faction)}">${l(Q(o.faction))} · ${l(W(o.archetype))}</span>
            </div>
          `}).join("");let O="";if(n==="overview")O=`
        <div class="codex-section-wrap">
          <div class="codex-hero-banner">
            <div class="codex-progress-main">
              <div class="codex-pct-ring">
                <strong>${c.overallPct}%</strong>
                <span>${t("全图鉴进度","Compendium")}</span>
              </div>
              <div style="flex:1; min-width:210px;">
                <div style="font-family:var(--font-serif); font-size:17px; font-weight:800; color:var(--gold-bright);">
                  ${t("九州名将收集殿堂 · 全量收集永久回馈战力","Imperial Compendium · Permanent Collection Bonuses")}
                </div>
                <div class="codex-kpi-strip">
                  <span>${t("名将形态","Forms")} <b>${c.recruitedCount}/${c.totalGenerals}</b></span>
                  <span>${t("独立豪杰","Heroes")} <b>${c.uniqueFamiliesRecruited}/${c.totalFamilies}</b></span>
                  <span>${t("已制霸","Mastered")} <b>${c.masteredCount}</b></span>
                  <span>${t("战法","Tactics")} <b>${c.tacticsCount}/${c.totalTactics}</b></span>
                  <span>${t("宝物","Relics")} <b>${c.relicsCount}/${c.totalRelics}</b></span>
                  <span>${t("觉醒神兵","Awakened")} <b>${c.awakeningsCount}/${c.totalAwakenings}</b></span>
                </div>
                <div class="codex-bonus-strip">
                  <span style="font-size:11.5px; color:var(--text-dim);">${t("当前生效收集加成：","Active Collection Bonuses:")}</span>
                  ${P.length>0?P.map(e=>`<span class="troop-pill" style="border-color:#62f0a8; color:#98fad0;">${l(e)}</span>`).join(""):`<span style="font-size:11.5px; color:var(--text-muted);">${t("招募满 15 名将领、点亮 12 项战法或制霸 3 位名将即可激活首批永久加成！","Recruit 15 warlords, discover 12 tactics, or master 3 heroes to activate your first bonus!")}</span>`}
                </div>
              </div>
            </div>
            <div style="display:flex; flex-direction:column; gap:6px; align-items:flex-end; justify-content:center;">
              ${c.claimableMilestoneIds.length>0?`<button class="sg-btn sg-btn-primary sg-btn-sm" id="btn-claim-all-milestones">${t(`★ 一键领取全部赏赐 (${c.claimableMilestoneIds.length})`,`★ Claim All Rewards (${c.claimableMilestoneIds.length})`)}</button>`:`<span class="troop-pill">${t("暂无待领里程碑","All Claimed")}</span>`}
              ${c.claimableFreeGeneralIds.length>0?`
                    <div style="display:flex; gap:6px; flex-wrap:wrap; justify-content:flex-end;">
                      <button class="sg-btn sg-btn-sm claim-all-pill" data-codex-claim-all-gens="1">${t(`★ 一键全部延揽 (${c.claimableFreeGeneralIds.length})`,`★ Claim All Warlords (${c.claimableFreeGeneralIds.length})`)}</button>
                      <button class="sg-btn sg-btn-sm" id="btn-jump-claimable-gens" style="border-color:#62f0a8; color:#98fad0;">${t("逐一查看","Inspect")}</button>
                    </div>
                  `:""}
            </div>
          </div>

          ${p?`<div class="save-ok-banner" style="margin-bottom:4px;">${l(p)}</div>`:""}

          <div class="codex-overview-split">
            <div class="codex-subcard">
              <div class="codex-subcard-title">${t("五大稀有度收集进度","Rarity Tier Collection Progress")}</div>
              <div class="codex-bar-list">
                ${c.rarities.map(e=>{const i=ee(e.rarity);return`
                    <div class="codex-bar-item">
                      <div class="codex-bar-head">
                        <span><span class="rarity-tag rarity-${e.rarity}">${e.rarity}</span> <b style="color:${l(i.color)};">${l(i.label)}</b></span>
                        <span><b>${e.recruited}</b> / ${e.total} (${e.pct}%)</span>
                      </div>
                      <div class="bar-track thin"><div class="bar-fill-xp" style="width:${Math.max(2,e.pct)}%; background:${l(i.color)};"></div></div>
                    </div>
                  `}).join("")}
              </div>
            </div>

            <div class="codex-subcard">
              <div class="codex-subcard-title">${t("五大阵营收集进度","Faction Collection Progress")}</div>
              <div class="codex-bar-list">
                ${c.factions.map(e=>`
                  <div class="codex-bar-item">
                    <div class="codex-bar-head">
                      <span class="faction-tag faction-${l(e.faction)}">${l(Q(e.faction))}</span>
                      <span><b>${e.recruited}</b> / ${e.total} (${e.pct}%)</span>
                    </div>
                    <div class="bar-track thin"><div class="bar-fill-xp" style="width:${Math.max(2,e.pct)}%;"></div></div>
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="codex-subcard">
              <div class="codex-subcard-title">
                ${t("十大定位流派精通（解锁跨将自由切换轻功与定位）","10 Role Styles (Unlocks Cross-Hero Freedom)")}
              </div>
              <div class="codex-arch-grid">
                ${c.archetypes.map(e=>{const i=we(e.archetype);return`
                      <div class="codex-arch-pill ${e.styleUnlocked?"unlocked":""}" title="${l(t(`${e.archetype} · 轻功「${i.dashName}」· 胜 ${e.clears} 场 · 已募 ${e.recruited}/${e.total}`,`${W(e.archetype)} · Dash "${i.dashName}" · ${e.clears} Wins · ${e.recruited}/${e.total} Recruited`))}">
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
                          <strong style="color:${e.styleUnlocked?i.accentHex:"var(--text-dim)"};">${l(W(e.archetype))}</strong>
                          <span style="font-size:10px; color:${e.styleUnlocked?"#8ef5c0":"var(--text-muted)"};">${e.styleUnlocked?t("✓可自选","✓Open"):`${e.recruited}/${Se}`}</span>
                        </div>
                        <div style="font-size:10.5px; color:var(--text-muted); margin-top:2px;">${l(i.dashShort)} · ${e.recruited}/${e.total}</div>
                      </div>
                    `}).join("")}
              </div>
            </div>
          </div>

          <div class="codex-subcard">
            <div class="codex-subcard-title">${t("收集里程碑赏赐（达成即生效永久属性，点击领取军功）","Collection Milestones (Bonuses auto-activate; click to claim Merit)")}</div>
            <div class="codex-milestone-grid">
              ${c.milestones.map(e=>{const i=Math.min(100,Math.round(e.current/Math.max(1,e.target)*100)),o=t(e.def.titleZh,e.def.titleEn),g=t(e.def.bonusLabelZh,e.def.bonusLabelEn);return`
                    <div class="codex-milestone-card ${e.canClaim?"claimable":e.claimed?"claimed":""}">
                      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                        <div>
                          <div style="font-family:var(--font-serif); font-weight:800; font-size:14px; color:${e.reached?"var(--gold-bright)":"var(--text-main)"};">
                            ${l(o)}
                          </div>
                          <div style="font-size:11.5px; color:${e.reached?"#8ef5c0":"var(--text-dim)"}; margin-top:2px;">
                            ${l(g)}
                          </div>
                        </div>
                        ${e.canClaim?`<button class="sg-btn sg-btn-primary sg-btn-sm" data-claim-milestone="${l(e.def.id)}" style="padding:4px 10px; font-size:11px;">${t(`领 +${e.def.rewardMerit}`,`Claim +${e.def.rewardMerit}`)}</button>`:e.claimed?`<span class="troop-pill" style="border-color:var(--gold); color:var(--gold-bright);">${t("已领取","Claimed")}</span>`:`<span class="troop-pill">+${e.def.rewardMerit} ${v("common.merit")}</span>`}
                      </div>
                      <div class="unlock-prog-row" style="margin-top:6px;">
                        <div class="bar-track thin" style="flex:1;">
                          <div class="bar-fill-xp" style="width:${Math.max(3,i)}%; background:${e.reached?"linear-gradient(90deg, #28a86c, #7cf8bd)":"linear-gradient(90deg, #8c4824, #d9a444)"};"></div>
                        </div>
                        <span class="unlock-prog-label">${Math.min(e.current,e.target)}/${e.target}</span>
                      </div>
                    </div>
                  `}).join("")}
            </div>
          </div>
        </div>
      `;else if(n==="generals"){const e=H(),i=x!=="all"||y!=="全部"||k!=="all"||T.trim().length>0,g=e.find(b=>b.id===C)??(i&&e.length>0?e[0]:void 0)??u.getGeneral(C)??e[0]??u.generals[0];C=g.id;const $=G.get(g.id)??te(g,a.data,u.generals,u.campaigns,a.sandboxUnlockAll),w=a.data.generalRecords?.[String(g.id)],E=u.generals.filter(b=>b.family===g.family).sort((b,I)=>b.evoStage-I.evoStage||b.bst-I.bst),h=U(g),M=Math.min(100,Math.round($.progressCurrent/Math.max(1,$.progressTarget)*100));O=`
        <div class="codex-generals-split">
          <div class="roster-left">
            <div class="roster-filters">
              ${V.map(b=>`<button class="tab-btn ${y===b?"active":""}" data-cfac="${l(b)}">${l(Q(b))}</button>`).join("")}
              <input class="sg-input" id="codex-gen-search" placeholder="${l(t("搜索名将或定位…","Search warlord or role..."))}" value="${l(T)}" />
            </div>
            <div class="roster-status-filters">
              <button class="status-pill ${k==="all"?"active":""}" data-crar="all">${t("全部品阶","All Tiers")}</button>
              ${Ee.map(b=>`<button class="status-pill rarity-pill-${b} ${k===b?"active":""}" data-crar="${b}">${b} ${l(ee(b).label)}</button>`).join("")}
              <select id="codex-gen-sort" class="sg-input rarity-sort-select">
                <option value="default" ${F==="default"?"selected":""}>${t("排序：默认","Sort: Default")}</option>
                <option value="rarity" ${F==="rarity"?"selected":""}>${t("排序：稀有度↓","Sort: Rarity ↓")}</option>
                <option value="bst" ${F==="bst"?"selected":""}>${t("排序：总评↓","Sort: BST ↓")}</option>
              </select>
            </div>
            <div class="roster-status-filters">
              <button class="status-pill ${x==="all"?"active":""}" data-cstatus="all">${t("全部","All")} (${u.generals.length})</button>
              <button class="status-pill ${x==="unlocked"?"active":""}" data-cstatus="unlocked">${t("已招募","Recruited")} (${c.recruitedCount})</button>
              <button class="status-pill ${x==="claimable"?"active":""} ${c.claimableFreeGeneralIds.length>0?"highlight":""}" data-cstatus="claimable">${t("★可免费领","★Claimable")} (${c.claimableFreeGeneralIds.length})</button>
              ${c.claimableFreeGeneralIds.length>0?`<button type="button" class="status-pill claim-all-pill" data-codex-claim-all-gens="1">${t(`★ 一键全部延揽 (${c.claimableFreeGeneralIds.length})`,`★ Claim All (${c.claimableFreeGeneralIds.length})`)}</button>`:""}
              <button class="status-pill ${x==="seen"?"active":""}" data-cstatus="seen">${t("曾交锋","Fought")}</button>
              <button class="status-pill ${x==="unseen"?"active":""}" data-cstatus="unseen">${t("未遇","Unseen")}</button>
              <button class="status-pill ${x==="mastered"?"active":""}" data-cstatus="mastered">${t("★已制霸","★Mastered")} (${c.masteredCount})</button>
            </div>
            <div class="roster-grid" id="codex-gen-grid" style="width:100%;">
              ${Y(e,g.id)}
            </div>
          </div>

          <aside class="roster-detail codex-dossier">
            ${(()=>{const b=J(g),I=ee(b);return`
                <div class="detail-hero-head">
                  <img class="detail-portrait pixel-img rarity-portrait-${b}" src="${u.portraitUrl(g.id)}" alt="${l(h)}" />
                  <div>
                    <h3 class="detail-name">${l(h)}</h3>
                    <div class="detail-tags">
                      <span class="rarity-tag rarity-${b} lg">${l(I.fullLabel)}</span>
                      <span class="faction-tag faction-${l(g.faction)}">${l(Q(g.faction))}</span>
                      <span class="troop-pill">${l(W(g.archetype))}</span>
                      <span class="troop-pill">${t("总评","BST")} ${g.bst}</span>
                      ${w&&w.clears>0?`<span class="troop-pill" style="border-color:var(--gold); color:var(--gold-bright);">${t("★ 制霸","★ Mastered")}</span>`:""}
                    </div>
                    <div class="rarity-perk-line" style="color:${l(I.color)};">${l(I.perk)}</div>
                  </div>
                </div>
              `})()}

            <div class="detail-box unlock-rule-box ${$.canClaimFree?"ready":""}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:4px;">
                <strong style="color:${$.unlocked?"#8ef5c0":$.canClaimFree?"#78f5b8":"var(--gold-bright)"};">
                  ${$.unlocked?t("✓ 已收录麾下","✓ Recruited"):l($.conditionTitle)}
                </strong>
                <span class="troop-pill">${l($.pathBadge)}</span>
              </div>
              <div style="font-size:12px; color:var(--text-dim); line-height:1.5;">${l($.conditionDesc)}</div>
              ${$.unlocked?"":`
                    <div class="unlock-prog-row">
                      <div class="bar-track thin" style="flex:1;"><div class="bar-fill-xp" style="width:${Math.max(4,M)}%;"></div></div>
                      <span class="unlock-prog-label">${l($.progressLabel)}</span>
                    </div>
                  `}
              ${$.campaigns.length>0?`
                    <div style="margin-top:6px; display:flex; flex-wrap:wrap; gap:4px; align-items:center;">
                      <span style="font-size:11px; color:var(--text-muted);">${t("出没战役：","Appears in: ")}</span>
                      ${$.campaigns.map(b=>`<span class="troop-pill" style="font-size:10.5px;">${l(le(b).name)}</span>`).join("")}
                    </div>
                  `:""}
              ${$.canClaimFree?`
                    <div style="margin-top:8px;">
                      <button type="button" class="sg-btn sg-btn-primary" data-codex-claim-gen="1" style="width:100%;">
                        ${t("★ 条件已成 · 立即免费延揽入麾","★ Condition Met · Claim Free Now")}
                      </button>
                    </div>
                  `:""}
            </div>

            <div class="detail-box">
              <strong>${t("单将战绩档案","Battle Record")}</strong>
              <div class="codex-record-grid">
                <div><span>${t("出征","Runs")}</span><b>${w?.runs??0}</b></div>
                <div><span>${t("胜场","Wins")}</span><b>${w?.clears??0}</b></div>
                <div><span>${t("最高斩敌","Best Kills")}</span><b>${w?.bestKills??0}</b></div>
                <div><span>${t("最高等级","Max Lv")}</span><b>${w?.maxLevel??0}</b></div>
              </div>
            </div>

            ${E.length>1?`
                  <div class="detail-box">
                    <div style="font-size:12px; font-weight:700; color:var(--gold); margin-bottom:6px;">${t("同家族晋升脉络（点击切换查阅）","Family Ascension Line (Click to inspect)")}</div>
                    <div style="display:flex; flex-wrap:wrap; gap:5px;">
                      ${E.map(b=>`
                        <button type="button" class="form-pill ${b.id===g.id?"active":""}" data-codex-jump="${b.id}">
                          ${l(U(b))} ${a.isGeneralUnlocked(b.id)?"✓":"🔒"}
                        </button>
                      `).join("")}
                    </div>
                  </div>
                `:""}

            <div class="detail-box" style="font-size:12px; color:var(--text-dim); line-height:1.55;">
              ${l(de(g))}
            </div>

            ${p?`<div class="save-ok-banner" style="padding:6px 9px; font-size:11.5px;">${l(p)}</div>`:""}

            <div class="roster-detail-actions">
              ${$.canClaimFree?`<button class="sg-btn sg-btn-primary" id="btn-codex-claim-gen" data-codex-claim-gen="1" style="width:100%;">${t("★ 免费延揽入麾","★ Claim Free Unlock")}</button>`:$.unlocked?`
                    <button class="sg-btn sg-btn-primary" id="btn-codex-set-main" style="width:100%;">${a.data.selectedGeneral===g.id?t("✓ 当前出战主帅","✓ Active Main General"):t("★ 设为大营主帅","★ Set as Main General")}</button>
                    ${f?.onJumpToRoster?`<button class="sg-btn sg-btn-sm" id="btn-codex-go-roster" style="width:100%;">${t("前往点将台 · 编组与自由定制","Open in Roster & Customize")}</button>`:""}
                  `:!$.unlocked&&$.canBuyWithMerit&&f?.onJumpToRoster?`<button class="sg-btn sg-btn-sm" id="btn-codex-go-roster" style="width:100%;">${t(`前往点将台招募（${$.meritCost} 军功）`,`Recruit in Roster (${$.meritCost} Merit)`)}</button>`:""}
            </div>
          </aside>
        </div>
      `}else n==="soldiers"?O=`
        <div class="roster-grid" style="width:100%;">
          ${u.soldiers.map(e=>{const i=Ae(e);return`
              <div class="general-card" title="${l(Me(e))}" style="padding:10px 8px;">
                <img class="pixel-img" loading="lazy" src="${u.portraitUrl(e.id)}" alt="${l(i)}" />
                <div class="general-card-name">${l(i)}</div>
                <span class="troop-pill">${l(Fe(e.role,e.branch))}</span>
              </div>
            `}).join("")}
        </div>
      `:n==="awakening"?O=`
        <div class="codex-section-wrap">
          <div class="codex-lead" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <span>${t("全部 16 项战法均与唯一专属宝物一一对应；局内觉醒后将永久点亮本图谱并计入「神兵图鉴」收集里程碑！","All 16 Tactics pair 1-to-1 with a unique Relic. Awakening a weapon in battle permanently lights up its entry and counts toward Arsenal Milestones!")}</span>
            <span class="troop-pill" style="border-color:var(--gold); color:var(--gold-bright);">
              ${t(`战法 ${c.tacticsCount}/16 · 宝物 ${c.relicsCount}/16 · 已觉醒 ${c.awakeningsCount}/16`,`Tactics ${c.tacticsCount}/16 · Relics ${c.relicsCount}/16 · Awakened ${c.awakeningsCount}/16`)}
            </span>
          </div>
          <div class="codex-evo-grid">
            ${qe.map(e=>{const i=e.evolveWith?Re.get(e.evolveWith):void 0,o=Te(e),g=i?Ue(i):void 0,$=a.sandboxUnlockAll||z.has(e.id),w=a.sandboxUnlockAll||!!(i&&B.has(i.id)),E=a.sandboxUnlockAll||L.has(e.id);return`
                <div class="codex-evo-card ${E?"discovered":"undiscovered"}">
                  <div class="evo-pair">
                    <span class="evo-chip ${$?"owned":""}" style="color:${e.colorHex};">
                      ${ve(e.id,{size:16,fallbackChar:e.iconChar})}
                      ${l(o.name)} ${$?"✓":""}
                    </span>
                    <span class="evo-plus">+</span>
                    ${i&&g?`<span class="evo-chip ${w?"owned":""}" style="color:${i.colorHex};">
                             ${ve(i.id,{size:16,fallbackChar:i.iconChar})}
                             ${l(g.name)} ${w?"✓":""}
                           </span>`:""}
                  </div>
                  <div class="codex-evo-title">
                    <span class="evo-arrow">→</span>
                    <strong>★ ${l(o.evolveName)}</strong>
                    <span class="troop-pill" style="${E?"border-color:#62f0a8; color:#8ef5c0;":""}">
                      ${E?t("✓ 已点亮","✓ Forged"):t("待觉醒","Unforged")}
                    </span>
                  </div>
                  <div class="codex-evo-desc">${l(o.evolveDesc)}</div>
                </div>
              `}).join("")}
          </div>
        </div>
      `:n==="bonds"?O=`
        <div class="codex-section-wrap">
          <div class="codex-lead" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <span>${t("全部 14 组三国史实名将羁绊按家族自动覆盖全阶形态；已招募至少 2 位成员即可点击「一键编组」直接上阵！",'All 14 Historical Warlord Bonds cover every ascension tier of each family. Recruit any 2 members and click "Quick Pair" to deploy together!')}</span>
            ${r?`<span style="color:#62f0a8; font-weight:700;">${l(r)}</span>`:""}
          </div>
          <div class="codex-bond-grid">
            ${re.map(e=>{const i=e.matchMode==="anchor"&&e.anchorFamily!==void 0?[e.anchorFamily,...e.families.filter(E=>E!==e.anchorFamily)]:e.families,o=ge(e),g=N?.id===e.id,$=ce(e),w=Z()?e.iconChar:$.name.slice(0,2).toUpperCase();return`
                <div class="codex-bond-card ${g?"active-bond":""}">
                  <div class="codex-bond-head">
                    <span class="sg-seal">${l(w)}</span>
                    <div style="flex:1; min-width:0;">
                      <div style="font-family:var(--font-serif); font-size:16px; font-weight:800; color:var(--gold-bright);">
                        ${l($.name)}
                        ${e.matchMode==="anchor"?`<small style="color:var(--text-muted); font-weight:600; font-size:11px; margin-left:4px;">${t("（曹操 ＋ 任一魏臣）"," (Cao Cao + any Wei officer)")}</small>`:""}
                      </div>
                      <div style="font-size:12px; color:var(--text-dim); margin-top:2px;">${l($.desc)}</div>
                    </div>
                    ${g?`<span class="troop-pill" style="border-color:#62f0a8; color:#8ef5c0;">${t("★ 当前阵容","★ Active")}</span>`:o?`<button class="sg-btn sg-btn-sm sg-btn-primary" data-equip-bond="${l(e.id)}">${t("一键编组","Quick Pair")}</button>`:`<span class="troop-pill">${t("待招募成员","Recruit Needed")}</span>`}
                  </div>
                  <div class="codex-bond-members">
                    ${i.map(E=>{const h=ze(E);if(!h)return"";const M=a.isGeneralUnlocked(h.id),b=U(h);return`
                          <span class="codex-member-pill ${M?"unlocked":"locked"}" title="${l(`${b} (${Q(h.faction)} · ${W(h.archetype)})`)}">
                            <img class="pixel-img" src="${u.portraitUrl(h.id)}" alt="${l(b)}" />
                            <span>${l(Ge(h))}</span>
                          </span>
                        `}).join("")}
                  </div>
                </div>
              `}).join("")}
          </div>
        </div>
      `:O=`
        <div class="codex-section-wrap">
          <div class="codex-lead">
            ${t("十大史实战役终极主帅均配有专属招牌绝技与 50% 血量二阶段强化；熟读招式破绽，善用轻功无敌帧与战场机关克敌制胜：","Each of the 10 campaign bosses wields signature skills and a 50% HP Phase-2 enrage. Study their telegraphs and leverage Dash i-frames and battlefield traps:")}
          </div>
          <div class="codex-boss-grid">
            ${u.campaigns.map(e=>{const i=Ie(e.id),o=je(i),g=Math.max(0,Math.floor(Number(a.data.clearedCampaigns[e.id])||0)),$=le(e),w=new Set;for(const h of[...e.bosses].reverse()){const b=u.getGeneral(h)?.archetype??"猛将";w.add(ue(h,b,!0,1,e.id)),w.add(ue(h,b,!0,0,e.id))}const E=Array.from(w);return`
                  <div class="codex-boss-card">
                    <div class="campaign-head">
                      <h3 class="campaign-title">${e.order+1}. ${D($.name)}</h3>
                      <div style="display:flex; gap:6px; align-items:center;">
                        <span class="layout-pill layout-${i}">${D(o)}</span>
                        ${g>0?`<span class="troop-pill" style="border-color:var(--gold); color:var(--gold-bright);">${t("已克敌","Cleared")}</span>`:""}
                      </div>
                    </div>
                    <div class="codex-boss-row">
                      ${e.bosses.map(h=>{const M=u.getGeneral(h),b=D(u.getUnitName(h)),I=M?`${D(U(M))} (${D(W(M.archetype))})`:b;return`
                            <span class="codex-member-pill unlocked">
                              <img class="pixel-img" src="${u.portraitUrl(h)}" alt="${b}" />
                              <span>${I}</span>
                            </span>
                          `}).join("")}
                    </div>
                    <div class="codex-boss-skills">
                      ${E.map(h=>{const M=Ne(h,!1);return`
                            <div class="codex-skill-line">
                              <strong style="color:#ff8a70;">${t(`【${D(M.title)}】`,`[${D(M.title)}]`)}</strong>
                              <span>${D(M.tip)}</span>
                            </div>
                          `}).join("")}
                    </div>
                  </div>
                `}).join("")}
          </div>
        </div>
      `;d.innerHTML=`
      <div class="panel-overlay">
        <div class="panel-header">
          <div class="panel-title-wrap">
            <span class="sg-seal">${t("典","CX")}</span>
            <div>
              <h2 class="panel-title">${t("名将录 · 全图鉴收集殿堂","Warlord Codex · Compendium Hall")}</h2>
              <div class="panel-sub">${t(`总收集 ${c.overallPct}% · 已募名将 ${c.recruitedCount}/${c.totalGenerals} · 已觉醒神兵 ${c.awakeningsCount}/16 · 军功 ${a.data.merit}`,`Compendium ${c.overallPct}% · Warlords ${c.recruitedCount}/${c.totalGenerals} · Awakened ${c.awakeningsCount}/16 · Merit ${a.data.merit}`)}</div>
            </div>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
            <button class="tab-btn ${n==="overview"?"active":""}" id="tab-codex-ov">
              ${t("收集总览","Overview")}${c.claimableMilestoneIds.length>0?` ★${c.claimableMilestoneIds.length}`:""}
            </button>
            <button class="tab-btn ${n==="generals"?"active":""}" id="tab-codex-gen">
              ${t("名将谱","Warlords")} (${c.recruitedCount}/${u.generals.length})
            </button>
            <button class="tab-btn ${n==="awakening"?"active":""}" id="tab-codex-evo">
              ${t("16×16 觉醒","Awaken")} (${c.awakeningsCount}/16)
            </button>
            <button class="tab-btn ${n==="soldiers"?"active":""}" id="tab-codex-sol">${t("兵种志","Troops")} (${u.soldiers.length})</button>
            <button class="tab-btn ${n==="bonds"?"active":""}" id="tab-codex-bonds">${t("史实羁绊 (14)","Bonds (14)")}</button>
            <button class="tab-btn ${n==="bosses"?"active":""}" id="tab-codex-boss">${t("主帅情报 (10)","Boss Intel (10)")}</button>
            <button class="sg-btn sg-btn-sm" id="btn-codex-back">${v("common.backCamp")}</button>
          </div>
        </div>

        <div class="panel-body">
          ${O}
        </div>
      </div>
    `,d.querySelector("#tab-codex-ov")?.addEventListener("click",()=>{m.playClick(),n="overview",r="",p="",s()}),d.querySelector("#tab-codex-gen")?.addEventListener("click",()=>{m.playClick(),n="generals",r="",p="",s()}),d.querySelector("#tab-codex-sol")?.addEventListener("click",()=>{m.playClick(),n="soldiers",r="",p="",s()}),d.querySelector("#tab-codex-evo")?.addEventListener("click",()=>{m.playClick(),n="awakening",r="",p="",s()}),d.querySelector("#tab-codex-bonds")?.addEventListener("click",()=>{m.playClick(),n="bonds",p="",s()}),d.querySelector("#tab-codex-boss")?.addEventListener("click",()=>{m.playClick(),n="bosses",r="",p="",s()}),d.querySelector("#btn-codex-back")?.addEventListener("click",()=>{m.playClick(),A()}),d.querySelector("#btn-claim-all-milestones")?.addEventListener("click",()=>{const e=a.claimCollectionMilestones(c.claimableMilestoneIds,u.generals,u.campaigns);e.ok&&e.claimedIds.length>0&&(m.playLevelUp(),p=t(`★ 已领取 ${e.claimedIds.length} 项收集赏赐，共获 +${e.meritGained} 军功！`,`★ Claimed ${e.claimedIds.length} milestone(s) for +${e.meritGained} Merit!`),s())}),d.querySelectorAll("[data-claim-milestone]").forEach(e=>{e.addEventListener("click",()=>{const i=e.dataset.claimMilestone;if(!i)return;const o=a.claimCollectionMilestones([i],u.generals,u.campaigns);o.ok&&o.claimedIds.length>0&&(m.playLevelUp(),p=t(`★ 领取收集赏赐 +${o.meritGained} 军功！`,`★ Claimed +${o.meritGained} Merit!`),s())})}),d.querySelector("#btn-jump-claimable-gens")?.addEventListener("click",()=>{m.playClick(),n="generals",y="全部",x="claimable",T="",c.claimableFreeGeneralIds.length>0&&(C=c.claimableFreeGeneralIds[0]),s()});const X=d.querySelector("#codex-gen-grid");X?.addEventListener("click",e=>{const i=e.target?.closest("[data-codex-gid]");if(!i)return;const o=Number(i.dataset.codexGid);C=o,p="",m.playClick(),m.playCry(o),s()}),d.querySelectorAll("[data-cfac]").forEach(e=>{e.addEventListener("click",()=>{m.playClick(),y=e.dataset.cfac,s()})}),d.querySelectorAll("[data-cstatus]").forEach(e=>{e.addEventListener("click",()=>{m.playClick(),x=e.dataset.cstatus,s()})}),d.querySelectorAll("[data-crar]").forEach(e=>{e.addEventListener("click",()=>{m.playClick(),k=e.dataset.crar,s()})}),d.querySelector("#codex-gen-sort")?.addEventListener("change",e=>{m.playClick(),F=e.target.value,s()}),d.querySelectorAll("[data-codex-jump]").forEach(e=>{e.addEventListener("click",()=>{m.playClick(),C=Number(e.dataset.codexJump),p="",s()})});const K=d.querySelector("#codex-gen-search"),ie=()=>{!K||!X||(T=K.value,X.innerHTML=Y(H(),C))};K?.addEventListener("compositionstart",()=>{j=!0}),K?.addEventListener("compositionend",()=>{j=!1,ie()}),K?.addEventListener("input",e=>{j||e.isComposing||ie()});const $e=()=>{const e=a.claimFreeGeneral(C,u.generals,u.campaigns);if(e.ok&&e.claimed){m.playLevelUp(),m.playCry(C);const i=u.getGeneral(C),o=e.achievementsUnlocked.length>0?t(` · 同步达成 ${e.achievementsUnlocked.length} 项战功 (+${e.meritGained} 军功)`,` · +${e.achievementsUnlocked.length} achievement(s) (+${e.meritGained} Merit)`):"";p=t(`★ 已免费延揽【${i?U(i):`#${C}`}】入麾！${o}`,`★ Claimed [${i?U(i):`#${C}`}] for free!${o}`)}else p=e.conflict?t("⚠ 检测到另一标签页更新了存档，请重试。","⚠ Another tab updated the save; please retry."):t("⚠ 领取失败，请确认解锁条件已满足或存储空间充足。","⚠ Claim failed; check prerequisites or storage.");s()};d.querySelectorAll("[data-codex-claim-gen]").forEach(e=>{e.addEventListener("click",$e)}),d.querySelectorAll("[data-codex-claim-all-gens]").forEach(e=>{e.addEventListener("click",()=>{const i=a.claimAllFreeGenerals(u.generals,u.campaigns);if(i.ok&&i.claimedIds.length>0){m.playLevelUp(),m.playCry(i.claimedIds[0]);const o=i.achievementsUnlocked.length>0?t(` · 达成 ${i.achievementsUnlocked.length} 项战功 (+${i.meritGained} 军功)`,` · +${i.achievementsUnlocked.length} achievement(s) (+${i.meritGained} Merit)`):"";p=t(`★ 一键成功延揽 ${i.claimedIds.length} 位名将入麾！${o}`,`★ Claimed ${i.claimedIds.length} warlord(s) for free!${o}`),x==="claimable"&&(x="unlocked",C=i.claimedIds[0])}else p=i.conflict?t("⚠ 检测到另一标签页更新了存档，请重试。","⚠ Another tab updated the save; please retry."):t("⚠ 当前暂无可免费领取的名将或存储写入失败。","⚠ No claimable warlords or failed to save.");s()})}),d.querySelector("#btn-codex-set-main")?.addEventListener("click",()=>{m.playClick();const e=a.setSelectedGeneral(C,o=>u.getGeneral(o)),i=u.getGeneral(C);e?(m.playLevelUp(),p=t(`✓ 已切换大营主帅为【${i?U(i):`#${C}`}】！`,`✓ Main General switched to [${i?U(i):`#${C}`}]!`)):p=t(`⚠ 切换主帅失败（${a.lastPersistError??"存储受限"}）。`,`⚠ Failed to switch Main General (${a.lastPersistError??"storage error"}).`),s()}),d.querySelector("#btn-codex-go-roster")?.addEventListener("click",()=>{m.playClick(),f?.onJumpToRoster?.(C)}),d.querySelectorAll("[data-equip-bond]").forEach(e=>{e.addEventListener("click",()=>{const i=re.find(h=>h.id===e.dataset.equipBond);if(!i)return;const o=ge(i);if(!o)return;const g=h=>u.getGeneral(h);a.setSelectedGeneral(o[0].id,g),a.setSelectedDeputy(o[1].id,g),m.playLevelUp();const $=ce(i).name,w=U(o[0]),E=U(o[1]);r=t(`已编组【${$}】：${w} ＋ 副将 ${E}！`,`Equipped [${$}]: ${w} + Deputy ${E}!`),s()})})};s()}function De(d,A,f){const n=a.data.settings,r=document.createElement("div");r.className="modal-backdrop",r.innerHTML=`
    <div class="dialog-box">
      <h2 class="dialog-title">${v("settings.title")}</h2>
      <div class="setting-row">
        <span>${v("settings.language")}</span>
        <select id="set-language" class="sg-input" style="width:176px; padding:4px 8px;">
          <option value="auto" ${n.language==="auto"?"selected":""}>${v("settings.langAuto")}</option>
          <option value="zh-CN" ${n.language==="zh-CN"?"selected":""}>${v("settings.langZh")}</option>
          <option value="en" ${n.language==="en"?"selected":""}>${v("settings.langEn")}</option>
        </select>
      </div>
      <div class="setting-row">
        <span>${v("settings.quality")}</span>
        <select id="set-quality" class="sg-input" style="width:176px; padding:4px 8px;">
          <option value="high" ${n.graphicsQuality==="high"?"selected":""}>${v("settings.qualityHigh")}</option>
          <option value="medium" ${n.graphicsQuality==="medium"?"selected":""}>${v("settings.qualityMedium")}</option>
          <option value="low" ${n.graphicsQuality==="low"?"selected":""}>${v("settings.qualityLow")}</option>
        </select>
      </div>
      <div class="setting-row">
        <span>${v("settings.showFps")}</span>
        <input type="checkbox" id="set-fps" ${n.showFps?"checked":""} />
      </div>
      <div class="setting-row">
        <span>${v("settings.bgm")}</span>
        <input type="range" id="set-bgm" min="0" max="100" value="${Math.round(n.bgmVolume*100)}" />
      </div>
      <div class="setting-row">
        <span>${v("settings.sfx")}</span>
        <input type="range" id="set-sfx" min="0" max="100" value="${Math.round(n.sfxVolume*100)}" />
      </div>
      <div class="setting-row">
        <span>${v("settings.dmgNumbers")}</span>
        <input type="checkbox" id="set-dmg" ${n.showDamageNumbers?"checked":""} />
      </div>
      <div class="setting-row">
        <span>${v("settings.screenShake")}</span>
        <input type="checkbox" id="set-shake" ${n.screenShake?"checked":""} />
      </div>
      <div class="setting-row">
        <span>${v("settings.camSens")} (<b id="set-cam-sens-val">${n.cameraSensitivity.toFixed(1)}x</b>)</span>
        <input type="range" id="set-cam-sens" min="30" max="250" step="10" value="${Math.round(n.cameraSensitivity*100)}" />
      </div>
      <div class="setting-row">
        <span>${v("settings.camDist")} (<b id="set-cam-dist-val">${n.cameraDistance.toFixed(1)}m</b>)</span>
        <input type="range" id="set-cam-dist" min="65" max="260" step="5" value="${Math.round(n.cameraDistance*10)}" />
      </div>
      <div class="setting-row">
        <span>${v("settings.camFov")} (<b id="set-cam-fov-val">${n.cameraFov}°</b>)</span>
        <input type="range" id="set-cam-fov" min="45" max="85" step="1" value="${n.cameraFov}" />
      </div>
      <div class="setting-row">
        <span>${v("settings.camInvertY")}</span>
        <input type="checkbox" id="set-cam-invert" ${n.cameraInvertY?"checked":""} />
      </div>
      <div class="setting-row">
        <span>${v("settings.touch")}</span>
        <select id="set-touch" class="sg-input" style="width:176px; padding:4px 8px;">
          <option value="auto" ${n.touchControls==="auto"?"selected":""}>${v("settings.touchAuto")}</option>
          <option value="on" ${n.touchControls==="on"?"selected":""}>${v("settings.touchOn")}</option>
          <option value="off" ${n.touchControls==="off"?"selected":""}>${v("settings.touchOff")}</option>
        </select>
      </div>
      <div class="setting-row">
        <span>${v("settings.autoAssist")}</span>
        <select id="set-auto-assist" class="sg-input" style="width:176px; padding:4px 8px;">
          <option value="auto" ${n.autoDeputyAssist==="auto"?"selected":""}>${v("settings.autoAssistAuto")}</option>
          <option value="on" ${n.autoDeputyAssist==="on"?"selected":""}>${v("settings.autoAssistOn")}</option>
          <option value="off" ${n.autoDeputyAssist==="off"?"selected":""}>${v("settings.autoAssistOff")}</option>
        </select>
      </div>
      <div class="setting-row">
        <span>${v("settings.backup")}</span>
        <div style="display:flex; gap:6px;">
          <button class="sg-btn sg-btn-sm" id="btn-export-save">${v("settings.export")}</button>
          <button class="sg-btn sg-btn-sm" id="btn-import-save">${v("settings.import")}</button>
          <input type="file" id="inp-import-save" accept="application/json,.json" style="display:none;" />
        </div>
      </div>
      <div id="save-io-msg" style="font-size:12px; color:var(--gold); min-height:16px; margin-top:6px; text-align:center;"></div>
      <div class="dialog-actions">
        <button class="sg-btn sg-btn-sm" id="btn-reset-save">${v("settings.reset")}</button>
        <button class="sg-btn sg-btn-primary" id="btn-close-settings">${v("common.saveAndBack")}</button>
      </div>
    </div>
  `,d.appendChild(r);const p=r.querySelector("#set-language"),y=r.querySelector("#set-quality"),k=r.querySelector("#set-fps"),F=r.querySelector("#set-bgm"),x=r.querySelector("#set-sfx"),T=r.querySelector("#set-dmg"),j=r.querySelector("#set-shake"),C=r.querySelector("#set-cam-sens"),V=r.querySelector("#set-cam-sens-val"),s=r.querySelector("#set-cam-dist"),S=r.querySelector("#set-cam-dist-val"),q=r.querySelector("#set-cam-fov"),R=r.querySelector("#set-cam-fov-val"),N=r.querySelector("#set-cam-invert"),c=r.querySelector("#set-touch"),P=r.querySelector("#set-auto-assist"),z=r.querySelector("#save-io-msg"),B=r.querySelector("#inp-import-save");p.addEventListener("change",()=>{m.playClick();const L=p.value;a.data.settings.language=L,be(L),a.persist(),r.remove(),De(d,A,f)}),y.addEventListener("change",()=>{m.playClick(),a.data.settings.graphicsQuality=y.value,a.persist(),f?.()}),k.addEventListener("change",()=>{a.data.settings.showFps=k.checked,a.persist(),f?.()}),r.querySelector("#btn-export-save")?.addEventListener("click",()=>{m.playClick();const L=new Blob([a.exportJson()],{type:"application/json"}),G=URL.createObjectURL(L),H=document.createElement("a");H.href=G,H.download=`sanguo-survivors-save-${new Date().toISOString().slice(0,10)}.json`,H.click(),setTimeout(()=>URL.revokeObjectURL(G),1e3),z.textContent=v("settings.exportOk")}),r.querySelector("#btn-import-save")?.addEventListener("click",()=>{m.playClick(),B.value="",B.click()}),B.addEventListener("change",()=>{const L=B.files?.[0];if(!L)return;if(L.size>ne){z.textContent=v("settings.importTooBig",{kb:Math.round(ne/1024)});return}const G=new FileReader;G.onload=()=>{a.importJson(String(G.result??""))?(a.validateRosterWithCatalog(Y=>u.getGeneral(Y)),m.updateVolumes(),m.playLevelUp(),z.textContent=v("settings.importOk")):z.textContent=v("settings.importFail")},G.readAsText(L)}),F.addEventListener("input",()=>{a.data.settings.bgmVolume=Number(F.value)/100,m.updateVolumes(),a.persist()}),x.addEventListener("input",()=>{a.data.settings.sfxVolume=Number(x.value)/100,a.persist()}),T.addEventListener("change",()=>{a.data.settings.showDamageNumbers=T.checked,a.persist()}),j.addEventListener("change",()=>{a.data.settings.screenShake=j.checked,a.persist()}),C.addEventListener("input",()=>{const L=Math.round(Number(C.value))/100;a.data.settings.cameraSensitivity=L,V.textContent=`${L.toFixed(1)}x`,a.persist()}),s.addEventListener("input",()=>{const L=Math.round(Number(s.value))/10;a.data.settings.cameraDistance=L,S.textContent=`${L.toFixed(1)}m`,a.persist()}),q.addEventListener("input",()=>{const L=Math.round(Number(q.value));a.data.settings.cameraFov=L,R.textContent=`${L}°`,a.persist()}),N.addEventListener("change",()=>{a.data.settings.cameraInvertY=N.checked,a.persist()}),c.addEventListener("change",()=>{a.data.settings.touchControls=c.value,document.body.classList.toggle("touch-mode",a.shouldUseTouchControls()),a.persist()}),P.addEventListener("change",()=>{a.data.settings.autoDeputyAssist=P.value,a.persist()}),r.querySelector("#btn-reset-save")?.addEventListener("click",()=>{m.playClick(),me(d,{title:v("settings.resetTitle"),body:v("settings.resetBody"),confirmLabel:v("settings.resetConfirm"),cancelLabel:v("common.cancel"),danger:!0,onConfirm:()=>{const L=a.resetSave();if(!L.ok){z.textContent=v("settings.resetFail",{error:L.error??v("common.unknownError")});return}r.remove(),A()}})}),r.querySelector("#btn-close-settings")?.addEventListener("click",()=>{m.playClick(),r.remove(),A()})}export{We as renderArmory,_e as renderCodex,De as renderSettingsModal,Be as resolveBondQuickPairFromList};
