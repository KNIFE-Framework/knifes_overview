"use strict";
(globalThis["webpackChunkknife_preview"] = globalThis["webpackChunkknife_preview"] || []).push([[22984],{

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

/***/ 39112:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  assets: () => (/* binding */ assets),
  contentTitle: () => (/* binding */ contentTitle),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  metadata: () => (/* reexport */ site_docs_en_knifes_k_000125_video_with_claude_minicourse_index_md_d5b_namespaceObject),
  toc: () => (/* binding */ toc)
});

;// ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-en-knifes-k-000125-video-with-claude-minicourse-index-md-d5b.json
const site_docs_en_knifes_k_000125_video_with_claude_minicourse_index_md_d5b_namespaceObject = /*#__PURE__*/JSON.parse('{"id":"en/knifes/K000125-Video-with-Claude-Minicourse/K000125","title":"K000125 – Making videos with Claude: a practical mini-course","description":"Two paths for making video with Claude (video as code vs. generative video), tools, workflow, risks and exercises.","source":"@site/docs/en/knifes/K000125-Video-with-Claude-Minicourse/index.md","sourceDirName":"en/knifes/K000125-Video-with-Claude-Minicourse","slug":"/en/knifes/K000125-Video-with-Claude-Minicourse/","permalink":"/en/knifes/K000125-Video-with-Claude-Minicourse/","draft":false,"unlisted":false,"tags":[{"inline":true,"label":"claude","permalink":"/doc-tags/claude"},{"inline":true,"label":"video","permalink":"/doc-tags/video"},{"inline":true,"label":"claude-code","permalink":"/doc-tags/claude-code"},{"inline":true,"label":"hyperframes","permalink":"/doc-tags/hyperframes"},{"inline":true,"label":"remotion","permalink":"/doc-tags/remotion"},{"inline":true,"label":"mcp","permalink":"/doc-tags/mcp"}],"version":"current","frontMatter":{"fm_version":"1.0.1","fm_build":"2026-12-05T09:59:15.492670+00:00","fm_version_comment":"","id":"K000125","guid":"55147867-3066-424e-84ce-abcae2239303","dao":"knife","title":"K000125 – Making videos with Claude: a practical mini-course","description":"Two paths for making video with Claude (video as code vs. generative video), tools, workflow, risks and exercises.","author":"Roman Kazicka","authors":["Roman Kazicka"],"category":"","type":"guide","priority":"","tags":["claude","video","claude-code","hyperframes","remotion","mcp"],"locale":"en","created":"2026-12-05 10:59","modified":"2026-12-05 10:59","status":"inProgress","privacy":"public","rights_holder_content":"Roman Kazicka","rights_holder_system":"CAA / KNIFE / LetItGrow","license":"CC-BY-NC-SA-4.0","disclaimer":"Use at your own risk. Methods provided as-is; participation is voluntary and context-aware.","copyright":"© 2025 Roman Kazicka","origin_repo":"","origin_repo_url":"","origin_commit":"","origin_branch":"","origin_system":"CAA","origin_author":"Roman Kazicka","origin_imported_from":"","origin_import_date":"","fm_reserved1":"","fm_reserved2":""},"sidebar":"tutorialSidebar","previous":{"title":"K000124 – Claude from Chat to API: Project, Thread, Code and enterprise roles (including Kernaro AI)","permalink":"/en/knifes/K000124-Claude-Architecture-Project-Thread-Code-API/"},"next":{"title":"K000126 – Video with Gemini: Veo, Flow and the Gemini app","permalink":"/en/knifes/K000126-Video-with-Gemini-Veo-Flow/"}}');
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// ./docs/en/knifes/K000125-Video-with-Claude-Minicourse/index.md


const frontMatter = {
	fm_version: '1.0.1',
	fm_build: '2026-12-05T09:59:15.492670+00:00',
	fm_version_comment: '',
	id: 'K000125',
	guid: '55147867-3066-424e-84ce-abcae2239303',
	dao: 'knife',
	title: 'K000125 – Making videos with Claude: a practical mini-course',
	description: 'Two paths for making video with Claude (video as code vs. generative video), tools, workflow, risks and exercises.',
	author: 'Roman Kazicka',
	authors: [
		'Roman Kazicka'
	],
	category: '',
	type: 'guide',
	priority: '',
	tags: [
		'claude',
		'video',
		'claude-code',
		'hyperframes',
		'remotion',
		'mcp'
	],
	locale: 'en',
	created: '2026-12-05 10:59',
	modified: '2026-12-05 10:59',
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
const contentTitle = 'K000125 – Making videos with Claude: a practical mini-course';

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
  "value": "Technology map",
  "id": "technology-map",
  "level": 3
}, {
  "value": "🧪 How to use it",
  "id": "-how-to-use-it",
  "level": 2
}, {
  "value": "Module A – claude.ai (no installation)",
  "id": "module-a--claudeai-no-installation",
  "level": 3
}, {
  "value": "Module B – Claude Code (video as code)",
  "id": "module-b--claude-code-video-as-code",
  "level": 3
}, {
  "value": "Module C – generative video via MCP",
  "id": "module-c--generative-video-via-mcp",
  "level": 3
}, {
  "value": "Module D – audio, subtitles, editing",
  "id": "module-d--audio-subtitles-editing",
  "level": 3
}, {
  "value": "Workflow (valid for every path)",
  "id": "workflow-valid-for-every-path",
  "level": 3
}, {
  "value": "Exercises",
  "id": "exercises",
  "level": 3
}, {
  "value": "Risks and rules",
  "id": "risks-and-rules",
  "level": 3
}, {
  "value": "How to judge an advertised &quot;crash course&quot;",
  "id": "how-to-judge-an-advertised-crash-course",
  "level": 3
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
        id: "k000125--making-videos-with-claude-a-practical-mini-course",
        children: "K000125 – Making videos with Claude: a practical mini-course"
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
          children: "video"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "claude-code"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "hyperframes"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "remotion"
        }), " ", (0,jsx_runtime.jsx)(_components.code, {
          children: "mcp"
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
        children: "State as of 5 Dec 2026. This field changes week by week. Verify prices, plans and commands before use. Commands are taken from the sources and were not run here."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-what-it-solves",
      children: "🎯 What it solves"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["You want to make a video and wonder whether to use Claude. The answer depends on ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "what kind of video"
      }), " you need. This KNIFE gives you a map of the paths, a workflow and the risks. The author's practical conclusion: for cartoon videos Claude is more complicated than Gemini, see ", (0,jsx_runtime.jsx)(_components.a, {
        href: "/en/knifes/K000126-Video-with-Gemini-Veo-Flow/",
        children: "K000126"
      }), " and the comparison ", (0,jsx_runtime.jsx)(_components.a, {
        href: "/en/knifes/K000127-AI-Video-Tool-Comparison/",
        children: "K000127"
      }), "."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-how-it-solves-it",
      children: "🧩 How it solves it"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Claude either ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "writes the video as code"
      }), " or ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "directs someone else's video model"
      }), ". These are two different crafts."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {}), (0,jsx_runtime.jsx)(_components.th, {
            children: "Video as code"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Generative video"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Who draws the image"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Renderer (browser, Python, FFmpeg)"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "External AI model"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Strong at"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "text, charts, diagrams, UI, teaching"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "realistic scenes, people, atmosphere"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Repeatability"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "high"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "low"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Edits"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "change one line"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "new attempt"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "You pay for"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude plan, possibly a tool licence"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "vendor credits on top"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "technology-map",
      children: "Technology map"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Path"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Tool"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Where"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Requirement"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Suited for"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "A"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Motion (beta)"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "claude.ai"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Team / Enterprise"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "short explainers, animated charts"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "A"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "HyperFrames connector"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "claude.ai"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "connector enabled"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "motion graphics without installing"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "B"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "HyperFrames"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Code"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Node.js 22+, FFmpeg"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "HTML/CSS videos"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "B"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Remotion"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Code"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Node.js, licence depends on company size"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "templates, video series"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "B"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Manim"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Code"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Python, FFmpeg"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "maths, algorithms"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "C"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "HeyGen / Runway / Higgsfield (MCP)"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "claude.ai and Claude Code"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "account and credits"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "avatars, generative clips"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "D"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "FFmpeg, TTS"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Code / sandbox"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "–"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "editing, audio, subtitles"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-how-to-use-it",
      children: "🧪 How to use it"
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "module-a--claudeai-no-installation",
      children: "Module A – claude.ai (no installation)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Claude Motion:"
        }), " beta on Team and Enterprise plans; on Enterprise the owner must enable it [1]. Free, Pro, Max and Ultra do not have it according to the price list [2]. It animates text, charts, shapes and images with code; it does not produce realistic footage or people. Export is MP4 [1]. Steps: Output → Motion → state the audience, where it will play and the length, and attach your material."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "HyperFrames connector:"
        }), " listed in Claude's connector directory; it builds animated slides, explainers and motion graphics from HTML [3]. The page gives no account requirements or price, so verify before connecting."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Running code in chat:"
        }), " if your environment can run code, Claude can assemble simple MP4s with a script and FFmpeg (assumption, verify in your setup)."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "module-b--claude-code-video-as-code",
      children: "Module B – Claude Code (video as code)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "HyperFrames"
      }), " – open source (Apache 2.0), renders HTML to MP4; needs Node.js 22+ and FFmpeg [4]."]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-bash",
        children: "claude plugin marketplace add heygen-com/hyperframes\nclaude plugin install hyperframes@hyperframes\n\nnpx hyperframes init my-video\ncd my-video\nnpx hyperframes preview\nnpx hyperframes render\n"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Remotion"
      }), " – videos in React, official procedure [5]:"]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-bash",
        children: "npx create-video@latest --yes --blank my-video\ncd my-video\nnpx remotion skills add\nnpm run dev\n# in a second terminal, in the same folder:\nclaude\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Licence: free for individuals, organisations up to 3 people and non-profits [6]. Larger companies need a company licence; from 25 USD per seat per month for creators, and 0.01 USD per render with a 100 USD monthly minimum for automation [7]."
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Manim"
      }), " – a Python library for maths and teaching animations (MIT) [8]. Community skills and plugins exist for Claude Code [9]; they come from third parties, so read their contents before installing."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "module-c--generative-video-via-mcp",
      children: "Module C – generative video via MCP"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Service"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Connection"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Note"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Higgsfield"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.code, {
              children: "https://mcp.higgsfield.ai/mcp"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "per the vendor, a 10 s Seedance 2.5 clip: 70 credits (720p), 160 (1080p) [10]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "HeyGen"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.code, {
              children: "https://mcp.heygen.com/mcp/v1/"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "avatars; figure from a third-party comparison [11]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Runway"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Runway MCP"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "reported in the Pro plan as of Nov 2026 [12]"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "In claude.ai: add a custom connector, paste the URL, sign in. In Claude Code [12]:"
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-bash",
        children: "claude mcp add --transport http higgsfield https://mcp.higgsfield.ai/mcp\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "module-d--audio-subtitles-editing",
      children: "Module D – audio, subtitles, editing"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Slovak voice:"
        }), " ElevenLabs lists Slovak, e.g. in the Multilingual v2 model [13]."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Editing and joining:"
        }), " FFmpeg; Claude writes the commands and runs them in Claude Code."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Subtitles:"
        }), " save them as ", (0,jsx_runtime.jsx)(_components.code, {
          children: ".srt"
        }), " next to the video; easier to fix than burned-in ones."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "workflow-valid-for-every-path",
      children: "Workflow (valid for every path)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Brief:"
        }), " audience, goal, length, format (16:9 / 9:16)."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Script:"
        }), " a scene table – time, image, text, voice."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Preview:"
        }), " 3–4 still frames of the busiest moments."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Render:"
        }), " only after the preview is approved."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Check:"
        }), " readability on mobile, diacritics, facts, rights to music and images."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Versioning:"
        }), " script ", (0,jsx_runtime.jsx)(_components.code, {
          children: ".md"
        }), ", source code and assets in Git."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Prompt template:"
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-text",
        children: "Create a video.\nAudience: <who>\nGoal: after watching, the viewer <knows / does what>\nLength: <s>   Format: <16:9 | 9:16>\nTool: <HyperFrames | Remotion | Manim | Motion>\nMaterial: <files>\nStyle: <colours, font, pace>\nFirst give me a scene-by-scene script and 3 preview frames.\nRender only after my approval. Do not invent numbers or quotes.\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "exercises",
      children: "Exercises"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "#"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Task"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Done when"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "1"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "20 s subtitle video: 3 sentences, 1 diagram"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "MP4 plays, diacritics are correct"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "2"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Animated chart from your own CSV"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "numbers match the source"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "3"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "60 s explainer \"systemic vs. systematic thinking\" with a Slovak voice"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "image and voice are in sync"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "4"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "The same video in 9:16"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "text is not cropped"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "5"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "1 generative clip as an intro"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "you know the cost of one attempt"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Recommended order: ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "HyperFrames → voice and subtitles → only then paid generative models."
      }), " Choose Remotion if you already work in React or need large series from templates."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "risks-and-rules",
      children: "Risks and rules"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "EU AI Act, Art. 50:"
        }), " transparency obligations apply from 2 Aug 2026; whoever publishes a deepfake must disclose it [14]. Check your specific case with a lawyer."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Bank / regulated environment:"
        }), " cloud connectors send your material to a third party. Without data classification and vendor approval, do not put internal material there (recommendation)."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Licences:"
        }), " check Remotion, music, fonts, voices and images."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Third-party skills and plugins:"
        }), " this is someone else's code and instructions; review them first."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "how-to-judge-an-advertised-crash-course",
      children: "How to judge an advertised \"crash course\""
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Before paying, ask: which tool does it teach, and is it code or generative video? What does one finished minute cost, including discarded attempts? Which plans and extra credits do I need? Which month are the lessons from? Can I see the whole demo video, not just a highlight reel? Does it cover licences and AI-content labelling?"
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-summary",
      children: "✅ Summary"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Claude is strong when you can ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "express the video as code"
        }), " (text, charts, diagrams, teaching) and want repeatability and versioning in Git."]
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "For cartoon characters and realistic scenes Claude does not draw video itself; it only directs another model, and you pay extra credits."
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["The entry cost is higher (Node.js, FFmpeg, terminal); see the alternative in ", (0,jsx_runtime.jsx)(_components.a, {
          href: "/en/knifes/K000126-Video-with-Gemini-Veo-Flow/",
          children: "K000126"
        }), "."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "sources",
      children: "Sources"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[1] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://support.claude.com/en/articles/17454997-get-started-with-claude-motion",
        children: "https://support.claude.com/en/articles/17454997-get-started-with-claude-motion"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[2] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://claude.com/pricing",
        children: "https://claude.com/pricing"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[3] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://claude.com/connectors/hyperframes-heygen",
        children: "https://claude.com/connectors/hyperframes-heygen"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[4] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://raw.githubusercontent.com/heygen-com/hyperframes/89edb0af0059fc599ec7b17c1078ab49a46d9da2/README.md",
        children: "https://raw.githubusercontent.com/heygen-com/hyperframes/89edb0af0059fc599ec7b17c1078ab49a46d9da2/README.md"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[5] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://www.remotion.dev/docs/ai/claude-code",
        children: "https://www.remotion.dev/docs/ai/claude-code"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[6] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://www.remotion.dev/docs/license/faq",
        children: "https://www.remotion.dev/docs/license/faq"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[7] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://www.remotion.dev/docs/license/pricing",
        children: "https://www.remotion.dev/docs/license/pricing"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[8] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://skills.sh/smithery/ai/manim",
        children: "https://skills.sh/smithery/ai/manim"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[9] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://www.claudepluginhub.com/plugins/yusuke710-manim-skill",
        children: "https://www.claudepluginhub.com/plugins/yusuke710-manim-skill"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[10] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://higgsfield.ai/blog/Generate-AI-Videos-From-Claude-with-Higgsfield-MCP",
        children: "https://higgsfield.ai/blog/Generate-AI-Videos-From-Claude-with-Higgsfield-MCP"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[11] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://novoads.ai/en/blog/best-ai-video-mcp-servers",
        children: "https://novoads.ai/en/blog/best-ai-video-mcp-servers"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[12] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://pctechmag.com/2026/11/what-an-mcp-video-node-actually-does/",
        children: "https://pctechmag.com/2026/11/what-an-mcp-video-node-actually-does/"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[13] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://elevenlabs.io/docs/help-center/other/what-languages-do-you-support",
        children: "https://elevenlabs.io/docs/help-center/other/what-languages-do-you-support"
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["[14] ", (0,jsx_runtime.jsx)(_components.a, {
        href: "https://basebox.ai/en/guides/ai-transparency-obligations-article-50",
        children: "https://basebox.ai/en/guides/ai-transparency-obligations-article-50"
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