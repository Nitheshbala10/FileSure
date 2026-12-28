
export interface SearchEvaluationCase {
  query: string;
  category: string;
  relevantIds: string[];
}

export const searchCases: SearchEvaluationCase[] = [
  {
    query: "Chandika Textiles Private Limited",
    category: "Exact name",
    relevantIds: [
      "U63241UP2023PTC100000",
      "U63241TN2024PTC999999",
    ],
  },
  {
    query: "U26441RJ1988PLC100137",
    category: "Exact identifier",
    relevantIds: [
      "U26441RJ1988PLC100137",
    ],
  },
  {
    query: "Everline Foods",
    category: "Previous name",
    relevantIds: [
      "U91543WB1991PTC100411",
    ],
  },
  {
    query: "Chandka",
    category: "Spelling mistake",
    relevantIds: [
      "U63241UP2023PTC100000",
      "U63241TN2024PTC999999",
    ],
  },
  {
    query: "Chandika Textiles Pvt Ltd",
    category: "Abbreviation",
    relevantIds: [
      "U63241UP2023PTC100000",
      "U63241TN2024PTC999999",
    ],
  },
  {
    query: "Trading",
    category: "Partial name",
    relevantIds: [
      "U63583TN2003PTC100274",
      "U77625KA1992PTC100548",
    ],
  },
  {
    query: "BLUEPEAK",
    category: "Case normalization",
    relevantIds: [
      "U26441RJ1988PLC100137",
    ],
  },
  {
    query: "xyz123random",
    category: "No match",
    relevantIds: [],
  },
];
