"use strict";
(globalThis["webpackChunkknife_preview"] = globalThis["webpackChunkknife_preview"] || []).push([[37237],{

/***/ 14740:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  assets: () => (/* binding */ assets),
  contentTitle: () => (/* binding */ contentTitle),
  "default": () => (/* binding */ MDXContent),
  frontMatter: () => (/* binding */ frontMatter),
  metadata: () => (/* reexport */ site_docs_sk_knifes_k_000125_video_s_claude_minikurz_index_md_644_namespaceObject),
  toc: () => (/* binding */ toc)
});

;// ./.docusaurus/docusaurus-plugin-content-docs/default/site-docs-sk-knifes-k-000125-video-s-claude-minikurz-index-md-644.json
const site_docs_sk_knifes_k_000125_video_s_claude_minikurz_index_md_644_namespaceObject = /*#__PURE__*/JSON.parse('{"id":"sk/knifes/K000125-Video-s-Claude-Minikurz/K000125","title":"K000125 – Tvorba videí s Claude: praktický minikurz","description":"Dve cesty tvorby videa s Claude (video ako kód vs. generatívne video), nástroje, postup, riziká a cvičenia.","source":"@site/docs/sk/knifes/K000125-Video-s-Claude-Minikurz/index.md","sourceDirName":"sk/knifes/K000125-Video-s-Claude-Minikurz","slug":"/sk/knifes/K000125-Video-s-Claude-Minikurz/","permalink":"/sk/knifes/K000125-Video-s-Claude-Minikurz/","draft":false,"unlisted":false,"tags":[{"inline":true,"label":"claude","permalink":"/doc-tags/claude"},{"inline":true,"label":"video","permalink":"/doc-tags/video"},{"inline":true,"label":"claude-code","permalink":"/doc-tags/claude-code"},{"inline":true,"label":"hyperframes","permalink":"/doc-tags/hyperframes"},{"inline":true,"label":"remotion","permalink":"/doc-tags/remotion"},{"inline":true,"label":"mcp","permalink":"/doc-tags/mcp"}],"version":"current","frontMatter":{"fm_version":"1.0.1","fm_build":"2026-12-05T09:51:55.976627+00:00","fm_version_comment":"","id":"K000125","guid":"4f7d52ef-8412-47ba-83bf-792e72287e88","dao":"knife","title":"K000125 – Tvorba videí s Claude: praktický minikurz","description":"Dve cesty tvorby videa s Claude (video ako kód vs. generatívne video), nástroje, postup, riziká a cvičenia.","author":"Roman Kazicka","authors":["Roman Kazicka"],"category":"","type":"guide","priority":"","tags":["claude","video","claude-code","hyperframes","remotion","mcp"],"locale":"sk","created":"2026-12-05 10:51","modified":"2026-12-05 10:51","status":"inProgress","privacy":"public","rights_holder_content":"Roman Kazicka","rights_holder_system":"CAA / KNIFE / LetItGrow","license":"CC-BY-NC-SA-4.0","disclaimer":"Use at your own risk. Methods provided as-is; participation is voluntary and context-aware.","copyright":"© 2025 Roman Kazicka","origin_repo":"","origin_repo_url":"","origin_commit":"","origin_branch":"","origin_system":"CAA","origin_author":"Roman Kazicka","origin_imported_from":"","origin_import_date":"","fm_reserved1":"","fm_reserved2":""},"sidebar":"tutorialSidebar","previous":{"title":"K000124 – Claude od Chatu po API: Project, Thread, Code a enterprise roly (vrátane Kernaro AI)","permalink":"/sk/knifes/K000124-Claude-Architektura-Project-Thread-Code-API/"},"next":{"title":"K000126 – Video s Gemini: Veo, Flow a Gemini app","permalink":"/sk/knifes/K000126-Video-s-Gemini-Veo-Flow/"}}');
// EXTERNAL MODULE: ./node_modules/react/jsx-runtime.js
var jsx_runtime = __webpack_require__(74848);
// EXTERNAL MODULE: ./node_modules/@mdx-js/react/lib/index.js
var lib = __webpack_require__(28453);
;// ./docs/sk/knifes/K000125-Video-s-Claude-Minikurz/index.md


const frontMatter = {
	fm_version: '1.0.1',
	fm_build: '2026-12-05T09:51:55.976627+00:00',
	fm_version_comment: '',
	id: 'K000125',
	guid: '4f7d52ef-8412-47ba-83bf-792e72287e88',
	dao: 'knife',
	title: 'K000125 – Tvorba videí s Claude: praktický minikurz',
	description: 'Dve cesty tvorby videa s Claude (video ako kód vs. generatívne video), nástroje, postup, riziká a cvičenia.',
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
const contentTitle = 'K000125 – Tvorba videí s Claude: praktický minikurz';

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
  "value": "Mapa technológií",
  "id": "mapa-technológií",
  "level": 3
}, {
  "value": "🧪 Ako to použiť (aplikácia)",
  "id": "-ako-to-použiť-aplikácia",
  "level": 2
}, {
  "value": "Modul A – claude.ai (bez inštalácie)",
  "id": "modul-a--claudeai-bez-inštalácie",
  "level": 3
}, {
  "value": "Modul B – Claude Code (video ako kód)",
  "id": "modul-b--claude-code-video-ako-kód",
  "level": 3
}, {
  "value": "Modul C – generatívne video cez MCP",
  "id": "modul-c--generatívne-video-cez-mcp",
  "level": 3
}, {
  "value": "Modul D – zvuk, titulky, strih",
  "id": "modul-d--zvuk-titulky-strih",
  "level": 3
}, {
  "value": "Pracovný postup (platí pre všetky cesty)",
  "id": "pracovný-postup-platí-pre-všetky-cesty",
  "level": 3
}, {
  "value": "Cvičenia",
  "id": "cvičenia",
  "level": 3
}, {
  "value": "Riziká a pravidlá",
  "id": "riziká-a-pravidlá",
  "level": 3
}, {
  "value": "Ako posúdiť reklamný „rýchlokurz“",
  "id": "ako-posúdiť-reklamný-rýchlokurz",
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
        id: "k000125--tvorba-videí-s-claude-praktický-minikurz",
        children: "K000125 – Tvorba videí s Claude: praktický minikurz"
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
        children: "Stav k 5. 12. 2026. Táto oblasť sa mení po týždňoch. Ceny, plány a príkazy si pred použitím over. Príkazy sú prevzaté zo zdrojov, neboli tu spustené."
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-čo-rieši-účel-cieľ",
      children: "🎯 Čo rieši (účel, cieľ)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Chceš urobiť video a premýšľaš, či na to použiť Claude. Odpoveď závisí od toho, ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "aké video"
      }), " chceš. Tento KNIFE ti dá mapu ciest, postup a riziká. Praktický záver autora: pre kreslené/cartoon videá je Claude komplikovanejší než Gemini, pozri ", (0,jsx_runtime.jsx)(_components.a, {
        href: "/sk/knifes/K000126-Video-s-Gemini-Veo-Flow/",
        children: "K000126"
      }), " a porovnanie ", (0,jsx_runtime.jsx)(_components.a, {
        href: "/sk/knifes/K000127-AI-Video-Porovnanie-Nastrojov/",
        children: "K000127"
      }), "."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-ako-to-rieši-princíp",
      children: "🧩 Ako to rieši (princíp)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Claude ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "píše video ako kód"
      }), " alebo ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "diriguje cudzí video model"
      }), ". Sú to dve rôzne remeslá."]
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {}), (0,jsx_runtime.jsx)(_components.th, {
            children: "Video ako kód"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Generatívne video"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Kto kreslí obraz"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Renderer (prehliadač, Python, FFmpeg)"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Externý AI model"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Silné v"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "text, grafy, schémy, UI, výučba"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "realistické scény, ľudia, atmosféra"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Opakovateľnosť"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "vysoká"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "nízka"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Úpravy"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "zmeníš jeden riadok"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "nový pokus"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Platíš za"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "plán Claude, prípadne licenciu nástroja"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "navyše kredity dodávateľa"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "mapa-technológií",
      children: "Mapa technológií"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Cesta"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Nástroj"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Kde"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Podmienka"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Vhodné na"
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
            children: "krátke explainery, animované grafy"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "A"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "HyperFrames konektor"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "claude.ai"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "pripojenie konektora"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "motion grafika bez inštalácie"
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
            children: "HTML/CSS videá"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "B"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Remotion"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Claude Code"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Node.js, licencia podľa veľkosti firmy"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "šablóny, série videí"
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
            children: "matematika, algoritmy"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "C"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "HeyGen / Runway / Higgsfield (MCP)"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "claude.ai aj Claude Code"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "účet a kredity"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "avatary, generatívne klipy"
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
            children: "strih, zvuk, titulky"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-ako-to-použiť-aplikácia",
      children: "🧪 Ako to použiť (aplikácia)"
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "modul-a--claudeai-bez-inštalácie",
      children: "Modul A – claude.ai (bez inštalácie)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Claude Motion:"
        }), " beta na plánoch Team a Enterprise; na Enterprise ju musí zapnúť owner [1]. Free, Pro, Max a Ultra ju podľa cenníka nemajú [2]. Animuje text, grafy, tvary a obrázky kódom; nevytvára realistické zábery ani ľudí. Export je MP4 [1]. Postup: Output → Motion → napíš publikum, miesto prehrávania, dĺžku a prilož podklady."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "HyperFrames konektor:"
        }), " je v adresári konektorov Claude; tvorí animované slidy, explainery a motion grafiku z HTML [3]. Podmienky účtu a cenu stránka neuvádza – over pred pripojením."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Spúšťanie kódu v chate:"
        }), " ak máš prostredie na spúšťanie kódu, Claude môže poskladať jednoduché MP4 skriptom a FFmpeg (predpoklad, over vo svojom nastavení)."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "modul-b--claude-code-video-ako-kód",
      children: "Modul B – Claude Code (video ako kód)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "HyperFrames"
      }), " – open source (Apache 2.0), renderuje HTML na MP4; vyžaduje Node.js 22+ a FFmpeg [4]."]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-bash",
        children: "claude plugin marketplace add heygen-com/hyperframes\nclaude plugin install hyperframes@hyperframes\n\nnpx hyperframes init my-video\ncd my-video\nnpx hyperframes preview\nnpx hyperframes render\n"
      })
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Remotion"
      }), " – videá v Reacte, oficiálny postup [5]:"]
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-bash",
        children: "npx create-video@latest --yes --blank my-video\ncd my-video\nnpx remotion skills add\nnpm run dev\n# v druhom termináli, v tom istom priečinku:\nclaude\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Licencia: zadarmo pre jednotlivca, organizáciu do 3 ľudí a neziskovku [6]. Väčšie firmy potrebujú firemnú licenciu; pre tvorcov od 25 USD za miesto mesačne, pre automatizáciu 0,01 USD za render s minimom 100 USD mesačne [7]."
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: [(0,jsx_runtime.jsx)(_components.strong, {
        children: "Manim"
      }), " – Pythonová knižnica na matematické a výučbové animácie (MIT) [8]. Pre Claude Code existujú komunitné skills a pluginy [9]; sú od tretích strán, pred inštaláciou si prečítaj ich obsah."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "modul-c--generatívne-video-cez-mcp",
      children: "Modul C – generatívne video cez MCP"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "Služba"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Pripojenie"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Poznámka"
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
            children: "podľa dodávateľa 10 s klip Seedance 2.5: 70 kreditov (720p), 160 (1080p) [10]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "HeyGen"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: (0,jsx_runtime.jsx)(_components.code, {
              children: "https://mcp.heygen.com/mcp/v1/"
            })
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "avatary; údaj z porovnania tretej strany [11]"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "Runway"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Runway MCP"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "k novembru 2026 uvádzaný v pláne Pro [12]"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "V claude.ai: pridať vlastný konektor, vložiť URL, prihlásiť sa. V Claude Code [12]:"
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-bash",
        children: "claude mcp add --transport http higgsfield https://mcp.higgsfield.ai/mcp\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "modul-d--zvuk-titulky-strih",
      children: "Modul D – zvuk, titulky, strih"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Hlas po slovensky:"
        }), " ElevenLabs uvádza slovenčinu napr. v modeli Multilingual v2 [13]."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Strih a spájanie:"
        }), " FFmpeg; príkazy ti Claude napíše a v Claude Code aj spustí."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Titulky:"
        }), " ulož ako ", (0,jsx_runtime.jsx)(_components.code, {
          children: ".srt"
        }), " vedľa videa; ľahšie sa opravujú ako vypálené."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "pracovný-postup-platí-pre-všetky-cesty",
      children: "Pracovný postup (platí pre všetky cesty)"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ol, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Brief:"
        }), " publikum, cieľ, dĺžka, formát (16:9 / 9:16)."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Scenár:"
        }), " tabuľka scén – čas, obraz, text, hlas."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Náhľad:"
        }), " 3–4 statické snímky najplnších momentov."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Render:"
        }), " až po schválení náhľadu."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Kontrola:"
        }), " čitateľnosť na mobile, diakritika, fakty, práva k hudbe a obrázkom."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Verzovanie:"
        }), " scenár ", (0,jsx_runtime.jsx)(_components.code, {
          children: ".md"
        }), ", zdrojový kód a assety do Gitu."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Šablóna promptu:"
    }), "\n", (0,jsx_runtime.jsx)(_components.pre, {
      children: (0,jsx_runtime.jsx)(_components.code, {
        className: "language-text",
        children: "Vytvor video.\nPublikum: <kto>\nCieľ: po zhliadnutí divák <čo vie / urobí>\nDĺžka: <s>   Formát: <16:9 | 9:16>\nNástroj: <HyperFrames | Remotion | Manim | Motion>\nPodklady: <súbory>\nŠtýl: <farby, písmo, tempo>\nNajprv mi daj scenár po scénach a 3 náhľadové snímky.\nRenderuj až po mojom schválení. Nevymýšľaj čísla ani citáty.\n"
      })
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "cvičenia",
      children: "Cvičenia"
    }), "\n", (0,jsx_runtime.jsxs)(_components.table, {
      children: [(0,jsx_runtime.jsx)(_components.thead, {
        children: (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.th, {
            children: "#"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Úloha"
          }), (0,jsx_runtime.jsx)(_components.th, {
            children: "Hotovo, keď"
          })]
        })
      }), (0,jsx_runtime.jsxs)(_components.tbody, {
        children: [(0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "1"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "20 s titulkové video: 3 vety, 1 schéma"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "MP4 sa prehrá, diakritika sedí"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "2"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "Animovaný graf z vlastného CSV"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "čísla súhlasia so zdrojom"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "3"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "60 s explainer „systemické vs. systematické myslenie“ so slovenským hlasom"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "obraz a hlas sú synchrónne"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "4"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "To isté video v 9:16"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "text nie je orezaný"
          })]
        }), (0,jsx_runtime.jsxs)(_components.tr, {
          children: [(0,jsx_runtime.jsx)(_components.td, {
            children: "5"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "1 generatívny klip ako intro"
          }), (0,jsx_runtime.jsx)(_components.td, {
            children: "vieš cenu jedného pokusu"
          })]
        })]
      })]
    }), "\n", (0,jsx_runtime.jsxs)(_components.p, {
      children: ["Odporúčané poradie: ", (0,jsx_runtime.jsx)(_components.strong, {
        children: "HyperFrames → hlas a titulky → až potom platené generatívne modely."
      }), " Remotion vyber, ak už robíš v Reacte alebo potrebuješ veľké série zo šablón."]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "riziká-a-pravidlá",
      children: "Riziká a pravidlá"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "EU AI Act, čl. 50:"
        }), " transparentnosť platí od 2. 8. 2026; kto zverejňuje deepfake, musí to priznať [14]. Konkrétny prípad over s právnikom."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Banka / regulované prostredie:"
        }), " cloudové konektory posielajú podklady tretej strane. Bez klasifikácie dát a schválenia dodávateľa tam interné materiály nedávaj (odporúčanie)."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Licencie:"
        }), " over Remotion, hudbu, fonty, hlasy a obrázky."]
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: [(0,jsx_runtime.jsx)(_components.strong, {
          children: "Cudzie skills a pluginy:"
        }), " je to cudzí kód a cudzie inštrukcie; najprv ich skontroluj."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h3, {
      id: "ako-posúdiť-reklamný-rýchlokurz",
      children: "Ako posúdiť reklamný „rýchlokurz“"
    }), "\n", (0,jsx_runtime.jsx)(_components.p, {
      children: "Pred platbou si vypýtaj odpovede: ktorý nástroj učí a je to kód alebo generatívne video? Koľko stojí minúta hotového videa vrátane zahodených pokusov? Aké plány a kredity musím mať navyše? Z ktorého mesiaca sú lekcie? Vidím celé ukážkové video, nielen zostrih? Rieši licencie a označovanie AI obsahu?"
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "-hodnota--zhrnutie",
      children: "✅ Hodnota / Zhrnutie"
    }), "\n", (0,jsx_runtime.jsxs)(_components.ul, {
      children: ["\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Claude je silný, keď video ", (0,jsx_runtime.jsx)(_components.strong, {
          children: "vieš zapísať ako kód"
        }), " (texty, grafy, schémy, výučba) a chceš opakovateľnosť a verzovanie v Gite."]
      }), "\n", (0,jsx_runtime.jsx)(_components.li, {
        children: "Na kreslené postavičky a realistické scény Claude sám video nekreslí; len diriguje cudzí model a platíš kredity navyše."
      }), "\n", (0,jsx_runtime.jsxs)(_components.li, {
        children: ["Cena za vstup je vyššia (Node.js, FFmpeg, terminál), pozri alternatívu v ", (0,jsx_runtime.jsx)(_components.a, {
          href: "/sk/knifes/K000126-Video-s-Gemini-Veo-Flow/",
          children: "K000126"
        }), "."]
      }), "\n"]
    }), "\n", (0,jsx_runtime.jsx)(_components.h2, {
      id: "zdroje",
      children: "Zdroje"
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


/***/ })

}]);