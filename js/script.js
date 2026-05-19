const order = ['inicio','conceitos','wireframe','prototipo','responsivo','laboratorio','figma','dev','atividades'];

const titles = {
  inicio:'Início',
  conceitos:'UX/UI',
  wireframe:'Wireframe',
  prototipo:'Protótipo',
  responsivo:'Responsividade',
  laboratorio:'Laboratório Interativo',
  figma:'Figma na prática',
  dev:'Guia do Desenvolvedor',
  atividades:'Atividades'
};

const contexts = {
  ecommerce: {
    logo:'LojaNexa',
    pill:'ecommerce responsivo',
    title:'Produtos em destaque para compra rápida',
    text:'O objetivo é reduzir atrito: busca visível, cards escaneáveis, CTA claro e confiança no caminho de compra.',
    action:'Comprar agora',
    search:'Buscar produto',
    image:[['👟','Tênis Urbano','Entrega rápida • ⭐ 4.8'],['🎧','Fone Pro','Frete grátis • ⭐ 4.9'],['⌚','Smartwatch','Oferta do dia • ⭐ 4.7']],
    compact:[['🛒','Carrinho','3 itens aguardando'],['🚚','Entrega','Chega amanhã'],['💳','Pagamento','Pix com desconto']],
    metric:[['+18%','Conversão','metric-up'],['-7%','Abandono','metric-down'],['12.4k','Usuários ativos','metric-up']]
  },
  dashboard: {
    logo:'MetricFlow',
    pill:'dashboard administrativo',
    title:'Indicadores para decisão rápida',
    text:'Dashboards priorizam leitura, comparação e status. Cards compactos e métricas ajudam o usuário a decidir com menos esforço.',
    action:'Ver relatório',
    search:'Buscar indicador',
    image:[['📈','Relatório mensal','Receita e desempenho'],['🧾','Pedidos recentes','Status operacional'],['👥','Equipe ativa','Produtividade geral']],
    compact:[['📦','Pedidos hoje','248 registros'],['✅','Concluídos','196 finalizados'],['⏳','Pendentes','52 em análise']],
    metric:[['R$ 82k','Receita','metric-up'],['+24%','Crescimento','metric-up'],['-3%','Atrasos','metric-down']]
  },
  streaming: {
    logo:'CineWave',
    pill:'streaming responsivo',
    title:'Catálogo adaptado para descoberta',
    text:'Interfaces de streaming usam cards visuais, carrosséis e foco em descoberta. No mobile, capas precisam respirar e ficar tocáveis.',
    action:'Assistir agora',
    search:'Buscar filme',
    image:[['🎬','Noite Neon','Suspense • 98% match'],['🚀','Órbita Final','Ficção científica'],['🎭','Drama Solar','Série premiada']],
    compact:[['▶️','Continuar','Episódio 4'],['⭐','Favoritos','12 títulos'],['🔥','Em alta','Top 10 hoje']],
    metric:[['98%','Match','metric-up'],['42min','Duração média','metric-up'],['Top 3','Ranking','metric-up']]
  },
  bank: {
    logo:'ContaVista',
    pill:'banco digital',
    title:'Ações financeiras com segurança visual',
    text:'Apps financeiros precisam deixar claro o que é saldo, ação principal, confirmação e risco. Feedback e modal são fundamentais.',
    action:'Fazer Pix',
    search:'Buscar transação',
    image:[['💳','Cartão Platinum','Limite disponível'],['💸','Pix rápido','Enviar em segundos'],['📊','Investimentos','Carteira atualizada']],
    compact:[['💰','Saldo','R$ 4.280,00'],['🔒','Segurança','MFA ativo'],['📄','Extrato','Últimos 7 dias']],
    metric:[['R$ 4.2k','Saldo','metric-up'],['+9%','Carteira','metric-up'],['0','Alertas','metric-up']]
  },
  delivery: {
    logo:'SaborApp',
    pill:'delivery responsivo',
    title:'Pedido rápido, sem o usuário se perder',
    text:'Apps de delivery precisam equilibrar imagem, tempo, preço, avaliação e CTA. No mobile, o card precisa ser simples e clicável.',
    action:'Fazer pedido',
    search:'Buscar prato',
    image:[['🍔','Burger Especial','Entrega em 20 min • ⭐ 4.8'],['🍣','Combo Sushi','Mais pedido • ⭐ 4.9'],['🍰','Brownie Duo','Sobremesa • ⭐ 4.7']],
    compact:[['🍽️','Categorias','Lanches, sushi, doces'],['🛵','Entrega','20 a 35 min'],['🏷️','Cupons','2 disponíveis']],
    metric:[['4.8','Avaliação','metric-up'],['20min','Entrega','metric-up'],['-12%','Cupom','metric-up']]
  }
};

const pages = {
inicio:`<article class="page-enter"><section class="hero"><div class="hero-grid"><div><span class="pill">UX • UI • Responsividade • Protótipos</span><h1><span class="gradient-text">Figma, UX/UI</span><br>e prototipagem</h1><p class="lead">Um mini portal educacional para mostrar, na prática, como uma ideia vira tela, como telas viram protótipo e como a responsividade muda decisões de menu, cards, modais, formulários, botões e tipografia.</p><div class="btn-row"><a class="btn primary" href="#laboratorio" data-route="laboratorio">Abrir laboratório interativo</a><a class="btn ghost" href="#conceitos" data-route="conceitos">Começar conceitos</a></div></div><div class="hero-art"><div class="orb-card art-desktop float-a"><div class="mock-bar"></div><div class="mock-box"></div><div class="mock-line" style="width:90%"></div><div class="mock-line" style="width:65%"></div></div><div class="orb-card art-phone float-b"><div class="mock-bar"></div><div class="mock-box"></div><div class="mock-line" style="width:80%"></div><button class="btn primary" style="width:100%;margin-top:.8rem">Entrar</button></div><div class="orb-card art-token float-c"><span class="pill">Prototype</span><p>Frames conectados simulam a aplicação antes do código.</p></div><span class="connector"></span></div></div></section><section class="panel"><h2>O que será explorado no laboratório</h2><div class="grid grid-4"><div class="card"><div class="icon">🪟</div><h3>Modal real</h3><p>O aluno abre, fecha e entende quando usar uma janela modal.</p></div><div class="card"><div class="icon">📱</div><h3>Telas simuladas</h3><p>Desktop, tablet e celular alteram cards, menu, formulário e hierarquia.</p></div><div class="card"><div class="icon">⌨️</div><h3>Campos vivos</h3><p>Formulário com foco, preenchimento e feedback visual.</p></div><div class="card"><div class="icon">🎛️</div><h3>Controles</h3><p>O aluno mexe em botões, tipografia, menus e largura.</p></div></div></section></article>`,

conceitos:`<article class="page-enter"><section class="panel"><span class="pill">🧠 fundamentos sem enrolação</span><h2>UX e UI: o que cada um resolve?</h2><p class="lead">UX trata da experiência: clareza, caminho, sensação de segurança, esforço e lógica. UI trata da interface: botões, cores, tipografia, espaçamento, ícones, cards e estados visuais.</p></section><section class="grid grid-2"><div class="card"><div class="icon">🧭</div><h3>UX — Experiência</h3><p>O designer pergunta: o usuário entende o que fazer? O fluxo faz sentido? A pessoa consegue concluir a tarefa sem confusão?</p><ul><li>Pesquisa e empatia.</li><li>Jornada do usuário.</li><li>Arquitetura da informação.</li><li>Teste antes do desenvolvimento.</li></ul></div><div class="card"><div class="icon">🎨</div><h3>UI — Interface</h3><p>O designer define como a experiência aparece visualmente. Uma interface bonita que confunde ainda falha; por isso beleza e função precisam andar juntas.</p><ul><li>Cores e contraste.</li><li>Tipografia e hierarquia.</li><li>Componentes reutilizáveis.</li><li>Estados de erro, sucesso e carregamento.</li></ul></div></section><section class="panel"><h2>Designer x Desenvolvedor</h2><div class="flow"><span class="flow-step">Problema</span><span class="arrow">→</span><span class="flow-step">UX</span><span class="arrow">→</span><span class="flow-step">UI</span><span class="arrow">→</span><span class="flow-step">Protótipo</span><span class="arrow">→</span><span class="flow-step">Código</span><span class="arrow">→</span><span class="flow-step">Produto</span></div><p>O UX/UI entrega telas, componentes, fluxos, estados e especificações. O desenvolvedor transforma isso em HTML, CSS, JavaScript, banco de dados, APIs e regras funcionais.</p></section></article>`,

wireframe:`<article class="page-enter"><section class="panel"><span class="pill">✏️ antes da estética</span><h2>Wireframe é o esqueleto da tela</h2><p class="lead">Ele organiza o que vem primeiro, onde o usuário clica, onde a informação aparece e como o caminho se comporta, antes de aplicar cores finais e identidade visual.</p></section><section class="grid grid-3"><div class="card"><h3>Baixa fidelidade</h3><div class="mock-box"></div><div class="mock-line"></div><div class="mock-line" style="width:70%"></div><p>Blocos simples, sem preocupação estética.</p></div><div class="card"><h3>Média fidelidade</h3><div class="mock-box"></div><button class="btn">Botão</button><p>Já sugere botões, conteúdo e prioridade.</p></div><div class="card"><h3>Alta fidelidade</h3><div class="mock-box" style="background:linear-gradient(135deg,var(--primary),var(--cyan))"></div><button class="btn primary">Começar</button><p>Já se aproxima da tela final.</p></div></section><section class="panel"><h2>Perguntas que o wireframe responde</h2><div class="grid grid-4"><div class="card"><h3>O que aparece primeiro?</h3><p>Define prioridade visual.</p></div><div class="card"><h3>Qual é a ação principal?</h3><p>Evita botões competindo.</p></div><div class="card"><h3>O caminho é claro?</h3><p>Reduz esforço cognitivo.</p></div><div class="card"><h3>Funciona no celular?</h3><p>Antecipar responsividade evita retrabalho.</p></div></div></section></article>`,

prototipo:`<article class="page-enter"><section class="panel"><span class="pill">🔗 telas conectadas</span><h2>Protótipo é uma simulação navegável</h2><p class="lead">Ele permite testar cliques, transições, menus, modais, formulários e caminhos antes de programar. No Figma, isso acontece conectando frames pela aba Prototype.</p></section><section class="grid grid-3"><div class="card"><h3>Baixa fidelidade</h3><p>Valida fluxo sem polir visual.</p></div><div class="card"><h3>Média fidelidade</h3><p>Mostra áreas, botões e estrutura.</p></div><div class="card"><h3>Alta fidelidade</h3><p>Parece quase o produto final.</p></div></section><section class="panel"><h2>Mini protótipo navegável</h2><div class="grid grid-2"><div class="mobile-proto"><div class="proto-screen active" data-screen="login"><h3>Login</h3><p>Digite para entrar.</p><input class="demo-input" placeholder="email@exemplo.com"><input class="demo-input" placeholder="senha"><button class="btn primary proto-btn" data-target="home">Entrar</button></div><div class="proto-screen" data-screen="home"><h3>Home</h3><p>Produtos em destaque.</p><div class="mock-box"></div><button class="btn primary proto-btn" data-target="produto">Ver produto</button></div><div class="proto-screen" data-screen="produto"><h3>Produto</h3><div class="mock-box"></div><p>Detalhes e ação principal.</p><button class="btn primary proto-btn" data-target="carrinho">Adicionar</button></div><div class="proto-screen" data-screen="carrinho"><h3>Carrinho</h3><p>Resumo da compra.</p><button class="btn primary proto-btn" data-target="login">Reiniciar</button></div></div><div><h3>O que observar?</h3><p>Cada tela representa um frame. Cada botão representa um hotspot. A troca entre telas mostra como o cliente sente a aplicação antes do desenvolvimento.</p><button class="btn ghost" id="openModalFromProto">Abrir exemplo de modal</button></div></div></section></article>`,

responsivo:`<article class="page-enter"><section class="panel"><span class="pill">📱 o mesmo conteúdo, outra organização</span><h2>Responsividade na prática</h2><p class="lead">Responsividade não é encolher tudo. É reorganizar, priorizar e adaptar leitura, toque, menu, cards, imagens, modais, botões e textos.</p></section><section class="grid grid-3"><div class="card"><h3>Desktop</h3><p>1440px, 1366px, 1280px. Permite menu horizontal, grids amplos e conteúdo lateral.</p></div><div class="card"><h3>Tablet</h3><p>1024px, 834px, 768px. Normalmente reduz colunas e aproxima padrões mobile.</p></div><div class="card"><h3>Mobile</h3><p>430px, 414px, 390px, 375px, 360px. Prioriza toque, empilhamento e menu hambúrguer.</p></div></section><section class="panel"><h2>Padrões responsivos interativos</h2><p>Cada bloco abaixo tem uma microdemonstração funcional. O aluno clica e vê o padrão acontecer, sem ficar apenas lendo a descrição.</p><div class="pattern-grid">${patternsHTML()}</div></section></article>`,

laboratorio:`<article class="page-enter"><section class="panel"><span class="pill">🎛️ laboratório principal</span><h2>Ambiente de experimentação visual</h2><p class="lead">Neste laboratório o aluno compara, quebra, adapta e interpreta decisões reais de UX/UI: menu, cards, modal, tipografia, grid, formulário, prioridade de conteúdo e modo desenvolvedor.</p><div class="lab-tabs" role="tablist" aria-label="Módulos do laboratório"><button class="lab-tab active" data-lab="compare">Comparação</button><button class="lab-tab" data-lab="interactive">Sistema demonstrativo</button><button class="lab-tab" data-lab="modal">Modal</button><button class="lab-tab" data-lab="forms">Formulários</button><button class="lab-tab" data-lab="grid">Grid</button><button class="lab-tab" data-lab="priority">Prioridade</button><button class="lab-tab" data-lab="touch">Área de toque</button><button class="lab-tab" data-lab="devmode">Modo dev</button></div></section>${labHTML()}</article>`,

figma:`<article class="page-enter"><section class="panel"><span class="pill">🛠️ tutorial guiado</span><h2>Figma na prática</h2><p class="lead">O Figma permite criar frames, elementos, componentes, instâncias, variantes e protótipos navegáveis para alinhar cliente, designer e desenvolvedor.</p></section><section class="panel"><div class="figma-sim"><div class="figma-top"><span class="dot"></span><span class="dot" style="background:var(--amber)"></span><span class="dot" style="background:var(--green)"></span></div><div class="figma-grid"><aside class="figma-panel"><h3>Layers</h3><div class="layer">Frame / Login</div><div class="layer">Button / Primary</div><div class="layer">Input / Email</div><div class="layer">Card / Produto</div></aside><main class="figma-canvas"><div class="phone-frame"><strong>Frame: App Login</strong><div class="mock-box"></div><input class="demo-input" placeholder="E-mail" style="color:#111;background:#f1f1f7"><input class="demo-input" placeholder="Senha" style="color:#111;background:#f1f1f7"><button class="btn primary" style="width:100%">Entrar</button></div></main><aside class="figma-panel"><h3>Propriedades</h3><div class="layer">Design</div><div class="layer">Prototype</div><div class="layer">Dev Mode</div></aside></div></div></section><section class="panel"><h2>Passo a passo</h2><div class="grid grid-3"><div class="card"><h3>1. Novo arquivo</h3><p>Criar New Design File e nomear o projeto.</p></div><div class="card"><h3>2. Frame</h3><p>Usar F para criar telas de app, tablet ou desktop.</p></div><div class="card"><h3>3. Elementos</h3><p>Textos, formas, imagens, ícones, botões e campos.</p></div><div class="card"><h3>4. Auto Layout</h3><p>Ajuda a criar componentes que se adaptam ao conteúdo.</p></div><div class="card"><h3>5. Componentes</h3><p>Elementos reutilizáveis como botões, cards e menus.</p></div><div class="card"><h3>6. Prototype</h3><p>Conectar frames, definir On Click, Navigate To e animação.</p></div></div></section></article>`,

dev:`<article class="page-enter"><section class="panel"><span class="pill">💻 handoff</span><h2>Como o desenvolvedor usa o Figma?</h2><p class="lead">O Figma orienta o desenvolvimento com medidas, cores, fontes, espaçamentos, estados, componentes, fluxos e comportamento responsivo esperado.</p></section><section class="grid grid-3"><div class="card"><h3>HTML</h3><p>Estrutura conteúdo: títulos, menus, botões, cards e formulários.</p></div><div class="card"><h3>CSS</h3><p>Transforma visual: layout, grid, cores, sombras, responsividade e animações.</p></div><div class="card"><h3>JavaScript</h3><p>Cria comportamento: modal, menu, validação, carrossel e navegação.</p></div></section><section class="panel"><h2>Checklist para entregar ao dev</h2><div class="grid grid-2"><div class="card"><h3>Componentes</h3><p>Botões, campos, cards, menus, modais e estados.</p></div><div class="card"><h3>Responsividade</h3><p>Desktop, tablet e mobile, com explicação de adaptação.</p></div><div class="card"><h3>Fluxos</h3><p>Login, home, produto, carrinho, perfil e exceções.</p></div><div class="card"><h3>Assets</h3><p>Ícones, imagens, logo e variações necessárias.</p></div></div></section></article>`,

atividades:`<article class="page-enter"><section class="panel"><span class="pill">📝 prática</span><h2>Atividades para aplicar em sala</h2><p class="lead">Use como roteiro após a explicação: o aluno observa, interage, justifica decisões e depois reproduz no Figma.</p></section><section class="panel quiz"><h2>Quiz rápido</h2><div class="card"><h3>1. O que é wireframe?</h3><button class="option" data-ok="0">A tela final colorida.</button><button class="option" data-ok="1">O esqueleto estrutural da tela.</button><button class="option" data-ok="0">O banco de dados do app.</button></div><div class="card"><h3>2. Quando o menu hambúrguer costuma aparecer?</h3><button class="option" data-ok="1">Em telas menores, para economizar espaço.</button><button class="option" data-ok="0">Somente em desktop grande.</button><button class="option" data-ok="0">Apenas em telas impressas.</button></div><div class="card"><h3>3. Um modal serve para:</h3><button class="option" data-ok="0">Substituir todo o site.</button><button class="option" data-ok="1">Concentrar uma decisão ou aviso temporário.</button><button class="option" data-ok="0">Criar responsividade automaticamente.</button></div></section><section class="grid grid-2"><div class="card"><h3>Exercício 1</h3><p>Crie no Figma uma tela desktop e adapte para mobile. Explique quais elementos mudaram.</p></div><div class="card"><h3>Exercício 2</h3><p>Desenhe um modal de confirmação e uma versão dele para celular.</p></div><div class="card"><h3>Exercício 3</h3><p>Crie 3 cards em desktop, 2 em tablet e 1 por linha no celular.</p></div><div class="card"><h3>Exercício 4</h3><p>Construa um protótipo com login, home e perfil usando On Click.</p></div></section></article>`
};

function patternsHTML(){
return `
<div class="pattern-card"><h3>☰ Menu hambúrguer</h3><p>Oculta links quando o espaço fica curto.</p><div class="pattern-demo" data-pattern="hamb"><div class="mini-navbar"><strong class="mini-logo">ProdutoX</strong><div class="mini-links"><span>Produtos</span><span>Pedidos</span><span>Perfil</span></div><button class="mini-hamb-btn" data-action="miniDrawer">☰</button></div><div class="mini-drawer"><span>Produtos</span><span>Pedidos</span><span>Perfil</span></div></div><div class="pattern-actions"><button class="btn ghost pattern-toggle">Alternar desktop/mobile</button></div></div>
<div class="pattern-card"><h3>Cards empilhados</h3><p>Colunas viram sequência vertical.</p><div class="pattern-demo" data-pattern="cards"><div class="resp-cards"><div class="resp-card"></div><div class="resp-card"></div><div class="resp-card"></div></div></div><div class="pattern-actions"><button class="btn ghost pattern-toggle">Empilhar cards</button></div></div>
<div class="pattern-card"><h3>Modal adaptado</h3><p>Desktop usa dialog; mobile pode usar bottom sheet.</p><div class="pattern-demo" data-pattern="modal"><button class="btn primary" data-action="openPatternModal">Abrir modal</button><p class="control-description">Clique e alterne desktop/mobile para perceber o formato.</p></div><div class="pattern-actions"><button class="btn ghost pattern-toggle">Alternar formato</button></div></div>
<div class="pattern-card"><h3>Tabela vira card</h3><p>Evita rolagem horizontal ruim no celular.</p><div class="pattern-demo" data-pattern="table"><div class="table-wrap"><table><tr><th>Pedido</th><th>Cliente</th><th>Status</th></tr><tr><td>#1048</td><td>Ana</td><td>Enviado</td></tr><tr><td>#1049</td><td>João</td><td>Pendente</td></tr></table></div><div class="order-cards"><div class="order-card"><b>Pedido #1048</b><span>Cliente: Ana</span><span>Status: Enviado</span></div><div class="order-card"><b>Pedido #1049</b><span>Cliente: João</span><span>Status: Pendente</span></div></div></div><div class="pattern-actions"><button class="btn ghost pattern-toggle">Tabela/card</button></div></div>
<div class="pattern-card"><h3>Botões maiores</h3><p>Facilitam toque com dedo.</p><div class="pattern-demo"><div class="touch-compare"><button class="btn bad-touch">Ruim</button><span class="finger">👆</span><button class="btn primary good-touch">Melhor para toque</button></div></div></div>
<div class="pattern-card"><h3>Tipografia fluida</h3><p>Muda sem perder leitura.</p><div class="pattern-demo"><input class="range fluid-range" type="range" min="14" max="30" value="20"><div class="fluid-sample">Texto fluido com hierarquia adaptável</div><pre><code>font-size: clamp(1rem, 4vw, 2rem);</code></pre></div></div>
<div class="pattern-card"><h3>Sidebar vira drawer</h3><p>Menu lateral abre sob demanda.</p><div class="pattern-demo" data-pattern="sidebar"><div class="sidebar-sim"><aside>Sidebar</aside><main>Conteúdo principal</main></div><button class="btn ghost" data-action="sideDrawer">☰ Abrir drawer</button><div class="side-drawer">Menu lateral temporário<br>Filtros<br>Configurações</div></div><div class="pattern-actions"><button class="btn ghost pattern-toggle">Desktop/mobile</button></div></div>
<div class="pattern-card"><h3>Carrossel</h3><p>Mostra opções sem apertar a tela.</p><div class="pattern-demo" data-pattern="carousel"><div class="carousel-window"><div class="carousel-track"><div class="carousel-card">UI</div><div class="carousel-card">UX</div><div class="carousel-card">Wireframe</div><div class="carousel-card">Protótipo</div></div></div></div><div class="pattern-actions"><button class="btn ghost" data-action="carouselPrev">←</button><button class="btn ghost" data-action="carouselNext">→</button></div></div>
`;
}

function labHTML(){
return `
<section class="lab-module active" data-lab-panel="compare"><section class="panel"><h2>1. Comparação real: desktop x mobile</h2><p>A mesma interface é exibida em duas versões. O hambúrguer abaixo funciona e mostra drawer com overlay.</p><div class="compare-grid"><div class="compare-card"><h3>Desktop</h3><div class="compare-app desktop"><div class="mini-top"><strong>ProdutoX</strong><div class="mini-links"><span>Início</span><span>Produtos</span><span>Pedidos</span><span>Perfil</span></div><button class="compare-hamb">☰</button></div><div class="mini-body"><div class="mini-grid"><div class="mini-card"></div><div class="mini-card"></div><div class="mini-card"></div></div><button class="btn primary" style="margin-top:.8rem">Comprar agora</button></div></div></div><div class="compare-card"><h3>Mobile</h3><div class="compare-app mobile"><div class="compare-overlay"></div><div class="mini-top"><strong>ProdutoX</strong><div class="mini-links"><span>Início</span><span>Produtos</span><span>Pedidos</span><span>Perfil</span></div><button class="compare-hamb" data-action="compareDrawer">☰</button></div><div class="compare-menu"><a>Início</a><a>Produtos</a><a>Pedidos</a><a>Perfil</a></div><div class="mini-body"><button class="btn primary" style="width:100%;margin-bottom:.8rem">Comprar agora</button><div class="mini-grid"><div class="mini-card"></div><div class="mini-card"></div><div class="mini-card"></div></div></div></div></div></div><div class="comparison-list"><div><b>Menu horizontal</b><span>→</span><b>Menu hambúrguer funcional</b></div><div><b>3 cards por linha</b><span>→</span><b>1 card por linha</b></div><div><b>CTA dentro do fluxo</b><span>→</span><b>CTA sobe para ficar acessível</b></div><div><b>Logo com espaço amplo</b><span>→</span><b>Logo com limite e reticências</b></div></div></section></section>

<section class="lab-module" data-lab-panel="interactive"><section class="panel"><h2>2. Sistema demonstrativo</h2><p>Troque contexto, menu, cards, largura, texto e qualidade da UX. Tudo altera a aplicação ao lado.</p><div class="lab-shell"><div class="control-box"><h3>Controles da experiência</h3><label>Contexto do produto</label><div class="select-wrap"><select class="lab-select" id="contextStyle"><option value="ecommerce">Ecommerce</option><option value="dashboard">Dashboard</option><option value="streaming">Streaming</option><option value="bank">Banco digital</option><option value="delivery">App delivery</option></select></div><label>Largura da tela: <span id="widthLabel">1440px</span></label><input type="range" min="375" max="1440" value="1440" id="widthRange" class="range"><label>Tipo de menu</label><div class="select-wrap"><select class="lab-select" id="menuStyle"><option value="links">Horizontal</option><option value="tabs">Abas</option><option value="drawer">Drawer lateral</option></select></div><label>Tipo de card</label><div class="select-wrap"><select class="lab-select" id="cardStyle"><option value="image">Cards com imagem</option><option value="compact">Cards compactos</option><option value="metric">Cards de métricas</option></select></div><label>Quantidade de texto</label><div class="segmented"><button class="text-choice active" data-text="short">Pouco</button><button class="text-choice" data-text="medium">Médio</button><button class="text-choice" data-text="large">Grande</button></div><label>Modo de interface</label><div class="segmented two"><button class="quality-choice active" data-quality="good">UX boa</button><button class="quality-choice" data-quality="bad">UX ruim</button></div><label>Tipografia: <span id="fontLabel">16px</span></label><input type="range" min="14" max="22" value="16" id="fontRange" class="range"><div class="btn-row"><button class="btn primary" id="openModal">Abrir modal</button><button class="btn ghost" id="toggleGridOverlay">Ver grid</button><button class="btn ghost" id="showToast">Toast</button></div><p id="labNote" class="control-description">Desktop: maior aproveitamento horizontal, navegação expandida e múltiplas colunas visíveis.</p></div><div class="preview-area"><div class="device-stage desktop" id="deviceStage"><div class="demo-app" id="demoApp"><div class="demo-grid-overlay" id="demoGridOverlay"></div><div class="demo-drawer-overlay" id="demoDrawerOverlay"></div><header class="demo-top" id="demoTop"><strong class="demo-logo" id="demoLogo">LojaNexa</strong><input class="demo-search" id="demoSearch" placeholder="Buscar produto"><nav class="demo-menu links" id="demoMenu"><a class="active">Visão geral</a><a>Produtos</a><a>Pedidos</a><a>Perfil</a></nav><button class="hamb-demo" id="demoHamb">☰</button><span class="demo-avatar">P</span></header><div class="demo-body"><section class="demo-hero"><div class="demo-copy" id="demoCopy"><span class="pill" id="contextPill">ecommerce responsivo</span><h3 id="demoTitle">Produtos em destaque para compra rápida</h3><p id="demoText">Esta área mostra como conteúdo, menu e ação principal mudam conforme o tamanho da tela.</p><button class="btn primary demo-action" id="demoAction">Comprar agora</button></div><form class="demo-form good-form" id="demoForm"><label for="nameField">Nome</label><input id="nameField" placeholder="Ex.: Ana Souza"><small class="field-help">Use um nome reconhecível para personalizar a experiência.</small><label for="emailField">E-mail</label><input id="emailField" placeholder="ana@email.com"><small class="field-help">O e-mail permite confirmar a ação do usuário.</small><textarea id="msgField" placeholder="Observação opcional"></textarea><button type="button" class="btn primary" id="validateForm">Validar campos</button><div class="feedback" id="formFeedback"></div></form></section><section class="demo-card-grid" id="demoCards"></section></div></div></div></div></div><div class="lab-explain" id="dynamicExplanation"><strong>Leitura pedagógica:</strong> a interface está em desktop, com navegação expandida, cards em múltiplas colunas e formulário ao lado do conteúdo principal.</div></section></section>

<section class="lab-module" data-lab-panel="modal"><section class="panel"><h2>3. Modal com modos reais</h2><p>Modal pode ser dialog, alert, bottom sheet ou painel lateral.</p><div class="lab-shell"><div class="control-box"><h3>Escolha o tipo</h3><div class="segmented two"><button class="modal-choice active" data-modal="dialog">Dialog</button><button class="modal-choice" data-modal="alert">Alert</button><button class="modal-choice" data-modal="sheet">Bottom sheet</button><button class="modal-choice" data-modal="side">Side modal</button></div><div class="btn-row"><button class="btn primary" id="openModalLab">Abrir modal escolhido</button></div><p class="control-description" id="modalModeText">Dialog é usado para ações comuns, confirmações ou pequenas tarefas pontuais.</p></div><div class="grid grid-2"><div class="card"><h3>Desktop</h3><p>Normalmente usa modal centralizado, sem ocupar a tela inteira.</p></div><div class="card"><h3>Mobile</h3><p>Pode virar bottom sheet ou ocupar quase toda a largura.</p></div><div class="card"><h3>Alert</h3><p>Indicado para avisos importantes ou ações de risco.</p></div><div class="card"><h3>Side modal</h3><p>Preserva contexto enquanto abre detalhes laterais.</p></div></div></div></section></section>

<section class="lab-module" data-lab-panel="forms"><section class="panel"><h2>4. Formulário: UX ruim x UX boa</h2><div class="compare-grid"><div class="compare-card"><h3>UX ruim</h3><form class="demo-form bad-form"><input placeholder="nome"><input placeholder="email"><textarea placeholder="obs"></textarea><button type="button" class="btn">ok</button><p class="feedback err">Erro.</p></form><p>Problemas: sem labels, erro genérico, botão pequeno e pouca orientação.</p></div><div class="compare-card"><h3>UX boa</h3><form class="demo-form good-form"><label>Nome completo</label><input placeholder="Ex.: Ana Souza"><small class="field-help">Usado para personalizar a confirmação.</small><label>E-mail</label><input placeholder="ana@email.com"><small class="field-help">Informe um e-mail válido para receber retorno.</small><textarea placeholder="Observação opcional"></textarea><button type="button" class="btn primary">Enviar solicitação</button><p class="feedback ok">Tudo certo. A mensagem explica o que aconteceu.</p></form><p>Melhorias: labels claras, ajuda contextual, botão visível e feedback compreensível.</p></div></div></section></section>

<section class="lab-module" data-lab-panel="grid"><section class="panel"><h2>5. Grid responsivo visual</h2><div class="grid-teacher"><div class="control-box"><h3>Dispositivo</h3><div class="segmented"><button class="grid-choice active" data-cols="12">Desktop<br>12</button><button class="grid-choice" data-cols="8">Tablet<br>8</button><button class="grid-choice" data-cols="4">Mobile<br>4</button></div><p class="control-description" id="gridText">Desktop usa 12 colunas para permitir composição mais ampla.</p></div><div class="grid-canvas"><div class="visual-grid cols-12" id="visualGrid"></div></div></div></section></section>

<section class="lab-module" data-lab-panel="priority"><section class="panel"><h2>6. Prioridade de conteúdo</h2><div class="priority-demo"><div class="control-box"><h3>Modo de visualização</h3><div class="segmented two"><button class="priority-choice active" data-priority="desktop">Desktop</button><button class="priority-choice" data-priority="mobile">Mobile</button></div><p class="control-description" id="priorityText">Desktop comporta sidebar, banner, filtros, analytics e tabela ao mesmo tempo.</p></div><div class="priority-preview" id="priorityPreview"><button class="btn primary cta-mobile">Ação principal no topo</button><div class="priority-layout"><aside class="priority-side"><h3>Filtros</h3><p>Categoria, preço, status e ordenação.</p></aside><main class="priority-main"><h3>Conteúdo principal</h3><p>Este bloco mantém prioridade em qualquer tela.</p><div class="priority-analytics"><h3>Analytics</h3><p>Gráficos auxiliares aparecem bem no desktop, mas podem ser omitidos no mobile.</p></div><div class="priority-table"><div class="priority-row">Pedido #1024 — aprovado</div><div class="priority-row">Pedido #1025 — pendente</div><div class="priority-row">Pedido #1026 — enviado</div></div></main></div></div></div></section></section>

<section class="lab-module" data-lab-panel="touch"><section class="panel"><h2>7. Área de toque</h2><div class="touch-lab"><div class="touch-zone touch-bad"><h3>Ruim</h3><p>Botões pequenos, próximos e difíceis de tocar.</p><div class="touch-buttons"><button class="btn">OK</button><button class="btn">X</button><button class="btn">+</button><button class="btn">Ver</button></div><div class="finger">👆</div></div><div class="touch-zone touch-good"><h3>Bom</h3><p>Botões maiores, espaçamento claro e ação fácil de tocar.</p><div class="touch-buttons"><button class="btn primary">Confirmar pedido</button><button class="btn ghost">Ver detalhes</button></div><div class="finger">👆</div></div></div></section></section>

<section class="lab-module" data-lab-panel="devmode"><section class="panel"><h2>8. Modo desenvolvedor</h2><div class="dev-mode"><div class="code-card"><h3>CSS responsivo</h3><pre><code>.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}

@media (max-width: 768px) {
  .cards {
    grid-template-columns: 1fr;
  }

  .menu { display: none; }
  .hamburger { display: block; }
}</code></pre></div><div class="code-card"><h3>Interação JavaScript</h3><pre><code>button.addEventListener("click", () => {
  modal.classList.add("open");
});

range.addEventListener("input", () => {
  preview.style.maxWidth = range.value + "px";
});</code></pre></div></div></section></section>
`;
}

const app = document.querySelector('#app');
const crumb = document.querySelector('#crumb');
const routeTitle = document.querySelector('#routeTitle');
const progressBar = document.querySelector('#progressBar');
const topbar = document.querySelector('#topbar');
const mainNav = document.querySelector('#mainNav');
const hamb = document.querySelector('#hamb');
const toast = document.querySelector('#toast');
let currentModalMode = 'dialog';

function render(route='inicio'){
  if(!pages[route]) route='inicio';
  app.innerHTML = pages[route];
  crumb.textContent = titles[route];
  routeTitle.textContent = titles[route];

  progressBar.style.width = (((order.indexOf(route)+1)/order.length)*100)+'%';
  document.querySelectorAll('[data-route]').forEach(a => a.classList.toggle('active', a.dataset.route === route));

  history.replaceState(null,'','#'+route);
  closeMainNav();
  initPage();
  window.scrollTo({top:0,behavior:'smooth'});
}

function initPage(){
  initLabTabs();
  initPatternPage();
  initInteractiveLab();
  initModalLab();
  initGridLab();
  initPriorityLab();
  initPrototype();
  initQuiz();
  initRipple();
}

function closeMainNav(){
  mainNav.classList.remove('open');
  hamb.classList.remove('active');
  hamb.setAttribute('aria-expanded','false');
}

function initPatternPage(){
  document.querySelectorAll('.pattern-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const demo = btn.closest('.pattern-card').querySelector('.pattern-demo');
      demo.classList.toggle('is-mobile');
      showToast(demo.classList.contains('is-mobile') ? 'Modo mobile aplicado.' : 'Modo desktop aplicado.');
    });
  });

  document.querySelectorAll('[data-action="miniDrawer"]').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.pattern-demo').querySelector('.mini-drawer').classList.toggle('open');
    });
  });

  document.querySelectorAll('[data-action="openPatternModal"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mobile = btn.closest('.pattern-demo').classList.contains('is-mobile');
      currentModalMode = mobile ? 'sheet' : 'dialog';
      openModal();
    });
  });

  document.querySelectorAll('[data-action="sideDrawer"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const demo = btn.closest('.pattern-demo');
      demo.classList.add('is-mobile');
      demo.querySelector('.side-drawer').classList.toggle('open');
    });
  });

  document.querySelectorAll('.fluid-range').forEach(range => {
    range.addEventListener('input', () => {
      range.parentElement.querySelector('.fluid-sample').style.fontSize = range.value + 'px';
    });
  });

  document.querySelectorAll('[data-action="carouselNext"]').forEach(btn => {
    btn.addEventListener('click', () => moveCarousel(btn.closest('.pattern-card'), 1));
  });
  document.querySelectorAll('[data-action="carouselPrev"]').forEach(btn => {
    btn.addEventListener('click', () => moveCarousel(btn.closest('.pattern-card'), -1));
  });
}

function moveCarousel(card, direction){
  const track = card.querySelector('.carousel-track');
  const current = Number(track.dataset.index || 0);
  const max = track.children.length - 1;
  const next = Math.max(0, Math.min(max, current + direction));
  track.dataset.index = next;
  track.style.transform = `translateX(${-next * 180}px)`;
}

function initLabTabs(){
  const tabs = document.querySelectorAll('.lab-tab');
  if(!tabs.length) return;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.lab;
      tabs.forEach(t => t.classList.toggle('active', t === tab));
      document.querySelectorAll('[data-lab-panel]').forEach(panel => {
        panel.classList.toggle('active', panel.dataset.labPanel === target);
      });
      initPage();
      showToast(`Módulo aberto: ${tab.textContent.trim()}`);
    }, {once:false});
  });

  document.querySelectorAll('[data-action="compareDrawer"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const app = btn.closest('.compare-app');
      app.querySelector('.compare-menu').classList.toggle('open');
      app.querySelector('.compare-overlay').classList.toggle('show');
    });
  });
  document.querySelectorAll('.compare-overlay').forEach(overlay => {
    overlay.addEventListener('click', () => {
      const app = overlay.closest('.compare-app');
      app.querySelector('.compare-menu').classList.remove('open');
      overlay.classList.remove('show');
    });
  });
}

function initInteractiveLab(){
  const stage = document.querySelector('#deviceStage');
  if(!stage || stage.dataset.ready === 'true') return;
  stage.dataset.ready = 'true';

  const widthRange = document.querySelector('#widthRange');
  const widthLabel = document.querySelector('#widthLabel');
  const menuStyle = document.querySelector('#menuStyle');
  const cardStyle = document.querySelector('#cardStyle');
  const contextStyle = document.querySelector('#contextStyle');
  const demoMenu = document.querySelector('#demoMenu');
  const demoTop = document.querySelector('#demoTop');
  const demoHamb = document.querySelector('#demoHamb');
  const demoDrawerOverlay = document.querySelector('#demoDrawerOverlay');
  const cards = document.querySelector('#demoCards');
  const fontRange = document.querySelector('#fontRange');
  const fontLabel = document.querySelector('#fontLabel');
  const labNote = document.querySelector('#labNote');
  const explanation = document.querySelector('#dynamicExplanation');
  const gridOverlay = document.querySelector('#demoGridOverlay');
  const demoForm = document.querySelector('#demoForm');
  const demoCopy = document.querySelector('#demoCopy');
  const demoTitle = document.querySelector('#demoTitle');
  const demoText = document.querySelector('#demoText');
  const contextPill = document.querySelector('#contextPill');
  const demoLogo = document.querySelector('#demoLogo');
  const demoSearch = document.querySelector('#demoSearch');
  const demoAction = document.querySelector('#demoAction');

  let state = {width:1440, menu:'links', card:'image', context:'ecommerce', text:'short', quality:'good', grid:false};

  function deviceFromWidth(width){return width <= 560 ? 'mobile' : width <= 900 ? 'tablet' : 'desktop';}
  function fillGridOverlay(cols){gridOverlay.innerHTML = Array.from({length:cols},()=>`<span></span>`).join('');}
  function updateDevice(){
    const device = deviceFromWidth(state.width);
    stage.className = 'device-stage ' + device;
    stage.style.maxWidth = state.width + 'px';
    widthLabel.textContent = state.width + 'px';
    const notes = {
      desktop:'Desktop: navegação expandida, múltiplas colunas e leitura ampla.',
      tablet:'Tablet: menos colunas, menu parcialmente simplificado e layout intermediário.',
      mobile:'Mobile: navegação simplificada, áreas de toque maiores e conteúdo empilhado.'
    };
    labNote.textContent = notes[device];
    const gridCols = device === 'desktop' ? 12 : device === 'tablet' ? 8 : 4;
    fillGridOverlay(gridCols);
    explanation.innerHTML = `<strong>Leitura pedagógica:</strong> largura atual de <strong>${state.width}px</strong>. Modo <strong>${device}</strong> com ${gridCols} colunas de referência.`;
  }
  function updateMenu(){
    demoMenu.className = 'demo-menu ' + state.menu;
    demoTop.classList.toggle('drawer-mode', state.menu === 'drawer');
    demoMenu.classList.remove('open');
    demoDrawerOverlay.classList.remove('show');
    if(state.menu === 'tabs') demoMenu.innerHTML = '<a class="active">Visão geral</a><a>Produtos</a><a>Pedidos</a><a>Perfil</a>';
    if(state.menu === 'links') demoMenu.innerHTML = '<a class="active">Início</a><a>Produtos</a><a>Pedidos</a><a>Perfil</a>';
    if(state.menu === 'drawer') demoMenu.innerHTML = '<a class="active">Painel inicial</a><a>Catálogo</a><a>Pedidos</a><a>Configurações</a>';
  }
  function updateContext(){
    const data = contexts[state.context];
    demoLogo.textContent = data.logo;
    contextPill.textContent = data.pill;
    demoTitle.textContent = data.title;
    demoText.textContent = data.text;
    demoAction.textContent = data.action;
    demoSearch.placeholder = data.search;
    updateCards();
  }
  function updateCards(){
    const data = contexts[state.context][state.card];
    if(state.card === 'image'){
      cards.innerHTML = data.map(item => `<article class="demo-card image-card"><div class="demo-thumb">${item[0]}</div><div class="demo-card-content"><h3>${item[1]}</h3><p>${item[2]}</p></div></article>`).join('');
    }
    if(state.card === 'compact'){
      cards.innerHTML = data.map(item => `<article class="demo-card compact-card"><span class="compact-icon">${item[0]}</span><div><h3>${item[1]}</h3><p>${item[2]}</p></div></article>`).join('');
    }
    if(state.card === 'metric'){
      cards.innerHTML = data.map(item => `<article class="demo-card metric-card"><div class="metric-value ${item[2]}">${item[0]}</div><h3>${item[1]}</h3><p>Card usado para leitura rápida de indicadores.</p></article>`).join('');
    }
    cards.querySelectorAll('.demo-card').forEach(card => card.addEventListener('click', () => card.classList.toggle('card-expanded')));
  }
  function updateText(){
    demoCopy.classList.remove('long','broken');
    const base = contexts[state.context].text;
    const map = {
      short: base,
      medium: base + ' A interface precisa mostrar a ação principal sem esconder informações importantes.',
      large: base + ' Quando o conteúdo cresce demais, o layout pode quebrar, empurrar botões para baixo, dificultar leitura e criar excesso visual. Aqui o aluno vê por que truncamento, hierarquia, espaçamento e priorização são decisões de UX.'
    };
    demoText.textContent = map[state.text];
    if(state.text === 'medium') demoCopy.classList.add('long');
    if(state.text === 'large') demoCopy.classList.add('broken');
  }
  function updateQuality(){
    const isBad = state.quality === 'bad';
    demoForm.classList.toggle('bad-form', isBad);
    demoForm.classList.toggle('good-form', !isBad);
    demoForm.querySelectorAll('.field-help').forEach(h => h.style.display = isBad ? 'none' : '');
  }
  function updateAll(){updateDevice(); updateMenu(); updateContext(); updateText(); updateQuality(); gridOverlay.classList.toggle('show', state.grid);}

  widthRange.addEventListener('input', e => {state.width = Number(e.target.value); updateAll();});
  menuStyle.addEventListener('change', e => {state.menu = e.target.value; updateAll(); showToast(`Menu: ${e.target.options[e.target.selectedIndex].text}`);});
  cardStyle.addEventListener('change', e => {state.card = e.target.value; updateCards(); showToast(`Cards: ${e.target.options[e.target.selectedIndex].text}`);});
  contextStyle.addEventListener('change', e => {state.context = e.target.value; updateContext(); updateText();});
  fontRange.addEventListener('input', e => {document.documentElement.style.setProperty('--demo-font-size', e.target.value+'px'); fontLabel.textContent = e.target.value+'px';});
  document.querySelectorAll('.text-choice').forEach(btn => btn.addEventListener('click', () => {document.querySelectorAll('.text-choice').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); state.text = btn.dataset.text; updateText();}));
  document.querySelectorAll('.quality-choice').forEach(btn => btn.addEventListener('click', () => {document.querySelectorAll('.quality-choice').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); state.quality = btn.dataset.quality; updateQuality(); showToast(state.quality==='bad'?'Modo UX ruim ativado.':'Modo UX boa ativado.');}));
  document.querySelector('#toggleGridOverlay').addEventListener('click', () => {state.grid = !state.grid; gridOverlay.classList.toggle('show', state.grid);});
  document.querySelector('#openModal').addEventListener('click', () => {currentModalMode = deviceFromWidth(state.width) === 'mobile' ? 'sheet' : 'dialog'; openModal();});
  document.querySelector('#showToast').addEventListener('click', () => showToast('Toast: feedback rápido sem interromper a tarefa.'));
  document.querySelector('#validateForm').addEventListener('click', () => {
    const name = document.querySelector('#nameField').value.trim();
    const email = document.querySelector('#emailField').value.trim();
    const fb = document.querySelector('#formFeedback');
    if(!name || !email.includes('@')){fb.textContent = state.quality === 'bad' ? 'Erro.' : 'Preencha nome e um e-mail válido. A mensagem explica o problema.'; fb.className='feedback err';}
    else{fb.textContent='Campos ok! Feedback positivo também faz parte da experiência.'; fb.className='feedback ok';}
  });
  demoHamb.addEventListener('click', () => {
    if(state.menu !== 'drawer' && deviceFromWidth(state.width) !== 'mobile'){state.menu='drawer'; menuStyle.value='drawer'; updateMenu();}
    demoMenu.classList.toggle('open');
    demoDrawerOverlay.classList.toggle('show');
  });
  demoDrawerOverlay.addEventListener('click', () => {demoMenu.classList.remove('open'); demoDrawerOverlay.classList.remove('show');});
  updateAll();
}

function initModalLab(){
  const buttons = document.querySelectorAll('.modal-choice');
  if(!buttons.length) return;
  const text = document.querySelector('#modalModeText');
  const texts = {
    dialog:'Dialog é usado para ações comuns, confirmações ou pequenas tarefas pontuais.',
    alert:'Alert destaca erro crítico, risco ou decisão que exige atenção.',
    sheet:'Bottom sheet é comum no mobile por nascer da parte inferior e combinar com o gesto de toque.',
    side:'Side modal preserva contexto e abre detalhes na lateral.'
  };
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      currentModalMode = btn.dataset.modal;
      text.textContent = texts[currentModalMode];
    });
  });
  const open = document.querySelector('#openModalLab');
  if(open) open.addEventListener('click', openModal);
}

function initGridLab(){
  const visualGrid = document.querySelector('#visualGrid');
  if(!visualGrid) return;
  const gridText = document.querySelector('#gridText');
  const texts = {
    12:'Desktop usa 12 colunas para composições amplas.',
    8:'Tablet reduz a densidade e trabalha bem com 8 colunas.',
    4:'Mobile usa 4 colunas para favorecer leitura e toque.'
  };
  function paint(cols){
    visualGrid.className = 'visual-grid cols-' + cols;
    visualGrid.innerHTML = Array.from({length:Number(cols)},(_,i)=>`<span data-col="${i+1}"></span>`).join('');
    gridText.textContent = texts[cols];
  }
  document.querySelectorAll('.grid-choice').forEach(btn => btn.addEventListener('click', () => {document.querySelectorAll('.grid-choice').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); paint(btn.dataset.cols);}));
  paint(12);
}

function initPriorityLab(){
  const preview = document.querySelector('#priorityPreview');
  if(!preview) return;
  const text = document.querySelector('#priorityText');
  document.querySelectorAll('.priority-choice').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.priority-choice').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const mobile = btn.dataset.priority === 'mobile';
    preview.classList.toggle('mobile-view', mobile);
    text.textContent = mobile ? 'Mobile prioriza CTA, conteúdo principal e transforma tabela em cards.' : 'Desktop comporta sidebar, filtros, analytics e tabela ao mesmo tempo.';
  }));
}

function initPrototype(){
  document.querySelectorAll('.proto-btn').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.proto-screen').forEach(s => s.classList.toggle('active', s.dataset.screen === btn.dataset.target));
  }));
  const modalBtn = document.querySelector('#openModalFromProto');
  if(modalBtn) modalBtn.addEventListener('click', () => {currentModalMode='dialog'; openModal();});
}

function initQuiz(){
  document.querySelectorAll('.quiz .option').forEach(o => o.addEventListener('click', () => {
    const c = o.closest('.card');
    c.querySelectorAll('.option').forEach(x=>x.classList.remove('correct','wrong'));
    if(o.dataset.ok === '1') o.classList.add('correct');
    else {o.classList.add('wrong'); c.querySelector('[data-ok="1"]').classList.add('correct');}
  }));
}

function initRipple(){
  document.querySelectorAll('.btn, .lab-tab, .segmented button').forEach(btn => {
    if(btn.dataset.rippleReady) return;
    btn.dataset.rippleReady = '1';
    btn.addEventListener('click', e => {
      const rect = btn.getBoundingClientRect();
      const span = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      span.className = 'ripple';
      span.style.width = span.style.height = size + 'px';
      span.style.left = (e.clientX - rect.left - size/2) + 'px';
      span.style.top = (e.clientY - rect.top - size/2) + 'px';
      btn.appendChild(span);
      setTimeout(()=>span.remove(),560);
    });
  });
}

function openModal(){
  const backdrop = document.querySelector('#modalBackdrop');
  const modalWindow = document.querySelector('#modalWindow');
  const modalTitle = document.querySelector('#modalTitle');
  const modalText = document.querySelector('#modalText');
  modalWindow.className = 'modal-window ' + currentModalMode;
  const content = {
    dialog:['Confirmação de ação','Um dialog concentra uma tarefa curta sem mudar de tela.'],
    alert:['Atenção necessária','Um alert deve ser usado quando há risco, erro importante ou decisão crítica.'],
    sheet:['Bottom sheet responsivo','No celular, o bottom sheet aparece de baixo para cima e combina melhor com o gesto de toque.'],
    side:['Painel lateral','Um side modal abre detalhes sem tirar totalmente o usuário do contexto principal.']
  };
  modalTitle.textContent = content[currentModalMode][0];
  modalText.textContent = content[currentModalMode][1];
  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden','false');
  document.body.classList.add('lock');
}

function closeModal(){
  document.querySelector('#modalBackdrop').classList.remove('open');
  document.querySelector('#modalBackdrop').setAttribute('aria-hidden','true');
  document.body.classList.remove('lock');
}

function showToast(message){
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(()=>toast.classList.remove('show'),2500);
}

document.addEventListener('click', e => {
  const a = e.target.closest('[data-route]');
  if(a){e.preventDefault(); render(a.dataset.route);}
});

hamb.onclick = () => {
  const open = mainNav.classList.toggle('open');
  hamb.classList.toggle('active', open);
  hamb.setAttribute('aria-expanded', String(open));
};

window.onscroll = () => topbar.classList.toggle('scrolled', scrollY > 15);
window.onhashchange = () => render(location.hash.slice(1) || 'inicio');
document.querySelector('#modalClose').onclick = closeModal;
document.querySelector('#modalCancel').onclick = closeModal;
document.querySelector('#modalBackdrop').addEventListener('click', e => {if(e.target.id === 'modalBackdrop') closeModal();});
document.addEventListener('keydown', e => {if(e.key === 'Escape') closeModal();});
document.addEventListener('DOMContentLoaded', () => render(location.hash.slice(1) || 'inicio'));
