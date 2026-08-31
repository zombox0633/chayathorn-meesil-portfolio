/* global afterAll, beforeAll, expect, jest, test */

const { spawn } = require("node:child_process");
const { once } = require("node:events");
const { createServer } = require("node:net");
const { resolve } = require("node:path");

const projectRoot = resolve(__dirname, "..");
const resumePath = "/ChayathornMeesil_FullStackDeveloper.pdf";

let baseUrl;
let nextServer;
let serverOutput = "";

jest.setTimeout(30_000);

async function getFreePort() {
  const server = createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();

  if (!address || typeof address === "string") {
    throw new Error("Could not allocate a local port for the test server.");
  }

  server.close();
  await once(server, "close");
  return address.port;
}

async function waitForServer(url) {
  const deadline = Date.now() + 20_000;

  while (Date.now() < deadline) {
    if (nextServer.exitCode !== null) {
      throw new Error(`Next.js server exited early.\n${serverOutput}`);
    }

    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // The server is still starting.
    }

    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  throw new Error(`Timed out waiting for Next.js server.\n${serverOutput}`);
}

beforeAll(async () => {
  const port = await getFreePort();
  baseUrl = `http://127.0.0.1:${port}`;
  nextServer = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)],
    { cwd: projectRoot, stdio: ["ignore", "pipe", "pipe"] },
  );
  nextServer.stdout.on("data", (chunk) => {
    serverOutput += chunk;
  });
  nextServer.stderr.on("data", (chunk) => {
    serverOutput += chunk;
  });
  await waitForServer(baseUrl);
});

afterAll(async () => {
  if (!nextServer || nextServer.exitCode !== null) return;
  nextServer.kill("SIGTERM");
  await once(nextServer, "exit");
});

test("the contact section exposes the resume as a download", async () => {
  const response = await fetch(baseUrl);
  expect(response.status).toBe(200);

  const html = await response.text();
  const link = html.match(
    new RegExp(`<a[^>]*href="${resumePath.replaceAll(".", "\\.")}"[^>]*>`),
  )?.[0];

  expect(link).toBeDefined();
  expect(link).toMatch(/\sdownload(?:="")?(?:\s|>)/);
});

test("the resume URL serves a valid PDF", async () => {
  const response = await fetch(`${baseUrl}${resumePath}`);
  expect(response.status).toBe(200);
  expect(response.headers.get("content-type") ?? "").toMatch(/^application\/pdf\b/);

  const body = Buffer.from(await response.arrayBuffer());
  expect(body.length).toBeGreaterThan(1_000);
  expect(body.subarray(0, 5).toString("ascii")).toBe("%PDF-");
});
