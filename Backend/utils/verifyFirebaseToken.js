import jwt from "jsonwebtoken";

const PROJECT_ID = process.env.FIREBASE_PROJECT_ID || "roots-app-17793";
const CERTS_URL = "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";

let cache = { certs: null, expiresAt: 0 };

const getCerts = async () => {
  if (cache.certs && Date.now() < cache.expiresAt) return cache.certs;
  const response = await fetch(CERTS_URL);
  if (!response.ok) throw new Error(`Could not load Google certificates (${response.status})`);
  const maxAge = Number(/max-age=(\d+)/.exec(response.headers.get("cache-control") || "")?.[1] || 3600);
  cache = { certs: await response.json(), expiresAt: Date.now() + maxAge * 1000 };
  return cache.certs;
};

// Returns the verified token payload, or throws. Never trust an email or name
// that arrives beside the token: only what is inside the signed payload.
export const verifyFirebaseToken = async (idToken, loadCerts = getCerts) => {
  const kid = jwt.decode(idToken, { complete: true })?.header?.kid;
  const cert = kid && (await loadCerts())[kid];
  if (!cert) throw new Error("Unknown signing key");

  const payload = jwt.verify(idToken, cert, {
    algorithms: ["RS256"],
    audience: PROJECT_ID,
    issuer: `https://securetoken.google.com/${PROJECT_ID}`,
  });
  if (!payload.sub || !payload.email || !payload.email_verified) {
    throw new Error("Google account has no verified email");
  }
  return payload;
};
