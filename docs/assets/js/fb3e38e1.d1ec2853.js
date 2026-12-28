"use strict";
(globalThis["webpackChunkknife_preview"] = globalThis["webpackChunkknife_preview"] || []).push([[72164],{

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

/***/ 32247:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  assets: () => (/* binding */ assets),
  contentTitle: () => (/* binding */ contentTitle),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  metadata: () => (/* reexport */ site_docs_sk_knifes_k_000129_claude_skilly_osobny_alebo_projektovy_index_md_fb3_namespaceObject),
  toc: () => (/* binding */ toc)
});

;// ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-sk-knifes-k-000129-claude-skilly-osobny-alebo-projektovy-index-md-fb3.json
const site_docs_sk_knifes_k_000129_claude_skilly_osobny_alebo_projektovy_index_md_fb3_namespaceObject = /*#__PURE__*/JSON.parse('{"id":"sk/knifes/K000129-claude-skilly-osobny-alebo-projektovy/K000129","title":"K000129 – Claude skilly: osobný alebo projektový, a kto vyhrá","description":"Kedy patrí Claude skill do domovského priečinka a kedy do repozitára, ktorý vyhrá pri rovnakom mene a ako udržať repozitár izolovaný.","source":"@site/docs/sk/knifes/K000129-claude-skilly-osobny-alebo-projektovy/index.md","sourceDirName":"sk/knifes/K000129-claude-skilly-osobny-alebo-projektovy","slug":"/sk/knifes/K000129-claude-skilly-osobny-alebo-projektovy/","permalink":"/sk/knifes/K000129-claude-skilly-osobny-alebo-projektovy/","draft":false,"unlisted":false,"tags":[{"inline":true,"label":"claude-code","permalink":"/doc-tags/claude-code"},{"inline":true,"label":"skills","permalink":"/doc-tags/skills"},{"inline":true,"label":"konfiguracia","permalink":"/doc-tags/konfiguracia"},{"inline":true,"label":"guide","permalink":"/doc-tags/guide"}],"version":"current","frontMatter":{"fm_version":"1.0.1","fm_build":"2026-12-28T20:23:53.959507+00:00","fm_version_comment":"","id":"K000129","guid":"5ec8704f-16bc-4751-9714-5279eec2c5fe","dao":"knife","title":"K000129 – Claude skilly: osobný alebo projektový, a kto vyhrá","description":"Kedy patrí Claude skill do domovského priečinka a kedy do repozitára, ktorý vyhrá pri rovnakom mene a ako udržať repozitár izolovaný.","author":"Roman Kazicka","authors":["Roman Kazicka"],"category":"KNIFE","type":"guide","priority":"","tags":["claude-code","skills","konfiguracia","guide"],"locale":"sk","created":"2026-12-28 21:23","modified":"2026-12-28 21:23","status":"inProgress","privacy":"public","rights_holder_content":"Roman Kazicka","rights_holder_system":"CAA / KNIFE / LetItGrow","license":"CC-BY-NC-SA-4.0","disclaimer":"Use at your own risk. Methods provided as-is; participation is voluntary and context-aware.","copyright":"© 2026 Roman Kazicka","origin_repo":"","origin_repo_url":"","origin_commit":"","origin_branch":"","origin_system":"CAA","origin_author":"Roman Kazicka","origin_imported_from":"","origin_import_date":"","fm_reserved1":"","fm_reserved2":""},"sidebar":"tutorialSidebar","previous":{"title":"K000128 – Hybridná AI: lokálne a externé LLM (Ollama, LM Studio, OpenCode)","permalink":"/sk/knifes/K000128-hybridna-ai-lokalne-a-externe-llm/"},"next":{"title":"K000999 – KNIFE – Test script-created instance","permalink":"/sk/knifes/K000999/"}}');
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// ./docs/sk/knifes/K000129-claude-skilly-osobny-alebo-projektovy/index.md


const frontMatter = {
	fm_version: '1.0.1',
	fm_build: '2026-12-28T20:23:53.959507+00:00',
	fm_version_comment: '',
	id: 'K000129',
	guid: '5ec8704f-16bc-4751-9714-5279eec2c5fe',
	dao: 'knife',
	title: 'K000129 – Claude skilly: osobný alebo projektový, a kto vyhrá',
	description: 'Kedy patrí Claude skill do domovského priečinka a kedy do repozitára, ktorý vyhrá pri rovnakom mene a ako udržať repozitár izolovaný.',
	author: 'Roman Kazicka',
	authors: [
		'Roman Kazicka'
	],
	category: 'KNIFE',
	type: 'guide',
	priority: '',
	tags: [
		'claude-code',
		'skills',
		'konfiguracia',
		'guide'
	],
	locale: 'sk',
	created: '2026-12-28 21:23',
	modified: '2026-12-28 21:23',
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
const contentTitle = 'Claude skilly: osobný alebo projektový, a kto vyhrá';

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
  "value": "🧪 Ako to použiť (aplikácia)",
  "id": "-ako-to-použiť-aplikácia",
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
    admonition: "admonition",
    blockquote: "blockquote",
    code: "code",
    h1: "h1",
    h2: "h2",
    header: "header",
    hr: "hr",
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
        id: "claude-skilly-osobný-alebo-projektový-a-kto-vyhrá",
        children: "Claude skilly: osobný alebo projektový, a kto vyhrá"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "KNIFE"
        }), " – Knowledge In Friendly Examples\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Úroveň:"
        }), " Beginner\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Tagy:"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "claude-code"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "skills"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "konfiguracia"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "guide"
        })]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.admonition, {
      title: "In Progress",
      type: "caution",
      children: (0,jsx_runtime.jsx)(_components.p, {
        children: "This article is being actively worked on. Content may be incomplete or subject to change."
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-čo-rieši-účel-cieľ",
      children: "🎯 Čo rieši (účel, cieľ)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Napíšeš ", (0,jsx_runtime.jsx)(_components.code, {
        children: "/knife"
      }), " a očakávaš príkaz tohto projektu, no spustí sa niečo iné, čo mieri do cudzieho repozitára. Príčina je, že skill s rovnakým menom existuje aj v tvojom domovskom priečinku."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Cieľom je vedieť, ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "kde skill leží, kde platí a čo pôjde s klonom repozitára"
      }), "."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-ako-to-rieši-princíp",
      children: "🧩 Ako to rieši (princíp)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {}), (0,jsx_runtime.jsx)(_components.th, {
            children: "Osobný"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Projektový"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Kde leží"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.code, {
              children: "~/.claude/skills/<meno>/SKILL.md"
            })
          }), (0,jsx_runtime.jsxs)(_components.td, {
            children: [(0,jsx_runtime.jsx)(_components.code, {
              children: ".claude/skills/<meno>/SKILL.md"
            }), " alebo ", (0,jsx_runtime.jsx)(_components.code, {
              children: ".claude/commands/<meno>.md"
            }), " v repozitári"]
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Kde platí"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "vo všetkých tvojich projektoch na tomto počítači"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "v tom projekte"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Ide s klonom"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "nie"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "áno, ak je commitnutý"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Pri rovnakom mene"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.strong, {
              children: "má prednosť"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "ustúpi osobnému"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Dokumentácia Claude Code k tomu píše:"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "„Enterprise over personal, and personal over project.“"
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Pri zhode skillu a súboru v ", (0,jsx_runtime.jsx)(_components.code, {
          children: ".claude/commands/"
        }), " vyhráva skill."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Pozor na opačné očakávanie: bližšie nastavenie (projektové) tu ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "neprebíja"
      }), " vzdialenejšie (osobné)."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-ako-to-použiť-aplikácia",
      children: "🧪 Ako to použiť (aplikácia)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Pomôcka pri rozhodovaní:"
      }), " ak skill spomína konkrétnu cestu, repozitár alebo pravidlá projektu, patrí do repozitára. Osobný nechaj na to, čo chceš mať všade rovnako."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Príklad z praxe."
      }), " Jeden osobný skill ", (0,jsx_runtime.jsx)(_components.code, {
        children: "knife"
      }), " obsluhoval dva repozitáre a obsahoval tabuľku „téma → repozitár“. Nový šablónový repozitár mal vlastný príkaz ", (0,jsx_runtime.jsx)(_components.code, {
        children: "/knife"
      }), ", ktorý by osobný skill prekryl."]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Riešenie:"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Osobný skill zálohovať."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Do každého repozitára dať vlastnú kópiu, upravenú tak, aby hovorila len o ňom."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Do kópie doplniť pravidlo: pracuj len v tomto repozitári, mimo neho len na výslovný pokyn."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Osobný skill odstrániť."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Kontrola, čo máš osobné a čo projektové:"
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-bash",
        children: "ls ~/.claude/skills\nls .claude/skills .claude/commands\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-tipy-a-poznámky",
      children: "💡 Tipy a poznámky"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Do skillu v repozitári nepíš absolútne cesty. Po klonovaní na inom počítači by neplatili."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Skill vo verejnom repozitári je verejný. Pred commitom skontroluj, či nespomína súkromné projekty."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Kým nová kópia nie je commitnutá, v klone nebude."
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Podobne sa delí aj ", (0,jsx_runtime.jsx)(_components.code, {
          children: "CLAUDE.md"
        }), ": ", (0,jsx_runtime.jsx)(_components.code, {
          children: "~/.claude/CLAUDE.md"
        }), " je osobný, ", (0,jsx_runtime.jsx)(_components.code, {
          children: "CLAUDE.md"
        }), " v repozitári patrí projektu."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-hodnota--zhrnutie",
      children: "✅ Hodnota / Zhrnutie"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Osobný skill platí všade a má prednosť. Projektový ide s repozitárom. Repozitár, ktorý má fungovať aj u niekoho iného, musí mať všetko potrebné v sebe."
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Čo je overené (28. 12. 2026):"
      }), " poradie prednosti je prevzaté z dokumentácie, prekrytie príkazu som v praxi nespúšťal. Rozdelenie skillu na dve kópie a odstránenie osobného je urobené. Po rozdelení sa v šablónovom repozitári ponúkal jeho vlastný príkaz ", (0,jsx_runtime.jsx)(_components.code, {
        children: "/knife"
      }), ". Kópie v cieľových repozitároch zatiaľ neboli spustené."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "zdroje",
      children: "Zdroje"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.a, {
          href: "https://code.claude.com/docs/en/skills",
          children: "Claude Code: Skills"
        }), ", stav k 28. 12. 2026"]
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