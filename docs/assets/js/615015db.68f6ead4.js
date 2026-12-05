"use strict";
(globalThis["webpackChunkknife_preview"] = globalThis["webpackChunkknife_preview"] || []).push([[92471],{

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

/***/ 74868:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__webpack_require__.p + "assets/images/claude-architecture-e78eff98b04349feb8509ccf727edcac.png");

/***/ }),

/***/ 83157:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  assets: () => (/* binding */ assets),
  contentTitle: () => (/* binding */ contentTitle),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  metadata: () => (/* reexport */ site_docs_en_knifes_k_000124_claude_architecture_project_thread_code_api_index_md_615_namespaceObject),
  toc: () => (/* binding */ toc)
});

;// ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-en-knifes-k-000124-claude-architecture-project-thread-code-api-index-md-615.json
const site_docs_en_knifes_k_000124_claude_architecture_project_thread_code_api_index_md_615_namespaceObject = /*#__PURE__*/JSON.parse('{"id":"en/knifes/K000124-Claude-Architecture-Project-Thread-Code-API/K000124","title":"K000124 – Claude from Chat to API: Project, Thread, Code and enterprise roles (including Kernaro AI)","description":"A map of the Claude layers (Chat, Cowork, Code, Project, Thread, Agent SDK, Managed Agents), a comparison with Gemini and OpenAI, and a projection onto enterprise roles, including an analogy with Sparx Kernaro AI for Enterprise Architect.","source":"@site/docs/en/knifes/K000124-Claude-Architecture-Project-Thread-Code-API/index.md","sourceDirName":"en/knifes/K000124-Claude-Architecture-Project-Thread-Code-API","slug":"/en/knifes/K000124-Claude-Architecture-Project-Thread-Code-API/","permalink":"/en/knifes/K000124-Claude-Architecture-Project-Thread-Code-API/","draft":false,"unlisted":false,"tags":[{"inline":true,"label":"claude","permalink":"/doc-tags/claude"},{"inline":true,"label":"claude-code","permalink":"/doc-tags/claude-code"},{"inline":true,"label":"projects","permalink":"/doc-tags/projects"},{"inline":true,"label":"mcp","permalink":"/doc-tags/mcp"},{"inline":true,"label":"agents","permalink":"/doc-tags/agents"},{"inline":true,"label":"enterprise-architecture","permalink":"/doc-tags/enterprise-architecture"},{"inline":true,"label":"kernaro","permalink":"/doc-tags/kernaro"},{"inline":true,"label":"sparx-ea","permalink":"/doc-tags/sparx-ea"}],"version":"current","frontMatter":{"fm_version":"1.0.1","fm_build":"2026-11-27T22:06:07.428839+00:00","fm_version_comment":"","id":"K000124","guid":"8e31c84d-27ba-42ee-a18c-00d3e4da3c1a","dao":"knife","title":"K000124 – Claude from Chat to API: Project, Thread, Code and enterprise roles (including Kernaro AI)","description":"A map of the Claude layers (Chat, Cowork, Code, Project, Thread, Agent SDK, Managed Agents), a comparison with Gemini and OpenAI, and a projection onto enterprise roles, including an analogy with Sparx Kernaro AI for Enterprise Architect.","author":"Roman Kazicka","authors":["Roman Kazicka"],"category":"","type":"guide","priority":"medium","tags":["claude","claude-code","projects","mcp","agents","enterprise-architecture","kernaro","sparx-ea"],"locale":"en","created":"2026-11-27 23:06","modified":"2026-11-27 23:06","status":"done","privacy":"public","rights_holder_content":"Roman Kazicka","rights_holder_system":"CAA / KNIFE / LetItGrow","license":"CC-BY-NC-SA-4.0","disclaimer":"Use at your own risk. Methods provided as-is; participation is voluntary and context-aware.","copyright":"© 2025 Roman Kazicka","origin_repo":"","origin_repo_url":"","origin_commit":"","origin_branch":"","origin_system":"CAA","origin_author":"Roman Kazicka","origin_imported_from":"","origin_import_date":"","fm_reserved1":"","fm_reserved2":""},"sidebar":"tutorialSidebar","previous":{"title":"K000123 – Islamic finance for technologists: sukuk, tokenization and Shariah in practice (Finweek KL 2026)","permalink":"/en/knifes/K000123-Islamic-Finance-Finweek-KL-2026/"},"next":{"title":"K000125 – Making videos with Claude: a practical mini-course","permalink":"/en/knifes/K000125-Video-with-Claude-Minicourse/"}}');
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// ./docs/en/knifes/K000124-Claude-Architecture-Project-Thread-Code-API/index.md


const frontMatter = {
	fm_version: '1.0.1',
	fm_build: '2026-11-27T22:06:07.428839+00:00',
	fm_version_comment: '',
	id: 'K000124',
	guid: '8e31c84d-27ba-42ee-a18c-00d3e4da3c1a',
	dao: 'knife',
	title: 'K000124 – Claude from Chat to API: Project, Thread, Code and enterprise roles (including Kernaro AI)',
	description: 'A map of the Claude layers (Chat, Cowork, Code, Project, Thread, Agent SDK, Managed Agents), a comparison with Gemini and OpenAI, and a projection onto enterprise roles, including an analogy with Sparx Kernaro AI for Enterprise Architect.',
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
	locale: 'en',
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
const contentTitle = 'K000124 – Claude from Chat to API: Project, Thread, Code and enterprise roles (including Kernaro AI)';

const assets = {

};



const toc = [{
  "value": "🎯 What it solves",
  "id": "-what-it-solves",
  "level": 2
}, {
  "value": "🧩 How it solves it",
  "id": "-how-it-solves-it",
  "level": 2
}, {
  "value": "1. Hierarchy: Project → Chat or Thread",
  "id": "1-hierarchy-project--chat-or-thread",
  "level": 3
}, {
  "value": "2. Glossary",
  "id": "2-glossary",
  "level": 3
}, {
  "value": "3. Integrations",
  "id": "3-integrations",
  "level": 3
}, {
  "value": "4. Comparison with Gemini and OpenAI",
  "id": "4-comparison-with-gemini-and-openai",
  "level": 3
}, {
  "value": "🧪 How to use it",
  "id": "-how-to-use-it",
  "level": 2
}, {
  "value": "Need → tool",
  "id": "need--tool",
  "level": 3
}, {
  "value": "Enterprise roles (the author&#39;s analogy, not an official split)",
  "id": "enterprise-roles-the-authors-analogy-not-an-official-split",
  "level": 3
}, {
  "value": "Kernaro AI (Sparx) as an architectural analogy",
  "id": "kernaro-ai-sparx-as-an-architectural-analogy",
  "level": 3
}, {
  "value": "⚡ Quick Guide",
  "id": "-quick-guide",
  "level": 2
}, {
  "value": "💡 Tips and Notes",
  "id": "-tips-and-notes",
  "level": 2
}, {
  "value": "✅ Summary",
  "id": "-summary",
  "level": 2
}, {
  "value": "Sources",
  "id": "sources",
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
        id: "k000124--claude-from-chat-to-api-project-thread-code-and-enterprise-roles-including-kernaro-ai",
        children: "K000124 – Claude from Chat to API: Project, Thread, Code and enterprise roles (including Kernaro AI)"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "KNIFE"
        }), " – Knowledge In Friendly Examples\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Series:"
        }), " Systemic Thinking in IT & Digital Fabrication\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Level:"
        }), " Intermediate\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Tags:"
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
      id: "-what-it-solves",
      children: "🎯 What it solves"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["The terms around Claude overlap: Chat, Cowork, Claude Code, Project, Thread, Agent SDK, Managed Agents. In an enterprise team it then becomes unclear ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "who uses what"
      }), ", and where one layer ends and the next begins."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["This KNIFE gives one map in five layers, a short comparison with Gemini and OpenAI, and a projection onto enterprise roles. It uses ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "Sparx Kernaro AI"
      }), " as an analogy from the architecture world: an AI layer over models in Enterprise Architect (hub installation: ", (0,jsx_runtime.jsx)(_components.a, {
        href: "/en/knifes/K000121-Kernaro-AI-Hub/",
        children: "K000121"
      }), ")."]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Information as of 25 Nov 2026. Several features are in beta and keep changing."
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-how-it-solves-it",
      children: "🧩 How it solves it"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Claude conceptual architecture",
        src: (__webpack_require__(74868)/* ["default"] */ .A) + "",
        width: "1800",
        height: "1367"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "1-hierarchy-project--chat-or-thread",
      children: "1. Hierarchy: Project → Chat or Thread"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "There are two generations of projects."
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {}), (0,jsx_runtime.jsx)(_components.th, {
            children: "Classic Project"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "New Project (beta)"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Essence"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "a folder: instructions, files, memory"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "a persistent conversation with a coordinator [1]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Work unit"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Chat"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Thread = a full Claude Code cloud session [2]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Parallelism"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "no"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "yes, each Thread on its own branch [2]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Limits"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "normal"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "used up faster [1]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Availability"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "everywhere"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "staged rollout, Pro and Max in Claude Code first [3]"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Existing projects on Pro and Max keep working and are to be upgraded as the rollout expands to chat and Cowork [4]."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Threads run in the cloud today. Running on your own machine is announced as \"coming very soon\" [1]."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "If Threads change the same code, the overlap is resolved as a merge conflict, as with any PR [1]."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "2-glossary",
      children: "2. Glossary"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Term"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "What it is"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Chat"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "conversation, writing, analysis; all plans including Free [5]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Cowork"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "multi-step non-coding tasks with files and tools; paid plan [5]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Code"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "software engineering in terminals, IDEs, desktop and web [5]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Cowork + chat merge"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "since 16 Sep 2026, Pro and Max first; rollout not complete [5]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Memory"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "with projects, a separate memory is created for each project [6]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Scheduled tasks"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "run in the cloud and continue without the device being on [5]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Connectors"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "MCP integrations, access to tools and data [7]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Skills"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "teach Claude a procedure the way your team does it [7]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Plugins"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "bundle skills, connectors, commands and agents [7]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "CLAUDE.md"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "persistent context Claude Code sees in every session [8]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Usage pool"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Chat, Cowork and Claude Code draw from one shared plan limit [5]"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Mental model for Claude Code: CLAUDE.md = what Claude always knows; Skills = what it can do on demand; MCP = what it can reach; Subagents = where it thinks in isolation; Hooks = what happens automatically; Plugins = how you ship all of it [8]."
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "3-integrations",
      children: "3. Integrations"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "VS Code."
      }), " The extension provides a native graphical interface inside the IDE, and the documentation lists it as the recommended way to use Claude Code in VS Code [9]. It bundles its own copy of the CLI; running ", (0,jsx_runtime.jsx)(_components.code, {
        children: "claude"
      }), " in the integrated terminal needs a standalone CLI install [10]. It also works in VS Code forks via Open VSX [11]."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "API for agents."
      }), " Three levels of abstraction:"]
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Level"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "What it is"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Messages API"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "direct model access, your own agent loop"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Agent SDK (Python, TypeScript)"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "the same tools, agent loop and context management as Claude Code [12]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Managed Agents (beta)"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "hosted REST API, each agent runs in an isolated sandbox [13]; token rates plus USD 0.08 per session hour [14]"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "4-comparison-with-gemini-and-openai",
      children: "4. Comparison with Gemini and OpenAI"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Conceptually it is a similar three-layer pattern: a consumer app, a coding agent, an agent platform. Naming and boundaries differ. Rows marked \"unverified\" were not confirmed from a primary source."
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Layer"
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
            children: "API platform"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Messages API [12]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Gemini API; Agent Platform (renamed Vertex AI, April 2026) [15][16]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Responses API [17]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Local agent framework"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Agent SDK [12]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "unverified"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Agents SDK [17]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Hosted agents"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Managed Agents [13]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Agent Platform [16]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Agent Builder, Workspace Agents [17]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Coding agent"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Code"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Antigravity (desktop + CLI) [18]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Codex [19]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Extensions"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "MCP, Skills, Plugins [7]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "unverified"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Apps SDK, Codex plugins [19]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Personas vs agents"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Skills, Projects"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Gems (simple personas) vs Agents [15]"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "unverified"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-how-to-use-it",
      children: "🧪 How to use it"
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "need--tool",
      children: "Need → tool"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Need"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Tool"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Recurring context and instructions for a topic"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "classic Project"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Split a larger goal into parallel work in a repo"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "new Project with Threads"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "A repeatable procedure"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Skill"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Access to external data"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Connector (MCP)"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Working directly in code"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Code in VS Code"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "A production agent in your own application"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Agent SDK or Managed Agents"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "enterprise-roles-the-authors-analogy-not-an-official-split",
      children: "Enterprise roles (the author's analogy, not an official split)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Role"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Typically works with"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Why"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Enterprise architect"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Chat + Project, Connectors; Kernaro over the EA model"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "knowledge work, decisions, access to models and documents"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Solution architect / developer"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Code in VS Code, new Project with Threads"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "work in the repo, plan and diffs before approval [9]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Business analyst"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Chat, Cowork, Skills"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "documents and repeatable procedures"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Platform / AI engineer"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Agent SDK, Managed Agents, MCP servers"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "running agents in production [12][13]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Governance, security"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Plugins/Skills as a controlled bundle, choice of provider"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "uniform setup and control of data"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "kernaro-ai-sparx-as-an-architectural-analogy",
      children: "Kernaro AI (Sparx) as an architectural analogy"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Sparx Systems introduced Kernaro as an AI hub for Enterprise Architect [20]. Kernaro Assist is an add-in inside EA [21], activated via the Hub (OIDC login) or a local license file [22]. According to Sparx it lets organizations use their preferred enterprise-approved AI provider while keeping control over security, governance, cost and data-processing policies [21]. Model Chat gives model-aware answers with source links [23]. Kernaro is available as SaaS and self-managed [24]. It is built specifically for Sparx EA models [25]."
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Kernaro"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Claude analogue"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Shared principle"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Kernaro Assist (add-in in EA)"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Code in VS Code"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "AI directly in the authoring tool"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Kernaro AI Hub"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Project + Connectors in a team"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "shared context, controlled access"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Model Chat, reports"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Chat over data via Connectors"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "conversational access for stakeholders"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "approved AI provider"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude via API or cloud platforms"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "provider under organizational control"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Difference: Kernaro works over the structured repository of an EA model; Claude is a general platform. They share the pattern \"an AI layer over the authoring tool and shared context\"."
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-quick-guide",
      children: "⚡ Quick Guide"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Context and instructions for a topic → Project."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Parallel work in a repo → new Project with Threads."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "A repeatable procedure → Skill; data → Connector (MCP)."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Code → Claude Code in VS Code."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "A production agent → Agent SDK or Managed Agents."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-tips-and-notes",
      children: "💡 Tips and Notes"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Chat, Cowork and Claude Code share one plan limit, and parallel Threads use it up faster [5][1]."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "The new type of Projects is beta and availability varies by account [3]."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Content that must not be shared belongs in a separate project. Memory is created per project [6]."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "The enterprise-roles table is the author's analogy, not a vendor statement."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-summary",
      children: "✅ Summary"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Five layers (account, surfaces, organising work, outputs, developers) give one map for deciding what to use when. The same pattern, \"an AI layer in the authoring tool plus shared context\", appears in both Claude and Sparx Kernaro. That makes it easier to explain to enterprise roles."
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "sources",
      children: "Sources"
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
          href: "/en/knifes/knifes_overview/KNIFE_OVERVIEW_BLOG_EN",
          children: "⬅ KNIFES – Overview"
        }), " • ", (0,jsx_runtime.jsx)(_components.a, {
          href: "/en/knifes/knifes_overview/KNIFE_OVERVIEW_LIST_EN",
          children: "List"
        }), " • ", (0,jsx_runtime.jsx)(_components.a, {
          href: "/en/knifes/knifes_overview/KNIFE_OVERVIEW_DETAILS_EN",
          children: "Details"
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