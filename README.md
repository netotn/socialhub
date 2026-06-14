# Minhas Redes — Site de Links

Site estilo "Linktree" com painel de administrador. Os dados (redes sociais,
foto de perfil, plano de fundo) ficam salvos no servidor via **Netlify Blobs**,
então **todos os visitantes veem as mesmas informações**.

## Estrutura

```
socialhub-netlify/
├── netlify.toml
├── package.json
├── public/
│   └── index.html        ← site (público + painel admin)
└── netlify/
    └── functions/
        └── data.js        ← função que lê/grava os dados
```

## Como publicar no Netlify

1. Crie uma conta gratuita em https://netlify.com (pode entrar com GitHub).
2. Suba esta pasta para um repositório no GitHub (ou arraste a pasta direto
   no painel do Netlify, em "Add new site" → "Deploy manually").
3. Se usar GitHub: no Netlify, clique em "Add new site" → "Import an existing
   project" → selecione o repositório.
   - Build command: deixe em branco (não há build).
   - Publish directory: `public`
   - O Netlify detecta automaticamente a pasta `netlify/functions`.
4. **Defina a senha do administrador**:
   - No painel do site, vá em **Site configuration → Environment variables**.
   - Adicione a variável `ADMIN_PASSWORD` com a senha que você quiser usar.
   - Sem essa variável, a senha padrão é `admin123` (recomendo trocar).
5. Aguarde o deploy terminar. Seu site estará em algo como
   `https://seu-site.netlify.app`.

## Como acessar o painel de administrador

O botão de admin não aparece na página. Para abrir o painel:

- Clique **5 vezes seguidas, rapidamente**, no canto inferior direito da tela; ou
- Pressione **Ctrl + Alt + A** (Windows/Linux) ou **Cmd + Alt + A** (Mac).

Depois digite a senha definida em `ADMIN_PASSWORD`.

## O que pode ser editado no painel

- **Redes sociais**: adicionar, editar e remover (nome, link, descrição e logo).
- **Perfil**: nome/título da página, frase de apresentação e foto de perfil.
- **Plano de fundo**: cor sólida (predefinidas ou personalizada) ou imagem de fundo.

Todas as alterações são salvas no servidor (Netlify Blobs) e aparecem
imediatamente para qualquer pessoa que acessar o link — ideal para colocar
na bio do Instagram.

## Domínio personalizado (opcional)

No painel do Netlify, em "Domain settings", você pode trocar o endereço
`seu-site.netlify.app` por um domínio próprio, ou usar um subdomínio
gratuito mais curto.

## Limites do plano gratuito do Netlify

O plano gratuito do Netlify inclui Netlify Functions e Netlify Blobs com
limites generosos para uso pessoal (centenas de milhares de requisições por
mês). Para um link na bio do Instagram, isso é mais que suficiente.

Atenção: imagens (logos, foto de perfil, fundo) são guardadas como base64
dentro do JSON salvo. Para não exceder o limite de tamanho, prefira imagens
já comprimidas/pequenas (ex: até ~500 KB cada).
