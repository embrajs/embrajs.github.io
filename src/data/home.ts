import type { BrandIconName } from "./icons";

export interface OverviewItem {
  readonly icon: BrandIconName;
  readonly title: string;
  readonly detail: string;
}

export interface UsageTab {
  readonly id: string;
  readonly subpath: string;
  readonly summary: string;
  readonly lang: "ts" | "tsx";
  readonly docsHref: string;
  readonly code: string;
}

export interface EcosystemPackage {
  readonly name: string;
  readonly icon: BrandIconName;
  readonly summary: string;
  readonly docsHref?: string;
  readonly repoHref: string;
}

export const OVERVIEW_ITEMS: readonly OverviewItem[] = [
  {
    icon: "disposable",
    title: "Predictable cleanup with scopes",
    detail:
      "Tie timers, listeners, signals, and views to a scope so everything cleans up together when a screen or task finishes.",
  },
  {
    icon: "reactivity",
    title: "Explicit signals and events",
    detail:
      "Update only what changed with signals and typed events. Every dependency stays visible in code, with no hidden proxies.",
  },
  {
    icon: "dom",
    title: "Direct DOM views and React support",
    detail:
      "Build real HTML and SVG directly without a virtual DOM, or use the same state in React with hooks.",
  },
  {
    icon: "devtools",
    title: "Built-in tracing and leak checks",
    detail:
      "Trace state updates in readable plain text and catch leaks automatically in tests, with zero overhead in production.",
  },
];

export const USAGE_TABS: readonly UsageTab[] = [
  {
    id: "core",
    subpath: "embra",
    summary:
      "Write state, events, and cleanup once, and run the same code across browsers, Node, and Workers.",
    lang: "ts",
    docsHref: "/embra/modules/index.html",
    code: `import { batch, derived, emitter, remit, scope, timeout, watch, writable } from "embra";

const s = scope();
const first$ = s.use(writable("Ada"));
const last$ = s.use(writable("Lovelace"));
const full$ = derived([first$, last$], (f, l) => \`\${f} \${l}\`);

s.use(watch(() => console.log(full$.value)));
s.use(timeout(() => first$.set("Grace"), 1000));

const bus = s.use(emitter<{ message: string }>());
remit(bus, "message", (emit, ctx) => {
  const onMsg = (ev: MessageEvent) => emit(String(ev.data));
  window.addEventListener("message", onMsg, { signal: ctx.signal });
});

batch(() => {
  first$.set("Grace");
  last$.set("Hopper");
});

s.dispose(); // Cleans up signals, watchers, timers, and listeners in reverse order`,
  },
  {
    id: "dom",
    subpath: "embra/dom",
    summary:
      "Build HTML and SVG views that update the DOM directly, or enhance existing SSR pages and Web Components.",
    lang: "ts",
    docsHref: "/embra/modules/dom.html",
    code: `import { derived, writable } from "embra";
import { bindValue, each, mount, view, when } from "embra/dom";

interface Task {
  id: number;
  title: string;
}

function TaskList(initial: Task[]) {
  return view((s) => {
    const query$ = s.use(writable(""));
    const tasks$ = s.use(writable(initial));
    const visible$ = derived([tasks$, query$], (items, q) =>
      items.filter((t) => t.title.toLowerCase().includes(q.toLowerCase())),
    );

    return s.h(
      "section",
      s.h("input", {
        type: "search",
        placeholder: "Filter tasks",
        setup: (node, owner) => owner.use(bindValue(node, query$)),
      }),
      s.h(
        "ul",
        s.h(each(visible$, (t) => t.id, (row, item$) =>
          row.h("li", derived(item$, (t) => t.title)),
        )),
      ),
      s.h(when(derived(query$, (q) => q || null), (b, q$) => b.h("p", "Filter: ", q$))),
    );
  });
}

const unmount = mount(document.body, TaskList([{ id: 1, title: "Ship embra" }]));`,
  },
  {
    id: "react",
    subpath: "embra/react",
    summary:
      "Use signals directly in React 18+ with hooks, or wrap JSX in <Reactive> to re-render only what changed.",
    lang: "tsx",
    docsHref: "/embra/modules/react.html",
    code: `import { derived, writable } from "embra";
import { Reactive, useValue } from "embra/react";

const count$ = writable(0);
const doubled$ = derived(count$, (n) => n * 2);

export function Counter() {
  const count = useValue(count$);
  return <button onClick={() => count$.update((n) => n + 1)}>Count: {count}</button>;
}

export function IsolatedReadout() {
  // Only this part re-renders when doubled$ changes
  return <Reactive>{() => <span>Doubled: {doubled$.value}</span>}</Reactive>;
}`,
  },
  {
    id: "debug",
    subpath: "embra/debug",
    summary:
      "Inspect active scopes, record readable update traces, and catch resource leaks directly in tests.",
    lang: "ts",
    docsHref: "/embra/modules/debug.html",
    code: `import { derived, flush, scope, writable } from "embra";
import { formatTree, record, trackLeaks } from "embra/debug";

const report = trackLeaks(() => {
  const s = scope({ name: "Demo" });
  const a$ = s.use(writable(1, { name: "a" }));
  const b$ = derived(a$, (n) => n * 2, { name: "b" });

  const trace = record(() => {
    a$.set(2);
    flush();
  });

  console.log(formatTree(s));
  console.log(trace.text);
  s.dispose();
});

console.log(report.total, report.text); // 0, "No leaks."`,
  },
];

export const ECOSYSTEM_PACKAGES: readonly EcosystemPackage[] = [
  {
    name: "embra",
    icon: "embra",
    summary: "Core reactive state, scoped cleanup, DOM views, and React hooks.",
    docsHref: "/embra/",
    repoHref: "https://github.com/embrajs/embra",
  },
  {
    name: "@embra/i18n",
    icon: "i18n",
    summary: "Live or static translations for JavaScript, React, and Astro.",
    docsHref: "/i18n/",
    repoHref: "https://github.com/embrajs/i18n",
  },
  {
    name: "@embra/ui",
    icon: "ui",
    summary: "Virtual lists, split layouts, overlays, and UI primitives for complex interfaces.",
    docsHref: "/ui/",
    repoHref: "https://github.com/embrajs/ui",
  },
  {
    name: "@embra/stage",
    icon: "stage",
    summary: "Isolated workbench for building, previewing, and verifying UI components.",
    docsHref: "/stage/",
    repoHref: "https://github.com/embrajs/stage",
  },
  {
    name: "@embra/devtools",
    icon: "devtools",
    summary: "Visual inspector for live scopes, signals, and state dependencies.",
    repoHref: "https://github.com/embrajs/devtools",
  },
];
