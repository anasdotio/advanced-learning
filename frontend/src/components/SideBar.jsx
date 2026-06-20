import React from "react";
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";
const SideBar = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getFiles = async () => {
      setLoading(true);
      const response = await axios.get("http://localhost:3000/api/files");
      if (response.data) {
        setLoading(false);
        setFiles(response.data.files);
      }
    };

    getFiles();
  }, []);

  console.log(files);

  if (loading) {
    return (
      <div className="flex h-full min-h-0 w-full items-center justify-center px-4 text-sm text-zinc-400">
        Loading files...
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <div className="border-b border-white/5 px-4 py-5">
        <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">
          Workspace
        </p>
        <h1 className="mt-2 text-lg font-semibold text-zinc-100">Files</h1>
        <p className="mt-1 text-sm text-zinc-400">
          {files.length} item{files.length === 1 ? "" : "s"} available
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        <div className="space-y-1">
          {files.map((file) => {
            return (
              <Link
                key={file}
                to={`/content/${file}`}
                className="group flex items-center justify-between rounded-xl border border-transparent px-3 py-3 text-sm text-zinc-300 transition hover:border-white/5 hover:bg-white/5 hover:text-zinc-50"
              >
                <span className="truncate">{file}</span>
                <span className="ml-3 h-2 w-2 rounded-full bg-zinc-100/70 opacity-0 transition group-hover:opacity-100"></span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SideBar;
