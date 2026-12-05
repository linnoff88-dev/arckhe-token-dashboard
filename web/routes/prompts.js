import{api as d,fmt as e}from"/web/app.js";const c=[{key:"tokens",label:"Mais tokens"},{key:"recent",label:"Mais recentes"}];function p(){const o=location.hash.split("?")[1]||"",s=/(?:^|&)sort=([^&]+)/.exec(o),n=s&&decodeURIComponent(s[1]);return c.find(l=>l.key===n)||c[0]}function m(o){const s=location.hash.replace(/^#/,"").split("?")[0]||"/prompts";location.hash="#"+s+"?sort="+encodeURIComponent(o)}export default async function(o){const s=p(),n=await d("/api/prompts?limit=100&sort="+encodeURIComponent(s.key)),l=`
    <div class="range-tabs" role="tablist">
      ${c.map(t=>`<button data-sort="${t.key}" class="${t.key===s.key?"active":""}">${t.label}</button>`).join("")}
    </div>`,i=s.key==="recent"?"Seus prompts mais recentes e o turno do assistente que cada um disparou. Clique numa linha para ver o prompt completo.":"Os prompts que custaram mais tokens. Clique numa linha para ver o prompt completo.";o.innerHTML=`
    <div class="flex" style="margin-bottom:14px">
      <h2 style="margin:0;font-size:16px;letter-spacing:-0.01em">Prompts</h2>
      <div class="spacer"></div>
      ${l}
    </div>

    <div class="card">
      <p class="muted" style="margin:0 0 14px">${i}</p>
      <table id="prompts">
        <thead><tr>
          <th>${s.key==="recent"?"quando":"custo cache"}</th>
          <th>prompt</th>
          <th>modelo</th>
          <th class="num">tokens</th>
          <th class="num">cache ld</th>
          <th>sess\xEAo</th>
        </tr></thead>
        <tbody>
          ${n.map((t,a)=>`
            <tr data-i="${a}" style="cursor:pointer">
              <td class="${s.key==="recent"?"mono":"num mono"}">${s.key==="recent"?e.ts(t.timestamp):e.usd4(t.estimated_cost_usd)}</td>
              <td class="blur-sensitive">${e.htmlSafe(e.short(t.prompt_text,110))}</td>
              <td><span class="badge ${e.modelClass(t.model)}">${e.htmlSafe(e.modelShort(t.model))}</span></td>
              <td class="num">${e.int(t.billable_tokens)}</td>
              <td class="num">${e.int(t.cache_read_tokens)}</td>
              <td><a href="#/sessions/${encodeURIComponent(t.session_id)}" class="mono" onclick="event.stopPropagation()">${e.htmlSafe(t.session_id.slice(0,8))}\u2026</a></td>
            </tr>`).join("")||'<tr><td colspan="6" class="muted">nenhum prompt ainda</td></tr>'}
        </tbody>
      </table>
    </div>
    <div id="drawer"></div>
  `,o.querySelectorAll(".range-tabs button").forEach(t=>{t.addEventListener("click",()=>m(t.dataset.sort))}),o.querySelectorAll("#prompts tbody tr").forEach(t=>{t.addEventListener("click",()=>{const a=n[Number(t.dataset.i)],r=document.getElementById("drawer");r.innerHTML=`
        <div class="card">
          <h3 style="display:flex;align-items:center">
            <span>Detalhe do prompt</span>
            <span class="spacer"></span>
            <span class="badge ${e.modelClass(a.model)}">${e.htmlSafe(e.modelShort(a.model))}</span>
          </h3>
          <pre class="blur-sensitive">${e.htmlSafe(a.prompt_text||"")}</pre>
          <div class="flex" style="margin-top:12px;flex-wrap:wrap;gap:14px">
            <span class="muted">${e.ts(a.timestamp)}</span>
            <span class="muted">${e.int(a.billable_tokens)} fatur\xE1veis \xB7 ${e.int(a.cache_read_tokens)} cache ld \xB7 ~${e.usd4(a.estimated_cost_usd)} custo cache</span>
            <span class="spacer"></span>
            <a href="#/sessions/${encodeURIComponent(a.session_id)}">Abrir sess\xEAo \u2192</a>
          </div>
        </div>`,r.scrollIntoView({behavior:"smooth",block:"nearest"})})})}
