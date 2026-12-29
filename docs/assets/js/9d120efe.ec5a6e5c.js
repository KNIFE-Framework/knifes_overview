"use strict";
(globalThis["webpackChunkknife_preview"] = globalThis["webpackChunkknife_preview"] || []).push([[36987],{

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

/***/ 46754:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  assets: () => (/* binding */ assets),
  contentTitle: () => (/* binding */ contentTitle),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  metadata: () => (/* reexport */ site_docs_sk_knifes_k_000131_obs_virtualna_kamera_teams_index_md_9d1_namespaceObject),
  toc: () => (/* binding */ toc)
});

;// ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-sk-knifes-k-000131-obs-virtualna-kamera-teams-index-md-9d1.json
const site_docs_sk_knifes_k_000131_obs_virtualna_kamera_teams_index_md_9d1_namespaceObject = /*#__PURE__*/JSON.parse('{"id":"sk/knifes/K000131-obs-virtualna-kamera-teams/K000131","title":"K000131 – OBS virtuálna kamera v Teams","description":"Ako ukázať v Microsoft Teams to, čo skladáš v OBS: virtuálnou kamerou alebo zdieľaním okna projektora.","source":"@site/docs/sk/knifes/K000131-obs-virtualna-kamera-teams/index.md","sourceDirName":"sk/knifes/K000131-obs-virtualna-kamera-teams","slug":"/sk/knifes/K000131-obs-virtualna-kamera-teams/","permalink":"/sk/knifes/K000131-obs-virtualna-kamera-teams/","draft":false,"unlisted":false,"tags":[{"inline":true,"label":"knife","permalink":"/doc-tags/knife"},{"inline":true,"label":"obs","permalink":"/doc-tags/obs"},{"inline":true,"label":"teams","permalink":"/doc-tags/teams"},{"inline":true,"label":"guide","permalink":"/doc-tags/guide"},{"inline":true,"label":"beginner","permalink":"/doc-tags/beginner"}],"version":"current","frontMatter":{"fm_version":"1.0.1","fm_build":"2026-12-29T19:37:11.948882+00:00","fm_version_comment":"","id":"K000131","guid":"8fb6c3ef-b23e-40d6-b782-59009ce17f82","dao":"knife","title":"K000131 – OBS virtuálna kamera v Teams","description":"Ako ukázať v Microsoft Teams to, čo skladáš v OBS: virtuálnou kamerou alebo zdieľaním okna projektora.","author":"Roman Kazicka","authors":["Roman Kazicka"],"category":"KNIFE","type":"guide","priority":"","tags":["knife","obs","teams","guide","beginner"],"locale":"sk","created":"2026-12-29","modified":"2026-12-29","status":"inProgress","privacy":"public","rights_holder_content":"Roman Kazicka","rights_holder_system":"CAA / KNIFE / LetItGrow","license":"CC-BY-NC-SA-4.0","disclaimer":"Use at your own risk. Methods provided as-is; participation is voluntary and context-aware.","copyright":"© 2025 Roman Kazicka","origin_repo":"","origin_repo_url":"","origin_commit":"","origin_branch":"","origin_system":"CAA","origin_author":"Roman Kazicka","origin_imported_from":"","origin_import_date":"","fm_reserved1":"","fm_reserved2":""},"sidebar":"tutorialSidebar","previous":{"title":"K000130 – Spolupráca s Claude: okná, kontext a zdieľanie","permalink":"/sk/knifes/K000130-spolupraca-s-claude-okna-kontext-zdielanie/"},"next":{"title":"[KNIFE] Claude ako kolaboračný priestor pre SDLC v bankovom prostredí","permalink":"/sk/knifes/KNIFE_Claude_SDLC_Collaboration"}}');
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// ./docs/sk/knifes/K000131-obs-virtualna-kamera-teams/index.md


const frontMatter = {
	fm_version: '1.0.1',
	fm_build: '2026-12-29T19:37:11.948882+00:00',
	fm_version_comment: '',
	id: 'K000131',
	guid: '8fb6c3ef-b23e-40d6-b782-59009ce17f82',
	dao: 'knife',
	title: 'K000131 – OBS virtuálna kamera v Teams',
	description: 'Ako ukázať v Microsoft Teams to, čo skladáš v OBS: virtuálnou kamerou alebo zdieľaním okna projektora.',
	author: 'Roman Kazicka',
	authors: [
		'Roman Kazicka'
	],
	category: 'KNIFE',
	type: 'guide',
	priority: '',
	tags: [
		'knife',
		'obs',
		'teams',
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
const contentTitle = 'OBS virtuálna kamera v Teams';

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
  "value": "A. Virtuálna kamera (ty ako rečník)",
  "id": "a-virtuálna-kamera-ty-ako-rečník",
  "level": 3
}, {
  "value": "B. Zdieľanie okna projektora (keď ľudia majú čítať text)",
  "id": "b-zdieľanie-okna-projektora-keď-ľudia-majú-čítať-text",
  "level": 3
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
    em: "em",
    h1: "h1",
    h2: "h2",
    h3: "h3",
    header: "header",
    hr: "hr",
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
        id: "obs-virtuálna-kamera-v-teams",
        children: "OBS virtuálna kamera v Teams"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "KNIFE"
        }), " – Knowledge In Friendly Examples\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Séria:"
        }), " Nahrávanie a vysielanie s OBS\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Úroveň:"
        }), " Beginner\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Tagy:"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "obs"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "teams"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "virtuálna kamera"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "macOS"
        })]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.admonition, {
      title: "In Progress",
      type: "caution",
      children: (0,jsx_runtime.jsx)(_components.p, {
        children: "Postup je zostavený z dokumentácie a skúseností komunity, stav k 29. 12. 2026. Na vlastnom počítači ešte nebol celý vyskúšaný."
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-čo-rieši-účel-cieľ",
      children: "🎯 Čo rieši (účel, cieľ)"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "V OBS si poskladáš obraz z kamery, obrazovky, mobilu a textov. Chceš, aby ho v Teams videli ostatní."
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-ako-to-rieši-princíp",
      children: "🧩 Ako to rieši (princíp)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Virtuálna kamera"
      }), " je výstup OBS, ktorý sa ostatným programom tvári ako webkamera. Teams si ju vyberie namiesto skutočnej kamery."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Čo"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Ide cez virtuálnu kameru?"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Obraz aktívnej scény"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "áno"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Mikrofón"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "nie, vyberieš ho v Teams zvlášť"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Hudba a zvuky z OBS"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "nie"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-ako-to-použiť-aplikácia",
      children: "🧪 Ako to použiť (aplikácia)"
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "a-virtuálna-kamera-ty-ako-rečník",
      children: "A. Virtuálna kamera (ty ako rečník)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["V OBS vpravo dole, v paneli ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Controls"
        }), ", klikni ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Start Virtual Camera"
        }), "."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Na Macu prvýkrát"
        }), " treba povoliť rozšírenie kamery v ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "System Settings"
        }), " (podľa verzie macOS v časti ", (0,jsx_runtime.jsx)(_components.em, {
          children: "Privacy & Security"
        }), " alebo ", (0,jsx_runtime.jsx)(_components.em, {
          children: "General → Login Items & Extensions"
        }), "). Potom OBS reštartuj."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Teams ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "úplne ukonči a spusti znova"
        }), ", aby novú kameru našiel."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["V Teams v nastavení zariadení vyber kameru ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "OBS Virtual Camera"
        }), " a ako mikrofón svoj skutočný mikrofón."]
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Over v Nastaveniach macOS, že Teams má povolený prístup ku kamere."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "b-zdieľanie-okna-projektora-keď-ľudia-majú-čítať-text",
      children: "B. Zdieľanie okna projektora (keď ľudia majú čítať text)"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Obraz z kamery Teams zmenšuje a môže ho orezať, drobné písmo potom nie je čitateľné. Vtedy:"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["V OBS klikni pravým na náhľad a otvor ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "projektor v okne"
        }), " pre program (", (0,jsx_runtime.jsx)(_components.em, {
          children: "Windowed Projector (Program)"
        }), ")."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["V Teams daj ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Zdieľať obsah"
        }), " a vyber toto okno."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Ak majú počuť zvuk z počítača, zapni pri zdieľaní ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "zahrnúť zvuk počítača"
        }), "."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {}), (0,jsx_runtime.jsx)(_components.th, {
            children: "Virtuálna kamera"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Okno projektora"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Kde ťa vidia"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "v políčku účastníka"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "veľké, ako zdieľaná obrazovka"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Čitateľnosť textu"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "slabšia"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "lepšia"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Zvuk z počítača"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "nie"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "áno, ak ho zapneš"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-tipy-a-poznámky",
      children: "💡 Tipy a poznámky"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Zrkadlový obraz"
        }), " vo vlastnom náhľade ešte neznamená, že ho tak vidia ostatní. Over to z druhého zariadenia."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Kamera v zozname chýba:"
        }), " skontroluj povolenie rozšírenia, reštartuj OBS aj Teams, prípadne počítač. Po aktualizácii Teams sa problém môže vrátiť."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Pred hovorom"
        }), " si prepni scény a pozri, čo je na nich vidno: oznámenia, názvy súborov, rozhovory."]
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Vyskúšaj si to v hovore sám so sebou z druhého zariadenia."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-hodnota--zhrnutie",
      children: "✅ Hodnota / Zhrnutie"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Rozprávaš a chceš pekný obraz: ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "virtuálna kamera"
        }), "."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Ukazuješ text alebo postup: ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "okno projektora"
        }), "."]
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Zvuk rieš v Teams, virtuálna kamera ho neprenáša."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "zdroje",
      children: "Zdroje"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: (0,jsx_runtime.jsx)(_components.a, {
          href: "/sk/knifes/K000085-obs-fundamentals/",
          children: "K000085 – OBS Fundamentals"
        })
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: (0,jsx_runtime.jsx)(_components.a, {
          href: "https://obsproject.com/forum/threads/obs-virtual-camera-not-seen-on-microsoft-teams-on-macos.139929/",
          children: "https://obsproject.com/forum/threads/obs-virtual-camera-not-seen-on-microsoft-teams-on-macos.139929/"
        })
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: (0,jsx_runtime.jsx)(_components.a, {
          href: "https://learn.microsoft.com/en-us/answers/questions/4457912/mac-obs-virtual-camera-not-appearing-in-teams",
          children: "https://learn.microsoft.com/en-us/answers/questions/4457912/mac-obs-virtual-camera-not-appearing-in-teams"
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