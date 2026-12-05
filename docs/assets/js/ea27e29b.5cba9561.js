"use strict";
(globalThis["webpackChunkknife_preview"] = globalThis["webpackChunkknife_preview"] || []).push([[88692],{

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

/***/ 69760:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  assets: () => (/* binding */ assets),
  contentTitle: () => (/* binding */ contentTitle),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  metadata: () => (/* reexport */ site_docs_en_knifes_k_000126_video_with_gemini_veo_flow_index_md_ea2_namespaceObject),
  toc: () => (/* binding */ toc)
});

;// ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-en-knifes-k-000126-video-with-gemini-veo-flow-index-md-ea2.json
const site_docs_en_knifes_k_000126_video_with_gemini_veo_flow_index_md_ea2_namespaceObject = /*#__PURE__*/JSON.parse('{"id":"en/knifes/K000126-Video-with-Gemini-Veo-Flow/K000126","title":"K000126 – Video with Gemini: Veo, Flow and the Gemini app","description":"The straightforward path to short cartoon clips with Gemini, Veo and Flow: entry points, indicative prices, workflow and risks.","source":"@site/docs/en/knifes/K000126-Video-with-Gemini-Veo-Flow/index.md","sourceDirName":"en/knifes/K000126-Video-with-Gemini-Veo-Flow","slug":"/en/knifes/K000126-Video-with-Gemini-Veo-Flow/","permalink":"/en/knifes/K000126-Video-with-Gemini-Veo-Flow/","draft":false,"unlisted":false,"tags":[{"inline":true,"label":"gemini","permalink":"/doc-tags/gemini"},{"inline":true,"label":"veo","permalink":"/doc-tags/veo"},{"inline":true,"label":"flow","permalink":"/doc-tags/flow"},{"inline":true,"label":"video","permalink":"/doc-tags/video"},{"inline":true,"label":"cartoon","permalink":"/doc-tags/cartoon"}],"version":"current","frontMatter":{"fm_version":"1.0.1","fm_build":"2026-12-05T09:59:15.524044+00:00","fm_version_comment":"","id":"K000126","guid":"b3dc8da6-808f-489c-925a-d0684c845ba8","dao":"knife","title":"K000126 – Video with Gemini: Veo, Flow and the Gemini app","description":"The straightforward path to short cartoon clips with Gemini, Veo and Flow: entry points, indicative prices, workflow and risks.","author":"Roman Kazicka","authors":["Roman Kazicka"],"category":"","type":"guide","priority":"","tags":["gemini","veo","flow","video","cartoon"],"locale":"en","created":"2026-12-05 10:59","modified":"2026-12-05 10:59","status":"inProgress","privacy":"public","rights_holder_content":"Roman Kazicka","rights_holder_system":"CAA / KNIFE / LetItGrow","license":"CC-BY-NC-SA-4.0","disclaimer":"Use at your own risk. Methods provided as-is; participation is voluntary and context-aware.","copyright":"© 2025 Roman Kazicka","origin_repo":"","origin_repo_url":"","origin_commit":"","origin_branch":"","origin_system":"CAA","origin_author":"Roman Kazicka","origin_imported_from":"","origin_import_date":"","fm_reserved1":"","fm_reserved2":""},"sidebar":"tutorialSidebar","previous":{"title":"K000125 – Making videos with Claude: a practical mini-course","permalink":"/en/knifes/K000125-Video-with-Claude-Minicourse/"},"next":{"title":"K000127 – AI video: tool comparison","permalink":"/en/knifes/K000127-AI-Video-Tool-Comparison/"}}');
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// ./docs/en/knifes/K000126-Video-with-Gemini-Veo-Flow/index.md


const frontMatter = {
	fm_version: '1.0.1',
	fm_build: '2026-12-05T09:59:15.524044+00:00',
	fm_version_comment: '',
	id: 'K000126',
	guid: 'b3dc8da6-808f-489c-925a-d0684c845ba8',
	dao: 'knife',
	title: 'K000126 – Video with Gemini: Veo, Flow and the Gemini app',
	description: 'The straightforward path to short cartoon clips with Gemini, Veo and Flow: entry points, indicative prices, workflow and risks.',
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
const contentTitle = 'K000126 – Video with Gemini: Veo, Flow and the Gemini app (the straightforward path for cartoons)';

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
  "value": "Indicative figures (unverified)",
  "id": "indicative-figures-unverified",
  "level": 3
}, {
  "value": "🧪 How to use it",
  "id": "-how-to-use-it",
  "level": 2
}, {
  "value": "Practical tips",
  "id": "practical-tips",
  "level": 3
}, {
  "value": "Risks",
  "id": "risks",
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
        id: "k000126--video-with-gemini-veo-flow-and-the-gemini-app-the-straightforward-path-for-cartoons",
        children: "K000126 – Video with Gemini: Veo, Flow and the Gemini app (the straightforward path for cartoons)"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.blockquote, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.p, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "KNIFE"
        }), " – Knowledge In Friendly Examples\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Series:"
        }), " Systemic Thinking in IT & Digital Fabrication\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Level:"
        }), " Beginner\n", (0,jsx_runtime.jsx)(_components.strong, {
          children: "Tags:"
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
        children: "State as of 5 Dec 2026. Models, names and prices change week by week. The figures below come from third-party web sources (Sept–Nov 2026) and were not verified on Google's pages. Check them before paying."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-what-it-solves",
      children: "🎯 What it solves"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["You need to produce ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "short cartoon clips"
      }), " quickly and do not want to install Node.js or FFmpeg or deal with MCP. Gemini is the straightforward path: write a prompt (or upload an image of your character) and get a finished clip. No code or terminal needed. For the comparison with Claude see ", (0,jsx_runtime.jsx)(_components.a, {
        href: "/en/knifes/K000125-Video-with-Claude-Minicourse/",
        children: "K000125"
      }), "."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-how-it-solves-it",
      children: "🧩 How it solves it"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Here Gemini is a ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "generative model"
      }), ": image and sound are produced by the model, not by code. Google offers it through three entry points:"]
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Entry point"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "For whom"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Note"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsxs)(_components.td, {
            children: [(0,jsx_runtime.jsx)(_components.strong, {
              children: "Gemini app"
            }), " (gemini.google.com)"]
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "quick clips from a prompt"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "requires a paid Google AI plan (Plus / Pro / Ultra)"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsxs)(_components.td, {
            children: [(0,jsx_runtime.jsx)(_components.strong, {
              children: "Flow"
            }), " (Google)"]
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "several clips, scenes, character continuity"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "credits; sources report 50 free credits per day, and at peak times video may be blocked for free accounts"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.strong, {
              children: "Gemini API / Vertex AI"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "automation, applications"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "pay per second of video"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Model names keep changing."
      }), " Autumn 2026 sources say that in the app Veo 3.1 is replaced by a newer model, Gemini Omni; another source still lists Veo 3.1 in Flow and the Ultra plan. The conflict could not be resolved. Check which model the app offers you."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "indicative-figures-unverified",
      children: "Indicative figures (unverified)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Plans (US): Plus 4.99 USD, Pro 19.99 USD, Ultra 99.99 or 199.99 USD per month; each has a different Flow credit allowance [1]."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Flow credits: Veo 3.1 Lite 10, Fast 20, Quality 100 credits per clip (half for Ultra on Lite and Fast) [1][2]."
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["API, per second with audio: Veo 3.1 about 0.40 USD (720p/1080p), Fast 0.10–0.12 USD, Lite 0.05–0.08 USD [1][3]. Source [3] says the ", (0,jsx_runtime.jsx)(_components.code, {
          children: "veo-3.1-generate-preview"
        }), " model is due to shut down on 22 Oct 2026 and be replaced by Gemini Omni 1.1 Flash (about 0.10 USD/s at 720p). Verify on ai.google.dev."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-how-to-use-it",
      children: "🧪 How to use it"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Steps for a cartoon clip:"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Character:"
        }), " generate or upload an image of the main character (one reference, one style)."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Script:"
        }), " write 4–8 s scenes: what happens, camera, sound/line."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Clip prompt:"
        }), " one scene = one prompt; repeat the character and style description in each."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Cheap trial first:"
        }), " Lite/Fast first, Quality only for the final version."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Joining:"
        }), " assemble clips in an editor or with FFmpeg (Claude can write that for you)."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Check:"
        }), " diacritics in subtitles, rights, AI-content labelling."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Prompt template:"
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-text",
        children: "Style: 2D cartoon, thick outlines, flat colours, no photorealism.\nCharacter: <description, identical in every scene>\nScene (8 s): <what happens>\nCamera: <static | slow shot | ...>\nSound: <music / effects / line in Slovak>\nNo text in the image.\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "practical-tips",
      children: "Practical tips"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Character consistency"
        }), " is the weakest point of every generative model. Use the same reference and the same description."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Text in the image"
        }), " is often wrong; add subtitles during editing."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Slovak voice:"
        }), " check whether the model pronounces the line correctly; otherwise add the voice separately (e.g. ElevenLabs, see ", (0,jsx_runtime.jsx)(_components.a, {
          href: "/en/knifes/K000125-Video-with-Claude-Minicourse/",
          children: "K000125"
        }), ")."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Every attempt costs credits,"
        }), " count the discarded clips too."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "risks",
      children: "Risks"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "EU AI Act, Art. 50: label AI content, disclose deepfakes; check your specific case with a lawyer."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Do not upload internal or sensitive material to the cloud (bank, clients)."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Read Google's licence terms for commercial use before publishing."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-summary",
      children: "✅ Summary"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["For ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "cartoons and short clips"
        }), " Gemini/Flow is the shortest path: no installation, one prompt, a finished clip with sound."]
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "The cost is in credits and subscription, not in setup time."
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Weak spots: character consistency, clip length, uncertain model name and price."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "sources",
      children: "Sources"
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