// =====================================
// IMPORTAÇÕES
// =====================================
const qrcode = require("qrcode-terminal");
const { Client, MessageMedia, LocalAuth } = require("whatsapp-web.js");

// =====================================
// CONFIGURAÇÃO DO CLIENTE
// =====================================
const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--disable-extensions",
    ],
  },
  webVersionCache: {
    type: 'remote',
    remotePath: 'https://raw.githubusercontent.com/wppconnect-team/wa-version/main/html/2.2412.54.html'
  }
});

// =====================================
// QR CODE
// =====================================
client.on("qr", (qr) => {
  console.log("📲 Escaneie o QR Code abaixo:");
  qrcode.generate(qr, { small: true });
});

// =====================================
// WHATSAPP CONECTADO
// =====================================
client.on("ready", () => {
  console.log("✅ Tudo certo! WhatsApp conectado.");
});

// =====================================
// DESCONEXÃO
// =====================================
client.on("disconnected", (reason) => {
  console.log("⚠️ Desconectado:", reason);
});

// =====================================
// INICIALIZA
// =====================================
client.initialize();

// =====================================
// =====================================
// ESTADOS DE CONVERSA
// =====================================
const userStates = new Map();

// =====================================
// FUNÇÃO DE DELAY
// =====================================
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// =====================================
// FUNIL DE MENSAGENS (SOMENTE PRIVADO)
// =====================================
client.on("message", async (msg) => {
  try {
    // ❌ IGNORA QUALQUER COISA QUE NÃO SEJA CONVERSA PRIVADA
    if (!msg.from || msg.from.endsWith("@g.us")) return;

    const chat = await msg.getChat();
    if (chat.isGroup) return; // blindagem extra

    const texto = msg.body ? msg.body.trim().toLowerCase() : "";
    const numero = msg.from;

    // Função de digitação
    const typing = async () => {
      await chat.sendStateTyping();
      await delay(2000);
    };

    // Pegar o estado atual do usuário (se não tiver, é 0)
    const estado = userStates.get(numero) || 0;

    const hora = new Date().getHours();
    let saudacao = "Olá";
    if (hora >= 5 && hora < 12) saudacao = "Bom dia";
    else if (hora >= 12 && hora < 18) saudacao = "Boa tarde";
    else saudacao = "Boa noite";

    // Reiniciar a conversa
    if (texto === "cancelar" || texto === "reiniciar" || texto === "menu") {
      userStates.set(numero, 0);
      await typing();
      await client.sendMessage(msg.from, "🔄 Atendimento reiniciado. Como a Monteiro & Associados pode te ajudar hoje?");
      return;
    }

    if (estado === 0) {
      // ESTADO 0: Abordagem inicial (Ana Damasceno)
      const isGreeting = texto.match(/^(oi|ol[aá]|bom dia|boa tarde|boa noite)/i) || texto.includes("ana damasceno") || texto.includes("carlos mendes");
      
      await typing();
      
      if (isGreeting || texto.length < 15) {
         await client.sendMessage(
           msg.from,
           `${saudacao}! Meu nome é *Ana Damasceno*, gerente de atendimento do escritório *Monteiro & Associados*. ⚖️\n\n` +
           `Compreendemos que questões jurídicas podem ser delicadas e urgentes. Por isso, nossa atuação é pautada na ética, na excelência e no sigilo absoluto desde a sua primeira mensagem.\n\n` +
           `Para que eu possa direcionar sua demanda com a prioridade que ela merece, por gentileza, *qual é o seu nome completo*?`
         );
      } else {
         await client.sendMessage(
           msg.from,
           `${saudacao}! Meu nome é *Ana Damasceno*, gerente de atendimento da *Monteiro & Associados*. ⚖️\n\n` +
           `Eu já li a sua mensagem detalhada e agradeço a confiança. Para darmos andamento ao seu caso com total sigilo e agilidade, poderia me informar *qual é o seu nome completo*, por favor?`
         );
      }
      userStates.set(numero, 1);
      
    } else if (estado === 1) {
      // ESTADO 1: Recebeu o nome. Ana pergunta a área de atuação com autoridade.
      let nomeCliente = msg.body.trim();
      nomeCliente = nomeCliente.replace(/^(meu nome [ée]|eu sou o|sou a|aqui [ée]|chamo me|me chamo)\s+/i, "");
      const primeiroNome = nomeCliente.split(' ')[0];

      await typing();
      await client.sendMessage(
        msg.from,
        `Muito prazer, ${primeiroNome}!\n\n` +
        `Nosso escritório atua de forma estratégica em diversas frentes para garantir os direitos e a segurança jurídica de nossos clientes. Somos especialistas em:\n\n` +
        `1️⃣ *Direito Civil* (Contratos, Indenizações, Posse e Propriedade)\n` +
        `2️⃣ *Direito Penal* (Defesa Criminal Especializada e Recursos)\n` +
        `3️⃣ *Direito Trabalhista* (Compliance Empresarial e Direitos do Trabalhador)\n` +
        `4️⃣ *Direito Empresarial* (Assessoria Corporativa e Societária)\n` +
        `5️⃣ *Direito de Família* (Divórcio, Guarda, Sucessões e Herança)\n` +
        `6️⃣ *Direito do Consumidor* (Responsabilidade Civil e Abusos)\n\n` +
        `Em qual destas áreas se enquadra a sua necessidade? (Pode digitar apenas o número ou o nome)`
      );
      userStates.set(numero, 2);

    } else if (estado === 2) {
      // ESTADO 2: Recebeu a área. Pede a descrição do caso.
      await typing();
      await client.sendMessage(
        msg.from,
        `Perfeitamente. Nós contamos com uma equipe de advogados de altíssimo nível, altamente experientes e preparados para atuar nesta área específica.\n\n` +
        `Para que o Dr. Ricardo ou a Dra. Beatriz possam analisar a viabilidade do seu direito antes da nossa consulta formal, você poderia me fornecer um *breve resumo dos fatos* do que aconteceu?`
      );
      userStates.set(numero, 3);

    } else if (estado === 3) {
      // ESTADO 3: Recebeu o caso. Ana fecha o agendamento de forma persuasiva.
      await typing();
      await client.sendMessage(
        msg.from,
        `Registrado, ${msg.from.substring(0, 4)}... Fique tranquilo(a), todas as informações fornecidas estão protegidas pelo rigoroso sigilo advogado-cliente. 🔒\n\n` +
        `Com base no seu relato, vejo que precisamos agir estrategicamente para resguardar seus interesses.\n\n` +
        `Qual seria o *melhor horário hoje ou amanhã* para que um de nossos advogados especialistas entre em contato direto com você (via ligação ou WhatsApp) para desenharmos um plano de ação?`
      );
      userStates.set(numero, 4);

    } else if (estado === 4) {
      // ESTADO 4: Fim do funil
      await typing();
      await client.sendMessage(
        msg.from,
        `Agendamento confirmado! ✅\n\n` +
        `Seu atendimento foi categorizado como prioridade máxima em nossa central.\n\n` +
        `Um de nossos especialistas entrará em contato no horário estabelecido. A *Monteiro & Associados* agradece a preferência. Estamos juntos nessa jornada para garantir os seus direitos. Tenha um excelente dia!`
      );
      userStates.set(numero, 5);

    } else if (estado === 5) {
      // ESTADO 5: Conversa encerrada.
      if (texto.includes("obrigad") || texto.includes("valeu") || texto.includes("ok") || texto.includes("certo") || texto.includes("perfeito")) {
        await typing();
        await client.sendMessage(msg.from, "Por nada! A excelência no atendimento é o nosso compromisso. ⚖️\n\n*(Para iniciar um novo atendimento, digite 'reiniciar')*");
      }
    }

  } catch (error) {
    console.error("❌ Erro no processamento da mensagem:", error);
  }
});
