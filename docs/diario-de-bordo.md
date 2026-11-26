# Diário de bordo - EcoLógica Soluções

Registro das decisões, aprendizados, dificuldades e soluções da Atividade A05 (MVP) até a A06 (entrega final).

> Revise as datas e complete com os detalhes que você lembrar (conversas com o professor, testes feitos etc.).

---

### 08/10/2026 - Início do projeto (A05)
* **Decisão:** tema "Sustentabilidade e Impacto Social" com foco em uma consultoria fictícia de energia limpa e acessibilidade, a **EcoLógica Soluções**.
* **Atividade:** leitura do template de escopo e primeira versão do documento.
* **Aprendizado:** como escrever objetivos, público-alvo e critérios de aceitação de um projeto.

### 21/10/2026 - Escopo, identidade visual e Home (MVP)
* **Decisão:** paleta de verdes (#164b36, #23734f, #e8f4ec) com foco amarelo (#ffbf47) para foco do teclado; logotipo com folha + engrenagem (natureza + tecnologia).
* **Atividade:** escopo finalizado (`EscopoEcoLogica.docx`), `index.html` com HTML semântico, slides do MVP e prints no celular e no desktop.
* **Dificuldade:** organizar logo à esquerda e botões de acessibilidade + menu à direita.
* **Solução:** cabeçalho com Flexbox e menu em CSS Grid de 5 colunas.

### 22/10/2026 - Apresentação do MVP
* Apresentação da Home e do escopo para o professor/cliente.
* Pontos de melhoria anotados (ver `relatorio-melhorias.md`).

### 05/11/2026 - Conteúdo multimídia e imagens
* **Atividade:** gravação do vídeo institucional e do podcast; seleção das imagens de painéis solares e rampas de acesso.
* **Aprendizado:** uso das tags `<video controls poster>`, `<audio controls>` e `<iframe>` do Google Maps.
* **Dificuldade:** o arquivo do podcast ficou grande (≈ 37 MB), o que deixa a página de mídia lenta e passa do limite de 25 MB do upload pelo site do GitHub.
* **Solução (12/11/2026):** áudio convertido com FFmpeg para AAC mono a 64 kbps, ideal para voz. Ficou com ≈ 9,7 MB (redução de 74%) e a mesma duração (19 min 22 s).

### 06/11/2026 - Construção das 10 páginas
* **Atividade:** criação das páginas internas reaproveitando o cabeçalho e o rodapé da Home; criação do `style1.css` para as páginas internas.
* **Recursos de acessibilidade em JavaScript:** modo daltônico (salvo no `localStorage`), leitura da página em voz (Web Speech API) e aumento de texto.
* **Atividade:** página de notícias com `details/summary` e orçamento com tabela de custos.

### 12/11/2026 - Revisão final para a A06 e preparação do deploy
* **Organização:** arquivos separados nas pastas `css/`, `js/`, `img/`, `assets/` e `docs/`, como pede a atividade. Arquivos que não fazem parte do site foram para `_fora_do_site/` (ignorada pelo Git).
* **Correções de HTML:** título e `meta description` próprios em cada página (antes todas tinham o título "Sobre Nós"); `id="conteudo"` no `<main>` de todas as páginas para o link "Pular para o conteúdo" funcionar; `id="menu-principal"` no `<nav>` (o botão do menu apontava para um id que não existia); removido o atributo obsoleto `border="1"` da tabela; `width="100%"` do iframe (inválido no W3C) trocado por CSS.
* **Correções de mídia:** o poster do vídeo apontava para um arquivo que não existia; o tipo do áudio `.m4a` estava como `audio/mpeg` (correto: `audio/mp4`).
* **Conteúdo:** página de orçamento passou a comparar 3 hospedagens (Railway, Vercel, Netlify) e 3 domínios; impacto ganhou fontes oficiais (EPE e IBGE); contato ganhou dados fictícios, mais campos e a equipe; acessibilidade ganhou a lista completa de medidas.
* **Acessibilidade:** texto em `rem` para o botão de aumentar texto funcionar em todo o site; `aria-pressed` nos botões de acessibilidade; destaque da página atual no menu (`aria-current`); painéis escuros atrás do texto para garantir contraste sobre a foto de fundo.
* **JavaScript:** validação extra do formulário (mensagens em português, data mínima = hoje, telefone só com números, mensagem de sucesso).
* **Deploy:** criados `package.json` e `serve.json` para o Railway servir o site estático.
* **Aprendizado:** o Railway precisa de um comando de início (`npm start`) e usa a variável `PORT`; links relativos devem respeitar maiúsculas e minúsculas porque o servidor do Railway é Linux.

### 12/11/2026 - Deploy no Railway
* **Atividade:** código enviado ao GitHub (https://github.com/JeehSilphis/EcoLogica-Solucoes-) por cima do histórico do MVP; repositório ligado ao Railway (plano Free/Trial) com deploy automático; domínio gerado em Settings > Networking > Generate Domain.
* **URL publicada:** https://ecologica-solucoes-production.up.railway.app (HTTPS; o endereço http:// redireciona para https://).
* **Dificuldade:** o endereço principal (/) dava erro 404, porque o servidor `serve` estava configurado sem "cleanUrls" e sem listagem de pastas, então não procurava o index.html.
* **Solução:** regra de rewrite de "/" para "/index.html" no `serve.json`; o Railway publicou a correção sozinho após o `git push`.
* **Testes no site publicado:** as 10 páginas, CSS, JS, imagens, vídeo e podcast responderam sem erro; formulário validado; layout no celular conferido; W3C sem erros.

### 15/11/2026 - Novo domínio e nova validação no W3C
* **Decisão:** o domínio gerado pelo Railway foi trocado por um endereço mais curto e fácil de apresentar: **https://ecologica.up.railway.app** (Settings > Networking). O endereço antigo (ecologica-solucoes-production.up.railway.app) deixou de funcionar.
* **Atividade:** URLs atualizadas nos READMEs e na documentação; as 10 páginas validadas de novo no validator.w3.org pela URL nova.
* **Dificuldade:** o validator.w3.org usa proteção anti-robô (Cloudflare) e bloqueia muitas validações seguidas (erro 429).
* **Solução:** validar uma página por vez, com intervalo entre elas, depois de passar pela verificação "Confirme que é humano".

### 19/11/2026 - Aula 10 (JavaScript): validação da mensagem do formulário
* **Atividade da aula:** impedir o envio do formulário de contato quando o campo "Mensagem" tiver menos de 10 caracteres, mostrando uma mensagem de erro em vermelho abaixo do campo.
* **Como foi feito:** no `script.js`, o evento `submit` usa `event.preventDefault()`, conta os caracteres da mensagem com `trim().length` e, se forem menos de 10, mostra o erro em um `<span>` com `role="alert"` (ligado ao campo por `aria-describedby`), deixa a borda vermelha e coloca o foco no campo. O erro some sozinho quando a pessoa completa os 10 caracteres (evento `input`).
* **Decisão:** usar um vermelho claro (#ff9a92), porque o vermelho puro sobre o fundo verde-escuro do formulário não teria o contraste mínimo de 4,5:1.
* **Testes:** 6 de 6 aprovados no site publicado (5 caracteres, só espaços, exatamente 10, erro que some ao completar e os demais campos ainda validados pelo HTML5); W3C sem erros.

### 20/11/2026 - Aula 10 (JavaScript): vídeo sobre reciclagem na página de mídia
* **Atividade da aula:** inserir em midia.html um vídeo do YouTube sobre reciclagem usando `<iframe>` e criar um botão abaixo dele que mostra um alerta com `addEventListener`.
* **Escolha do vídeo:** "Coleta Seletiva", do canal Momento Ambiental (categoria Educação, 7 minutos). Antes de usar, foi conferido que o YouTube permite incorporar esse vídeo em outros sites.
* **Como foi feito:** o iframe usa o endereço `youtube-nocookie.com` (o YouTube não grava cookies de rastreamento até a pessoa dar o play), tem `title` para leitores de tela e fica dentro da caixa `.iframe-responsivo`, que mantém a proporção 16:9 em qualquer tela. O botão "Já assisti ao vídeo" usa `addEventListener('click')` para mostrar o aviso "Você assistiu ao vídeo sobre reciclagem! Apoie a EcoLógica."
* **Dificuldade:** num dos testes automáticos, o player parecia não carregar. **Solução:** o print mostrou que ele carregava normalmente; o teste é que procurava o player no lugar errado, porque o Chrome abre o YouTube num processo separado.
* **Testes:** 4 de 4 aprovados no site publicado (vídeo carregado, clique, tecla Enter e celular sem rolagem lateral); W3C sem erros.

### 26/11/2026 - Formulário enviado para o e-mail da equipe (Web3Forms)
* **Motivo:** nas apresentações, o professor cobrou que as informações do formulário cheguem de verdade a um e-mail.
* **Decisão:** como o site é estático (sem servidor próprio), foi usado o serviço gratuito **Web3Forms** (250 envios por mês). Ele recebe os dados e envia para o e-mail cadastrado, sem mostrar esse e-mail no código do site. A chave de acesso no HTML é pública por natureza: ela só permite mandar mensagens para esse formulário.
* **Como foi feito:** o `<form>` passou a apontar para `https://api.web3forms.com/submit`, com campos ocultos para a chave, o assunto e o remetente, e um campo invisível contra robôs de spam (`botcheck`). No `script.js`, depois de todas as validações (HTML5 e mensagem com 10 caracteres), a função `enviarPorEmail()` manda os dados com `fetch` e `FormData`, mostra "Enviando...", desativa o botão durante o envio e exibe sucesso ou erro. O serviço escolhido vai com o nome por extenso (ex.: "Energia solar").
* **Cuidados:** se o envio falhar ou a internet cair, aparece um aviso e os dados digitados não são apagados. Se o JavaScript não carregar, o próprio formulário HTML envia para o Web3Forms. O texto acima do formulário avisa que os dados são enviados por e-mail pelo Web3Forms (LGPD).
* **Testes:** 4 de 4 aprovados com o envio simulado (dados corretos enviados com a chave certa, falha do serviço, sem internet e mensagem curta ainda bloqueada); W3C sem erros no `contato.html`. O teste com envio real fica a cargo da equipe, conferindo a chegada do e-mail.

### 26/11/2026 - Vídeo do YouTube trocado por um sobre energias renováveis
* **Decisão:** o vídeo de reciclagem da Aula 10 foi trocado por **"ODS #7: Energias renováveis"**, da série IBGE Explica (canal oficial do IBGE, 4 minutos), que combina melhor com o tema do site (energia limpa) e com o ODS 7 citado na apresentação.
* **Antes de usar:** foi conferido que o vídeo permite incorporação em outros sites e que tem legendas automáticas em português (botão CC).
* **Como foi feito:** em `midia.html` mudaram o título, a descrição, o endereço do iframe (`youtube-nocookie.com/embed/Qi5EQ_n0DNo`), o `title` e o link da fonte. O botão passou a se chamar `btn-video-energia` e o aviso diz "Você assistiu ao vídeo sobre energias renováveis! Apoie a EcoLógica." A atividade da Aula 10 (iframe + botão com `addEventListener`) continua igual.
* **Testes:** 4 de 4 (vídeo carregado, clique, Enter e celular sem rolagem lateral); W3C sem erros.

### 26/11/2026 - Logotipos do alto contraste e espera do envio
* **Logotipos:** dois logotipos novos com fundo preto em `img/`: `logo-contraste.png` (verde) para o alto contraste e `logo-daltonico-contraste.png` (azul) para o alto contraste junto com o modo daltônico. As imagens originais (cerca de 1 MB cada) foram reduzidas para 500 × 500 px (cerca de 185 KB), o mesmo tamanho do `logo.png`. A função `atualizarLogo()` do `script.js` troca o `src` do logotipo sempre que um dos dois botões é clicado e quando a página abre. No alto contraste, o filtro azul do modo daltônico é desligado, porque a versão azul já vem pronta.
* **Dificuldade:** no envio real, o formulário ficava parado em "Enviando sua solicitação...". Um teste mostrou que o FormSubmit pode levar mais de 30 segundos para responder.
* **Solução:** o aviso agora diz que o envio pode levar até 1 minuto, e um `AbortController` cancela a espera depois de 90 segundos, mostrando o aviso de erro em vez de ficar parado para sempre.
* **Testes:** logotipo certo nos 4 modos (normal, daltônico, alto contraste e os dois juntos), na Home e nas páginas internas, mantido ao trocar de página (9 de 9); formulário 9 de 9; W3C sem erros.

### 26/11/2026 - Troca do Web3Forms pelo FormSubmit
* **Dificuldade:** no primeiro envio real, o formulário mostrou "Não foi possível enviar agora". Um teste direto no site publicado mostrou a resposta do Web3Forms: *"Form submissions from this domain TLD is blocked"*. O serviço bloqueia formulários de endereços `.railway.app`, muito usados para spam.
* **Solução:** troca para o **FormSubmit** (gratuito, sem limite de envios e sem conta). O `<form>` aponta para `https://formsubmit.co/<e-mail da equipe>`, e o JavaScript envia pela versão `ajax` desse endereço, que responde em JSON. Campos ocultos: `_subject` (assunto do e-mail), `_template` (dados em tabela), `_captcha` e `_honey` (campo invisível contra robôs). Todas as validações continuam iguais.
* **Ativação:** no primeiro envio, o FormSubmit manda um e-mail de ativação para a equipe ("Activate Form"); depois disso, os envios chegam normalmente. Depois da ativação, o e-mail no código pode ser trocado pelo código aleatório que o FormSubmit envia, para o endereço não ficar visível.
* **Testes:** 9 de 9 aprovados com o envio simulado; W3C sem erros.

### 26/11/2026 - E-mail com domínio real, alto contraste e transcrições
Itens cobrados pelo professor nas apresentações.
* **E-mail com domínio real e completo:** o campo ganhou um `pattern` que exige o domínio completo (`nome@empresa.com.br`; `maria@empresa` deixa de ser aceito). No envio, o JavaScript consulta o DNS público do Google (`dns.google/resolve`, registro MX) para saber se o domínio existe e recebe e-mails. Domínios inventados ou digitados errado, como `gmial.com`, mostram um aviso em vermelho abaixo do campo. Só o domínio é consultado, nunca o e-mail inteiro. A consulta tem limite de 4 segundos e, sem internet, não trava o formulário. **Limite conhecido:** a consulta confirma o domínio, não a caixa de e-mail; isso exigiria mandar um e-mail de confirmação.
* **Alto contraste:** novo botão "◐ Clique aqui para alto contraste" no cabeçalho das 10 páginas. Ele coloca a classe `alto-contraste` no `body`: fundo preto, texto branco, links amarelos sublinhados e bordas brancas (contraste acima de 19:1). O logotipo ganha um fundo branco para continuar legível. Usa `aria-pressed` e fica salvo no `localStorage`, como o modo daltônico.
* **Transcrições (WCAG 1.2.1 e 1.2.2):** a página de mídia ganhou "Clique para ler a transcrição" (com `details`/`summary`) no vídeo institucional e no podcast, e o vídeo ganhou legenda em português (`<track>` com o arquivo `assets/legenda-video.vtt`). As transcrições foram geradas com reconhecimento de voz (Whisper) e revisadas. Para o vídeo do YouTube, a página explica como ativar as legendas automáticas em português do próprio YouTube.
* **Testes:** validação do e-mail 9 de 9 (domínio incompleto, `gmial.com`, domínio inventado, gmail.com e fatec.sp.gov.br); alto contraste conferido em computador e celular, mantido ao trocar de página; W3C sem erros nas 10 páginas e nos 2 CSS.

---

## Uso de Inteligência Artificial no projeto

Conforme as Aulas 08 e 09 (ética e uso responsável da IA), declaro que usei IA generativa como **assistente** neste projeto. A IA ajudou a sugerir código, revisar erros e testar o site publicado. Todas as decisões, a revisão do resultado e a aprovação final foram minhas. Nenhum dado pessoal real foi colado nos prompts (LGPD).

* **Ferramenta:** Claude (Anthropic), pelo aplicativo Claude Code.
* **Onde ajudou:** organização das pastas para o deploy, correções apontadas pelo W3C, revisão de acessibilidade, scripts de teste automático (teclado, formulário e vídeo) e prints de evidência.
* **Como revisei:** cada mudança foi conferida no navegador, validada no W3C Validator, testada com o teclado e publicada com um commit de mensagem clara. Quando o resultado não ficou como eu queria, desfiz a mudança.

### Prompt 1 · 19/11/2026 · Formulário com mensagem mínima (Aula 10)
* **Prompt (resumido):** "Hoje o professor deu a aula de JavaScript e pediu para implementar a parte do formulário: não deixar enviar se a mensagem tiver menos de 10 caracteres e mostrar o erro em vermelho abaixo do campo. Nosso formulário já tem esse código? Mexa só no formulário."
* **Resultado:** ajustado. A IA mostrou que o formulário já tinha validação HTML5, mas ainda não tinha a regra dos 10 caracteres, e sugeriu a função `validarMensagem()` com `preventDefault()` e `trim().length`.
* **O que mudei:** pedi para mexer só no formulário, sem alterar o visual. O vermelho puro não tinha contraste suficiente no fundo verde-escuro, então troquei por um vermelho claro (#ff9a92).
* **O que aprendi:** o JavaScript complementa a validação do HTML5. O `role="alert"` e o `aria-describedby` fazem o leitor de tela anunciar o erro.

### Prompt 2 · 20/11/2026 · Vídeo sobre reciclagem na página de mídia (Aula 10)
* **Prompt (resumido):** "Pode criar na página de mídia um vídeo do YouTube sobre reciclagem com iframe e um botão abaixo dele que mostra um alerta usando addEventListener."
* **Resultado:** aceito depois de conferir. Antes de inserir o vídeo, conferi que o YouTube permite incorporá-lo em outros sites.
* **O que mudei:** usei o endereço `youtube-nocookie.com` (sem cookies de rastreamento antes do play), coloquei `title` no iframe e mantive o vídeo responsivo em 16:9.
* **O que aprendi:** iframes precisam de `title` para acessibilidade. Um teste automático pode falhar por causa do próprio teste: o print mostrou que o vídeo carregava normalmente.

### Prompt 3 · 15/11/2026 · Ajustes pedidos pelo professor (prompt vago × específico)
* **Prompt (resumido):** "O professor falou para eu ajustar a parte de acessibilidade, o ler a página, a página do orçamento_hospedagem e o layout do site."
* **Resultado:** rejeitado e desfeito. Como o pedido estava vago, a IA mudou o layout além do que eu queria, e o site deixou de ficar como era.
* **O que mudei:** desfiz as mudanças com `git revert`, voltando para a versão com os 2 arquivos CSS originais. Depois passei a fazer pedidos específicos, dizendo o arquivo, o que mudar e o que **não** mudar, por exemplo: "mexa só no formulário".
* **O que aprendi:** na prática, foi o que a Aula 08 mostra no slide "prompt vago × prompt específico". Um bom prompt precisa ter contexto, objetivo, formato e restrições. A IA pode errar ou exagerar, e por isso cada mudança deve ser revisada antes do commit, e o Git permite voltar atrás com segurança.

