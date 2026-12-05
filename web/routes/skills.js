import{api as m,fmt as e}from"/web/app.js";import{barChart as v}from"/web/charts.js";const i=[{key:"7d",label:"7d",days:7},{key:"30d",label:"30d",days:30},{key:"90d",label:"90d",days:90},{key:"all",label:"Tudo",days:null}];function u(){const a=location.hash.split("?")[1]||"",t=/(?:^|&)range=([^&]+)/.exec(a),l=t&&decodeURIComponent(t[1]);return i.find(o=>o.key===l)||i[1]}function h(a){const t=location.hash.replace(/^#/,"").split("?")[0]||"/skills";location.hash="#"+t+"?range="+encodeURIComponent(a)}function k(a){return a.days?new Date(Date.now()-a.days*86400*1e3).toISOString():null}export default async function(a){const t=u(),l=k(t),o="/api/skills"+(l?"?since="+encodeURIComponent(l):""),n=await m(o),c=n.reduce((s,p)=>s+p.invocations,0),r=`
    <div class="range-tabs" role="tablist">
      ${i.map(s=>`<button data-range="${s.key}" class="${s.key===t.key?"active":""}">${s.label}</button>`).join("")}
    </div>`;a.innerHTML=`
    <div class="flex" style="margin-bottom:14px">
      <h2 style="margin:0;font-size:16px;letter-spacing:-0.01em">Skills</h2>
      <span class="muted" style="font-size:12px">${t.days?`\xFAltimos ${t.days} dias`:"todo o per\xEDodo"}</span>
      <div class="spacer"></div>
      ${r}
    </div>

    <div class="row cols-2">
      <div class="card kpi"><div class="label">Skills \xFAnicas usadas</div><div class="value">${e.int(n.length)}</div></div>
      <div class="card kpi"><div class="label">Total de invoca\xE7\xF5es</div><div class="value">${e.int(c)}</div></div>
    </div>

    <div class="card" style="margin-top:16px">
      <h3>Top de skills (por invoca\xE7\xF5es)</h3>
      <div id="ch-skills" style="height:320px"></div>
    </div>

    <div class="card" style="margin-top:16px">
      <h3>Todas as skills</h3>
      <p class="muted" style="margin:-4px 0 14px;font-size:12px">"Tokens por chamada" \xE9 o tamanho do <code>SKILL.md</code> da skill \u2014 o que o Claude Code carrega no contexto cada vez que a skill \xE9 invocada.</p>
      <table>
        <thead><tr>
          <th>skill</th>
          <th class="num">invoca\xE7\xF5es</th>
          <th class="num">tokens por chamada</th>
          <th class="num">sess\xF5es</th>
          <th>\xFAltimo uso</th>
        </tr></thead>
        <tbody>
          ${n.map(s=>`
            <tr>
              <td><span class="badge">${e.htmlSafe(s.skill)}</span></td>
              <td class="num">${e.int(s.invocations)}</td>
              <td class="num">${s.tokens_per_call==null?'<span class="muted">\u2014</span>':e.int(s.tokens_per_call)}</td>
              <td class="num">${e.int(s.sessions)}</td>
              <td class="mono">${e.ts(s.last_used)}</td>
            </tr>`).join("")||'<tr><td colspan="5" class="muted">nenhuma skill invocada neste per\xEDodo</td></tr>'}
        </tbody>
      </table>
    </div>
  `,a.querySelectorAll(".range-tabs button").forEach(s=>{s.addEventListener("click",()=>h(s.dataset.range))});const d=n.slice(0,12);v(document.getElementById("ch-skills"),{categories:d.map(s=>s.skill.length>26?s.skill.slice(0,25)+"\u2026":s.skill),values:d.map(s=>s.invocations),color:"#3FB68B"})}
