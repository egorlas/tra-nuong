// icons.jsx — minimal consistent thin-line icons → window.Icon
function Icon({ name, size = 24, stroke = 1.6, className = "" }) {
  const p = {
    width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: stroke, strokeLinecap: "round",
    strokeLinejoin: "round", className, "aria-hidden": true,
  };
  switch (name) {
    case "taste": // tongue / drop of taste
      return (<svg {...p}><path d="M12 3c4 3 6 6 6 9a6 6 0 0 1-12 0c0-3 2-6 6-9Z"/><path d="M9.5 13c.6 1.4 2 2.2 3.4 1.8"/></svg>);
    case "scent": // rising aroma
      return (<svg {...p}><path d="M8 21h8"/><path d="M9 17c-1.5-1 .5-3-1-4.5M14 17c1.5-1-.5-3 1-4.5"/><path d="M12 17c-2-1.3.7-3.3-1-5"/><circle cx="12" cy="5" r="1.4"/></svg>);
    case "body": // concentric weight
      return (<svg {...p}><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.4"/></svg>);
    case "rhythm": // waves / cadence
      return (<svg {...p}><path d="M3 14c2-3 3.5-3 5.5 0s3.5 3 5.5 0 3.5-3 5.5 0"/><path d="M3 9c2-3 3.5-3 5.5 0s3.5 3 5.5 0 3.5-3 5.5 0"/></svg>);
    case "context": // window / place
      return (<svg {...p}><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h16M12 4v16"/></svg>);
    case "spark":
      return (<svg {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/><circle cx="12" cy="12" r="2.4"/></svg>);
    case "note":
      return (<svg {...p}><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h5"/></svg>);
    case "map":
      return (<svg {...p}><path d="m9 4 6 2 5-2v14l-5 2-6-2-5 2V6z"/><path d="M9 4v14M15 6v14"/></svg>);
    case "sprout":
      return (<svg {...p}><path d="M12 20v-7"/><path d="M12 13c0-3-2-5-5-5 0 3 2 5 5 5Z"/><path d="M12 11c0-2.5 2-4.5 5-4.5C17 9 15 11 12 11Z"/></svg>);
    case "blossom":
      return (<svg {...p}><circle cx="12" cy="12" r="2.2"/><path d="M12 4c1.6 1.2 1.6 4.6 0 5.8-1.6-1.2-1.6-4.6 0-5.8ZM20 12c-1.2 1.6-4.6 1.6-5.8 0 1.2-1.6 4.6-1.6 5.8 0ZM12 20c-1.6-1.2-1.6-4.6 0-5.8 1.6 1.2 1.6 4.6 0 5.8ZM4 12c1.2-1.6 4.6-1.6 5.8 0-1.2 1.6-4.6 1.6-5.8 0Z"/></svg>);
    case "brew": // teapot
      return (<svg {...p}><path d="M5 11h11a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Z"/><path d="M16 12c2.5 0 3-3 1.5-3.5"/><path d="M8 11c0-1.2 1-2 2.5-2s2.5.8 2.5 2"/><path d="M8 15v2M13 15v2"/></svg>);
    case "compare":
      return (<svg {...p}><path d="M7 7H4v10h3zM20 7h-3v10h3z"/><path d="M12 4v16"/><path d="M10 9l2-2 2 2M10 15l2 2 2-2"/></svg>);
    case "leaf":
      return (<svg {...p}><path d="M5 19c0-8 6-13 14-13 0 8-6 13-14 13Z"/><path d="M5 19C9 14 13 11 16 10"/></svg>);
    case "cup":
      return (<svg {...p}><path d="M5 9h12v4a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 5c0-1 .8-1.5.8-2.5M12 5c0-1 .8-1.5.8-2.5"/></svg>);
    case "lotus":
      return (<svg {...p}><path d="M12 20c-4 0-7-2.5-7-5 1.8 0 3.3.6 4.4 1.6"/><path d="M12 20c4 0 7-2.5 7-5-1.8 0-3.3.6-4.4 1.6"/><path d="M12 20c-2.3-1.2-3.6-3.4-3.6-5.8 1.5.4 2.7 1.4 3.6 2.7.9-1.3 2.1-2.3 3.6-2.7 0 2.4-1.3 4.6-3.6 5.8Z"/><path d="M12 17c-1-1.4-1.4-3.2-1-5 .8.6 1.4 1.5 1 .9.4-.6 .2-.3 1-.9.4 1.8 0 3.6-1 5"/></svg>);
    case "check":
      return (<svg {...p}><path d="m5 12.5 4.5 4.5L19 7"/></svg>);
    case "plus":
      return (<svg {...p}><path d="M12 5v14M5 12h14"/></svg>);
    case "arrow":
      return (<svg {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>);
    case "send":
      return (<svg {...p}><path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/></svg>);
    case "shield":
      return (<svg {...p}><path d="M12 3 5 6v5c0 4 3 7 7 9 4-2 7-5 7-9V6z"/><path d="m9 11.5 2 2 4-4"/></svg>);
    case "menu":
      return (<svg {...p}><path d="M4 7h16M4 12h16M4 17h16"/></svg>);
    case "close":
      return (<svg {...p}><path d="M6 6l12 12M18 6 6 18"/></svg>);
    case "warn":
      return (<svg {...p}><path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17h.01"/></svg>);
    case "clock": // time of day
      return (<svg {...p}><circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/></svg>);
    case "tea-bud":
      return (<svg {...p}><path d="M12 21c-1-5-1-9 0-13"/><path d="M12 8c-1.2-2.4-3.6-3.6-6-3.4.2 2.6 1.8 4.8 4.2 5.6"/><path d="M12 11c1-2.6 3.4-4 6-3.8-.2 2.8-2 5-4.6 5.6"/></svg>);
    default:
      return (<svg {...p}><circle cx="12" cy="12" r="8"/></svg>);
  }
}
window.Icon = Icon;
