"use strict";
(globalThis["webpackChunkknife_preview"] = globalThis["webpackChunkknife_preview"] || []).push([[66783],{

/***/ 28097:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__webpack_require__.p + "assets/images/claude-architecture-7bd74edfc2a4ea401d97e9a4d042241f.png");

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

/***/ 81391:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  assets: () => (/* binding */ assets),
  contentTitle: () => (/* binding */ contentTitle),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  metadata: () => (/* reexport */ site_docs_sk_knifes_k_000124_claude_architektura_project_thread_code_api_index_md_168_namespaceObject),
  toc: () => (/* binding */ toc)
});

;// ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-sk-knifes-k-000124-claude-architektura-project-thread-code-api-index-md-168.json
const site_docs_sk_knifes_k_000124_claude_architektura_project_thread_code_api_index_md_168_namespaceObject = /*#__PURE__*/JSON.parse('{"id":"sk/knifes/K000124-Claude-Architektura-Project-Thread-Code-API/K000124","title":"K000124 – Claude od Chatu po API: Project, Thread, Code a enterprise roly (vrátane Kernaro AI)","description":"Mapa vrstiev Claude (Chat, Cowork, Code, Project, Thread, Agent SDK, Managed Agents), porovnanie s Gemini a OpenAI a premietnutie do enterprise rolí vrátane analógie so Sparx Kernaro AI pre Enterprise Architect.","source":"@site/docs/sk/knifes/K000124-Claude-Architektura-Project-Thread-Code-API/index.md","sourceDirName":"sk/knifes/K000124-Claude-Architektura-Project-Thread-Code-API","slug":"/sk/knifes/K000124-Claude-Architektura-Project-Thread-Code-API/","permalink":"/sk/knifes/K000124-Claude-Architektura-Project-Thread-Code-API/","draft":false,"unlisted":false,"tags":[{"inline":true,"label":"claude","permalink":"/doc-tags/claude"},{"inline":true,"label":"claude-code","permalink":"/doc-tags/claude-code"},{"inline":true,"label":"projects","permalink":"/doc-tags/projects"},{"inline":true,"label":"mcp","permalink":"/doc-tags/mcp"},{"inline":true,"label":"agents","permalink":"/doc-tags/agents"},{"inline":true,"label":"enterprise-architecture","permalink":"/doc-tags/enterprise-architecture"},{"inline":true,"label":"kernaro","permalink":"/doc-tags/kernaro"},{"inline":true,"label":"sparx-ea","permalink":"/doc-tags/sparx-ea"}],"version":"current","frontMatter":{"fm_version":"1.0.1","fm_build":"2026-11-27T22:06:07.397388+00:00","fm_version_comment":"","id":"K000124","guid":"77b68cd8-d439-42e9-a869-2382f2626fcc","dao":"knife","title":"K000124 – Claude od Chatu po API: Project, Thread, Code a enterprise roly (vrátane Kernaro AI)","description":"Mapa vrstiev Claude (Chat, Cowork, Code, Project, Thread, Agent SDK, Managed Agents), porovnanie s Gemini a OpenAI a premietnutie do enterprise rolí vrátane analógie so Sparx Kernaro AI pre Enterprise Architect.","author":"Roman Kazicka","authors":["Roman Kazicka"],"category":"","type":"guide","priority":"medium","tags":["claude","claude-code","projects","mcp","agents","enterprise-architecture","kernaro","sparx-ea"],"locale":"sk","created":"2026-11-27 23:06","modified":"2026-11-27 23:06","status":"done","privacy":"public","rights_holder_content":"Roman Kazicka","rights_holder_system":"CAA / KNIFE / LetItGrow","license":"CC-BY-NC-SA-4.0","disclaimer":"Use at your own risk. Methods provided as-is; participation is voluntary and context-aware.","copyright":"© 2025 Roman Kazicka","origin_repo":"","origin_repo_url":"","origin_commit":"","origin_branch":"","origin_system":"CAA","origin_author":"Roman Kazicka","origin_imported_from":"","origin_import_date":"","fm_reserved1":"","fm_reserved2":""},"sidebar":"tutorialSidebar","previous":{"title":"K000123 – Islamské financie pre technikov: sukuk, tokenizácia a šaría v praxi (Finweek KL 2026)","permalink":"/sk/knifes/K000123-Islamske-Financie-Finweek-KL-2026/"},"next":{"title":"K000125 – Tvorba videí s Claude: praktický minikurz","permalink":"/sk/knifes/K000125-Video-s-Claude-Minikurz/"}}');
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// ./docs/sk/knifes/K000124-Claude-Architektura-Project-Thread-Code-API/index.md


const frontMatter = {
	fm_version: '1.0.1',
	fm_build: '2026-11-27T22:06:07.397388+00:00',
	fm_version_comment: '',
	id: 'K000124',
	guid: '77b68cd8-d439-42e9-a869-2382f2626fcc',
	dao: 'knife',
	title: 'K000124 – Claude od Chatu po API: Project, Thread, Code a enterprise roly (vrátane Kernaro AI)',
	description: 'Mapa vrstiev Claude (Chat, Cowork, Code, Project, Thread, Agent SDK, Managed Agents), porovnanie s Gemini a OpenAI a premietnutie do enterprise rolí vrátane analógie so Sparx Kernaro AI pre Enterprise Architect.',
	author: 'Roman Kazicka',
	authors: [
		'Roman Kazicka'
	],
	category: '',
	type: 'guide',
	priority: 'medium',
	tags: [
		'claude',
		'claude-code',
		'projects',
		'mcp',
		'agents',
		'enterprise-architecture',
		'kernaro',
		'sparx-ea'
	],
	locale: 'sk',
	created: '2026-11-27 23:06',
	modified: '2026-11-27 23:06',
	status: 'done',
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
const contentTitle = 'K000124 – Claude od Chatu po API: Project, Thread, Code a enterprise roly (vrátane Kernaro AI)';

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
  "value": "1. Hierarchia: Project → Chat alebo Thread",
  "id": "1-hierarchia-project--chat-alebo-thread",
  "level": 3
}, {
  "value": "2. Slovník pojmov",
  "id": "2-slovník-pojmov",
  "level": 3
}, {
  "value": "3. Integrácie",
  "id": "3-integrácie",
  "level": 3
}, {
  "value": "4. Porovnanie s Gemini a OpenAI",
  "id": "4-porovnanie-s-gemini-a-openai",
  "level": 3
}, {
  "value": "🧪 Ako to použiť (aplikácia)",
  "id": "-ako-to-použiť-aplikácia",
  "level": 2
}, {
  "value": "Potreba → nástroj",
  "id": "potreba--nástroj",
  "level": 3
}, {
  "value": "Enterprise roly (analógia autora, nie oficiálne rozdelenie)",
  "id": "enterprise-roly-analógia-autora-nie-oficiálne-rozdelenie",
  "level": 3
}, {
  "value": "Kernaro AI (Sparx) ako architektonická analógia",
  "id": "kernaro-ai-sparx-ako-architektonická-analógia",
  "level": 3
}, {
  "value": "⚡ Rýchly návod (Top)",
  "id": "-rýchly-návod-top",
  "level": 2
}, {
  "value": "💡 Tipy a poznámky",
  "id": "-tipy-a-poznámky",
  "level": 2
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
    blockquote: "blockquote",
    code: "code",
    h1: "h1",
    h2: "h2",
    h3: "h3",
    header: "header",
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
        id: "k000124--claude-od-chatu-po-api-project-thread-code-a-enterprise-roly-vrátane-kernaro-ai",
        children: "K000124 – Claude od Chatu po API: Project, Thread, Code a enterprise roly (vrátane Kernaro AI)"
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
          children: "claude"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "claude-code"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "projects"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "mcp"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "agents"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "enterprise-architecture"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "kernaro"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "sparx-ea"
        })]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-čo-rieši-účel-cieľ",
      children: "🎯 Čo rieši (účel, cieľ)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Pojmy okolo Claude sa prekrývajú: Chat, Cowork, Claude Code, Project, Thread, Agent SDK, Managed Agents. V enterprise tíme potom nie je jasné, ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "kto čo používa"
      }), " a kde sa zastavuje zodpovednosť jednej vrstvy a začína ďalšia."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Tento KNIFE dáva jednu mapu v piatich vrstvách, stručné porovnanie s Gemini a OpenAI a premietnutie do enterprise rolí. Ako analógiu z architektonického sveta používa ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "Sparx Kernaro AI"
      }), ", AI vrstvu nad modelmi v Enterprise Architect (inštalácia hubu: ", (0,jsx_runtime.jsx)(_components.a, {
        href: "/sk/knifes/K000121-Kernaro-AI-Hub/",
        children: "K000121"
      }), ")."]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Stav informácií: 25. 11. 2026. Viaceré funkcie sú v beta a menia sa."
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-ako-to-rieši-princíp",
      children: "🧩 Ako to rieši (princíp)"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Koncepčná architektúra Claude",
        src: (__webpack_require__(28097)/* ["default"] */ .A) + "",
        width: "1800",
        height: "1367"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "1-hierarchia-project--chat-alebo-thread",
      children: "1. Hierarchia: Project → Chat alebo Thread"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Existujú dve generácie projektov."
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {}), (0,jsx_runtime.jsx)(_components.th, {
            children: "Klasický Project"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Nový Project (beta)"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Podstata"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "priečinok: inštrukcie, súbory, pamäť"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "trvalá konverzácia s koordinátorom [1]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Pracovná jednotka"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Chat"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Thread = plná Claude Code cloud session [2]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Paralelizmus"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "nie"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "áno, každý Thread na vlastnej vetve [2]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Limity"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "bežné"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "míňajú sa rýchlejšie [1]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Dostupnosť"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "všade"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "postupné nasadzovanie, najprv Pro a Max v Claude Code [3]"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Existujúce projekty na Pro a Max fungujú ďalej a majú sa upgradovať, keď sa nasadenie rozšíri na chat a Cowork [4]."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Thready dnes bežia v cloude. Beh na vlastnom stroji je ohlásený ako „coming very soon“ [1]."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Ak Thready menia ten istý kód, prekryv sa rieši ako merge konflikt pri PR [1]."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "2-slovník-pojmov",
      children: "2. Slovník pojmov"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Pojem"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Čo to je"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Chat"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "konverzácia, písanie, analýza; všetky plány vrátane Free [5]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Cowork"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "viackrokové nekódové úlohy so súbormi a nástrojmi; platený plán [5]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Code"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "softvérové inžinierstvo v termináli, IDE, desktope a na webe [5]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Zlúčenie Cowork + chat"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "od 16. 9. 2026, najprv Pro a Max; nasadenie nie je dokončené [5]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Memory"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "pri projektoch vzniká samostatná pamäť pre každý projekt [6]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Scheduled tasks"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "bežia v cloude, pokračujú bez zapnutého zariadenia [5]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Connectors"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "MCP integrácie, prístup k nástrojom a dátam [7]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Skills"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "učia Claude postup tak, ako ho robí tím [7]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Plugins"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "balík skills, connectors, príkazov a agentov [7]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "CLAUDE.md"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "trvalý kontext Claude Code v každom sedení [8]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Usage pool"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Chat, Cowork a Claude Code čerpajú zo spoločného limitu plánu [5]"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Mentálny model pre Claude Code: CLAUDE.md = čo Claude vždy vie; Skills = čo vie na požiadanie; MCP = k čomu sa vie dostať; Subagents = kde premýšľa izolovane; Hooks = čo sa deje automaticky; Plugins = ako to celé distribuuješ [8]."
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "3-integrácie",
      children: "3. Integrácie"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "VS Code."
      }), " Rozšírenie dáva natívne grafické rozhranie priamo v IDE a dokumentácia ho uvádza ako odporúčaný spôsob použitia [9]. Obsahuje vlastnú kópiu CLI, na ", (0,jsx_runtime.jsx)(_components.code, {
        children: "claude"
      }), " v integrovanom termináli treba samostatnú inštaláciu CLI [10]. Funguje aj vo forkoch VS Code cez Open VSX [11]."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "API pre agentov."
      }), " Tri úrovne abstrakcie:"]
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Úroveň"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Čo to je"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Messages API"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "priamy prístup k modelu, vlastný agentný loop"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Agent SDK (Python, TypeScript)"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "rovnaké nástroje, agentný loop a správa kontextu ako Claude Code [12]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Managed Agents (beta)"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "hosted REST API, agent beží v izolovanom sandboxe [13]; tokeny plus 0,08 USD za hodinu sedenia [14]"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "4-porovnanie-s-gemini-a-openai",
      children: "4. Porovnanie s Gemini a OpenAI"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Koncepčne ide o podobný trojvrstvový vzor: spotrebiteľská appka, kódovací agent, platforma pre agentov. Názvoslovie a hranice sa líšia. Riadky „neoverené“ som nepotvrdil z primárneho zdroja."
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Vrstva"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Claude"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Gemini"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "OpenAI"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "API platforma"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Messages API [12]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Gemini API; Agent Platform (premenovaný Vertex AI, apríl 2026) [15][16]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Responses API [17]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Lokálny agentný framework"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Agent SDK [12]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "neoverené"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Agents SDK [17]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Hosted agenti"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Managed Agents [13]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Agent Platform [16]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Agent Builder, Workspace Agents [17]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Kódovací agent"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Code"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Antigravity (desktop + CLI) [18]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Codex [19]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Rozšírenia"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "MCP, Skills, Plugins [7]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "neoverené"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Apps SDK, Codex plugins [19]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Persóny vs agenti"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Skills, Projects"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Gems (jednoduché persóny) vs Agents [15]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "neoverené"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-ako-to-použiť-aplikácia",
      children: "🧪 Ako to použiť (aplikácia)"
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "potreba--nástroj",
      children: "Potreba → nástroj"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Potreba"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Nástroj"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Opakovaný kontext a inštrukcie pre tému"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "klasický Project"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Rozdeliť väčší cieľ na paralelné práce v repe"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "nový Project s Threadmi"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Opakovaný postup"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Skill"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Prístup k externým dátam"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Connector (MCP)"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Práca priamo v kóde"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Code vo VS Code"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Produkčný agent vo vlastnej aplikácii"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Agent SDK alebo Managed Agents"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "enterprise-roly-analógia-autora-nie-oficiálne-rozdelenie",
      children: "Enterprise roly (analógia autora, nie oficiálne rozdelenie)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Rola"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Typicky pracuje s"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Prečo"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Enterprise architekt"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Chat + Project, Connectors; Kernaro nad EA modelom"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "znalostná práca, rozhodnutia, prístup k modelom a dokumentom"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Solution architekt / vývojár"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Code vo VS Code, nový Project s Threadmi"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "práca v repe, plán a diffs pred schválením [9]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Business analytik"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Chat, Cowork, Skills"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "dokumenty a opakované postupy"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Platformový / AI inžinier"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Agent SDK, Managed Agents, MCP servery"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "beh agentov v produkcii [12][13]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Governance, bezpečnosť"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Plugins/Skills ako riadený balík, voľba poskytovateľa"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "jednotné nastavenie a kontrola dát"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "kernaro-ai-sparx-ako-architektonická-analógia",
      children: "Kernaro AI (Sparx) ako architektonická analógia"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Sparx Systems predstavil Kernaro ako AI hub pre Enterprise Architect [20]. Kernaro Assist je add-in priamo v EA [21], aktivuje sa cez Hub (OIDC prihlásenie) alebo lokálnu licenciu [22]. Podľa Sparx umožňuje používať preferovaného schváleného AI poskytovateľa a držať kontrolu nad bezpečnosťou, nákladmi a spracovaním dát [21]. Model Chat dáva odpovede nad modelom so zdrojmi [23]. Kernaro je dostupný ako SaaS aj self-managed [24]. Je postavený špecificky na modeloch Sparx EA [25]."
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Kernaro"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Claude analóg"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Spoločný princíp"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Kernaro Assist (add-in v EA)"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Code vo VS Code"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "AI priamo v autorskom nástroji"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Kernaro AI Hub"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Project + Connectors v tíme"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "zdieľaný kontext, riadený prístup"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Model Chat, reporty"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Chat nad dátami cez Connectors"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "konverzačný prístup pre stakeholderov"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "schválený AI poskytovateľ"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude cez API alebo cloud platformy"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "poskytovateľ pod kontrolou organizácie"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Rozdiel: Kernaro pracuje nad štruktúrovaným repozitárom EA modelu, Claude je všeobecná platforma. Zhodujú sa vo vzore „AI vrstva nad autorským nástrojom a zdieľaným kontextom“."
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-rýchly-návod-top",
      children: "⚡ Rýchly návod (Top)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Kontext a inštrukcie pre tému → Project."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Paralelná práca v repe → nový Project s Threadmi."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Opakovaný postup → Skill, dáta → Connector (MCP)."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Kód → Claude Code vo VS Code."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Produkčný agent → Agent SDK alebo Managed Agents."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-tipy-a-poznámky",
      children: "💡 Tipy a poznámky"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Chat, Cowork a Claude Code čerpajú zo spoločného limitu plánu, paralelné Thready ho míňajú rýchlejšie [5][1]."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Nový typ Projects je beta a dostupnosť sa líši podľa účtu [3]."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Obsah, ktorý nemá byť zdieľaný, patrí do samostatného projektu. Pamäť sa tvorí na projekt [6]."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Tabuľka enterprise rolí je autorská analógia, nie vyhlásenie výrobcu."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-hodnota--zhrnutie",
      children: "✅ Hodnota / Zhrnutie"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Päť vrstiev (účet, povrchy, organizácia práce, výstupy, vývojári) dáva jednu mapu na rozhodovanie „čo kedy použiť“. Rovnaký vzor „AI vrstva v autorskom nástroji plus zdieľaný kontext“ nájdeš v Claude aj v Sparx Kernaro. To zjednodušuje vysvetlenie enterprise rolám."
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "zdroje",
      children: "Zdroje"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[1] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://claude.com/blog/projects-redesigned",
        children: "https://claude.com/blog/projects-redesigned"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[2] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://devops.com/anthropic-adds-a-coordinator-to-claude-projects-for-running-ai-work-in-parallel/",
        children: "https://devops.com/anthropic-adds-a-coordinator-to-claude-projects-for-running-ai-work-in-parallel/"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[3] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://claude.com/fr/resources/articles/projects-redesigned",
        children: "https://claude.com/fr/resources/articles/projects-redesigned"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[4] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://claude.com/ja/blog/projects-redesigned",
        children: "https://claude.com/ja/blog/projects-redesigned"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[5] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://www.ai-toolbox.co/claude-management-and-productivity/claude-cowork-vs-chat-vs-code-2026",
        children: "https://www.ai-toolbox.co/claude-management-and-productivity/claude-cowork-vs-chat-vs-code-2026"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[6] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://www.anthropic.com/news/memory",
        children: "https://www.anthropic.com/news/memory"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[7] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://claude.com/docs/extend/overview.md",
        children: "https://claude.com/docs/extend/overview.md"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[8] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://code.claude.com/docs/en/features-overview.md",
        children: "https://code.claude.com/docs/en/features-overview.md"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[9] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://code.claude.com/docs/en/vscode",
        children: "https://code.claude.com/docs/en/vscode"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[10] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://code.claude.com/docs/en/ide-integrations",
        children: "https://code.claude.com/docs/en/ide-integrations"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[11] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://code.claude.com/docs/en/vscode-extension",
        children: "https://code.claude.com/docs/en/vscode-extension"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[12] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://code.claude.com/docs/en/agent-sdk.md",
        children: "https://code.claude.com/docs/en/agent-sdk.md"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[13] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://platform.claude.com/docs/en/managed-agents/overview.md",
        children: "https://platform.claude.com/docs/en/managed-agents/overview.md"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[14] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://claude.com/resources/articles/claude-managed-agents",
        children: "https://claude.com/resources/articles/claude-managed-agents"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[15] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://www.doit.com/blog/the-gemini-ecosystem-a-guide-to-googles-ai-naming",
        children: "https://www.doit.com/blog/the-gemini-ecosystem-a-guide-to-googles-ai-naming"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[16] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform?hl=en",
        children: "https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform?hl=en"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[17] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://developers.openai.com/learn/agents",
        children: "https://developers.openai.com/learn/agents"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[18] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://cloud.google.com/blog/products/ai-machine-learning/innovations-from-google-io-26-on-google-cloud",
        children: "https://cloud.google.com/blog/products/ai-machine-learning/innovations-from-google-io-26-on-google-cloud"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[19] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://developers.openai.com/apps-sdk/changelog",
        children: "https://developers.openai.com/apps-sdk/changelog"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[20] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://sparxsystems.com/press/newsletter/2026-05.html",
        children: "https://sparxsystems.com/press/newsletter/2026-05.html"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[21] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://sparxsystems.com/forums/smf/index.php/topic,49241.msg284518.html",
        children: "https://sparxsystems.com/forums/smf/index.php/topic,49241.msg284518.html"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[22] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://kernaro.sparxsystems.com/?p=30936",
        children: "https://kernaro.sparxsystems.com/?p=30936"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[23] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://kernaro.sparxsystems.com/?p=26784",
        children: "https://kernaro.sparxsystems.com/?p=26784"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[24] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://kernaro.sparxsystems.com/?p=26759",
        children: "https://kernaro.sparxsystems.com/?p=26759"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[25] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://kernaro.sparxsystems.com/?p=26765",
        children: "https://kernaro.sparxsystems.com/?p=26765"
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