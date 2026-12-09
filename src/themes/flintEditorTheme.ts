import { EditorView } from "@codemirror/view";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { tags } from "@lezer/highlight";

const flintTheme = EditorView.theme({
  "&": {
    backgroundColor: "#1e1e1e",
    color: "#f4f4f5",
    fontSize: "13px",
    height: "100%",
  },

  "&.cm-focused": {
    outline: "none",
  },

  ".cm-scroller": {
    backgroundColor: "#1e1e1e",
    fontFamily: "monospace",
  },

  ".cm-content": {
    backgroundColor: "#1e1e1e",
    caretColor: "#f97316",
  },

  ".cm-gutters": {
    backgroundColor: "#1e1e1e",
    color: "#71717a",
    border: "none",
  },

  ".cm-activeLine": {
    backgroundColor: "transparent",
  },

  ".cm-activeLineGutter": {
    backgroundColor: "transparent",
  },

  ".cm-cursor": {
    borderLeftColor: "#f97316",
  },

  ".cm-selectionBackground": {
    backgroundColor: "#3f3f46",
  },

  "&.cm-focused .cm-selectionBackground": {
    backgroundColor: "#3f3f46",
  },

  ".cm-foldGutter": {
    color: "#71717a",
  },

  
});

const flintHighlight = HighlightStyle.define([
  { tag: tags.propertyName, color: "#9cdcfe" },
  { tag: tags.string, color: "#ce9178" },
  { tag: tags.number, color: "#b5cea8" },
  { tag: tags.bool, color: "#569cd6" },
  { tag: tags.null, color: "#569cd6" },
  { tag: tags.punctuation, color: "#d4d4d8" },
]);

export const flintEditorTheme = [
  flintTheme,
  syntaxHighlighting(flintHighlight),
];
