"use strict";
(globalThis["webpackChunkknife_preview"] = globalThis["webpackChunkknife_preview"] || []).push([[21697],{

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

/***/ 29547:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  assets: () => (/* binding */ assets),
  contentTitle: () => (/* binding */ contentTitle),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  metadata: () => (/* reexport */ site_docs_sk_knifes_k_000126_video_s_gemini_veo_flow_index_md_d7f_namespaceObject),
  toc: () => (/* binding */ toc)
});

;// ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-sk-knifes-k-000126-video-s-gemini-veo-flow-index-md-d7f.json
const site_docs_sk_knifes_k_000126_video_s_gemini_veo_flow_index_md_d7f_namespaceObject = /*#__PURE__*/JSON.parse('{"id":"sk/knifes/K000126-Video-s-Gemini-Veo-Flow/K000126","title":"K000126 – Video s Gemini: Veo, Flow a Gemini app","description":"Priamočiara cesta na krátke cartoon klipy cez Gemini, Veo a Flow: vstupy, orientačné ceny, postup a riziká.","source":"@site/docs/sk/knifes/K000126-Video-s-Gemini-Veo-Flow/index.md","sourceDirName":"sk/knifes/K000126-Video-s-Gemini-Veo-Flow","slug":"/sk/knifes/K000126-Video-s-Gemini-Veo-Flow/","permalink":"/sk/knifes/K000126-Video-s-Gemini-Veo-Flow/","draft":false,"unlisted":false,"tags":[{"inline":true,"label":"gemini","permalink":"/doc-tags/gemini"},{"inline":true,"label":"veo","permalink":"/doc-tags/veo"},{"inline":true,"label":"flow","permalink":"/doc-tags/flow"},{"inline":true,"label":"video","permalink":"/doc-tags/video"},{"inline":true,"label":"cartoon","permalink":"/doc-tags/cartoon"}],"version":"current","frontMatter":{"fm_version":"1.0.1","fm_build":"2026-12-05T09:51:56.008733+00:00","fm_version_comment":"","id":"K000126","guid":"4ee3d726-1844-444d-8a6f-30d06a8af795","dao":"knife","title":"K000126 – Video s Gemini: Veo, Flow a Gemini app","description":"Priamočiara cesta na krátke cartoon klipy cez Gemini, Veo a Flow: vstupy, orientačné ceny, postup a riziká.","author":"Roman Kazicka","authors":["Roman Kazicka"],"category":"","type":"guide","priority":"","tags":["gemini","veo","flow","video","cartoon"],"locale":"sk","created":"2026-12-05 10:51","modified":"2026-12-05 10:51","status":"inProgress","privacy":"public","rights_holder_content":"Roman Kazicka","rights_holder_system":"CAA / KNIFE / LetItGrow","license":"CC-BY-NC-SA-4.0","disclaimer":"Use at your own risk. Methods provided as-is; participation is voluntary and context-aware.","copyright":"© 2025 Roman Kazicka","origin_repo":"","origin_repo_url":"","origin_commit":"","origin_branch":"","origin_system":"CAA","origin_author":"Roman Kazicka","origin_imported_from":"","origin_import_date":"","fm_reserved1":"","fm_reserved2":""},"sidebar":"tutorialSidebar","previous":{"title":"K000125 – Tvorba videí s Claude: praktický minikurz","permalink":"/sk/knifes/K000125-Video-s-Claude-Minikurz/"},"next":{"title":"K000127 – AI video: porovnanie nástrojov","permalink":"/sk/knifes/K000127-AI-Video-Porovnanie-Nastrojov/"}}');
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// ./docs/sk/knifes/K000126-Video-s-Gemini-Veo-Flow/index.md


const frontMatter = {
	fm_version: '1.0.1',
	fm_build: '2026-12-05T09:51:56.008733+00:00',
	fm_version_comment: '',
	id: 'K000126',
	guid: '4ee3d726-1844-444d-8a6f-30d06a8af795',
	dao: 'knife',
	title: 'K000126 – Video s Gemini: Veo, Flow a Gemini app',
	description: 'Priamočiara cesta na krátke cartoon klipy cez Gemini, Veo a Flow: vstupy, orientačné ceny, postup a riziká.',
	author: 'Roman Kazicka',
	authors: [
		'Roman Kazicka'
	],
	category: '',
	type: 'guide',
	priority: '',
	tags: [
		'gemini',
		'veo',
		'flow',
		'video',
		'cartoon'
	],
	locale: 'sk',
	created: '2026-12-05 10:51',
	modified: '2026-12-05 10:51',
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
const contentTitle = 'K000126 – Video s Gemini: Veo, Flow a Gemini app (priamočiara cesta pre cartoony)';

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
  "value": "Orientačné čísla (neoverené)",
  "id": "orientačné-čísla-neoverené",
  "level": 3
}, {
  "value": "🧪 Ako to použiť (aplikácia)",
  "id": "-ako-to-použiť-aplikácia",
  "level": 2
}, {
  "value": "Tipy z praxe",
  "id": "tipy-z-praxe",
  "level": 3
}, {
  "value": "Riziká",
  "id": "riziká",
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
        id: "k000126--video-s-gemini-veo-flow-a-gemini-app-priamočiara-cesta-pre-cartoony",
        children: "K000126 – Video s Gemini: Veo, Flow a Gemini app (priamočiara cesta pre cartoony)"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "KNIFE"
        }), " – Knowledge In Friendly Examples\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Séria:"
        }), " Systemic Thinking in IT & Digital Fabrication\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Úroveň:"
        }), " Beginner\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Tagy:"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "gemini"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "veo"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "flow"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "video"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "cartoon"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "google-ai"
        })]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.admonition, {
      title: "In Progress",
      type: "caution",
      children: (0,jsx_runtime.jsx)(_components.p, {
        children: "This article is being actively worked on. Content may be incomplete or subject to change."
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.p, {
        children: "Stav k 5. 12. 2026. Modely, názvy aj ceny sa menia po týždňoch. Čísla nižšie pochádzajú z webových zdrojov tretích strán (sept.–nov. 2026), neboli overené na stránkach Google. Pred platbou ich over."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-čo-rieši-účel-cieľ",
      children: "🎯 Čo rieši (účel, cieľ)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Potrebuješ rýchlo vyrobiť ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "krátke kreslené (cartoon) klipy"
      }), " a nechceš inštalovať Node.js, FFmpeg ani riešiť MCP. Gemini je pre tento účel priamočiara cesta: napíšeš prompt (alebo nahráš obrázok postavy) a dostaneš hotový klip. Kód ani terminál nepotrebuješ. Porovnanie s Claude pozri v ", (0,jsx_runtime.jsx)(_components.a, {
        href: "/sk/knifes/K000125-Video-s-Claude-Minikurz/",
        children: "K000125"
      }), "."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-ako-to-rieši-princíp",
      children: "🧩 Ako to rieši (princíp)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Gemini je tu ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "generatívny model"
      }), ": obraz aj zvuk vznikajú v modeli, nie z kódu. Google ho ponúka v troch vstupoch:"]
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Vstup"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Pre koho"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Poznámka"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsxs)(_components.td, {
            children: [(0,jsx_runtime.jsx)(_components.strong, {
              children: "Gemini app"
            }), " (gemini.google.com)"]
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "rýchle klipy z promptu"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "vyžaduje platený plán Google AI (Plus / Pro / Ultra)"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsxs)(_components.td, {
            children: [(0,jsx_runtime.jsx)(_components.strong, {
              children: "Flow"
            }), " (Google)"]
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "viac klipov, scény, kontinuita postáv"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "kredity; podľa zdrojov 50 voľných kreditov denne, v špičke môže byť video pre free účty zablokované"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.strong, {
              children: "Gemini API / Vertex AI"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "automatizácia, aplikácie"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "platba za sekundu videa"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Názvy modelov sa menia."
      }), " Zdroje z jesene 2026 uvádzajú, že v aplikácii Veo 3.1 nahrádza novší model Gemini Omni; iný zdroj uvádza Veo 3.1 stále vo Flow a v pláne Ultra. Rozpor sa nepodarilo vyriešiť. Pozri v aplikácii, aký model ti ponúka."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "orientačné-čísla-neoverené",
      children: "Orientačné čísla (neoverené)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Plány (USA): Plus 4,99 USD, Pro 19,99 USD, Ultra 99,99 alebo 199,99 USD mesačne; každý má iný balík kreditov do Flow [1]."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Kredity vo Flow: Veo 3.1 Lite 10, Fast 20, Quality 100 kreditov za klip (pre Ultra polovica pri Lite a Fast) [1][2]."
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["API, za sekundu s audiom: Veo 3.1 asi 0,40 USD (720p/1080p), Fast 0,10–0,12 USD, Lite 0,05–0,08 USD [1][3]. Zdroj [3] uvádza, že model ", (0,jsx_runtime.jsx)(_components.code, {
          children: "veo-3.1-generate-preview"
        }), " sa má ukončiť 22. 10. 2026 a nahradiť modelom Gemini Omni 1.1 Flash (okolo 0,10 USD/s pri 720p). Over na ai.google.dev."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-ako-to-použiť-aplikácia",
      children: "🧪 Ako to použiť (aplikácia)"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Postup na cartoon klip:"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Postava:"
        }), " vygeneruj alebo nahraj obrázok hlavnej postavy (jedna referencia, rovnaký štýl)."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Scenár:"
        }), " rozpíš 4–8 s scén: čo sa deje, kamera, zvuk/replika."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Prompt na klip:"
        }), " jedna scéna = jeden prompt; v každom opakuj popis postavy a štýlu."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Skúška lacným modelom:"
        }), " najprv Lite/Fast, finálnu verziu až potom v Quality."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Spojenie:"
        }), " klipy zlož v strihovom programe alebo FFmpeg (to ti vie napísať aj Claude)."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Kontrola:"
        }), " diakritika v titulkoch, práva, označenie AI obsahu."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Šablóna promptu:"
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-text",
        children: "Štýl: 2D cartoon, hrubé kontúry, plné farby, bez fotorealizmu.\nPostava: <popis, rovnaký v každej scéne>\nScéna (8 s): <čo sa deje>\nKamera: <statická | pomalý záber | ...>\nZvuk: <hudba / efekty / replika po slovensky>\nBez textu v obraze.\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "tipy-z-praxe",
      children: "Tipy z praxe"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Konzistencia postavy"
        }), " je najslabšie miesto všetkých generatívnych modelov. Používaj tú istú referenciu a rovnaký opis."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Text v obraze"
        }), " býva chybný, titulky dopĺňaj až pri strihu."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Slovenský hlas:"
        }), " over, či model repliku vysloví správne; inak hlas pridaj samostatne (napr. ElevenLabs, pozri ", (0,jsx_runtime.jsx)(_components.a, {
          href: "/sk/knifes/K000125-Video-s-Claude-Minikurz/",
          children: "K000125"
        }), ")."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Každý pokus stojí kredity,"
        }), " počítaj aj zahodené klipy."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "riziká",
      children: "Riziká"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "EU AI Act, čl. 50: AI obsah označ, deepfaky priznaj; konkrétny prípad s právnikom."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Nenahrávaj do cloudu interné ani citlivé podklady (banka, klienti)."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Licenčné podmienky Google pre komerčné použitie si prečítaj pred zverejnením."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-hodnota--zhrnutie",
      children: "✅ Hodnota / Zhrnutie"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Pre ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "cartoony a krátke klipy"
        }), " je Gemini/Flow najkratšia cesta: žiadna inštalácia, jeden prompt, hotový klip so zvukom."]
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Náklad je v kreditoch a predplatnom, nie v čase na nastavenie."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Slabé miesta: konzistencia postáv, dĺžka klipu, neistý názov a cena modelu."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "zdroje",
      children: "Zdroje"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[1] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://toyboxai.io/blog/veo-3-pricing/",
        children: "https://toyboxai.io/blog/veo-3-pricing/"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[2] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://www.buildfastwithai.com/blogs/google-veo-3-1-ai-video-generator",
        children: "https://www.buildfastwithai.com/blogs/google-veo-3-1-ai-video-generator"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[3] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://apidog.com/blog/gemini-omni-1-1-flash-pricing/",
        children: "https://apidog.com/blog/gemini-omni-1-1-flash-pricing/"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[4] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://aibusinessweekly.net/p/google-gemini-video",
        children: "https://aibusinessweekly.net/p/google-gemini-video"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[5] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://ai.google.dev/gemini-api/docs/pricing",
        children: "https://ai.google.dev/gemini-api/docs/pricing"
      })]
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
    })]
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