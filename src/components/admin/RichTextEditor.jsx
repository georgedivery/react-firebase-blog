import { useEffect, useRef } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";

const toolbarOptions = [
  [{ header: [1, 2, 3, false] }],
  ["bold", "italic", "underline"],
  [{ list: "ordered" }, { list: "bullet" }],
  ["link", "blockquote"],
  ["clean"],
];

function RichTextEditor({ value, onChange, placeholder }) {
  const editorElementRef = useRef(null);
  const quillInstanceRef = useRef(null);

  useEffect(() => {
    if (!editorElementRef.current || quillInstanceRef.current) {
      return;
    }

    const quill = new Quill(editorElementRef.current, {
      theme: "snow",
      placeholder,
      modules: {
        toolbar: toolbarOptions,
      },
    });

    quill.on("text-change", () => {
      onChange(quill.root.innerHTML);
    });

    quillInstanceRef.current = quill;
  }, [onChange, placeholder]);

  useEffect(() => {
    const quill = quillInstanceRef.current;

    if (!quill) {
      return;
    }

    const currentValue = quill.root.innerHTML;
    const nextValue = value || "";

    if (currentValue === nextValue) {
      return;
    }

    if (!nextValue) {
      quill.setText("");
      return;
    }

    quill.root.innerHTML = nextValue;
  }, [value]);

  return (
    <div className="rich-text-editor">
      <div ref={editorElementRef} />
    </div>
  );
}

export default RichTextEditor;
