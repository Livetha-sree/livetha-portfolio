import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const port = 9222;
const base = "http://127.0.0.1:5173";
const outDir = "scripts/shots";
const userDataDir = mkdtempSync(join(tmpdir(), "livetha-chrome-"));
mkdirSync(outDir, { recursive: true });

const routes = [
  "/",
  "/about",
  "/projects",
  "/projects/greenai",
  "/projects/daywise",
  "/projects/linguaspeak",
  "/projects/covid-dashboard",
  "/skills",
  "/journey",
  "/resume",
  "/contact",
  "/admin/login",
  "/not-a-page",
];

const browser = spawn(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--remote-allow-origins=*",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    "about:blank",
  ],
  { stdio: ["ignore", "pipe", "pipe"] },
);
browser.stderr.on("data", (chunk) => {
  const line = String(chunk).trim();
  if (line) console.log(`chrome: ${line.slice(0, 300)}`);
});

let ws;
const pending = new Map();
let nextId = 0;
const problems = [];

function send(method, params = {}, sessionId) {
  const id = ++nextId;
  const payload = { id, method, params };
  if (sessionId) payload.sessionId = sessionId;
  ws.send(JSON.stringify(payload));
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    setTimeout(() => {
      if (pending.has(id)) {
        pending.delete(id);
        reject(new Error(`Timeout ${method}`));
      }
    }, 15000);
  });
}

async function connect() {
  for (let i = 0; i < 30; i += 1) {
    try {
      const list = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json());
      const page = list.find((item) => item.type === "page");
      if (page) {
        ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((resolve, reject) => {
          ws.addEventListener("open", resolve);
          ws.addEventListener("error", reject);
        });
        ws.addEventListener("message", (event) => {
          const data = JSON.parse(event.data);
          if (data.id && pending.has(data.id)) {
            const { resolve, reject } = pending.get(data.id);
            pending.delete(data.id);
            if (data.error) reject(new Error(data.error.message));
            else resolve(data.result);
          }
          if (data.method === "Runtime.exceptionThrown") {
            problems.push(`exception: ${data.params.exceptionDetails.text}`);
          }
          if (data.method === "Runtime.consoleAPICalled" && data.params.type === "error") {
            const text = data.params.args.map((arg) => arg.value || arg.description).join(" ");
            if (!text.includes("favicon")) problems.push(`console: ${text}`);
          }
        });
        return;
      }
    } catch (error) {
      if (i === 29) console.log(`debug endpoint: ${error.message}`);
    }
    await delay(200);
  }
  throw new Error("Chrome did not open a debugging page");
}

async function waitForSelector(selector, timeoutMs = 4000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const res = await send("Runtime.evaluate", {
      expression: `Boolean(document.querySelector(${JSON.stringify(selector)}))`,
      returnByValue: true,
    });
    if (res.result.value) return;
    await delay(100);
  }
}

async function check(path, width, height, label) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 800,
  });
  await send("Page.navigate", { url: `${base}${path}` });
  await delay(500);
  await waitForSelector("h1");
  await delay(400);
  const result = await send("Runtime.evaluate", {
    expression: `(() => {
      const text = document.body.innerText;
      const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
      return JSON.stringify({
        title: document.title,
        h1: document.querySelector("h1")?.innerText || "",
        overflow,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        text: text.slice(0, 400)
      });
    })()`,
    returnByValue: true,
  });
  const info = JSON.parse(result.result.value);
  if (info.overflow) problems.push(`${label} horizontal overflow ${info.scrollWidth}/${info.clientWidth}`);
  if (!info.h1) problems.push(`${label} missing h1`);
  const shot = await send("Page.captureScreenshot", { format: "png" });
  const file = `${outDir}/${label}.png`;
  writeFileSync(file, Buffer.from(shot.data, "base64"));
  console.log(`${label} | ${info.title} | ${info.h1.replaceAll("\n", " ")}`);
}

try {
  await connect();
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Network.enable");

  for (const path of routes) {
    const name = path === "/" ? "home" : path.replaceAll("/", "_").replace(/^_/, "");
    await check(path, 1440, 1000, name);
  }

  await check("/", 390, 844, "home-mobile");
  await check("/projects", 768, 1024, "projects-tablet");
  await check("/contact", 390, 844, "contact-mobile");

  await send("Page.navigate", { url: `${base}/contact` });
  await delay(500);
  await waitForSelector("#email");
  await send("Runtime.evaluate", {
    expression: `(() => {
      const el = document.querySelector("#email");
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
      setter.call(el, "not-an-email");
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
      document.querySelector("form").requestSubmit();
      return true;
    })()`,
  });
  await delay(500);
  const invalid = await send("Runtime.evaluate", {
    expression: `document.body.innerText.includes("Enter your name") && document.body.innerText.includes("Enter a valid email address")`,
    returnByValue: true,
  });
  console.log(`form-validation: ${invalid.result.value}`);
  if (!invalid.result.value) problems.push("contact validation messages missing");

  await send("Runtime.evaluate", {
    expression: `(() => {
      const set = (id, value) => {
        const el = document.querySelector(id);
        const proto = id === "#message" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        const setter = Object.getOwnPropertyDescriptor(proto, "value").set;
        setter.call(el, value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      };
      set("#name", "Avery");
      set("#email", "avery@example.com");
      set("#subject", "Analyst role");
      set("#message", "Hello, I would like to talk about a data analyst role.");
      document.querySelector("form").requestSubmit();
    })()`,
  });
  await delay(600);
  const unconfigured = await send("Runtime.evaluate", {
    expression: `document.body.innerText.includes("not connected") && !document.body.innerText.includes("Your message was sent")`,
    returnByValue: true,
  });
  console.log(`form-unconfigured: ${unconfigured.result.value}`);
  if (!unconfigured.result.value) problems.push("contact form reported success without a provider");

  await send("Page.navigate", { url: `${base}/` });
  await delay(700);
  const nav = await send("Runtime.evaluate", {
    expression: `(() => {
      const projects = [...document.querySelectorAll("a")].find((a) => a.textContent.includes("Explore My Projects"));
      const connect = [...document.querySelectorAll("a")].find((a) => a.textContent.includes("Let's Connect"));
      return JSON.stringify({ projects: projects?.getAttribute("href"), connect: connect?.getAttribute("href") });
    })()`,
    returnByValue: true,
  });
  console.log(`ctas: ${nav.result.value}`);

  await send("Page.navigate", { url: `${base}/projects` });
  await delay(500);
  await waitForSelector("article");
  await send("Runtime.evaluate", {
    expression: `(() => {
      const ml = [...document.querySelectorAll("button")].find((b) => b.textContent.trim() === "Machine Learning");
      ml?.click();
      return true;
    })()`,
  });
  await delay(200);
  const mlRes = await send("Runtime.evaluate", {
    expression: `document.querySelectorAll("article").length`,
    returnByValue: true,
  });
  await send("Runtime.evaluate", {
    expression: `(() => {
      const all = [...document.querySelectorAll("button")].find((b) => b.textContent.trim() === "All");
      all?.click();
      return true;
    })()`,
  });
  await delay(200);
  const allRes = await send("Runtime.evaluate", {
    expression: `document.querySelectorAll("article").length`,
    returnByValue: true,
  });
  const parsedFilters = { countMl: mlRes.result.value, countAll: allRes.result.value };
  console.log(`project-filters: ${JSON.stringify(parsedFilters)}`);
  if (parsedFilters.countMl !== 1 || parsedFilters.countAll !== 4) {
    problems.push(`project filter counts unexpected: ${JSON.stringify(parsedFilters)}`);
  }
} catch (error) {
  problems.push(error.stack || error.message);
} finally {
  console.log(problems.length ? `PROBLEMS\n${problems.join("\n")}` : "PROBLEMS none");
  browser.kill();
  try {
    rmSync(userDataDir, { recursive: true, force: true });
  } catch {}
  process.exit(problems.length ? 1 : 0);
}
