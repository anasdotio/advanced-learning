import { useEffect, useRef } from "react";
import { Terminal } from "@xterm/xterm";
import { FitAddon } from "xterm-addon-fit";

import "xterm/css/xterm.css";
import { socket } from "../socket";

export default function XTerminal() {
  const terminalRef = useRef(null);

  useEffect(() => {
    const terminal = new Terminal({
      cursorBlink: true,
      fontSize: 14,
      theme: {
        background: "#0f172a",
        foreground: "#f8fafc",
        cursor: "#3b82f6",
      },
    });

    const fitAddon = new FitAddon();

    terminal.loadAddon(fitAddon);
    terminal.open(terminalRef.current);

    const fitTerminal = () => {
      if (!terminalRef.current) {
        return;
      }

      const { offsetWidth, offsetHeight } = terminalRef.current;

      if (!offsetWidth || !offsetHeight) {
        return;
      }

      try {
        fitAddon.fit();
      } catch {
        // Ignore layout timing issues and retry on the next resize.
      }
    };

    const initialFitId = window.requestAnimationFrame(fitTerminal);

    terminal.writeln("Terminal");
    terminal.writeln("");
    terminal.write("$ ");

    let command = "";

    terminal.onData((data) => {
      switch (data) {
        case "\r": // Enter
          terminal.writeln("");
          terminal.writeln(`Command: ${command}`);

          socket.emit("command", command);

          command = "";
          terminal.write("$ ");
          break;

        case "\u007f": // Backspace
          if (command.length > 0) {
            command = command.slice(0, -1);
            terminal.write("\b \b");
          }
          break;

        case "\t":
          command += "    ";
          terminal.write("    ");
          break;

        case "\u001b": // Escape
          command = "";
          terminal.write("\u001b[2J\u001b[H");
          terminal.write("$ ");
          break;

        default:
          if (data >= " " && data !== "\u007f") {
            command += data;
            terminal.write(data);
          }
      }

      socket.on("output", (data) => {
        terminal.write(data);
      });
    });

    const resizeHandler = () => {
      fitAddon.fit();
    };

    window.addEventListener("resize", resizeHandler);

    return () => {
      window.cancelAnimationFrame(initialFitId);
      window.removeEventListener("resize", resizeHandler);
      terminal.dispose();
    };
  }, []);

  return (
    <div className="border border-white/5 bg-zinc-950/75 h-50">
      <div
        ref={terminalRef}
        style={{
          width: "100%",
          height: "100%",
          padding: "10px",
        }}
      />
    </div>
  );
}
