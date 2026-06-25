import React from "react";
import Editor from "@monaco-editor/react";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";
import XTerminal from "./Terminal";

const ReactEditor = () => {
  const { fileName } = useParams();
  const [loading, setLoading] = React.useState(true);
  const [content, setContent] = React.useState("");
  const [editorValue, setEditorValue] = React.useState("");

  useEffect(() => {
    const getContent = async () => {
      setLoading(true);
      const response = await axios.get(
        "http://localhost:3000/api/files/content/" + fileName,
      );
      setLoading(false);

      const data = response.data;
      console.log(data);

      setContent(data.content);
    };

    getContent();
  }, [fileName]);

  const updateContent = async () => {
    console.log(editorValue);
    const response = await axios.put(
      "http://localhost:3000/api/files/content/" + fileName,
      { content: editorValue },
    );
    const data = response.data;
    console.log(data);

    setContent(data.content);
  };

  const loadLanguage = (data) => {
    const extension = data.split(".").pop().toLowerCase();

    const languageMap = {
      js: "javascript",
      jsx: "javascript",
      ts: "typescript",
      tsx: "typescript",
      json: "json",
      css: "css",
      scss: "scss",
      sass: "sass",
      html: "html",
      xml: "xml",
      md: "markdown",
      py: "python",
      java: "java",
      c: "c",
      cpp: "cpp",
      cs: "csharp",
      php: "php",
      go: "go",
      rs: "rust",
      sql: "sql",
      yaml: "yaml",
      yml: "yaml",
      sh: "shell",
      bash: "shell",
    };

    return languageMap[extension] || "plaintext";
  };

  if (loading) {
    return (
      <div className="flex h-full min-h-0 w-full items-center justify-center bg-zinc-950/75 px-4 text-sm text-zinc-400">
        Loading...
      </div>
    );
  }

  return (
    <>
      <div className="flex h-full min-h-0 w-full flex-col gap-4 bg-zinc-950/75 p-4">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/5 bg-zinc-900/85 px-4 py-3 shadow-lg shadow-black/25">
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">
              Editor
            </p>
            <h2 className="truncate text-sm font-medium text-zinc-100">
              {fileName}
            </h2>
          </div>

          <button
            type="button"
            onClick={updateContent}
            className="inline-flex shrink-0 items-center rounded-xl bg-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-white cursor-pointer disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-950/50 disabled:shadow-none"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden rounded-2xl border border-white/5 bg-zinc-900 shadow-2xl shadow-black/35">
          <Editor
            language={loadLanguage(fileName)}
            theme="vs-dark"
            options={{
              automaticLayout: true,
              minimap: {
                enabled: false,
              },
            }}
            value={content}
            onChange={(value) => setEditorValue(value)}
            height="100%"
          />
        </div>
      </div>
      <XTerminal />
    </>
  );
};

export default ReactEditor;
