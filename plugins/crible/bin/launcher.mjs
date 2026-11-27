#!/usr/bin/env node
// Starts the Crible MCP proxy that ships with the installed Crible panel, so the plugin never carries a second copy of it.
// The proxy talks to the panel's local relay; it does not hold licence data. Order: CRIBLE_MCP_SERVER (explicit), then the installed
// extension. Without either a tiny MCP server explains what to install.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import {spawn} from "node:child_process";
import {fileURLToPath} from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const extensionDirs = process.platform === "darwin"
  ? [path.join(os.homedir(), "Library", "Application Support", "Adobe", "CEP", "extensions", "Crible"), "/Library/Application Support/Adobe/CEP/extensions/Crible"]
  : [path.join(process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming"), "Adobe", "CEP", "extensions", "Crible"), path.join(process.env.ProgramFiles || "C:\\Program Files", "Common Files", "Adobe", "CEP", "extensions", "Crible")];
const candidates = [process.env.CRIBLE_MCP_SERVER, ...extensionDirs.map(dir => path.join(dir, "tools", "crible-mcp-server.mjs"))].filter(Boolean);
const server = candidates.find(file => { try { return fs.statSync(file).isFile(); } catch { return false; } });

if (server) {
  const child = spawn(process.execPath, [server], {stdio: "inherit", env: process.env, windowsHide: true});
  for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill(signal));
  child.on("exit", code => process.exit(code ?? 0));
  child.on("error", error => { process.stderr.write(`Crible launcher: ${error.message}\n`); process.exit(1); });
} else {
  // Minimal MCP server: one status tool that says how to fix the installation.
  const text = "Crible is not installed on this computer. Install Crible for After Effects from https://aapower.co, open After Effects once, then restart this chat.";
  const write = message => process.stdout.write(JSON.stringify(message) + "\n");
  readline.createInterface({input: process.stdin, terminal: false}).on("line", line => {
    let message; try { message = JSON.parse(line); } catch { return; }
    if (!message || message.id == null) return;
    if (message.method === "initialize") write({jsonrpc: "2.0", id: message.id, result: {protocolVersion: "2025-06-18", capabilities: {tools: {listChanged: false}}, serverInfo: {name: "crible-not-installed", version: "0.1.0"}}});
    else if (message.method === "tools/list") write({jsonrpc: "2.0", id: message.id, result: {tools: [{name: "crible_status", description: "Explains how to install Crible.", inputSchema: {type: "object", properties: {}, additionalProperties: false}}]}});
    else if (message.method === "tools/call") write({jsonrpc: "2.0", id: message.id, result: {content: [{type: "text", text}], isError: true}});
    else write({jsonrpc: "2.0", id: message.id, result: {}});
  });
}
