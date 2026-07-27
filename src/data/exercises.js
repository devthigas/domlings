export const exercises = [
  {
    id: "selectors01",
    title: "1. Selecionando por ID (getElementById)",
    category: "Seleção",
    difficulty: "Fácil",
    description: "Use `document.getElementById` para selecionar o elemento com id 'titulo' e altere o seu texto (`textContent`) para 'Olá DOM!'.",
    hint: "Use `const elemento = document.getElementById('titulo');` e depois atribua `elemento.textContent = 'Olá DOM!';`",
    initialHtml: `<div id="app">
  <h1 id="titulo">Texto Antigo</h1>
</div>`,
    initialCode: `// EXERCÍCIO: selectors01.js
// Altere o texto do elemento com ID "titulo" para "Olá DOM!"

function solucao() {
  // TODO: Selecione o elemento #titulo e mude seu textContent
  // DICA: document.getElementById('titulo')

}

solucao();
`,
    expectedHtmlTarget: "Olá DOM!",
    test: (doc) => {
      const el = doc.getElementById('titulo');
      if (!el) return { pass: false, error: "Elemento #titulo não foi encontrado no DOM." };
      if (el.textContent.trim() !== 'Olá DOM!') {
        return { 
          pass: false, 
          error: `Esperado textContent ser 'Olá DOM!', mas obteve '${el.textContent.trim()}'` 
        };
      }
      return { pass: true, message: "Sucesso! #titulo atualizado corretamente." };
    }
  },
  {
    id: "selectors02",
    title: "2. Seleção com CSS Selector (querySelector)",
    category: "Seleção",
    difficulty: "Fácil",
    description: "Use `document.querySelector` para encontrar a primeira `div` com a classe `destaque` e adicione a ela a classe `ativo` via `classList.add`.",
    hint: "Lembre-se que querySelector usa sintaxe CSS de seletores (ex: '.destaque'). Use `el.classList.add('ativo')`.",
    initialHtml: `<div class="container">
  <div class="card destaque">Cartão 1</div>
  <div class="card destaque">Cartão 2</div>
</div>`,
    initialCode: `// EXERCÍCIO: selectors02.js
// Selecione o PRIMEIRO elemento com classe "destaque" e adicione a classe "ativo" a ele.

function solucao() {
  // TODO: Use document.querySelector para selecionar '.destaque'
  // e adicione a classe 'ativo' usando classList.add('ativo')

}

solucao();
`,
    test: (doc) => {
      const el = doc.querySelector('.destaque');
      if (!el) return { pass: false, error: "Elemento com classe '.destaque' não encontrado." };
      if (!el.classList.contains('ativo')) {
        return { pass: false, error: "O elemento '.destaque' não possui a classe 'ativo'." };
      }
      return { pass: true, message: "Sucesso! Classe 'ativo' adicionada ao primeiro '.destaque'." };
    }
  },
  {
    id: "selectors03",
    title: "3. Múltiplos Elementos (querySelectorAll)",
    category: "Seleção",
    difficulty: "Fácil",
    description: "Selecione TODOS os elementos com a classe `item` usando `document.querySelectorAll` e mude a cor de fundo (`style.backgroundColor`) de cada um para `'gold'`.",
    hint: "querySelectorAll retorna um NodeList. Use `.forEach(item => { item.style.backgroundColor = 'gold'; })`.",
    initialHtml: `<ul id="lista">
  <li class="item">Item 1</li>
  <li class="item">Item 2</li>
  <li class="item">Item 3</li>
</ul>`,
    initialCode: `// EXERCÍCIO: selectors03.js
// Selecione todos os elementos com a classe "item" e altere background-color para "gold".

function solucao() {
  // TODO: Use document.querySelectorAll('.item') e altere o estilo de cada um

}

solucao();
`,
    test: (doc) => {
      const items = doc.querySelectorAll('.item');
      if (items.length === 0) return { pass: false, error: "Nenhum elemento com classe '.item' foi encontrado." };
      
      let allGold = true;
      items.forEach((item, idx) => {
        const bg = item.style.backgroundColor;
        if (bg !== 'gold' && bg !== 'rgb(255, 215, 0)') {
          allGold = false;
        }
      });

      if (!allGold) {
        return { pass: false, error: "Nem todos os elementos '.item' têm style.backgroundColor = 'gold'." };
      }
      return { pass: true, message: "Sucesso! Todos os '.item' estão dourados." };
    }
  },
  {
    id: "content01",
    title: "4. Alterando HTML Interno (innerHTML vs textContent)",
    category: "Conteúdo",
    difficulty: "Fácil",
    description: "Altere o conteúdo do `#caixa` para conter uma tag `<strong>` com o texto 'Mensagem Importante'.",
    hint: "Use `elemento.innerHTML = '<strong>Mensagem Importante</strong>';` para interpretar tags HTML.",
    initialHtml: `<div id="caixa">Texto simples</div>`,
    initialCode: `// EXERCÍCIO: content01.js
// Substitua o conteúdo do #caixa por um <strong>Mensagem Importante</strong>

function solucao() {
  // TODO: Use innerHTML no elemento #caixa

}

solucao();
`,
    test: (doc) => {
      const el = doc.getElementById('caixa');
      if (!el) return { pass: false, error: "Elemento #caixa não encontrado." };
      const strong = el.querySelector('strong');
      if (!strong || strong.textContent.trim() !== 'Mensagem Importante') {
        return { pass: false, error: "O #caixa precisa conter uma tag <strong> com 'Mensagem Importante'." };
      }
      return { pass: true, message: "Sucesso! Tag <strong> inserida via innerHTML." };
    }
  },
  {
    id: "attributes01",
    title: "5. Manipulando Atributos (setAttribute)",
    category: "Atributos",
    difficulty: "Fácil",
    description: "Altere o atributo `src` de uma imagem `#foto` para `'https://picsum.photos/200'` e adicione o atributo `alt` com o valor `'Imagem Aleatória'`. ",
    hint: "Use `img.setAttribute('src', '...')` ou `img.src = '...'` e `img.alt = '...'`.",
    initialHtml: `<img id="foto" src="https://via.placeholder.com/150" alt="Placeholder" />`,
    initialCode: `// EXERCÍCIO: attributes01.js
// Altere o src do #foto para "https://picsum.photos/200" e o alt para "Imagem Aleatória"

function solucao() {
  // TODO: Atualize os atributos da imagem #foto

}

solucao();
`,
    test: (doc) => {
      const img = doc.getElementById('foto');
      if (!img) return { pass: false, error: "Elemento #foto não encontrado." };
      if (!img.src.includes('picsum.photos/200')) {
        return { pass: false, error: "O atributo src não é 'https://picsum.photos/200'." };
      }
      if (img.getAttribute('alt') !== 'Imagem Aleatória') {
        return { pass: false, error: "O atributo alt deve ser exatamente 'Imagem Aleatória'." };
      }
      return { pass: true, message: "Sucesso! Atributos da imagem atualizados." };
    }
  },
  {
    id: "styles01",
    title: "6. Modificando Estilos Inline (style)",
    category: "Estilos",
    difficulty: "Médio",
    description: "Altere o elemento `#alerta`: mude a cor do texto para `'white'`, o fundo para `'red'`, e defina a propriedade `display` como `'block'`.",
    hint: "Acesse `el.style.color = 'white'`, `el.style.backgroundColor = 'red'`, e `el.style.display = 'block'`.",
    initialHtml: `<div id="alerta" style="display: none; color: black; background-color: yellow;">
  Atenção!
</div>`,
    initialCode: `// EXERCÍCIO: styles01.js
// Altere o estilo de #alerta: color 'white', backgroundColor 'red', display 'block'

function solucao() {
  // TODO: Modifique as propriedades do elemento #alerta

}

solucao();
`,
    test: (doc) => {
      const el = doc.getElementById('alerta');
      if (!el) return { pass: false, error: "Elemento #alerta não encontrado." };
      if (el.style.display !== 'block') {
        return { pass: false, error: "O display do #alerta deve ser 'block'." };
      }
      if (el.style.color !== 'white' && el.style.color !== 'rgb(255, 255, 255)') {
        return { pass: false, error: "A cor do texto deve ser 'white'." };
      }
      if (el.style.backgroundColor !== 'red' && el.style.backgroundColor !== 'rgb(255, 0, 0)') {
        return { pass: false, error: "A cor de fundo deve ser 'red'." };
      }
      return { pass: true, message: "Sucesso! Estilos inline modificados corretamente." };
    }
  },
  {
    id: "creation01",
    title: "7. Criando e Inserindo Elementos (createElement & appendChild)",
    category: "Criação DOM",
    difficulty: "Médio",
    description: "Crie um novo elemento `<li>`, atribua o texto `'Novo Item'` a ele e adicione-o como último filho da lista `#minha-lista`.",
    hint: "Use `const novoLi = document.createElement('li');`, defina seu textContent e use `lista.appendChild(novoLi)`.",
    initialHtml: `<ul id="minha-lista">
  <li>Item Existente 1</li>
</ul>`,
    initialCode: `// EXERCÍCIO: creation01.js
// Crie um <li> com texto "Novo Item" e insira no #minha-lista

function solucao() {
  // TODO: document.createElement('li'), atribua texto e insira com appendChild

}

solucao();
`,
    test: (doc) => {
      const lista = doc.getElementById('minha-lista');
      if (!lista) return { pass: false, error: "#minha-lista não encontrada." };
      const lis = lista.querySelectorAll('li');
      if (lis.length < 2) return { pass: false, error: "Nenhum novo elemento <li> foi adicionado à lista." };
      const ultimo = lis[lis.length - 1];
      if (ultimo.textContent.trim() !== 'Novo Item') {
        return { pass: false, error: `Texto do novo <li> esperado ser 'Novo Item', mas é '${ultimo.textContent.trim()}'` };
      }
      return { pass: true, message: "Sucesso! Novo <li> criado e adicionado." };
    }
  },
  {
    id: "removal01",
    title: "8. Removendo Elementos (element.remove)",
    category: "Remoção DOM",
    difficulty: "Fácil",
    description: "Encontre o elemento com id `'remover-me'` e remova-o do DOM usando `.remove()`.",
    hint: "Selecione o elemento e chame `el.remove()`.",
    initialHtml: `<div id="container">
  <p>Texto Mantido</p>
  <p id="remover-me">Este parágrafo deve sumir!</p>
</div>`,
    initialCode: `// EXERCÍCIO: removal01.js
// Remova o elemento com ID "remover-me"

function solucao() {
  // TODO: Selecione #remover-me e chame .remove()

}

solucao();
`,
    test: (doc) => {
      const el = doc.getElementById('remover-me');
      if (el) return { pass: false, error: "Elemento #remover-me ainda existe no DOM!" };
      return { pass: true, message: "Sucesso! Elemento removido do DOM." };
    }
  },
  {
    id: "events01",
    title: "9. Event Listeners de Clique (addEventListener)",
    category: "Eventos",
    difficulty: "Médio",
    description: "Adicione um ouvinte de evento de clique ao botão `#btn`. Quando clicado, deve alterar o texto do `#contador` para `'1'`.",
    hint: "Use `btn.addEventListener('click', () => { contador.textContent = '1'; })`. Além disso, para o teste funcionar, execute também o clique ou certifique-se de registrar o evento!",
    initialHtml: `<div>
  <span id="contador">0</span>
  <button id="btn">Incrementar</button>
</div>`,
    initialCode: `// EXERCÍCIO: events01.js
// Adicione um evento 'click' ao #btn para mudar o textContent de #contador para "1"

function solucao() {
  // TODO: Selecione os elementos e adicione addEventListener ao botão

}

solucao();
`,
    test: (doc) => {
      const btn = doc.getElementById('btn');
      const contador = doc.getElementById('contador');
      if (!btn || !contador) return { pass: false, error: "Elementos #btn ou #contador não encontrados." };
      
      // Simula o clique
      btn.click();

      if (contador.textContent.trim() !== '1') {
        return { pass: false, error: `Ao clicar no botão, esperava-se contador = '1', mas foi '${contador.textContent.trim()}'` };
      }
      return { pass: true, message: "Sucesso! Evento de clique funcionou e alterou o contador." };
    }
  },
  {
    id: "events02",
    title: "10. Interceptando Formulários (preventDefault & Form Inputs)",
    category: "Eventos",
    difficulty: "Médio",
    description: "Adicione um ouvinte de evento `submit` ao `#meu-form`. Evite a submissão com `e.preventDefault()` e pegue o valor do input `#nome`, colocando-o no `#resultado`.",
    hint: "Use `form.addEventListener('submit', (e) => { e.preventDefault(); const val = document.getElementById('nome').value; document.getElementById('resultado').textContent = val; })`.",
    initialHtml: `<form id="meu-form">
  <input type="text" id="nome" value="Maria" />
  <button type="submit" id="envio">Enviar</button>
</form>
<p id="resultado"></p>`,
    initialCode: `// EXERCÍCIO: events02.js
// Ao submeter #meu-form: previna o reload com e.preventDefault()
// e escreva o valor do #nome no #resultado

function solucao() {
  // TODO: Adicione evento 'submit' ao #meu-form

}

solucao();
`,
    test: (doc) => {
      const form = doc.getElementById('meu-form');
      const resultado = doc.getElementById('resultado');
      const input = doc.getElementById('nome');
      if (!form || !resultado || !input) return { pass: false, error: "Elementos do formulário não encontrados." };

      input.value = "Dev JavaScript";
      
      // Dispara o evento de submit
      const event = new doc.defaultView.Event('submit', { cancelable: true, bubbles: true });
      form.dispatchEvent(event);

      if (resultado.textContent.trim() !== 'Dev JavaScript') {
        return { 
          pass: false, 
          error: `Esperado #resultado ter 'Dev JavaScript', obtido '${resultado.textContent.trim()}'. Esqueceu o e.preventDefault() ou a leitura do .value?` 
        };
      }
      return { pass: true, message: "Sucesso! Formulário processado sem recarregar a página." };
    }
  },
  {
    id: "traversal01",
    title: "11. Navegando até o Pai Mais Próximo (closest)",
    category: "Navegação",
    difficulty: "Avançado",
    description: "A partir do botão `#fechar`, encontre o seu contêiner pai `.card` usando o método `.closest('.card')` e adicione a classe `escondido` a esse card.",
    hint: "Use `const card = btn.closest('.card');` e `card.classList.add('escondido');`.",
    initialHtml: `<div class="card active">
  <h3>Título do Card</h3>
  <div class="card-actions">
    <button id="fechar">Fechar</button>
  </div>
</div>`,
    initialCode: `// EXERCÍCIO: traversal01.js
// Selecione #fechar, ache o card pai com .closest('.card') e adicione a classe "escondido" a ele

function solucao() {
  // TODO: Use closest('.card') a partir do botão #fechar

}

solucao();
`,
    test: (doc) => {
      const btn = doc.getElementById('fechar');
      if (!btn) return { pass: false, error: "Botão #fechar não encontrado." };
      const card = btn.closest('.card');
      if (!card) return { pass: false, error: "Pai com classe '.card' não foi localizado." };
      if (!card.classList.contains('escondido')) {
        return { pass: false, error: "O card pai não possui a classe 'escondido'." };
      }
      return { pass: true, message: "Sucesso! .closest('.card') encontrou o ancestral correto." };
    }
  },
  {
    id: "delegation01",
    title: "12. Delegação de Eventos (Event Delegation)",
    category: "Delegação",
    difficulty: "Avançado",
    description: "Adicione APENAS UM listener de clique no `#lista-tarefas`. Quando um botão com a classe `.btn-deletar` dentro da lista for clicado, remova a `<li>` correspondente.",
    hint: "No listener do `#lista-tarefas`, cheque `if (e.target.classList.contains('btn-deletar')) { e.target.closest('li').remove(); }`.",
    initialHtml: `<ul id="lista-tarefas">
  <li id="item-1">Comprar café <button class="btn-deletar">X</button></li>
  <li id="item-2">Estudar DOM <button class="btn-deletar">X</button></li>
</ul>`,
    initialCode: `// EXERCÍCIO: delegation01.js
// Registre clique em #lista-tarefas. Se e.target tiver classe 'btn-deletar', remova a <li> pai!

function solucao() {
  // TODO: Delegação de eventos no elemento pai #lista-tarefas

}

solucao();
`,
    test: (doc) => {
      const lista = doc.getElementById('lista-tarefas');
      if (!lista) return { pass: false, error: "#lista-tarefas não encontrada." };
      const item1 = doc.getElementById('item-1');
      if (!item1) return { pass: false, error: "#item-1 não encontrado." };
      const btnDel = item1.querySelector('.btn-deletar');
      if (!btnDel) return { pass: false, error: "Botão de deletar não encontrado dentro do item 1." };

      // Clica no botão de deletar do item 1
      btnDel.click();

      const item1Depois = doc.getElementById('item-1');
      if (item1Depois) {
        return { pass: false, error: "Ao clicar em .btn-deletar, o #item-1 não foi removido." };
      }
      return { pass: true, message: "Sucesso! Delegação de evento removeu a <li> dinamicamente." };
    }
  }
];
