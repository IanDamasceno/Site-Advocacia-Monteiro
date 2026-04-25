# Monteiro & Associados - Site de Advocacia Premium

Este é o repositório oficial do site institucional do escritório **Monteiro & Associados**. O projeto foi desenvolvido para oferecer uma experiência de usuário de alto nível, combinando autoridade jurídica com tecnologia de automação de ponta.

## 🚀 Funcionalidades Premium

- **Design Dark Mode**: Estética moderna e luxuosa em tons de preto e dourado.
- **Animações de Scroll (Reveal)**: Efeitos de surgimento suave dos elementos ao navegar pela página, conferindo refinamento visual.
- **Sistema de IAs Multicanal**:
  - **Ana Damasceno (WhatsApp)**: Gerente de atendimento focada em triagem e agendamento via `whatsapp-web.js`.
  - **Carlos Mendes & Juliana Castro (Site)**: Widget de chat nativo com transição de personas para qualificação de leads.
- **Central de Dúvidas (FAQ)**: Seção de perguntas frequentes com sistema de acordeão animado.
- **Informativos Jurídicos**: Seção de Blog com cards modernos para demonstração de autoridade técnica.
- **Integração Google Maps**: Mapa dinâmico integrado com filtro visual Dark para harmonizar com o design.
- **Formulário Inteligente**: 
  - Validação de campos em tempo real.
  - Redirecionamento automático para o **Gmail Web** com dados preenchidos.
  - Mensagem de confirmação de envio na própria interface.

## 🛠️ Tecnologias Utilizadas

- **Frontend**: HTML5 Semântico, CSS3 (Variáveis, Flexbox, Grid, Animations), JavaScript Vanilla.
- **Integrações**: Intersection Observer API (Animações), Google Maps Embed API.
- **Automação**: Node.js, [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js), qrcode-terminal.

## 📥 Instalação e Execução

### 1. Pré-requisitos
- **Node.js** instalado (versão 16 ou superior recomendada).

### 2. Configuração do Ambiente
```bash
# Clone o repositório
git clone https://github.com/SeuUsuario/SeuRepositorio.git

# Entre na pasta
cd advocacia_site

# Instale as dependências
npm install
```

### 3. Rodando o Robô do WhatsApp
Para ativar a **Ana Damasceno** no WhatsApp:
```bash
node chatbot.js
```
*Escaneie o QR Code que aparecerá no terminal com o seu celular.*

### 4. Visualizando o Site
Abra o arquivo `index.html` em qualquer navegador para ver a interface completa com o chat de suporte integrado (Carlos e Juliana).

## 📂 Estrutura de Arquivos
- `index.html`: Estrutura principal e seções do site.
- `styles.css`: Design System, animações e responsividade.
- `script.js`: Lógica do chat do site, FAQ e animações de scroll.
- `chatbot.js`: Inteligência e fluxo de estados da IA do WhatsApp.

## 🔒 Segurança
O projeto já conta com um arquivo `.gitignore` que protege a pasta `.wwebjs_auth` (suas credenciais do WhatsApp) e a pasta `node_modules`. **Nunca compartilhe sua pasta de autenticação.**

---
**Desenvolvido para Monteiro & Associados**  
*Contato do desenvolvedor: iandp1331@gmail.com*
