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
    title: "Explicit lifecycle scopes",
    detail:
      "Group signals, timers, listeners, and views into composable scopes with deterministic LIFO teardown and type-level ownership.",
  },
  {
    icon: "reactivity",
    title: "Reactivity without proxy magic",
    detail:
      "Keep state explicit in plain TypeScript with read-only and writable signals, lazy derivations, collections, and typed events.",
  },
  {
    icon: "dom",
    title: "Native DOM views and React bridge",
    detail:
      "Build real HTML and SVG trees with scoped bindings and keyed reconciliation, or bind the same stores directly to React.",
  },
  {
    icon: "devtools",
    title: "Deterministic tracing and leak checks",
    detail:
      "Inspect scope trees and dependency graphs, record plain-text timelines, and catch leaks in tests with zero production cost.",
  },
];

export const USAGE_TABS: readonly UsageTab[] = [
  {
    id: "core",
    subpath: "embra",
    summary:
      "Runtime-agnostic scopes, lazy signals, typed events, and reactive collections that run identically across browsers, Node, and Workers.",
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

s.dispose(); // LIFO teardown of signals, watchers, timers, and listeners`,
  },
  {
    id: "dom",
    subpath: "embra/dom",
    summary:
      "Native HTML and SVG views with scoped bindings, keyed list reconciliation, and incremental enhancement for existing SSR or Web Component DOM.",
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
      "Optional React 18+ hooks and isolated <Reactive> boundaries for sharing runtime-agnostic embra stores with React trees.",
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
  // Only this boundary re-renders when doubled$ changes
  return <Reactive>{() => <span>Doubled: {doubled$.value}</span>}</Reactive>;
}`,
  },
  {
    id: "debug",
    subpath: "embra/debug",
    summary:
      "Inspect scope ownership trees and reactive graphs, record plain-text propagation timelines, and catch leaks in tests with zero production footprint.",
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
    summary: "Core reactive runtime with explicit scopes, events, and DOM views.",
    docsHref: "/embra/",
    repoHref: "https://github.com/embrajs/embra",
  },
  {
    name: "@embra/i18n",
    icon: "i18n",
    summary: "Reactive and static internationalization for Vanilla, React, and Astro.",
    docsHref: "/i18n/",
    repoHref: "https://github.com/embrajs/i18n",
  },
  {
    name: "@embra/ui",
    icon: "ui",
    summary: "Virtualized lists, split views, overlays, and semantic CSS controls.",
    docsHref: "/ui/",
    repoHref: "https://github.com/embrajs/ui",
  },
  {
    name: "@embra/stage",
    icon: "stage",
    summary: "Isolated component workbench for developing and verifying UI.",
    docsHref: "/stage/",
    repoHref: "https://github.com/embrajs/stage",
  },
  {
    name: "@embra/devtools",
    icon: "devtools",
    summary: "Visual inspector for scope trees and reactive dependency graphs.",
    repoHref: "https://github.com/embrajs/devtools",
  },
];
