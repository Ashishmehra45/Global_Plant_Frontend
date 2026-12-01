import fs from "fs";
import path from "path";
import http from "http";
import { fileURLToPath } from "url";
import puppeteer from "puppeteer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "dist");
const PORT = 4173;

// Apne saare static React routes (jo App.jsx mein hain)
const STATIC_ROUTES = [
  "/",
  "/about",
  "/products",
  "/sustainability",
  "/certifications",
  "/blog",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/cookie-policy",
];

// Apna actual backend URL (jab typo fix ho jaye toh yahan update kar dena)
const BACKEND_PRODUCTS_URL =
  "https://golbal-planet-backend.onrender.com/api/products/getAllProducts";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};

const cleanIndexHtml = fs.readFileSync(
  path.join(DIST_DIR, "index.html"),
  "utf-8"
);

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || "/").split("?")[0];
      const filePath = path.join(DIST_DIR, urlPath);

      if (
        urlPath !== "/" &&
        fs.existsSync(filePath) &&
        fs.statSync(filePath).isFile()
      ) {
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, {
          "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
        });
        fs.createReadStream(filePath).pipe(res);
      } else {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(cleanIndexHtml);
      }
    });

    server.listen(PORT, () => resolve(server));
  });
}

async function getProductRoutes() {
  try {
    const res = await fetch(BACKEND_PRODUCTS_URL);
    if (!res.ok) return [];
    const products = await res.json();
    return (products || []).map((p) =>
      p.slug ? `/products/${p.slug}` : `/product/${p._id}`
    );
  } catch (err) {
    console.warn("Product routes fetch skip hua:", err.message);
    return [];
  }
}

async function prerender() {
  const server = await startStaticServer();
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const productRoutes = await getProductRoutes();
    const allRoutes = [...new Set([...STATIC_ROUTES, ...productRoutes])];

    for (const route of allRoutes) {
      const page = await browser.newPage();

      await page.goto(`http://localhost:${PORT}${route}`, {
        waitUntil: "networkidle2",
        timeout: 45000,
      });

      await new Promise((r) => setTimeout(r, 800));

      const html = await page.content();

      const outputPath =
        route === "/"
          ? path.join(DIST_DIR, "index.html")
          : path.join(DIST_DIR, route.replace(/^\//, ""), "index.html");

      fs.mkdirSync(path.dirname(outputPath), { recursive: true });
      fs.writeFileSync(outputPath, html, "utf-8");

      console.log(`Prerendered: ${route} -> ${path.relative(__dirname, outputPath)}`);
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
}

prerender().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});