document.addEventListener('DOMContentLoaded', function() {
    const servicosContainer = document.getElementById('servicosContainer');
    const inputBusca = document.getElementById('busca');
    const selectCategoria = document.getElementById('categoria');
    const dataAtualizacao = document.getElementById('dataAtualizacao');
    
    // Dados dos serviços da UVZ
    const servicos = [
        {
            id: 1,
            titulo: "Campanha de Vacinação Antirrábica",
            descricao: "Vacinação gratuita para cães e gatos contra a raiva animal. Proteja seu pet e sua família.",
            categoria: "vacinas",
            periodo: "Todo ano, geralmente no segundo semestre",
            requisitos: ["Cães a partir de 3 meses", "Gatos a partir de 3 meses", "Animais saudáveis"],
            status: "Disponível",
            proximaCampanha: "Outubro/2024"
        },
        {
            id: 2,
            titulo: "Controle da Leishmaniose",
            descricao: "Exames, diagnóstico e orientação para prevenção da leishmaniose visceral.",
            categoria: "exames",
            periodo: "Durante todo o ano",
            requisitos: ["Animal com sintomas suspeitos", "Residente em área endêmica"],
            status: "Disponível",
            proximaCampanha: "Atendimento contínuo"
        },
        {
            id: 3,
            titulo: "Prevenção da Doença de Chagas",
            descricao: "Inspeção domiciliar e controle do barbeiro, vetor da doença de Chagas.",
            categoria: "controle",
            periodo: "Durante todo o ano",
            requisitos: ["Solicitação por telefone", "Residência com suspeita de infestação"],
            status: "Disponível",
            proximaCampanha: "Atendimento por demanda"
        },
        {
            id: 4,
            titulo: "Controle de Roedores",
            descricao: "Orientação e medidas para controle de ratos e prevenção da leptospirose.",
            categoria: "controle",
            periodo: "Durante todo o ano",
            requisitos: ["Denúncia de infestação", "Comprovação de risco à saúde"],
            status: "Disponível",
            proximaCampanha: "Atendimento por demanda"
        },
        {
            id: 5,
            titulo: "Orientação sobre Animais Peçonhentos",
            descricao: "Informações sobre prevenção de acidentes com cobras, aranhas e escorpiões.",
            categoria: "orientacao",
            periodo: "Durante todo o ano",
            requisitos: ["Não há requisitos"],
            status: "Disponível",
            proximaCampanha: "Atendimento contínuo"
        },
        {
            id: 6,
            titulo: "Controle da Peste Bubônica",
            descricao: "Monitoramento e controle de pulgas em áreas de risco para peste bubônica.",
            categoria: "controle",
            periodo: "Durante todo o ano",
            requisitos: ["Notificação de caso suspeito", "Área com histórico da doença"],
            status: "Disponível",
            proximaCampanha: "Monitoramento constante"
        },
        {
            id: 7,
            titulo: "Exame para Esquistossomose",
            descricao: "Coleta e análise de material para diagnóstico da esquistossomose.",
            categoria: "exames",
            periodo: "Durante todo o ano",
            requisitos: ["Sintomas compatíveis", "Histórico de contato com água contaminada"],
            status: "Disponível",
            proximaCampanha: "Atendimento médico"
        },
        {
            id: 8,
            titulo: "Vacinação contra Febre Amarela",
            descricao: "Informação e encaminhamento para vacinação humana contra febre amarela.",
            categoria: "orientacao",
            periodo: "Durante todo o ano",
            requisitos: ["Encaminhamento para UBS"],
            status: "Disponível",
            proximaCampanha: "Informação permanente"
        }
    ];
    
    // Atualiza data
    const data = new Date();
    dataAtualizacao.textContent = data.toLocaleDateString('pt-BR');
    
    // Renderiza cards
    function renderizarServicos(listaServicos) {
        servicosContainer.innerHTML = '';
        
        if (listaServicos.length === 0) {
            servicosContainer.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #666;">
                    <i class="fas fa-search" style="font-size: 2rem; margin-bottom: 1rem;"></i>
                    <p>Nenhum serviço encontrado com os filtros selecionados.</p>
                </div>
            `;
            return;
        }
        
        listaServicos.forEach(servico => {
            const categoriaClass = servico.categoria;
            const categoriaTexto = {
                'vacinas': 'Vacinação',
                'controle': 'Controle de Vetores',
                'exames': 'Exames',
                'orientacao': 'Orientação'
            };
            
            const card = document.createElement('div');
            card.className = 'card-servico';
            card.innerHTML = `
                <div class="card-header">
                    <div class="categoria ${categoriaClass}">${categoriaTexto[servico.categoria]}</div>
                    <h3>${servico.titulo}</h3>
                </div>
                
                <div class="card-body">
                    <p>${servico.descricao}</p>
                    <p><strong>Período:</strong> ${servico.periodo}</p>
                    
                    <div class="requisitos">
                        <h4>Requisitos/Informações:</h4>
                        <ul>
                            ${servico.requisitos.map(req => `<li>${req}</li>`).join('')}
                        </ul>
                    </div>
                </div>
                
                <div class="card-footer">
                    <div>
                        <i class="fas fa-circle" style="color: ${servico.status === 'Disponível' ? '#27ae60' : '#e74c3c'}; font-size: 0.7rem;"></i>
                        ${servico.status}
                    </div>
                    <div>
                        <i class="fas fa-calendar-alt"></i>
                        Próxima: ${servico.proximaCampanha}
                    </div>
                </div>
            `;
            
            servicosContainer.appendChild(card);
        });
    }
    
    // Filtra serviços
    function filtrarServicos() {
        const termoBusca = inputBusca.value.toLowerCase();
        const categoriaSelecionada = selectCategoria.value;
        
        const servicosFiltrados = servicos.filter(servico => {
            const buscaMatch = servico.titulo.toLowerCase().includes(termoBusca) || 
                              servico.descricao.toLowerCase().includes(termoBusca);
            const categoriaMatch = categoriaSelecionada === 'todos' || servico.categoria === categoriaSelecionada;
            
            return buscaMatch && categoriaMatch;
        });
        
        renderizarServicos(servicosFiltrados);
    }
    
    // Event listeners
    inputBusca.addEventListener('input', filtrarServicos);
    selectCategoria.addEventListener('change', filtrarServicos);
    
    // Renderiza inicialmente
    renderizarServicos(servicos);
    
    // Scroll suave para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});