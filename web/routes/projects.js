import{api as o,fmt as s}from"/web/app.js";export default async function(a){const e=await o("/api/projects");a.innerHTML=`
    <div class="card">
      <h2>Projetos</h2>
      <p class="muted" style="margin:-8px 0 14px">Ordenado pelo gasto em tokens fatur\xE1veis. Cache lido \xE9 cobrado mais barato, ent\xEAo colunas altas de cache s\xEAo boas.</p>
      <table>
        <thead><tr><th>projeto</th><th class="num">sess\xF5es</th><th class="num">turnos</th><th class="num">tokens fatur\xE1veis</th><th class="num">cache lido</th></tr></thead>
        <tbody>
          ${e.map(t=>`
            <tr>
              <td title="${s.htmlSafe(t.project_slug)}">${s.htmlSafe(t.project_name||t.project_slug)}</td>
              <td class="num">${s.int(t.sessions)}</td>
              <td class="num">${s.int(t.turns)}</td>
              <td class="num">${s.int(t.billable_tokens)}</td>
              <td class="num">${s.int(t.cache_read_tokens)}</td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`}
