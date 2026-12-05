import{api as c,fmt as a,state as p}from"/web/app.js";import{barChart as $,donutChart as q,groupedBarChart as j,stackedBarChart as y}from"/web/charts.js";const m=[{key:"7d",label:"7d",days:7},{key:"30d",label:"30d",days:30},{key:"90d",label:"90d",days:90},{key:"all",label:"Tudo",days:null}];function E(){const s=location.hash.split("?")[1]||"",o=/(?:^|&)range=([^&]+)/.exec(s),d=o&&decodeURIComponent(o[1]);return m.find(t=>t.key===d)||m[1]}function S(s){const o=location.hash.replace(/^#/,"").split("?")[0]||"/overview";location.hash="#"+o+"?range="+encodeURIComponent(s)}function T(s){return s.days?new Date(Date.now()-s.days*86400*1e3).toISOString():null}function l(s,o){return o?s+(s.includes("?")?"&":"?")+"since="+encodeURIComponent(o):s}export default async function(s){const o=E(),d=T(o),[t,g,b,k,n,C]=await Promise.all([c(l("/api/overview",d)),c(l("/api/projects",d)),c(l("/api/sessions?limit=10",d)),c(l("/api/tools",d)),c(l("/api/daily",d)),c(l("/api/by-model",d))]),h=(t.cache_create_5m_tokens||0)+(t.cache_create_1h_tokens||0),i=(e,r,_,x="")=>`
    <div class="card kpi ${x}">
      <div class="label">${e}</div>
      <div class="value" title="${_}">${r}</div>
    </div>`,f=`
    <div class="range-tabs" role="tablist">
      ${m.map(e=>`<button data-range="${e.key}" class="${e.key===o.key?"active":""}">${e.label}</button>`).join("")}
    </div>`;s.innerHTML=`
    <div class="flex" style="margin-bottom:14px">
      <h2 style="margin:0;font-size:16px;letter-spacing:-0.01em">Vis\xEAo geral</h2>
      <span class="muted" style="font-size:12px">${o.days?`\xFAltimos ${o.days} dias`:"todo o per\xEDodo"}</span>
      <div class="spacer"></div>
      ${f}
    </div>

    <div class="row cols-7">
      ${i("Sess\xF5es",a.int(t.sessions),a.int(t.sessions))}
      ${i("Turnos",a.int(t.turns),a.int(t.turns))}
      ${i("Entrada",a.compact(t.input_tokens),a.int(t.input_tokens)+" tokens")}
      ${i("Sa\xEDda",a.compact(t.output_tokens),a.int(t.output_tokens)+" tokens")}
      ${i("Cache lido",a.compact(t.cache_read_tokens),a.int(t.cache_read_tokens)+" tokens")}
      ${i("Cache criado",a.compact(h),a.int(h)+" tokens")}
      <div class="card kpi cost">
        <div class="label">Custo estimado</div>
        <div class="value" title="${a.usd(t.cost_usd)}">${a.usd(t.cost_usd)}</div>
        ${w()}
      </div>
    </div>

    <details class="card glossary" style="margin-top:16px">
      <summary><h3 style="display:inline-block;margin:0">O que esses n\xFAmeros significam?</h3><span class="muted" style="font-size:12px">\u2014 clique para expandir</span></summary>
      <dl>
        <dt>Sess\xEAo</dt><dd>Uma execu\xE7\xEAo do Claude Code (do <code>claude</code> at\xE9 sair). Cada sess\xEAo \xE9 um \xFAnico arquivo <code>.jsonl</code>.</dd>
        <dt>Turno</dt><dd>Uma mensagem que voc\xEA enviou ao Claude. Cada turno dispara uma resposta (possivelmente com chamadas de ferramenta no meio).</dd>
        <dt>Tokens de entrada</dt><dd>O texto novo que voc\xEA (e resultados de ferramenta) enviou ao Claude neste turno. Cobrado na taxa cheia de input.</dd>
        <dt>Tokens de sa\xEDda</dt><dd>O texto que o Claude escreveu de volta. Cobrado na taxa mais alta \u2014 geralmente o maior driver de custo por turno.</dd>
        <dt>Cache lido</dt><dd>Tokens que o Claude reusou de um cache (seu CLAUDE.md, arquivos lidos antes, a conversa at\xE9 aqui). ~10\xD7 mais barato que input novo. Cache lido alto = boa higiene de custo.</dd>
        <dt>Cache criado</dt><dd>Gravar algo no cache pela primeira vez. Custo \xFAnico; compensa no pr\xF3ximo turno.</dd>
        <dt>Tokens fatur\xE1veis</dt><dd>Entrada + Sa\xEDda + Cache criado. Cache lido \xE9 cobrado \xE0 parte (e bem mais barato).</dd>
      </dl>
    </details>

    <div class="row cols-2" style="margin-top:16px">
      <div class="card">
        <h3>Seu trabalho di\xE1rio</h3>
        <p class="muted" style="margin:-4px 0 10px;font-size:12px">Tokens que voc\xEA pagou: o que voc\xEA enviou (<b>entrada</b>), o que o Claude escreveu (<b>sa\xEDda</b>) e o que foi guardado para reuso (<b>cache criado</b>).</p>
        <div id="ch-daily-billable" style="height:260px"></div>
      </div>
      <div class="card">
        <h3>Cache lido por dia</h3>
        <p class="muted" style="margin:-4px 0 10px;font-size:12px"><b>Cache lido</b> \xE9 o reuso barato de coisas que o Claude j\xE1 viu (como seu CLAUDE.md). Custa ~10\xD7 menos que tokens de input normais \u2014 n\xFAmeros altos aqui s\xEAo bons.</p>
        <div id="ch-daily-cache" style="height:260px"></div>
      </div>
    </div>

    <div class="row cols-2" style="margin-top:16px">
      <div class="card"><h3>Tokens por projeto</h3><div id="ch-projects" style="height:320px"></div></div>
      <div class="card">
        <h3>Uso de tokens por modelo</h3>
        <p class="muted" style="margin:-4px 0 4px;font-size:12px">Participa\xE7\xEAo de tokens fatur\xE1veis por modelo do Claude.</p>
        <div id="ch-model" style="height:300px"></div>
      </div>
    </div>

    <div class="row cols-2" style="margin-top:16px">
      <div class="card"><h3>Top de ferramentas (por n\xFAmero de chamadas)</h3><div id="ch-tools" style="height:320px"></div></div>
      <div class="card">
        <h3 style="display:flex;align-items:center"><span>Sess\xF5es recentes</span><span class="spacer"></span><a href="#/sessions" style="font-weight:400;font-size:12px">todas \u2192</a></h3>
        <table>
          <thead><tr><th>in\xEDcio</th><th>projeto</th><th class="num">tokens</th></tr></thead>
          <tbody>
            ${b.map(e=>`
              <tr>
                <td class="mono">${a.ts(e.started)}</td>
                <td><a href="#/sessions/${encodeURIComponent(e.session_id)}">${a.htmlSafe(e.project_name||e.project_slug)}</a></td>
                <td class="num">${a.compact(e.tokens)}</td>
              </tr>`).join("")||'<tr><td colspan="3" class="muted">sem sess\xF5es neste per\xEDodo</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>
  `,s.querySelectorAll(".range-tabs button").forEach(e=>{e.addEventListener("click",()=>S(e.dataset.range))}),y(document.getElementById("ch-daily-billable"),{categories:n.map(e=>e.day),series:[{name:"entrada",values:n.map(e=>e.input_tokens),color:"#4A9EFF"},{name:"sa\xEDda",values:n.map(e=>e.output_tokens),color:"#7C5CFF"},{name:"cache criado",values:n.map(e=>e.cache_create_tokens),color:"#E8A23B"}]}),y(document.getElementById("ch-daily-cache"),{categories:n.map(e=>e.day),series:[{name:"cache lido",values:n.map(e=>e.cache_read_tokens),color:"#3FB68B"}]}),q(document.getElementById("ch-model"),C.map(e=>({name:a.modelShort(e.model)||"desconhecido",value:(e.input_tokens||0)+(e.output_tokens||0)+(e.cache_create_5m_tokens||0)+(e.cache_create_1h_tokens||0)})).filter(e=>e.value>0));const u=g.slice(0,8);j(document.getElementById("ch-projects"),{categories:u.map(e=>{const r=e.project_name||e.project_slug;return r.length>20?r.slice(0,19)+"\u2026":r}),series:[{name:"entrada",values:u.map(e=>e.input_tokens||0),color:"#4A9EFF"},{name:"sa\xEDda",values:u.map(e=>e.output_tokens||0),color:"#7C5CFF"}]});const v=k.slice(0,8);$(document.getElementById("ch-tools"),{categories:v.map(e=>e.tool_name),values:v.map(e=>e.calls),color:"#7C5CFF"})}function w(){if(!p.pricing||p.plan==="api")return"";const s=p.pricing.plans[p.plan];return!s||!s.monthly?"":`<div class="sub">paga $${s.monthly}/m\xEAs no ${a.htmlSafe(s.label)}</div>`}
