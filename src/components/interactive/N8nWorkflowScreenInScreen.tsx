import React, { useState, useEffect } from 'react';
import {
  Play,
  Mail,
  FileText,
  Sparkles,
  GitBranch,
  Split,
  Clock,
  Send,
  UserPlus,
  CheckCircle2,
  Database,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface DemoScenario {
  id: string;
  labelVi: string;
  labelEn: string;
  badge: string;
  badgeColor: string;
  candidateName: string;
  position: string;
  fitScore: number;
  expectedSalary: string;
  activePath: string[];
  nodeOutputs: Record<string, { ms: number; summary: string; json: Record<string, unknown>; emailPreview?: { to: string; subject: string; body: string } }>;
}

const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: 'fast-track',
    labelVi: '1. Xuất sắc · Trong ngân sách',
    labelEn: '1. Top Talent · Within Budget',
    badge: 'Fit 91/100',
    badgeColor: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    candidateName: 'Nguyễn Minh Anh',
    position: 'Performance Marketing Specialist',
    fitScore: 91,
    expectedSalary: '18.000.000 VNĐ',
    activePath: ['trigger', 'pdf', 'gemini', 'if1', 'switch', 'if2', 'fast_api', 'fast_mail'],
    nodeOutputs: {
      trigger: { ms: 42, summary: 'Nhận email ứng tuyển mới kèm file CV PDF (245 KB)', json: { from: 'minhanh.mkt@gmail.com', subject: 'Ứng tuyển Performance Marketing — Nguyễn Minh Anh', attachment: 'CV_NguyenMinhAnh_PerfMKT.pdf' } },
      pdf: { ms: 185, summary: 'Trích xuất thành công 1,420 ký tự từ CV PDF', json: { pages: 2, extracted_chars: 1420, links: ['https://behance.net/minhanh-ads'] } },
      gemini: { ms: 640, summary: 'Gemini 2.0 Flash chấm Fit 91/100 · Trong ngân sách (18tr <= 25tr)', json: { is_spam: false, is_valid_cv: true, name: 'Nguyễn Minh Anh', phone: '0908123456', position: 'Performance Marketing Specialist', department: 'Phòng Marketing', expected_salary: '18.000.000 VNĐ', salary_over_budget: false, ai_fit_score: 91, ai_skills: ['Meta Ads', 'TikTok Ads', 'ROAS 4.2x', 'GA4'], ai_recommendation: 'Fast-Track' } },
      if1: { ms: 4, summary: 'TRUE — CV hợp lệ & không phải spam', json: { branch: 'true', is_spam: false, is_valid_cv: true } },
      switch: { ms: 5, summary: 'Nhánh 0: Xuất sắc (ai_fit_score >= 80)', json: { matched_rule: 'Xuất sắc (>=80)', ai_fit_score: 91 } },
      if2: { ms: 4, summary: 'TRUE — Lương kỳ vọng 18tr <= trần 25tr', json: { branch: 'true', expected_salary: '18.000.000 VNĐ', salary_over_budget: false } },
      fast_api: { ms: 128, summary: 'POST NetViet HR Inbound API -> HTTP 201 (APP-2026-0042)', json: { ok: true, application_code: 'APP-2026-0042', stage: 'screening', tag: 'FAST-TRACK >=80đ' } },
      fast_mail: {
        ms: 310,
        summary: 'Đã gửi Gmail mời chọn lịch phỏng vấn ưu tiên',
        json: { ok: true, gmail_message_id: '193a8f2c901b', status: 'SENT' },
        emailPreview: {
          to: 'minhanh.mkt@gmail.com',
          subject: '[NetViet Marketing Pro] Mời chọn lịch phỏng vấn ưu tiên (APP-2026-0042)',
          body: 'Chào Nguyễn Minh Anh,\nHồ sơ (APP-2026-0042) của bạn rất ấn tượng cho vị trí Performance Marketing Specialist. Phòng HCNS mời bạn phản hồi 2 khung giờ thuận tiện trong tuần này để sắp xếp phỏng vấn ưu tiên nhé!',
        },
      },
    },
  },
  {
    id: 'bgd-escalate',
    labelVi: '2. Xuất sắc · Vượt trần lương',
    labelEn: '2. Top Talent · Over Budget',
    badge: 'BGĐ Approval',
    badgeColor: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    candidateName: 'Trần Hoàng Phúc',
    position: 'Senior Performance Marketing',
    fitScore: 88,
    expectedSalary: '35.000.000 VNĐ',
    activePath: ['trigger', 'pdf', 'gemini', 'if1', 'switch', 'if2', 'bgd_api', 'bgd_mail'],
    nodeOutputs: {
      trigger: { ms: 38, summary: 'Nhận CV Senior từ TopCV / Gmail', json: { from: 'phuc.tran.ads@gmail.com', subject: '[TopCV] Ứng tuyển Performance Marketing', source: 'TopCV' } },
      pdf: { ms: 210, summary: 'Trích xuất 2,180 ký tự từ CV PDF', json: { pages: 3, extracted_chars: 2180 } },
      gemini: { ms: 690, summary: 'Fit 88/100 · Cảnh báo lương 35tr vượt trần 25tr (>20%)', json: { is_spam: false, is_valid_cv: true, name: 'Trần Hoàng Phúc', expected_salary: '35.000.000 VNĐ', salary_over_budget: true, ai_fit_score: 88, ai_recommendation: 'Cần BGĐ duyệt ngân sách' } },
      if1: { ms: 3, summary: 'TRUE — CV hợp lệ', json: { branch: 'true' } },
      switch: { ms: 4, summary: 'Nhánh 0: Xuất sắc (>= 80)', json: { matched_rule: 'Xuất sắc (>=80)', ai_fit_score: 88 } },
      if2: { ms: 4, summary: 'FALSE — Vượt trần ngân sách > 20%', json: { branch: 'false', expected_salary: '35.000.000 VNĐ', budget_max: '25.000.000 VNĐ' } },
      bgd_api: { ms: 135, summary: 'Lưu NetViet HR (APP-2026-0043) gắn cờ Chờ BGĐ duyệt', json: { ok: true, application_code: 'APP-2026-0043', notes: '[CẦN BGĐ DUYỆT LƯƠNG] Vượt trần ngân sách' } },
      bgd_mail: {
        ms: 295,
        summary: 'Đã gửi email cảnh báo cho Ban Giám Đốc duyệt ngoại lệ',
        json: { ok: true, to: 'director@netviet.vn', status: 'SENT' },
        emailPreview: {
          to: 'director@netviet.vn',
          subject: '[Cần BGĐ duyệt ngân sách] Ứng viên xuất sắc Trần Hoàng Phúc (88/100)',
          body: 'Kính gửi Ban Giám Đốc,\nỨng viên Trần Hoàng Phúc đạt 88/100 điểm AI Fit nhưng mức lương kỳ vọng (35.000.000 VNĐ) vượt trần ngân sách. Vui lòng xem hồ sơ APP-2026-0043 trên NetViet HR để duyệt ngoại lệ.',
        },
      },
    },
  },
  {
    id: 'potential-sla',
    labelVi: '3. Tiềm năng · Nhắc SLA 48h',
    labelEn: '3. Potential · 48h SLA Wait',
    badge: 'Fit 72/100',
    badgeColor: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
    candidateName: 'Lê Thu Hà',
    position: 'Content Creator & Video Editor',
    fitScore: 72,
    expectedSalary: '14.000.000 VNĐ',
    activePath: ['trigger', 'pdf', 'gemini', 'if1', 'switch', 'mid_api', 'mid_wait', 'mid_sla'],
    nodeOutputs: {
      trigger: { ms: 44, summary: 'Nhận CV Content Creator qua Gmail', json: { from: 'thuha.content@gmail.com', subject: 'Apply Content Creator — Lê Thu Hà' } },
      pdf: { ms: 162, summary: 'Trích xuất 1,105 ký tự + link TikTok Portfolio', json: { pages: 1, extracted_chars: 1105, portfolio: 'https://tiktok.com/@thuha.edits' } },
      gemini: { ms: 615, summary: 'Fit 72/100 · Ứng viên tiềm năng, phù hợp Phòng Sản xuất', json: { is_spam: false, is_valid_cv: true, name: 'Lê Thu Hà', ai_fit_score: 72, ai_skills: ['CapCut PC', 'TikTok Script', 'Reels'], ai_recommendation: 'Tiềm năng' } },
      if1: { ms: 3, summary: 'TRUE — CV hợp lệ', json: { branch: 'true' } },
      switch: { ms: 5, summary: 'Nhánh 1: Tiềm năng (55 <= score < 80)', json: { matched_rule: 'Tiềm năng (55-79)', ai_fit_score: 72 } },
      mid_api: { ms: 118, summary: 'Lưu NetViet HR (APP-2026-0044) & gửi xác nhận', json: { ok: true, application_code: 'APP-2026-0044', stage: 'received' } },
      mid_wait: { ms: 10, summary: 'Wait Node: Hẹn giờ kiểm tra SLA sau 48 giờ', json: { wait_duration: '48 hours', resume_mode: 'timer' } },
      mid_sla: {
        ms: 280,
        summary: 'Gửi cảnh báo quá hạn SLA 48h cho Trưởng phòng HCNS',
        json: { ok: true, alert_type: 'SLA_48H_BREACH', status: 'SENT' },
        emailPreview: {
          to: 'hcns.lead@netviet.vn',
          subject: '[Nhắc SLA 48h] Kiểm tra hồ sơ ứng viên Lê Thu Hà (APP-2026-0044)',
          body: 'Nhắc nhở SLA 48 giờ: Hồ sơ APP-2026-0044 của ứng viên Lê Thu Hà vẫn đang ở trạng thái Mới tiếp nhận. Vui lòng xem xét và phản hồi ứng viên kịp thời.',
        },
      },
    },
  },
  {
    id: 'alt-role',
    labelVi: '4. Chưa khớp · Gợi ý vị trí khác',
    labelEn: '4. Low Fit · Suggest Alt Role',
    badge: 'Fit 46/100',
    badgeColor: 'bg-purple-500/15 text-purple-300 border-purple-500/40',
    candidateName: 'Phạm Gia Bảo',
    position: 'Performance Marketing → Video Editor',
    fitScore: 46,
    expectedSalary: '13.000.000 VNĐ',
    activePath: ['trigger', 'pdf', 'gemini', 'if1', 'switch', 'if3', 'alt_mail'],
    nodeOutputs: {
      trigger: { ms: 40, summary: 'Nhận CV ứng tuyển Performance Marketing', json: { from: 'giabao.media@gmail.com', subject: 'Ứng tuyển Performance Marketing' } },
      pdf: { ms: 170, summary: 'Trích xuất CV thiên về dựng phim & Premiere Pro', json: { pages: 2, extracted_chars: 980 } },
      gemini: { ms: 630, summary: 'Fit 46/100 cho Ads, nhưng khớp vị trí Content Creator & Video Editor', json: { is_spam: false, is_valid_cv: true, name: 'Phạm Gia Bảo', ai_fit_score: 46, alt_position_suggested: 'Content Creator & Short-form Video Editor' } },
      if1: { ms: 3, summary: 'TRUE — CV hợp lệ', json: { branch: 'true' } },
      switch: { ms: 4, summary: 'Nhánh 2: Chưa phù hợp (< 55)', json: { matched_rule: 'Chưa phù hợp (<55)', ai_fit_score: 46 } },
      if3: { ms: 4, summary: 'TRUE — Có vị trí khác phù hợp đang mở', json: { branch: 'true', alt_position_suggested: 'Content Creator & Short-form Video Editor' } },
      alt_mail: {
        ms: 270,
        summary: 'Gửi Gmail gợi ý chuyển hồ sơ sang vị trí Video Editor',
        json: { ok: true, status: 'SENT' },
        emailPreview: {
          to: 'giabao.media@gmail.com',
          subject: '[NetViet Marketing Pro] Gợi ý vị trí phù hợp hơn với hồ sơ của bạn',
          body: 'Chào Phạm Gia Bảo,\nVị trí Performance Marketing hiện chưa thật sự khớp hoàn toàn, nhưng chúng tôi nhận thấy bạn rất phù hợp với vị trí Content Creator & Short-form Video Editor đang mở. Bạn có muốn chuyển hồ sơ sang vị trí này không?',
        },
      },
    },
  },
  {
    id: 'offer-onboard',
    labelVi: '5. Đồng ý Offer · Auto-Onboard',
    labelEn: '5. Offer Accepted · Auto-Onboard',
    badge: 'Zero-Touch',
    badgeColor: 'bg-orange-500/15 text-orange-300 border-orange-500/40',
    candidateName: 'Nguyễn Minh Anh',
    position: 'NV260042 · Chờ tiếp nhận',
    fitScore: 100,
    expectedSalary: '18.000.000 VNĐ',
    activePath: ['trigger', 'gemini', 'onboard_api', 'onboard_mail'],
    nodeOutputs: {
      trigger: { ms: 36, summary: 'Gmail Trigger bắt reply: "Em đồng ý nhận việc ạ!"', json: { from: 'minhanh.mkt@gmail.com', subject: 'Re: [NetViet] Thư mời nhận việc (Offer Letter) — APP-2026-0042', body: 'Em cảm ơn anh/chị, em đồng ý nhận việc vào ngày 05/01 ạ!' } },
      gemini: { ms: 410, summary: 'Gemini AI xác nhận chính thức: accepted = true', json: { accepted: true, application_code: 'APP-2026-0042', reason: 'Ứng viên xác nhận đồng ý nhận việc và ngày bắt đầu.' } },
      onboard_api: { ms: 145, summary: 'POST /offer-accepted -> Tạo tài khoản NV260042 (must_change_password=1)', json: { ok: true, created: true, user: { employee_code: 'NV260042', email: 'minhanh.mkt@gmail.com', role: 'employee', default_password: 'Pass@123', must_change_password: 1 }, candidate_stage: 'hired' } },
      onboard_mail: {
        ms: 305,
        summary: 'Reply cùng thread gửi tài khoản NetViet HR cho nhân viên mới',
        json: { ok: true, status: 'SENT', thread_replied: true },
        emailPreview: {
          to: 'minhanh.mkt@gmail.com',
          subject: '[NetViet Marketing Pro] Chào mừng gia nhập & Thông tin tài khoản NetViet HR (NV260042)',
          body: 'Chào Nguyễn Minh Anh,\nChào mừng bạn gia nhập NetViet Marketing Pro! Tài khoản nội bộ đã được khởi tạo tự động:\n• Mã NV: NV260042\n• Mật khẩu mặc định: Pass@123 (bắt buộc đổi mật khẩu lần đầu).',
        },
      },
    },
  },
];

interface CanvasNode {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  color: string;
  icon: React.ReactNode;
}

const NODES: CanvasNode[] = [
  { id: 'trigger', label: '1. Gmail Trigger', sub: 'CV / Offer Reply', x: 24, y: 168, color: '#EA4335', icon: <Mail className="w-4 h-4" /> },
  { id: 'pdf', label: '2. Extract PDF', sub: 'Read CV Text', x: 184, y: 168, color: '#64748B', icon: <FileText className="w-4 h-4" /> },
  { id: 'gemini', label: '3. Gemini 2.0 AI', sub: 'Score & JSON', x: 344, y: 168, color: '#8B5CF6', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'if1', label: 'IF 1: Hợp lệ?', sub: 'Anti-Spam', x: 504, y: 168, color: '#10B981', icon: <GitBranch className="w-4 h-4" /> },
  { id: 'switch', label: 'SWITCH: Fit Score', sub: '3-Tier Router', x: 664, y: 168, color: '#3B82F6', icon: <Split className="w-4 h-4" /> },

  // Branch A: >= 80
  { id: 'if2', label: 'IF 2: Ngân sách?', sub: '<= Budget Max', x: 834, y: 42, color: '#10B981', icon: <GitBranch className="w-4 h-4" /> },
  { id: 'fast_api', label: '[A1] Fast-Track', sub: 'POST NetViet HR', x: 1004, y: 12, color: '#EE4D2D', icon: <Database className="w-4 h-4" /> },
  { id: 'fast_mail', label: '[A1] Mời PV ngay', sub: 'Gmail Reply', x: 1170, y: 12, color: '#EA4335', icon: <Send className="w-4 h-4" /> },
  { id: 'bgd_api', label: '[A2] Chờ BGĐ', sub: 'POST NetViet HR', x: 1004, y: 92, color: '#F59E0B', icon: <Database className="w-4 h-4" /> },
  { id: 'bgd_mail', label: '[A2] Báo BGĐ', sub: 'Gmail Escalate', x: 1170, y: 92, color: '#EA4335', icon: <Send className="w-4 h-4" /> },

  // Branch B: 55-79
  { id: 'mid_api', label: '[B] Tiềm năng', sub: 'POST NetViet HR', x: 834, y: 168, color: '#0EA5E9', icon: <Database className="w-4 h-4" /> },
  { id: 'mid_wait', label: '[B] Wait 48h', sub: 'SLA Timer', x: 1004, y: 168, color: '#6366F1', icon: <Clock className="w-4 h-4" /> },
  { id: 'mid_sla', label: '[B] Nhắc HCNS', sub: 'SLA Alert Mail', x: 1170, y: 168, color: '#EA4335', icon: <Send className="w-4 h-4" /> },

  // Branch C: < 55
  { id: 'if3', label: 'IF 3: Vị trí khác?', sub: 'Alt Job Match', x: 834, y: 268, color: '#10B981', icon: <GitBranch className="w-4 h-4" /> },
  { id: 'alt_mail', label: '[C1] Gợi ý vị trí', sub: 'Gmail Reply', x: 1004, y: 268, color: '#A855F7', icon: <Send className="w-4 h-4" /> },

  // Offer Onboard shortcut
  { id: 'onboard_api', label: '[OFFER] Tạo NV', sub: 'POST /onboard', x: 504, y: 298, color: '#EE4D2D', icon: <UserPlus className="w-4 h-4" /> },
  { id: 'onboard_mail', label: '[OFFER] Welcome', sub: 'Send Pass@123', x: 674, y: 298, color: '#10B981', icon: <Send className="w-4 h-4" /> },
];

const EDGES: [string, string][] = [
  ['trigger', 'pdf'],
  ['pdf', 'gemini'],
  ['gemini', 'if1'],
  ['if1', 'switch'],
  ['switch', 'if2'],
  ['if2', 'fast_api'],
  ['fast_api', 'fast_mail'],
  ['if2', 'bgd_api'],
  ['bgd_api', 'bgd_mail'],
  ['switch', 'mid_api'],
  ['mid_api', 'mid_wait'],
  ['mid_wait', 'mid_sla'],
  ['switch', 'if3'],
  ['if3', 'alt_mail'],
  ['trigger', 'gemini'],
  ['gemini', 'onboard_api'],
  ['onboard_api', 'onboard_mail'],
];

export const N8nWorkflowScreenInScreen: React.FC = () => {
  const { language } = useLanguage();
  const [scenarioId, setScenarioId] = useState<string>('fast-track');
  const [stepIdx, setStepIdx] = useState<number>(99);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('gemini');

  const scenario = DEMO_SCENARIOS.find(s => s.id === scenarioId) || DEMO_SCENARIOS[0];

  useEffect(() => {
    if (!isRunning) return;
    const timer = setTimeout(() => {
      const next = stepIdx + 1;
      if (next >= scenario.activePath.length - 1) {
        const lastIdx = scenario.activePath.length - 1;
        setStepIdx(lastIdx);
        setSelectedNodeId(scenario.activePath[lastIdx]);
        setIsRunning(false);
      } else {
        setStepIdx(next);
        setSelectedNodeId(scenario.activePath[next]);
      }
    }, 420);
    return () => clearTimeout(timer);
  }, [isRunning, stepIdx, scenario]);

  const handleSelectScenario = (id: string) => {
    const nextScenario = DEMO_SCENARIOS.find(s => s.id === id) || DEMO_SCENARIOS[0];
    setScenarioId(id);
    setStepIdx(0);
    setSelectedNodeId(nextScenario.activePath[0]);
    setIsRunning(true);
  };

  const handleRun = () => {
    setStepIdx(0);
    setSelectedNodeId(scenario.activePath[0]);
    setIsRunning(true);
  };

  const visitedSet = new Set(scenario.activePath.slice(0, stepIdx + 1));
  const activeOutput = scenario.nodeOutputs[selectedNodeId] || scenario.nodeOutputs[scenario.activePath[0]];
  const selectedNodeMeta = NODES.find(n => n.id === selectedNodeId) || NODES[0];

  return (
    <div className="bg-[#0F141E] text-slate-100 flex flex-col">
      {/* Top n8n Style Control Bar */}
      <div className="px-4 py-3 bg-[#171E2C] border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="px-2 py-0.5 rounded bg-[#EE4D2D]/20 text-[#FF7A59] border border-[#EE4D2D]/40 text-[11px] font-mono font-bold">
            n8n v1.80.3 · Live Simulator
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            3 Workflows Active
          </span>
          <span className="text-xs text-slate-400 hidden sm:inline">
            · {scenario.candidateName} ({scenario.position})
          </span>
        </div>

        <button
          type="button"
          onClick={handleRun}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#EE4D2D] hover:bg-[#d94326] text-white text-xs font-bold shadow-md shadow-orange-600/30 transition-all cursor-pointer"
        >
          {isRunning ? <RotateCcw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-white" />}
          <span>{language === 'en' ? 'Run Workflow Simulation' : 'Chạy mô phỏng luồng n8n'}</span>
        </button>
      </div>

      {/* Interactive Scenario Selector Pills */}
      <div className="px-4 py-2.5 bg-[#131926] border-b border-slate-800/80 flex items-center gap-2 overflow-x-auto">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0">
          {language === 'en' ? 'Demo Cases:' : 'Chọn tình huống Demo:'}
        </span>
        {DEMO_SCENARIOS.map((sc) => {
          const active = sc.id === scenario.id;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => handleSelectScenario(sc.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border shrink-0 flex items-center gap-1.5 transition-all cursor-pointer ${
                active
                  ? 'bg-slate-800 text-white border-[#EE4D2D] shadow-xs'
                  : 'bg-slate-900/70 text-slate-400 border-slate-700/80 hover:text-slate-200 hover:border-slate-500'
              }`}
            >
              <span>{language === 'en' ? sc.labelEn : sc.labelVi}</span>
              <span className={`px-1.5 py-0.5 rounded text-[10px] border ${sc.badgeColor}`}>{sc.badge}</span>
            </button>
          );
        })}
      </div>

      {/* Main Split: n8n Dotted Canvas + Right JSON/Email Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: n8n Dotted Canvas */}
        <div
          className="lg:col-span-8 overflow-x-auto p-4 relative"
          style={{
            backgroundImage: 'radial-gradient(rgba(148,163,184,0.18) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        >
          <div className="relative" style={{ width: '1340px', height: '375px' }}>
            {/* SVG Edges */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {EDGES.map(([fromId, toId], idx) => {
                const a = NODES.find(n => n.id === fromId);
                const b = NODES.find(n => n.id === toId);
                if (!a || !b) return null;
                // Only draw trigger->gemini shortcut for offer-onboard scenario
                if (fromId === 'trigger' && toId === 'gemini' && scenario.id !== 'offer-onboard') return null;
                const x1 = a.x + 136;
                const y1 = a.y + 28;
                const x2 = b.x;
                const y2 = b.y + 28;
                const mx = (x1 + x2) / 2;
                const isEdgeActive =
                  visitedSet.has(fromId) &&
                  visitedSet.has(toId) &&
                  scenario.activePath.indexOf(toId) === scenario.activePath.indexOf(fromId) + 1;
                return (
                  <path
                    key={idx}
                    d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke={isEdgeActive ? '#10B981' : '#334155'}
                    strokeWidth={isEdgeActive ? 2.5 : 1.5}
                    strokeDasharray={isEdgeActive ? '6 3' : undefined}
                  />
                );
              })}
            </svg>

            {/* n8n Nodes */}
            {NODES.map((node) => {
              const isVisited = visitedSet.has(node.id);
              const isSelected = selectedNodeId === node.id;
              const out = scenario.nodeOutputs[node.id];
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => out && setSelectedNodeId(node.id)}
                  style={{ left: `${node.x}px`, top: `${node.y}px`, width: '136px' }}
                  className={`absolute rounded-xl p-2 text-left transition-all border cursor-pointer ${
                    isSelected
                      ? 'bg-[#1E293B] border-[#EE4D2D] ring-2 ring-[#EE4D2D]/40 shadow-lg'
                      : isVisited
                        ? 'bg-[#1A2436] border-emerald-500/70 shadow-md shadow-emerald-950/50'
                        : 'bg-[#141B29]/80 border-slate-700/70 opacity-45 hover:opacity-80'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0"
                      style={{ backgroundColor: node.color }}
                    >
                      {node.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-white truncate">{node.label}</div>
                      <div className="text-[10px] text-slate-400 truncate">{node.sub}</div>
                    </div>
                  </div>
                  {isVisited && out && (
                    <div className="mt-1.5 flex items-center justify-between text-[9.5px] font-mono text-emerald-400">
                      <span className="inline-flex items-center gap-0.5">
                        <CheckCircle2 className="w-3 h-3" /> OK
                      </span>
                      <span>{out.ms}ms</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Live Node JSON & Email Preview Inspector */}
        <div className="lg:col-span-4 bg-[#141A26] border-t lg:border-t-0 lg:border-l border-slate-800 p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#EE4D2D]" />
              <div>
                <div className="text-xs font-bold text-white">{selectedNodeMeta.label}</div>
                <div className="text-[11px] text-slate-400">
                  {language === 'en' ? 'Click any green node to inspect' : 'Bấm vào bất kỳ node xanh nào để xem data'}
                </div>
              </div>
            </div>
            {activeOutput && (
              <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-bold">
                {activeOutput.ms}ms
              </span>
            )}
          </div>

          {activeOutput && (
            <>
              <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-700/80 text-xs text-slate-200 font-medium">
                {activeOutput.summary}
              </div>

              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Output JSON Payload
                </div>
                <pre className="p-3 rounded-lg bg-[#0B0F17] border border-slate-800 text-[11px] font-mono text-emerald-300 overflow-x-auto max-h-44 leading-relaxed">
                  {JSON.stringify(activeOutput.json, null, 2)}
                </pre>
              </div>

              {activeOutput.emailPreview && (
                <div className="p-3 rounded-lg bg-white text-slate-800 border border-slate-200 text-xs space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-[#EE4D2D]">
                    <Mail className="w-3.5 h-3.5" /> Gmail Output Preview
                  </div>
                  <div className="text-[11px] text-slate-500">
                    To: <strong className="text-slate-800">{activeOutput.emailPreview.to}</strong>
                  </div>
                  <div className="font-bold text-slate-900">{activeOutput.emailPreview.subject}</div>
                  <div className="text-[11.5px] text-slate-600 whitespace-pre-line leading-relaxed border-t border-slate-100 pt-1.5">
                    {activeOutput.emailPreview.body}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
