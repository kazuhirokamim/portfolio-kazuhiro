This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Conteúdo e estrutura

A decisão de estrutura está em [`docs/adr/ADR-001-estrutura-conteudo.md`](docs/adr/ADR-001-estrutura-conteudo.md).

- **Textos, projetos e experiência:** `src/data/*.ts`. Cada texto tem os campos `pt` e `en` no mesmo objeto.
- **Estudo de caso:** rota `/case/motor-comercial`, com dados em `src/data/case-study-data.ts`.
- **Imagens de prévia:** `public/projects/`. Mantenha os JPEGs abaixo de 400 KB.
- **CVs:** `public/cv/CV_<nome>_PT.pdf` e `public/cv/CV_<nome>_EN.pdf`. O site escolhe o arquivo pelo idioma ativo, definido em `src/data/site-data.ts`.

## Variáveis de ambiente

- **`NEXT_PUBLIC_CONTACT_EMAIL`:** e-mail exibido na seção de contato e usado no `mailto:`. O e-mail de contato não fica no código-fonte: o site o lê da variável `NEXT_PUBLIC_CONTACT_EMAIL` (configurada no Netlify); se ela estiver vazia, o botão de e-mail não aparece. Os CVs em PDF (`public/cv`) contêm o e-mail de contato profissional de propósito, por serem o documento de candidatura.
- Para desenvolvimento local, copie `.env.example` para `.env.local` e preencha o valor. `.env.local` é ignorado pelo git.
- Em produção (Netlify), defina a mesma variável no painel do site antes do deploy. Sem ela, o e-mail não é exibido.
- A variável tem prefixo `NEXT_PUBLIC_`, então o valor vai para o navegador. Use só um endereço que você aceita tornar público.

Comandos:

```bash
npm run dev                          # servidor local em http://localhost:3000
npm run build                        # build de produção
npm test                             # todos os testes (node --test "src/**/*.test.ts")
```

Testes (`node:test`, ao lado do código):

- `src/data/site-data.test.ts`: integridade de dados, idiomas, assets, links e PDFs dos CVs (inclui os streams comprimidos; o texto real dos PDFs é extraído com `pdfjs-dist`).
- `src/data/contact-email.test.ts`: e-mail de contato vindo de `NEXT_PUBLIC_CONTACT_EMAIL` (espaços removidos; valor sem formato de e-mail ou só espaços vira vazio e o bloco não renderiza) e ausência de e-mail literal no código-fonte.
- `src/context/language-store.test.ts`: resolução do idioma (storage, memória, navegador) e falha de gravação.
- `src/components/cursor-logic.test.ts`: quando o cursor personalizado fica ativo e o estado dele por elemento.
- `src/components/CaseStudyView.test.ts` e `src/components/source-invariants.test.ts`: invariantes do código-fonte (links de volta, provider único, sem código morto).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
