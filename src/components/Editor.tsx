import { useEffect, useLayoutEffect, useRef } from "react";
import { basicSetup, EditorView } from "codemirror";
import { indentWithTab } from "@codemirror/commands";
import { Compartment, EditorState } from "@codemirror/state";
import { keymap } from "@codemirror/view";
import { HighlightStyle, indentUnit, syntaxHighlighting } from "@codemirror/language";
import { tags as t } from "@lezer/highlight";
import type { Lang } from "../runners/types.ts";

/** Language support loads on demand, so a Python visit never downloads the SQL grammar. */
const LANGUAGE = {
  python: () => import("@codemirror/lang-python").then((m) => m.python()),
  javascript: () => import("@codemirror/lang-javascript").then((m) => m.javascript()),
  typescript: () => import("@codemirror/lang-javascript").then((m) => m.javascript({ typescript: true })),
  sql: () => import("@codemirror/lang-sql").then((m) => m.sql()),
};

interface Props {
  value: string;
  lang: Lang;
  label: string;
  readOnly?: boolean;
  onChange?: (value: string) => void;
  onRun?: () => void;
}

// Colours chosen to clear 7:1 contrast on the editor background.
const theme = EditorView.theme(
  {
    "&": { fontSize: "14px", backgroundColor: "var(--color-code)", color: "var(--color-code-text)" },
    ".cm-content": { fontFamily: "var(--font-mono)", caretColor: "#f8fafc" },
    ".cm-cursor": { borderLeftColor: "#f8fafc" },
    ".cm-gutters": { backgroundColor: "transparent", border: "none", color: "#bdbdbd" },
    ".cm-activeLine, .cm-activeLineGutter": { backgroundColor: "var(--color-code-line)" },
    "&.cm-focused .cm-selectionBackground, .cm-selectionBackground": { backgroundColor: "#474747" },
    ".cm-matchingBracket": { backgroundColor: "#3a3a3a", outline: "1px solid #9c9c9c", color: "inherit" },
    "&.cm-focused": { outline: "none" },
  },
  { dark: true },
);

const highlight = HighlightStyle.define([
  { tag: [t.keyword, t.operatorKeyword, t.modifier], color: "#d8b4fe" },
  { tag: [t.string, t.special(t.string), t.regexp], color: "#86efac" },
  { tag: [t.number, t.bool, t.null, t.atom], color: "#fdba74" },
  { tag: [t.function(t.variableName), t.function(t.propertyName), t.definition(t.function(t.variableName))], color: "#93c5fd" },
  { tag: [t.typeName, t.className, t.namespace], color: "#fcd34d" },
  { tag: [t.comment, t.lineComment, t.blockComment], color: "#c4c4c4", fontStyle: "italic" },
  { tag: [t.propertyName, t.attributeName], color: "#f9a8d4" },
]);

/**
 * CodeMirror, rebuilt when the file or language changes.
 * Ctrl/Cmd+Enter and Ctrl/Cmd+S run. Tab indents and Shift+Tab outdents; Escape then Tab leaves the editor.
 */
export default function Editor({ value, lang, label, readOnly, onChange, onRun }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const handlers = useRef({ onChange, onRun });
  useLayoutEffect(() => {
    handlers.current = { onChange, onRun };
  });

  useEffect(() => {
    const runCode = () => (handlers.current.onRun?.(), true);
    const language = new Compartment();
    const view = new EditorView({
      parent: host.current!,
      state: EditorState.create({
        doc: value,
        extensions: [
          // Mod is Cmd on a Mac, so Ctrl is bound as well: the hint under the editor says Ctrl on every system.
          keymap.of([
            ...["Mod-Enter", "Ctrl-Enter", "Mod-s", "Ctrl-s"].map((key) => ({ key, run: runCode, preventDefault: true })),
            indentWithTab,
          ]),
          basicSetup,
          theme,
          syntaxHighlighting(highlight),
          language.of([]),
          // Matches the starter files: Python uses 4 spaces, the others 2. A mix breaks Python.
          indentUnit.of(lang === "python" ? "    " : "  "),
          EditorState.readOnly.of(!!readOnly),
          // Not editable means no phone keyboard pops up over read-only code; tabindex keeps it reachable by keyboard.
          EditorView.editable.of(!readOnly),
          EditorView.contentAttributes.of(readOnly ? { "aria-label": label, tabindex: "0" } : { "aria-label": label }),
          EditorView.updateListener.of((u) => {
            if (u.docChanged) handlers.current.onChange?.(u.state.doc.toString());
          }),
        ],
      }),
    });
    LANGUAGE[lang]().then((support) => view.dispatch({ effects: language.reconfigure(support) }));
    return () => view.destroy();
    // The editor owns its text once created; a new `key` from the parent starts a fresh one.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, readOnly, label]);

  return <div ref={host} className="min-h-40 overflow-hidden rounded-lg bg-code text-left" />;
}
