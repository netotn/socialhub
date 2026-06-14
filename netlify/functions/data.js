// netlify/functions/data.js
//
// Esta função guarda e devolve os dados do site (perfil + redes sociais)
// usando Netlify Blobs — um armazenamento incluso no Netlify, gratuito.
//
// Rotas:
//   GET  /.netlify/functions/data        -> devolve os dados salvos
//   POST /.netlify/functions/data        -> salva novos dados (precisa da senha)
//
// A senha de administrador é lida da variável de ambiente ADMIN_PASSWORD,
// configurada no painel do Netlify (Site settings > Environment variables).

const { getStore } = require("@netlify/blobs");

const STORE_NAME = "social-site";
const DATA_KEY = "site-data";

const defaultData = {
  profile: {
    name: "Meu Perfil",
    bio: "Clique nos botões abaixo para acessar minhas redes sociais.",
    avatar: "",
    bgColor: "#0d0f12",
    bgImage: ""
  },
  links: [
    { id: "link-1", name: "Instagram", url: "https://instagram.com/", desc: "@seuperfil", logo: "" },
    { id: "link-2", name: "WhatsApp", url: "https://wa.me/", desc: "Fale comigo", logo: "" },
    { id: "link-3", name: "YouTube", url: "https://youtube.com/", desc: "Inscreva-se no canal", logo: "" }
  ]
};

exports.handler = async (event) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Content-Type": "application/json"
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }

  const store = getStore(STORE_NAME);

  if (event.httpMethod === "GET") {
    try {
      const raw = await store.get(DATA_KEY, { type: "json" });
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(raw || defaultData)
      };
    } catch (err) {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(defaultData)
      };
    }
  }

  if (event.httpMethod === "POST") {
    // Verifica a senha de administrador enviada no cabeçalho
    const sentPassword = event.headers["x-admin-password"] || "";
    const realPassword = process.env.ADMIN_PASSWORD || "admin123";

    if (sentPassword !== realPassword) {
      return {
        statusCode: 401,
        headers,
        body: JSON.stringify({ error: "Senha incorreta." })
      };
    }

    // Ação especial: apenas verificar a senha, sem alterar nada
    if (event.queryStringParameters && event.queryStringParameters.verifyOnly === "1") {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ ok: true })
      };
    }

    let payload;
    try {
      payload = JSON.parse(event.body);
    } catch (err) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Dados inválidos." })
      };
    }

    // Validação simples da estrutura
    if (!payload || typeof payload !== "object" || !payload.profile || !Array.isArray(payload.links)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Formato de dados inválido." })
      };
    }

    await store.setJSON(DATA_KEY, payload);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ ok: true })
    };
  }

  return {
    statusCode: 405,
    headers,
    body: JSON.stringify({ error: "Método não permitido." })
  };
};
