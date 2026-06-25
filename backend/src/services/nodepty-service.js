import * as os from "node:os";
import * as pty from "node-pty";

const shell = os.platform() === "win32" ? "powershell.exe" : "bash";

export const ptyService = (socket, command) => {
  const ptyProcess = pty.spawn(shell, [], {
    name: "xterm-color",
    cols: 80,
    rows: 30,
    cwd: "./workspace",
    env: process.env,
  });

  ptyProcess.write(command + "\r");

  ptyProcess.onData((data) => {
    console.log(data);
    socket.emit("output", data);
  });

  ptyProcess.write("ls\r");
  ptyProcess.resize(100, 40);
  ptyProcess.write("ls\r");
};
