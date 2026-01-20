
import { ChecklistItem } from './types';

export const COLORS = {
  primary: '#E30613', // Red from logo
  secondary: '#004A99', // Blue from logo
  accent: '#000000',
  light: '#F3F4F6'
};

export const CHECKLIST: ChecklistItem[] = [
  {
    id: 1,
    category: "MANEJO DE ORDENHA",
    title: "1. PRÉ-DIPPING (QUALIDADE)",
    instructions: "Emergir todo o teto em solução desinfetante; Utilizar solução de acordo com a orientação do fabricante ou técnico.",
    recommendations: ["Emergir todo os tetos em solução desinfetante.", "Utilizar solução adequada, de acordo com orientações técnicas ou fabricante."]
  },
  {
    id: 2,
    category: "MANEJO DE ORDENHA",
    title: "2. SECAGEM DOS TETOS",
    instructions: "Secar tetos em movimentos circulares; Utilizar uma folha para cada teto.",
    recommendations: ["Secar tetos em movimentos circulares.", "Utilizar uma folha para cada teto."]
  },
  {
    id: 3,
    category: "MANEJO DE ORDENHA",
    title: "3. FILTRA O LEITE",
    instructions: "Filtrar o leite para não haver contaminação física no leite, alterando assim a CPP.",
    recommendations: ["Filtrar o leite com filtro descartável em circuito fechado.", "Coador em circuito aberto.", "Tampar os recipientes de armazenamento imediatamente."]
  },
  {
    id: 4,
    category: "MANEJO DE ORDENHA",
    title: "4. SANITIZAÇÃO ANTES DA ORDENHA (TODOS UTENSÍLIOS)",
    instructions: "Realizar sanitização antes da ordenha com sanitizante e seguindo a recomendação do fabricante. Também pode-se utilizar solução clorada a 200 ppm.",
    recommendations: ["Realizar sanitização antes da ordenha com sanitizante.", "Utilizar solução clorada a 200 ppm (25 ml de cloro 10% para cada 10 litros de água)."]
  },
  {
    id: 5,
    category: "MANEJO DE ORDENHA",
    title: "5. PÓS-DIPPING (QUALIDADE)",
    instructions: "Cobrir todo o teto com solução pós-dipping e com a concentração verificada pelo técnico.",
    recommendations: ["Cobrir todo o teto com solução pós-dipping.", "Utilizar um produto validado pelo técnico."]
  },
  {
    id: 6,
    category: "MANEJO DE ORDENHA",
    title: "6. DILUIÇÃO DO DETERGENTE ALCALINO CLORADO",
    instructions: "Diluir o detergente alcalino clorado de acordo com recomendações do fabricante e/ou técnico.",
    recommendations: ["Diluir o detergente alcalino clorado de acordo com recomendações do fabricante."]
  },
  {
    id: 7,
    category: "MANEJO DE ORDENHA",
    title: "7. ÁGUA QUENTE",
    instructions: "Lavar conjunto de ordenha com água quente por 10 minutos, iniciar com água a 75° e terminar com a água a 45°.",
    recommendations: ["Lavar conjunto de ordenha com água quente por 10 minutos.", "Iniciar com água a 75° e terminar a 45°."]
  },
  {
    id: 8,
    category: "MANEJO DE ORDENHA",
    title: "8. DILUIÇÃO DO DETERGENTE ÁCIDO",
    instructions: "Diluir o detergente ácido em água temperatura ambiente de acordo com as recomendações do fabricante e/ou técnico.",
    recommendations: ["Diluir o detergente ácido em temperatura ambiente conforme fabricante."]
  },
  {
    id: 9,
    category: "MANEJO DE ORDENHA",
    title: "9. SOBREORDENHA",
    instructions: "Não fazer pressão no conjunto de ordenha e nem deixa-lo acoplado após o fluxo de leite.",
    recommendations: ["Não fazer pressão no conjunto de ordenha.", "Não deixar o conjunto acoplado após o fluxo de leite."]
  },
  {
    id: 10,
    category: "MANEJO DE ORDENHA",
    title: "10. TRATAMENTO IMEDIATO DE CASOS CLÍNICOS",
    instructions: "Realizar tratamento imediato de casos clínicos segundo orientações técnicas. Atentar sempre com o período de descarte do leite.",
    recommendations: ["Realizar tratamento imediato de casos clínicos.", "Respeitar período de descarte."]
  },
  {
    id: 11,
    category: "MANEJO DE ORDENHA",
    title: "11. ENCAMINHA O LEITE PARA O TANQUE IMEDIATAMENTE APÓS ORDENHA",
    instructions: "Encaminhar o leite imediatamente para o tanque para o resfriamento imediato.",
    recommendations: ["Encaminhar o leite imediatamente para o tanque."]
  },
  {
    id: 12,
    category: "HIGIENE",
    title: "12. LIMPEZA TETOS E ÚBERE",
    instructions: "Tetos e úbere muito sujos antes do pré-dipping demonstram grande desafio ambiental.",
    recommendations: ["Avaliar ambiente das vacas.", "Teste da caneca.", "Descarte dos 3 primeiros jatos.", "Imersão completa.", "Aguardar 30s.", "Secagem com papel descartável."]
  },
  {
    id: 13,
    category: "HIGIENE",
    title: "13. TETEIRAS",
    instructions: "Teteiras não devem estar gastas, ásperas, com furos ou rasgos. Trocar a cada 2500 ordenhas.",
    recommendations: ["Verificar integridade.", "Trocar conforme fórmula (2500 / (nº vacas x nº ordenha / nº conjuntos))."]
  },
  {
    id: 14,
    category: "HIGIENE",
    title: "14. COLETORES",
    instructions: "Devem ser ideais para o tipo de rebanho e fluxo de leite para evitar contaminação cruzada.",
    recommendations: ["Trocar coletores que não atendam orientações.", "Limpeza manual periódica."]
  },
  {
    id: 15,
    category: "HIGIENE",
    title: "15. MANGUEIRA DE LEITE",
    instructions: "Não devem apresentar ranhuras de desgaste; Devem ser lisas e limpas.",
    recommendations: ["Manter limpas por dentro e lisas."]
  },
  {
    id: 16,
    category: "HIGIENE",
    title: "16. UNIDADE FINAL",
    instructions: "Deve estar limpa internamente, sem acúmulo de gordura ou sujidades.",
    recommendations: ["Limpar manualmente se suja.", "Verificar joelho da tubulação.", "Verificar diluição de detergentes."]
  },
  {
    id: 17,
    category: "HIGIENE",
    title: "17. TANQUE: (AGITADOR, SAÍDA DO LEITE, INTERIOR, EXTERIOR)",
    instructions: "Conferir limpeza do tanque caso esteja vazio; Verificar agitador e saídas.",
    recommendations: ["Lavar manualmente agitador e saídas.", "Utilizar vassoura não abrasiva."]
  },
  {
    id: 18,
    category: "HIGIENE",
    title: "18. DEMAIS UTENSÍLIOS UTILIZADOS",
    instructions: "Demais utensílios devem ser limpos adequadamente conforme orientações.",
    recommendations: ["Limpeza adequada pós-uso."]
  },
  {
    id: 19,
    category: "FUNCIONAMENTO DOS EQUIPAMENTOS",
    title: "19. PRESSÃO DE VÁCUO",
    instructions: "Pressão deve estar entre 42-50 Kpa.",
    recommendations: ["Regular se necessário.", "Pedir auxílio técnico se não conseguir."]
  },
  {
    id: 20,
    category: "FUNCIONAMENTO DOS EQUIPAMENTOS",
    title: "20. PULSADORES",
    instructions: "Pulsadores devem fazer 60 pulsações/minuto.",
    recommendations: ["Regular velocidade de pulsação.", "Chamar técnico se persistir irregular."]
  },
  {
    id: 21,
    category: "FUNCIONAMENTO DOS EQUIPAMENTOS",
    title: "21. ENTRADAS DE AR NA ORDENHA",
    instructions: "Verificar entradas de ar indesejadas (mangueiras furadas, borrachas gastas).",
    recommendations: ["Verificar integridade de mangueiras.", "Verificar entradas de ar na colocação."]
  },
  {
    id: 22,
    category: "FUNCIONAMENTO DOS EQUIPAMENTOS",
    title: "22. TEMPO DE REFRIGERAÇÃO < 2:00",
    instructions: "O leite deve estar abaixo de 4° até no máximo 2 horas após ordenha.",
    recommendations: ["Verificar capacidade de refrigeração.", "Manutenção do gás/painel.", "Considerar troca do tanque se impactar CBT."]
  },
  {
    id: 23,
    category: "FUNCIONAMENTO DOS EQUIPAMENTOS",
    title: "23. TEMPO DE ORDENHA < 2:30",
    instructions: "Ordenha eficiente deve ser rápida. Considerar sistema e número de conjuntos.",
    recommendations: ["Otimizar fluxo de ordenha."]
  },
  {
    id: 24,
    category: "FUNCIONAMENTO DOS EQUIPAMENTOS",
    title: "24. AGITAÇÃO DO TANQUE: (CICLOS DE 2-3 MIN A CADA 15 MIN)",
    instructions: "Importante para manutenção da temperatura e evitar congelamento.",
    recommendations: ["Chamar técnico se fora do padrão."]
  },
  {
    id: 25,
    category: "FUNCIONAMENTO DOS EQUIPAMENTOS",
    title: "25. TEMPERATURA REAL DO LEITE/ DISPLAY < 4°",
    instructions: "Verificar com termômetro calibrado; deve ser igual ao display (+- 1°).",
    recommendations: ["Regular temperatura.", "Programar para armar com 4°."]
  },
  {
    id: 26,
    category: "FUNCIONAMENTO DOS EQUIPAMENTOS",
    title: "26. LIMPEZA DO CONDENSADOR, SUPERAQUECIMENTO E HIGIENE DA SALA",
    instructions: "Condensador limpo e sala com entrada de ar.",
    recommendations: ["Limpar compressor.", "Manter sala organizada.", "Permitir entrada de ar."]
  },
  {
    id: 27,
    category: "BOAS PRÁTICAS",
    title: "27. REALIZOU EXAME DE BRUCELOSE E TUBERCULOSE NO ÚLTIMO ANO?",
    instructions: "Obrigatório anualmente conforme IN77 e PNCEBT.",
    recommendations: ["Realizar exames anuais.", "Validade pelo PNCEBT do MAPA."]
  }
];
