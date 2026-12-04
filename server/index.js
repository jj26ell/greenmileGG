import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import express from 'express';
import {
  loadEnv,
  verifyPassword,
  createSessionToken,
  verifySessionToken,
  parseCookies
} from './security.js';
import {
  initDatabase,
  getSiteConfig,
  updateSiteConfig,
  findUserByUserId,
  createMember,
  listMembersPaginated,
  updateMember,
  deleteMember,
  bulkDeleteMembers,
  createInquiry,
  listInquiriesPaginated,
  updateInquiry,
  deleteInquiry,
  bulkDeleteInquiries
} from './db.js';

loadEnv();
initDatabase();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const UPLOADS_DIR = path.join(ROOT_DIR, 'assets', 'uploads');
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const PORT = Number(process.env.PORT) || 3000;
const SESSION_COOKIE_NAME = 'gm_session';

const app = express();

// JSON 요청 본문 제한 (압축 이미지 업로드를 고려해 8MB 허용)
app.use(express.json({ limit: '8mb' }));

// 기본 보안 HTTP 헤더 설정
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// 간단한 IP 기반 Rate Limiter (인증/문의 엔드포인트 보호)
const rateBuckets = new Map();
function createRateLimiter(maxRequests, windowMs) {
  return (req, res, next) => {
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';
    const key = `${req.path}::${ip}`;
    const now = Date.now();
    const record = rateBuckets.get(key);

    if (!record || now > record.resetAt) {
      rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }
    if (record.count >= maxRequests) {
      return res.status(429).json({
        ok: false,
        message: '요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.'
      });
    }
    record.count += 1;
    return next();
  };
}

const authLimiter = createRateLimiter(30, 15 * 60 * 1000);
const inquiryLimiter = createRateLimiter(20, 10 * 60 * 1000);

// 세션 쿠키 설정/삭제 헬퍼
function setSessionCookie(res, token) {
  const maxAgeSec = 7 * 24 * 60 * 60;
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSec}`
  );
}

function clearSessionCookie(res) {
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
  );
}

// 요청에 현재 로그인 사용자 정보 주입
app.use((req, res, next) => {
  const cookies = parseCookies(req.headers.cookie || '');
  const token = cookies[SESSION_COOKIE_NAME];
  req.user = token ? verifySessionToken(token) : null;
  next();
});

// 관리자 전용 접근 제어 미들웨어
function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({
      ok: false,
      message: '관리자 권한이 필요합니다.'
    });
  }
  return next();
}

// 전화번호 정규화 헬퍼
function formatKoreanPhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 11);
  if (!digits) return '';
  if (digits.startsWith('02')) {
    if (digits.length <= 2) return digits;
    if (digits.length <= 5) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
    if (digits.length <= 9) return `${digits.slice(0, 2)}-${digits.slice(2, 5)}-${digits.slice(5)}`;
    return `${digits.slice(0, 2)}-${digits.slice(2, 6)}-${digits.slice(6, 10)}`;
  }
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7, 11)}`;
}

// ============================================================================
// 1. 공개 API (헬스체크, 사이트 설정, 인증, 문의 접수)
// ============================================================================
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'greenmile-coffee-fullstack', timestamp: new Date().toISOString() });
});

app.get('/api/site', (req, res) => {
  const config = getSiteConfig();
  res.json({ ok: true, data: config });
});

app.get('/api/auth/me', (req, res) => {
  if (!req.user) {
    return res.json({ ok: true, user: null });
  }
  return res.json({
    ok: true,
    user: {
      id: req.user.id,
      userId: req.user.userId,
      name: req.user.name,
      role: req.user.role
    }
  });
});

app.post('/api/auth/signup', authLimiter, (req, res) => {
  const userId = String(req.body?.userId || '').trim();
  const name = String(req.body?.name || '').trim();
  const phone = formatKoreanPhone(req.body?.phone || '');
  const password = String(req.body?.password || '').trim();

  if (!userId || !name || !password) {
    return res.status(400).json({ ok: false, message: '아이디, 이름, 비밀번호를 모두 입력해 주세요.' });
  }
  if (userId.length < 3 || userId.length > 30) {
    return res.status(400).json({ ok: false, message: '아이디는 3~30자 사이로 입력해 주세요.' });
  }
  if (password.length < 4) {
    return res.status(400).json({ ok: false, message: '비밀번호는 4자 이상 입력해 주세요.' });
  }

  const existing = findUserByUserId(userId);
  if (existing) {
    return res.status(409).json({ ok: false, message: '이미 사용 중인 아이디입니다. 다른 아이디를 입력해 주세요.' });
  }

  const created = createMember({ userId, name, phone: phone || '미등록', password });
  const token = createSessionToken(created);
  setSessionCookie(res, token);

  return res.status(201).json({
    ok: true,
    user: {
      id: created.id,
      userId: created.userId,
      name: created.name,
      role: created.role
    }
  });
});

app.post('/api/auth/login', authLimiter, (req, res) => {
  const userId = String(req.body?.userId || '').trim();
  const password = String(req.body?.password || '').trim();

  if (!userId || !password) {
    return res.status(400).json({ ok: false, message: '아이디와 비밀번호를 입력해 주세요.' });
  }

  const user = findUserByUserId(userId);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ ok: false, message: '아이디 또는 비밀번호가 일치하지 않습니다.' });
  }

  const token = createSessionToken(user);
  setSessionCookie(res, token);

  return res.json({
    ok: true,
    user: {
      id: user.id,
      userId: user.userId,
      name: user.name,
      role: user.role
    }
  });
});

app.post('/api/auth/logout', (req, res) => {
  clearSessionCookie(res);
  return res.json({ ok: true });
});

app.post('/api/inquiries', inquiryLimiter, (req, res) => {
  const name = String(req.body?.name || '').trim();
  const phone = formatKoreanPhone(req.body?.phone || '');
  const category = String(req.body?.category || '').trim() || '일반 문의';
  const preferred = String(req.body?.preferred || '').trim();
  const message = String(req.body?.message || '').trim();

  if (!name || !phone || !message) {
    return res.status(400).json({ ok: false, message: '성함, 연락처, 문의 내용을 모두 입력해 주세요.' });
  }

  const created = createInquiry({ name, phone, category, preferred, message });
  return res.status(201).json({ ok: true, data: { id: created.id, createdAt: created.createdAt } });
});

// ============================================================================
// 2. 관리자 CMS 전용 API (세션 쿠키 + admin 권한 필수)
// ============================================================================
app.put('/api/admin/site', requireAdmin, (req, res) => {
  const updated = updateSiteConfig(req.body || {});
  return res.json({ ok: true, data: updated });
});

app.post('/api/admin/upload', requireAdmin, (req, res) => {
  const dataUrl = String(req.body?.dataUrl || '');
  const match = dataUrl.match(/^data:image\/(jpeg|jpg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    return res.status(400).json({ ok: false, message: '지원하지 않는 이미지 형식입니다.' });
  }

  const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length > 5 * 1024 * 1024) {
    return res.status(413).json({ ok: false, message: '이미지 크기가 5MB를 초과했습니다.' });
  }

  const fileName = `cms_${Date.now()}_${crypto.randomBytes(4).toString('hex')}.${ext}`;
  const filePath = path.join(UPLOADS_DIR, fileName);
  fs.writeFileSync(filePath, buffer);

  return res.status(201).json({
    ok: true,
    url: `./assets/uploads/${fileName}`
  });
});

// 회원 관리
app.get('/api/admin/members', requireAdmin, (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 5;
  const result = listMembersPaginated(page, limit);
  return res.json({ ok: true, ...result });
});

app.put('/api/admin/members/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const name = String(req.body?.name || '').trim();
  const phone = formatKoreanPhone(req.body?.phone || '');
  const updated = updateMember(id, { name, phone });
  if (!updated) {
    return res.status(404).json({ ok: false, message: '대상 회원을 찾을 수 없습니다.' });
  }
  return res.json({ ok: true, data: updated });
});

app.delete('/api/admin/members/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const deleted = deleteMember(id);
  if (!deleted) {
    return res.status(404).json({ ok: false, message: '대상 회원을 찾을 수 없습니다.' });
  }
  return res.json({ ok: true });
});

app.post('/api/admin/members/bulk-delete', requireAdmin, (req, res) => {
  const ids = Array.isArray(req.body?.ids) ? req.body.ids : [];
  const count = bulkDeleteMembers(ids);
  return res.json({ ok: true, deletedCount: count });
});

// 문의 관리
app.get('/api/admin/inquiries', requireAdmin, (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 5;
  const result = listInquiriesPaginated(page, limit);
  return res.json({ ok: true, ...result });
});

app.put('/api/admin/inquiries/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const message = String(req.body?.message || '').trim();
  const updated = updateInquiry(id, { message });
  if (!updated) {
    return res.status(404).json({ ok: false, message: '대상 문의를 찾을 수 없습니다.' });
  }
  return res.json({ ok: true, data: updated });
});

app.delete('/api/admin/inquiries/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const deleted = deleteInquiry(id);
  if (!deleted) {
    return res.status(404).json({ ok: false, message: '대상 문의를 찾을 수 없습니다.' });
  }
  return res.json({ ok: true });
});

app.post('/api/admin/inquiries/bulk-delete', requireAdmin, (req, res) => {
  const ids = Array.isArray(req.body?.ids) ? req.body.ids : [];
  const count = bulkDeleteInquiries(ids);
  return res.json({ ok: true, deletedCount: count });
});

// ============================================================================
// 3. 안전한 정적 파일 서빙 (오직 /assets 와 index.html 만 공개, .env/data/server 비공개)
// ============================================================================
app.use('/assets', express.static(path.join(ROOT_DIR, 'assets')));

app.get('/', (req, res) => {
  res.sendFile(path.join(ROOT_DIR, 'index.html'));
});

// 존재하지 않는 API 경로 404 JSON 처리
app.use('/api', (req, res) => {
  res.status(404).json({ ok: false, message: '요청하신 API 경로를 찾을 수 없습니다.' });
});

// 전역 에러 핸들러 (내부 스택 트레이스 외부 노출 방지)
app.use((err, req, res, next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, message: '올바른 JSON 요청 형식이 아닙니다.' });
  }
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ ok: false, message: '요청 데이터 크기가 허용 한도를 초과했습니다.' });
  }
  console.error('[서버 오류]', err?.message || err);
  return res.status(500).json({ ok: false, message: '서버 내부 처리 중 오류가 발생했습니다.' });
});

const server = app.listen(PORT, () => {
  console.log(`[그린마일커피 풀스택 서버] http://localhost:${PORT} 에서 실행 중입니다.`);
  console.log(`[보안 상태] AES-256-GCM 개인정보 DB 암호화 + scrypt 비밀번호 해싱 + HttpOnly 세션 활성화`);
});

// 안전한 서버 종료 처리
process.on('SIGINT', () => {
  server.close(() => process.exit(0));
});
process.on('SIGTERM', () => {
  server.close(() => process.exit(0));
});
