# Portfólio profissional de João Kalebe

Site em preparação para apresentar projetos e serviços de desenvolvimento web a clientes, além do perfil profissional para empresas interessadas em contratação.

## Ambiente de trabalho

Next.js com App Router, TypeScript e Tailwind CSS. Use Node.js 22 ou superior e npm. O `package-lock.json` fixa as versões usadas na instalação.

```bash
npm ci
npm run dev
```

Abra `http://localhost:3000`. A rota `/` é a tela de preparação do projeto. A primeira versão da Home será definida e construída na próxima etapa.

| Comando | O que verifica ou executa |
| --- | --- |
| `npm run lint` | ESLint com as verificações do Next.js e TypeScript. |
| `npm run typecheck` | Gera os tipos das rotas e verifica o TypeScript. |
| `npm run build` | Gera a versão de produção com Webpack. |
| `npm start` | Serve o build localmente. |

## Organização inicial

O padrão adotado como referência é o de páginas que compõem seções, conteúdo separado do JSX e arquivos públicos destinados ao navegador. A base usa `src/app/` para o layout, os estilos globais e `/`. Use o alias `@/` para importar de `src/`.

| Caminho | Uso proposto para as próximas etapas |
| --- | --- |
| `src/app/` | Home e futuras rotas `/servicos`, `/empresas` e, quando fizer sentido, `/projetos`. |
| `src/components/layout/` | Cabeçalho, navegação e rodapé. |
| `src/components/home/` | Seções da Home, como apresentação, projetos, serviços, processo e contato. |
| `src/components/ui/` | Elementos usados em mais de uma seção ou página. |
| `src/content/` | Dados da navegação, serviços, projetos e perfil profissional. |
| `src/lib/` | Auxiliares compartilhados, conforme houver uso. |
| `public/` | Foto, mídia dos projetos, ícones e currículo autorizado para publicação. |
| `docs/` | Decisões técnicas que precisam acompanhar o código. |

A estrutura é flexível. João e quem executa a etapa definem os caminhos antes de adicionar as pastas propostas.

## Regras de colaboração

1. Antes de começar uma etapa, combinar com João quem responde por quais partes, arquivos e entregas. O Codex prepara a base inicial. A participação do Claude é combinada por etapa.
2. Apresentar a solução antes de pedir autorização. Resumir o efeito da ação e os arquivos que pretende alterar. Para uma mudança ainda sem aprovação, perguntar antes de executar. Exemplo: “Proponho colocar as seções em `src/components/home/` e simplificar `src/app/page.tsx`. Posso fazer?”
3. Registrar o que foi feito no documento **Progresso do Portfólio**, no Google Drive compartilhado entre GPT e Claude. Quando João ainda não tiver pedido a anotação, enviar antes um resumo do que será registrado e pedir aprovação. Incluir responsável, escopo, mudanças, verificação e pendências.
4. O README é flexível e serve de referência para João, Codex e Claude. Se o Claude criar `CLAUDE.md`, ele deve se basear neste README e complementar apenas o que for próprio do Claude. Mudanças nas regras passam pela mesma conversa de proposta e aprovação.

Como prática de trabalho, combinar branches distintas e responsáveis por arquivos quando houver trabalho paralelo. Antes de propor um merge, rodar os comandos de verificação pertinentes e apontar o que foi testado. Em mudanças de interface, conferir celular, desktop e navegação por teclado.

O planejamento completo e o contexto para o Claude ficam no Google Drive compartilhado. Use apenas materiais aprovados no repositório público.
