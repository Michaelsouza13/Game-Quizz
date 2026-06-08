# 🎮 Game Quiz Multi-player

Um jogo de quiz interativo em tempo real, no estilo *Kahoot*, desenvolvido com tecnologias web padrão (HTML5, CSS3, JavaScript) e sincronização instantânea através do **Firebase Realtime Database**.

---

## ✨ Funcionalidades

### 🖥️ Painel do Host (Administrador)
* **Configuração Completa da Sala:** Ajuste do tempo por pergunta, pontuação base, embaralhamento e quantidade de questões.
* **Modos de Pergunta Flexíveis:** Escolha entre usar o banco de dados de perguntas locais ou carregar categorias dinâmicas (Filmes, História, Geografia, Jogos, Animes, etc.) diretamente via Tryvia API.
* **Editor de Perguntas Integrado:** Adicione, remova e edite perguntas locais diretamente pela interface, com suporte para exportar e importar o banco de dados em formato JSON.
* **Controle da Sala:** Visualização instantânea dos jogadores conectados, geração automática de QR Code para entrada rápida e controle manual do avanço das rodadas.
* **Efeitos e Pódio Visual:** Trilha sonora selecionável, efeitos sonoros sintetizados nativamente e um pódio animado em 3D para revelar os grandes vencedores.

### 📱 Tela do Jogador
* **Customização:** Escolha de nomes e uma galeria com diversos avatares temáticos.
* **Sistema de Power-ups (Um uso por partida):**
  * 🪄 **50/50:** Elimina imediatamente duas alternativas incorretas da tela.
  * ⭐ **2x Pontos:** Dobra a pontuação obtida na rodada atual se responder corretamente.
* **Barra de Reações:** Permite enviar emojis que flutuam em tempo real na tela principal do Host durante a partida.
* **Bônus de Velocidade e Sequência (Streak):** Responder mais rápido garante mais pontos, e manter sequências de acertos ativa o multiplicador de fogo (`🔥`).

---

## 🛠️ Pré-requisitos e Configuração

Para colocar o teu próprio servidor do jogo a funcionar, precisas apenas de vincular o projeto a uma base de dados do Firebase.

1. Cria um projeto gratuito no [Firebase Console](https://console.firebase.google.com/).
2. Ative o serviço **Realtime Database**.
3. Na aba **Regras (Rules)** do Realtime Database, defina o acesso como público para permitir conexões em tempo real:
   ```json
   {
     "rules": {
       ".read": true,
       ".write": true
     }
   }
4.Vá em Configurações do Projeto, crie um aplicativo Web e copie o objeto de credenciais disponibilizado.

5.Abra o arquivo firebase-config.js do projeto e substitua os valores fictícios pelas credenciais do teu projeto.

-----------------------------------------------------------------------------------------------------------
🎮 Como Jogar
Passo 1: Abrir o Painel do Host
Abra o arquivo host.html no navegador (ou use o Atalho Secreto clicando no canto superior esquerdo da tela index.html e digitando a senha padrão 123). Defina as regras da partida e clique em Criar Sala.

Passo 2: Entrada dos Jogadores
O painel vai exibir um PIN de 4 dígitos e um QR Code. Os jogadores devem abrir o arquivo index.html (nos seus telemóveis ou computadores), escolher um avatar, preencher o PIN, o nome e clicar em entrar.

Passo 3: Dinâmica da Partida
O Host clica em Iniciar Jogo.

As perguntas surgem no ecrã principal (Host) e os jogadores utilizam os seus dispositivos como comandos para escolher a cor/letra correspondente.

Ao fim do tempo ou quando todos responderem, o Host revela a resposta correta e exibe o placar parcial da rodada.

🗂️ Estrutura de Arquivos
index.html / player.js: Interface e lógica do lado do jogador.

host.html / host.js: Tela de gerenciamento, configurações e visualização global do quiz.

firebase-config.js: Arquivo de conexão global com o banco de dados Firebase.

sfx.js: Sintetizador nativo de efeitos de áudio baseado na Web Audio API.

theme.js / style.css: Estilizações visuais responsivas e alternador dinâmico de tema claro/escuro.
