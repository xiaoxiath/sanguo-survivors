import{s,c as u,r as J,u as Q,aa as F,ab as V,q as T,e,L as t,ad as R,B as U,ae as G,U as Z,P as ee,af as te,t as ae,a as $}from"./index-DPEtHiQh.js";import{g as j,E as D,c as ie,r as _}from"./expedition-CBACFblK.js";import{showConfirmModal as ne}from"./modals-DBVh8Mxg.js";import"./three-CHZCeRrb.js";function ce(m,S){let v=null,g="",o="";const c=()=>{const d=s.data.expedition,b=!!(d&&d.active),h=u.getGeneral(b?d.generalId:s.data.selectedGeneral)??u.generals[0],A=b?d.deputyId:s.data.selectedDeputy,x=A?u.getGeneral(A)??null:null,N=J(h,x).active,y=N?Q(N):null,K=F[b?d.difficulty:s.data.selectedDifficulty]??F[0],L=V(K.id),P=T(h),B=x?T(x):"";let w="";if(b){const a=d,i=new Set(j(a).map(r=>r.id)),l=Array.from({length:6},()=>[]);for(const r of a.nodes)r.stage>=0&&r.stage<6&&l[r.stage].push(r);const k=a.relicIds.length>0?a.relicIds.map(r=>{const p=D.get(r);if(!p)return"";const n=R(p);return`<span class="exp-relic-chip" title="${e(n.desc)}"><span class="sg-seal" style="width:20px; height:20px; font-size:11px;">${e(p.iconChar)}</span><b>${e(n.name)}</b></span>`}).join(""):`<span style="font-size:12px; color:var(--text-muted);">${e(t("尚未缴获军令状，攻克首幕节点即可获得！","No War Decrees yet—clear Act I to claim your first!"))}</span>`;w=`
        <div class="exp-run-bar">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <img class="mini-portrait pixel-img" src="${u.portraitUrl(h.id)}" alt="" />
            <div>
              <div style="font-family:var(--font-serif); font-size:15px; font-weight:800; color:var(--gold-bright);">
                ${e(P)}${x?` ＋ ${e(B)}`:""} · ${e(L.name)}
              </div>
              <div style="font-size:12px; color:var(--text-dim);">
                ${e(t(`当前第 ${Math.min(6,a.currentStage+1)} / 6 幕 · 携军兵力 `,`Act ${Math.min(6,a.currentStage+1)} / 6 · Army HP `))}<b style="color:#62f0a8;">${Math.round(a.hpRatio*100)}%</b> · ${e(t("已蓄军功","Banked Merit"))} <b>+${a.meritBanked}</b>
              </div>
            </div>
          </div>
          <div class="exp-relics-strip">
            <span style="font-size:11.5px; color:var(--gold);">${e(t(`军令状 (${a.relicIds.length})：`,`Decrees (${a.relicIds.length}):`))}</span>
            ${k}
          </div>
          <button class="sg-btn sg-btn-sm" id="btn-exp-abandon" style="border-color:#c84c38; color:#ff9a88;">${e(t("放弃本轮","Abandon Run"))}</button>
        </div>
        ${o?`<div class="save-warn-banner" style="margin-bottom:8px;">${e(o)}</div>`:""}
        ${g?`<div class="exp-status-banner win" style="margin-bottom:8px;">${e(g)}</div>`:""}
        <div class="exp-map-grid">
          ${l.map((r,p)=>`
              <div class="exp-stage-col">
                <div class="exp-stage-head">${e(t(`第 ${p+1} 幕`,`Act ${p+1}`))}</div>
                ${r.map(n=>{const I=i.has(n.id),M=u.getCampaign(n.campaignId),X=U(M),W=G(n,X.name),O=Z(ee(M.id)),z=n.rewardRelicId?D.get(n.rewardRelicId):void 0,E=z?R(z):void 0,Y=n.cleared?"cleared":I?"selectable":"locked";return`
                      <button type="button" class="exp-node-btn kind-${n.kind} ${Y}" data-node-id="${n.id}" ${I?"":"disabled"}>
                        <div class="exp-node-top">
                          <span class="exp-node-tag">${e(te(n.kind))}</span>
                          ${n.cleared?`<span style="color:#62f0a8; font-weight:800;">${e(t("✓ 已克","✓ Cleared"))}</span>`:I?`<span style="color:var(--gold-bright); font-weight:800;">${e(t("▸ 可进军","▸ March"))}</span>`:""}
                        </div>
                        <div class="exp-node-title">${e(W.title)}</div>
                        <div class="exp-node-desc">${e(W.desc)}</div>
                        <div class="exp-node-foot">
                          ${n.kind!=="camp"?`<span class="troop-pill">${e(O)}</span>`:`<span class="troop-pill">${e(t("休整节点","Rest Node"))}</span>`}
                          ${E?`<span class="troop-pill" style="border-color:var(--gold); color:var(--gold-bright);">${e(t(`赏·${E.name}`,`Loot: ${E.name}`))}</span>`:""}
                        </div>
                      </button>
                    `}).join("")}
              </div>
            `).join("")}
        </div>
      `}else{const a=s.data.stats.expeditionClears??0;w=`
        <div class="exp-intro-wrap">
          ${d?.completed?`<div class="exp-status-banner win">${e(t(`★ 上一轮远征已克五丈原！累计全通「征战天下」 ${a} 次`,`★ Last Conquest cleared Wuzhang Plains! Total Clears: ${a}`))}</div>`:d?.failed?`<div class="exp-status-banner fail">${e(t(`上一轮远征兵败折戟（推进至第 ${(d.currentStage??0)+1} 幕），可重整三军再启北伐！`,`Last Conquest fell at Act ${(d.currentStage??0)+1}. Rally your army and march anew!`))}</div>`:""}
          <div class="exp-intro-card">
            <div class="exp-hero-row">
              <img class="detail-portrait pixel-img" src="${u.portraitUrl(h.id)}" alt="" />
              ${x?`<img class="detail-portrait pixel-img" src="${u.portraitUrl(x.id)}" alt="" />`:""}
              <div style="flex:1; min-width:0;">
                <div style="font-family:var(--font-serif); font-size:21px; font-weight:800; color:var(--gold-bright);">
                  ${e(P)}${x?` ＋ ${e(B)}`:""}
                </div>
                <div style="font-size:13px; color:var(--text-dim); margin-top:4px;">
                  ${y?e(t(`★ 羁绊【${y.name}】· ${y.desc}`,`★ Bond [${y.name}] · ${y.desc}`)):e(t("可先去点将台配置主副将羁绊再出征","Assign a Main & Deputy bond in Roster before marching"))}
                </div>
                <div style="display:flex; gap:6px; margin-top:8px; flex-wrap:wrap;">
                  <span class="troop-pill">${e(t(`难度：${L.name}`,`Difficulty: ${L.name}`))}</span>
                  <span class="troop-pill">${e(t("6 幕分支路线","6-Act Branching Route"))}</span>
                  <span class="troop-pill">${e(t("携带兵力与军令状","Persistent HP & War Decrees"))}</span>
                  <span class="troop-pill" style="border-color:var(--gold); color:var(--gold-bright);">${e(t("终幕凯旋 +600 额外军功","Final Clear +600 Bonus Merit"))}</span>
                </div>
              </div>
            </div>
            <div class="exp-rules-grid">
              <div class="detail-box"><strong>${e(t("1. 分支抉择","1. Branching Choices"))}</strong><br/>${e(t("每幕可在「官道稳进」「精锐伏击」与「军营整备」间自主选择路线。","Choose between Road Battles, Elite Ambushes, and War Camps in each act."))}</div>
              <div class="detail-box"><strong>${e(t("2. 军令状承继","2. Stacking War Decrees"))}</strong><br/>${e(t("每胜一战即获 1 枚局间「军令状」遗物，叠加至终幕决战！","Every victory grants a War Decree relic that stacks all the way to the finale!"))}</div>
              <div class="detail-box"><strong>${e(t("3. 持久兵力","3. Persistent Army HP"))}</strong><br/>${e(t("胜后携残余兵力（自动补给 +20%）进入下一幕，阵亡则本轮远征结束。","Carry remaining HP (+20% recovery) into the next act; defeat ends the run."))}</div>
            </div>
            <div style="display:flex; justify-content:center; margin-top:14px;">
              <button class="sg-btn sg-btn-primary" id="btn-exp-start" style="padding:13px 38px; font-size:17px; letter-spacing:3px;">
                ${e(t("启程 · 征战天下","Begin Conquest"))}
              </button>
            </div>
          </div>
        </div>
      `}const f=b&&v?d.nodes.find(a=>a.id===v)??null:null,q=f?.rewardRelicId?D.get(f.rewardRelicId):void 0,C=q?R(q):void 0,H=f?G(f,U(u.getCampaign(f.campaignId)).name):null;m.innerHTML=`
      <div class="panel-overlay">
        <div class="panel-header">
          <div class="panel-title-wrap">
            <span class="sg-seal">${e(t("征","EXP"))}</span>
            <div>
              <h2 class="panel-title">${e(t("征战天下 · 分支远征","Conquest · Branching Expedition"))}</h2>
              <div class="panel-sub">${e(t(`六幕连战 · 携兵力与军令状直取五丈原（全通累计 ${s.data.stats.expeditionClears??0} 次）`,`6-Act campaign · Carry HP & War Decrees to Wuzhang Plains (Clears: ${s.data.stats.expeditionClears??0})`))}</div>
            </div>
          </div>
          <button class="sg-btn sg-btn-sm" id="btn-exp-back">${e(ae("common.backCamp"))}</button>
        </div>
        <div class="panel-body" style="flex-direction:column; gap:12px;">
          ${!b&&o?`<div class="save-warn-banner">${e(o)}</div>`:""}
          ${w}
        </div>
      </div>
      ${f&&H?`
            <div class="modal-backdrop">
              <div class="dialog-box">
                <h2 class="dialog-title">${e(H.title)}</h2>
                <p style="font-size:13px; color:var(--text-dim); text-align:center; margin:0 0 14px;">
                  ${e(t("当前全军兵力 ","Current Army HP "))}<b style="color:#62f0a8;">${Math.round(d.hpRatio*100)}%</b>${e(t("，请选择一项大营整备方案：",". Choose one camp action:"))}
                </p>
                <div style="display:flex; flex-direction:column; gap:10px;">
                  <button class="sg-btn sg-btn-primary" id="btn-camp-heal">${e(t("犒军休整 · 兵力恢复至 100%","Rest & Feast · Restore HP to 100%"))}</button>
                  <button class="sg-btn" id="btn-camp-relic" style="border-color:var(--gold); color:var(--gold-bright);">
                    ${e(t(`强征军令状【${C?.name??"军令遗物"}】＋ 恢复 40% 兵力`,`Claim Decree [${C?.name??"War Decree"}] + Heal 40% HP`))}
                  </button>
                  ${C?`<div style="font-size:12px; color:var(--text-dim); text-align:center;">${e(C.desc)}</div>`:""}
                  <button class="sg-btn sg-btn-sm" id="btn-camp-cancel">${e(t("暂不决定","Decide Later"))}</button>
                </div>
              </div>
            </div>
          `:""}
    `,m.querySelector("#btn-exp-back")?.addEventListener("click",()=>{$.playClick(),S.onBack()}),m.querySelector("#btn-exp-start")?.addEventListener("click",()=>{const a=s.commitTransaction(i=>{i.expedition=ie(u.campaigns,i.selectedGeneral,i.selectedDeputy,i.selectedDifficulty)});if(!a.ok){o=t(`⚠ 开启远征写盘失败：${a.error??"本地存储受限，操作已回滚"}`,`⚠ Failed to start Conquest: ${a.error??"Local storage restricted; rolled back"}`),g="",c();return}$.playLevelUp(),o="",g=t("大军誓师出征！请点击第 1 幕节点开启首战。","The army marches! Click Act I to begin your first battle."),c()}),m.querySelector("#btn-exp-abandon")?.addEventListener("click",()=>{$.playClick(),ne(m,{title:t("放弃当前远征进度？","Abandon Current Conquest?"),body:t("确定放弃当前「征战天下」分支远征吗？已落账军功不会丢失，但本轮军令状与进度将清零。","Abandon this Conquest run? Banked Merit stays safe, but all War Decrees and act progress will be cleared."),confirmLabel:t("确认放弃","Confirm Abandon"),cancelLabel:t("继续远征","Keep Marching"),danger:!0,onConfirm:()=>{const a=s.commitTransaction(i=>{i.expedition&&(i.expedition.active=!1,i.expedition.failed=!0,i.expedition.currentNodeId=null)});if(!a.ok){o=t(`⚠ 放弃远征写盘失败：${a.error??"本地存储受限，状态未变更"}`,`⚠ Failed to save abandonment: ${a.error??"Local storage restricted"}`),c();return}o="",g="",c()}})}),m.querySelectorAll("[data-node-id]").forEach(a=>{a.addEventListener("click",()=>{const i=s.data.expedition;if(!i||!i.active)return;const l=new Set(j(i).map(n=>n.id)),k=a.dataset.nodeId??"";if(!l.has(k))return;const r=i.nodes.find(n=>n.id===k);if(!r)return;if($.playClick(),r.kind==="camp"){v=r.id,o="",c();return}const p=s.commitTransaction(n=>!n.expedition||!n.expedition.active||n.expedition.seed!==i.seed?!1:(n.expedition.currentNodeId=r.id,!0));if(!p.ok||!p.value||!s.data.expedition){o=t(`⚠ 锁定远征节点写盘失败：${p.error??"请清理存储空间或关闭重复标签页后重试"}`,`⚠ Failed to lock node: ${p.error??"Free storage or close duplicate tabs and retry"}`),c();return}o="",S.onLaunchNode(r,s.data.expedition)})}),m.querySelector("#btn-camp-heal")?.addEventListener("click",()=>{const a=v;if(!s.data.expedition||!a)return;const i=s.commitTransaction(l=>l.expedition?_(l.expedition,a,"heal"):{ok:!1});if(!i.ok){o=t(`⚠ 大营休整写盘失败：${i.error??"状态已回滚"}`,`⚠ Failed to save camp rest: ${i.error??"Rolled back"}`),v=null,c();return}i.value?.ok&&($.playShrine(!1),o="",g=t("全军休整完毕，兵力已恢复至 100%！","Army rested and restored to 100% HP!")),v=null,c()}),m.querySelector("#btn-camp-relic")?.addEventListener("click",()=>{const a=v;if(!s.data.expedition||!a)return;const i=s.commitTransaction(l=>l.expedition?_(l.expedition,a,"relic"):{ok:!1,relicName:void 0});if(!i.ok){o=t(`⚠ 强征军令状写盘失败：${i.error??"状态已回滚"}`,`⚠ Failed to claim War Decree: ${i.error??"Rolled back"}`),v=null,c();return}if(i.value?.ok){$.playLevelUp(),o="";const l=i.value.relicName;g=t(`已获军令状【${l??"军令遗物"}】并恢复 40% 兵力！`,`Claimed War Decree [${l??"War Decree"}] and restored 40% HP!`)}v=null,c()}),m.querySelector("#btn-camp-cancel")?.addEventListener("click",()=>{$.playClick(),v=null,c()})};c()}export{ce as renderExpedition};
