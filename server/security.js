import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

// .env 파일 로드 (외부 패키지 없이 안전하게 환경 변수 로드)
export function loadEnv() {
  const envPath = path.join(ROOT_DIR, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    const val = line.slice(eqIdx + 1).trim();
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnv();

// 32바이트(256비트) AES-256-GCM 마스터 키 준비
function getEncryptionKeyBuffer() {
  const hexKey = process.env.ENCRYPTION_KEY || '';
  if (/^[0-9a-fA-F]{64}$/.test(hexKey)) {
    return Buffer.from(hexKey, 'hex');
  }
  // 환경 변수가 64자리 hex가 아닐 경우 SHA-256으로 32바이트 키 파생
  return crypto.createHash('sha256').update(hexKey || 'greenmile_fallback_key').digest();
}

function getSessionSecret() {
  return process.env.SESSION_SECRET || 'greenmile_session_fallback_secret';
}

/**
 * 민감한 개인정보(이름, 연락처, 문의 내용 등)를 AES-256-GCM으로 암호화합니다.
 * 저장 포맷: v1:<12바이트 IV hex>:<16바이트 AuthTag hex>:<암호문 hex>
 */
export function encryptField(plainText) {
  if (plainText === null || plainText === undefined) return '';
  const text = String(plainText);
  if (text === '') return '';

  const key = getEncryptionKeyBuffer();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return `v1:${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted.toString('hex')}`;
}

/**
 * AES-256-GCM으로 암호화된 문자열을 복호화합니다.
 */
export function decryptField(cipherText) {
  if (!cipherText || typeof cipherText !== 'string') return '';
  if (!cipherText.startsWith('v1:')) return cipherText;

  try {
    const parts = cipherText.split(':');
    if (parts.length !== 4) return '';
    const [, ivHex, tagHex, dataHex] = parts;
    const key = getEncryptionKeyBuffer();
    const iv = Buffer.from(ivHex, 'hex');
    const authTag = Buffer.from(tagHex, 'hex');
    const encrypted = Buffer.from(dataHex, 'hex');

    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(authTag);
    const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
    return decrypted.toString('utf8');
  } catch (err) {
    console.error('[보안] 복호화 실패:', err.message);
    return '[복호화 오류]';
  }
}

/**
 * 비밀번호를 16바이트 랜덤 솔트 + scrypt로 단방향 해싱합니다.
 */
export function hashPassword(plainPassword) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(plainPassword), salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

/**
 * 입력된 비밀번호와 저장된 scrypt 해시를 타이밍 공격에 안전하게 비교합니다.
 */
export function verifyPassword(plainPassword, storedHash) {
  if (!plainPassword || !storedHash || !storedHash.startsWith('scrypt:')) {
    return false;
  }
  const parts = storedHash.split(':');
  if (parts.length !== 3) return false;
  const [, salt, originalHex] = parts;
  const derivedBuf = crypto.scryptSync(String(plainPassword), salt, 64);
  const originalBuf = Buffer.from(originalHex, 'hex');
  if (derivedBuf.length !== originalBuf.length) return false;
  return crypto.timingSafeEqual(derivedBuf, originalBuf);
}

/**
 * HMAC-SHA256 서명 기반 세션 토큰 생성 (유효기간 7일)
 */
export function createSessionToken(userPayload) {
  const payload = {
    id: userPayload.id,
    userId: userPayload.userId,
    name: userPayload.name,
    role: userPayload.role,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${signature}`;
}

/**
 * 세션 토큰 서명 및 만료 여부 검증
 */
export function verifySessionToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [encoded, providedSig] = token.split('.');
  if (!encoded || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encoded)
    .digest('base64url');

  const a = Buffer.from(providedSig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

/**
 * HTTP Cookie 헤더를 키-값 객체로 파싱합니다.
 */
export function parseCookies(cookieHeader) {
  const result = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) result[key] = decodeURIComponent(val);
  }
  return result;
}
