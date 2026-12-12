---
numero: 1
titulo: Estrutura de conteúdo do portfólio, estudo de caso e assets
status: aceito
data: 2026-12-11
autores: ["Equipe do portfólio"]
aplica_a: ["src/data/*", "src/app/case/*", "public/cv/*", "public/projects/*"]
tags: ["arquitetura", "conteudo", "privacidade"]
---

# Decisão

No contexto de um portfólio bilíngue (PT/EN) com um único conteúdo-fonte, enfrentando textos espalhados entre componentes, CVs e imagens, e o risco de expor código ou dados de cliente, decidimos por: textos centralizados em `src/data/*.ts` como objetos `{ pt, en }`; estudo de caso em rota própria `/case/motor-comercial`; CVs estáticos em `public/cv`, servidos por idioma; imagens de prévia otimizadas em `public/projects`; Doc2Fill sem link de código enquanto o repositório estiver privado; e motor comercial sem código público, publicando apenas um estudo de caso sanitizado, para alcançar edição de conteúdo em um único lugar, URLs estáveis e zero vazamento de código de cliente, aceitando a duplicação PT/EN dentro de cada objeto de dados e a troca manual dos PDFs de CV a cada revisão.

## Detalhes

- **Dados em `src/data/*.ts`:** cada texto visível existe em PT e EN no mesmo objeto. O teste `src/data/site-data.test.ts` falha se um idioma ficar faltando.
- **Estudo de caso em `/case/motor-comercial`:** rota própria, alimentada por `src/data/case-study-data.ts`. Não expõe código nem dados de cliente.
- **CVs em `public/cv`:** um PDF por idioma. `src/data/site-data.ts` escolhe o arquivo pelo idioma ativo. Os PDFs contêm o e-mail de contato profissional de propósito, por serem o documento de candidatura.
- **E-mail de contato:** decisão do founder (12/12/2026). Não fica no código-fonte: o site o lê da variável `NEXT_PUBLIC_CONTACT_EMAIL` (configurada no Netlify); se ela estiver vazia, o botão de e-mail não aparece.
- **Prévias em `public/projects`:** JPEG com menos de 400 KB, checado pelo teste de assets.
- **Imagem `public/projects/neoindustria.jpg`:** arte ilustrativa do banner do projeto, sem pessoas reais (confirmado pelo founder em 12/12/2026), feita para o projeto realizado com o SENAI.
- **Doc2Fill:** o card mostra o estado "Código em revisão" e não tem link de código enquanto o repositório estiver privado.
- **Motor comercial:** o código pertence à empresa cliente. O site mostra só o estudo de caso sanitizado.
- **Banners do LinkedIn fora do repositório (12/12/2026):** `public/linkedin-banner-v1.*` e `public/linkedin-banner-v2.*` (SVG e PNG) saíram do repositório por minimização de dados: mostravam o e-mail do dono e não eram usados pelo site. Cópia pessoal guardada fora do repo em `Documents/Registros Profissionais/carreira-e-portfolio/banners-linkedin/`. O teste `src/data/contact-email.test.ts` (Cenário 11) falha se um arquivo `linkedin-banner*` voltar a `public/`.

## Opções consideradas

- **Conteúdo em componentes:** descartado, porque obriga a editar JSX para trocar texto e torna a paridade PT/EN difícil de testar.
- **CMS externo:** descartado nesta fase, por adicionar serviço e custo sem necessidade para um site de conteúdo estável.

## Consequências

### Positivas
- Um único lugar para editar textos, projetos e experiência, com paridade PT/EN verificada por teste.
- Estudo de caso e CVs têm URLs estáveis, o que facilita compartilhar.
- Código de cliente e repositórios privados não aparecem no site.

### Negativas
- Textos bilíngues ficam duplicados dentro do mesmo arquivo de dados.
- Cada revisão de CV exige substituir o PDF manualmente.

### Neutras/Riscos Mitigados
- Risco de vazamento de dados pessoais ou de cliente é mitigado pelo teste de conteúdo, que barra telefone e texto indevido.
- Quando o repositório do Doc2Fill ou do motor comercial for aberto, o link pode ser adicionado sem mudar a estrutura.
