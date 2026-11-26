// ==========================================
// 1. MENU DE NAVEGAÇÃO ACESSÍVEL (CELULAR)
// ==========================================
const botaoMenu = document.getElementById("menu-toggle");
const menuPrincipal = document.getElementById("menu-principal");

function fecharMenu() {
    if (menuPrincipal) {
        menuPrincipal.classList.remove("aberto");
    }
    if (botaoMenu) {
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu de navegação");
    }
}

if (botaoMenu && menuPrincipal) {
    botaoMenu.addEventListener("click", () => {
        const estaAberto = botaoMenu.getAttribute("aria-expanded") === "true";

        botaoMenu.setAttribute("aria-expanded", String(!estaAberto));
        botaoMenu.setAttribute(
            "aria-label",
            estaAberto ? "Abrir menu de navegação" : "Fechar menu de navegação"
        );

        menuPrincipal.classList.toggle("aberto", !estaAberto);
    });

    menuPrincipal.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", fecharMenu);
    });

    // Tecla Esc fecha o menu e devolve o foco para o botão
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && menuPrincipal.classList.contains("aberto")) {
            fecharMenu();
            botaoMenu.focus();
        }
    });
}

// ==========================================
// Funções auxiliares para salvar preferências
// (o navegador pode bloquear o localStorage)
// ==========================================
function lerPreferencia(chave) {
    try {
        return localStorage.getItem(chave);
    } catch (erro) {
        return null;
    }
}

function salvarPreferencia(chave, valor) {
    try {
        localStorage.setItem(chave, valor);
    } catch (erro) {
        // Sem armazenamento: o recurso funciona, mas não fica salvo
    }
}

// ==========================================
// 2. MODO DALTONISMO
// ==========================================
const btnDaltonismo = document.getElementById("btn-daltonismo");

if (lerPreferencia("modo-daltonismo") === "ativo") {
    document.body.classList.add("modo-daltonismo");
}

if (btnDaltonismo) {
    btnDaltonismo.setAttribute(
        "aria-pressed",
        String(document.body.classList.contains("modo-daltonismo"))
    );

    btnDaltonismo.addEventListener("click", () => {
        const ativo = document.body.classList.toggle("modo-daltonismo");
        btnDaltonismo.setAttribute("aria-pressed", String(ativo));
        salvarPreferencia("modo-daltonismo", ativo ? "ativo" : "inativo");
        atualizarLogo();
    });
}

// ==========================================
// 2B. ALTO CONTRASTE (fundo preto, texto branco e links amarelos)
// ==========================================
const btnContraste = document.getElementById("btn-contraste");

if (lerPreferencia("alto-contraste") === "ativo") {
    document.body.classList.add("alto-contraste");
}

if (btnContraste) {
    btnContraste.setAttribute(
        "aria-pressed",
        String(document.body.classList.contains("alto-contraste"))
    );

    btnContraste.addEventListener("click", () => {
        const ativo = document.body.classList.toggle("alto-contraste");
        btnContraste.setAttribute("aria-pressed", String(ativo));
        salvarPreferencia("alto-contraste", ativo ? "ativo" : "inativo");
        atualizarLogo();
    });
}

// Logotipo de acordo com o modo: verde (normal), fundo preto (alto contraste)
// e azul com fundo preto (alto contraste + daltonismo). No modo só daltônico,
// o CSS deixa o logotipo azul com um filtro.
function atualizarLogo() {
    const logo = document.querySelector(".img-logo");
    if (!logo) {
        return;
    }

    const contraste = document.body.classList.contains("alto-contraste");
    const daltonico = document.body.classList.contains("modo-daltonismo");
    let arquivo = "img/logo.png";

    if (contraste && daltonico) {
        arquivo = "img/logo-daltonico-contraste.png";
    } else if (contraste) {
        arquivo = "img/logo-contraste.png";
    }

    if (logo.getAttribute("src") !== arquivo) {
        logo.setAttribute("src", arquivo);
    }
}

atualizarLogo();

// ==========================================
// 3. ANO ATUAL NO RODAPÉ
// ==========================================
const anoAtual = document.getElementById("ano-atual");
if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}

// ==========================================
// 4. AUMENTAR TEXTO (BAIXA VISÃO)
// ==========================================
const btnZoom = document.getElementById("btn-zoom");
const TEXTO_ZOOM_LIGADO = "- Clique aqui para reduzir o tamanho do texto";
const TEXTO_ZOOM_DESLIGADO = "+ Clique aqui para aumentar o tamanho do texto";

function aplicarZoom(ativo) {
    document.documentElement.classList.toggle("zoom-ativo", ativo);
    if (btnZoom) {
        btnZoom.textContent = ativo ? TEXTO_ZOOM_LIGADO : TEXTO_ZOOM_DESLIGADO;
        btnZoom.setAttribute("aria-pressed", String(ativo));
    }
}

aplicarZoom(lerPreferencia("zoom") === "ativo");

if (btnZoom) {
    btnZoom.addEventListener("click", () => {
        const ativo = !document.documentElement.classList.contains("zoom-ativo");
        aplicarZoom(ativo);
        salvarPreferencia("zoom", ativo ? "ativo" : "inativo");
    });
}

// ==========================================
// 5. LEITURA DA PÁGINA EM VOZ ALTA (Web Speech API)
// ==========================================
const btnLeitor = document.getElementById("btn-leitor");
const TEXTO_LEITOR = "🔊 Clique aqui para ouvir a página";

if (btnLeitor) {
    if (!("speechSynthesis" in window)) {
        // Navegador sem suporte: esconde o botão para não confundir
        btnLeitor.hidden = true;
    } else {
        let estaLendo = false;

        const pararLeitura = () => {
            window.speechSynthesis.cancel();
            estaLendo = false;
            btnLeitor.textContent = TEXTO_LEITOR;
            btnLeitor.setAttribute("aria-pressed", "false");
        };

        btnLeitor.addEventListener("click", () => {
            if (estaLendo) {
                pararLeitura();
                return;
            }

            const conteudo = document.querySelector("main") || document.body;
            const fala = new SpeechSynthesisUtterance(conteudo.innerText);
            fala.lang = "pt-BR";
            fala.rate = 1.1;
            fala.onend = pararLeitura;

            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(fala);
            estaLendo = true;
            btnLeitor.textContent = "🔇 Parar leitura";
            btnLeitor.setAttribute("aria-pressed", "true");
        });

        // Para a leitura ao sair da página
        window.addEventListener("pagehide", () => window.speechSynthesis.cancel());
    }
}

// ==========================================
// 6. FORMULÁRIO DE CONTATO (validação extra)
// ==========================================
const formulario = document.getElementById("form-contato");
const statusFormulario = document.getElementById("status-formulario");

if (formulario && statusFormulario) {
    const campoData = document.getElementById("data");
    const campoTelefone = document.getElementById("telefone");

    // Data mínima = hoje (não deixa agendar no passado)
    if (campoData) {
        const hoje = new Date();
        hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
        campoData.min = hoje.toISOString().slice(0, 10);
    }

    // Remove tudo que não for número enquanto a pessoa digita o telefone
    if (campoTelefone) {
        campoTelefone.addEventListener("input", () => {
            campoTelefone.value = campoTelefone.value.replace(/\D/g, "").slice(0, 11);
        });
    }

    // Mensagens de erro em português e mais claras
    const mensagens = {
        nome: "Digite seu nome completo usando apenas letras (mínimo de 3).",
        email: "Digite um e-mail completo, com o domínio, por exemplo: nome@empresa.com.br.",
        telefone: "Digite o telefone com DDD, apenas números (10 ou 11 dígitos).",
        data: "Escolha uma data a partir de hoje.",
        funcionarios: "Informe um número de funcionários a partir de 1.",
        servico: "Selecione o serviço de interesse.",
        lgpd: "É preciso autorizar o uso dos dados para enviarmos a resposta."
    };

    formulario.querySelectorAll("input, select, textarea").forEach((campo) => {
        campo.addEventListener("invalid", () => {
            if (mensagens[campo.name]) {
                campo.setCustomValidity(mensagens[campo.name]);
            }
            campo.setAttribute("aria-invalid", "true");

            // Mostra também o aviso geral abaixo do botão de envio
            statusFormulario.className = "status-formulario erro";
            statusFormulario.textContent = "Há campos com erro. Corrija os campos destacados em amarelo e envie novamente.";
        });

        const limpar = () => {
            campo.setCustomValidity("");
            campo.removeAttribute("aria-invalid");
        };
        campo.addEventListener("input", limpar);
        campo.addEventListener("change", limpar);
    });

    // Mensagem: precisa ter pelo menos 10 caracteres (validação feita só com JavaScript)
    const campoMensagem = document.getElementById("mensagem");
    const erroMensagem = document.getElementById("erro-mensagem");
    const MINIMO_MENSAGEM = 10;

    function validarMensagem() {
        const tamanho = campoMensagem.value.trim().length;

        if (tamanho < MINIMO_MENSAGEM) {
            erroMensagem.innerText = "A mensagem precisa ter pelo menos " + MINIMO_MENSAGEM +
                " caracteres (você digitou " + tamanho + ").";
            campoMensagem.classList.add("campo-erro");
            campoMensagem.setAttribute("aria-invalid", "true");
            return false;
        }

        erroMensagem.innerText = "";
        campoMensagem.classList.remove("campo-erro");
        campoMensagem.removeAttribute("aria-invalid");
        return true;
    }

    // Depois do primeiro erro, a mensagem some assim que a pessoa completa os 10 caracteres
    if (campoMensagem && erroMensagem) {
        campoMensagem.addEventListener("input", () => {
            if (erroMensagem.innerText !== "") {
                validarMensagem();
            }
        });
    }

    // E-mail: o domínio (parte depois do @) precisa existir e receber e-mails.
    // A consulta é feita no DNS público do Google; só o domínio é enviado, nunca o e-mail inteiro.
    const campoEmail = document.getElementById("email");
    const erroEmail = document.getElementById("erro-email");
    const dominiosConferidos = {};

    async function dominioRecebeEmail(dominio) {
        if (dominio in dominiosConferidos) {
            return dominiosConferidos[dominio];
        }

        const controle = new AbortController();
        const limite = setTimeout(() => controle.abort(), 4000); // espera no máximo 4 segundos

        try {
            const resposta = await fetch(
                "https://dns.google/resolve?name=" + encodeURIComponent(dominio) + "&type=MX",
                { signal: controle.signal }
            );
            const dns = await resposta.json();

            // Status 0 = domínio encontrado; registro MX (tipo 15) = servidor que recebe e-mails
            const recebe = dns.Status === 0 && Array.isArray(dns.Answer) &&
                dns.Answer.some((registro) => registro.type === 15 && !/^0 \.?$/.test(registro.data));

            dominiosConferidos[dominio] = recebe;
            return recebe;
        } catch (erro) {
            return true; // sem internet ou consulta fora do ar: não impede o envio
        } finally {
            clearTimeout(limite);
        }
    }

    function mostrarErroEmail(texto) {
        erroEmail.innerText = texto;
        campoEmail.classList.toggle("campo-erro", texto !== "");
        if (texto) {
            campoEmail.setAttribute("aria-invalid", "true");
        } else {
            campoEmail.removeAttribute("aria-invalid");
        }
    }

    if (campoEmail && erroEmail) {
        campoEmail.addEventListener("input", () => mostrarErroEmail(""));
    }

    formulario.addEventListener("submit", async (evento) => {
        evento.preventDefault(); // impede o envio enquanto o formulário é validado
        statusFormulario.className = "status-formulario";

        if (!formulario.checkValidity()) {
            statusFormulario.textContent = "Há campos com erro. Corrija os campos destacados e envie novamente.";
            statusFormulario.classList.add("erro");
            formulario.reportValidity();
            return;
        }

        if (campoMensagem && erroMensagem && !validarMensagem()) {
            statusFormulario.textContent = "Há campos com erro. Corrija a mensagem e envie novamente.";
            statusFormulario.classList.add("erro");
            campoMensagem.focus();
            return;
        }

        if (campoEmail && erroEmail) {
            const botaoEnviar = formulario.querySelector('button[type="submit"]');
            const dominio = campoEmail.value.trim().split("@").pop().toLowerCase();

            botaoEnviar.disabled = true;
            statusFormulario.textContent = "Conferindo o e-mail...";
            const recebe = await dominioRecebeEmail(dominio);
            botaoEnviar.disabled = false;

            if (!recebe) {
                mostrarErroEmail("O domínio \"" + dominio + "\" não existe ou não recebe e-mails. Confira se digitou certo.");
                statusFormulario.textContent = "Há campos com erro. Corrija o e-mail e envie novamente.";
                statusFormulario.classList.add("erro");
                campoEmail.focus();
                return;
            }
        }

        enviarPorEmail();
    });

    // Envia os dados validados para o e-mail da equipe pelo serviço FormSubmit
    async function enviarPorEmail() {
        const botaoEnviar = formulario.querySelector('button[type="submit"]');
        const nome = document.getElementById("nome").value.trim().split(" ")[0];
        const dados = new FormData(formulario);

        // Manda o nome do serviço escolhido (ex.: "Energia solar") em vez do código interno
        const campoServico = document.getElementById("servico");
        if (campoServico) {
            dados.set("servico", campoServico.options[campoServico.selectedIndex].text);
        }

        botaoEnviar.disabled = true;
        statusFormulario.textContent = "Enviando sua solicitação... Isso pode levar até 1 minuto, não feche a página.";

        // O FormSubmit às vezes demora mais de 30 segundos; depois de 90 segundos o envio é cancelado
        const controle = new AbortController();
        const limite = setTimeout(() => controle.abort(), 90000);

        try {
            // Versão "ajax" do endereço: o FormSubmit responde em JSON e a página não é trocada
            const enderecoAjax = formulario.action.replace("formsubmit.co/", "formsubmit.co/ajax/");
            const resposta = await fetch(enderecoAjax, {
                method: "POST",
                headers: { Accept: "application/json" },
                body: dados,
                signal: controle.signal
            });
            const resultado = await resposta.json();

            // O FormSubmit devolve success como texto ("true" ou "false")
            if (!resposta.ok || String(resultado.success) !== "true") {
                throw new Error(resultado.message || "Falha no envio");
            }

            statusFormulario.textContent =
                "Obrigado, " + nome + "! Sua solicitação foi enviada para a equipe da EcoLógica. " +
                "Entraremos em contato em até 2 dias úteis.";
            statusFormulario.classList.add("sucesso");
            formulario.reset();
        } catch (erro) {
            statusFormulario.textContent =
                "Não foi possível enviar agora. Verifique sua internet e tente de novo em alguns minutos.";
            statusFormulario.classList.add("erro");
        } finally {
            clearTimeout(limite);
            botaoEnviar.disabled = false;
        }
    }
}

// ==========================================
// 7. BOTÃO ABAIXO DO VÍDEO SOBRE ENERGIAS RENOVÁVEIS (midia.html)
// ==========================================
const btnVideoEnergia = document.getElementById("btn-video-energia");

if (btnVideoEnergia) {
    btnVideoEnergia.addEventListener("click", () => {
        alert("Você assistiu ao vídeo sobre energias renováveis! Apoie a EcoLógica.");
    });
}
