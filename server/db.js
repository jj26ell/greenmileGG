import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { encryptField, decryptField, hashPassword } from './security.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const DB_PATH = path.join(DATA_DIR, 'greenmile.db');

fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new DatabaseSync(DB_PATH);

// WAL 모드 및 외래키 활성화
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
`);

// 기본 사이트 설정 데이터 (실제 곽지 사진 16종 매핑 반영)
export const DEFAULT_SITE_CONFIG = {
  theme: {
    primary: '#1E3A2F',
    secondary: '#3B281E'
  },
  logoUrl: './assets/images/간판사진.jpeg',
  brand: {
    name: '그린마일커피 (GREEN MILE COFFEE)',
    mainPhone: '010-8897-5509',
    subPhone: '02-744-2404',
    address: '본사(HQ) 및 로스팅 거점: 서울특별시 중랑구 신내역로 111 SK V1 센터 B동 1224호',
    copyright: '© 2026 GREEN MILE COFFEE (그린마일커피). All rights reserved.'
  },
  slides: [
    {
      badge: 'SLIDE 01 · SIPHON BREWING',
      title: '한 잔의 사이폰, 깊은 향의 시작',
      subtitle: '2009년부터 이어온 로스팅과 섬세한 추출로 완성하는 스페셜티 커피',
      image: './assets/images/사이폰커피.jpeg'
    },
    {
      badge: 'SLIDE 02 · HAND DRIP & ROASTING',
      title: '기센 로스터로 빚는 세 가지 결',
      subtitle: '올드스쿨·모노그램·송버드, 취향에 맞춰 고르는 시그니처 블렌드',
      image: './assets/images/커피드립모습.jpeg'
    },
    {
      badge: 'SLIDE 03 · JEJU SIGNATURE DESSERT',
      title: '제주 곽지의 여유를 담은 수제 티라미수',
      subtitle: '유자비앙코·애월호지라떼와 함께 머무는 달콤하고 깊은 휴식 시간',
      image: './assets/images/수제티라미슈.png'
    },
    {
      badge: 'SLIDE 04 · JEJU GWAKJI SPACE',
      title: '제주 곽지, 천덕로 88의 감각적인 공간',
      subtitle: '제주의 푸른 하늘 아래 화이트 톤과 다크그린 지붕이 어우러진 곽지점',
      image: './assets/images/외관.jpeg'
    },
    {
      badge: 'SLIDE 05 · OUTDOOR GARDEN',
      title: '제주의 바람과 돌담이 머무는 야외 정원',
      subtitle: '직영 매장 방문부터 B2B 커스텀 블렌딩까지 한결같은 커피 파트너',
      image: './assets/images/야외공간.jpeg'
    }
  ],
  cards: [
    {
      id: 'beans',
      badge: 'SIGNATURE BLENDS · 200G',
      title: '시그니처 원두 블렌드 3종',
      summary: '올드스쿨(12,000원) · 모노그램(13,000원) · 송버드(14,000원)',
      description: '신내역 본사 로스터리에서 기센 W15a·W1a 로스터로 정밀하게 로스팅한 3가지 대표 블렌드입니다. 홈카페와 오피스 추출 환경에 맞춰 분쇄도 선택이 가능합니다.',
      image: './assets/images/아메리카노.jpeg',
      items: [
        '올드스쿨 (Old School) 200g / 12,000원 — 다크 로스팅, 초콜릿·고소한 향미',
        '모노그램 (Mono Gram) 200g / 13,000원 — 미디엄다크 로스팅, 밸런스·견과류 향미',
        '송버드 (Song Bird) 200g / 14,000원 — 미디엄 로스팅, 달콤·화사한 향미'
      ]
    },
    {
      id: 'cafe-menu',
      badge: 'DIRECT CAFE MENU',
      title: '시그니처 브루잉 & 카페 음료',
      summary: '사이폰 커피 · 유자비앙코 · 애월호지라떼 · 수제 티라미수',
      description: '서울 북촌점과 제주 애월점·곽지점에서 만날 수 있는 대표 음료와 수제 디저트 라인업입니다.',
      image: './assets/images/유자비앙코.jpeg',
      items: [
        '아메리카노 / 5,000원 ~ 5,500원 (지점별 상이, 북촌점 등 기준)',
        '카페라떼 · 애플베리 티&소다 / 각 6,000원',
        '사이폰 커피 · 유자비앙코 · 애월호지라떼 · 수제 티라미수 / [지점별 현장 확인]'
      ]
    },
    {
      id: 'b2b-supply',
      badge: 'B2B ROASTING & CUSTOM',
      title: '카페 원두 납품 & 커스텀 블렌딩',
      summary: '매장 콘셉트 맞춤 블렌딩 · 샘플 테스트 · 정기 배송 시스템',
      description: '2009년부터 축적한 로스팅 데이터와 직영 매장 운영 노하우를 바탕으로 파트너 카페의 추출 레시피 세팅과 안정적인 원두 공급을 지원합니다.',
      image: './assets/images/바리스타.jpeg',
      items: [
        '신내역 본사(HQ) 기센 W15a·W1a 로스터 기반 균일한 배치 관리',
        '에스프레소 머신 및 브루잉 환경별 맞춤 블렌딩 프로파일 개발',
        'B2B 샘플 신청 및 단가 상담: 010-8897-5509 / greenmilecoffee@naver.com'
      ]
    }
  ]
};

// 테이블 스키마 초기화
export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS site_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      config_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL UNIQUE,
      name_enc TEXT NOT NULL,
      phone_enc TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'member',
      joined_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name_enc TEXT NOT NULL,
      phone_enc TEXT NOT NULL,
      category TEXT NOT NULL,
      preferred TEXT NOT NULL DEFAULT '',
      message_enc TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  // 1. 기본 사이트 설정 시드
  const existingConfig = db.prepare('SELECT id FROM site_settings WHERE id = 1').get();
  if (!existingConfig) {
    db.prepare('INSERT INTO site_settings (id, config_json, updated_at) VALUES (1, ?, ?)').run(
      JSON.stringify(DEFAULT_SITE_CONFIG),
      new Date().toISOString()
    );
  }

  // 2. 기본 관리자 계정 시드 (.env 설정 기반, 비밀번호 scrypt 해싱 + 개인정보 AES-256-GCM 암호화)
  const adminId = process.env.ADMIN_INIT_ID || 'admin';
  const adminPw = process.env.ADMIN_INIT_PASSWORD || 'gmc2009!';
  const existingAdmin = db.prepare('SELECT id FROM users WHERE LOWER(user_id) = LOWER(?)').get(adminId);
  if (!existingAdmin) {
    db.prepare(
      'INSERT INTO users (user_id, name_enc, phone_enc, password_hash, role, joined_at) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(
      adminId,
      encryptField('그린마일 관리자'),
      encryptField('010-8897-5509'),
      hashPassword(adminPw),
      'admin',
      new Date().toISOString().slice(0, 10)
    );
  }

  // 3. 샘플 회원 시드 (일반 회원이 0명일 때만 초기 생성)
  const memberCount = db.prepare("SELECT COUNT(*) as cnt FROM users WHERE role = 'member'").get().cnt;
  if (memberCount === 0) {
    const sampleMembers = [
      { userId: 'bukchon_lover', name: '김도현', phone: '010-2341-8890', joinedAt: '2026-11-12' },
      { userId: 'gwakji_trip', name: '이서연', phone: '010-5512-3094', joinedAt: '2026-11-18' },
      { userId: 'cafe_partner01', name: '박지훈', phone: '010-7789-4120', joinedAt: '2026-11-24' },
      { userId: 'siphon_fan', name: '최수빈', phone: '010-9012-6654', joinedAt: '2026-11-27' },
      { userId: 'jeju_morning', name: '정민재', phone: '010-3345-1982', joinedAt: '2026-11-29' },
      { userId: 'roastery_b2b', name: '강유진', phone: '010-6421-7703', joinedAt: '2026-12-01' }
    ];
    const insertUser = db.prepare(
      'INSERT INTO users (user_id, name_enc, phone_enc, password_hash, role, joined_at) VALUES (?, ?, ?, ?, ?, ?)'
    );
    const samplePwHash = hashPassword('user1234');
    for (const m of sampleMembers) {
      insertUser.run(
        m.userId,
        encryptField(m.name),
        encryptField(m.phone),
        samplePwHash,
        'member',
        m.joinedAt
      );
    }
  }

  // 4. 샘플 문의 시드 (문의가 0건일 때만 초기 생성)
  const inqCount = db.prepare('SELECT COUNT(*) as cnt FROM inquiries').get().cnt;
  if (inqCount === 0) {
    const sampleInquiries = [
      {
        name: '오후의서재 카페',
        phone: '010-4820-1192',
        category: 'B2B 원두 납품 / 샘플 신청',
        preferred: '올드스쿨 · 모노그램',
        message: '월 40kg 규모 에스프레소 원두 샘플 테스트 및 납품 단가표 요청드립니다.',
        createdAt: '2026-11-25'
      },
      {
        name: '한지민',
        phone: '010-9102-3847',
        category: '제주 애월점 · 곽지점 방문 문의',
        preferred: '사이폰 커피 · 유자비앙코',
        message: '주말 오전 6인 가족 방문 시 곽지점 주차 및 좌석 이용 안내 부탁드립니다.',
        createdAt: '2026-11-26'
      },
      {
        name: '스튜디오 노마드',
        phone: '010-3194-8820',
        category: '온라인 원두(올드스쿨·모노그램·송버드) 구매',
        preferred: '송버드 200g 10봉',
        message: '오피스 핸드드립용 홀빈 정기 구매 세금계산서 발행 가능 여부 문의합니다.',
        createdAt: '2026-11-28'
      },
      {
        name: '윤태호',
        phone: '010-7741-5029',
        category: '서울 북촌점 방문 / 단체 문의',
        preferred: '북촌점 루프탑',
        message: '평일 오후 소규모 브랜드 미팅 방문 가능 시간과 라스트오더 시간을 확인하고 싶습니다.',
        createdAt: '2026-11-29'
      },
      {
        name: '브루잉랩 종로',
        phone: '010-6208-9941',
        category: 'B2B 원두 납품 / 샘플 신청',
        preferred: '커스텀 블렌딩',
        message: '디카페인 및 시그니처 다크 블렌드 납품 상담 희망합니다.',
        createdAt: '2026-11-30'
      },
      {
        name: '송하은',
        phone: '010-8523-4410',
        category: '온라인 원두(올드스쿨·모노그램·송버드) 구매',
        preferred: '모노그램 200g',
        message: '가정용 에스프레소 머신 분쇄도 옵션 선택 문의드립니다.',
        createdAt: '2026-12-01'
      }
    ];
    const insertInq = db.prepare(
      'INSERT INTO inquiries (name_enc, phone_enc, category, preferred, message_enc, created_at) VALUES (?, ?, ?, ?, ?, ?)'
    );
    for (const q of sampleInquiries) {
      insertInq.run(
        encryptField(q.name),
        encryptField(q.phone),
        q.category,
        q.preferred,
        encryptField(q.message),
        q.createdAt
      );
    }
  }
}

// ============================================================================
// 사이트 설정 CRUD
// ============================================================================
export function getSiteConfig() {
  const row = db.prepare('SELECT config_json FROM site_settings WHERE id = 1').get();
  if (!row) return JSON.parse(JSON.stringify(DEFAULT_SITE_CONFIG));
  try {
    return JSON.parse(row.config_json);
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_SITE_CONFIG));
  }
}

export function updateSiteConfig(nextConfig) {
  const current = getSiteConfig();
  const merged = {
    theme: { ...current.theme, ...(nextConfig.theme || {}) },
    logoUrl: typeof nextConfig.logoUrl === 'string' ? nextConfig.logoUrl : current.logoUrl,
    brand: { ...current.brand, ...(nextConfig.brand || {}) },
    slides: Array.isArray(nextConfig.slides) ? nextConfig.slides : current.slides,
    cards: Array.isArray(nextConfig.cards) ? nextConfig.cards : current.cards
  };
  db.prepare('UPDATE site_settings SET config_json = ?, updated_at = ? WHERE id = 1').run(
    JSON.stringify(merged),
    new Date().toISOString()
  );
  return merged;
}

// ============================================================================
// 회원(Users) 암호화 CRUD
// ============================================================================
export function findUserByUserId(userId) {
  const row = db
    .prepare('SELECT id, user_id, name_enc, phone_enc, password_hash, role, joined_at FROM users WHERE LOWER(user_id) = LOWER(?)')
    .get(userId);
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    name: decryptField(row.name_enc),
    phone: decryptField(row.phone_enc),
    passwordHash: row.password_hash,
    role: row.role,
    joinedAt: row.joined_at
  };
}

export function createMember({ userId, name, phone, password }) {
  const joinedAt = new Date().toISOString().slice(0, 10);
  const result = db
    .prepare(
      'INSERT INTO users (user_id, name_enc, phone_enc, password_hash, role, joined_at) VALUES (?, ?, ?, ?, ?, ?)'
    )
    .run(
      userId,
      encryptField(name),
      encryptField(phone || '미등록'),
      hashPassword(password),
      'member',
      joinedAt
    );

  return {
    id: Number(result.lastInsertRowid),
    userId,
    name,
    phone: phone || '미등록',
    role: 'member',
    joinedAt
  };
}

export function listMembersPaginated(page = 1, limit = 5) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.max(1, Math.min(50, Number(limit) || 5));
  const total = db.prepare("SELECT COUNT(*) as cnt FROM users WHERE role = 'member'").get().cnt;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const currentPage = Math.min(safePage, totalPages);
  const offset = (currentPage - 1) * safeLimit;

  const rows = db
    .prepare(
      "SELECT id, user_id, name_enc, phone_enc, role, joined_at FROM users WHERE role = 'member' ORDER BY id DESC LIMIT ? OFFSET ?"
    )
    .all(safeLimit, offset);

  const items = rows.map((row) => ({
    id: row.id,
    userId: row.user_id,
    name: decryptField(row.name_enc),
    phone: decryptField(row.phone_enc),
    role: row.role,
    joinedAt: row.joined_at
  }));

  return { items, total, page: currentPage, limit: safeLimit, totalPages };
}

export function updateMember(id, { name, phone }) {
  const existing = db.prepare("SELECT id, name_enc, phone_enc FROM users WHERE id = ? AND role = 'member'").get(id);
  if (!existing) return null;
  const nextName = name ? encryptField(name) : existing.name_enc;
  const nextPhone = phone ? encryptField(phone) : existing.phone_enc;
  db.prepare("UPDATE users SET name_enc = ?, phone_enc = ? WHERE id = ? AND role = 'member'").run(
    nextName,
    nextPhone,
    id
  );
  return {
    id: Number(id),
    name: decryptField(nextName),
    phone: decryptField(nextPhone)
  };
}

export function deleteMember(id) {
  const res = db.prepare("DELETE FROM users WHERE id = ? AND role = 'member'").run(id);
  return res.changes > 0;
}

export function bulkDeleteMembers(ids) {
  if (!Array.isArray(ids) || ids.length === 0) return 0;
  const numericIds = ids.map((v) => Number(v)).filter((v) => Number.isInteger(v) && v > 0);
  if (numericIds.length === 0) return 0;
  const placeholders = numericIds.map(() => '?').join(',');
  const res = db
    .prepare(`DELETE FROM users WHERE role = 'member' AND id IN (${placeholders})`)
    .run(...numericIds);
  return res.changes;
}

// ============================================================================
// 상담·B2B 문의(Inquiries) 암호화 CRUD
// ============================================================================
export function createInquiry({ name, phone, category, preferred, message }) {
  const createdAt = new Date().toISOString().slice(0, 10);
  const result = db
    .prepare(
      'INSERT INTO inquiries (name_enc, phone_enc, category, preferred, message_enc, created_at) VALUES (?, ?, ?, ?, ?, ?)'
    )
    .run(
      encryptField(name),
      encryptField(phone),
      category,
      preferred || '',
      encryptField(message),
      createdAt
    );

  return {
    id: Number(result.lastInsertRowid),
    name,
    phone,
    category,
    preferred: preferred || '',
    message,
    createdAt
  };
}

export function listInquiriesPaginated(page = 1, limit = 5) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.max(1, Math.min(50, Number(limit) || 5));
  const total = db.prepare('SELECT COUNT(*) as cnt FROM inquiries').get().cnt;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const currentPage = Math.min(safePage, totalPages);
  const offset = (currentPage - 1) * safeLimit;

  const rows = db
    .prepare(
      'SELECT id, name_enc, phone_enc, category, preferred, message_enc, created_at FROM inquiries ORDER BY id DESC LIMIT ? OFFSET ?'
    )
    .all(safeLimit, offset);

  const items = rows.map((row) => ({
    id: row.id,
    name: decryptField(row.name_enc),
    phone: decryptField(row.phone_enc),
    category: row.category,
    preferred: row.preferred,
    message: decryptField(row.message_enc),
    createdAt: row.created_at
  }));

  return { items, total, page: currentPage, limit: safeLimit, totalPages };
}

export function updateInquiry(id, { message }) {
  const existing = db.prepare('SELECT id, message_enc FROM inquiries WHERE id = ?').get(id);
  if (!existing) return null;
  const nextMsg = message ? encryptField(message) : existing.message_enc;
  db.prepare('UPDATE inquiries SET message_enc = ? WHERE id = ?').run(nextMsg, id);
  return { id: Number(id), message: decryptField(nextMsg) };
}

export function deleteInquiry(id) {
  const res = db.prepare('DELETE FROM inquiries WHERE id = ?').run(id);
  return res.changes > 0;
}

export function bulkDeleteInquiries(ids) {
  if (!Array.isArray(ids) || ids.length === 0) return 0;
  const numericIds = ids.map((v) => Number(v)).filter((v) => Number.isInteger(v) && v > 0);
  if (numericIds.length === 0) return 0;
  const placeholders = numericIds.map(() => '?').join(',');
  const res = db.prepare(`DELETE FROM inquiries WHERE id IN (${placeholders})`).run(...numericIds);
  return res.changes;
}
