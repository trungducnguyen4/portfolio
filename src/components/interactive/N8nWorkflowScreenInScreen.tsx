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
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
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
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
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
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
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
    labelVi: '4. Chưa khớp · Wait 24h & Hard-Delete',
    labelEn: '4. Low Fit · 24h Wait & Hard-Delete',
    badge: 'Fit 38/100',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    candidateName: 'Phạm Gia Bảo (Trùng SĐT · L2)',
    position: 'Performance Marketing · Auto-Screen',
    fitScore: 38,
    expectedSalary: '13.000.000 VNĐ',
    activePath: ['trigger', 'pdf', 'gemini', 'if1', 'switch', 'if3', 'alt_mail'],
    nodeOutputs: {
      trigger: { ms: 40, summary: 'Nhận CV ứng tuyển & chạy Transitive Duplicate Clustering (phát hiện trùng SĐT +84/09xx cụm L2)', json: { from: 'giabao.media@gmail.com', duplicate_count: 2, duplicate_match_type: 'phone', cluster_primary: true } },
      pdf: { ms: 170, summary: 'Trích xuất CV — kiểm tra quy tắc cứng (min_hands_on_months < 12)', json: { pages: 2, extracted_chars: 980, hands_on_months: 4 } },
      gemini: { ms: 630, summary: 'Fit 38/100 (<= 40) · Auto-Screen xếp hàng chờ từ chối qua n8n Wait 24h', json: { is_spam: false, is_valid_cv: true, name: 'Phạm Gia Bảo', ai_fit_score: 38, auto_screen_decision: 'auto_reject_pending', alt_position_suggested: 'Content Creator & Video Editor' } },
      if1: { ms: 3, summary: 'TRUE — CV hợp lệ, gắn cờ cụm trùng lặp', json: { branch: 'true', duplicate_group_key: 'dup_0909888777' } },
      switch: { ms: 4, summary: 'Nhánh 2: Chưa phù hợp (<= 40) → n8n Wait 24h', json: { matched_rule: 'Auto-Reject (<=40)', delay_hours: 24 } },
      if3: { ms: 4, summary: 'Hết 24h Wait → Gửi mail cảm ơn & chạy Hard-Delete hồ sơ rác', json: { wait_completed: '24h', hard_delete_after_send: true } },
      alt_mail: {
        ms: 270,
        summary: 'Đã gửi Gmail gợi ý vị trí khác & Hard-Delete hồ sơ khỏi DB chính',
        json: { ok: true, status: 'SENT', hard_deleted: true, audit_logged: true },
        emailPreview: {
          to: 'giabao.media@gmail.com',
          subject: '[NetViet Marketing Pro] Phản hồi hồ sơ & Gợi ý vị trí phù hợp hơn',
          body: 'Chào Phạm Gia Bảo,\nCảm ơn bạn đã ứng tuyển. Hồ sơ hiện chưa khớp vị trí Performance Marketing nhưng rất tiềm năng cho mảng Content Creator & Video Editor. Hẹn gặp lại bạn ở cơ hội phù hợp hơn!',
        },
      },
    },
  },
  {
    id: 'offer-onboard',
    labelVi: '5. Đồng ý Offer · Auto-Onboard',
    labelEn: '5. Offer Accepted · Auto-Onboard',
    badge: 'Zero-Touch',
    badgeColor: 'bg-orange-50 text-orange-700 border-orange-200',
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
  {
    id: 'approval-sla',
    labelVi: '6. Đơn Nghỉ/OT · Leo thang 24h/48h & Sync Công',
    labelEn: '6. Leave/OT · 24h/48h Escalation & Attendance Sync',
    badge: 'SLA 24h/48h',
    badgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
    candidateName: 'Đơn nghỉ phép #LV-11 · 3 ngày công',
    position: 'Leave / OT / WFH Auto-Escalation',
    fitScore: 100,
    expectedSalary: 'Auto Attendance Sync',
    activePath: ['leave_hook', 'sla_wait', 'escalate_sync'],
    nodeOutputs: {
      leave_hook: { ms: 32, summary: 'Webhook nhận đơn Nghỉ phép / OT / WFH mới & gán mốc SLA 24h / 48h', json: { event: 'approval.submitted', entity: 'leave_requests', request_id: 11, working_dates: ['2026-12-11', '2026-12-12', '2026-12-14'], sla_remind_at: '+24h', sla_escalate_at: '+48h' } },
      sla_wait: { ms: 12, summary: 'n8n Wait 24h (nhắc Leader duyệt) → 48h vẫn pending: kích hoạt Leo thang HCNS/BGĐ', json: { wait_stage: '48h_breach', escalation_level: 2, escalated_to: 'HCNS / BGĐ', audit_event: 'approval.auto_escalated' } },
      escalate_sync: {
        ms: 115,
        summary: 'Leo thang duyệt chốt → Tự động đồng bộ bảng công (xóa cờ đi muộn 25p, bỏ qua Chủ nhật) & ghi leave_balance_ledger',
        json: { ok: true, attendance_synced: 1, attendance_synced_days: 3, late_minutes_cleared: 25, ledger_delta: -3 },
        emailPreview: {
          to: 'hcns@netviet.vn, director@netviet.vn',
          subject: '[Leo thang 48h → HCNS/BGĐ] Đơn nghỉ phép #LV-11 & Đồng bộ bảng chấm công',
          body: 'Đơn nghỉ phép #LV-11 đã quá hạn SLA 48h và được tự động leo thang lên HCNS/BGĐ. Sau khi duyệt chốt, hệ thống đã tự động đồng bộ 3 ngày công vào bảng chấm công (bỏ qua Chủ nhật, tự xóa cờ đi muộn) và cập nhật sổ cái phép năm.',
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

const NODE_WIDTH = 122;

const NODES: CanvasNode[] = [
  { id: 'trigger', label: '1. Gmail Trigger', sub: 'CV / Offer Reply', x: 14, y: 158, color: '#EA4335', icon: <Mail className="w-3.5 h-3.5" /> },
  { id: 'pdf', label: '2. Extract PDF', sub: 'Read CV Text', x: 152, y: 158, color: '#64748B', icon: <FileText className="w-3.5 h-3.5" /> },
  { id: 'gemini', label: '3. Gemini 2.0 AI', sub: 'Score & JSON', x: 290, y: 158, color: '#8B5CF6', icon: <Sparkles className="w-3.5 h-3.5" /> },
  { id: 'if1', label: 'IF 1: Hợp lệ?', sub: 'Anti-Spam', x: 428, y: 158, color: '#10B981', icon: <GitBranch className="w-3.5 h-3.5" /> },
  { id: 'switch', label: 'SWITCH: Score', sub: '3-Tier Router', x: 566, y: 158, color: '#3B82F6', icon: <Split className="w-3.5 h-3.5" /> },

  // Branch A: >= 80
  { id: 'if2', label: 'IF 2: Ngân sách?', sub: '<= Budget Max', x: 708, y: 40, color: '#10B981', icon: <GitBranch className="w-3.5 h-3.5" /> },
  { id: 'fast_api', label: '[A1] Fast-Track', sub: 'POST NetViet HR', x: 850, y: 8, color: '#EE4D2D', icon: <Database className="w-3.5 h-3.5" /> },
  { id: 'fast_mail', label: '[A1] Mời PV', sub: 'Gmail Reply', x: 990, y: 8, color: '#EA4335', icon: <Send className="w-3.5 h-3.5" /> },
  { id: 'bgd_api', label: '[A2] Chờ BGĐ', sub: 'POST NetViet HR', x: 850, y: 84, color: '#F59E0B', icon: <Database className="w-3.5 h-3.5" /> },
  { id: 'bgd_mail', label: '[A2] Báo BGĐ', sub: 'Gmail Escalate', x: 990, y: 84, color: '#EA4335', icon: <Send className="w-3.5 h-3.5" /> },

  // Branch B: 55-79
  { id: 'mid_api', label: '[B] Tiềm năng', sub: 'POST NetViet HR', x: 708, y: 158, color: '#0EA5E9', icon: <Database className="w-3.5 h-3.5" /> },
  { id: 'mid_wait', label: '[B] Wait 48h', sub: 'SLA Timer', x: 850, y: 158, color: '#6366F1', icon: <Clock className="w-3.5 h-3.5" /> },
  { id: 'mid_sla', label: '[B] Nhắc HCNS', sub: 'SLA Alert Mail', x: 990, y: 158, color: '#EA4335', icon: <Send className="w-3.5 h-3.5" /> },

  // Branch C: < 55
  { id: 'if3', label: 'IF 3: Vị trí khác?', sub: 'Alt Job Match', x: 708, y: 248, color: '#10B981', icon: <GitBranch className="w-3.5 h-3.5" /> },
  { id: 'alt_mail', label: '[C1] Gợi ý vị trí', sub: 'Gmail Reply', x: 850, y: 248, color: '#A855F7', icon: <Send className="w-3.5 h-3.5" /> },

  // Offer Onboard shortcut
  { id: 'onboard_api', label: '[OFFER] Tạo NV', sub: 'POST /onboard', x: 428, y: 274, color: '#EE4D2D', icon: <UserPlus className="w-3.5 h-3.5" /> },
  { id: 'onboard_mail', label: '[OFFER] Welcome', sub: 'Send Pass@123', x: 566, y: 274, color: '#10B981', icon: <Send className="w-3.5 h-3.5" /> },

  // Approval SLA 24h/48h & Attendance Sync lane
  { id: 'leave_hook', label: '[HR] Đơn Nghỉ/OT', sub: 'Webhook SLA', x: 14, y: 274, color: '#E11D48', icon: <Clock className="w-3.5 h-3.5" /> },
  { id: 'sla_wait', label: 'Wait 24h / 48h', sub: 'Remind → BGĐ', x: 152, y: 274, color: '#F59E0B', icon: <GitBranch className="w-3.5 h-3.5" /> },
  { id: 'escalate_sync', label: 'Sync Bảng Công', sub: 'Ledger & Clear Late', x: 290, y: 274, color: '#0D9488', icon: <Database className="w-3.5 h-3.5" /> },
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
  ['leave_hook', 'sla_wait'],
  ['sla_wait', 'escalate_sync'],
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
    <div className="bg-white text-slate-900 flex flex-col">
      {/* Top n8n Light-Mode Editor Header */}
      <div className="px-4 py-3 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="px-2.5 py-0.5 rounded-md bg-[#EE4D2D]/10 text-[#EE4D2D] border border-[#EE4D2D]/30 text-[11px] font-mono font-extrabold">
            n8n v1.80.3 · Editor
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            5+ Workflows Active
          </span>
          <span className="text-xs text-slate-500 font-medium hidden sm:inline">
            · <strong className="text-slate-800">{scenario.candidateName}</strong> ({scenario.position})
          </span>
        </div>

        <button
          type="button"
          onClick={handleRun}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#EE4D2D] hover:bg-[#d94326] text-white text-xs font-bold shadow-xs shadow-orange-600/20 transition-all cursor-pointer"
        >
          {isRunning ? <RotateCcw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-white" />}
          <span>{language === 'en' ? 'Run Workflow Simulation' : 'Chạy mô phỏng luồng n8n'}</span>
        </button>
      </div>

      {/* Interactive Scenario Selector Pills (Light Mode) */}
      <div className="px-4 py-2.5 bg-slate-50/90 border-b border-slate-200 flex items-center gap-2 overflow-x-auto">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 shrink-0">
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
                  ? 'bg-white text-slate-900 border-[#EE4D2D] ring-1 ring-[#EE4D2D]/25 shadow-xs'
                  : 'bg-white/70 text-slate-600 border-slate-200 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              <span>{language === 'en' ? sc.labelEn : sc.labelVi}</span>
              <span className={`px-1.5 py-0.5 rounded text-[10px] border font-semibold ${sc.badgeColor}`}>{sc.badge}</span>
            </button>
          );
        })}
      </div>

      {/* Full-Width n8n Light Dotted Canvas (Nothing covering the workflow!) */}
      <div
        className="w-full overflow-x-auto p-4 sm:p-5 bg-white relative"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      >
        <div className="relative mx-auto" style={{ width: '1128px', height: '350px' }}>
          {/* SVG Edges */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {EDGES.map(([fromId, toId], idx) => {
              const a = NODES.find(n => n.id === fromId);
              const b = NODES.find(n => n.id === toId);
              if (!a || !b) return null;
              if (fromId === 'trigger' && toId === 'gemini' && scenario.id !== 'offer-onboard') return null;
              const x1 = a.x + NODE_WIDTH;
              const y1 = a.y + 26;
              const x2 = b.x;
              const y2 = b.y + 26;
              const mx = (x1 + x2) / 2;
              const isEdgeActive =
                visitedSet.has(fromId) &&
                visitedSet.has(toId) &&
                scenario.activePath.indexOf(toId) === scenario.activePath.indexOf(fromId) + 1;
              return (
                <g key={idx}>
                  <path
                    d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke={isEdgeActive ? '#10B981' : '#CBD5E1'}
                    strokeWidth={isEdgeActive ? 2.5 : 1.75}
                    strokeDasharray={isEdgeActive ? '6 3' : undefined}
                  />
                  <circle cx={x1} cy={y1} r={3} fill={isEdgeActive ? '#10B981' : '#94A3B8'} />
                  <circle cx={x2} cy={y2} r={3} fill={isEdgeActive ? '#10B981' : '#94A3B8'} />
                </g>
              );
            })}
          </svg>

          {/* n8n Light-Mode Nodes */}
          {NODES.map((node) => {
            const isVisited = visitedSet.has(node.id);
            const isSelected = selectedNodeId === node.id;
            const out = scenario.nodeOutputs[node.id];
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => out && setSelectedNodeId(node.id)}
                style={{ left: `${node.x}px`, top: `${node.y}px`, width: `${NODE_WIDTH}px` }}
                className={`absolute rounded-xl p-2 text-left transition-all border cursor-pointer ${
                  isSelected
                    ? 'bg-white border-[#EE4D2D] ring-2 ring-[#EE4D2D]/25 shadow-md z-10'
                    : isVisited
                      ? 'bg-white border-emerald-500 shadow-sm hover:shadow-md'
                      : 'bg-white/90 border-slate-200 opacity-55 hover:opacity-90 shadow-2xs'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-6 h-6 rounded-lg flex items-center justify-center text-white shrink-0 shadow-2xs"
                    style={{ backgroundColor: node.color }}
                  >
                    {node.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10.5px] font-extrabold text-slate-900 truncate">{node.label}</div>
                    <div className="text-[9.5px] text-slate-500 truncate font-medium">{node.sub}</div>
                  </div>
                </div>
                {isVisited && out && (
                  <div className="mt-1.5 pt-1 border-t border-slate-100 flex items-center justify-between text-[9px] font-mono font-bold text-emerald-600">
                    <span className="inline-flex items-center gap-0.5">
                      <CheckCircle2 className="w-2.5 h-2.5" /> OK
                    </span>
                    <span>{out.ms}ms</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Compact Node Output & Email Inspector (Below Canvas, Light Theme) */}
      <div className="bg-slate-50/80 border-t border-slate-200 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-200/80">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#EE4D2D]" />
            <span className="text-xs font-extrabold text-slate-900">{selectedNodeMeta.label}</span>
            <span className="text-[11px] text-slate-500">
              — {language === 'en' ? 'Click any green node above to inspect output' : 'Bấm vào bất kỳ node xanh nào phía trên để xem dữ liệu đầu ra'}
            </span>
          </div>
          {activeOutput && (
            <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-mono font-bold">
              Executed in {activeOutput.ms}ms
            </span>
          )}
        </div>

        {activeOutput && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* Left: Summary + Optional Gmail Preview */}
            <div className="lg:col-span-6 space-y-3">
              <div className="p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 font-medium leading-relaxed shadow-2xs">
                <strong className="text-slate-900">Action:</strong> {activeOutput.summary}
              </div>

              {activeOutput.emailPreview && (
                <div className="p-3 rounded-xl bg-white text-slate-800 border border-slate-200 text-xs space-y-1.5 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase text-[#EE4D2D]">
                    <Mail className="w-3.5 h-3.5" /> Gmail Output Preview
                  </div>
                  <div className="text-[11px] text-slate-500">
                    To: <strong className="text-slate-900">{activeOutput.emailPreview.to}</strong>
                  </div>
                  <div className="font-bold text-slate-900">{activeOutput.emailPreview.subject}</div>
                  <div className="text-[11.5px] text-slate-600 whitespace-pre-line leading-relaxed border-t border-slate-100 pt-1.5">
                    {activeOutput.emailPreview.body}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Light-Theme Output JSON Payload */}
            <div className="lg:col-span-6">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                Output JSON Payload
              </div>
              <pre className="p-3 rounded-xl bg-white border border-slate-200 text-[11px] font-mono text-slate-800 overflow-x-auto max-h-44 leading-relaxed shadow-2xs">
                {JSON.stringify(activeOutput.json, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
