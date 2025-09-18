import { useEditor, EditorContent, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import "./RichTextEditor.css";

import { FaBold } from "react-icons/fa";
import { FaItalic } from "react-icons/fa";
import { FaStrikethrough } from "react-icons/fa";
import { FaCode } from "react-icons/fa";

import { FaParagraph } from "react-icons/fa";
import { LuHeading1 } from "react-icons/lu";
import { LuHeading2 } from "react-icons/lu";
import { LuHeading3 } from "react-icons/lu";
import { LuHeading4 } from "react-icons/lu";
import { LuHeading5 } from "react-icons/lu";
import { LuHeading6 } from "react-icons/lu";

import { MdFormatListBulleted } from "react-icons/md";
import { RiCodeBlock } from "react-icons/ri";
import { FaUndo } from "react-icons/fa";
import { FaRedo } from "react-icons/fa";

import { FaAlignLeft } from "react-icons/fa";
import { FaAlignCenter } from "react-icons/fa";
import { FaAlignRight } from "react-icons/fa";
import { FaAlignJustify } from "react-icons/fa";


const MenuBar = ({ editor }) => {
  const editorState = useEditorState({
    editor,
    selector: (state) => ({
      isBold: state.editor.isActive("bold"),
      isItalic: state.editor.isActive("italic"),
      isStrike: state.editor.isActive("strike"),
      isCode: state.editor.isActive("code"),
      isParagraph: state.editor.isActive("paragraph"),
      isH1: state.editor.isActive("heading", { level: 1 }),
      isH2: state.editor.isActive("heading", { level: 2 }),
      isH3: state.editor.isActive("heading", { level: 3 }),
      isH4: state.editor.isActive("heading", { level: 4 }),
      isH5: state.editor.isActive("heading", { level: 5 }),
      isH6: state.editor.isActive("heading", { level: 6 }),
      isBulletList: state.editor.isActive("bulletList"),
      isCodeBlock: state.editor.isActive("codeBlock"),
      isAlignLeft: state.editor.isActive({ textAlign: "left" }),
      isAlignCenter: state.editor.isActive({ textAlign: "center" }),
      isAlignRight: state.editor.isActive({ textAlign: "right" }),
      isAlignJustify: state.editor.isActive({ textAlign: "justify" }),
      canUndo: state.editor.can().undo(),
      canRedo: state.editor.can().redo(),
    }),
  });

  if (!editor) {
    return null;
  }
return (
    <div className="menu-bar">
        <div className="button-group">
            <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={`menu-btn ${editorState.isBold ? "is-active" : ""}`}><FaBold/></button>
            <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={`menu-btn ${editorState.isItalic ? "is-active" : ""}`}><FaItalic/></button>
            <button type="button" onClick={() => editor.chain().focus().toggleStrike().run()} className={`menu-btn ${editorState.isStrike ? "is-active" : ""}`}><FaStrikethrough/></button>
            <button type="button" onClick={() => editor.chain().focus().toggleCode().run()} className={`menu-btn ${editorState.isCode ? "is-active" : ""}`}><FaCode/></button>
        </div>

        <div className="button-group">
            <button type="button" onClick={() => editor.chain().focus().setParagraph().run()} className={`menu-btn ${editorState.isParagraph ? "is-active" : ""}`}><FaParagraph/></button>
            <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} className={`menu-btn ${editorState.isH1 ? "is-active" : ""}`}><LuHeading1/></button>
            <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={`menu-btn ${editorState.isH2 ? "is-active" : ""}`}><LuHeading2/></button>
            <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={`menu-btn ${editorState.isH3 ? "is-active" : ""}`}><LuHeading3/></button>
            <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()} className={`menu-btn ${editorState.isH4 ? "is-active" : ""}`}><LuHeading4/></button>
            <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 5 }).run()} className={`menu-btn ${editorState.isH5 ? "is-active" : ""}`}><LuHeading5/></button>
            <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 6 }).run()} className={`menu-btn ${editorState.isH6 ? "is-active" : ""}`}><LuHeading6/></button>
            <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={`menu-btn ${editorState.isBulletList ? "is-active" : ""}`}><MdFormatListBulleted/></button>
            <button type="button" onClick={() => editor.chain().focus().toggleCodeBlock().run()} className={`menu-btn ${editorState.isCodeBlock ? "is-active" : ""}`}><RiCodeBlock/></button>
        </div>
        <div className="button-group">
            <button type="button" onClick={() => editor.chain().focus().setTextAlign("left").run()} className={`menu-btn ${editorState.isAlignLeft ? "is-active" : ""}`}><FaAlignLeft/></button>
            <button type="button" onClick={() => editor.chain().focus().setTextAlign("center").run()} className={`menu-btn ${editorState.isAlignCenter ? "is-active" : ""}`}><FaAlignCenter/></button>
            <button type="button" onClick={() => editor.chain().focus().setTextAlign("right").run()} className={`menu-btn ${editorState.isAlignRight ? "is-active" : ""}`}><FaAlignRight/></button>
            <button type="button" onClick={() => editor.chain().focus().setTextAlign("justify").run()} className={`menu-btn ${editorState.isAlignJustify ? "is-active" : ""}`}><FaAlignJustify/></button>
        </div>
        <div className="button-group">
            <button type="button" onClick={() => editor.chain().focus().undo().run()} disabled={!editorState.canUndo} className={`menu-btn`}><FaUndo/></button>
            <button type="button" onClick={() => editor.chain().focus().redo().run()} disabled={!editorState.canRedo} className={`menu-btn`}><FaRedo/></button>
        </div>
    </div>
  );
};

const RichTextEditor = ({ content, setContent }) => {
  const editor = useEditor({
    extensions: [StarterKit,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      })
    ],
    content: content,
    onUpdate: ({ editor }) => {
      setContent(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: "prose-mirror-editor",
      },
    },
  });

  return (
    <div className="text-editor">
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
};

export default RichTextEditor;
