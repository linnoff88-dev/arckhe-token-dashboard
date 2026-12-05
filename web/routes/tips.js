import{api as i,fmt as e}from"/web/app.js";export default async function(s){const t=await i("/api/tips");s.innerHTML=`
    <div class="card">
      <h2>Sugest\xF5es</h2>
      ${t.length===0?'<p class="muted">Sem sugest\xF5es no momento. O Token Dashboard detecta padr\xF5es semanalmente \u2014 volte depois de mais atividade.</p>':'<p class="muted" style="margin:-8px 0 14px">Detec\xE7\xEAo de padr\xF5es por regras nos \xFAltimos 7 dias. Dicas dispensadas reaparecem em 14 dias.</p>'}
      ${t.map(a=>`
        <div class="tip">
          <div class="tip-head">
            <span class="badge">${e.htmlSafe(a.category)}</span>
            <strong>${e.htmlSafe(a.title)}</strong>
            <span class="spacer"></span>
            <button class="ghost" data-key="${e.htmlSafe(a.key)}">dispensar</button>
          </div>
          <p class="tip-body">${e.htmlSafe(a.body)}</p>
        </div>`).join("")}
    </div>`,s.querySelectorAll("button[data-key]").forEach(a=>{a.addEventListener("click",async()=>{await fetch("/api/tips/dismiss",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:a.dataset.key})}),location.reload()})})}
