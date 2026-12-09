const JWT_SECRET = process.env.JWT_SECRET || "bagusmusik-dev-secret-change-me";
const ACCESS_TTL_MS = 15 * 60 * 1000; // 15 menit
const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 hari

// ---------- SHA-256 (pure JS, sync, Edge + Node safe) ----------
function rotr(x: number, n: number): number {
  return (x >>> n) | (x << (32 - n));
}

const K: number[] = [
  0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
  0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
  0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
  0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
  0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
  0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
  0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
  0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2,
];

function strToBytes(s: string): number[] {
  const bytes: number[] = [];
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c < 0x80) {
      bytes.push(c);
    } else if (c < 0x800) {
      bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
    } else if (c < 0xd800 || c >= 0xe000) {
      bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    } else {
      i++;
      const c2 = s.charCodeAt(i);
      const cp = 0x10000 + ((c & 0x3ff) << 10) + (c2 & 0x3ff);
      bytes.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    }
  }
  return bytes;
}

function sha256Bytes(bytes: number[]): number[] {
  const msg = [...bytes, 0x80];
  while (msg.length % 64 !== 56) msg.push(0);
  const bitLen = bytes.length * 8;
  for (let i = 7; i >= 0; i--) msg.push((bitLen >> (i * 8)) & 0xff);
  let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
  let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
  for (let offset = 0; offset < msg.length; offset += 64) {
    const w = new Int32Array(64);
    for (let i = 0; i < 16; i++) {
      w[i] = (msg[offset + i * 4] << 24) | (msg[offset + i * 4 + 1] << 16) | (msg[offset + i * 4 + 2] << 8) | msg[offset + i * 4 + 3];
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ ((~e) & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) | 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + temp1) | 0; d = c; c = b; b = a; a = (temp1 + temp2) | 0;
    }
    h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0;
    h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
  }
  return [h0, h1, h2, h3, h4, h5, h6, h7];
}

function sha256Hex(s: string): string {
  const bytes = sha256Bytes(strToBytes(s));
  return bytes.map((b) => (b >>> 0).toString(16).padStart(8, "0")).join("");
}

// ---------- base64url ----------
function base64urlBytes(bytes: number[]): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64urlToBytes(str: string): number[] {
  let s = str.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  const bin = atob(s);
  const bytes: number[] = [];
  for (let i = 0; i < bin.length; i++) bytes.push(bin.charCodeAt(i));
  return bytes;
}

function keyBytes(): number[] {
  return strToBytes(JWT_SECRET);
}

// ---------- HMAC-SHA256 (pure JS, sync) ----------
function hmacSha256Bytes(key: number[], msg: number[]): number[] {
  const blockSize = 64;
  let k = key;
  if (k.length > blockSize) k = sha256Bytes(k);
  while (k.length < blockSize) k.push(0);
  const oPad = k.map((b) => b ^ 0x5c);
  const iPad = k.map((b) => b ^ 0x36);
  const inner = sha256Bytes([...iPad, ...msg]);
  return sha256Bytes([...oPad, ...inner]);
}

function signHmac(data: string): string {
  return base64urlBytes(hmacSha256Bytes(keyBytes(), strToBytes(data)));
}

function verifyHmac(data: string, sigB64: string): boolean {
  try {
    const expected = signHmac(data);
    const actual = base64urlToBytes(sigB64);
    const expBytes = base64urlToBytes(expected);
    if (expBytes.length !== actual.length) return false;
    let diff = 0;
    for (let i = 0; i < expBytes.length; i++) diff |= expBytes[i] ^ actual[i];
    return diff === 0;
  } catch {
    return false;
  }
}

export function hashPassword(password: string): string {
  const salt = base64urlBytes(strToBytes(String(crypto.getRandomValues(new Uint8Array(16)))));
  const hash = sha256Hex(salt + password);
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  return sha256Hex(salt + password) === hash;
}

export function signAccessToken(payload: { sub: string; email: string; role: string }): string {
  const header = base64urlBytes(strToBytes(JSON.stringify({ alg: "HS256", typ: "JWT" })));
  const body = base64urlBytes(strToBytes(JSON.stringify({ ...payload, iat: Date.now(), exp: Date.now() + ACCESS_TTL_MS })));
  const sig = signHmac(`${header}.${body}`);
  return `${header}.${body}.${sig}`;
}

export function signRefreshToken(payload: { sub: string }): string {
  const header = base64urlBytes(strToBytes(JSON.stringify({ alg: "HS256", typ: "JWT" })));
  const body = base64urlBytes(strToBytes(JSON.stringify({ ...payload, iat: Date.now(), exp: Date.now() + REFRESH_TTL_MS })));
  const sig = signHmac(`${header}.${body}`);
  return `${header}.${body}.${sig}`;
}

export function verifyToken(token: string): { sub: string; email?: string; role?: string } | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const data = `${parts[0]}.${parts[1]}`;
    if (!verifyHmac(data, parts[2])) return null;
    const payload = JSON.parse(new TextDecoder().decode(new Uint8Array(base64urlToBytes(parts[1]))));
    if (Date.now() > (payload.exp as number)) return null;
    return { sub: payload.sub, email: payload.email, role: payload.role };
  } catch {
    return null;
  }
}

export function makeRefreshTokenHash(token: string): string {
  return sha256Hex(token);
}
