"use strict";
(globalThis["webpackChunkknife_preview"] = globalThis["webpackChunkknife_preview"] || []).push([[84731],{

/***/ 875:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__webpack_require__.p + "assets/images/push-1424180f90ac9731537fb8e6bcedbc44.png");

/***/ }),

/***/ 3555:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__webpack_require__.p + "assets/images/spolupraca-adaf2c1acc7d342b0f438c763515e8bb.png");

/***/ }),

/***/ 28453:
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   R: () => (/* binding */ useMDXComponents),
/* harmony export */   x: () => (/* binding */ MDXProvider)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(96540);
/**
 * @import {MDXComponents} from 'mdx/types.js'
 * @import {Component, ReactElement, ReactNode} from 'react'
 */

/**
 * @callback MergeComponents
 *   Custom merge function.
 * @param {Readonly<MDXComponents>} currentComponents
 *   Current components from the context.
 * @returns {MDXComponents}
 *   Additional components.
 *
 * @typedef Props
 *   Configuration for `MDXProvider`.
 * @property {ReactNode | null | undefined} [children]
 *   Children (optional).
 * @property {Readonly<MDXComponents> | MergeComponents | null | undefined} [components]
 *   Additional components to use or a function that creates them (optional).
 * @property {boolean | null | undefined} [disableParentContext=false]
 *   Turn off outer component context (default: `false`).
 */



/** @type {Readonly<MDXComponents>} */
const emptyComponents = {}

const MDXContext = react__WEBPACK_IMPORTED_MODULE_0__.createContext(emptyComponents)

/**
 * Get current components from the MDX Context.
 *
 * @param {Readonly<MDXComponents> | MergeComponents | null | undefined} [components]
 *   Additional components to use or a function that creates them (optional).
 * @returns {MDXComponents}
 *   Current components.
 */
function useMDXComponents(components) {
  const contextComponents = react__WEBPACK_IMPORTED_MODULE_0__.useContext(MDXContext)

  // Memoize to avoid unnecessary top-level context changes
  return react__WEBPACK_IMPORTED_MODULE_0__.useMemo(
    function () {
      // Custom merge via a function prop
      if (typeof components === 'function') {
        return components(contextComponents)
      }

      return {...contextComponents, ...components}
    },
    [contextComponents, components]
  )
}

/**
 * Provider for MDX context.
 *
 * @param {Readonly<Props>} properties
 *   Properties.
 * @returns {ReactElement}
 *   Element.
 * @satisfies {Component}
 */
function MDXProvider(properties) {
  /** @type {Readonly<MDXComponents>} */
  let allComponents

  if (properties.disableParentContext) {
    allComponents =
      typeof properties.components === 'function'
        ? properties.components(emptyComponents)
        : properties.components || emptyComponents
  } else {
    allComponents = useMDXComponents(properties.components)
  }

  return react__WEBPACK_IMPORTED_MODULE_0__.createElement(
    MDXContext.Provider,
    {value: allComponents},
    properties.children
  )
}


/***/ }),

/***/ 30020:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__webpack_require__.p + "assets/images/zdielanie-b96681fe496421221b6ff8488b45774c.png");

/***/ }),

/***/ 37178:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__webpack_require__.p + "assets/images/okna-f69dcde642be109db33e8373966b2a7b.png");

/***/ }),

/***/ 59853:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  assets: () => (/* binding */ assets),
  contentTitle: () => (/* binding */ contentTitle),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  metadata: () => (/* reexport */ site_docs_sk_knifes_k_000130_spolupraca_s_claude_okna_kontext_zdielanie_index_md_b2e_namespaceObject),
  toc: () => (/* binding */ toc)
});

;// ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-sk-knifes-k-000130-spolupraca-s-claude-okna-kontext-zdielanie-index-md-b2e.json
const site_docs_sk_knifes_k_000130_spolupraca_s_claude_okna_kontext_zdielanie_index_md_b2e_namespaceObject = /*#__PURE__*/JSON.parse('{"id":"sk/knifes/K000130-spolupraca-s-claude-okna-kontext-zdielanie/K000130","title":"K000130 – Spolupráca s Claude: okná, kontext a zdieľanie","description":"Kde Claude beží, čo si jednotlivé okná a rozhovory zdieľajú a ako s ním pracovať, aby si o svoju prácu neprišiel a neostal od AI závislý.","source":"@site/docs/sk/knifes/K000130-spolupraca-s-claude-okna-kontext-zdielanie/index.md","sourceDirName":"sk/knifes/K000130-spolupraca-s-claude-okna-kontext-zdielanie","slug":"/sk/knifes/K000130-spolupraca-s-claude-okna-kontext-zdielanie/","permalink":"/sk/knifes/K000130-spolupraca-s-claude-okna-kontext-zdielanie/","draft":false,"unlisted":false,"tags":[{"inline":true,"label":"knife","permalink":"/doc-tags/knife"},{"inline":true,"label":"ai","permalink":"/doc-tags/ai"},{"inline":true,"label":"git","permalink":"/doc-tags/git"},{"inline":true,"label":"guide","permalink":"/doc-tags/guide"},{"inline":true,"label":"beginner","permalink":"/doc-tags/beginner"}],"version":"current","frontMatter":{"fm_version":"1.0.1","fm_build":"2026-12-29T18:49:06.793200+00:00","fm_version_comment":"","id":"K000130","guid":"23f659b3-4000-44b1-8aee-ff85cfac80db","dao":"knife","title":"K000130 – Spolupráca s Claude: okná, kontext a zdieľanie","description":"Kde Claude beží, čo si jednotlivé okná a rozhovory zdieľajú a ako s ním pracovať, aby si o svoju prácu neprišiel a neostal od AI závislý.","author":"Roman Kazicka","authors":["Roman Kazicka"],"category":"KNIFE","type":"guide","priority":"","tags":["knife","ai","git","guide","beginner"],"locale":"sk","created":"2026-12-29","modified":"2026-12-29","status":"inProgress","privacy":"public","rights_holder_content":"Roman Kazicka","rights_holder_system":"CAA / KNIFE / LetItGrow","license":"CC-BY-NC-SA-4.0","disclaimer":"Use at your own risk. Methods provided as-is; participation is voluntary and context-aware.","copyright":"© 2025 Roman Kazicka","origin_repo":"","origin_repo_url":"","origin_commit":"","origin_branch":"","origin_system":"CAA","origin_author":"Roman Kazicka","origin_imported_from":"","origin_import_date":"","fm_reserved1":"","fm_reserved2":""},"sidebar":"tutorialSidebar","previous":{"title":"K000129 – Claude skilly: osobný alebo projektový, a kto vyhrá","permalink":"/sk/knifes/K000129-claude-skilly-osobny-alebo-projektovy/"},"next":{"title":"K000131 – OBS virtuálna kamera v Teams","permalink":"/sk/knifes/K000131-obs-virtualna-kamera-teams/"}}');
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// ./docs/sk/knifes/K000130-spolupraca-s-claude-okna-kontext-zdielanie/index.md


const frontMatter = {
	fm_version: '1.0.1',
	fm_build: '2026-12-29T18:49:06.793200+00:00',
	fm_version_comment: '',
	id: 'K000130',
	guid: '23f659b3-4000-44b1-8aee-ff85cfac80db',
	dao: 'knife',
	title: 'K000130 – Spolupráca s Claude: okná, kontext a zdieľanie',
	description: 'Kde Claude beží, čo si jednotlivé okná a rozhovory zdieľajú a ako s ním pracovať, aby si o svoju prácu neprišiel a neostal od AI závislý.',
	author: 'Roman Kazicka',
	authors: [
		'Roman Kazicka'
	],
	category: 'KNIFE',
	type: 'guide',
	priority: '',
	tags: [
		'knife',
		'ai',
		'git',
		'guide',
		'beginner'
	],
	locale: 'sk',
	created: '2026-12-29',
	modified: '2026-12-29',
	status: 'inProgress',
	privacy: 'public',
	rights_holder_content: 'Roman Kazicka',
	rights_holder_system: 'CAA / KNIFE / LetItGrow',
	license: 'CC-BY-NC-SA-4.0',
	disclaimer: 'Use at your own risk. Methods provided as-is; participation is voluntary and context-aware.',
	copyright: '© 2025 Roman Kazicka',
	origin_repo: '',
	origin_repo_url: '',
	origin_commit: '',
	origin_branch: '',
	origin_system: 'CAA',
	origin_author: 'Roman Kazicka',
	origin_imported_from: '',
	origin_import_date: '',
	fm_reserved1: '',
	fm_reserved2: ''
};
const contentTitle = 'Spolupráca s Claude: okná, kontext a zdieľanie';

const assets = {

};



const toc = [{
  "value": "🎯 Čo rieši (účel, cieľ)",
  "id": "-čo-rieši-účel-cieľ",
  "level": 2
}, {
  "value": "🧩 Ako to rieši (princíp)",
  "id": "-ako-to-rieši-princíp",
  "level": 2
}, {
  "value": "Celý obraz",
  "id": "celý-obraz",
  "level": 3
}, {
  "value": "Každý rozhovor má vlastný kontext",
  "id": "každý-rozhovor-má-vlastný-kontext",
  "level": 3
}, {
  "value": "Okná Claude",
  "id": "okná-claude",
  "level": 3
}, {
  "value": "Kam všade Claude dosiahne",
  "id": "kam-všade-claude-dosiahne",
  "level": 3
}, {
  "value": "🧪 Ako to použiť (aplikácia)",
  "id": "-ako-to-použiť-aplikácia",
  "level": 2
}, {
  "value": "Návyky, ktoré sa osvedčili",
  "id": "návyky-ktoré-sa-osvedčili",
  "level": 3
}, {
  "value": "Bezpečnosť",
  "id": "bezpečnosť",
  "level": 3
}, {
  "value": "Nezávislosť",
  "id": "nezávislosť",
  "level": 3
}, {
  "value": "Digitálni pracovníci a naša zodpovednosť",
  "id": "digitálni-pracovníci-a-naša-zodpovednosť",
  "level": 3
}, {
  "value": "✅ Hodnota / Zhrnutie",
  "id": "-hodnota--zhrnutie",
  "level": 2
}, {
  "value": "Zdroje",
  "id": "zdroje",
  "level": 2
}];
function _createMdxContent(props) {
  const _components = {
    a: "a",
    admonition: "admonition",
    blockquote: "blockquote",
    code: "code",
    em: "em",
    h1: "h1",
    h2: "h2",
    h3: "h3",
    header: "header",
    hr: "hr",
    img: "img",
    li: "li",
    ol: "ol",
    p: "p",
    strong: "strong",
    table: "table",
    tbody: "tbody",
    td: "td",
    th: "th",
    thead: "thead",
    tr: "tr",
    ul: "ul",
    ...(0,lib/* useMDXComponents */.R)(),
    ...props.components
  };
  return (0,jsx_runtime.jsxs)(jsx_runtime.Fragment, {
    children: [(0,jsx_runtime.jsx)(_components.header, {
      children: (0,jsx_runtime.jsx)(_components.h1, {
        id: "spolupráca-s-claude-okná-kontext-a-zdieľanie",
        children: "Spolupráca s Claude: okná, kontext a zdieľanie"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "KNIFE"
        }), " – Knowledge In Friendly Examples\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Séria:"
        }), " Spolupráca človeka s AI\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Úroveň:"
        }), " Beginner\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Tagy:"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "ai"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "claude"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "git"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "kontext"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "bezpečnosť"
        })]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.admonition, {
      title: "In Progress",
      type: "caution",
      children: (0,jsx_runtime.jsx)(_components.p, {
        children: "Pracovná verzia. Vychádza z jedného pracovného dňa nad projektom KNIFE Starter a z dokumentácie Claude, stav k 29. 12. 2026. Prenos rozhovorov medzi oknami sme naživo neskúšali."
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-čo-rieši-účel-cieľ",
      children: "🎯 Čo rieši (účel, cieľ)"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Claude sa dá otvoriť v prehliadači, v mobile, v aplikácii na počítači, vo VS Code aj v termináli. Rýchlo vzniknú otázky:"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Je to stále ten istý Claude? Vie jedno okno, čo som povedal v druhom?"
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Kde sú moje súbory a kam všade sa AI dostane?"
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Čo sa stane s mojou prácou, keď AI alebo server nebude dostupný?"
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-ako-to-rieši-princíp",
      children: "🧩 Ako to rieši (princíp)"
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "celý-obraz",
      children: "Celý obraz"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Ja pracujem na svojom počítači, ktorý sa spája s GitHubom, umelou inteligenciou a poznámkami",
        src: (__webpack_require__(3555)/* ["default"] */ .A) + "",
        width: "1600",
        height: "1000"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Na serveri vznikne ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "tvoja vlastná kópia"
        }), " šablóny (na GitHube ", (0,jsx_runtime.jsx)(_components.em, {
          children: "Use this template"
        }), ")."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["K sebe si ju stiahneš cez ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "clone"
        }), "."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Po úpravách spravíš ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "commit"
        }), " (zastávka v čase u teba) a ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "push"
        }), " (uloženie na server)."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "každý-rozhovor-má-vlastný-kontext",
      children: "Každý rozhovor má vlastný kontext"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Kontext"
      }), " je to, čo AI práve „má pred sebou“: tvoje správy, jej odpovede a súbory, ktoré prečítala. Nový rozhovor začína bez neho."]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Každý rozhovor má vlastný kontext; spoločné sú súbory v priečinku",
        src: (__webpack_require__(30020)/* ["default"] */ .A) + "",
        width: "1600",
        height: "900"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Cesta, ako si rozhovory odovzdajú informácie"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Kedy"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Súbor v priečinku"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "rozhovory na tom istom počítači ho vidia hneď"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Commit (lokálny Git)"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "to isté, navyše história a možnosť vrátiť sa"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Push a pull cez GitHub"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "iný počítač alebo cloud"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsxs)(_components.td, {
            children: [(0,jsx_runtime.jsx)(_components.code, {
              children: "/resume"
            }), ", ", (0,jsx_runtime.jsx)(_components.code, {
              children: "--teleport"
            })]
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "pokračuješ v tom istom rozhovore v inom okne"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Nahratie súboru do chatu"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "chat dostane kópiu, po zmene ju nahraj znova"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Konektory"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "rozhovor si prečíta dokument zo služby, ktorú si pripojil"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "okná-claude",
      children: "Okná Claude"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Okná Claude: web, VS Code, terminál a aplikácia a ako sa medzi nimi prenáša rozhovor",
        src: (__webpack_require__(37178)/* ["default"] */ .A) + "",
        width: "1600",
        height: "950"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsxs)(_components.th, {
            children: ["Kedy sa hodí cloud (", (0,jsx_runtime.jsx)(_components.code, {
              children: "claude.ai/code"
            }), ")"]
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Kedy nie"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "dlhšia úloha a chceš zavrieť notebook"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "potrebuje niečo, čo nie je pushnuté na GitHub"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "nápad na ceste, z mobilu"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "treba tvoje aplikácie alebo zariadenia"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "viac úloh naraz, každá s vlastnou kópiou"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "dôverné veci, ktoré nemajú opustiť tvoje prostredie"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "kam-všade-claude-dosiahne",
      children: "Kam všade Claude dosiahne"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Situácia"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Čo platí"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Otvorený priečinok"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "číta ho; úpravy potvrdzuješ podľa povoľovacieho režimu"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Mimo priečinka, režim Manual"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "súborové nástroje sa najprv opýtajú"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Príkaz v termináli, ktorý schváliš"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "všade, kam tvoj používateľský účet"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Pripojený počítač (ikona notebooka v chate)"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "súbory aj aplikácie, kým prepojenie nevypneš"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-ako-to-použiť-aplikácia",
      children: "🧪 Ako to použiť (aplikácia)"
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "návyky-ktoré-sa-osvedčili",
      children: "Návyky, ktoré sa osvedčili"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Čo má prežiť rozhovor, nechaj zapísať do súboru."
        }), " Stačí „zapíš aj toto do scenar-test.md“. Po hodine práce tak vznikol použiteľný scenár, nie len história chatu."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Commit a push len na požiadanie."
        }), " Predtým si nechaj povedať, čo sa bude ukladať."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Píš správy commitov pre ľudí."
        }), " Z nich sa dá poskladať denník, ktorému rozumie aj neITčkár."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Snímka obrazovky je rýchlejšia než opis."
        }), " Skontroluj ale, či na nej nie sú heslá alebo cudzie údaje."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Over, čo AI tvrdí."
        }), " Pri nastavovaní zvuku v OBS na Macu bola prvá rada chybná a opravila ju až skúška. Pri faktoch si pýtaj zdroj a poznámku, čo je overené."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Testuj automaticky."
        }), " Test na GitHube na Windows, macOS a Linuxe odhalil chybu, ktorá sa na počítači autora neprejavila: na čistom stroji chýbalo meno autora."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Sivý návrh v poli na písanie nie je otázka na teba."
        }), " Je to návrh tvojej ďalšej správy; klávesom Tab ho prijmeš ako vlastný."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Interný príkaz povedz presne."
        }), " Slovná prosba funguje, ale čím presnejšie sa vyjadríš, tým skôr dostaneš, čo čakáš."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "bezpečnosť",
      children: "Bezpečnosť"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Čo AI potrebuje prečítať, posiela sa na servery jej prevádzkovateľa."
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Pri účtoch Free, Pro a Max závisí trénovanie na tvojom obsahu od nastavenia: ", (0,jsx_runtime.jsx)(_components.a, {
          href: "https://claude.ai/settings/data-privacy-controls",
          children: "https://claude.ai/settings/data-privacy-controls"
        }), " . So zapnutou voľbou sa údaje uchovávajú 5 rokov, inak 30 dní. Pri Team, Enterprise a API sa predvolene netrénuje."]
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Nepripájaj telefón ani web k počítaču, kým nevieš, prečo to robíš."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "nezávislosť",
      children: "Nezávislosť"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Claude upraví súbory, vznikne commit, push ho pošle na GitHub a tam môže GitHub Actions spustiť program",
        src: (__webpack_require__(875)/* ["default"] */ .A) + "",
        width: "1600",
        height: "870"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Dnes je móda dávať AI agentov všade, často bez hlbšej analýzy kontextu. ", (0,jsx_runtime.jsx)(_components.a, {
        href: "/sk/knifes/K000103-CAA_IN_SDLC/",
        children: "CAA (Context Aware Approach)"
      }), " ide opačne: ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "najprv pochop kontext, potom vyber riešenie."
      }), " Po analýze sa často ukáže, že netreba agenta, ktorý pri každom behu znova rozhoduje. Stačí aplikácia, ktorú AI pomôže vygenerovať a ktorá potom beží bez závislosti od AI modelu."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {}), (0,jsx_runtime.jsx)(_components.th, {
            children: "AI agent pri každom behu"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Aplikácia vytvorená s pomocou AI"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Keď model nie je dostupný alebo zdražie"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "práca sa zastaví alebo stojí viac"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "aplikácia beží ďalej, bez zmeny"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Správanie"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "môže sa medzi behmi líšiť"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "rovnaký vstup dá rovnaký výstup, ak je tak navrhnutá"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Overenie"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "treba sledovať priebežne"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "dá sa otestovať a prečítať kód"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Kedy dáva zmysel"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "vstupy sú premenlivé a vyžadujú úsudok"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "postup je známy a opakuje sa"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.admonition, {
      title: "Stručne",
      type: "caution",
      children: (0,jsx_runtime.jsx)(_components.p, {
        children: "AI nech proces pomôže postaviť; spúšťaj ho ako obyčajný program, ktorý sa dá otestovať a spustiť aj na vlastných zdrojoch. Inak sa staneme dobrovoľnými rukojemníkmi."
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "digitálni-pracovníci-a-naša-zodpovednosť",
      children: "Digitálni pracovníci a naša zodpovednosť"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["AI agenti sú digitálni pracovníci a ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "zodpovedáme za nich na 100 %."
      }), " Ak si prácu necháme robiť cudzími pracovníkmi, musíme vedieť odpovedať:"]
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Otázka"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Čím začať"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Ako ich preveríme?"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "kto ich prevádzkuje, za akých podmienok, skúška na úlohe so známym výsledkom"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Ako zistíme, čo vykonávajú?"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "záznamy o činnosti, história zmien (Git), schvaľovanie citlivých krokov"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Pracujú len pre nás?"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "kam odchádzajú údaje, na čo sa smú použiť, ku čomu majú prístup"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.admonition, {
      title: "Zapamätaj si",
      type: "caution",
      children: (0,jsx_runtime.jsx)(_components.p, {
        children: "Ľudského pracovníka neprijmeme bez preverenia, zmluvy a pridelených práv. Digitálny si zaslúži aspoň to isté."
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Je to veľká téma najmä pre ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "manažment organizácií"
      }), " a ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "manažment vývoja softvéru (SDLC)"
      }), "."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-hodnota--zhrnutie",
      children: "✅ Hodnota / Zhrnutie"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Rozhovory si kontext samy nevymieňajú. Spoločné sú súbory."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Git umožňuje cestovať v čase, ale len k tomu, čo je uložené."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "AI dosiahne tam, kam ju pustíš; schválený príkaz v termináli dosiahne ďaleko."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Dielňa je upratená, keď prácu skončíš uložením a zápisom toho, kde si."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "zdroje",
      children: "Zdroje"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: (0,jsx_runtime.jsx)(_components.a, {
          href: "https://code.claude.com/docs/en/platforms",
          children: "https://code.claude.com/docs/en/platforms"
        })
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: (0,jsx_runtime.jsx)(_components.a, {
          href: "https://code.claude.com/docs/en/claude-code-on-the-web",
          children: "https://code.claude.com/docs/en/claude-code-on-the-web"
        })
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: (0,jsx_runtime.jsx)(_components.a, {
          href: "https://code.claude.com/docs/en/remote-control",
          children: "https://code.claude.com/docs/en/remote-control"
        })
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: (0,jsx_runtime.jsx)(_components.a, {
          href: "https://code.claude.com/docs/en/security",
          children: "https://code.claude.com/docs/en/security"
        })
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: (0,jsx_runtime.jsx)(_components.a, {
          href: "https://code.claude.com/docs/en/data-usage",
          children: "https://code.claude.com/docs/en/data-usage"
        })
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
        children: [(0,jsx_runtime.jsx)(_components.a, {
          href: "/sk/knifes/knifes_overview/KNIFE_OVERVIEW_BLOG",
          children: "⬅ KNIFES – Prehľad"
        }), " • ", (0,jsx_runtime.jsx)(_components.a, {
          href: "/sk/knifes/knifes_overview/KNIFE_OVERVIEW_LIST",
          children: "Zoznam"
        }), " • ", (0,jsx_runtime.jsx)(_components.a, {
          href: "/sk/knifes/knifes_overview/KNIFE_OVERVIEW_DETAILS",
          children: "Detaily"
        })]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.hr, {})]
  });
}
function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = {
    ...(0,lib/* useMDXComponents */.R)(),
    ...props.components
  };
  return MDXLayout ? (0,jsx_runtime.jsx)(MDXLayout, {
    ...props,
    children: (0,jsx_runtime.jsx)(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}



/***/ })

}]);