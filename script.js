// Moedas principais do mundo com números
const moedas = [
    { numero: '01', sigla: 'BRL', nome: 'Real Brasileiro', pais: 'Brasil', emoji: '🇧🇷', simbolo: 'R$' },
    { numero: '02', sigla: 'USD', nome: 'Dólar Americano', pais: 'Estados Unidos', emoji: '🇺🇸', simbolo: '$' },
    { numero: '03', sigla: 'EUR', nome: 'Euro', pais: 'União Europeia', emoji: '🇪🇺', simbolo: '€' },
    { numero: '04', sigla: 'GBP', nome: 'Libra Esterlina', pais: 'Reino Unido', emoji: '🇬🇧', simbolo: '£' },
    { numero: '05', sigla: 'JPY', nome: 'Iene Japonês', pais: 'Japão', emoji: '🇯🇵', simbolo: '¥' },
    { numero: '06', sigla: 'CNY', nome: 'Yuan Chinês', pais: 'China', emoji: '🇨🇳', simbolo: '¥' },
    { numero: '07', sigla: 'CHF', nome: 'Franco Suíço', pais: 'Suíça', emoji: '🇨🇭', simbolo: 'CHF' },
    { numero: '08', sigla: 'CAD', nome: 'Dólar Canadense', pais: 'Canadá', emoji: '🇨🇦', simbolo: 'C$' },
    { numero: '09', sigla: 'AUD', nome: 'Dólar Australiano', pais: 'Austrália', emoji: '🇦🇺', simbolo: 'A$' },
    { numero: '10', sigla: 'RUB', nome: 'Rublo Russo', pais: 'Rússia', emoji: '🇷🇺', simbolo: '₽' },
    { numero: '11', sigla: 'MXN', nome: 'Peso Mexicano', pais: 'México', emoji: '🇲🇽', simbolo: '$' },
    { numero: '12', sigla: 'INR', nome: 'Rupia Indiana', pais: 'Índia', emoji: '🇮🇳', simbolo: '₹' },
    { numero: '13', sigla: 'KRW', nome: 'Won Sul-Coreano', pais: 'Coreia do Sul', emoji: '🇰🇷', simbolo: '₩' },
    { numero: '14', sigla: 'ZAR', nome: 'Rand Sul-Africano', pais: 'África do Sul', emoji: '🇿🇦', simbolo: 'R' },
    { numero: '15', sigla: 'ARS', nome: 'Peso Argentino', pais: 'Argentina', emoji: '🇦🇷', simbolo: '$' },
    { numero: '16', sigla: 'NZD', nome: 'Dólar Neozelandês', pais: 'Nova Zelândia', emoji: '🇳🇿', simbolo: 'NZ$' },
    { numero: '17', sigla: 'SGD', nome: 'Dólar de Singapura', pais: 'Singapura', emoji: '🇸🇬', simbolo: 'S$' },
    { numero: '18', sigla: 'HKD', nome: 'Dólar de Hong Kong', pais: 'Hong Kong', emoji: '🇭🇰', simbolo: 'HK$' },
    { numero: '19', sigla: 'SEK', nome: 'Coroa Sueca', pais: 'Suécia', emoji: '🇸🇪', simbolo: 'kr' },
    { numero: '20', sigla: 'NOK', nome: 'Coroa Norueguesa', pais: 'Noruega', emoji: '🇳🇴', simbolo: 'kr' }
];

// Estado da aplicação
let estado = {
    nomeEleitor: '',
    dataNascimento: '',
    numeroDigitado: '',
    moedaSelecionada: null,
    votos: []
};

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    carregarVotos();
    inicializarEventos();
    inicializarTeclado();
    configurarDataNascimento();
    renderizarMoedasConsulta();
});

// Carregar votos do localStorage
function carregarVotos() {
    const votosSalvos = localStorage.getItem('votosMiniPekka');
    if (votosSalvos) {
        estado.votos = JSON.parse(votosSalvos);
    }
}

// Salvar votos no localStorage
function salvarVotos() {
    localStorage.setItem('votosMiniPekka', JSON.stringify(estado.votos));
}

// Configurar data de nascimento
function configurarDataNascimento() {
    const dataInput = document.getElementById('data-nascimento');
    // Definir data máxima como hoje
    const hoje = new Date();
    const anoMaximo = hoje.getFullYear();
    const mesMaximo = String(hoje.getMonth() + 1).padStart(2, '0');
    const diaMaximo = String(hoje.getDate()).padStart(2, '0');
    dataInput.max = `${anoMaximo}-${mesMaximo}-${diaMaximo}`;
}

// Inicializar eventos
function inicializarEventos() {
    // Tela de identificação
    document.getElementById('btn-confirmar-identificacao').addEventListener('click', () => {
        const nome = document.getElementById('nome-eleitor').value.trim();
        const dataNascimento = document.getElementById('data-nascimento').value;
        
        if (!nome) {
            alert('Por favor, digite seu nome completo.');
            return;
        }
        
        if (!dataNascimento) {
            alert('Por favor, selecione sua data de nascimento.');
            return;
        }
        
        estado.nomeEleitor = nome;
        estado.dataNascimento = dataNascimento;
        mostrarTela('tela-consulta-moedas');
    });

    document.getElementById('btn-corrigir-identificacao').addEventListener('click', () => {
        document.getElementById('nome-eleitor').value = '';
        document.getElementById('data-nascimento').value = '';
    });

    // Teclado numérico
    document.querySelectorAll('.tecla').forEach(tecla => {
        tecla.addEventListener('click', () => {
            const numero = tecla.dataset.numero;
            tocarSomTecla();
            adicionarNumero(numero);
        });
    });

    // Botões de ação
    document.getElementById('btn-branco').addEventListener('click', () => {
        tocarSomTecla();
        estado.numeroDigitado = '00';
        estado.moedaSelecionada = { numero: '00', sigla: 'BRANCO', nome: 'Voto em Branco', pais: '', emoji: '⚪' };
        atualizarDisplayVoto();
    });

    document.getElementById('btn-corrige').addEventListener('click', () => {
        tocarSomTecla();
        estado.numeroDigitado = '';
        estado.moedaSelecionada = null;
        atualizarDisplayVoto();
    });

    document.getElementById('btn-confirma').addEventListener('click', () => {
        if (estado.numeroDigitado === '00') {
            estado.moedaSelecionada = { numero: '00', sigla: 'BRANCO', nome: 'Voto em Branco', pais: '', emoji: '⚪' };
            mostrarConfirmacao();
        } else if (estado.numeroDigitado.length === 2) {
            const moeda = moedas.find(m => m.numero === estado.numeroDigitado);
            if (moeda) {
                estado.moedaSelecionada = moeda;
                mostrarConfirmacao();
            } else {
                alert('Número inválido. Por favor, digite um número de moeda válido.');
                estado.numeroDigitado = '';
                atualizarDisplayVoto();
            }
        } else {
            alert('Por favor, digite 2 dígitos para a moeda ou 00 para voto em branco.');
        }
    });

    // Confirmação de voto
    document.getElementById('btn-confirmar-voto').addEventListener('click', () => {
        registrarVoto();
    });

    document.getElementById('btn-corrigir-voto').addEventListener('click', () => {
        estado.numeroDigitado = '';
        estado.moedaSelecionada = null;
        mostrarTela('tela-votacao');
        atualizarDisplayVoto();
    });

    // Tela de sucesso
    document.getElementById('btn-novo-voto').addEventListener('click', () => {
        resetarEstado();
        mostrarTela('tela-identificacao');
    });

    document.getElementById('btn-auditoria').addEventListener('click', () => {
        mostrarTela('tela-senha-auditoria');
        document.getElementById('senha-auditoria').value = '';
        document.getElementById('erro-senha').style.display = 'none';
        document.getElementById('senha-auditoria').focus();
    });

    // Autenticação de auditoria
    document.getElementById('btn-confirmar-senha').addEventListener('click', () => {
        const senha = document.getElementById('senha-auditoria').value.trim();
        const senhaCorreta = 'aogsr';
        
        if (senha === senhaCorreta) {
            document.getElementById('erro-senha').style.display = 'none';
            mostrarAuditoria();
        } else {
            document.getElementById('erro-senha').style.display = 'block';
            document.getElementById('senha-auditoria').value = '';
            document.getElementById('senha-auditoria').focus();
        }
    });

    document.getElementById('btn-cancelar-senha').addEventListener('click', () => {
        mostrarTela('tela-sucesso');
        document.getElementById('senha-auditoria').value = '';
        document.getElementById('erro-senha').style.display = 'none';
    });

    // Permitir Enter na senha
    document.getElementById('senha-auditoria').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            document.getElementById('btn-confirmar-senha').click();
        }
    });

    // Continuar para votação
    document.getElementById('btn-continuar-votacao').addEventListener('click', () => {
        mostrarTela('tela-votacao');
        atualizarDisplayVoto();
    });

    // Auditoria
    document.getElementById('btn-voltar-menu').addEventListener('click', () => {
        resetarEstado();
        mostrarTela('tela-identificacao');
    });

    document.getElementById('btn-limpar-votos').addEventListener('click', () => {
        if (confirm('Tem certeza que deseja limpar todos os votos? Esta ação não pode ser desfeita.')) {
            estado.votos = [];
            salvarVotos();
            mostrarAuditoria();
        }
    });

    // Teclado físico
    document.addEventListener('keydown', (e) => {
        if (document.getElementById('tela-votacao').classList.contains('ativa')) {
            if (e.key >= '0' && e.key <= '9') {
                tocarSomTecla();
                adicionarNumero(e.key);
            } else if (e.key === 'Enter') {
                document.getElementById('btn-confirma').click();
            } else if (e.key === 'Backspace' || e.key === 'Delete') {
                tocarSomTecla();
                document.getElementById('btn-corrige').click();
            }
        }
    });
}

// Inicializar teclado
function inicializarTeclado() {
    // Teclado já está inicializado no HTML
}

// Adicionar número
function adicionarNumero(numero) {
    if (estado.numeroDigitado.length < 2) {
        estado.numeroDigitado += numero;
        atualizarDisplayVoto();
        
        // Se completou 2 dígitos, verificar se é válido
        if (estado.numeroDigitado.length === 2) {
            if (estado.numeroDigitado === '00') {
                estado.moedaSelecionada = { numero: '00', sigla: 'BRANCO', nome: 'Voto em Branco', pais: '', emoji: '⚪' };
            } else {
                const moeda = moedas.find(m => m.numero === estado.numeroDigitado);
                if (moeda) {
                    estado.moedaSelecionada = moeda;
                } else {
                    estado.moedaSelecionada = null;
                }
            }
            atualizarDisplayVoto();
        }
    }
}

// Atualizar display de voto
function atualizarDisplayVoto() {
    const display = document.getElementById('numero-digitado');
    const info = document.getElementById('info-moeda');
    
    if (estado.numeroDigitado.length === 0) {
        display.textContent = '__';
        info.innerHTML = '<p>Digite o número da moeda</p>';
    } else if (estado.numeroDigitado.length === 1) {
        display.textContent = estado.numeroDigitado + '_';
        info.innerHTML = '<p>Digite o segundo dígito</p>';
    } else {
        display.textContent = estado.numeroDigitado;
        if (estado.moedaSelecionada) {
            if (estado.moedaSelecionada.sigla === 'BRANCO') {
                info.innerHTML = `<p>${estado.moedaSelecionada.emoji} ${estado.moedaSelecionada.nome}</p>`;
            } else {
                const simbolo = estado.moedaSelecionada.simbolo ? estado.moedaSelecionada.simbolo + ' ' : '';
                info.innerHTML = `
                    <div style="font-size: 4rem; margin-bottom: 15px; line-height: 1;">${estado.moedaSelecionada.emoji}</div>
                    <p style="font-size: 1.4rem; margin-bottom: 8px;"><strong>${simbolo}${estado.moedaSelecionada.sigla}</strong></p>
                    <p style="font-size: 1.2rem; margin-bottom: 5px;">${estado.moedaSelecionada.nome}</p>
                    <p style="font-size: 1rem; color: #666;">${estado.moedaSelecionada.emoji} ${estado.moedaSelecionada.pais}</p>
                `;
            }
        } else {
            info.innerHTML = '<p style="color: #dc3545;">Número inválido</p>';
        }
    }
}

// Mostrar confirmação
function mostrarConfirmacao() {
    if (!estado.moedaSelecionada) {
        alert('Por favor, selecione uma moeda válida.');
        return;
    }

    document.getElementById('confirm-nome').textContent = estado.nomeEleitor;
    document.getElementById('confirm-data-nascimento').textContent = formatarDataExibicao(estado.dataNascimento);
    
    if (estado.moedaSelecionada.sigla === 'BRANCO') {
        document.getElementById('confirm-voto').innerHTML = `${estado.moedaSelecionada.emoji} ${estado.moedaSelecionada.nome}`;
    } else {
        const simbolo = estado.moedaSelecionada.simbolo ? estado.moedaSelecionada.simbolo + ' ' : '';
        document.getElementById('confirm-voto').innerHTML = 
            `<div style="font-size: 3rem; margin-bottom: 10px;">${estado.moedaSelecionada.emoji}</div>
            <div style="font-size: 1.3rem;">${estado.moedaSelecionada.numero} - ${simbolo}${estado.moedaSelecionada.sigla} - ${estado.moedaSelecionada.nome}</div>
            <div style="font-size: 1rem; color: #666; margin-top: 5px;">${estado.moedaSelecionada.emoji} ${estado.moedaSelecionada.pais}</div>`;
    }
    
    mostrarTela('tela-confirmacao');
}

// Formatar data para exibição
function formatarDataExibicao(data) {
    if (!data) return '';
    const partes = data.split('-');
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

// Tocar som de confirmação (similar às urnas governamentais)
function tocarSomConfirmacao() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Criar dois beeps sequenciais (como nas urnas brasileiras)
        function criarBeep(frequencia, tempoInicio, duracao) {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = frequencia;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0, audioContext.currentTime + tempoInicio);
            gainNode.gain.linearRampToValueAtTime(0.4, audioContext.currentTime + tempoInicio + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + tempoInicio + duracao);
            
            oscillator.start(audioContext.currentTime + tempoInicio);
            oscillator.stop(audioContext.currentTime + tempoInicio + duracao);
        }
        
        // Primeiro beep (mais agudo)
        criarBeep(1000, 0, 0.1);
        // Segundo beep (mais grave, após pequena pausa)
        criarBeep(800, 0.15, 0.1);
        
    } catch (error) {
        // Fallback caso o navegador não suporte Web Audio API
        console.log('Áudio não disponível');
    }
}

// Tocar som ao pressionar tecla
function tocarSomTecla() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 400;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.05);
    } catch (error) {
        console.log('Áudio não disponível');
    }
}

// Registrar voto
function registrarVoto() {
    // Tocar som de confirmação
    tocarSomConfirmacao();
    
    const voto = {
        nomeEleitor: estado.nomeEleitor,
        dataNascimento: estado.dataNascimento,
        moeda: estado.moedaSelecionada,
        data: new Date().toISOString()
    };
    
    estado.votos.push(voto);
    salvarVotos();
    mostrarTela('tela-sucesso');
}

// Mostrar auditoria
function mostrarAuditoria() {
    const totalVotos = estado.votos.length;
    const votosNulos = estado.votos.filter(v => 
        v.moeda.sigla === 'BRANCO' || v.moeda.sigla === 'NULO'
    ).length;
    
    document.getElementById('total-votos').textContent = totalVotos;
    document.getElementById('votos-nulos').textContent = votosNulos;
    
    // Contar votos por moeda
    const contagem = {};
    estado.votos.forEach(voto => {
        if (voto.moeda.sigla !== 'BRANCO' && voto.moeda.sigla !== 'NULO') {
            const chave = `${voto.moeda.numero}-${voto.moeda.sigla}`;
            if (!contagem[chave]) {
                contagem[chave] = {
                    moeda: voto.moeda,
                    votos: 0
                };
            }
            contagem[chave].votos++;
        }
    });
    
    // Ordenar por número de votos
    const resultados = Object.values(contagem).sort((a, b) => b.votos - a.votos);
    
    // Renderizar resultados
    const container = document.getElementById('resultados-moedas');
    container.innerHTML = '';
    
    if (resultados.length === 0 && votosNulos === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">Nenhum voto registrado ainda.</p>';
    } else {
        resultados.forEach(resultado => {
            const item = document.createElement('div');
            item.className = 'resultado-item';
            const simbolo = resultado.moeda.simbolo ? resultado.moeda.simbolo + ' ' : '';
            item.innerHTML = `
                <span class="resultado-moeda">
                    <span style="font-size: 2rem; margin-right: 12px; display: inline-block; vertical-align: middle;">${resultado.moeda.emoji}</span>
                    <span style="vertical-align: middle;">
                        ${resultado.moeda.numero} - ${simbolo}${resultado.moeda.sigla} - ${resultado.moeda.nome}
                        <br><span style="font-size: 0.9rem; color: #666;">${resultado.moeda.emoji} ${resultado.moeda.pais}</span>
                    </span>
                </span>
                <span class="resultado-votos">${resultado.votos} voto${resultado.votos !== 1 ? 's' : ''}</span>
            `;
            container.appendChild(item);
        });
    }
    
    // Mostrar vencedora
    const vencedoraBox = document.getElementById('vencedora-box');
    if (resultados.length > 0) {
        const vencedora = resultados[0];
        const simbolo = vencedora.moeda.simbolo ? vencedora.moeda.simbolo + ' ' : '';
        vencedoraBox.innerHTML = `
            <h3>🏆 MOEDA VENCEDORA</h3>
            <div class="vencedora-moeda">
                <span style="font-size: 4rem; display: block; margin-bottom: 15px; line-height: 1;">${vencedora.moeda.emoji}</span>
                <div style="font-size: 1.5rem; margin-bottom: 8px;">${vencedora.moeda.numero} - ${simbolo}${vencedora.moeda.sigla} - ${vencedora.moeda.nome}</div>
                <div style="font-size: 1.1rem; opacity: 0.9;">${vencedora.moeda.emoji} ${vencedora.moeda.pais}</div>
            </div>
            <div class="vencedora-votos">${vencedora.votos} voto${vencedora.votos !== 1 ? 's' : ''}</div>
        `;
        vencedoraBox.style.display = 'block';
    } else {
        vencedoraBox.style.display = 'none';
    }
    
    mostrarTela('tela-auditoria');
}

// Mostrar tela específica
function mostrarTela(idTela) {
    document.querySelectorAll('.tela').forEach(tela => {
        tela.classList.remove('ativa');
    });
    document.getElementById(idTela).classList.add('ativa');
    
    // Resetar número digitado ao voltar para votação
    if (idTela === 'tela-votacao') {
        estado.numeroDigitado = '';
        estado.moedaSelecionada = null;
        atualizarDisplayVoto();
    }
}

// Renderizar moedas na tela de consulta
function renderizarMoedasConsulta() {
    const container = document.getElementById('moedas-lista');
    container.innerHTML = '';

    moedas.forEach(moeda => {
        const item = document.createElement('div');
        item.className = 'moeda-consulta-item';
        item.innerHTML = `
            <div class="moeda-bandeira-consulta">${moeda.emoji}</div>
            <div class="moeda-numero-consulta">${moeda.numero}</div>
            <div class="moeda-simbolo-consulta">${moeda.simbolo}</div>
            <div class="moeda-sigla-consulta">${moeda.sigla}</div>
            <div class="moeda-nome-consulta">${moeda.nome}</div>
            <div class="moeda-info-consulta">${moeda.pais}</div>
        `;
        container.appendChild(item);
    });
}

// Resetar estado
function resetarEstado() {
    estado.nomeEleitor = '';
    estado.dataNascimento = '';
    estado.numeroDigitado = '';
    estado.moedaSelecionada = null;
    
    document.getElementById('nome-eleitor').value = '';
    document.getElementById('data-nascimento').value = '';
}
