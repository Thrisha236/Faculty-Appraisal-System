// ─────────────────────────────────────────────────────────────────
// AdminHome.jsx  —  CBIT Faculty ERP  |  Admin Dashboard
// Views: departments → faculty list → faculty detail (A/B/C/D)
// ─────────────────────────────────────────────────────────────────
import { useState } from 'react';
import {
  THEME, scoreChipStyle, labelStyle,
  calcB1Score, calcB2Score, calcB3Score, calcB4Score,
  getConferencePoints, getJournalPoints, calcCitationScore,
  getBookChapterPoints, getTextbookPoints, getProjectPoints, getConsultancyPoints,
} from './Theme';

// ═══════════════════════════════════════════════════════════════════
// MOCK DATA — replace with real API data in production
// ═══════════════════════════════════════════════════════════════════
const MOCK_FACULTY = [
  {
    id: 'F001', name: 'Dr. Priya Sharma', designation: 'Professor',
    department: 'Computer Science & Engineering', employeeId: 'CBIT2001',
    mobile: '9876543210', qualification: 'Ph.D', dateOfJoining: '2005-07-01',
    totalService: '20.5 Years', cbitExperience: '20.5 Years',
    partB: {
      b1OddCourses: [
        { id: 'c1', courseTitle: 'Operating Systems', courseCode: 'CS501', successRate: 88, gpa: 8.2, cos: 5, proofPage: '12' },
        { id: 'c2', courseTitle: 'Computer Networks', courseCode: 'CS502', successRate: 76, gpa: 7.5, cos: 4, proofPage: '18' },
      ],
      b1EvenCourses: [
        { id: 'c3', courseTitle: 'Machine Learning', courseCode: 'CS601', successRate: 92, gpa: 8.8, cos: 5, proofPage: '24' },
      ],
      b2: { oddFeedback: 87, evenFeedback: 91 },
      b3: { ict: 2, alt: 1, cep: 2, proj: 2, itm: 2, cd: 1, obe: 3, obeText: 'OBE implemented through CO-PO mapping...' },
      b4: { n: 20, meetFreq: 'Monthly', n1: 18, n2: 17, events: 5, awards: 2, nptel: 8, certs: 6, n3: 19 },
    },
    partC: {
      c11: [{ id: 'p1', title: 'Deep Learning for NLP', indexing: 'Scopus', authorPosition: 'first', proofPage: '35', points: 5 }],
      c12: [{ id: 'p2', title: 'Neural Architecture Search', quartile: 'Q1', authorPosition: 'first', proofPage: '42', points: 25 }],
      c13: [{ id: 'ci1', title: 'ML survey paper', type: 'Q1', count: 12, proofPage: '50' }],
      c14: [], c15: [],
      c21: [{ id: 'pr1', title: 'AI for Healthcare', amount: 1500000, role: 'PI', proofPage: '60', points: 20 }],
      c22: [{ id: 'out1', title: 'AI for Healthcare', outcomeType: 'Paper Publication', proofPage: '65', points: 5 }],
      c3: { products: 1, models: 0, patentsGranted: 0, patentsPublished: 1, moneyGenerated: 0, startupInvestment: 0 },
      c4: { title: 'ML Consulting for TCS', amount: 75000 },
      c5: { supervising: 3, guided: 1 },
      c6: { projects: 4, presentations: 2 },
    },
    partD: {
      d1: { longFDP: 1, shortFDP: 2, workshops: 3, certs: 1, longTraining: 1, shortTraining: 0, valueCourses: 1 },
      d2: { lifetimeMemberships: 2, annualMemberships: 1, accreditation: true, editorQ1: false, editorQ2: true, projectExaminer: 2, questionPaper: true, labExaminer: 1, resourcePerson: 1, intlVisit: false, mous: 0, awards: 1 },
      d3: { institutionText: 'Served as Exam Committee member...', deptText: 'Coordinated departmental curriculum revision...', d31Score: 4, d32Score: 8 },
    },
  },
  {
    id: 'F002', name: 'Dr. Ravi Kumar', designation: 'Associate Professor',
    department: 'Computer Science & Engineering', employeeId: 'CBIT2008',
    mobile: '9123456780', qualification: 'M.Tech + Ph.D', dateOfJoining: '2010-07-01',
    totalService: '15.5 Years', cbitExperience: '15.5 Years',
    partB: {
      b1OddCourses: [{ id: 'c4', courseTitle: 'Data Structures', courseCode: 'CS301', successRate: 82, gpa: 7.9, cos: 4, proofPage: '5' }],
      b1EvenCourses: [{ id: 'c5', courseTitle: 'Algorithms', courseCode: 'CS302', successRate: 79, gpa: 7.6, cos: 4, proofPage: '10' }],
      b2: { oddFeedback: 83, evenFeedback: 85 },
      b3: { ict: 1, alt: 2, cep: 1, proj: 1, itm: 1, cd: 0, obe: 0, obeText: '' },
      b4: { n: 25, meetFreq: 'Bi-Weekly', n1: 22, n2: 20, events: 3, awards: 1, nptel: 5, certs: 4, n3: 23 },
    },
    partC: {
      c11: [], c12: [{ id: 'p3', title: 'Graph Algorithms Survey', quartile: 'Q2', authorPosition: 'second', proofPage: '30', points: 12 }],
      c13: [{ id: 'ci2', title: 'Graph paper', type: 'Other', count: 8, proofPage: '38' }],
      c14: [], c15: [],
      c21: [], c22: [],
      c3: { products: 0, models: 1, patentsGranted: 0, patentsPublished: 0, moneyGenerated: 0, startupInvestment: 0 },
      c4: { title: '', amount: 0 },
      c5: { supervising: 2, guided: 0 },
      c6: { projects: 3, presentations: 1 },
    },
    partD: {
      d1: { longFDP: 0, shortFDP: 1, workshops: 2, certs: 0, longTraining: 0, shortTraining: 1, valueCourses: 0 },
      d2: { lifetimeMemberships: 1, annualMemberships: 2, accreditation: false, editorQ1: false, editorQ2: false, projectExaminer: 3, questionPaper: false, labExaminer: 2, resourcePerson: 0, intlVisit: false, mous: 1, awards: 0 },
      d3: { institutionText: 'Library committee member...', deptText: 'Handled timetable coordination...', d31Score: 3, d32Score: 6 },
    },
  },
  {
    id: 'F003', name: 'Ms. Anitha Reddy', designation: 'Assistant Professor',
    department: 'Computer Science & Engineering', employeeId: 'CBIT2018',
    mobile: '9988776655', qualification: 'M.Tech', dateOfJoining: '2018-07-01',
    totalService: '7.5 Years', cbitExperience: '7.5 Years',
    partB: {
      b1OddCourses: [{ id: 'c6', courseTitle: 'Programming in C', courseCode: 'CS101', successRate: 78, gpa: 7.2, cos: 3, proofPage: '3' }],
      b1EvenCourses: [{ id: 'c7', courseTitle: 'OOP with Java', courseCode: 'CS201', successRate: 80, gpa: 7.4, cos: 4, proofPage: '7' }],
      b2: { oddFeedback: 80, evenFeedback: 82 },
      b3: { ict: 1, alt: 1, cep: 1, proj: 1, itm: 0, cd: 0, obe: 0, obeText: '' },
      b4: { n: 30, meetFreq: 'Monthly', n1: 26, n2: 24, events: 2, awards: 0, nptel: 4, certs: 3, n3: 28 },
    },
    partC: {
      c11: [{ id: 'p4', title: 'IoT Security Framework', indexing: 'Scopus', authorPosition: 'second', proofPage: '15', points: 4 }],
      c12: [], c13: [], c14: [], c15: [],
      c21: [], c22: [],
      c3: { products: 0, models: 0, patentsGranted: 0, patentsPublished: 0, moneyGenerated: 0, startupInvestment: 0 },
      c4: { title: '', amount: 0 },
      c5: { supervising: 0, guided: 0 },
      c6: { projects: 2, presentations: 0 },
    },
    partD: {
      d1: { longFDP: 1, shortFDP: 0, workshops: 1, certs: 1, longTraining: 0, shortTraining: 0, valueCourses: 0 },
      d2: { lifetimeMemberships: 0, annualMemberships: 1, accreditation: false, editorQ1: false, editorQ2: false, projectExaminer: 1, questionPaper: false, labExaminer: 1, resourcePerson: 0, intlVisit: false, mous: 0, awards: 0 },
      d3: { institutionText: 'Sports committee member...', deptText: 'Lab coordinator for Programming lab...', d31Score: 2, d32Score: 5 },
    },
  },
  {
    id: 'F004', name: 'Dr. Suresh Babu', designation: 'Professor',
    department: 'Electronics & Communication Engineering', employeeId: 'CBIT2003',
    mobile: '9000011111', qualification: 'Ph.D', dateOfJoining: '2003-07-01',
    totalService: '22 Years', cbitExperience: '22 Years',
    partB: {
      b1OddCourses: [{ id: 'c8', courseTitle: 'VLSI Design', courseCode: 'EC501', successRate: 85, gpa: 8.0, cos: 5, proofPage: '8' }],
      b1EvenCourses: [{ id: 'c9', courseTitle: 'Digital Signal Processing', courseCode: 'EC502', successRate: 90, gpa: 8.5, cos: 5, proofPage: '14' }],
      b2: { oddFeedback: 89, evenFeedback: 92 },
      b3: { ict: 2, alt: 2, cep: 2, proj: 1, itm: 2, cd: 2, obe: 4, obeText: 'Comprehensive OBE implementation...' },
      b4: { n: 22, meetFreq: 'Weekly', n1: 20, n2: 21, events: 4, awards: 3, nptel: 10, certs: 5, n3: 22 },
    },
    partC: {
      c11: [{ id: 'p5', title: 'FPGA Implementation', indexing: 'WoS', authorPosition: 'first', proofPage: '20', points: 5 }],
      c12: [{ id: 'p6', title: 'RF Circuit Optimization', quartile: 'Q1', authorPosition: 'first', proofPage: '28', points: 25 }],
      c13: [{ id: 'ci3', title: 'VLSI survey', type: 'Q1', count: 15, proofPage: '36' }],
      c14: [{ id: 'bc1', title: 'Embedded Systems', indexing: 'Scopus', authorPosition: 'first', proofPage: '44', points: 5 }],
      c15: [], c21: [], c22: [],
      c3: { products: 1, models: 1, patentsGranted: 1, patentsPublished: 0, moneyGenerated: 50000, startupInvestment: 0 },
      c4: { title: 'VLSI Consulting for ISRO', amount: 200000 },
      c5: { supervising: 2, guided: 2 },
      c6: { projects: 5, presentations: 3 },
    },
    partD: {
      d1: { longFDP: 2, shortFDP: 1, workshops: 2, certs: 1, longTraining: 2, shortTraining: 1, valueCourses: 1 },
      d2: { lifetimeMemberships: 3, annualMemberships: 0, accreditation: true, editorQ1: true, editorQ2: false, projectExaminer: 4, questionPaper: true, labExaminer: 3, resourcePerson: 2, intlVisit: true, mous: 1, awards: 2 },
      d3: { institutionText: 'Research committee chair...', deptText: 'Department research coordinator and NBA committee...', d31Score: 5, d32Score: 9 },
    },
  },
  {
    id: 'F005', name: 'Dr. Kavitha Nair', designation: 'Associate Professor',
    department: 'Electronics & Communication Engineering', employeeId: 'CBIT2012',
    mobile: '9111122223', qualification: 'M.Tech + Ph.D', dateOfJoining: '2012-07-01',
    totalService: '13 Years', cbitExperience: '13 Years',
    partB: {
      b1OddCourses: [{ id: 'c10', courseTitle: 'Analog Circuits', courseCode: 'EC301', successRate: 83, gpa: 7.8, cos: 4, proofPage: '4' }],
      b1EvenCourses: [{ id: 'c11', courseTitle: 'Microprocessors', courseCode: 'EC401', successRate: 81, gpa: 7.5, cos: 4, proofPage: '9' }],
      b2: { oddFeedback: 84, evenFeedback: 86 },
      b3: { ict: 1, alt: 1, cep: 1, proj: 2, itm: 1, cd: 1, obe: 0, obeText: '' },
      b4: { n: 18, meetFreq: 'Bi-Weekly', n1: 15, n2: 14, events: 2, awards: 1, nptel: 6, certs: 3, n3: 17 },
    },
    partC: {
      c11: [], c12: [{ id: 'p7', title: 'Antenna Design', quartile: 'Q2', authorPosition: 'first', proofPage: '22', points: 15 }],
      c13: [{ id: 'ci4', title: 'Antenna paper', type: 'Other', count: 6, proofPage: '30' }],
      c14: [], c15: [], c21: [], c22: [],
      c3: { products: 0, models: 0, patentsGranted: 0, patentsPublished: 1, moneyGenerated: 0, startupInvestment: 0 },
      c4: { title: '', amount: 0 },
      c5: { supervising: 1, guided: 0 },
      c6: { projects: 2, presentations: 1 },
    },
    partD: {
      d1: { longFDP: 1, shortFDP: 1, workshops: 1, certs: 0, longTraining: 0, shortTraining: 1, valueCourses: 1 },
      d2: { lifetimeMemberships: 1, annualMemberships: 1, accreditation: false, editorQ1: false, editorQ2: false, projectExaminer: 2, questionPaper: true, labExaminer: 2, resourcePerson: 1, intlVisit: false, mous: 0, awards: 0 },
      d3: { institutionText: 'Women cell coordinator...', deptText: 'Lab development and maintenance...', d31Score: 3, d32Score: 7 },
    },
  },
];

// Full department list
const ALL_DEPARTMENTS = [
  "Artificial Intelligence and Data Science",
  "Bio Technology",
  "Chemical Engineering",
  "Chemistry",
  "Civil Engineering",
  "Computer Science & Engineering",
  "CSE (IOT & CSBCT)",
  "CSE(AIML) & AIML",
  "Electrical & Electronics Engineering",
  "Electronics & Communication Engineering",
  "English",
  "Information Technology",
  "MBA",
  "MCA",
  "Mathematics",
  "Mechanical Engineering",
  "Physical Education",
  "Physics",
  "Other",
];

const DESIG_ORDER = { 'Professor': 0, 'Associate Professor': 1, 'Assistant Professor': 2 };
const sortFaculty = (list) =>
  [...list].sort((a, b) => (DESIG_ORDER[a.designation] ?? 9) - (DESIG_ORDER[b.designation] ?? 9));

const DESIG_COLOR = {
  'Professor':           { bg: '#FEF3C7', color: '#92400E', border: '#FCD34D' },
  'Associate Professor': { bg: '#EFF6FF', color: '#1D4ED8', border: '#BFDBFE' },
  'Assistant Professor': { bg: '#F0FDF4', color: '#166534', border: '#86EFAC' },
};

// ─── Score helpers ────────────────────────────────────────────────
const bestB1 = (courses = []) =>
  courses.reduce((best, c) => {
    const sc = calcB1Score(c.successRate, c.gpa, c.cos);
    return sc.total > best ? sc.total : best;
  }, 0);

const getB1Total  = (b) => +(bestB1(b?.b1OddCourses || []) + bestB1(b?.b1EvenCourses || [])).toFixed(1);
const getB2Total  = (b) => +((calcB2Score(b?.b2?.oddFeedback) + calcB2Score(b?.b2?.evenFeedback))).toFixed(1);
const getB3Total  = (b) => calcB3Score(b?.b3 || {}).total;
const getB4Total  = (b) => calcB4Score(b?.b4 || {}).total;
const getPartBTotal = (b) => +(getB1Total(b) + getB2Total(b) + getB3Total(b) + getB4Total(b)).toFixed(1);

const getPartCTotal = (c) => {
  if (!c) return 0;
  const conf  = (c.c11 || []).reduce((s, r) => s + getConferencePoints(r.authorPosition), 0);
  const jrnl  = (c.c12 || []).reduce((s, r) => s + getJournalPoints(r.quartile, r.authorPosition), 0);
  const cites = calcCitationScore(c.c13 || []);
  const books = Math.min((c.c14 || []).reduce((s, r) => s + getBookChapterPoints(r.authorPosition), 0), 10);
  const texts = Math.min((c.c15 || []).reduce((s, r) => s + getTextbookPoints(r.authorPosition), 0), 14);
  const proj  = (c.c21 || []).reduce((s, r) => s + getProjectPoints(r.amount, r.role), 0);
  const cons  = getConsultancyPoints(c.c4?.amount || 0);
  const c5    = Math.min((parseInt(c.c5?.supervising)||0)*1 + (parseInt(c.c5?.guided)||0)*5, 10);
  const c6    = Math.min((parseInt(c.c6?.projects)||0)*2 + (parseInt(c.c6?.presentations)||0)*3, 10);
  return +(conf + jrnl + cites + books + texts + proj + cons + c5 + c6).toFixed(1);
};

const getPartDTotal = (d) => {
  if (!d) return 0;
  const d1 = Math.min(
    (d.d1?.longFDP||0)*2.5 + (d.d1?.shortFDP||0)*2 + (d.d1?.workshops||0)*1 +
    Math.min((d.d1?.certs||0)*5,5) + (d.d1?.longTraining||0)*5 + (d.d1?.shortTraining||0)*2.5 +
    (d.d1?.valueCourses||0)*5, 25);
  const d2pts = (d.d2?.accreditation?10:0) + (d.d2?.editorQ1?4:0) + (d.d2?.editorQ2?3:0) +
    (d.d2?.projectExaminer||0)*2.5 + (d.d2?.questionPaper?5:0) + (d.d2?.labExaminer||0)*2 +
    (d.d2?.resourcePerson||0)*5 + (d.d2?.intlVisit?10:0) + (d.d2?.mous||0)*5;
  const d2 = Math.min(
    Math.min(d.d2?.lifetimeMemberships||0, 5) + Math.min(d2pts, 15) + Math.min((d.d2?.awards||0)*10, 10), 30);
  const d3 = Math.min((d.d3?.d31Score||0) + (d.d3?.d32Score||0), 15);
  return +(Math.min(d1 + d2 + d3, 70)).toFixed(1);
};

// ─── Shared UI primitives ─────────────────────────────────────────
const chip = (bg, color, border) => ({
  display: 'inline-flex', alignItems: 'center',
  background: bg, color, border: `1px solid ${border}`,
  borderRadius: 99, padding: '2px 10px',
  fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap',
});

const scoreBar = (score, max, color) => {
  const pct = max > 0 ? Math.min((score / max) * 100, 100) : 0;
  return (
    <div style={{ height: 4, background: THEME.borderLight, borderRadius: 99, marginTop: 4, overflow: 'hidden' }}>
      <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 99, transition: 'width 0.5s' }} />
    </div>
  );
};

function SectionBadge({ label, score, max, color }) {
  return (
    <div style={{
      background: '#fff', border: `1.5px solid ${THEME.borderLight}`,
      borderRadius: THEME.radius, padding: '10px 14px', minWidth: 100,
    }}>
      <div style={{ fontSize: 10, color: THEME.textMuted, textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: THEME.fontBody }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 700, fontFamily: THEME.fontHeading, color, marginTop: 2 }}>
        {score}<span style={{ fontSize: 12, color: THEME.textMuted, fontWeight: 400 }}> /{max}</span>
      </div>
      {scoreBar(score, max, color)}
    </div>
  );
}

// ─── Verify Button ────────────────────────────────────────────────
function VerifyBtn({ id, verified, onToggle }) {
  return (
    <button
      id={`verify-btn-${id}`}
      onClick={() => onToggle(id)}
      style={{
        padding: '4px 12px', borderRadius: THEME.radiusSm,
        border: `1.5px solid ${verified ? THEME.successBorder : THEME.border}`,
        background: verified ? THEME.successBg : '#fff',
        color: verified ? THEME.success : THEME.textMuted,
        fontSize: 11, fontWeight: 700, cursor: 'pointer',
        fontFamily: THEME.fontBody, transition: 'all 0.15s',
        display: 'flex', alignItems: 'center', gap: 4,
        flexShrink: 0,
      }}
    >
      {verified ? '✓ Verified' : 'Verify'}
    </button>
  );
}

// ─── InfoRow for Part A ───────────────────────────────────────────
function InfoRow({ label, value }) {
  if (!value) return null;
  return (
    <div style={{ display: 'flex', gap: 8, padding: '7px 0', borderBottom: `1px solid ${THEME.borderLight}` }}>
      <span style={{ ...labelStyle, marginBottom: 0, width: 200, flexShrink: 0, alignSelf: 'center' }}>{label}</span>
      <span style={{ fontSize: 14, color: THEME.text, fontFamily: THEME.fontBody }}>{value}</span>
    </div>
  );
}

// ─── AdminBar ─────────────────────────────────────────────────────
function AdminBar({ user, onBack, backLabel, title, onLogout }) {
  return (
    <nav id="admin-top-bar" style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: THEME.primaryDark,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 28px', height: 60,
      fontFamily: THEME.fontBody, boxShadow: '0 2px 8px rgba(0,0,0,0.18)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {onBack && (
          <button
            id="admin-back-btn"
            onClick={onBack}
            style={{
              background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: THEME.radius, padding: '5px 12px',
              color: '#fff', fontSize: 13, fontWeight: 500, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 6,
              fontFamily: THEME.fontBody,
            }}
          >
            ← {backLabel || 'Back'}
          </button>
        )}
        <span style={{
          fontFamily: THEME.fontHeading, fontSize: 18, fontWeight: 600,
          color: '#fff', letterSpacing: 0.3,
        }}>
          Performance Appraisal System<span style={{ opacity: 0.5, margin: '0 6px' }}>›</span>
          <span style={{ opacity: 0.85 }}>{title}</span>
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{
          background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: 20, padding: '4px 14px 4px 8px',
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <span style={{
            width: 24, height: 24, borderRadius: '50%',
            background: THEME.gold, color: '#fff',
            fontSize: 10, fontWeight: 700,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            AD
          </span>
          <span style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>
            {user?.name || 'Admin'}
          </span>
        </span>
        <button
          id="admin-logout-btn"
          onClick={onLogout}
          style={{
            background: 'none', border: '1px solid rgba(255,255,255,0.25)',
            borderRadius: THEME.radius, padding: '5px 12px',
            color: 'rgba(255,255,255,0.7)', fontSize: 12, cursor: 'pointer',
            fontFamily: THEME.fontBody, transition: 'all 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
        >
          Sign Out
        </button>
      </div>
    </nav>
  );
}

// ═══════════════════════════════════════════════════════════════════
// VIEW 1 — Department Cards
// ═══════════════════════════════════════════════════════════════════
function DepartmentsView({ onSelect }) {
  const deptStats = ALL_DEPARTMENTS.map(dept => {
    const faculty = MOCK_FACULTY.filter(f => f.department === dept);
    return {
      dept,
      total: faculty.length,
      professors:  faculty.filter(f => f.designation === 'Professor').length,
      associates:  faculty.filter(f => f.designation === 'Associate Professor').length,
      assistants:  faculty.filter(f => f.designation === 'Assistant Professor').length,
    };
  });

  const DEPT_ICONS = {
    'Computer Science & Engineering':    '💻',
    'Electronics & Communication Engineering': '📡',
    'Electrical & Electronics Engineering':    '⚡',
    'Mechanical Engineering':            '⚙️',
    'Civil Engineering':                 '🏗️',
    'Chemical Engineering':              '🧪',
    'Bio Technology':                    '🧬',
    'Mathematics':                       '📐',
    'Physics':                           '🔬',
    'Chemistry':                         '⚗️',
    'English':                           '📚',
    'MBA':                               '💼',
    'MCA':                               '🖥️',
    'Information Technology':            '🌐',
    'Artificial Intelligence and Data Science': '🤖',
  };

  return (
    <div id="departments-view" style={{ maxWidth: 1100, margin: '0 auto', padding: '36px 28px 60px' }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h2 style={{
          fontFamily: THEME.fontHeading, fontSize: 32, fontWeight: 600,
          color: THEME.primary, marginBottom: 6,
        }}>
          All Departments
        </h2>
        <p style={{ fontSize: 14, color: THEME.textMuted, fontFamily: THEME.fontBody }}>
          {ALL_DEPARTMENTS.length} departments · {MOCK_FACULTY.length} faculty members
        </p>
      </div>

      {/* Stats strip */}
      <div style={{
        display: 'flex', gap: 14, marginBottom: 28, flexWrap: 'wrap',
      }}>
        {[
          { label: 'Total Faculty',        value: MOCK_FACULTY.length,                                      color: THEME.primary },
          { label: 'Professors',           value: MOCK_FACULTY.filter(f => f.designation === 'Professor').length,           color: '#92400E' },
          { label: 'Associate Professors', value: MOCK_FACULTY.filter(f => f.designation === 'Associate Professor').length, color: '#1D4ED8' },
          { label: 'Assistant Professors', value: MOCK_FACULTY.filter(f => f.designation === 'Assistant Professor').length, color: '#166534' },
        ].map(s => (
          <div key={s.label} style={{
            background: '#fff', border: `1.5px solid ${THEME.borderLight}`,
            borderRadius: THEME.radiusLg, padding: '14px 20px',
            boxShadow: THEME.shadow, flex: '1 1 160px',
          }}>
            <div style={{ fontSize: 26, fontWeight: 700, fontFamily: THEME.fontHeading, color: s.color }}>
              {s.value}
            </div>
            <div style={{ fontSize: 12, color: THEME.textMuted, marginTop: 2, fontFamily: THEME.fontBody }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Department grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: 16,
      }}>
        {deptStats.map(({ dept, total, professors, associates, assistants }) => (
          <div
            key={dept}
            id={`dept-card-${dept.replace(/\s+/g, '-')}`}
            className="dept-card"
            onClick={() => onSelect(dept)}
            style={{
              background: '#fff',
              border: `1.5px solid ${THEME.borderLight}`,
              borderRadius: THEME.radiusLg,
              padding: '20px 22px',
              cursor: 'pointer',
              boxShadow: THEME.shadow,
              transition: 'all 0.18s',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = THEME.shadowMd;
              e.currentTarget.style.borderColor = THEME.primary;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = THEME.shadow;
              e.currentTarget.style.borderColor = THEME.borderLight;
            }}
          >
            {/* Decorative accent bar */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              height: 3, background: `linear-gradient(90deg, ${THEME.primary}, ${THEME.primaryMid})`,
            }} />

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginTop: 4 }}>
              <div style={{
                fontSize: 28, width: 48, height: 48, borderRadius: THEME.radius,
                background: THEME.primaryLight, display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                {DEPT_ICONS[dept] || '🏫'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontFamily: THEME.fontHeading, fontSize: 15, fontWeight: 600,
                  color: THEME.text, marginBottom: 4, lineHeight: 1.3,
                }}>
                  {dept}
                </div>
                <div style={{ fontSize: 12, color: THEME.textMuted, fontFamily: THEME.fontBody }}>
                  {total} faculty member{total !== 1 ? 's' : ''}
                </div>
              </div>
            </div>

            {/* Faculty type breakdown */}
            <div style={{ display: 'flex', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
              {professors > 0 && (
                <span style={chip(DESIG_COLOR['Professor'].bg, DESIG_COLOR['Professor'].color, DESIG_COLOR['Professor'].border)}>
                  {professors} Prof.
                </span>
              )}
              {associates > 0 && (
                <span style={chip(DESIG_COLOR['Associate Professor'].bg, DESIG_COLOR['Associate Professor'].color, DESIG_COLOR['Associate Professor'].border)}>
                  {associates} Assoc.
                </span>
              )}
              {assistants > 0 && (
                <span style={chip(DESIG_COLOR['Assistant Professor'].bg, DESIG_COLOR['Assistant Professor'].color, DESIG_COLOR['Assistant Professor'].border)}>
                  {assistants} Asst.
                </span>
              )}
            </div>

            <div style={{
              marginTop: 14, fontSize: 12, color: THEME.primary, fontWeight: 600,
              fontFamily: THEME.fontBody, display: 'flex', alignItems: 'center', gap: 4,
            }}>
              View Faculty →
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// VIEW 2 — Faculty List for a Department
// ═══════════════════════════════════════════════════════════════════
function FacultyListView({ department, onSelect }) {
  const faculty = sortFaculty(MOCK_FACULTY.filter(f => f.department === department));

  const GROUP_LABELS = ['Professor', 'Associate Professor', 'Assistant Professor'];

  return (
    <div id="faculty-list-view" style={{ maxWidth: 900, margin: '0 auto', padding: '36px 28px 60px' }}>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{
          fontFamily: THEME.fontHeading, fontSize: 28, fontWeight: 600,
          color: THEME.primary, marginBottom: 4,
        }}>
          {department}
        </h2>
        <p style={{ fontSize: 14, color: THEME.textMuted, fontFamily: THEME.fontBody }}>
          {faculty.length} faculty member{faculty.length !== 1 ? 's' : ''}
        </p>
      </div>

      {GROUP_LABELS.map(designation => {
        const group = faculty.filter(f => f.designation === designation);
        if (!group.length) return null;
        const dc = DESIG_COLOR[designation];

        return (
          <div key={designation} id={`group-${designation.replace(/\s/g, '-')}`} style={{ marginBottom: 28 }}>
            {/* Group header */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12,
            }}>
              <span style={{ ...chip(dc.bg, dc.color, dc.border), fontSize: 12, padding: '3px 12px' }}>
                {designation}s
              </span>
              <div style={{ flex: 1, height: 1, background: THEME.borderLight }} />
              <span style={{ fontSize: 12, color: THEME.textMuted, fontFamily: THEME.fontBody }}>
                {group.length} member{group.length !== 1 ? 's' : ''}
              </span>
            </div>

            {/* Faculty cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {group.map(f => {
                const bTotal = getPartBTotal(f.partB);
                const cTotal = getPartCTotal(f.partC);
                const dTotal = getPartDTotal(f.partD);
                const grand  = +(bTotal + cTotal + dTotal).toFixed(1);

                return (
                  <div
                    key={f.id}
                    id={`faculty-card-${f.id}`}
                    className="faculty-card"
                    onClick={() => onSelect(f)}
                    style={{
                      background: '#fff',
                      border: `1.5px solid ${THEME.borderLight}`,
                      borderRadius: THEME.radiusLg,
                      padding: '16px 20px',
                      cursor: 'pointer',
                      boxShadow: THEME.shadow,
                      transition: 'all 0.15s',
                      display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = THEME.primary;
                      e.currentTarget.style.boxShadow = THEME.shadowMd;
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = THEME.borderLight;
                      e.currentTarget.style.boxShadow = THEME.shadow;
                    }}
                  >
                    {/* Avatar */}
                    <div style={{
                      width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
                      background: `linear-gradient(135deg, ${THEME.primaryMid}, ${THEME.primaryDark})`,
                      color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: THEME.fontHeading, fontSize: 16, fontWeight: 600,
                    }}>
                      {f.name.split(' ').map(w => w[0]).slice(0, 2).join('')}
                    </div>

                    {/* Name + ID */}
                    <div style={{ flex: 1, minWidth: 180 }}>
                      <div style={{
                        fontFamily: THEME.fontHeading, fontSize: 16, fontWeight: 600, color: THEME.text, marginBottom: 2,
                      }}>
                        {f.name}
                      </div>
                      <div style={{ fontSize: 12, color: THEME.textMuted, fontFamily: THEME.fontBody }}>
                        ID: {f.employeeId} · {f.qualification}
                      </div>
                    </div>

                    {/* Score mini-chips */}
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                      {[
                        { l: 'B', v: bTotal, m: 120, c: '#0369A1' },
                        { l: 'C', v: cTotal, m: 300, c: '#047857' },
                        { l: 'D', v: dTotal, m: 70,  c: '#B45309' },
                      ].map(({ l, v, m, c }) => (
                        <div key={l} style={{
                          background: THEME.bg, border: `1px solid ${THEME.borderLight}`,
                          borderRadius: THEME.radiusSm, padding: '4px 10px', textAlign: 'center',
                        }}>
                          <div style={{ fontSize: 10, color: THEME.textMuted, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            Part {l}
                          </div>
                          <div style={{ fontSize: 14, fontWeight: 700, color: c, fontFamily: THEME.fontHeading }}>
                            {v}
                          </div>
                        </div>
                      ))}
                      <div style={{
                        background: THEME.primaryLight, border: `1.5px solid ${THEME.border}`,
                        borderRadius: THEME.radiusSm, padding: '4px 12px', textAlign: 'center',
                      }}>
                        <div style={{ fontSize: 10, color: THEME.textMuted, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total</div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: THEME.primary, fontFamily: THEME.fontHeading }}>
                          {grand}
                        </div>
                      </div>
                    </div>

                    <div style={{ fontSize: 18, color: THEME.textLight }}>›</div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// VIEW 3 — Faculty Detail with Tabs A/B/C/D + Verify
// ═══════════════════════════════════════════════════════════════════

// ── Part A detail ─────────────────────────────────────────────────
function PartADetail({ faculty, verified, onToggle }) {
  const a = faculty;
  return (
    <div id="detail-a" style={{ background: '#fff', borderRadius: THEME.radiusLg, border: `1.5px solid ${THEME.borderLight}`, padding: '20px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, paddingBottom: 12, borderBottom: `1px solid ${THEME.borderLight}` }}>
        <span style={{ fontFamily: THEME.fontHeading, fontSize: 16, fontWeight: 600, color: THEME.text }}>
          Faculty Information
        </span>
        <VerifyBtn id="partA" verified={!!verified['partA']} onToggle={onToggle} />
      </div>
      <InfoRow label="A.1  Employee ID"    value={a.employeeId} />
      <InfoRow label="A.2  Name"           value={a.name} />
      <InfoRow label="A.3  Department"     value={a.department} />
      <InfoRow label="A.4  Designation"    value={a.designation} />
      <InfoRow label="A.5  Mobile No."     value={a.mobile} />
      <InfoRow label="A.6  Qualification"  value={a.qualification} />
      <InfoRow label="A.7  Date of Joining" value={a.dateOfJoining} />
      <InfoRow label="A.8  Total Service"  value={a.totalService} />
      <InfoRow label="A.9  CBIT Experience" value={a.cbitExperience} />
    </div>
  );
}

// ── Part B detail ─────────────────────────────────────────────────
function PartBDetail({ partB, verified, onToggle }) {
  const b1Total = getB1Total(partB);
  const b2Total = getB2Total(partB);
  const b3sc    = calcB3Score(partB?.b3 || {});
  const b4sc    = calcB4Score(partB?.b4 || {});
  const total   = getPartBTotal(partB);

  const CourseRow = ({ course, isBest }) => {
    const sc = calcB1Score(course.successRate, course.gpa, course.cos);
    return (
      <tr style={{ borderBottom: `1px solid ${THEME.borderLight}`, background: isBest ? THEME.primaryLight : 'transparent' }}>
        <td style={{ padding: '8px 10px', fontFamily: THEME.fontBody, fontSize: 13 }}>
          {course.courseTitle} <span style={{ color: THEME.textMuted }}>({course.courseCode})</span>
          {isBest && <span style={{ ...chip(THEME.primary, '#fff', THEME.primary), marginLeft: 8, fontSize: 10 }}>Best</span>}
        </td>
        <td style={{ padding: '8px 10px', textAlign: 'center', fontSize: 13 }}>{course.successRate}%</td>
        <td style={{ padding: '8px 10px', textAlign: 'center', fontSize: 13 }}>{course.gpa}</td>
        <td style={{ padding: '8px 10px', textAlign: 'center', fontSize: 13 }}>{course.cos}</td>
        <td style={{ padding: '8px 10px', textAlign: 'center' }}>
          <span style={{ ...scoreChipStyle(sc.total, 20), fontSize: 11, padding: '2px 7px' }}>{sc.total}/20</span>
        </td>
        <td style={{ padding: '8px 10px', textAlign: 'center', fontSize: 12, color: THEME.textMuted }}>{course.proofPage || '—'}</td>
      </tr>
    );
  };

  const SemTable = ({ label, courses }) => {
    if (!courses.length) return (
      <div style={{ fontSize: 13, color: THEME.textMuted, padding: '10px 0', fontStyle: 'italic' }}>No courses added.</div>
    );
    const bestIdx = courses.reduce((bi, c, i) => {
      const sc = calcB1Score(c.successRate, c.gpa, c.cos);
      return sc.total > calcB1Score(courses[bi].successRate, courses[bi].gpa, courses[bi].cos).total ? i : bi;
    }, 0);
    return (
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: THEME.primary, fontFamily: THEME.fontHeading, marginBottom: 8 }}>{label}</div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: THEME.bg }}>
                {['Course', 'Success Rate', 'GPA', 'COs', 'Score', 'Proof Page'].map(h => (
                  <th key={h} style={{ padding: '7px 10px', textAlign: 'center', fontSize: 10, fontWeight: 700, color: THEME.textMuted, textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: `2px solid ${THEME.border}`, whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {courses.map((c, i) => <CourseRow key={c.id} course={c} isBest={i === bestIdx} />)}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const Card = ({ id, title, score, max, children, verifyKey }) => (
    <div id={`b-card-${id}`} style={{ background: '#fff', borderRadius: THEME.radiusLg, border: `1.5px solid ${THEME.borderLight}`, padding: '18px 20px', marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, paddingBottom: 10, borderBottom: `1px solid ${THEME.borderLight}` }}>
        <span style={{ fontFamily: THEME.fontHeading, fontSize: 15, fontWeight: 600, color: THEME.text }}>{title}</span>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ ...scoreChipStyle(score, max), fontSize: 12, padding: '3px 10px' }}>{score}/{max}</span>
          <VerifyBtn id={verifyKey} verified={!!verified[verifyKey]} onToggle={onToggle} />
        </div>
      </div>
      {children}
    </div>
  );

  return (
    <div id="detail-b">
      {/* Summary */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 18, padding: '14px 18px', background: THEME.primaryLight, borderRadius: THEME.radiusLg, border: `1px solid ${THEME.border}` }}>
        <SectionBadge label="B.1 Courses" score={b1Total} max={40} color="#0369A1" />
        <SectionBadge label="B.2 Feedback" score={b2Total} max={20} color="#047857" />
        <SectionBadge label="B.3 Pedagogy" score={b3sc.total} max={40} color="#7C3AED" />
        <SectionBadge label="B.4 Mentoring" score={b4sc.total} max={20} color="#B45309" />
        <SectionBadge label="Part B Total" score={total} max={120} color={THEME.primary} />
      </div>

      <Card id="b1" title="B.1  Courses Taught" score={b1Total} max={40} verifyKey="b1">
        <SemTable label="Odd Semester" courses={partB?.b1OddCourses || []} />
        <SemTable label="Even Semester" courses={partB?.b1EvenCourses || []} />
      </Card>

      <Card id="b2" title="B.2  Student Feedback" score={b2Total} max={20} verifyKey="b2">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 24px' }}>
          {[['Odd Semester', partB?.b2?.oddFeedback, calcB2Score(partB?.b2?.oddFeedback)],
            ['Even Semester', partB?.b2?.evenFeedback, calcB2Score(partB?.b2?.evenFeedback)]].map(([label, pct, sc]) => (
            <div key={label} style={{ padding: '10px 0' }}>
              <div style={{ fontSize: 12, color: THEME.textMuted, marginBottom: 4, fontFamily: THEME.fontBody }}>{label}</div>
              <div style={{ fontSize: 20, fontWeight: 700, fontFamily: THEME.fontHeading, color: THEME.text }}>
                {pct || 0}%
              </div>
              <span style={{ ...scoreChipStyle(sc, 10), fontSize: 11 }}>{sc}/10 pts</span>
            </div>
          ))}
        </div>
      </Card>

      <Card id="b3" title="B.3  Pedagogical Initiatives" score={b3sc.total} max={40} verifyKey="b3">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
          {[
            ['ICT Tools', b3sc.ict, 4],
            ['Alt Assessments', b3sc.alt, 4],
            ['CEP / Cases', b3sc.cep, 6],
            ['Projects/Reports', b3sc.proj, 6],
            ['Innovative Methods', b3sc.itm, 6],
            ['Content Dev', b3sc.cd, 10],
            ['OBE', b3sc.obe, 4],
          ].map(([label, score, max]) => (
            <div key={label} style={{ background: THEME.bg, borderRadius: THEME.radiusSm, padding: '8px 12px' }}>
              <div style={{ fontSize: 11, color: THEME.textMuted, fontFamily: THEME.fontBody }}>{label}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: THEME.text }}>{score}</span>
                <span style={{ fontSize: 11, color: THEME.textMuted }}>/ {max} pts</span>
              </div>
            </div>
          ))}
        </div>
        {partB?.b3?.obeText && (
          <div style={{ marginTop: 12, padding: '10px 14px', background: THEME.warningBg, border: `1px solid ${THEME.warningBorder}`, borderRadius: THEME.radiusSm, fontSize: 12, color: THEME.text, fontFamily: THEME.fontBody, lineHeight: 1.6 }}>
            <strong style={{ color: THEME.warning }}>OBE Description:</strong> {partB.b3.obeText}
          </div>
        )}
      </Card>

      <Card id="b4" title="B.4  Student Mentoring" score={b4sc.total} max={20} verifyKey="b4">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
          {[
            [`Students Mentored (N)`, partB?.b4?.n, '—', null],
            [`Meeting Frequency`, partB?.b4?.meetFreq || '—', '—', null],
            [`Cleared Odd (N1)`, partB?.b4?.n1, 4,  b4sc.s43],
            [`Cleared Even (N2)`, partB?.b4?.n2, 4,  b4sc.s44],
            [`Events (B.4.5)`, partB?.b4?.events, 2,  b4sc.s45],
            [`Awards (B.4.6)`, partB?.b4?.awards, 2,  b4sc.s46],
            [`NPTEL (B.4.7)`, partB?.b4?.nptel, 3,  b4sc.s47],
            [`Certs (B.4.8)`, partB?.b4?.certs, 2,  b4sc.s48],
            [`Attendance ≥75% (N3)`, partB?.b4?.n3, 3,  b4sc.s49],
          ].map(([label, val, max, score]) => (
            <div key={label} style={{ background: THEME.bg, borderRadius: THEME.radiusSm, padding: '8px 12px' }}>
              <div style={{ fontSize: 11, color: THEME.textMuted }}>{label}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: THEME.text }}>{val ?? '—'}</span>
                {score !== null && score !== undefined && (
                  <span style={{ ...scoreChipStyle(score, max), fontSize: 10, padding: '1px 6px' }}>{score}/{max}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ── Part C detail ─────────────────────────────────────────────────
function PartCDetail({ partC, verified, onToggle }) {
  const total = getPartCTotal(partC);

  const TableCard = ({ id, title, rows, columns, score, max, verifyKey }) => (
    <div id={`c-card-${id}`} style={{ background: '#fff', borderRadius: THEME.radiusLg, border: `1.5px solid ${THEME.borderLight}`, padding: '18px 20px', marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, paddingBottom: 10, borderBottom: `1px solid ${THEME.borderLight}` }}>
        <span style={{ fontFamily: THEME.fontHeading, fontSize: 15, fontWeight: 600, color: THEME.text }}>{title}</span>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {max && <span style={{ ...scoreChipStyle(score || 0, max), fontSize: 12, padding: '3px 10px' }}>{score || 0}/{max}</span>}
          <VerifyBtn id={verifyKey} verified={!!verified[verifyKey]} onToggle={onToggle} />
        </div>
      </div>
      {rows.length === 0 ? (
        <div style={{ fontSize: 13, color: THEME.textMuted, fontStyle: 'italic' }}>No entries submitted.</div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: THEME.bg }}>
                {columns.map(c => (
                  <th key={c} style={{ padding: '7px 10px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: THEME.textMuted, textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: `2px solid ${THEME.border}`, whiteSpace: 'nowrap' }}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.id || i} style={{ borderBottom: `1px solid ${THEME.borderLight}` }}>
                  {Object.values(row).filter((_, k) => k < columns.length).map((v, j) => (
                    <td key={j} style={{ padding: '7px 10px', fontFamily: THEME.fontBody }}>{v ?? '—'}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const c11rows = (partC?.c11 || []).map(r => ({ Title: r.title, Indexing: r.indexing, Position: r.authorPosition, Points: getConferencePoints(r.authorPosition), ProofPage: r.proofPage || '—' }));
  const c12rows = (partC?.c12 || []).map(r => ({ Title: r.title, Quartile: r.quartile, Position: r.authorPosition, Points: getJournalPoints(r.quartile, r.authorPosition), ProofPage: r.proofPage || '—' }));
  const c13rows = (partC?.c13 || []).map(r => ({ Title: r.title, Type: r.type, Count: r.count, Points: (r.type==='Q1'?2:1)*(r.count||0), ProofPage: r.proofPage || '—' }));
  const c14rows = (partC?.c14 || []).map(r => ({ Title: r.title, Indexing: r.indexing, Position: r.authorPosition, Points: getBookChapterPoints(r.authorPosition), ProofPage: r.proofPage || '—' }));
  const c15rows = (partC?.c15 || []).map(r => ({ Title: r.title, ISBN: r.isbn, Position: r.authorPosition, Points: getTextbookPoints(r.authorPosition), ProofPage: r.proofPage || '—' }));
  const c21rows = (partC?.c21 || []).map(r => ({ Title: r.title, 'Amount (₹)': r.amount, Role: r.role, Points: getProjectPoints(r.amount, r.role), ProofPage: r.proofPage || '—' }));
  const c22rows = (partC?.c22 || []).map(r => ({ Title: r.title, Type: r.outcomeType, Points: 5, ProofPage: r.proofPage || '—' }));

  const c3 = partC?.c3 || {};
  const c5 = partC?.c5 || {};
  const c6 = partC?.c6 || {};

  return (
    <div id="detail-c">
      {/* Summary */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 18, padding: '14px 18px', background: THEME.primaryLight, borderRadius: THEME.radiusLg, border: `1px solid ${THEME.border}` }}>
        <SectionBadge label="Part C Total" score={total} max={300} color={THEME.primary} />
      </div>

      <TableCard id="c11" title="C.1.1  Conference Papers"         rows={c11rows} columns={['Title','Indexing','Position','Points','Proof Page']} verifyKey="c11" />
      <TableCard id="c12" title="C.1.2  Journal Publications"      rows={c12rows} columns={['Title','Quartile','Position','Points','Proof Page']} verifyKey="c12" />
      <TableCard id="c13" title="C.1.3  Citations"                 rows={c13rows} columns={['Title','Type','Count','Points','Proof Page']}        score={calcCitationScore(partC?.c13||[])} max={15} verifyKey="c13" />
      <TableCard id="c14" title="C.1.4  Book Chapters"             rows={c14rows} columns={['Title','Indexing','Position','Points','Proof Page']} score={Math.min(c14rows.reduce((s,r)=>s+r.Points,0),10)} max={10} verifyKey="c14" />
      <TableCard id="c15" title="C.1.5  Textbooks"                 rows={c15rows} columns={['Title','ISBN','Position','Points','Proof Page']}     score={Math.min(c15rows.reduce((s,r)=>s+r.Points,0),14)} max={14} verifyKey="c15" />
      <TableCard id="c21" title="C.2.1  Funded Research Projects"  rows={c21rows} columns={['Title','Amount (₹)','Role','Points','Proof Page']}  verifyKey="c21" />
      <TableCard id="c22" title="C.2.2  Research Outcomes"         rows={c22rows} columns={['Title','Type','Points','Proof Page']}               score={Math.min(c22rows.length*5,5)} max={5} verifyKey="c22" />

      {/* C3 */}
      <div style={{ background: '#fff', borderRadius: THEME.radiusLg, border: `1.5px solid ${THEME.borderLight}`, padding: '18px 20px', marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, paddingBottom: 10, borderBottom: `1px solid ${THEME.borderLight}` }}>
          <span style={{ fontFamily: THEME.fontHeading, fontSize: 15, fontWeight: 600, color: THEME.text }}>C.3  Products, Models & Patents</span>
          <VerifyBtn id="c3" verified={!!verified['c3']} onToggle={onToggle} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
          {[
            ['Products Developed', c3.products],
            ['Software/Models', c3.models],
            ['Patents Granted', c3.patentsGranted],
            ['Patents Published', c3.patentsPublished],
            ['Money from Patent (₹)', c3.moneyGenerated ? `₹${c3.moneyGenerated}` : '0'],
            ['Startup Investment (₹)', c3.startupInvestment ? `₹${c3.startupInvestment}` : '0'],
          ].map(([label, val]) => (
            <div key={label} style={{ background: THEME.bg, borderRadius: THEME.radiusSm, padding: '8px 12px' }}>
              <div style={{ fontSize: 11, color: THEME.textMuted }}>{label}</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: THEME.text, marginTop: 2 }}>{val ?? 0}</div>
            </div>
          ))}
        </div>
      </div>

      {/* C4 */}
      <div style={{ background: '#fff', borderRadius: THEME.radiusLg, border: `1.5px solid ${THEME.borderLight}`, padding: '18px 20px', marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingBottom: 10, borderBottom: `1px solid ${THEME.borderLight}` }}>
          <span style={{ fontFamily: THEME.fontHeading, fontSize: 15, fontWeight: 600, color: THEME.text }}>C.4  Consultancy</span>
          <div style={{ display: 'flex', gap: 10 }}>
            <span style={{ ...scoreChipStyle(getConsultancyPoints(partC?.c4?.amount||0), 20), fontSize: 12, padding: '3px 10px' }}>
              {getConsultancyPoints(partC?.c4?.amount||0)} pts
            </span>
            <VerifyBtn id="c4" verified={!!verified['c4']} onToggle={onToggle} />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 24px' }}>
          <InfoRow label="Project Title" value={partC?.c4?.title || '—'} />
          <InfoRow label="Amount (₹)"   value={partC?.c4?.amount ? `₹${partC.c4.amount}` : '0'} />
        </div>
      </div>

      {/* C5 + C6 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <div style={{ background: '#fff', borderRadius: THEME.radiusLg, border: `1.5px solid ${THEME.borderLight}`, padding: '18px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingBottom: 10, borderBottom: `1px solid ${THEME.borderLight}` }}>
            <span style={{ fontFamily: THEME.fontHeading, fontSize: 15, fontWeight: 600, color: THEME.text }}>C.5  PhD Supervisorship</span>
            <VerifyBtn id="c5" verified={!!verified['c5']} onToggle={onToggle} />
          </div>
          <InfoRow label="Supervising"        value={c5.supervising ?? 0} />
          <InfoRow label="Guided & Awarded"   value={c5.guided ?? 0} />
          <div style={{ marginTop: 8 }}>
            <span style={{ ...scoreChipStyle(Math.min((c5.supervising||0)*1+(c5.guided||0)*5,10), 10), fontSize: 12 }}>
              Score: {Math.min((c5.supervising||0)*1+(c5.guided||0)*5,10)}/10
            </span>
          </div>
        </div>
        <div style={{ background: '#fff', borderRadius: THEME.radiusLg, border: `1.5px solid ${THEME.borderLight}`, padding: '18px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingBottom: 10, borderBottom: `1px solid ${THEME.borderLight}` }}>
            <span style={{ fontFamily: THEME.fontHeading, fontSize: 15, fontWeight: 600, color: THEME.text }}>C.6  Student Projects</span>
            <VerifyBtn id="c6" verified={!!verified['c6']} onToggle={onToggle} />
          </div>
          <InfoRow label="Projects Guided"    value={c6.projects ?? 0} />
          <InfoRow label="→ Paper/Publication" value={c6.presentations ?? 0} />
          <div style={{ marginTop: 8 }}>
            <span style={{ ...scoreChipStyle(Math.min((c6.projects||0)*2+(c6.presentations||0)*3,10), 10), fontSize: 12 }}>
              Score: {Math.min((c6.projects||0)*2+(c6.presentations||0)*3,10)}/10
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Part D detail ─────────────────────────────────────────────────
function PartDDetail({ partD, verified, onToggle }) {
  const total = getPartDTotal(partD);
  const d1 = partD?.d1 || {};
  const d2 = partD?.d2 || {};
  const d3 = partD?.d3 || {};

  const Card = ({ id, title, score, max, children, verifyKey }) => (
    <div style={{ background: '#fff', borderRadius: THEME.radiusLg, border: `1.5px solid ${THEME.borderLight}`, padding: '18px 20px', marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, paddingBottom: 10, borderBottom: `1px solid ${THEME.borderLight}` }}>
        <span style={{ fontFamily: THEME.fontHeading, fontSize: 15, fontWeight: 600, color: THEME.text }}>{title}</span>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {max && <span style={{ ...scoreChipStyle(score||0, max), fontSize: 12, padding: '3px 10px' }}>{score||0}/{max}</span>}
          <VerifyBtn id={verifyKey} verified={!!verified[verifyKey]} onToggle={onToggle} />
        </div>
      </div>
      {children}
    </div>
  );

  const Grid = ({ items }) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
      {items.map(([label, val]) => (
        <div key={label} style={{ background: THEME.bg, borderRadius: THEME.radiusSm, padding: '8px 12px' }}>
          <div style={{ fontSize: 11, color: THEME.textMuted }}>{label}</div>
          <div style={{ fontSize: typeof val === 'boolean' ? 14 : 18, fontWeight: 700, color: THEME.text, marginTop: 2 }}>
            {typeof val === 'boolean' ? (val ? '✅ Yes' : '—') : (val ?? 0)}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div id="detail-d">
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 18, padding: '14px 18px', background: THEME.primaryLight, borderRadius: THEME.radiusLg, border: `1px solid ${THEME.border}` }}>
        <SectionBadge label="Part D Total" score={total} max={70} color={THEME.primary} />
      </div>

      <Card id="d11" title="D.1  Professional Development" verifyKey="d1">
        <Grid items={[
          ['FDP/NPTEL 8–12wk', d1.longFDP],
          ['Sponsored FDP 1–2wk', d1.shortFDP],
          ['Workshops (<1wk)', d1.workshops],
          ['Certifications', d1.certs],
          ['Training Conducted (1–2wk)', d1.longTraining],
          ['Training Conducted (<1wk)', d1.shortTraining],
          ['Value-Added Courses', d1.valueCourses],
        ]} />
      </Card>

      <Card id="d21" title="D.2  Professional Interactions" verifyKey="d2">
        <Grid items={[
          ['Lifetime Memberships', d2.lifetimeMemberships],
          ['Annual Memberships', d2.annualMemberships],
          ['Accreditation/Governing Body', d2.accreditation],
          ['Journal Editor (Q1)', d2.editorQ1],
          ['Journal Editor (Q2)', d2.editorQ2],
          ['Project Examiner', d2.projectExaminer],
          ['Question Paper Setting', d2.questionPaper],
          ['Lab Examiner', d2.labExaminer],
          ['Resource Person/Reviewer', d2.resourcePerson],
          ['International Visits', d2.intlVisit],
          ['MOUs', d2.mous],
          ['Awards/Recognitions', d2.awards],
        ]} />
      </Card>

      <Card id="d31" title="D.3  Administrative Contributions" verifyKey="d3">
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: THEME.textMuted, marginBottom: 4 }}>
            D.3.1  Institution Contribution
            <span style={{ ...scoreChipStyle(d3.d31Score||0, 5), fontSize: 10, marginLeft: 8 }}>{d3.d31Score||0}/5</span>
          </div>
          <div style={{ fontSize: 13, color: THEME.text, background: THEME.bg, borderRadius: THEME.radiusSm, padding: '10px 14px', lineHeight: 1.6, fontFamily: THEME.fontBody }}>
            {d3.institutionText || <em style={{ color: THEME.textMuted }}>No description provided.</em>}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: THEME.textMuted, marginBottom: 4 }}>
            D.3.2  Department Contribution
            <span style={{ ...scoreChipStyle(d3.d32Score||0, 10), fontSize: 10, marginLeft: 8 }}>{d3.d32Score||0}/10</span>
          </div>
          <div style={{ fontSize: 13, color: THEME.text, background: THEME.bg, borderRadius: THEME.radiusSm, padding: '10px 14px', lineHeight: 1.6, fontFamily: THEME.fontBody }}>
            {d3.deptText || <em style={{ color: THEME.textMuted }}>No description provided.</em>}
          </div>
        </div>
      </Card>
    </div>
  );
}

// ── Faculty Detail View ───────────────────────────────────────────
function FacultyDetailView({ faculty, onBack }) {
  const [activeTab, setActiveTab] = useState('a');
  const [verified, setVerified]   = useState({});

  const toggleVerify = (key) =>
    setVerified(prev => ({ ...prev, [key]: !prev[key] }));

  const totalVerified = Object.values(verified).filter(Boolean).length;

  const TABS = [
    { key: 'a', label: 'Part A', icon: '👤', sub: 'Faculty Info' },
    { key: 'b', label: 'Part B', icon: '📚', sub: 'Teaching' },
    { key: 'c', label: 'Part C', icon: '🔬', sub: 'Research' },
    { key: 'd', label: 'Part D', icon: '🏅', sub: 'Extension' },
  ];

  const bTotal = getPartBTotal(faculty.partB);
  const cTotal = getPartCTotal(faculty.partC);
  const dTotal = getPartDTotal(faculty.partD);
  const grand  = +(bTotal + cTotal + dTotal).toFixed(1);
  const dc     = DESIG_COLOR[faculty.designation] || DESIG_COLOR['Assistant Professor'];

  return (
    <div id="faculty-detail-view" style={{ maxWidth: 1000, margin: '0 auto', padding: '28px 28px 60px' }}>

      {/* Faculty header card */}
      <div style={{
        background: '#fff', borderRadius: THEME.radiusLg,
        border: `1.5px solid ${THEME.borderLight}`, boxShadow: THEME.shadow,
        padding: '22px 26px', marginBottom: 20,
        display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap',
      }}>
        {/* Avatar */}
        <div style={{
          width: 60, height: 60, borderRadius: '50%', flexShrink: 0,
          background: `linear-gradient(135deg, ${THEME.primaryMid}, ${THEME.primaryDark})`,
          color: '#fff', fontFamily: THEME.fontHeading, fontSize: 22, fontWeight: 600,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {faculty.name.split(' ').map(w => w[0]).slice(0, 2).join('')}
        </div>

        {/* Identity */}
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ fontFamily: THEME.fontHeading, fontSize: 22, fontWeight: 600, color: THEME.text, marginBottom: 4 }}>
            {faculty.name}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={chip(dc.bg, dc.color, dc.border)}>{faculty.designation}</span>
            <span style={{ fontSize: 13, color: THEME.textMuted, fontFamily: THEME.fontBody }}>
              {faculty.employeeId} · {faculty.department}
            </span>
          </div>
        </div>

        {/* Score summary */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {[
            { l: 'Part B', v: bTotal, m: 120, c: '#0369A1' },
            { l: 'Part C', v: cTotal, m: 300, c: '#047857' },
            { l: 'Part D', v: dTotal, m: 70,  c: '#B45309' },
            { l: 'Total',  v: grand,  m: 300, c: THEME.primary },
          ].map(({ l, v, m, c }) => (
            <div key={l} style={{
              background: THEME.bg, border: `1.5px solid ${THEME.borderLight}`,
              borderRadius: THEME.radiusSm, padding: '6px 12px', textAlign: 'center',
            }}>
              <div style={{ fontSize: 10, color: THEME.textMuted, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{l}</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: c, fontFamily: THEME.fontHeading }}>{v}</div>
            </div>
          ))}
        </div>

        {/* Verification progress */}
        <div style={{
          background: totalVerified > 0 ? THEME.successBg : THEME.bg,
          border: `1.5px solid ${totalVerified > 0 ? THEME.successBorder : THEME.borderLight}`,
          borderRadius: THEME.radiusSm, padding: '8px 16px', textAlign: 'center',
        }}>
          <div style={{ fontSize: 10, color: THEME.textMuted, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Verified</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: totalVerified > 0 ? THEME.success : THEME.textMuted, fontFamily: THEME.fontHeading }}>
            {totalVerified} items
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex', gap: 4,
        background: '#fff', border: `1.5px solid ${THEME.borderLight}`,
        borderRadius: THEME.radiusLg, padding: 5, marginBottom: 20,
        boxShadow: THEME.shadow,
      }}>
        {TABS.map(t => (
          <button
            key={t.key}
            id={`detail-tab-${t.key}`}
            onClick={() => setActiveTab(t.key)}
            style={{
              flex: 1, padding: '10px 8px', borderRadius: THEME.radius, border: 'none',
              background: activeTab === t.key ? THEME.primary : 'transparent',
              color: activeTab === t.key ? '#fff' : THEME.textMuted,
              cursor: 'pointer', fontFamily: THEME.fontBody, transition: 'all 0.15s',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            }}
          >
            <span style={{ fontSize: 18 }}>{t.icon}</span>
            <span style={{ fontSize: 13, fontWeight: activeTab === t.key ? 600 : 400 }}>{t.label}</span>
            <span style={{ fontSize: 10, opacity: 0.75 }}>{t.sub}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div id="faculty-detail-content">
        {activeTab === 'a' && <PartADetail faculty={faculty} verified={verified} onToggle={toggleVerify} />}
        {activeTab === 'b' && <PartBDetail partB={faculty.partB} verified={verified} onToggle={toggleVerify} />}
        {activeTab === 'c' && <PartCDetail partC={faculty.partC} verified={verified} onToggle={toggleVerify} />}
        {activeTab === 'd' && <PartDDetail partD={faculty.partD} verified={verified} onToggle={toggleVerify} />}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// MAIN AdminHome Component
// ═══════════════════════════════════════════════════════════════════
export default function AdminHome({ user, navigate }) {
  const [view, setView]               = useState('departments'); // 'departments' | 'faculty' | 'detail'
  const [selectedDept, setSelectedDept] = useState(null);
  const [selectedFaculty, setSelectedFaculty] = useState(null);

  const handleSelectDept = (dept) => {
    setSelectedDept(dept);
    setView('faculty');
  };

  const handleSelectFaculty = (faculty) => {
    setSelectedFaculty(faculty);
    setView('detail');
  };

  const handleBack = () => {
    if (view === 'detail')   { setView('faculty');      }
    if (view === 'faculty')  { setView('departments');  }
  };

  const barTitle =
    view === 'departments' ? 'Admin Dashboard' :
    view === 'faculty'     ? selectedDept :
    selectedFaculty?.name  || 'Faculty Detail';

  const backLabel =
    view === 'faculty' ? 'All Departments' :
    view === 'detail'  ? selectedDept : undefined;

  return (
    <div id="admin-home" style={{ minHeight: '100vh', background: THEME.bg, fontFamily: THEME.fontBody }}>
      <AdminBar
        user={user}
        title={barTitle}
        onBack={view !== 'departments' ? handleBack : undefined}
        backLabel={backLabel}
        onLogout={() => navigate('login')}
      />

      {view === 'departments' && (
        <DepartmentsView onSelect={handleSelectDept} />
      )}
      {view === 'faculty' && selectedDept && (
        <FacultyListView department={selectedDept} onSelect={handleSelectFaculty} />
      )}
      {view === 'detail' && selectedFaculty && (
        <FacultyDetailView faculty={selectedFaculty} onBack={handleBack} />
      )}
    </div>
  );
}