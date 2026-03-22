declare module "@codemirror/language" {
    import { EditorState } from "@codemirror/state";
    import { Tree, NodeProp } from "@lezer/common";

    export function syntaxTree(state: EditorState): Tree;
    export const tokenClassNodeProp: NodeProp<string>;
}
