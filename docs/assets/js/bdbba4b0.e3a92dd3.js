"use strict";
(globalThis["webpackChunkknife_preview"] = globalThis["webpackChunkknife_preview"] || []).push([[49164],{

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

/***/ 59251:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__webpack_require__.p + "assets/images/hybrid-ai-d247eb8ee1532d817eb0fa66da8fd53d.png");

/***/ }),

/***/ 71746:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  assets: () => (/* binding */ assets),
  contentTitle: () => (/* binding */ contentTitle),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  metadata: () => (/* reexport */ site_docs_sk_knifes_k_000128_hybridna_ai_lokalne_a_externe_llm_index_md_bdb_namespaceObject),
  toc: () => (/* binding */ toc)
});

;// ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-sk-knifes-k-000128-hybridna-ai-lokalne-a-externe-llm-index-md-bdb.json
const site_docs_sk_knifes_k_000128_hybridna_ai_lokalne_a_externe_llm_index_md_bdb_namespaceObject = /*#__PURE__*/JSON.parse('{"id":"sk/knifes/K000128-hybridna-ai-lokalne-a-externe-llm/K000128","title":"K000128 – Hybridná AI: lokálne a externé LLM (Ollama, LM Studio, OpenCode)","description":"Ako skombinovať lokálne modely (Ollama, LM Studio, OpenCode) s veľkými externými LLM, kde ich hostovať a čo to stojí.","source":"@site/docs/sk/knifes/K000128-hybridna-ai-lokalne-a-externe-llm/index.md","sourceDirName":"sk/knifes/K000128-hybridna-ai-lokalne-a-externe-llm","slug":"/sk/knifes/K000128-hybridna-ai-lokalne-a-externe-llm/","permalink":"/sk/knifes/K000128-hybridna-ai-lokalne-a-externe-llm/","draft":false,"unlisted":false,"tags":[{"inline":true,"label":"knife","permalink":"/doc-tags/knife"},{"inline":true,"label":"ai","permalink":"/doc-tags/ai"},{"inline":true,"label":"llm","permalink":"/doc-tags/llm"},{"inline":true,"label":"ollama","permalink":"/doc-tags/ollama"},{"inline":true,"label":"architecture","permalink":"/doc-tags/architecture"},{"inline":true,"label":"guide","permalink":"/doc-tags/guide"}],"version":"current","frontMatter":{"fm_version":"1.0.1","fm_build":"2026-12-10T20:14:49.698647+00:00","fm_version_comment":"","id":"K000128","guid":"267c670b-c4d4-4af6-834d-8206513effd1","dao":"knife","title":"K000128 – Hybridná AI: lokálne a externé LLM (Ollama, LM Studio, OpenCode)","description":"Ako skombinovať lokálne modely (Ollama, LM Studio, OpenCode) s veľkými externými LLM, kde ich hostovať a čo to stojí.","author":"Roman Kazicka","authors":["Roman Kazicka"],"category":"KNIFE","type":"guide","priority":"","tags":["knife","ai","llm","ollama","architecture","guide"],"locale":"sk","created":"2026-12-10 21:14","modified":"2026-12-10 21:14","status":"inProgress","privacy":"public","rights_holder_content":"Roman Kazicka","rights_holder_system":"CAA / KNIFE / LetItGrow","license":"CC-BY-NC-SA-4.0","disclaimer":"Use at your own risk. Methods provided as-is; participation is voluntary and context-aware.","copyright":"© 2026 Roman Kazicka","origin_repo":"","origin_repo_url":"","origin_commit":"","origin_branch":"","origin_system":"CAA","origin_author":"Roman Kazicka","origin_imported_from":"","origin_import_date":"","fm_reserved1":"","fm_reserved2":""},"sidebar":"tutorialSidebar","previous":{"title":"K000127 – AI video: porovnanie nástrojov","permalink":"/sk/knifes/K000127-AI-Video-Porovnanie-Nastrojov/"},"next":{"title":"K000129 – Claude skilly: osobný alebo projektový, a kto vyhrá","permalink":"/sk/knifes/K000129-claude-skilly-osobny-alebo-projektovy/"}}');
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// ./docs/sk/knifes/K000128-hybridna-ai-lokalne-a-externe-llm/index.md


const frontMatter = {
	fm_version: '1.0.1',
	fm_build: '2026-12-10T20:14:49.698647+00:00',
	fm_version_comment: '',
	id: 'K000128',
	guid: '267c670b-c4d4-4af6-834d-8206513effd1',
	dao: 'knife',
	title: 'K000128 – Hybridná AI: lokálne a externé LLM (Ollama, LM Studio, OpenCode)',
	description: 'Ako skombinovať lokálne modely (Ollama, LM Studio, OpenCode) s veľkými externými LLM, kde ich hostovať a čo to stojí.',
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
		'llm',
		'ollama',
		'architecture',
		'guide'
	],
	locale: 'sk',
	created: '2026-12-10 21:14',
	modified: '2026-12-10 21:14',
	status: 'inProgress',
	privacy: 'public',
	rights_holder_content: 'Roman Kazicka',
	rights_holder_system: 'CAA / KNIFE / LetItGrow',
	license: 'CC-BY-NC-SA-4.0',
	disclaimer: 'Use at your own risk. Methods provided as-is; participation is voluntary and context-aware.',
	copyright: '© 2026 Roman Kazicka',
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
const contentTitle = 'K000128 – Hybridná AI: lokálne a externé LLM (Ollama, LM Studio, OpenCode)';

const assets = {

};



const toc = [{
  "value": "🎯 Čo rieši",
  "id": "-čo-rieši",
  "level": 2
}, {
  "value": "🧩 Ako to rieši",
  "id": "-ako-to-rieši",
  "level": 2
}, {
  "value": "🧪 Ako to použiť",
  "id": "-ako-to-použiť",
  "level": 2
}, {
  "value": "OpenCode s lokálnym modelom",
  "id": "opencode-s-lokálnym-modelom",
  "level": 3
}, {
  "value": "Hardvér",
  "id": "hardvér",
  "level": 3
}, {
  "value": "Hostovanie (príklad: Hetzner)",
  "id": "hostovanie-príklad-hetzner",
  "level": 3
}, {
  "value": "API namiesto servera",
  "id": "api-namiesto-servera",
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
    h1: "h1",
    h2: "h2",
    h3: "h3",
    header: "header",
    hr: "hr",
    img: "img",
    li: "li",
    ol: "ol",
    p: "p",
    pre: "pre",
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
        id: "k000128--hybridná-ai-lokálne-a-externé-llm-ollama-lm-studio-opencode",
        children: "K000128 – Hybridná AI: lokálne a externé LLM (Ollama, LM Studio, OpenCode)"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "KNIFE"
        }), " – Knowledge In Friendly Examples\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Séria:"
        }), " Systemic Thinking in IT & Digital Fabrication\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Úroveň:"
        }), " Intermediate\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Tagy:"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "ai"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "llm"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "ollama"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "architecture"
        })]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.admonition, {
      title: "In Progress",
      type: "caution",
      children: (0,jsx_runtime.jsx)(_components.p, {
        children: "Postupy a čísla sú prevzaté zo zdrojov k 10. 12. 2026. Príkazy neboli spustené a modely neboli zmerané."
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-čo-rieši",
      children: "🎯 Čo rieši"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Veľké modely cez API sú najschopnejšie, ale údaje idú von a platí sa za každé použitie. Lokálne modely držia údaje doma, ale potrebujú pamäť a grafickú kartu. Netreba si vybrať jedno."
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-ako-to-rieši",
      children: "🧩 Ako to rieši"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Diagram hybridnej AI: vývoj, prevádzka a dva druhy modelov",
        src: (__webpack_require__(59251)/* ["default"] */ .A) + "",
        width: "1750",
        height: "1237"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Nástroj"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Na čo je"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Ollama"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "spúšťa modely lokálne, ovláda sa z terminálu, poskytuje API"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "LM Studio"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "to isté s grafickým rozhraním, vhodné na skúšanie"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "OpenCode"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "programátorský agent v termináli, vie použiť lokálny aj externý model"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Qwen 4 35B-A3B"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "otvorený model (Apache 2.0), na Ollama 36 až 37 GB"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Pravidlo smerovania:"
      }), " citlivé údaje spracuje lokálny model, ťažké úlohy bez citlivých údajov veľký externý."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-ako-to-použiť",
      children: "🧪 Ako to použiť"
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "opencode-s-lokálnym-modelom",
      children: "OpenCode s lokálnym modelom"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Prevzaté zo zdroja, nespustené:"
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-bash",
        children: "ollama pull qwen4:35b-a3b\nollama launch opencode\n"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Dokumentácia Ollama žiada pre OpenCode kontext ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "aspoň 64k"
      }), ". Niektoré návody uvádzajú 32K."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "hardvér",
      children: "Hardvér"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Model s 36 GB sa nezmestí do počítača s 32 GB pamäte ani celý do grafickej karty s 24 GB."
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "hostovanie-príklad-hetzner",
      children: "Hostovanie (príklad: Hetzner)"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Orientačne, stav k 10. 12. 2026, mesačne:"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Server"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Grafická pamäť"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Cena"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "GEX45"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "24 GB"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "214 € plus DPH 23 % (49,22 €), spolu 263,22 €; zriadenie 209 € plus DPH 23 % (48,07 €), spolu 257,07 €"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "GEX63"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "96 GB"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "999 € plus DPH 23 % (229,77 €), spolu 1 228,77 €; zriadenie v rovnakej výške"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "api-namiesto-servera",
      children: "API namiesto servera"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Odhad na 1 000 otázok, pri jednej otázke 4 000 vstupných a 500 výstupných tokenov, bez DPH:"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Model"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Cena za milión tokenov (vstup / výstup)"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "1 000 otázok"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Haiku 5.5"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "0,10 / 0,50 USD"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "asi 0,65 USD"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Sonnet 5.5"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "2 / 10 USD"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "asi 13 USD"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Opus 5.5"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "4 / 20 USD"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "asi 26 USD"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "qwen3.6-35b-a3b, Scaleway (EÚ), sekundárny zdroj"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "0,25 / 1,50 €"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "asi 1,75 €"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Pri týchto predpokladoch sa menší GPU server vyrovná modelu triedy Sonnet až rádovo pri 15 až 20 tisícoch otázok mesačne, lacným modelom pri státisícoch. Porovnanie neberie do úvahy rozdiel v kvalite ani čas na správu."
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-hodnota--zhrnutie",
      children: "✅ Hodnota / Zhrnutie"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Začni s API a malým serverom bez GPU."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Lokálny model skús na vlastnom počítači na úlohách s citlivými údajmi."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Model volaj cez jedno rozhranie, aby sa dal vymeniť."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "GPU server si prenajmi, až keď to vychádza z nameranej spotreby alebo to vyžaduje ochrana údajov."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "zdroje",
      children: "Zdroje"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: (0,jsx_runtime.jsx)(_components.a, {
          href: "https://ollama.com/library/qwen4",
          children: "Ollama: qwen4"
        })
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: (0,jsx_runtime.jsx)(_components.a, {
          href: "https://docs.ollama.com/integrations/opencode",
          children: "Ollama: integrácia s OpenCode"
        })
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: (0,jsx_runtime.jsx)(_components.a, {
          href: "https://www.hetzner.com/dedicated-rootserver/matrix-gpu/",
          children: "Hetzner: GPU servery"
        })
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: (0,jsx_runtime.jsx)(_components.a, {
          href: "https://platform.claude.com/docs/en/about-claude/pricing",
          children: "Claude: cenník API"
        })
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: (0,jsx_runtime.jsx)(_components.a, {
          href: "https://emit-solution.com/en/blog/eu-hosted-ai-api-comparison",
          children: "Porovnanie európskych AI API"
        })
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: (0,jsx_runtime.jsx)(_components.a, {
          href: "https://optinest.de/ai-infrastructure/providers/inference-apis/scaleway-generative-apis-models-prices-and-data-processing",
          children: "Scaleway Generative APIs: modely a ceny"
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