import os
import re

translations = {
    "gsd-add-tests": "Gerar testes para uma fase concluída com base nos critérios de UAT e implementação",
    "gsd-ai-integration-phase": "Gerar um contrato de design AI-SPEC.md para fases que envolvem a construção de sistemas de IA.",
    "gsd-audit-fix": "Pipeline autônomo de auditoria para correção — encontrar problemas, classificar, corrigir, testar, commitar",
    "gsd-audit-milestone": "Auditar a conclusão do marco em relação à intenção original antes de arquivar",
    "gsd-audit-uat": "Auditoria entre fases de todos os itens pendentes de UAT e verificação",
    "gsd-autonomous": "Executar todas as fases restantes de forma autônoma — discutir→planejar→executar por fase",
    "gsd-capture": "Capturar ideias, tarefas, notas e sementes para seu destino",
    "gsd-cleanup": "Arquivar diretórios de fase acumulados de marcos concluídos",
    "gsd-code-review": "Revisar arquivos fonte alterados durante uma fase em busca de bugs, problemas de segurança e problemas de qualidade de código",
    "gsd-complete-milestone": "Arquivar marco concluído e preparar para a próxima versão",
    "gsd-config": "Configurar as definições do GSD — alternadores de fluxo de trabalho, ajustes avançados, integrações e perfil do modelo",
    "gsd-debug": "Depuração sistemática com estado persistente através de reinicializações de contexto",
    "gsd-discuss-phase": "Coletar contexto da fase através de questionamento adaptativo antes do planejamento.",
    "gsd-docs-update": "Gerar ou atualizar a documentação do projeto verificada em relação à base de código",
    "gsd-eval-review": "Auditar a cobertura de avaliação de uma fase de IA executada e produzir um plano de remediação EVAL-REVIEW.md.",
    "gsd-execute-phase": "Executar todos os planos em uma fase com paralelização baseada em ondas",
    "gsd-explore": "Ideação socrática e roteamento de ideias — pensar sobre ideias antes de se comprometer com planos",
    "gsd-extract-learnings": "Extrair decisões, lições, padrões e surpresas de artefatos de fases concluídas",
    "gsd-fast": "Executar uma tarefa trivial em linha — sem subagentes, sem sobrecarga de planejamento",
    "gsd-forensics": "Investigação pós-morte para fluxos de trabalho GSD que falharam — diagnostica o que deu errado.",
    "gsd-graphify": "Construir, consultar e inspecionar o grafo de conhecimento do projeto em .planning/graphs/",
    "gsd-health": "Diagnosticar a integridade do diretório de planejamento e, opcionalmente, reparar problemas",
    "gsd-help": "Exibir comandos GSD disponíveis e guia de uso",
    "gsd-import": "Ingerir planos externos com detecção de conflitos em relação às decisões do projeto antes de escrever qualquer coisa.",
    "gsd-inbox": "Triar e revisar issues e PRs abertos do GitHub em relação aos templates do projeto e diretrizes de contribuição.",
    "gsd-ingest-docs": "Inicializar ou mesclar uma configuração .planning/ a partir de ADRs, PRDs, SPECs e documentos existentes em um repositório.",
    "gsd-manager": "Centro de comando interativo para gerenciar múltiplas fases a partir de um único terminal",
    "gsd-map-codebase": "Analisar a base de código com agentes mapeadores paralelos para produzir documentos em .planning/codebase/",
    "gsd-milestone-summary": "Gerar um resumo abrangente do projeto a partir de artefatos de marcos para integração e revisão da equipe",
    "gsd-new-milestone": "Iniciar um novo ciclo de marco — atualizar PROJECT.md e encaminhar para requisitos",
    "gsd-new-project": "Inicializar um novo projeto com coleta profunda de contexto e PROJECT.md",
    "gsd-ns-context": "inteligência da base de código | mapear grafar documentos aprendizados",
    "gsd-ns-ideate": "captura de exploração | explorar esboço spike especificação captura",
    "gsd-ns-manage": "configurar espaço de trabalho | fluxos de trabalho tópico atualizar enviar caixa de entrada",
    "gsd-ns-project": "ciclo de vida do projeto | marcos auditorias resumo",
    "gsd-ns-review": "portões de qualidade | revisão de código depuração auditoria segurança avaliação ui",
    "gsd-ns-workflow": "fluxo de trabalho | discutir planejar executar verificar progresso da fase",
    "gsd-pause-work": "Criar transferência de contexto ao pausar o trabalho no meio da fase",
    "gsd-phase": "CRUD para fases no ROADMAP.md — adicionar, inserir, remover ou editar fases",
    "gsd-plan-phase": "Criar plano detalhado de fase (PLAN.md) com loop de verificação",
    "gsd-plan-review-convergence": "Loop de convergência de plano entre IAs — replanejar com feedback de revisão até que não restem preocupações de ALTA prioridade.",
    "gsd-pr-branch": "Criar um branch de PR limpo filtrando commits de .planning/ — pronto para revisão de código",
    "gsd-profile-user": "Gerar perfil comportamental do desenvolvedor e criar artefatos detectáveis pelo Claude",
    "gsd-progress": "Verificar o progresso, avançar o fluxo de trabalho ou despachar intenção livre — o comando situacional unificado do GSD",
    "gsd-quick": "Executar uma tarefa rápida com garantias GSD (commits atômicos, rastreamento de estado), mas ignorando agentes opcionais",
    "gsd-resume-work": "Retomar o trabalho da sessão anterior com restauração total do contexto",
    "gsd-review": "Solicitar revisão por pares entre IAs de planos de fase a partir de CLIs de IA externas",
    "gsd-review-backlog": "Revisar e promover itens do backlog para o marco ativo",
    "gsd-secure-phase": "Verificar retroativamente as mitigações de ameaças para uma fase concluída",
    "gsd-settings": "Configurar alternadores de fluxo de trabalho GSD e perfil do modelo",
    "gsd-ship": "Criar PR, executar revisão e preparar para mesclagem após a aprovação nas verificações",
    "gsd-sketch": "Esboçar ideias de UI/design com mockups HTML descartáveis ou propor o que esboçar a seguir (modo fronteira)",
    "gsd-spec-phase": "Esclarecer O QUE uma fase entrega com pontuação de ambiguidade; produz um SPEC.md antes da fase de discussão.",
    "gsd-spike": "Explorar uma ideia através de exploração experimental ou propor o que explorar a seguir (modo fronteira)",
    "gsd-stats": "Exibir estatísticas do projeto — fases, planos, requisitos, métricas do git e linha do tempo",
    "gsd-thread": "Gerenciar tópicos de contexto persistentes para trabalho entre sessões",
    "gsd-ui-phase": "Gerar contrato de design de UI (UI-SPEC.md) para fases de frontend",
    "gsd-ui-review": "Auditoria visual retroativa de 6 pilares do código frontend implementado",
    "gsd-ultraplan-phase": "[BETA] Delegar fase de plano para a nuvem ultraplan do Claude Code; revisar no navegador e importar de volta.",
    "gsd-undo": "Reversão segura do git. Reverter commits de fase ou plano usando o manifesto da fase com verificações de dependência.",
    "gsd-update": "Atualizar o GSD para a versão mais recente com exibição do log de alterações",
    "gsd-validate-phase": "Auditar retroativamente e preencher lacunas de validação Nyquist para uma fase concluída",
    "gsd-verify-work": "Validar funcionalidades construídas através de UAT conversacional",
    "gsd-workspace": "Gerenciar áreas de trabalho GSD — criar, listar ou remover ambientes de área de trabalho isolados",
    "gsd-workstreams": "Gerenciar fluxos de trabalho paralelos — listar, criar, trocar, status, progresso, concluir e retomar"
}

base_path = r'C:\Users\michael.santos\.gemini\antigravity\skills'

for skill_name, pt_description in translations.items():
    skill_dir = os.path.join(base_path, skill_name)
    skill_file = os.path.join(skill_dir, 'SKILL.md')
    
    if os.path.exists(skill_file):
        try:
            with open(skill_file, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Replace description in YAML frontmatter
            # Handle both quoted and unquoted
            new_content = re.sub(
                r'^description:\s*".*?"', 
                f'description: "{pt_description}"', 
                content, 
                flags=re.MULTILINE
            )
            
            # If no match with quotes, try without quotes
            if new_content == content:
                new_content = re.sub(
                    r'^description:\s*.*', 
                    f'description: "{pt_description}"', 
                    content, 
                    flags=re.MULTILINE
                )
            
            with open(skill_file, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Updated {skill_name}")
            
        except Exception as e:
            print(f"Error updating {skill_name}: {e}")
    else:
        print(f"File not found: {skill_file}")
