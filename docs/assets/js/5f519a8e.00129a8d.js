"use strict";
(globalThis["webpackChunkknife_preview"] = globalThis["webpackChunkknife_preview"] || []).push([[32379],{

/***/ 10874:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__webpack_require__.p + "assets/images/collaboration-8c3c4f91ec3449889241f05140dc7a32.png");

/***/ }),

/***/ 20993:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__webpack_require__.p + "assets/images/sharing-9ea6fcef2f2fa2b14e96a227481b1a3e.png");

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

/***/ 54929:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  assets: () => (/* binding */ assets),
  contentTitle: () => (/* binding */ contentTitle),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  metadata: () => (/* reexport */ site_docs_en_knifes_k_000130_working_with_claude_windows_context_sharing_index_md_5f5_namespaceObject),
  toc: () => (/* binding */ toc)
});

;// ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-en-knifes-k-000130-working-with-claude-windows-context-sharing-index-md-5f5.json
const site_docs_en_knifes_k_000130_working_with_claude_windows_context_sharing_index_md_5f5_namespaceObject = /*#__PURE__*/JSON.parse('{"id":"en/knifes/K000130-working-with-claude-windows-context-sharing/K000130","title":"K000130 – Working with Claude: windows, context and sharing","description":"Where Claude runs, what its windows and conversations share, and how to work with it without losing your work or becoming dependent on AI.","source":"@site/docs/en/knifes/K000130-working-with-claude-windows-context-sharing/index.md","sourceDirName":"en/knifes/K000130-working-with-claude-windows-context-sharing","slug":"/en/knifes/K000130-working-with-claude-windows-context-sharing/","permalink":"/en/knifes/K000130-working-with-claude-windows-context-sharing/","draft":false,"unlisted":false,"tags":[{"inline":true,"label":"knife","permalink":"/doc-tags/knife"},{"inline":true,"label":"ai","permalink":"/doc-tags/ai"},{"inline":true,"label":"git","permalink":"/doc-tags/git"},{"inline":true,"label":"guide","permalink":"/doc-tags/guide"},{"inline":true,"label":"beginner","permalink":"/doc-tags/beginner"}],"version":"current","frontMatter":{"fm_version":"1.0.1","fm_build":"2026-12-29T18:49:06.793200+00:00","fm_version_comment":"","id":"K000130","guid":"c3a03c3f-a8c3-405e-8f75-b18a94e3d2e6","dao":"knife","title":"K000130 – Working with Claude: windows, context and sharing","description":"Where Claude runs, what its windows and conversations share, and how to work with it without losing your work or becoming dependent on AI.","author":"Roman Kazicka","authors":["Roman Kazicka"],"category":"KNIFE","type":"guide","priority":"","tags":["knife","ai","git","guide","beginner"],"locale":"en","created":"2026-12-29","modified":"2026-12-29","status":"inProgress","privacy":"public","rights_holder_content":"Roman Kazicka","rights_holder_system":"CAA / KNIFE / LetItGrow","license":"CC-BY-NC-SA-4.0","disclaimer":"Use at your own risk. Methods provided as-is; participation is voluntary and context-aware.","copyright":"© 2025 Roman Kazicka","origin_repo":"","origin_repo_url":"","origin_commit":"","origin_branch":"","origin_system":"CAA","origin_author":"Roman Kazicka","origin_imported_from":"","origin_import_date":"","fm_reserved1":"","fm_reserved2":""},"sidebar":"tutorialSidebar","previous":{"title":"K000129 – Claude skills: personal or project, and which one wins","permalink":"/en/knifes/K000129-Claude-Skills-Personal-or-Project/"},"next":{"title":"KNIFE – Knowledge In Friendly Examples","permalink":"/en/knifes/"}}');
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// ./docs/en/knifes/K000130-working-with-claude-windows-context-sharing/index.md


const frontMatter = {
	fm_version: '1.0.1',
	fm_build: '2026-12-29T18:49:06.793200+00:00',
	fm_version_comment: '',
	id: 'K000130',
	guid: 'c3a03c3f-a8c3-405e-8f75-b18a94e3d2e6',
	dao: 'knife',
	title: 'K000130 – Working with Claude: windows, context and sharing',
	description: 'Where Claude runs, what its windows and conversations share, and how to work with it without losing your work or becoming dependent on AI.',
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
	locale: 'en',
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
const contentTitle = 'Working with Claude: windows, context and sharing';

const assets = {

};



const toc = [{
  "value": "🎯 What it solves (purpose, goal)",
  "id": "-what-it-solves-purpose-goal",
  "level": 2
}, {
  "value": "🧩 How it solves it (principle)",
  "id": "-how-it-solves-it-principle",
  "level": 2
}, {
  "value": "The whole picture",
  "id": "the-whole-picture",
  "level": 3
}, {
  "value": "Every conversation has its own context",
  "id": "every-conversation-has-its-own-context",
  "level": 3
}, {
  "value": "Claude windows",
  "id": "claude-windows",
  "level": 3
}, {
  "value": "How far Claude can reach",
  "id": "how-far-claude-can-reach",
  "level": 3
}, {
  "value": "🧪 How to use it (application)",
  "id": "-how-to-use-it-application",
  "level": 2
}, {
  "value": "Habits that worked",
  "id": "habits-that-worked",
  "level": 3
}, {
  "value": "Security",
  "id": "security",
  "level": 3
}, {
  "value": "Independence",
  "id": "independence",
  "level": 3
}, {
  "value": "Digital workers and our responsibility",
  "id": "digital-workers-and-our-responsibility",
  "level": 3
}, {
  "value": "✅ Value / Summary",
  "id": "-value--summary",
  "level": 2
}, {
  "value": "Sources",
  "id": "sources",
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
        id: "working-with-claude-windows-context-and-sharing",
        children: "Working with Claude: windows, context and sharing"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "KNIFE"
        }), " – Knowledge In Friendly Examples\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Series:"
        }), " Human–AI Collaboration\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Level:"
        }), " Beginner\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Tags:"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "ai"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "claude"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "git"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "context"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "security"
        })]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.admonition, {
      title: "In Progress",
      type: "caution",
      children: (0,jsx_runtime.jsx)(_components.p, {
        children: "Working version. Based on one working day on the KNIFE Starter project and on the Claude documentation, as of 29 December 2026. We have not tried moving conversations between windows live."
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-what-it-solves-purpose-goal",
      children: "🎯 What it solves (purpose, goal)"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Claude can be opened in a browser, on a phone, in a desktop app, in VS Code and in a terminal. Questions come up quickly:"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Is it still the same Claude? Does one window know what I said in another?"
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Where are my files and how far can the AI reach?"
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "What happens to my work when the AI or a server is unavailable?"
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-how-it-solves-it-principle",
      children: "🧩 How it solves it (principle)"
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "the-whole-picture",
      children: "The whole picture"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "I work on my computer, which connects to GitHub, artificial intelligence and a notes app",
        src: (__webpack_require__(10874)/* ["default"] */ .A) + "",
        width: "1600",
        height: "1000"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Your own copy"
        }), " of the template is created on the server (", (0,jsx_runtime.jsx)(_components.em, {
          children: "Use this template"
        }), " on GitHub)."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["You download it to your computer with ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "clone"
        }), "."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["After editing you ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "commit"
        }), " (a stop in time, on your machine) and ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "push"
        }), " (saved to the server)."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "every-conversation-has-its-own-context",
      children: "Every conversation has its own context"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Context"
      }), " is what the AI currently \"has in front of it\": your messages, its answers and the files it has read. A new conversation starts without it."]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Every conversation has its own context; the files in the folder are shared",
        src: (__webpack_require__(20993)/* ["default"] */ .A) + "",
        width: "1600",
        height: "900"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "How conversations hand information to each other"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "When"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "A file in the folder"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "conversations on the same computer see it at once"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Commit (local Git)"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "the same, plus history and a way back"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Push and pull via GitHub"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "another computer or the cloud"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsxs)(_components.td, {
            children: [(0,jsx_runtime.jsx)(_components.code, {
              children: "/resume"
            }), ", ", (0,jsx_runtime.jsx)(_components.code, {
              children: "--teleport"
            })]
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "you continue the same conversation in another window"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Uploading a file to chat"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "chat gets a copy; upload again after a change"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Connectors"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "the conversation reads a document from a service you connected"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "claude-windows",
      children: "Claude windows"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Claude windows: web, VS Code, terminal and desktop app, and how a conversation moves between them",
        src: (__webpack_require__(86650)/* ["default"] */ .A) + "",
        width: "1600",
        height: "950"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsxs)(_components.th, {
            children: ["When the cloud (", (0,jsx_runtime.jsx)(_components.code, {
              children: "claude.ai/code"
            }), ") fits"]
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "When it does not"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "a long task and you want to close the laptop"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "it needs something not pushed to GitHub"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "an idea on the road, from your phone"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "it needs your apps or devices"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "several tasks at once, each with its own copy"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "confidential matters that should not leave your environment"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "how-far-claude-can-reach",
      children: "How far Claude can reach"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Situation"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "What applies"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "The opened folder"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "it reads it; you confirm edits according to the permission mode"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Outside the folder, Manual mode"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "file tools ask first"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "A terminal command you approve"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "everywhere your user account can go"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "A connected computer (laptop icon in chat)"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "files and apps, until you switch the connection off"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-how-to-use-it-application",
      children: "🧪 How to use it (application)"
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "habits-that-worked",
      children: "Habits that worked"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Have anything that should outlive the conversation written to a file."
        }), " \"Add this to scenar-test.md too\" is enough. After an hour of work there was a usable scenario, not just chat history."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Commit and push only on request."
        }), " First ask to be told what will be saved."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Write commit messages for people."
        }), " They can be assembled into a diary that even a non-IT person understands."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "A screenshot is faster than a description."
        }), " Check that it shows no passwords or other people's data."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Verify what the AI claims."
        }), " When setting up audio in OBS on a Mac, the first advice was wrong and only a test corrected it. For facts, ask for a source and a note on what is verified."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Test automatically."
        }), " A GitHub test on Windows, macOS and Linux found a bug that did not show on the author's computer: on a clean machine the author name was missing."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "The grey suggestion in the input box is not a question to you."
        }), " It is a suggestion for your next message; Tab accepts it as your own."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Name an internal command exactly."
        }), " A request in plain words works, but the more precise you are, the sooner you get what you expect."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "security",
      children: "Security"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Whatever the AI needs to read is sent to its provider's servers."
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["For Free, Pro and Max accounts, training on your content depends on a setting: ", (0,jsx_runtime.jsx)(_components.a, {
          href: "https://claude.ai/settings/data-privacy-controls",
          children: "https://claude.ai/settings/data-privacy-controls"
        }), " . With it on, data is kept for 5 years, otherwise 30 days. Team, Enterprise and API are not used for training by default."]
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Do not connect your phone or the web to your computer until you know why you are doing it."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "independence",
      children: "Independence"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: (0,jsx_runtime.jsx)(_components.img, {
        alt: "Claude edits files, a commit is made, push sends it to GitHub, where GitHub Actions can run a program",
        src: (__webpack_require__(82601)/* ["default"] */ .A) + "",
        width: "1600",
        height: "870"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Today it is fashionable to put AI agents everywhere, often without a deeper analysis of the context. ", (0,jsx_runtime.jsx)(_components.a, {
        href: "/en/knifes/K000103-CAA_IN_SDLC/",
        children: "CAA (Context Aware Approach)"
      }), " goes the other way: ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "understand the context first, then choose the solution."
      }), " Analysis often shows that you do not need an agent that decides anew on every run. An application is enough, one that AI helps to generate and that then runs without depending on an AI model."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {}), (0,jsx_runtime.jsx)(_components.th, {
            children: "AI agent on every run"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Application built with AI's help"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "When the model is unavailable or gets more expensive"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "the work stops or costs more"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "the application keeps running, unchanged"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Behaviour"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "may differ between runs"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "same input gives same output, if designed so"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Verification"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "has to be monitored continuously"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "can be tested and the code read"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "When it makes sense"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "inputs vary and need judgement"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "the procedure is known and repeats"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.admonition, {
      title: "In short",
      type: "caution",
      children: (0,jsx_runtime.jsx)(_components.p, {
        children: "let AI help you build the process; run it as an ordinary program that can be tested and run on your own resources too. Otherwise we become voluntary hostages."
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "digital-workers-and-our-responsibility",
      children: "Digital workers and our responsibility"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["AI agents are digital workers, and ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "we are 100% responsible for them."
      }), " If we delegate work to outside workers, we must be able to answer:"]
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Question"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Where to start"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "How do we vet them?"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "who operates them, on what terms, a trial on a task with a known result"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "How do we find out what they do?"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "activity logs, change history (Git), approval of sensitive steps"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Do they work only for us?"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "where the data goes, what it may be used for, what they can access"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.admonition, {
      title: "Remember",
      type: "caution",
      children: (0,jsx_runtime.jsx)(_components.p, {
        children: "We do not hire a person without checks, a contract and assigned permissions. A digital worker deserves at least the same."
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["This is a major topic, especially for the ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "management of organisations"
      }), " and the ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "management of software development (SDLC)"
      }), "."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-value--summary",
      children: "✅ Value / Summary"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Conversations do not exchange context by themselves. Files are what they share."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Git lets you travel in time, but only to what has been saved."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "AI reaches wherever you let it; an approved terminal command reaches far."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "A workshop is tidy when you finish by saving your work and noting where you are."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "sources",
      children: "Sources"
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



/***/ }),

/***/ 82601:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__webpack_require__.p + "assets/images/push-cc28ad960bdf1175d1e1f31adee281e1.png");

/***/ }),

/***/ 86650:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__webpack_require__.p + "assets/images/windows-2e5e19d2fc133191ec18a5c997fc858d.png");

/***/ })

}]);