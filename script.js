// VERIFICA SE TEM ITEM SALVO
// Executa assim que a página carrega para recuperar o histórico se tiver algo salvo
let resultadoEquacao1Salvo = localStorage.getItem("ultimaResultadoEquacao1");
if (resultadoEquacao1Salvo) {
    document.getElementById("resultado").innerHTML = resultadoEquacao1Salvo;
    // Garante que a caixinha branca aparece se houver histórico salvo
    document.querySelector('.container-resultado').style.display = 'block';
}
let modoSalvo = localStorage.getItem("modoEscuro");
if (modoSalvo === "ativado") {
    document.body.classList.add("dark-mode");
    document.getElementById("btn-noturno").innerText = "☀️"; // Deixa o botão como Sol
}

// Função para calcular a equação
function resolverEquacao() {
    // Pegar os dados em formato de texto (String) que o usuário digitou
    let valorA = document.getElementById("a").value.trim();
    let valorB = document.getElementById("b").value.trim();
    let resultado = document.getElementById("resultado"); 
    
    // Converte para números reais para fazer as validações matemáticas
    let numeroA = Number(valorA);
    let numeroB = Number(valorB);

    // Conferir se os campos estão vazios, se não são números, ou se 'a' é zero
    if (valorA === "" || isNaN(valorA) || valorB === "" || isNaN(valorB) || numeroA === 0) { 
        
        // CORREÇÃO: Compara usando o número convertido
        if (numeroA === 0 && valorA !== "") {
            resultado.innerHTML = "O coeficiente 'a' não pode ser zero em uma equação do 1º grau ❌.";
        } else {
            resultado.innerHTML = "Por favor, insira os números para calcular a equação ❌.";
        }

        if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        } else {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        } 
        
        // A caixinha aparece no resultado
        document.querySelector('.container-resultado').style.display = 'block';
        // Foca o cursor no primeiro campo para facilitar a correção
        document.getElementById('a').focus(); 
        return; // Para o código aqui se houver erro
    }
    
    // Limpa qualquer estilo de erro antigo:
    document.body.style.backgroundColor = ""; 
    resultado.style.color = ""; 

    //Calcular a equação (Fórmula: x = -b / a)
    let equacao = -numeroB / numeroA;
    
    //limita a 2 casas se for quebrado, e deixa inteiro se for exato
    let resultadoEquacao = parseFloat(equacao.toFixed(2));

    // ========== A CARINHA DA EQUAÇÃO ==========
    // 1. Deixa o sinal do 'b' bonito (Se for positivo coloca "+", se for negativo o próprio número já tem o "-")
    let sinalB = numeroB >= 0 ? `+ ${numeroB}` : `${numeroB}`;
    // 2. Monta a carinha da equação ex: "2x + 4 = 0" ou "2x - 4 = 0"
    let equacaoMontada = `${numeroA}x ${sinalB} = 0`;

    // Exibir o resultado na tela
    resultado.innerHTML = `Equação: <strong>${equacaoMontada}</strong><br>Valor de A: <strong>${numeroA}</strong><br>Valor de B: <strong>${numeroB}</strong><br>Resultado: <strong>${resultadoEquacao}</strong>`;
    
    // Salva o texto exato do resultado na memória do navegador
    localStorage.setItem("ultimaResultadoEquacao1", resultado.innerHTML);

    // Caixinha branca aparece para mostrar o resultado de sucesso
    document.querySelector('.container-resultado').style.display = 'block';
}

// Função de limpar campos
function limpar() {
   let resultado = document.getElementById("resultado");
   document.getElementById("a").value = "";
   document.getElementById("b").value = "";
   resultado.innerHTML = "";
   document.body.style.backgroundColor = "";
   resultado.style.color = "";
   // Apaga o registro do navegador para não voltar ao atualizar a página
   localStorage.removeItem("ultimaResultadoEquacao1");
   document.getElementById('a').focus();
   document.querySelector('.container-resultado').style.display = 'none'; // Esconde caixinha branca
}

// Função de modo noturno
function toggleDarkMode() {
    // Adiciona a transição apenas quando o botão é clicado!
    document.body.classList.add("com-transicao");
    // 1. Liga e desliga o botão noturno
    document.body.classList.toggle("dark-mode");
    
    // 2. Pega o botão e o resultado lá no HTML
    let botao = document.getElementById("btn-noturno");   
    let resultado = document.getElementById("resultado");

    // 3. Verifica se o body ESTÁ com o modo noturno ativado
    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; // O botão vira Sol
        localStorage.setItem("modoEscuro", "ativado"); // Salva que está ativado
        
        // SE ESTIVER MOSTRANDO ERRO: Atualiza para as cores do erro no modo escuro
        if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        }
    } else {
        botao.innerText = "🌙"; // O botão vira Lua
        localStorage.setItem("modoEscuro", "desativado"); // Salva que foi desativado
        
        // SE ESTIVER MOSTRANDO ERRO: Atualiza para as cores do erro no modo claro
        if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor")) {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        }
    }
}