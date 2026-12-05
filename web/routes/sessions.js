import{api as r,fmt as e}from"/web/app.js";export default async function(a){const n=decodeURIComponent(location.hash.split("/")[2]||"");return n?y(a,n):g(a)}async function g(a){const n=await r("/api/sessions?limit=100");a.innerHTML=`
    <div class="card">
      <h2>Sess\xF5es</h2>
      <table>
        <thead><tr><th>in\xEDcio</th><th>projeto</th><th class="num">turnos</th><th class="num">tokens</th><th>sess\xEAo</th></tr></thead>
        <tbody>
          ${n.map(t=>`
            <tr>
              <td class="mono">${e.ts(t.started)}</td>
              <td title="${e.htmlSafe(t.project_slug)}">${e.htmlSafe(t.project_name||t.project_slug)}</td>
              <td class="num">${e.int(t.turns)}</td>
              <td class="num">${e.int(t.tokens)}</td>
              <td><a href="#/sessions/${encodeURIComponent(t.session_id)}" class="mono">${e.htmlSafe(t.session_id.slice(0,8))}\u2026</a></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`}async function y(a,n){const t=await r("/api/sessions/"+encodeURIComponent(n));let l=0,d=0,c=0,i={};for(const s of t){if(s.type!=="assistant")continue;l+=s.input_tokens||0,d+=s.output_tokens||0,c+=s.cache_read_tokens||0;const o=s.model||"unknown";i[o]=(i[o]||0)+1}const m=t[0]&&t[0].project_slug||"",p=(t.find(s=>s.cwd)||{}).cwd||"",h=(p?p.replace(/\\/g,"/").replace(/\/+$/,"").split("/").pop():"")||m,u=t[0]&&t[0].timestamp||"",$=t[t.length-1]&&t[t.length-1].timestamp||"";a.innerHTML=`
    <div class="card">
      <h2 style="display:flex;align-items:center">
        <span>Sess\xEAo ${e.htmlSafe(n.slice(0,8))}\u2026</span>
        <span class="spacer"></span>
        <a href="#/sessions" class="muted">\u2190 todas as sess\xF5es</a>
      </h2>
      <div class="flex muted" style="font-family:var(--mono);font-size:12px;flex-wrap:wrap;gap:14px">
        <span>${e.htmlSafe(h)}</span>
        <span>${e.ts(u)} \u2192 ${e.ts($)}</span>
        <span>${t.length} registros</span>
        <span>${e.int(l)} ent \xB7 ${e.int(d)} sa\xED \xB7 ${e.int(c)} cache ld</span>
      </div>
    </div>

    <div class="card" style="margin-top:16px">
      <h3>Turno a turno</h3>
      <table>
        <thead><tr><th>hora</th><th>tipo</th><th>modelo</th><th class="blur-sensitive">prompt / ferramentas</th><th class="num">ent</th><th class="num">sa\xED</th><th class="num">cache ld</th></tr></thead>
        <tbody>
          ${t.map(s=>{const o=s.tool_calls_json?JSON.parse(s.tool_calls_json):[],f=s.prompt_text?e.short(s.prompt_text,110):o.length?o.map(_=>_.name).join(" \xB7 "):"";return`<tr>
              <td class="mono">${(s.timestamp||"").slice(11,19)}</td>
              <td>${s.type}${s.is_sidechain?' <span class="badge">side</span>':""}</td>
              <td>${s.model?`<span class="badge ${e.modelClass(s.model)}">${e.htmlSafe(e.modelShort(s.model))}</span>`:""}</td>
              <td class="blur-sensitive">${e.htmlSafe(f)}</td>
              <td class="num">${e.int(s.input_tokens)}</td>
              <td class="num">${e.int(s.output_tokens)}</td>
              <td class="num">${e.int(s.cache_read_tokens)}</td>
            </tr>`}).join("")}
        </tbody>
      </table>
    </div>`}
