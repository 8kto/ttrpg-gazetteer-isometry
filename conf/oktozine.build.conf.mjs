/** @import { IDocumentConfig, IModuleBuilderConfig, ITocOverrides } from 'oktozine/types' */

/** @type {ITocOverrides} */
const settingTocConf = {
  dropLabels: ['Зловещая Изометрия: газетир', 'Содержание'],
  dropItemsFromLabels: ['Благодарности и техническая информация'],
  alwaysInclude: ['Имена народов сеттинга'],
}

/** @type {ITocOverrides} */
const tocOverrides = {
  dropLabels: ['Содержание'],
  documents: {
    main: settingTocConf,
    osr: settingTocConf,
  },
}

/** @type {Partial<IDocumentConfig>} */
const settingBookConf = {
  id: 'main',
  markdownPath: 'src/markdown/setting',
  documentTitle: 'Зловещая Изометрия: газетир',
  documentFileName: 'Зловещая Изометрия: газетир ({{version}}).pdf',
  header: 'Зловещая Изометрия: газетир',
  coverHtmlFile: '0010-cover.md',
  backCoverHtmlFile: '9999-back-cover.md',
  include: [],
  skipped: ['0501-rumors.md', '0200-desert.md', '1500-names.md'],
  tocConfig: {
    headersSelector: 'h1:not([data-skip-toc]), h2:not([data-skip-toc]), h3, h4, h5',
    rootClassName: 'toc--main',
    renderMaxLevel: 2,
  },
  tocOverrides: tocOverrides,
  bookmarksConfig: {
    config: 'build/$toc-main.json',
    skipFirstPages: 3,
    skipLastPages: 1,
  },
  buildPartSize: 8,
  buildProcessesNum: 1,
  skipHeaderAndFooter: [-1, 1, 2, 3],
  skipFooter: [],
  macros: [],
}

/** @type {Partial<IDocumentConfig>} */
const playerBookConf = {
  id: 'player',
  markdownPath: 'src/markdown/player',
  documentTitle: 'Шипы и Порталы',
  documentFileName: 'Шипы и Порталы ({{version}}).pdf',
  header: 'Шипы и Порталы',
  coverHtmlFile: '0010-cover.md',
  backCoverHtmlFile: '9999-back-cover.md',
  include: [],
  skipped: [],
  tocConfig: {
    headersSelector: 'h1:not([data-skip-toc]), h2:not([data-skip-toc]), h3, h4, h5',
    rootClassName: 'toc--main',
    renderMaxLevel: 2,
  },
  tocOverrides: tocOverrides,
  bookmarksConfig: {
    config: 'build/$toc-main.json',
    skipFirstPages: 3,
    skipLastPages: 1,
  },
  buildPartSize: 8,
  buildProcessesNum: 1,
  skipHeaderAndFooter: [-1, 1, 2, 3],
  skipFooter: [],
  macros: [],
}

/** @type {Partial<IDocumentConfig>} */
const refereeBookConf = {
  id: 'referee',
  markdownPath: 'src/markdown/referee',
  documentTitle: 'Ночь в Хинисе',
  documentFileName: 'Ночь в Хинисе ({{version}}).pdf',
  header: 'Ночь в Хинисе: рефери',
  coverHtmlFile: '0010-cover.md',
  backCoverHtmlFile: '9999-back-cover.md',
  include: [],
  skipped: [],
  tocConfig: {
    headersSelector: 'h1:not([data-skip-toc]), h2:not([data-skip-toc]), h3, h4, h5',
    rootClassName: 'toc--main',
    renderMaxLevel: 2,
  },
  tocOverrides: tocOverrides,
  bookmarksConfig: {
    config: 'build/$toc-main.json',
    skipFirstPages: 3,
    skipLastPages: 1,
  },
  buildPartSize: 8,
  buildProcessesNum: 1,
  skipHeaderAndFooter: [-1, 1, 2, 3],
  skipFooter: [],
  macros: [],
}

/** @type {IModuleBuilderConfig} */
const config = {
  version: '2',
  releaseDocumentIds: ['main'],
  template: 'one-column.html',
  footer: '2026, undefined Okto',
  header: 'Зловещая Изометрия: газетир',
  cssPath: 'build/output.css',
  webServerPort: 3001,
  keepWebServer: true,
  invalidateBuildOnPattern: /\$refs-/,
  skipped: ['$refs-blocks.md', '$refs-stats.md', '$refs-items.md', '$notes.md', 'server.html'],
  referenceFiles: ['src/markdown/$refs-stats.md', 'src/markdown/$refs-items.md'],
  draftWatermarkHtml: '<strong>Черновая версия, не для распространения</strong>',
  chapterRefPattern: 'A-FPQS',
  tocConfig: {
    rootId: 'toc-main',
  },
  skipHeaderAndFooter: [1, -1],
  documents: [settingBookConf, refereeBookConf, playerBookConf],
}

export default config
