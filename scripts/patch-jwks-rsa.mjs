// Runs after `npm install`. jwks-rsa 4 does require('jose'), and jose 6 is an ES module, which fails where
// require() of ES modules is unavailable (Vercel functions): firebase-admin/auth then cannot load.
// This loads jose with import() instead. Safe to run any number of times; fails loudly if jwks-rsa changed.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// postinstall runs in the project root. jwks-rsa is normally hoisted next to firebase-admin.
const candidates = [join("node_modules", "jwks-rsa"), join("node_modules", "firebase-admin", "node_modules", "jwks-rsa")];
const root = candidates.find((dir) => existsSync(join(dir, "package.json")));
if (!root) {
  if (existsSync(join("node_modules", "firebase-admin"))) throw new Error("patch-jwks-rsa: firebase-admin is installed but jwks-rsa was not found.");
  console.log("patch-jwks-rsa: firebase-admin is not installed, nothing to do.");
  process.exit(0);
}

const MARK = "const loadJose = () => import('jose');";
const NOTE = `// jose 6 is an ES module: load it with import() so this file also works where require() of ES modules is not available.\n${MARK}\n`;
const REQUIRE = "const jose = require('jose');\n";

const lf = (text) => text.replace(/\r\n/g, "\n");
const files = {
  "src/utils.js": (t) => {
    const from = "async function retrieveSigningKeys(jwks) {\n  const results = [];\n";
    if (!t.includes(from)) throw new Error("retrieveSigningKeys changed");
    return t.replace(REQUIRE, NOTE).replace(from, "async function retrieveSigningKeys(jwks) {\n  const jose = await loadJose();\n  const results = [];\n");
  },
  "src/integrations/passport.js": (t) => {
    const start = t.indexOf("  return function secretProvider(req, rawJwtToken, cb) {");
    const endMark = "      });\n  };";
    const end = t.indexOf(endMark, start);
    if (start < 0 || end < 0) throw new Error("secretProvider changed");
    const replacement = `  return function secretProvider(req, rawJwtToken, cb) {
    loadJose().then((jose) => {
      let decoded;
      try {
        decoded = {
          payload: jose.decodeJwt(rawJwtToken),
          header: jose.decodeProtectedHeader(rawJwtToken)
        };
      } catch (err) {
        decoded = null;
      }

      if (!decoded || !supportedAlg.includes(decoded.header.alg)) {
        return cb(null, null);
      }

      client.getSigningKey(decoded.header.kid)
        .then(key => {
          cb(null, key.publicKey || key.rsaPublicKey);
        }).catch(err => {
          onError(err, (newError) => cb(newError, null));
        });
    }, (err) => cb(err, null));
  };`;
    return (t.slice(0, start) + replacement + t.slice(end + endMark.length)).replace(REQUIRE, NOTE);
  },
};

for (const [file, edit] of Object.entries(files)) {
  const path = join(root, file);
  if (!existsSync(path)) throw new Error(`patch-jwks-rsa: ${path} not found (jwks-rsa changed?)`);
  const text = lf(readFileSync(path, "utf8"));
  if (text.includes(MARK)) { console.log(`patch-jwks-rsa: ${file} already patched`); continue; }
  if (!text.includes(REQUIRE)) throw new Error(`patch-jwks-rsa: ${file} no longer has require('jose'). Check whether the patch is still needed.`);
  writeFileSync(path, edit(text));
  console.log(`patch-jwks-rsa: patched ${file}`);
}
