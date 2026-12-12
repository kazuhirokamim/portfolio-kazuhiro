import type { Localized } from "./types.ts";

export interface CaseSection {
  id: string;
  title: Localized;
  /** Parágrafos introdutórios. */
  paragraphs?: Localized[];
  /** Lista simples (itens com título opcional em negrito). */
  items?: Array<{ lead?: Localized; text: Localized }>;
  ordered?: boolean;
}

export const CASE_STUDY = {
  slug: "motor-comercial",
  back: { pt: "Voltar ao portfólio", en: "Back to portfolio" },
  eyebrow: { pt: "Estudo de caso", en: "Case study" },
  title: {
    pt: "Motor Comercial: diagnóstico automático da jornada de compra no celular",
    en: "Commercial Engine: automatic diagnosis of the mobile purchase journey",
  },
  meta: [
    {
      label: { pt: "Onde", en: "Where" },
      value: {
        pt: "Pulsense (B2B SaaS de telemetria e conversão para e-commerce)",
        en: "Pulsense (B2B SaaS for e-commerce telemetry and conversion)",
      },
    },
    {
      label: { pt: "Meu papel", en: "My role" },
      value: {
        pt: "Projetei e construí o motor de ponta a ponta",
        en: "I designed and built the engine end to end",
      },
    },
    {
      label: { pt: "Stack", en: "Stack" },
      value: {
        pt: "Node.js, Playwright Headless, Server-Sent Events (SSE), JavaScript, testes automatizados",
        en: "Node.js, Playwright Headless, Server-Sent Events (SSE), JavaScript, automated tests",
      },
    },
    {
      label: { pt: "Código", en: "Code" },
      value: {
        pt: "Privado (propriedade da empresa)",
        en: "Private (owned by the company)",
      },
    },
  ],
  sections: [
    {
      id: "problem",
      title: { pt: "O problema", en: "The problem" },
      paragraphs: [
        {
          pt: "O time comercial precisava abordar lojas virtuais com algo melhor que promessas genéricas de \"aumentar a conversão\". Faltava uma forma rápida e reproduzível de mostrar, com evidência, onde a loja perde o cliente no celular.",
          en: "The sales team needed to approach online stores with something better than generic promises of \"increasing conversion\". There was no fast, reproducible way to show, with evidence, where a store loses the customer on mobile.",
        },
        {
          pt: "O diagnóstico também tinha que ser confiável: se o relatório apontasse um problema que não existe, a conversa comercial acabava ali.",
          en: "The diagnosis also had to be trustworthy: if the report pointed to a problem that does not exist, the sales conversation ended right there.",
        },
      ],
    },
    {
      id: "constraints",
      title: { pt: "As restrições", en: "The constraints" },
      items: [
        {
          lead: { pt: "Nada de achismo.", en: "No guesswork." },
          text: {
            pt: "Cada problema apontado precisa vir de algo que o motor realmente observou na página. Quando o resultado é inconclusivo, ele nunca vira falha.",
            en: "Every problem reported must come from something the engine actually observed on the page. When the result is inconclusive, it is never turned into a failure.",
          },
        },
        {
          lead: { pt: "Limite ético.", en: "Ethical limit." },
          text: {
            pt: "Simular a jornada sem criar pedidos falsos nem enviar dados pessoais. A navegação para na tela de identificação do checkout.",
            en: "Simulate the journey without creating fake orders or submitting personal data. Navigation stops at the checkout identification screen.",
          },
        },
        {
          lead: { pt: "Rodar localmente,", en: "Run locally," },
          text: {
            pt: "na máquina de quem opera, sem infraestrutura cara.",
            en: "on the operator's own machine, with no expensive infrastructure.",
          },
        },
      ],
    },
    {
      id: "built",
      title: { pt: "O que eu construí", en: "What I built" },
      ordered: true,
      items: [
        {
          lead: {
            pt: "Simulação da jornada real no celular.",
            en: "Real mobile journey simulation.",
          },
          text: {
            pt: "Um navegador automatizado (Playwright) faz o caminho de um cliente num smartphone: busca, página do produto, escolha de tamanho e cor, carrinho, cálculo de frete e intenção de saída.",
            en: "An automated browser (Playwright) follows a customer's path on a smartphone: search, product page, size and color selection, cart, shipping calculation, and exit intent.",
          },
        },
        {
          lead: { pt: "Dupla passada de navegação.", en: "Two-pass navigation." },
          text: {
            pt: "A primeira passada carrega a loja \"limpa\", para medir carregamento e o peso dos scripts de terceiros. A segunda é instrumentada, para descobrir qual elemento ou fornecedor causa cada comportamento na tela.",
            en: "The first pass loads the store \"clean\" to measure loading and the weight of third-party scripts. The second is instrumented, to find out which element or vendor causes each on-screen behavior.",
          },
        },
        {
          lead: { pt: "12 verificações determinísticas", en: "12 deterministic checks" },
          text: {
            pt: "em 4 momentos da compra: confiança no tamanho e no produto, hesitação na página do produto, carrinho e frete, e saída/abandono. São regras verificáveis, que dão o mesmo resultado para o mesmo site.",
            en: "across 4 moments of the purchase: confidence in size and product, hesitation on the product page, cart and shipping, and exit/abandonment. They are verifiable rules that give the same result for the same site.",
          },
        },
        {
          lead: { pt: "Cockpit ao vivo.", en: "Live cockpit." },
          text: {
            pt: "O operador acompanha a análise em tempo real (streaming SSE) e, no fim, vê um \"raio-x\" com os achados mais importantes.",
            en: "The operator follows the analysis in real time (SSE streaming) and, at the end, sees an \"X-ray\" with the most important findings.",
          },
        },
        {
          lead: { pt: "Relatório em camadas.", en: "Layered report." },
          text: {
            pt: "Um veredito executivo para quem decide, os achados priorizados com prints e uma auditoria técnica completa para quem implementa.",
            en: "An executive verdict for decision makers, prioritized findings with screenshots, and a full technical audit for the people who implement the fixes.",
          },
        },
      ],
    },
    {
      id: "decisions",
      title: { pt: "Decisões de engenharia (e por quê)", en: "Engineering decisions (and why)" },
      items: [
        {
          lead: { pt: "Regras determinísticas na detecção.", en: "Deterministic rules for detection." },
          text: {
            pt: "Assim, o mesmo site gera o mesmo resultado, e qualquer achado pode ser explicado e reproduzido.",
            en: "That way the same site produces the same result, and any finding can be explained and reproduced.",
          },
        },
        {
          lead: { pt: "Duas passadas em vez de uma.", en: "Two passes instead of one." },
          text: {
            pt: "Instrumentar a página altera a medição de desempenho, então separar as duas passadas manteve os números honestos.",
            en: "Instrumenting the page changes the performance measurement, so separating the two passes kept the numbers honest.",
          },
        },
        {
          lead: { pt: "Decisões registradas em ADRs.", en: "Decisions recorded in ADRs." },
          text: {
            pt: "Cada escolha de arquitetura ficou documentada, o que facilitou evoluir o motor sem perder o contexto.",
            en: "Every architecture choice was documented, which made it easier to evolve the engine without losing context.",
          },
        },
        {
          lead: { pt: "Testes automatizados que rodam offline", en: "Automated tests that run offline" },
          text: {
            pt: "contra uma loja simulada, sem depender de internet nem de sites reais.",
            en: "against a simulated store, with no dependency on the internet or on real sites.",
          },
        },
      ],
    },
    {
      id: "result",
      title: { pt: "Resultado", en: "Outcome" },
      items: [
        {
          lead: { pt: "Prospecção organizada num lugar só.", en: "Prospecting organized in one place." },
          text: {
            pt: "Integrei um CRM ao motor, e assim o time passou a ter, na mesma ferramenta, os possíveis clientes e o diagnóstico de cada um.",
            en: "I integrated a CRM with the engine, so the team now has, in the same tool, the prospects and the diagnosis for each one.",
          },
        },
        {
          lead: { pt: "Muito menos tempo procurando clientes.", en: "Much less time looking for customers." },
          text: {
            pt: "A pesquisa por novos clientes, que era manual e espalhada, caiu drasticamente: o time escolhe a loja e roda o diagnóstico.",
            en: "The search for new customers, which used to be manual and scattered, dropped dramatically: the team picks a store and runs the diagnosis.",
          },
        },
        {
          lead: { pt: "Abordagem com evidência.", en: "Evidence-based approach." },
          text: {
            pt: "Em vez de uma conversa genérica, o comercial chega com um diagnóstico cirúrgico da jornada de compra daquela loja: o que trava a venda no celular, com prints e prioridade.",
            en: "Instead of a generic conversation, sales arrives with a surgical diagnosis of that store's purchase journey: what blocks the sale on mobile, with screenshots and priority.",
          },
        },
        {
          lead: { pt: "Virou parte do processo.", en: "Became part of the process." },
          text: {
            pt: "O motor passou a fazer parte da forma como a empresa encontra e aborda novos clientes.",
            en: "The engine became part of how the company finds and approaches new customers.",
          },
        },
      ],
    },
    {
      id: "learned",
      title: { pt: "O que eu aprendi", en: "What I learned" },
      items: [
        {
          lead: { pt: "Análise certeira depende de dado real.", en: "Accurate analysis depends on real data." },
          text: {
            pt: "Para criticar as vendas de uma loja com precisão, é preciso partir de dados reais coletados da própria operação, e não de suposições. Foi por isso que o motor navega na loja de verdade e mede o que acontece, em vez de estimar.",
            en: "To critique a store's sales accurately, you must start from real data collected from the operation itself, not from assumptions. That is why the engine browses the real store and measures what happens, instead of estimating.",
          },
        },
        {
          lead: { pt: "Inventar achado não é solução.", en: "Inventing a finding is not a solution." },
          text: {
            pt: "Um problema \"achado\" sem evidência até impressiona na primeira conversa, mas vira dor de cabeça depois, quando o cliente confere e não encontra. Preferi que o motor dissesse \"inconclusivo\" a apontar uma falha que eu não consigo provar.",
            en: "A problem \"found\" without evidence may impress in the first conversation, but it becomes a headache later, when the customer checks and finds nothing. I preferred the engine to say \"inconclusive\" rather than point to a flaw I cannot prove.",
          },
        },
      ],
    },
  ] as CaseSection[],
};
