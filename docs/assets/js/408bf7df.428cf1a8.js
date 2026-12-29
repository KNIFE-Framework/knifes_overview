"use strict";
(globalThis["webpackChunkknife_preview"] = globalThis["webpackChunkknife_preview"] || []).push([[35490],{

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

/***/ 74157:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  assets: () => (/* binding */ assets),
  contentTitle: () => (/* binding */ contentTitle),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  metadata: () => (/* reexport */ site_docs_en_knifes_k_000129_claude_skills_personal_or_project_index_md_408_namespaceObject),
  toc: () => (/* binding */ toc)
});

;// ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-en-knifes-k-000129-claude-skills-personal-or-project-index-md-408.json
const site_docs_en_knifes_k_000129_claude_skills_personal_or_project_index_md_408_namespaceObject = /*#__PURE__*/JSON.parse('{"id":"en/knifes/K000129-Claude-Skills-Personal-or-Project/K000129","title":"K000129 – Claude skills: personal or project, and which one wins","description":"When a Claude skill belongs in your home folder and when in the repository, which one wins when names collide, and how to keep a repository self-contained.","source":"@site/docs/en/knifes/K000129-Claude-Skills-Personal-or-Project/index.md","sourceDirName":"en/knifes/K000129-Claude-Skills-Personal-or-Project","slug":"/en/knifes/K000129-Claude-Skills-Personal-or-Project/","permalink":"/en/knifes/K000129-Claude-Skills-Personal-or-Project/","draft":false,"unlisted":false,"tags":[{"inline":true,"label":"claude-code","permalink":"/doc-tags/claude-code"},{"inline":true,"label":"skills","permalink":"/doc-tags/skills"},{"inline":true,"label":"configuration","permalink":"/doc-tags/configuration"},{"inline":true,"label":"guide","permalink":"/doc-tags/guide"}],"version":"current","frontMatter":{"fm_version":"1.0.1","fm_build":"2026-12-28T21:04:28.233225+00:00","fm_version_comment":"","id":"K000129","guid":"da3bfddf-e72e-479f-a6f5-9a7180bdd6a1","dao":"knife","title":"K000129 – Claude skills: personal or project, and which one wins","description":"When a Claude skill belongs in your home folder and when in the repository, which one wins when names collide, and how to keep a repository self-contained.","author":"Roman Kazicka","authors":["Roman Kazicka"],"category":"KNIFE","type":"guide","priority":"","tags":["claude-code","skills","configuration","guide"],"locale":"en","created":"2026-12-28 22:04","modified":"2026-12-28 22:04","status":"done","privacy":"public","rights_holder_content":"Roman Kazicka","rights_holder_system":"CAA / KNIFE / LetItGrow","license":"CC-BY-NC-SA-4.0","disclaimer":"Use at your own risk. Methods provided as-is; participation is voluntary and context-aware.","copyright":"© 2026 Roman Kazicka","origin_repo":"","origin_repo_url":"","origin_commit":"","origin_branch":"","origin_system":"CAA","origin_author":"Roman Kazicka","origin_imported_from":"","origin_import_date":"","fm_reserved1":"","fm_reserved2":""},"sidebar":"tutorialSidebar","previous":{"title":"K000127 – AI video: tool comparison","permalink":"/en/knifes/K000127-AI-Video-Tool-Comparison/"},"next":{"title":"K000130 – Working with Claude: windows, context and sharing","permalink":"/en/knifes/K000130-working-with-claude-windows-context-sharing/"}}');
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// ./docs/en/knifes/K000129-Claude-Skills-Personal-or-Project/index.md


const frontMatter = {
	fm_version: '1.0.1',
	fm_build: '2026-12-28T21:04:28.233225+00:00',
	fm_version_comment: '',
	id: 'K000129',
	guid: 'da3bfddf-e72e-479f-a6f5-9a7180bdd6a1',
	dao: 'knife',
	title: 'K000129 – Claude skills: personal or project, and which one wins',
	description: 'When a Claude skill belongs in your home folder and when in the repository, which one wins when names collide, and how to keep a repository self-contained.',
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
		'configuration',
		'guide'
	],
	locale: 'en',
	created: '2026-12-28 22:04',
	modified: '2026-12-28 22:04',
	status: 'done',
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
const contentTitle = 'Claude skills: personal or project, and which one wins';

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
  "value": "🧪 How to use it",
  "id": "-how-to-use-it",
  "level": 2
}, {
  "value": "💡 Tips and notes",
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
        id: "claude-skills-personal-or-project-and-which-one-wins",
        children: "Claude skills: personal or project, and which one wins"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "KNIFE"
        }), " – Knowledge In Friendly Examples\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Level:"
        }), " Beginner\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Tags:"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "claude-code"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "skills"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "configuration"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "guide"
        })]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-what-it-solves",
      children: "🎯 What it solves"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["You type ", (0,jsx_runtime.jsx)(_components.code, {
        children: "/knife"
      }), " expecting the command of the current project, but something else runs and it points at another repository. The cause is a skill with the same name in your home folder."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["The goal is to know ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "where a skill lives, where it applies and what travels with a clone"
      }), "."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-how-it-solves-it",
      children: "🧩 How it solves it"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {}), (0,jsx_runtime.jsx)(_components.th, {
            children: "Personal"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Project"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Location"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.code, {
              children: "~/.claude/skills/<name>/SKILL.md"
            })
          }), (0,jsx_runtime.jsxs)(_components.td, {
            children: [(0,jsx_runtime.jsx)(_components.code, {
              children: ".claude/skills/<name>/SKILL.md"
            }), " or ", (0,jsx_runtime.jsx)(_components.code, {
              children: ".claude/commands/<name>.md"
            }), " in the repository"]
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Applies"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "in all your projects on this computer"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "in that project"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Travels with a clone"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "no"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "yes, if committed"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Same name"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.strong, {
              children: "takes precedence"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "yields to the personal one"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "The Claude Code documentation says:"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "\"Enterprise over personal, and personal over project.\""
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["When a skill and a file in ", (0,jsx_runtime.jsx)(_components.code, {
          children: ".claude/commands/"
        }), " share a name, the skill wins."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Watch out for the opposite expectation: the closer setting (project) does ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "not"
      }), " override the more distant one (personal) here."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-how-to-use-it",
      children: "🧪 How to use it"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Rule of thumb:"
      }), " if a skill mentions a specific path, repository or project rules, it belongs in the repository. Keep personal skills for what you want to behave the same everywhere."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "A real example."
      }), " One personal ", (0,jsx_runtime.jsx)(_components.code, {
        children: "knife"
      }), " skill served two repositories and contained a \"topic → repository\" table. A new template repository had its own ", (0,jsx_runtime.jsx)(_components.code, {
        children: "/knife"
      }), " command, which the personal skill would have shadowed."]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "The fix:"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Back up the personal skill."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Give each repository its own copy, edited so that it only talks about that repository."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Add a rule to the copy: work only in this repository, go outside only on explicit request."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Remove the personal skill."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Check what you have, personal and per project:"
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-bash",
        children: "ls ~/.claude/skills\nls .claude/skills .claude/commands\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-tips-and-notes",
      children: "💡 Tips and notes"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Do not put absolute paths into a repository skill. They will not work after cloning on another computer."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "A skill in a public repository is public. Before committing, check that it does not mention private projects."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Until a new copy is committed, a clone will not contain it."
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.code, {
          children: "CLAUDE.md"
        }), " splits the same way: ", (0,jsx_runtime.jsx)(_components.code, {
          children: "~/.claude/CLAUDE.md"
        }), " is personal, ", (0,jsx_runtime.jsx)(_components.code, {
          children: "CLAUDE.md"
        }), " in the repository belongs to the project."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-summary",
      children: "✅ Summary"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "A personal skill applies everywhere and takes precedence. A project skill travels with the repository. A repository that should work for someone else must contain everything it needs."
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "What is verified (28 Dec 2026):"
      }), " the order of precedence is taken from the documentation; I did not run the shadowing case in practice. Splitting the skill into two copies and removing the personal one has been done. After the split, the template repository offered its own ", (0,jsx_runtime.jsx)(_components.code, {
        children: "/knife"
      }), " command. The copies in the target repositories have not been run yet."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "sources",
      children: "Sources"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.a, {
          href: "https://code.claude.com/docs/en/skills",
          children: "Claude Code: Skills"
        }), ", as of 28 Dec 2026"]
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