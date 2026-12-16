import type { Collection } from 'tinacms';

export const pageHome: Collection = {
  name: 'pageHome',
  label: "Home",
  path: 'src/content/pages',
  match: { include: 'home' },
  format: 'json',
  ui: {
    router: ({ document }) => 'index',
  },
  fields: [
  {
    "type": "object",
    "name": "seo",
    "label": "SEO (browser tab + search result)",
    "fields": [
      {
        "type": "string",
        "name": "title",
        "label": "Browser title (SEO)",
        "required": true,
        "isTitle": true
      },
      {
        "type": "string",
        "name": "description",
        "label": "Search description (SEO)",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s1",
    "label": "Connecting OurCommunity",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_2",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "em_3",
        "label": "Italic text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_7",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_10",
        "label": "Paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s2",
    "label": "A passion to see people reach their highest pote",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Lead paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s3",
    "label": "Client & community partners",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Houston Astros",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 H-E-B",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Chick-fil-A",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 Houston Dynamo FC",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 Ronald McDonald House Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Junior League of Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_7",
        "label": "Image \u2014 Houston Texans Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_8",
        "label": "Image \u2014 Houston Symphony",
        "required": false
      },
      {
        "type": "image",
        "name": "img_9",
        "label": "Image \u2014 Theatre Under The Stars",
        "required": false
      },
      {
        "type": "image",
        "name": "img_10",
        "label": "Image \u2014 American Cancer Society",
        "required": false
      },
      {
        "type": "image",
        "name": "img_11",
        "label": "Image \u2014 BP MS 150",
        "required": false
      },
      {
        "type": "image",
        "name": "img_12",
        "label": "Image \u2014 Leukemia & Lymphoma Society",
        "required": false
      },
      {
        "type": "image",
        "name": "img_13",
        "label": "Image \u2014 Houston Livestock Show and Rodeo",
        "required": false
      },
      {
        "type": "image",
        "name": "img_14",
        "label": "Image \u2014 89.3 KSBJ",
        "required": false
      },
      {
        "type": "image",
        "name": "img_15",
        "label": "Image \u2014 Living Water International",
        "required": false
      },
      {
        "type": "image",
        "name": "img_16",
        "label": "Image \u2014 Kids' Meals",
        "required": false
      },
      {
        "type": "image",
        "name": "img_17",
        "label": "Image \u2014 MLK Grande Parade",
        "required": false
      },
      {
        "type": "image",
        "name": "img_18",
        "label": "Image \u2014 Souper Bowl of Caring",
        "required": false
      },
      {
        "type": "image",
        "name": "img_19",
        "label": "Image \u2014 City of Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_20",
        "label": "Image \u2014 Drug Enforcement Administration",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s4",
    "label": "Retired Houston on-air personality, licensed auc",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Button label",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Johnny \u2018Bravo\u2019 Holloway, founder of Johnny Bravo Entertainment",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s5",
    "label": "Let us know how we can help you with your next e",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "span_4",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_5",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_6",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_7",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_8",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_9",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_10",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_11",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_12",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_13",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_14",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_15",
        "label": "Card text",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Texas Auctioneers Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 National Auctioneers Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Benefit Auctioneer Specialist",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 American Disc Jockey Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 National Association of Realtors",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Texas Association of Realtors",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s6",
    "label": "High standards. Happy clients.",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_4",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_5",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_6",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_7",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_8",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_9",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_10",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_11",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_12",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "a_13",
        "label": "Button label",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s7",
    "label": "Houston\u2019s fundraising nights, as the papers cove",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_5",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_6",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_7",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_8",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_9",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "a_10",
        "label": "Link label",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 PaperCity, December 30 2022",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 Houston Chronicle, January 31 2022",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 PaperCity, February 7 2022",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s8",
    "label": "Contact us today to get a quote or book your nex",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Button label",
        "required": false
      }
    ]
  }
],
};

import type { Collection } from 'tinacms';

export const pageAbout: Collection = {
  name: 'pageAbout',
  label: "About",
  path: 'src/content/pages',
  match: { include: 'about' },
  format: 'json',
  ui: {
    router: ({ document }) => 'about',
  },
  fields: [
  {
    "type": "object",
    "name": "seo",
    "label": "SEO (browser tab + search result)",
    "fields": [
      {
        "type": "string",
        "name": "title",
        "label": "Browser title (SEO)",
        "required": true,
        "isTitle": true
      },
      {
        "type": "string",
        "name": "description",
        "label": "Search description (SEO)",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s1",
    "label": "Johnny\u2018Bravo\u2019Holloway",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_2",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_3",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "em_4",
        "label": "Italic text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_5",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_10",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_11",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Johnny \u2018Bravo\u2019 Holloway, founder of Johnny Bravo Entertainment",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s2",
    "label": "Growing up in Memorial, he was introduced at a v",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_5",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Johnny \u2018Bravo\u2019 Holloway on the microphone at a Houston event",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s3",
    "label": "A passion for helping people, measured in the re",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Lead paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s4",
    "label": "Client & community partners",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Houston Astros",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 H-E-B",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Chick-fil-A",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 Houston Dynamo FC",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 Houston Texans Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Sugar Land Space Cowboys",
        "required": false
      },
      {
        "type": "image",
        "name": "img_7",
        "label": "Image \u2014 Ronald McDonald House Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_8",
        "label": "Image \u2014 Junior League Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_9",
        "label": "Image \u2014 Houston Symphony",
        "required": false
      },
      {
        "type": "image",
        "name": "img_10",
        "label": "Image \u2014 Theatre Under The Stars",
        "required": false
      },
      {
        "type": "image",
        "name": "img_11",
        "label": "Image \u2014 Houston Livestock Show and Rodeo",
        "required": false
      },
      {
        "type": "image",
        "name": "img_12",
        "label": "Image \u2014 89.3 KSBJ",
        "required": false
      },
      {
        "type": "image",
        "name": "img_13",
        "label": "Image \u2014 American Cancer Society",
        "required": false
      },
      {
        "type": "image",
        "name": "img_14",
        "label": "Image \u2014 BP MS 150",
        "required": false
      },
      {
        "type": "image",
        "name": "img_15",
        "label": "Image \u2014 City of Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_16",
        "label": "Image \u2014 Leukemia Lymphoma Society",
        "required": false
      },
      {
        "type": "image",
        "name": "img_17",
        "label": "Image \u2014 Crohns Colitis Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_18",
        "label": "Image \u2014 Catholic Charities",
        "required": false
      },
      {
        "type": "image",
        "name": "img_19",
        "label": "Image \u2014 Childrens Museum Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_20",
        "label": "Image \u2014 Citizens for Animal Protection",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s5",
    "label": "Since 2006, served at over 500 different non-pro",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Adams Junior High",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 Attack Poverty",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Be A Resource BEAR",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 BMW West Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 Boots for Troops",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Briarwood School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_7",
        "label": "Image \u2014 Casa de Esperanza",
        "required": false
      },
      {
        "type": "image",
        "name": "img_8",
        "label": "Image \u2014 Child Advocates Fort Bend",
        "required": false
      },
      {
        "type": "image",
        "name": "img_9",
        "label": "Image \u2014 Child Advocates Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_10",
        "label": "Image \u2014 Childrens Assessment Center",
        "required": false
      },
      {
        "type": "image",
        "name": "img_11",
        "label": "Image \u2014 City of Pearland",
        "required": false
      },
      {
        "type": "image",
        "name": "img_12",
        "label": "Image \u2014 City of Waller",
        "required": false
      },
      {
        "type": "image",
        "name": "img_13",
        "label": "Image \u2014 Covenant House",
        "required": false
      },
      {
        "type": "image",
        "name": "img_14",
        "label": "Image \u2014 DEA Red Ribbon Week",
        "required": false
      },
      {
        "type": "image",
        "name": "img_15",
        "label": "Image \u2014 Drug Enforcement Administration",
        "required": false
      },
      {
        "type": "image",
        "name": "img_16",
        "label": "Image \u2014 Duchesne Academy",
        "required": false
      },
      {
        "type": "image",
        "name": "img_17",
        "label": "Image \u2014 Episcopal High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_18",
        "label": "Image \u2014 Eyes On Me",
        "required": false
      },
      {
        "type": "image",
        "name": "img_19",
        "label": "Image \u2014 Fay School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_20",
        "label": "Image \u2014 Fellowship of Christian Athletes",
        "required": false
      },
      {
        "type": "image",
        "name": "img_21",
        "label": "Image \u2014 First Baptist Academy",
        "required": false
      },
      {
        "type": "image",
        "name": "img_22",
        "label": "Image \u2014 Frank Black Middle School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_23",
        "label": "Image \u2014 Frostwood Elementary",
        "required": false
      },
      {
        "type": "image",
        "name": "img_24",
        "label": "Image \u2014 Greater Houston Builders Association GHBA",
        "required": false
      },
      {
        "type": "image",
        "name": "img_25",
        "label": "Image \u2014 Harris County Sherrifs Office",
        "required": false
      },
      {
        "type": "image",
        "name": "img_26",
        "label": "Image \u2014 Help Cure HD",
        "required": false
      },
      {
        "type": "image",
        "name": "img_27",
        "label": "Image \u2014 Holy Spirit Episcopal",
        "required": false
      },
      {
        "type": "image",
        "name": "img_28",
        "label": "Image \u2014 Homemade Hope",
        "required": false
      },
      {
        "type": "image",
        "name": "img_29",
        "label": "Image \u2014 Houston Childrens Charities",
        "required": false
      },
      {
        "type": "image",
        "name": "img_30",
        "label": "Image \u2014 Houston Community College",
        "required": false
      },
      {
        "type": "image",
        "name": "img_31",
        "label": "Image \u2014 Houston Fire Department",
        "required": false
      },
      {
        "type": "image",
        "name": "img_32",
        "label": "Image \u2014 Houston PetSet",
        "required": false
      },
      {
        "type": "image",
        "name": "img_33",
        "label": "Image \u2014 Houston Police Department",
        "required": false
      },
      {
        "type": "image",
        "name": "img_34",
        "label": "Image \u2014 Houston Police Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_35",
        "label": "Image \u2014 Huggins Elementary",
        "required": false
      },
      {
        "type": "image",
        "name": "img_36",
        "label": "Image \u2014 Hunters Creek Elementary",
        "required": false
      },
      {
        "type": "image",
        "name": "img_37",
        "label": "Image \u2014 Incarnate Word Academy",
        "required": false
      },
      {
        "type": "image",
        "name": "img_38",
        "label": "Image \u2014 Interfaith The Woodlands",
        "required": false
      },
      {
        "type": "image",
        "name": "img_39",
        "label": "Image \u2014 Jewish Family Services",
        "required": false
      },
      {
        "type": "image",
        "name": "img_40",
        "label": "Image \u2014 John Cooper School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_41",
        "label": "Image \u2014 Jordan High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_42",
        "label": "Image \u2014 Junior Achievement",
        "required": false
      },
      {
        "type": "image",
        "name": "img_43",
        "label": "Image \u2014 Kailee Mills Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_44",
        "label": "Image \u2014 Katy Coastal Prairie Conservancy",
        "required": false
      },
      {
        "type": "image",
        "name": "img_45",
        "label": "Image \u2014 Katy High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_46",
        "label": "Image \u2014 Katy ISD",
        "required": false
      },
      {
        "type": "image",
        "name": "img_47",
        "label": "Image \u2014 Kickstart Kids",
        "required": false
      },
      {
        "type": "image",
        "name": "img_48",
        "label": "Image \u2014 Kids Meals",
        "required": false
      },
      {
        "type": "image",
        "name": "img_49",
        "label": "Image \u2014 KISD Education Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_50",
        "label": "Image \u2014 Lakewood Church",
        "required": false
      },
      {
        "type": "image",
        "name": "img_51",
        "label": "Image \u2014 Lance McCullers Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_52",
        "label": "Image \u2014 Literacy Council Fort Bend",
        "required": false
      },
      {
        "type": "image",
        "name": "img_53",
        "label": "Image \u2014 Literacy Now",
        "required": false
      },
      {
        "type": "image",
        "name": "img_54",
        "label": "Image \u2014 Living Water International",
        "required": false
      },
      {
        "type": "image",
        "name": "img_55",
        "label": "Image \u2014 MLK Grand Parade",
        "required": false
      },
      {
        "type": "image",
        "name": "img_56",
        "label": "Image \u2014 Multiple Sclerosis Society",
        "required": false
      },
      {
        "type": "image",
        "name": "img_57",
        "label": "Image \u2014 Nehemiah Center",
        "required": false
      },
      {
        "type": "image",
        "name": "img_58",
        "label": "Image \u2014 Neighborhood Kidz Club",
        "required": false
      },
      {
        "type": "image",
        "name": "img_59",
        "label": "Image \u2014 Our Savior Lutheran",
        "required": false
      },
      {
        "type": "image",
        "name": "img_60",
        "label": "Image \u2014 Paetow High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_61",
        "label": "Image \u2014 Periwinkle Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_62",
        "label": "Image \u2014 Post Oak School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_63",
        "label": "Image \u2014 Presbyterian School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_64",
        "label": "Image \u2014 PTSD Foundation of America",
        "required": false
      },
      {
        "type": "image",
        "name": "img_65",
        "label": "Image \u2014 Regis School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_66",
        "label": "Image \u2014 River Oaks Baptist School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_67",
        "label": "Image \u2014 Rotary Club The Woodlands",
        "required": false
      },
      {
        "type": "image",
        "name": "img_68",
        "label": "Image \u2014 Sacred Heart Catholic School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_69",
        "label": "Image \u2014 Second Baptist Church",
        "required": false
      },
      {
        "type": "image",
        "name": "img_70",
        "label": "Image \u2014 Seven Lakes High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_71",
        "label": "Image \u2014 SIRE Therapeutic Horsemanship",
        "required": false
      },
      {
        "type": "image",
        "name": "img_72",
        "label": "Image \u2014 Souper Bowl of Caring",
        "required": false
      },
      {
        "type": "image",
        "name": "img_73",
        "label": "Image \u2014 Spring Branch Memorial Sports Association SBMSA",
        "required": false
      },
      {
        "type": "image",
        "name": "img_74",
        "label": "Image \u2014 St Agnes",
        "required": false
      },
      {
        "type": "image",
        "name": "img_75",
        "label": "Image \u2014 St Anne Catholic School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_76",
        "label": "Image \u2014 St Theresa Church School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_77",
        "label": "Image \u2014 St Thomas Episcopal",
        "required": false
      },
      {
        "type": "image",
        "name": "img_78",
        "label": "Image \u2014 Sunshine Kids",
        "required": false
      },
      {
        "type": "image",
        "name": "img_79",
        "label": "Image \u2014 Texas Exes",
        "required": false
      },
      {
        "type": "image",
        "name": "img_80",
        "label": "Image \u2014 Texas State University",
        "required": false
      },
      {
        "type": "image",
        "name": "img_81",
        "label": "Image \u2014 Tompkins High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_82",
        "label": "Image \u2014 Travis Elementary",
        "required": false
      },
      {
        "type": "image",
        "name": "img_83",
        "label": "Image \u2014 West University Elementary",
        "required": false
      },
      {
        "type": "image",
        "name": "img_84",
        "label": "Image \u2014 Yes Prep",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s6",
    "label": "Professional member of these great organizations",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Texas Auctioneers Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 National Auctioneers Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Benefit Auctioneer Specialist",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 American Disc Jockey Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 National Association of Realtors",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Texas Association of Realtors",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s7",
    "label": "Recognized by the organizations we serve",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_4",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_5",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_6",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_7",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_8",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_9",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_10",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_11",
        "label": "Card text",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s8",
    "label": "Contact us today to get a quote or book your nex",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Button label",
        "required": false
      }
    ]
  }
],
};

import type { Collection } from 'tinacms';

export const pageServices: Collection = {
  name: 'pageServices',
  label: "Services",
  path: 'src/content/pages',
  match: { include: 'services' },
  format: 'json',
  ui: {
    router: ({ document }) => 'services',
  },
  fields: [
  {
    "type": "object",
    "name": "seo",
    "label": "SEO (browser tab + search result)",
    "fields": [
      {
        "type": "string",
        "name": "title",
        "label": "Browser title (SEO)",
        "required": true,
        "isTitle": true
      },
      {
        "type": "string",
        "name": "description",
        "label": "Search description (SEO)",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s1",
    "label": "Let us know how we can help you with yournext ev",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_2",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "em_3",
        "label": "Italic text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_7",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_10",
        "label": "Paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s2",
    "label": "Six services, one team, one accountable partner ",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "span_4",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_5",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_6",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_7",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_8",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_9",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_10",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_11",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_12",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_13",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_14",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_15",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_16",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_17",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_18",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_19",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_20",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_21",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Texas Auctioneers Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 National Auctioneers Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Benefit Auctioneer Specialist",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 American Disc Jockey Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 National Association of Realtors",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Texas Association of Realtors",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s3",
    "label": "Every package, service by service",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_5",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "li_6",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_7",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_9",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_10",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "p_11",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_12",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "li_13",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_14",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_15",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_16",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_17",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "p_18",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_19",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "li_20",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_21",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_22",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_23",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_24",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "p_25",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_26",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "li_27",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_28",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_29",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_30",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_31",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "p_32",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_33",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "li_34",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_35",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_36",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_37",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_38",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "p_39",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_40",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "li_41",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_42",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_43",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_44",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_45",
        "label": "Link label",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s4",
    "label": "Fundraising-Focused service from the first meeti",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_5",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Johnny Bravo on the microphone at a Houston fundraising event",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s5",
    "label": "Non-profits, schools and companies across Housto",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Catholic Charities",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 Crohn's & Colitis Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Episcopal High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 Houston Symphony",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 Houston Texans Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Junior League of Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_7",
        "label": "Image \u2014 Leukemia & Lymphoma Society",
        "required": false
      },
      {
        "type": "image",
        "name": "img_8",
        "label": "Image \u2014 MS Society",
        "required": false
      },
      {
        "type": "image",
        "name": "img_9",
        "label": "Image \u2014 Sunshine Kids",
        "required": false
      },
      {
        "type": "image",
        "name": "img_10",
        "label": "Image \u2014 Theatre Under The Stars",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s6",
    "label": "What our clients say after the event",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_4",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_5",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_6",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_7",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_8",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_9",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_10",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_11",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_12",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "a_13",
        "label": "Button label",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s7",
    "label": "Contact us today to get a quote or book your nex",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Button label",
        "required": false
      }
    ]
  }
],
};

import type { Collection } from 'tinacms';

export const pageAuctionsFundraising: Collection = {
  name: 'pageAuctionsFundraising',
  label: "Auctions & Fundraising",
  path: 'src/content/pages',
  match: { include: 'auctions-fundraising' },
  format: 'json',
  ui: {
    router: ({ document }) => 'auctions-fundraising',
  },
  fields: [
  {
    "type": "object",
    "name": "seo",
    "label": "SEO (browser tab + search result)",
    "fields": [
      {
        "type": "string",
        "name": "title",
        "label": "Browser title (SEO)",
        "required": true,
        "isTitle": true
      },
      {
        "type": "string",
        "name": "description",
        "label": "Search description (SEO)",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s1",
    "label": "FUNdraising is meant to befun",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_2",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "em_3",
        "label": "Italic text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_7",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_10",
        "label": "Paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s2",
    "label": "A licensed benefit auctioneer in the room is a d",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Lead paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s3",
    "label": "Auction & fundraising clients",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Be A Resource BEAR",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 Boots for Troops",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Briarwood School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 Catholic Charities",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 Children's Assessment Center",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Children's Museum Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_7",
        "label": "Image \u2014 Covenant House",
        "required": false
      },
      {
        "type": "image",
        "name": "img_8",
        "label": "Image \u2014 Crohn's & Colitis Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_9",
        "label": "Image \u2014 Duchesne Academy",
        "required": false
      },
      {
        "type": "image",
        "name": "img_10",
        "label": "Image \u2014 Episcopal High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_11",
        "label": "Image \u2014 Help Cure HD",
        "required": false
      },
      {
        "type": "image",
        "name": "img_12",
        "label": "Image \u2014 Holy Spirit Episcopal",
        "required": false
      },
      {
        "type": "image",
        "name": "img_13",
        "label": "Image \u2014 Houston Children's Charities",
        "required": false
      },
      {
        "type": "image",
        "name": "img_14",
        "label": "Image \u2014 Houston Community College",
        "required": false
      },
      {
        "type": "image",
        "name": "img_15",
        "label": "Image \u2014 Houston Fire Department",
        "required": false
      },
      {
        "type": "image",
        "name": "img_16",
        "label": "Image \u2014 Houston PetSet",
        "required": false
      },
      {
        "type": "image",
        "name": "img_17",
        "label": "Image \u2014 Houston Police Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_18",
        "label": "Image \u2014 Houston Symphony",
        "required": false
      },
      {
        "type": "image",
        "name": "img_19",
        "label": "Image \u2014 Houston Texans Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_20",
        "label": "Image \u2014 Hunters Creek Elementary",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s4",
    "label": "Education is important to success.",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "em_5",
        "label": "Italic text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_6",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_7",
        "label": "Heading",
        "required": false
      },
      {
        "type": "string",
        "name": "span_8",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_9",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_10",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_11",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_12",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_13",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_14",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_15",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_16",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "span_17",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_18",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_19",
        "label": "Text",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Johnny \u2018Bravo\u2019 Holloway, founder of Johnny Bravo Entertainment",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 Benefit Auctioneer Specialist",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 National Auctioneers Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 Texas Auctioneers Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 Johnny Bravo working a fundraising event",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Johnny Bravo Entertainment event photograph",
        "required": false
      },
      {
        "type": "image",
        "name": "img_7",
        "label": "Image \u2014 Johnny Bravo serving as master of ceremonies",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s5",
    "label": "Auctioneer packages built around the size of you",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_5",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_6",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "li_7",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_10",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_11",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_12",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_13",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "li_14",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_15",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_16",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_17",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_18",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_19",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_20",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_21",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_22",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "li_23",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_24",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_25",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_26",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_27",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_28",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_29",
        "label": "Paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s6",
    "label": "90, 60, 30 Fundraising Consultation Package",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "span_4",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_5",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_6",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_7",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_8",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_9",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_10",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_11",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_12",
        "label": "Heading",
        "required": false
      },
      {
        "type": "string",
        "name": "span_13",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_14",
        "label": "Stat label",
        "required": false
      },
      {
        "type": "string",
        "name": "span_15",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_16",
        "label": "Stat label",
        "required": false
      },
      {
        "type": "string",
        "name": "span_17",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_18",
        "label": "Stat label",
        "required": false
      },
      {
        "type": "string",
        "name": "span_19",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_20",
        "label": "Stat label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_21",
        "label": "Link label",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s7",
    "label": "Nights this auctioneer was on the mic",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_5",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_6",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_7",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_8",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_9",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "a_10",
        "label": "Link label",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Houston Chronicle, January 31 2022",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 PaperCity, February 7 2022",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Click2Houston, August 28 2022",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s8",
    "label": "What auction chairs say afterwards",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_3",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_4",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_5",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_6",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_7",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_8",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_9",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_10",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_11",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "a_12",
        "label": "Button label",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s9",
    "label": "Contact us today to get a quote or book your nex",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Button label",
        "required": false
      }
    ]
  }
],
};

import type { Collection } from 'tinacms';

export const pageAudioVisual: Collection = {
  name: 'pageAudioVisual',
  label: "Audio Visual (A/V)",
  path: 'src/content/pages',
  match: { include: 'audio-visual' },
  format: 'json',
  ui: {
    router: ({ document }) => 'audio-visual',
  },
  fields: [
  {
    "type": "object",
    "name": "seo",
    "label": "SEO (browser tab + search result)",
    "fields": [
      {
        "type": "string",
        "name": "title",
        "label": "Browser title (SEO)",
        "required": true,
        "isTitle": true
      },
      {
        "type": "string",
        "name": "description",
        "label": "Search description (SEO)",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s1",
    "label": "Fundraising-FocusedAVL",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_2",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "em_3",
        "label": "Italic text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_7",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_10",
        "label": "Paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s2",
    "label": "A production team that has already stood in your",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Lead paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s3",
    "label": "Sound, screens and lighting sized to your room",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_5",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_6",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_7",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "strong_8",
        "label": "Bold text",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_10",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_11",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_12",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_13",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_14",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_15",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "a_16",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "p_17",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_18",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_19",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_20",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "strong_21",
        "label": "Bold text",
        "required": false
      },
      {
        "type": "string",
        "name": "li_22",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_23",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_24",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_25",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_26",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_27",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_28",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_29",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_30",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "a_31",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "p_32",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_33",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_34",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "span_35",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_36",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "strong_37",
        "label": "Bold text",
        "required": false
      },
      {
        "type": "string",
        "name": "li_38",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_39",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_40",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_41",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_42",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_43",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_44",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_45",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_46",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_47",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_48",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_49",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_50",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "a_51",
        "label": "Button label",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s4",
    "label": "Additional Upgrades Available for all Packages",
    "fields": [
      {
        "type": "string",
        "name": "span_1",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_2",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_3",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "li_5",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_6",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_7",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_10",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_11",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_12",
        "label": "Heading",
        "required": false
      },
      {
        "type": "string",
        "name": "span_13",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_14",
        "label": "Stat label",
        "required": false
      },
      {
        "type": "string",
        "name": "span_15",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_16",
        "label": "Stat label",
        "required": false
      },
      {
        "type": "string",
        "name": "span_17",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_18",
        "label": "Stat label",
        "required": false
      },
      {
        "type": "string",
        "name": "span_19",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_20",
        "label": "Stat label",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_21",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_22",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_23",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_24",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_25",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_26",
        "label": "Text",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Audio-visual production at a Houston awards show",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s5",
    "label": "Our Audio/Visual clients",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Attack Poverty",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 Boots for Troops",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Casa de Esperanza",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 Homemade Hope",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 Hunters Creek Elementary",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Literacy Council of Fort Bend",
        "required": false
      },
      {
        "type": "image",
        "name": "img_7",
        "label": "Image \u2014 Literacy Now",
        "required": false
      },
      {
        "type": "image",
        "name": "img_8",
        "label": "Image \u2014 Presbyterian School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_9",
        "label": "Image \u2014 SIRE Therapeutic Horsemanship",
        "required": false
      },
      {
        "type": "image",
        "name": "img_10",
        "label": "Image \u2014 St. Theresa Church School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_11",
        "label": "Image \u2014 Travis Elementary",
        "required": false
      },
      {
        "type": "image",
        "name": "img_12",
        "label": "Image \u2014 Catholic Charities",
        "required": false
      },
      {
        "type": "image",
        "name": "img_13",
        "label": "Image \u2014 Children's Assessment Center",
        "required": false
      },
      {
        "type": "image",
        "name": "img_14",
        "label": "Image \u2014 Covenant House",
        "required": false
      },
      {
        "type": "image",
        "name": "img_15",
        "label": "Image \u2014 Houston PetSet",
        "required": false
      },
      {
        "type": "image",
        "name": "img_16",
        "label": "Image \u2014 Junior League of Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_17",
        "label": "Image \u2014 Periwinkle Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_18",
        "label": "Image \u2014 Ronald McDonald House Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_19",
        "label": "Image \u2014 Sunshine Kids",
        "required": false
      },
      {
        "type": "image",
        "name": "img_20",
        "label": "Image \u2014 Theatre Under The Stars",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s6",
    "label": "Let\u2019s talk about reaching your fundraising goals",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_5",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Link label",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s7",
    "label": "Contact us today to get a quote or book your nex",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Button label",
        "required": false
      }
    ]
  }
],
};

import type { Collection } from 'tinacms';

export const pageDjServices: Collection = {
  name: 'pageDjServices',
  label: "DJ Services",
  path: 'src/content/pages',
  match: { include: 'dj-services' },
  format: 'json',
  ui: {
    router: ({ document }) => 'dj-services',
  },
  fields: [
  {
    "type": "object",
    "name": "seo",
    "label": "SEO (browser tab + search result)",
    "fields": [
      {
        "type": "string",
        "name": "title",
        "label": "Browser title (SEO)",
        "required": true,
        "isTitle": true
      },
      {
        "type": "string",
        "name": "description",
        "label": "Search description (SEO)",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s1",
    "label": "Professional DJ + ProfessionalSound System",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_2",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "em_3",
        "label": "Italic text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_7",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_10",
        "label": "Paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s2",
    "label": "DJ Package A, DJ Package B and DJ Package C",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_5",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_6",
        "label": "Stat label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_7",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_10",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_11",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_12",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_13",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_14",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_15",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_16",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_17",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "p_18",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_19",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_20",
        "label": "Stat label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_21",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_22",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_23",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_24",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_25",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_26",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_27",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_28",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_29",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_30",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_31",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "p_32",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_33",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_34",
        "label": "Stat label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_35",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_36",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_37",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_38",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_39",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_40",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_41",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_42",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_43",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_44",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_45",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_46",
        "label": "Button label",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s3",
    "label": "Package add-ons and upgrades",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_4",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "li_5",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_6",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_7",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_10",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_11",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "li_12",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_13",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_14",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_15",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_16",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_17",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_18",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_19",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_20",
        "label": "Paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s4",
    "label": "Pre-planning, music flow and a DJ who talks to y",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Johnny Bravo Holloway DJ promo graphic",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 American Disc Jockey Association",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s5",
    "label": "Schools, churches and companies that book our DJ",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 H-E-B",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 Chick-fil-A",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Houston Astros",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 Houston Dynamo FC",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 Katy ISD",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Katy High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_7",
        "label": "Image \u2014 Jordan High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_8",
        "label": "Image \u2014 Paetow High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_9",
        "label": "Image \u2014 Seven Lakes High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_10",
        "label": "Image \u2014 Tompkins High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_11",
        "label": "Image \u2014 Lakewood Church",
        "required": false
      },
      {
        "type": "image",
        "name": "img_12",
        "label": "Image \u2014 Second Baptist Church",
        "required": false
      },
      {
        "type": "image",
        "name": "img_13",
        "label": "Image \u2014 BMW West Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_14",
        "label": "Image \u2014 Sugar Land Space Cowboys",
        "required": false
      },
      {
        "type": "image",
        "name": "img_15",
        "label": "Image \u2014 Frostwood Elementary",
        "required": false
      },
      {
        "type": "image",
        "name": "img_16",
        "label": "Image \u2014 West University Elementary",
        "required": false
      },
      {
        "type": "image",
        "name": "img_17",
        "label": "Image \u2014 Adams Junior High",
        "required": false
      },
      {
        "type": "image",
        "name": "img_18",
        "label": "Image \u2014 American Cancer Society",
        "required": false
      },
      {
        "type": "image",
        "name": "img_19",
        "label": "Image \u2014 Spring Branch Memorial Sports Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_20",
        "label": "Image \u2014 Hunter's Creek Elementary",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s6",
    "label": "Dance floors that stayed full",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_4",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_5",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_6",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_7",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_8",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_9",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_10",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_11",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_12",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "a_13",
        "label": "Button label",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s7",
    "label": "Contact us today to get a quote or book your nex",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Button label",
        "required": false
      }
    ]
  }
],
};

import type { Collection } from 'tinacms';

export const pageEventFundraisingConsulting: Collection = {
  name: 'pageEventFundraisingConsulting',
  label: "Event & Fundraising Consulting",
  path: 'src/content/pages',
  match: { include: 'event-fundraising-consulting' },
  format: 'json',
  ui: {
    router: ({ document }) => 'event-fundraising-consulting',
  },
  fields: [
  {
    "type": "object",
    "name": "seo",
    "label": "SEO (browser tab + search result)",
    "fields": [
      {
        "type": "string",
        "name": "title",
        "label": "Browser title (SEO)",
        "required": true,
        "isTitle": true
      },
      {
        "type": "string",
        "name": "description",
        "label": "Search description (SEO)",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s1",
    "label": "Let\u2019s not earn 100% of the Goal, let\u2019s achieve15",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_2",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_3",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "em_4",
        "label": "Italic text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_5",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_10",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_11",
        "label": "Paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s2",
    "label": "We have a proven process that focuses toward Eng",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Lead paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s3",
    "label": "We help teams fundraise with personalized servic",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_3",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_4",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_5",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_6",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_7",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_8",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_9",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_10",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_11",
        "label": "Card title",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Texas Auctioneers Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 National Auctioneers Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Benefit Auctioneer Specialist",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 American Disc Jockey Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 National Association of Realtors",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Texas Association of Realtors",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s4",
    "label": "90/60/30 Event Consultation",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_5",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_6",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Button label",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Johnny \u2018Bravo\u2019 Holloway, founder of Johnny Bravo Entertainment",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s5",
    "label": "Successful fundraising is when you engage and en",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_3",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_5",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_6",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_7",
        "label": "Text",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Virtual fundraising event promotion",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s6",
    "label": "High standards. Happy clients.",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_4",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_5",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_6",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_7",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_8",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_9",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "a_10",
        "label": "Button label",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s7",
    "label": "Contact us today to get a quote or book your nex",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Button label",
        "required": false
      }
    ]
  }
],
};

import type { Collection } from 'tinacms';

export const pageMc: Collection = {
  name: 'pageMc',
  label: "Master of Ceremonies (MC)",
  path: 'src/content/pages',
  match: { include: 'mc' },
  format: 'json',
  ui: {
    router: ({ document }) => 'mc',
  },
  fields: [
  {
    "type": "object",
    "name": "seo",
    "label": "SEO (browser tab + search result)",
    "fields": [
      {
        "type": "string",
        "name": "title",
        "label": "Browser title (SEO)",
        "required": true,
        "isTitle": true
      },
      {
        "type": "string",
        "name": "description",
        "label": "Search description (SEO)",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s1",
    "label": "Available for Virtual, In-Person, orHybridevents",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_2",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_3",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "em_4",
        "label": "Italic text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_5",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_10",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_11",
        "label": "Paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s2",
    "label": "We will connect all the segments together and ke",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_5",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Johnny Bravo on stage as MC at the GHBA PRISM Awards show",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s3",
    "label": "What Can a Virtual MC Do For You?",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "li_4",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_5",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_6",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_7",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_10",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_11",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "li_12",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_13",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_14",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_15",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_16",
        "label": "Link label",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s4",
    "label": "MC Package A, MC Package B and MC Package C",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_5",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_6",
        "label": "Stat label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_7",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_10",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_11",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "p_12",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_13",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_14",
        "label": "Stat label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_15",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_16",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_17",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_18",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_19",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_20",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "p_21",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "span_22",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_23",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_24",
        "label": "Stat label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_25",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_26",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_27",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_28",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_29",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_30",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_31",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "span_32",
        "label": "Text",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Johnny Bravo hosting an event on stage",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s5",
    "label": "Departments, districts, schools and non-profits ",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 City of Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 City of Pearland",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Drug Enforcement Administration",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 Fellowship of Christian Athletes",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 Boots for Troops",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Catholic Charities",
        "required": false
      },
      {
        "type": "image",
        "name": "img_7",
        "label": "Image \u2014 Crohn's & Colitis Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_8",
        "label": "Image \u2014 Duchesne Academy",
        "required": false
      },
      {
        "type": "image",
        "name": "img_9",
        "label": "Image \u2014 Greater Houston Builders Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_10",
        "label": "Image \u2014 Harris County Sheriff's Office",
        "required": false
      },
      {
        "type": "image",
        "name": "img_11",
        "label": "Image \u2014 Houston Astros",
        "required": false
      },
      {
        "type": "image",
        "name": "img_12",
        "label": "Image \u2014 Houston Fire Department",
        "required": false
      },
      {
        "type": "image",
        "name": "img_13",
        "label": "Image \u2014 Houston Police Department",
        "required": false
      },
      {
        "type": "image",
        "name": "img_14",
        "label": "Image \u2014 Houston Police Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_15",
        "label": "Image \u2014 Hunter's Creek Elementary",
        "required": false
      },
      {
        "type": "image",
        "name": "img_16",
        "label": "Image \u2014 Incarnate Word Academy",
        "required": false
      },
      {
        "type": "image",
        "name": "img_17",
        "label": "Image \u2014 Interfaith of The Woodlands",
        "required": false
      },
      {
        "type": "image",
        "name": "img_18",
        "label": "Image \u2014 Katy ISD",
        "required": false
      },
      {
        "type": "image",
        "name": "img_19",
        "label": "Image \u2014 Leukemia & Lymphoma Society",
        "required": false
      },
      {
        "type": "image",
        "name": "img_20",
        "label": "Image \u2014 MS Society",
        "required": false
      },
      {
        "type": "image",
        "name": "img_21",
        "label": "Image \u2014 Ronald McDonald House Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_22",
        "label": "Image \u2014 St Theresa Church School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_23",
        "label": "Image \u2014 Sugar Land Space Cowboys",
        "required": false
      },
      {
        "type": "image",
        "name": "img_24",
        "label": "Image \u2014 Texas Exes",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s6",
    "label": "Clients on what an MC brings to the night",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_4",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_5",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_6",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_7",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_8",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_9",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_10",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_11",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_12",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "a_13",
        "label": "Button label",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s7",
    "label": "Contact us today to get a quote or book your nex",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Button label",
        "required": false
      }
    ]
  }
],
};

import type { Collection } from 'tinacms';

export const pageNews: Collection = {
  name: 'pageNews',
  label: "In The News",
  path: 'src/content/pages',
  match: { include: 'news' },
  format: 'json',
  ui: {
    router: ({ document }) => 'news',
  },
  fields: [
  {
    "type": "object",
    "name": "seo",
    "label": "SEO (browser tab + search result)",
    "fields": [
      {
        "type": "string",
        "name": "title",
        "label": "Browser title (SEO)",
        "required": true,
        "isTitle": true
      },
      {
        "type": "string",
        "name": "description",
        "label": "Search description (SEO)",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s1",
    "label": "In TheNews",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_2",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "em_3",
        "label": "Italic text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_7",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_10",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 PaperCity, December 30 2022",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s2",
    "label": "Two decades of Houston fundraising nights, as th",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "span_3",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_4",
        "label": "Stat label",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s3",
    "label": "Auctioneer, MC, DJ and fundraising consulting \u2014 ",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_5",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_6",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_7",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_8",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_9",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_10",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_11",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_12",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_13",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_14",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_15",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_16",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_17",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_18",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_19",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_20",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_21",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_22",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_23",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_24",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_25",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_26",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_27",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_28",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_29",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_30",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_31",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_32",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_33",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_34",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_35",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_36",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_37",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_38",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_39",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_40",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_41",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_42",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_43",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_44",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_45",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_46",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_47",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_48",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_49",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_50",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_51",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_52",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_53",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_54",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_55",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_56",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_57",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_58",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_59",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_60",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_61",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_62",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_63",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_64",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_65",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_66",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_67",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_68",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_69",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_70",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_71",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_72",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_73",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_74",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_75",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_76",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_77",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_78",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_79",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_80",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_81",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_82",
        "label": "Card meta",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_83",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_84",
        "label": "Card text",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 PaperCity, Dec 30, 2022",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 Click2Houston, Aug 28, 2022",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Woodlands Online, Aug 24, 2022",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 PaperCity, Feb 07, 2022",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 Houston Chronicle, Jan 31, 2022",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Houston Culture Map, Nov 22, 2021",
        "required": false
      },
      {
        "type": "image",
        "name": "img_7",
        "label": "Image \u2014 The Social Book, Nov 22, 2021",
        "required": false
      },
      {
        "type": "image",
        "name": "img_8",
        "label": "Image \u2014 CKW Luxe, Nov 12, 2021",
        "required": false
      },
      {
        "type": "image",
        "name": "img_9",
        "label": "Image \u2014 Broadway World, Oct 28, 2021",
        "required": false
      },
      {
        "type": "image",
        "name": "img_10",
        "label": "Image \u2014 Houston CityBook, Oct 13, 2021",
        "required": false
      },
      {
        "type": "image",
        "name": "img_11",
        "label": "Image \u2014 The PaperCity, Aug 27, 2021",
        "required": false
      },
      {
        "type": "image",
        "name": "img_12",
        "label": "Image \u2014 Ft Bend Independent, Apr 09, 2021",
        "required": false
      },
      {
        "type": "image",
        "name": "img_13",
        "label": "Image \u2014 Culture Map, Jan 26, 2021",
        "required": false
      },
      {
        "type": "image",
        "name": "img_14",
        "label": "Image \u2014 Philanthropy Lifestyles, Jan 06, 2021",
        "required": false
      },
      {
        "type": "image",
        "name": "img_15",
        "label": "Image \u2014 Society Texas, Nov 09, 2020",
        "required": false
      },
      {
        "type": "image",
        "name": "img_16",
        "label": "Image \u2014 Culture Map, Oct 28, 2020",
        "required": false
      },
      {
        "type": "image",
        "name": "img_17",
        "label": "Image \u2014 PaperCity, Oct 26, 2020",
        "required": false
      },
      {
        "type": "image",
        "name": "img_18",
        "label": "Image \u2014 The Katy News, Jul 30, 2020",
        "required": false
      },
      {
        "type": "image",
        "name": "img_19",
        "label": "Image \u2014 Houston Chronicle, Jan 28, 2020",
        "required": false
      },
      {
        "type": "image",
        "name": "img_20",
        "label": "Image \u2014 PaperCity, Aug 23, 2019",
        "required": false
      },
      {
        "type": "image",
        "name": "img_21",
        "label": "Image \u2014 Houston Chronicle, Aug 22, 2019",
        "required": false
      },
      {
        "type": "image",
        "name": "img_22",
        "label": "Image \u2014 Society Texas, Jun 28, 2019",
        "required": false
      },
      {
        "type": "image",
        "name": "img_23",
        "label": "Image \u2014 Hello Woodlands, May 03, 2017",
        "required": false
      },
      {
        "type": "image",
        "name": "img_24",
        "label": "Image \u2014 City of Houston, Mar 18, 2012",
        "required": false
      },
      {
        "type": "image",
        "name": "img_25",
        "label": "Image \u2014 Culture Map, Jun 16, 2010",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s4",
    "label": "Contact us today to get a quote or book your nex",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Button label",
        "required": false
      }
    ]
  }
],
};

import type { Collection } from 'tinacms';

export const pageTestimonials: Collection = {
  name: 'pageTestimonials',
  label: "Testimonials",
  path: 'src/content/pages',
  match: { include: 'testimonials' },
  format: 'json',
  ui: {
    router: ({ document }) => 'testimonials',
  },
  fields: [
  {
    "type": "object",
    "name": "seo",
    "label": "SEO (browser tab + search result)",
    "fields": [
      {
        "type": "string",
        "name": "title",
        "label": "Browser title (SEO)",
        "required": true,
        "isTitle": true
      },
      {
        "type": "string",
        "name": "description",
        "label": "Search description (SEO)",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s1",
    "label": "Twenty-five references,in their words",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_2",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "em_3",
        "label": "Italic text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_7",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_9",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_10",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Johnny Bravo hosting the GHBA Prism Awards show",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s2",
    "label": "Repeat business is the review that counts",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s3",
    "label": "Bravo on a fabulous event",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_4",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_5",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_6",
        "label": "Text",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Presbyterian School",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s4",
    "label": "The other 23 references, verbatim",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_4",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_5",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_6",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_7",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_8",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_9",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_10",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_11",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_12",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_13",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_14",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_15",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_16",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_17",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_18",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_19",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_20",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_21",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_22",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_23",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_24",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_25",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_26",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_27",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_28",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_29",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_30",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_31",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_32",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_33",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_34",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_35",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_36",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_37",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_38",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_39",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_40",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_41",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_42",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_43",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_44",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_45",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_46",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_47",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_48",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_49",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_50",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_51",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_52",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_53",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_54",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_55",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_56",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_57",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_58",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_59",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_60",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_61",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_62",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_63",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_64",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_65",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_66",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_67",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_68",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_69",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_70",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_71",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_72",
        "label": "Text",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Catholic Charities",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 Incarnate Word Academy",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Children\u2019s Safe Harbor",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 The Leukemia & Lymphoma Society",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 Lillian Farms Washington Texas",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Katy High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_7",
        "label": "Image \u2014 Owner, Cyclone Anaya\u2019s Restaurant",
        "required": false
      },
      {
        "type": "image",
        "name": "img_8",
        "label": "Image \u2014 Memorial Parkway Junior High",
        "required": false
      },
      {
        "type": "image",
        "name": "img_9",
        "label": "Image \u2014 Executive Director, Meineke Car Care Bowl of Texas (formerly the Texas Bowl)",
        "required": false
      },
      {
        "type": "image",
        "name": "img_10",
        "label": "Image \u2014 Ruthie Courville",
        "required": false
      },
      {
        "type": "image",
        "name": "img_11",
        "label": "Image \u2014 Co-Chair, Mayde Creek High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_12",
        "label": "Image \u2014 2022__01__testimonial-anonymous.jpg",
        "required": false
      },
      {
        "type": "image",
        "name": "img_13",
        "label": "Image \u2014 Wedding at The Alden in Downtown Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_14",
        "label": "Image \u2014 Cy Lakes High School Prom Coordinator at the Berry Center",
        "required": false
      },
      {
        "type": "image",
        "name": "img_15",
        "label": "Image \u2014 Seven Lakes High School Prom Coordinator at the Hilton Post Oak",
        "required": false
      },
      {
        "type": "image",
        "name": "img_16",
        "label": "Image \u2014 Erika\u2019s sweet 16 Birthday",
        "required": false
      },
      {
        "type": "image",
        "name": "img_17",
        "label": "Image \u2014 Wedding at the La Colombe Dor",
        "required": false
      },
      {
        "type": "image",
        "name": "img_18",
        "label": "Image \u2014 2022__01__testimonial-anonymous.jpg",
        "required": false
      },
      {
        "type": "image",
        "name": "img_19",
        "label": "Image \u2014 Travis Elementary Auction Chair",
        "required": false
      },
      {
        "type": "image",
        "name": "img_20",
        "label": "Image \u2014 Travis Elementary Auction Chair",
        "required": false
      },
      {
        "type": "image",
        "name": "img_21",
        "label": "Image \u2014 Founder, BONA Foundation and BONA Fitness",
        "required": false
      },
      {
        "type": "image",
        "name": "img_22",
        "label": "Image \u2014 Wedding at the Crystal Ballroom",
        "required": false
      },
      {
        "type": "image",
        "name": "img_23",
        "label": "Image \u2014 Nehemiah Center",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s5",
    "label": "Client & community partners",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Catholic Charities",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 Incarnate Word Academy",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Presbyterian School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 Leukemia & Lymphoma Society",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 Nehemiah Center",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Travis Elementary",
        "required": false
      },
      {
        "type": "image",
        "name": "img_7",
        "label": "Image \u2014 Katy High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_8",
        "label": "Image \u2014 Seven Lakes High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_9",
        "label": "Image \u2014 Houston Astros",
        "required": false
      },
      {
        "type": "image",
        "name": "img_10",
        "label": "Image \u2014 H-E-B",
        "required": false
      },
      {
        "type": "image",
        "name": "img_11",
        "label": "Image \u2014 Houston Texans Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_12",
        "label": "Image \u2014 Houston Livestock Show and Rodeo",
        "required": false
      },
      {
        "type": "image",
        "name": "img_13",
        "label": "Image \u2014 89.3 KSBJ",
        "required": false
      },
      {
        "type": "image",
        "name": "img_14",
        "label": "Image \u2014 American Cancer Society",
        "required": false
      },
      {
        "type": "image",
        "name": "img_15",
        "label": "Image \u2014 City of Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_16",
        "label": "Image \u2014 Junior League Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_17",
        "label": "Image \u2014 Ronald McDonald House Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_18",
        "label": "Image \u2014 Houston Symphony",
        "required": false
      },
      {
        "type": "image",
        "name": "img_19",
        "label": "Image \u2014 St. Agnes Academy",
        "required": false
      },
      {
        "type": "image",
        "name": "img_20",
        "label": "Image \u2014 Crohn's & Colitis Foundation",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s6",
    "label": "Non-profits, schools, cities and companies he se",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Attack Poverty",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 Boots for Troops",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Briarwood School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 Casa de Esperanza",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 Children's Assessment Center",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Children's Museum Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_7",
        "label": "Image \u2014 Covenant House",
        "required": false
      },
      {
        "type": "image",
        "name": "img_8",
        "label": "Image \u2014 Duchesne Academy",
        "required": false
      },
      {
        "type": "image",
        "name": "img_9",
        "label": "Image \u2014 Episcopal High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_10",
        "label": "Image \u2014 First Baptist Academy",
        "required": false
      },
      {
        "type": "image",
        "name": "img_11",
        "label": "Image \u2014 Frostwood Elementary",
        "required": false
      },
      {
        "type": "image",
        "name": "img_12",
        "label": "Image \u2014 Greater Houston Builders Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_13",
        "label": "Image \u2014 Harris County Sheriff's Office",
        "required": false
      },
      {
        "type": "image",
        "name": "img_14",
        "label": "Image \u2014 Help Cure HD",
        "required": false
      },
      {
        "type": "image",
        "name": "img_15",
        "label": "Image \u2014 Holy Spirit Episcopal",
        "required": false
      },
      {
        "type": "image",
        "name": "img_16",
        "label": "Image \u2014 Homemade Hope",
        "required": false
      },
      {
        "type": "image",
        "name": "img_17",
        "label": "Image \u2014 Houston Children's Charities",
        "required": false
      },
      {
        "type": "image",
        "name": "img_18",
        "label": "Image \u2014 Houston Police Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_19",
        "label": "Image \u2014 Jewish Family Services",
        "required": false
      },
      {
        "type": "image",
        "name": "img_20",
        "label": "Image \u2014 John Cooper School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_21",
        "label": "Image \u2014 Junior Achievement",
        "required": false
      },
      {
        "type": "image",
        "name": "img_22",
        "label": "Image \u2014 Kailee Mills Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_23",
        "label": "Image \u2014 Katy ISD",
        "required": false
      },
      {
        "type": "image",
        "name": "img_24",
        "label": "Image \u2014 Kickstart Kids",
        "required": false
      },
      {
        "type": "image",
        "name": "img_25",
        "label": "Image \u2014 Kids' Meals",
        "required": false
      },
      {
        "type": "image",
        "name": "img_26",
        "label": "Image \u2014 Lance McCullers Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_27",
        "label": "Image \u2014 Literacy Now",
        "required": false
      },
      {
        "type": "image",
        "name": "img_28",
        "label": "Image \u2014 Living Water International",
        "required": false
      },
      {
        "type": "image",
        "name": "img_29",
        "label": "Image \u2014 MLK Grand Parade",
        "required": false
      },
      {
        "type": "image",
        "name": "img_30",
        "label": "Image \u2014 PTSD Foundation of America",
        "required": false
      },
      {
        "type": "image",
        "name": "img_31",
        "label": "Image \u2014 Paetow High School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_32",
        "label": "Image \u2014 Periwinkle Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_33",
        "label": "Image \u2014 Post Oak School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_34",
        "label": "Image \u2014 Regis School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_35",
        "label": "Image \u2014 Rotary Club of The Woodlands",
        "required": false
      },
      {
        "type": "image",
        "name": "img_36",
        "label": "Image \u2014 SIRE Therapeutic Horsemanship",
        "required": false
      },
      {
        "type": "image",
        "name": "img_37",
        "label": "Image \u2014 Sacred Heart Catholic School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_38",
        "label": "Image \u2014 Second Baptist Church",
        "required": false
      },
      {
        "type": "image",
        "name": "img_39",
        "label": "Image \u2014 Souper Bowl of Caring",
        "required": false
      },
      {
        "type": "image",
        "name": "img_40",
        "label": "Image \u2014 Spring Branch Memorial Sports Association",
        "required": false
      },
      {
        "type": "image",
        "name": "img_41",
        "label": "Image \u2014 St. Anne Catholic School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_42",
        "label": "Image \u2014 St. Thomas Episcopal",
        "required": false
      },
      {
        "type": "image",
        "name": "img_43",
        "label": "Image \u2014 Sugar Land Space Cowboys",
        "required": false
      },
      {
        "type": "image",
        "name": "img_44",
        "label": "Image \u2014 Sunshine Kids",
        "required": false
      },
      {
        "type": "image",
        "name": "img_45",
        "label": "Image \u2014 Theatre Under The Stars",
        "required": false
      },
      {
        "type": "image",
        "name": "img_46",
        "label": "Image \u2014 Texas Exes",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s7",
    "label": "Make your next event the one they quote",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_5",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_8",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_9",
        "label": "Button label",
        "required": false
      }
    ]
  }
],
};

import type { Collection } from 'tinacms';

export const pageVirtualFundraising: Collection = {
  name: 'pageVirtualFundraising',
  label: "Virtual Fundraising",
  path: 'src/content/pages',
  match: { include: 'virtual-fundraising' },
  format: 'json',
  ui: {
    router: ({ document }) => 'virtual-fundraising',
  },
  fields: [
  {
    "type": "object",
    "name": "seo",
    "label": "SEO (browser tab + search result)",
    "fields": [
      {
        "type": "string",
        "name": "title",
        "label": "Browser title (SEO)",
        "required": true,
        "isTitle": true
      },
      {
        "type": "string",
        "name": "description",
        "label": "Search description (SEO)",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s1",
    "label": "It doesn\u2019t matterhowwe gather, but that wedogath",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_2",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_3",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_4",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "em_5",
        "label": "Italic text",
        "required": false
      },
      {
        "type": "string",
        "name": "em_6",
        "label": "Italic text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_7",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_8",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_9",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_10",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_11",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_12",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_13",
        "label": "Paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s2",
    "label": "Virtual Fundraising from Johnny Bravo Entertainm",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Lead paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s3",
    "label": "Virtual Fundraising Offers",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_3",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_5",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_6",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_7",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_8",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_9",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_10",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_11",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_12",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_13",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_14",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_15",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_16",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_17",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_18",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "h3_19",
        "label": "Card title",
        "required": false
      },
      {
        "type": "string",
        "name": "p_20",
        "label": "Card text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_21",
        "label": "Paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s4",
    "label": "Our Virtual Fundraising Clients",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Souper Bowl of Caring",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 Houston PetSet",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 Literacy Council Fort Bend",
        "required": false
      },
      {
        "type": "image",
        "name": "img_4",
        "label": "Image \u2014 SIRE Therapeutic Horsemanship",
        "required": false
      },
      {
        "type": "image",
        "name": "img_5",
        "label": "Image \u2014 Theatre Under The Stars",
        "required": false
      },
      {
        "type": "image",
        "name": "img_6",
        "label": "Image \u2014 Travis Elementary",
        "required": false
      },
      {
        "type": "image",
        "name": "img_7",
        "label": "Image \u2014 Child Advocates Fort Bend",
        "required": false
      },
      {
        "type": "image",
        "name": "img_8",
        "label": "Image \u2014 Child Advocates Houston",
        "required": false
      },
      {
        "type": "image",
        "name": "img_9",
        "label": "Image \u2014 Citizens for Animal Protection",
        "required": false
      },
      {
        "type": "image",
        "name": "img_10",
        "label": "Image \u2014 DEA Red Ribbon Week",
        "required": false
      },
      {
        "type": "image",
        "name": "img_11",
        "label": "Image \u2014 Eyes On Me",
        "required": false
      },
      {
        "type": "image",
        "name": "img_12",
        "label": "Image \u2014 Fay School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_13",
        "label": "Image \u2014 Frank Black Middle School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_14",
        "label": "Image \u2014 Huggins Elementary",
        "required": false
      },
      {
        "type": "image",
        "name": "img_15",
        "label": "Image \u2014 KISD Education Foundation",
        "required": false
      },
      {
        "type": "image",
        "name": "img_16",
        "label": "Image \u2014 Katy Coastal Prairie Conservancy",
        "required": false
      },
      {
        "type": "image",
        "name": "img_17",
        "label": "Image \u2014 Neighborhood Kidz Club",
        "required": false
      },
      {
        "type": "image",
        "name": "img_18",
        "label": "Image \u2014 River Oaks Baptist School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_19",
        "label": "Image \u2014 Sacred Heart Catholic School",
        "required": false
      },
      {
        "type": "image",
        "name": "img_20",
        "label": "Image \u2014 St Anne Catholic School",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s5",
    "label": "We bring nearly two decades of experience with J",
    "fields": [
      {
        "type": "string",
        "name": "span_1",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_2",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_3",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_5",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Link label",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Johnny \u2018Bravo\u2019 Holloway, founder of Johnny Bravo Entertainment",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 Virtual fundraising event promotion",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s6",
    "label": "Let\u2019s Talk About Reaching Your Fundraising Goals",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_5",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_6",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Link label",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 2022__08__maxresdefault.jpg",
        "required": false
      },
      {
        "type": "image",
        "name": "img_2",
        "label": "Image \u2014 2022__08__maxresdefault-1.jpg",
        "required": false
      },
      {
        "type": "image",
        "name": "img_3",
        "label": "Image \u2014 2022__10__maxresdefault-2.jpg",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s7",
    "label": "High standards. Happy clients.",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_4",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_5",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_6",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "blockquote_7",
        "label": "Quote",
        "required": false
      },
      {
        "type": "string",
        "name": "figcaption_8",
        "label": "Caption",
        "required": false
      },
      {
        "type": "string",
        "name": "span_9",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "a_10",
        "label": "Button label",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s8",
    "label": "Contact us today to get a quote or book your nex",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_6",
        "label": "Button label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_7",
        "label": "Button label",
        "required": false
      }
    ]
  }
],
};

import type { Collection } from 'tinacms';

export const pageContact: Collection = {
  name: 'pageContact',
  label: "Contact",
  path: 'src/content/pages',
  match: { include: 'contact' },
  format: 'json',
  ui: {
    router: ({ document }) => 'contact',
  },
  fields: [
  {
    "type": "object",
    "name": "seo",
    "label": "SEO (browser tab + search result)",
    "fields": [
      {
        "type": "string",
        "name": "title",
        "label": "Browser title (SEO)",
        "required": true,
        "isTitle": true
      },
      {
        "type": "string",
        "name": "description",
        "label": "Search description (SEO)",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s1",
    "label": "Let\u2019s plan your next event",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h1_2",
        "label": "Headline",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_4",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_5",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_6",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "li_7",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "p_8",
        "label": "Paragraph",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s2",
    "label": "Tell us about the event",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Lead paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "span_4",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "li_6",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "span_7",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "li_8",
        "label": "List item",
        "required": false
      },
      {
        "type": "string",
        "name": "span_9",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_10",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "a_11",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_12",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "a_13",
        "label": "Link label",
        "required": false
      },
      {
        "type": "string",
        "name": "span_14",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_15",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_16",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_17",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_18",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_19",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_20",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_21",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_22",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_23",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_24",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_25",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_26",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_27",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_28",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_29",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_30",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_31",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_32",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_33",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_34",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_35",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_36",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "span_37",
        "label": "Text",
        "required": false
      },
      {
        "type": "string",
        "name": "p_38",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "image",
        "name": "img_1",
        "label": "Image \u2014 Johnny \u2018Bravo\u2019 Holloway on the microphone",
        "required": false
      }
    ]
  },
  {
    "type": "object",
    "name": "s3",
    "label": "Contact us today to get a quote or book your nex",
    "fields": [
      {
        "type": "string",
        "name": "p_1",
        "label": "Eyebrow / kicker",
        "required": false
      },
      {
        "type": "string",
        "name": "h2_2",
        "label": "Section heading",
        "required": false
      },
      {
        "type": "string",
        "name": "p_3",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "p_4",
        "label": "Paragraph",
        "required": false
      },
      {
        "type": "string",
        "name": "a_5",
        "label": "Link label",
        "required": false
      }
    ]
  }
],
};

export const pageCollections = [pageHome, pageAbout, pageServices, pageAuctionsFundraising, pageAudioVisual, pageDjServices, pageEventFundraisingConsulting, pageMc, pageNews, pageTestimonials, pageVirtualFundraising, pageContact];
