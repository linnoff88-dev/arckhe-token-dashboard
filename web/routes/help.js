export default async function(e){e.innerHTML=`
    <div class="card">
      <h2>Ajuda</h2>
      <p class="muted">Tudo o que voc\xEA precisa para tirar valor deste dashboard.</p>

      <hr class="divider">

      <h3>O que \xE9</h3>
      <p>O Token Dashboard l\xEA os arquivos JSONL que o <strong>Claude Code</strong> grava localmente em <code>~/.claude/projects/</code> e transforma em m\xE9tricas de uso, custo e padr\xF5es. <strong>Nada sai da sua m\xE1quina</strong> \u2014 sem telemetria, sem login, sem chamadas externas.</p>

      <hr class="divider">

      <h3>As 7 abas</h3>
      <dl>
        <dt><a href="#/overview">Vis\xEAo geral</a></dt>
        <dd>Totais (sess\xF5es, turnos, tokens de entrada/sa\xEDda/cache), custo estimado no seu plano, gr\xE1ficos di\xE1rios, top por projeto, por modelo e por ferramenta.</dd>

        <dt><a href="#/prompts">Prompts</a></dt>
        <dd>Os prompts que mais consumiram tokens (ou os mais recentes). Clique em qualquer linha para ver o conte\xFAdo completo.</dd>

        <dt><a href="#/sessions">Sess\xF5es</a></dt>
        <dd>Lista de sess\xF5es e drill-down turno a turno. \xDAtil para entender o que aconteceu numa sess\xEAo cara.</dd>

        <dt><a href="#/projects">Projetos</a></dt>
        <dd>Comparativo entre projetos \u2014 onde seu tempo (e tokens) est\xE1 indo.</dd>

        <dt><a href="#/skills">Skills</a></dt>
        <dd>Quais skills voc\xEA invoca, com que frequ\xEAncia, e quanto cada uma carrega no contexto. Veja limita\xE7\xF5es abaixo.</dd>

        <dt><a href="#/tips">Dicas</a></dt>
        <dd>Sugest\xF5es baseadas em regras: cache hit baixo, arquivos lidos repetidas vezes, turnos Opus que caberiam no Sonnet, etc.</dd>

        <dt><a href="#/settings">Configura\xE7\xF5es</a></dt>
        <dd>Plano de pricing, intervalo de scan, ajuste fino do plugin claude-mem, gest\xEAo do cache local.</dd>
      </dl>

      <hr class="divider">

      <h3>Conceitos-chave</h3>
      <dl>
        <dt>Sess\xEAo</dt><dd>Uma execu\xE7\xEAo do Claude Code (do <code>claude</code> at\xE9 sair). Equivale a um arquivo <code>.jsonl</code>.</dd>
        <dt>Turno</dt><dd>Uma mensagem sua \u2192 resposta do Claude. Pode envolver v\xE1rias chamadas de ferramenta no meio.</dd>
        <dt>Tokens fatur\xE1veis</dt><dd>Input + Output + Cache criado. <strong>Cache lido</strong> \xE9 cobrado \xE0 parte e \xE9 ~10\xD7 mais barato.</dd>
        <dt>Custo estimado</dt><dd>Calculado a partir das taxas em <code>pricing.json</code>. Se voc\xEA est\xE1 no Pro/Max, \xE9 o equivalente API (n\xEAo o que voc\xEA paga de fato \u2014 veja limita\xE7\xF5es).</dd>
      </dl>

      <hr class="divider">

      <h3>Atalhos de teclado</h3>
      <ul>
        <li><code>Cmd/Ctrl + B</code> \u2014 borra prompts e textos sens\xEDveis (para screenshots)</li>
      </ul>

      <hr class="divider">

      <h3>Dicas para reduzir custo</h3>
      <ul>
        <li><strong>Mantenha sess\xF5es longas em vez de reiniciar.</strong> Cada nova sess\xEAo reconstr\xF3i o cache (caro). Sess\xF5es longas leem do cache (~10\xD7 mais barato).</li>
        <li><strong>Documente o que se repete em <code>CLAUDE.md</code>.</strong> Se o Claude est\xE1 lendo o mesmo arquivo 20 vezes por semana, um resumo no CLAUDE.md elimina as releituras.</li>
        <li><strong>Limite a sa\xEDda de comandos Bash.</strong> <code>head</code>, <code>tail</code>, <code>grep</code> antes de mandar pro contexto. Resultados de ferramenta acima de 50k tokens s\xEAo pura sangria.</li>
        <li><strong>Use Sonnet para turnos curtos.</strong> Opus custa ~5\xD7 mais. Para perguntas objetivas, Sonnet entrega o mesmo resultado.</li>
        <li><strong>Cuidado com subagentes.</strong> Cada subagente \xE9 um novo contexto inflado. Use s\xF3 quando justifica.</li>
        <li><strong>Audite plugins que injetam contexto.</strong> Plugins como <code>claude-mem</code> inflam input em toda sess\xEAo. Ajuste em <a href="#/settings">Configura\xE7\xF5es</a>.</li>
      </ul>

      <hr class="divider">

      <h3>Limita\xE7\xF5es conhecidas</h3>
      <ul>
        <li><strong>Skills: tokens por chamada parciais.</strong> S\xF3 skills sob <code>~/.claude/skills/</code>, <code>~/.claude/scheduled-tasks/</code> ou <code>~/.claude/plugins/</code> t\xEAm a coluna populada. Skills locais do projeto e despachadas por subagente aparecem com invoca\xE7\xF5es mas sem tokens.</li>
        <li><strong>Custo Pro/Max \xE9 equivalente-API.</strong> Mostramos o quanto o uso teria custado pay-per-token, n\xEAo o que voc\xEA paga de assinatura.</li>
        <li><strong>Sess\xF5es Cowork s\xEAo invis\xEDveis.</strong> Sess\xF5es server-side da Anthropic n\xEAo escrevem JSONL local.</li>
        <li><strong>Modelos n\xEAo-padr\xEAo usam fallback por tier.</strong> Snapshots futuros n\xEAo listados em <code>pricing.json</code> s\xEAo estimados pelo substring (<code>opus</code>/<code>sonnet</code>/<code>haiku</code>) no nome.</li>
        <li><strong>Primeiro scan pode ser lento.</strong> Para usu\xE1rios pesados (centenas de sess\xF5es), o scan inicial leva minutos. Os subsequentes s\xEAo incrementais.</li>
        <li><strong>S\xF3 funciona com Claude Code.</strong> Codex, Aider, Cursor e outras plataformas usam formatos diferentes e n\xEAo s\xEAo lidos.</li>
        <li><strong>N\xEAo rode duas inst\xE2ncias contra o mesmo DB.</strong> V\xEAo brigar pelo SQLite.</li>
      </ul>

      <hr class="divider">

      <h3>Solu\xE7\xEAo de problemas</h3>
      <dl>
        <dt>Gr\xE1ficos vazios ou "sem dados"</dt>
        <dd>Em <a href="#/settings">Configura\xE7\xF5es</a>, clique em <strong>Re-escanear agora</strong>.</dd>

        <dt>N\xFAmeros travados ou estranhos</dt>
        <dd>Em <a href="#/settings">Configura\xE7\xF5es</a>, use <strong>Apagar cache e reconstruir</strong>. N\xEAo apaga seus dados do Claude \u2014 s\xF3 o cache SQLite local.</dd>

        <dt>O dashboard est\xE1 consumindo muito CPU</dt>
        <dd>Aumente o intervalo de scan em <a href="#/settings">Configura\xE7\xF5es</a>.</dd>

        <dt>Quero acessar de outro dispositivo na rede</dt>
        <dd>Inicie o servidor com <code>HOST=0.0.0.0 python3 cli.py dashboard</code>. <strong>Cuidado:</strong> isso exp\xF5e todo seu hist\xF3rico de prompts na rede local \u2014 use s\xF3 em redes confi\xE1veis.</dd>
      </dl>

      <hr class="divider">

      <h3>Privacidade</h3>
      <p>Nada sai da sua m\xE1quina. O navegador busca JSON de <code>127.0.0.1</code>. Todo JS/CSS \xE9 servido localmente (ECharts est\xE1 vendorizado). Para auditar: <code>grep -r "https://" token_dashboard/ web/</code> \u2014 n\xEAo encontra nada.</p>

      <hr class="divider">

      <h3>Links</h3>
      <ul>
        <li><a href="https://github.com/linnoff88-dev/arckhe-token-dashboard" target="_blank">Reposit\xF3rio no GitHub</a></li>
        <li>Documenta\xE7\xEAo adicional: <code>docs/KNOWN_LIMITATIONS.md</code>, <code>docs/claude-mem-tuning.md</code>, <code>CONTRIBUTING.md</code></li>
      </ul>
    </div>`}
