import{api as l,state as m,$ as s,fmt as c}from"/web/app.js";const p=[60,120,300,600,1800];function u(o){if(!o)return"\u2014";const n=["B","KB","MB","GB"];let a=0;for(;o>=1024&&a<n.length-1;)o/=1024,a++;return o.toFixed(a?1:0)+" "+n[a]}export default async function(o){const[n,a]=await Promise.all([l("/api/plan"),l("/api/settings")]),r=Object.entries(n.pricing.plans),i=a.claude_mem||{available:!1};o.innerHTML=`
    <div class="card">
      <h2>Configura\xE7\xF5es</h2>

      <h3 style="margin-top:16px">Plano</h3>
      <p class="muted" style="margin:0 0 12px">Define como o custo \xE9 exibido. Modo API mostra taxas pay-per-token. Modos de assinatura mostram o que voc\xEA paga por m\xEAs de fato.</p>
      <div class="flex">
        <select id="plan">
          ${r.map(([e,t])=>`<option value="${e}" ${e===n.plan?"selected":""}>${t.label}${t.monthly?` \u2014 $${t.monthly}/m\xEAs`:""}</option>`).join("")}
        </select>
        <button class="primary" id="save-plan">Salvar</button>
        <span id="msg-plan" class="muted"></span>
      </div>

      <hr class="divider">

      <h3>Intervalo de atualiza\xE7\xEAo (scan)</h3>
      <p class="muted" style="margin:0 0 12px">A cada quantos segundos o dashboard re-varre o disco em busca de novas sess\xF5es. Vale s\xF3 para esta execu\xE7\xEAo do servidor \u2014 para tornar permanente, exporte <code>TOKEN_DASHBOARD_SCAN_INTERVAL</code>.</p>
      <div class="flex">
        <select id="interval">
          ${p.map(e=>`<option value="${e}" ${e==Math.round(a.scan_interval)?"selected":""}>${e>=60?e/60+" min":e+" s"}</option>`).join("")}
        </select>
        <button class="primary" id="save-interval">Aplicar</button>
        <span id="msg-interval" class="muted"></span>
      </div>

      <hr class="divider">

      <h3>Plugin claude-mem</h3>
      ${i.available?`
        <p class="muted" style="margin:0 0 12px">Controla quanto contexto o plugin <code>claude-mem</code> injeta no in\xEDcio de cada sess\xEAo. Mais contexto = mais input tokens cobrados. Veja <a href="#/help">Ajuda</a> para o caso de uso real.</p>
        <table style="max-width:680px">
          <tbody>
            <tr>
              <td><strong>Observations injetadas</strong><br><span class="muted" style="font-size:12px">Quantas observations passadas o plugin coloca no contexto da pr\xF3xima sess\xEAo (0 = desligado).</span></td>
              <td><input id="mem-obs" type="number" min="0" max="500" value="${i.context_observations}" style="width:90px"></td>
            </tr>
            <tr>
              <td><strong>Resumos de sess\xF5es anteriores</strong><br><span class="muted" style="font-size:12px">Quantos resumos de sess\xF5es anteriores injetar (0 = desligado).</span></td>
              <td><input id="mem-sess" type="number" min="0" max="100" value="${i.context_session_count}" style="width:90px"></td>
            </tr>
            <tr>
              <td><strong>Resumo da \xFAltima sess\xEAo</strong><br><span class="muted" style="font-size:12px">Inclui o resumo completo da \xFAltima sess\xEAo deste projeto.</span></td>
              <td><label><input id="mem-last" type="checkbox" ${i.context_show_last_summary?"checked":""}> ativado</label></td>
            </tr>
          </tbody>
        </table>
        <div class="flex" style="margin-top:12px">
          <button class="primary" id="save-mem">Salvar claude-mem</button>
          <span id="msg-mem" class="muted"></span>
        </div>
      `:'<p class="muted">Plugin <code>claude-mem</code> n\xEAo detectado em <code>~/.claude-mem/settings.json</code>.</p>'}

      <hr class="divider">

      <h3>Cache local</h3>
      <p class="muted" style="margin:0 0 6px">Banco SQLite: <code>${c.htmlSafe(a.env.db_path)}</code> \xB7 <strong>${u(a.env.db_size_bytes)}</strong></p>
      <p class="muted" style="margin:0 0 12px">Diret\xF3rio de projetos: <code>${c.htmlSafe(a.env.projects_dir)}</code></p>
      <div class="flex">
        <button id="rescan">Re-escanear agora</button>
        <button id="clear-cache" style="color:var(--bad);border-color:var(--bad)">Apagar cache e reconstruir</button>
        <span id="msg-cache" class="muted"></span>
      </div>

      <hr class="divider">

      <h3>Servidor</h3>
      <table style="max-width:680px">
        <tbody>
          <tr><td><strong>HOST</strong></td><td class="mono">${c.htmlSafe(a.env.host)}</td></tr>
          <tr><td><strong>PORT</strong></td><td class="mono">${a.env.port}</td></tr>
        </tbody>
      </table>
      <p class="muted" style="margin-top:8px;font-size:12px">Para mudar HOST/PORT, reinicie o servidor com as vari\xE1veis de ambiente correspondentes.</p>

      <hr class="divider">

      <h3>Tabela de pre\xE7os</h3>
      <p class="muted" style="margin:0 0 12px">Edite <code>pricing.json</code> na raiz do projeto para mudar as taxas. Recarregue a p\xE1gina depois.</p>
      <table>
        <thead><tr><th>modelo</th><th class="num">entrada</th><th class="num">sa\xEDda</th><th class="num">cache lido</th><th class="num">cache 5m</th><th class="num">cache 1h</th></tr></thead>
        <tbody>
          ${Object.entries(n.pricing.models).map(([e,t])=>`
            <tr><td><span class="badge ${t.tier}">${e}</span></td>
              <td class="num">$${t.input.toFixed(2)}</td>
              <td class="num">$${t.output.toFixed(2)}</td>
              <td class="num">$${t.cache_read.toFixed(2)}</td>
              <td class="num">$${t.cache_create_5m.toFixed(2)}</td>
              <td class="num">$${t.cache_create_1h.toFixed(2)}</td>
            </tr>`).join("")}
        </tbody>
      </table>
      <p class="muted" style="margin-top:8px;font-size:11px">Taxas por 1M de tokens, em USD.</p>

      <hr class="divider">

      <h3>Privacidade</h3>
      <p class="muted">Aperte <code>Cmd/Ctrl + B</code> em qualquer tela para borrar texto de prompts e outros conte\xFAdos sens\xEDveis para screenshots.</p>
    </div>`,s("#save-plan").addEventListener("click",async()=>{const e=s("#plan").value;await fetch("/api/plan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({plan:e})}),m.plan=e,document.getElementById("plan-pill").textContent=e,d("msg-plan","Salvo.")}),s("#save-interval").addEventListener("click",async()=>{const e=Number(s("#interval").value);(await fetch("/api/settings/scan-interval",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({seconds:e})})).ok?d("msg-interval","Aplicado."):d("msg-interval","Erro.",!0)}),i.available&&s("#save-mem").addEventListener("click",async()=>{const e={context_observations:Number(s("#mem-obs").value),context_session_count:Number(s("#mem-sess").value),context_show_last_summary:s("#mem-last").checked};(await fetch("/api/settings/claude-mem",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})).ok?d("msg-mem","Salvo. Vale a partir da pr\xF3xima sess\xEAo do Claude Code."):d("msg-mem","Erro ao salvar.",!0)}),s("#rescan").addEventListener("click",async()=>{s("#msg-cache").textContent="Re-escaneando\u2026";const e=await fetch("/api/settings/rescan",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"}),t=await e.json();d("msg-cache",e.ok?`OK \u2014 ${t.scanned.messages} mensagens novas.`:"Erro.",!e.ok)}),s("#clear-cache").addEventListener("click",async()=>{if(!confirm("Isto apaga o banco SQLite local e reconstr\xF3i do zero. Pode demorar. Continuar?"))return;s("#msg-cache").textContent="Apagando e reconstruindo\u2026";const e=await fetch("/api/settings/clear-cache",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({confirm:!0})}),t=await e.json();d("msg-cache",e.ok?`Reconstru\xEDdo \u2014 ${t.rescanned.messages} mensagens.`:"Erro.",!e.ok)})}function d(o,n,a=!1){const r=document.getElementById(o);r&&(r.textContent=n,r.style.color=a?"var(--bad)":"var(--good)",setTimeout(()=>{r.textContent=""},4e3))}
