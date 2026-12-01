/*
 * PECTAA Smart Practice Portal — offline-first service worker.
 * Pre-caches the complete split portal so all 16 data parts are available offline.
 */
const APP_CACHE = 'pectaa-mcqs-v115';
const FONT_CACHE = 'pectaa-fonts-v1';
const PART_VERSION = '20261201-class8-staging';
const PARTS = Array.from({length:16}, (_,i) =>
  `./.portal-deploy-parts/part-${String(i+1).padStart(3,'0')}.txt?v=${PART_VERSION}`
);
const CLASS3_BANK_PARTS = Array.from({length:10}, (_,i) =>
  `./data/class3-final-v25-part-${String(i+1).padStart(2,'0')}.json?v=20261127-class3-v27`
);
const CLASS8_BANK_PARTS = Array.from({length:21}, (_,i) =>
  `./data/class8-5168-staging-20261201/part-${String(i+1).padStart(2,'0')}.json?v=20261201-class8`
);
const CLASS8_SLO_REGISTRY = './data/class8-slo-300-staging-20261201.json?v=20261201-class8';
const APP_SHELL = ['./','./index.html','./manifest.webmanifest','./icon.svg','./Classes_1_to_8_Portal_Ready_MCQ_Data%20(3).json?v=20261122-data85','./Classes_1_to_8_Portal_Ready_MCQ_Data%20(4).json?v=20261122-data85','./data/mcq-update-part-01.txt?v=20261122-data85',...CLASS3_BANK_PARTS,...CLASS8_BANK_PARTS,CLASS8_SLO_REGISTRY,...PARTS];