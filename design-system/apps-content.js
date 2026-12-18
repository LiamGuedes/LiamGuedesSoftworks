/* Content for "Apps em que trabalhei": what each app's modal says, in Portuguese
   and English. Per app: t (name), role, c (countries: br, us), p (short pitch),
   tags (areas/flows I worked on), get (numbers, optional). Only facts Willian gave. */
(function () {
  window.LGApps = {
    keys: ['itau', 'iti', 'empresas', 'dominos', 'porto', 'visa', 'globoplay'],
    img: { itau: 'img/itau.webp', iti: 'img/iti.webp', empresas: 'img/itau-empresas.webp', dominos: 'img/dominos.webp', porto: 'img/porto.webp', visa: 'img/visa.webp', globoplay: 'img/globoplay.webp' },
    flag: { br: 'img/flag-br.webp', us: 'img/flag-us.webp' },
    country: { pt: { br: 'Brasil', us: 'EUA' }, en: { br: 'Brazil', us: 'USA' } },
    c: { itau: ['br'], iti: ['br'], empresas: ['br'], dominos: ['us'], porto: ['br'], visa: ['br', 'us'], globoplay: ['br'] },
    text: {
      pt: {
        getLabel: 'Em números', close: 'Fechar',
        itau: { t: 'Itaú', role: 'Tech Lead · Itaú Unibanco', p: 'Cartões, limite, cofrinhos e segurança no app que milhões de clientes abrem todos os dias. Liderei o time iOS e entreguei fluxos que convertem mais, com menos código para manter.',
          tags: ['Cartões', 'Limite Garantido', 'Cofrinhos', 'Home', 'Segurança do Cartão', 'Renegociação', 'Portabilidade de Salário'],
          get: ['60% a mais de conversão em fluxos otimizados com testes A/B', '25% menos tempo de desenvolvimento com componentes reutilizáveis', '80–90% de cobertura de código com testes unitários e de snapshot'] },
        iti: { t: 'iti', role: 'Tech Lead · Itaú Unibanco', p: 'Onboarding, Cartão Virtual e pedido de cartão em um app mais leve, mais organizado e acessível para todo mundo.',
          tags: ['Cartão Virtual', 'Onboarding', 'Pedir Cartão'],
          get: ['100% do aplicativo migrado para o Itaú', 'Participação na migração para MVVM, com o app cerca de 40% menor', '100% migrado para o GA4, com 60% mais cobertura e coleta de dados (muitos fluxos não eram tagueados)', '100% das features entregues acessíveis, de acordo com a WCAG AA'] },
        empresas: { t: 'Itaú Empresas', role: 'Tech Lead · Itaú Unibanco', p: 'Suporte para empresas, direto na Home do app do Itaú Empresas.',
          tags: ['Home de Empresas', 'Suporte'] },
        dominos: { t: 'Domino’s', role: 'iOS Engineer · CI&T, projeto internacional', p: 'Do menu ao rastreio, pedir uma pizza nos EUA com um app 100% acessível e traduzido, feito por um time internacional e acelerado por agentes de IA.',
          tags: ['Pedido', 'Menu', 'Rastreio'],
          get: ['100% das features acessíveis', 'Agentes de IA no desenvolvimento, com velocidade cerca de 20% maior que a anterior', '90% de cobertura de testes', 'Tradução de 100% do aplicativo e das features'] },
        porto: { t: 'Porto', role: 'iOS Engineer · CI&T', p: 'O redesign do app da Porto e a evolução dos Cartões, feitos em iOS com IA para acelerar o trabalho.',
          tags: ['Redesign', 'Cartões'] },
        visa: { t: 'Visa', role: 'iOS Engineer · CI&T', p: 'Pagamentos entregues a cada 2 dias, com 100% de cobertura de testes e uma esteira agêntica que mais que dobrou a eficiência.',
          tags: ['Pagamentos'],
          get: ['Mais de 100% de eficiência com esteira agêntica', 'Features entregues a cada 2 dias', '100% de cobertura de testes', '100% de componentes reutilizáveis'] },
        globoplay: { t: 'Globoplay', role: 'iOS Engineer · Meta IT, para a Globo', p: 'Mais estabilidade no streaming da Globo, com bugs corrigidos e uma ferramenta interna de patrocínios refatorada para o time de vendas.',
          tags: ['Correção de bugs', 'Refactor de ferramenta interna', 'Patrocínios'],
          get: ['5 a 10% mais conversão, segundo os dados de analytics da época'] }
      },
      en: {
        getLabel: 'In numbers', close: 'Close',
        itau: { t: 'Itaú', role: 'Tech Lead · Itaú Unibanco', p: 'Cards, limits, savings and security in the app millions of customers open every day. I led the iOS team and shipped flows that convert more, with less code to maintain.',
          tags: ['Cards', 'Guaranteed Limit', 'Piggy banks', 'Home', 'Card Security', 'Debt renegotiation', 'Salary portability'],
          get: ['60% more conversion in flows optimized with A/B tests', '25% less development time with reusable components', '80–90% code coverage with unit and snapshot tests'] },
        iti: { t: 'iti', role: 'Tech Lead · Itaú Unibanco', p: 'Onboarding, Virtual Card and card requests in an app that is lighter, better organized and accessible to everyone.',
          tags: ['Virtual Card', 'Onboarding', 'Request a Card'],
          get: ['100% of the app migrated to Itaú', 'Took part in the move to MVVM, with the app about 40% smaller', '100% migrated to GA4, with 60% more coverage and data collection (many flows were not tagged)', '100% of features delivered accessibly, following WCAG AA'] },
        empresas: { t: 'Itaú Empresas', role: 'Tech Lead · Itaú Unibanco', p: 'Support for businesses, right on the Home of the Itaú Empresas app.',
          tags: ['Business Home', 'Support'] },
        dominos: { t: 'Domino’s', role: 'iOS Engineer · CI&T, international project', p: 'From menu to tracking, ordering a pizza in the US with a 100% accessible, fully translated app, built by an international team and sped up by AI agents.',
          tags: ['Ordering', 'Menu', 'Order tracking'],
          get: ['100% of features accessible', 'AI agents in development, about 20% faster than before', '90% test coverage', '100% of the app and features translated'] },
        porto: { t: 'Porto', role: 'iOS Engineer · CI&T', p: 'The redesign of the Porto app and the evolution of Cards, built in iOS with AI to speed up the work.',
          tags: ['Redesign', 'Cards'] },
        visa: { t: 'Visa', role: 'iOS Engineer · CI&T', p: 'Payments shipped every 2 days, with 100% test coverage and an agentic pipeline that more than doubled efficiency.',
          tags: ['Payments'],
          get: ['Over 100% more efficiency with an agentic pipeline', 'Features delivered every 2 days', '100% test coverage', '100% reusable components'] },
        globoplay: { t: 'Globoplay', role: 'iOS Engineer · Meta IT, for Globo', p: 'A steadier Globo streaming app, with bugs fixed and an internal sponsorship tool refactored for the sales team.',
          tags: ['Bug fixes', 'Internal tool refactor', 'Sponsorships'],
          get: ['5 to 10% more conversion, according to the analytics data at the time'] }
      }
    }
  };
})();
