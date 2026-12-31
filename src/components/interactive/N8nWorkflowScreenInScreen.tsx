import React, { useState, useEffect } from 'react';
import {
  Play,
  GitBranch,
  Split,
  Clock,
  CheckCircle2,
  RotateCcw,
  Terminal,
  Mail,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const GmailLogo: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path fill="#4285F4" d="M2 6.5V18a2 2 0 0 0 2 2h2V10.5l6 4.5 6-4.5V20h2a2 2 0 0 0 2-2V6.5c0-1.6-1.8-2.5-3.1-1.5L12 10.2 5.1 5C3.8 4 2 4.9 2 6.5Z" />
    <path fill="#34A853" d="M18 10.5V20h2a2 2 0 0 0 2-2V6.5l-4 4Z" />
    <path fill="#FBBC05" d="M18 10.5l4-4c0-1.6-1.8-2.5-3.1-1.5L18 5.7v4.8Z" />
    <path fill="#EA4335" d="M6 10.5V5.7L12 10.2l6-4.5v4.8l-6 4.5-6-4.5Z" />
    <path fill="#C5221F" d="M2 6.5c0-1.6 1.8-2.5 3.1-1.5L6 5.7v4.8l-4-4Z" />
  </svg>
);

const CloudflareLogo: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path fill="#F38020" d="M16.5 16.5h-11c-1.9 0-3.5-1.5-3.5-3.4 0-1.7 1.2-3.1 2.9-3.4C5.4 7.3 7.5 5.5 10 5.5c2.2 0 4.1 1.4 4.8 3.4.5-.2 1.1-.4 1.7-.4 2.2 0 4 1.8 4 4s-1.8 4-4 4Z" />
    <path fill="#FAAE40" d="M18.8 11.4c-.4-.1-.9-.2-1.3-.2-2 0-3.6 1.5-3.8 3.4h7.3c.6 0 1-.4 1-1 0-1.1-.8-2-1.9-2.2h-1.3Z" />
  </svg>
);

const N8nWebhookLogo: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="6" cy="12" r="2.6" fill="none" stroke="#EA4B71" strokeWidth="2.2" />
    <circle cx="18" cy="7" r="2.6" fill="none" stroke="#EA4B71" strokeWidth="2.2" />
    <circle cx="18" cy="17" r="2.6" fill="none" stroke="#EA4B71" strokeWidth="2.2" />
    <path d="M8.5 11L15.5 8M8.5 13L15.5 16" stroke="#EA4B71" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const PdfFileLogo: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path fill="#E11D48" d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" />
    <path fill="#FDA4AF" d="M14 2v5h5l-5-5Z" />
    <text x="12" y="16.5" textAnchor="middle" fill="#ffffff" fontSize="6.5" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">PDF</text>
  </svg>
);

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
    labelVi: '1. CV xịn · Mời PV ngay',
    labelEn: '1. Top CV · Fast-Track',
    badge: 'Fit 91',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    candidateName: 'Nguyễn Minh Anh',
    position: 'Performance Marketing Specialist',
    fitScore: 91,
    expectedSalary: '18.000.000 VNĐ',
    activePath: ['trigger', 'pdf', 'gemini', 'if1', 'switch', 'if2', 'fast_api', 'fast_mail'],
    nodeOutputs: {
      trigger: { ms: 42, summary: 'Nhận email ứng tuyển mới kèm file CV PDF (245 KB)', json: { from: 'minhanh.mkt@gmail.com', subject: 'Ứng tuyển Performance Marketing — Nguyễn Minh Anh', attachment: 'CV_NguyenMinhAnh_PerfMKT.pdf' } },
      pdf: { ms: 185, summary: 'Cloudflare AI.toMarkdown trích xuất 1,420 ký tự từ CV PDF', json: { engine: 'CF AI.toMarkdown', pages: 2, extracted_chars: 1420, links: ['https://behance.net/minhanh-ads'] } },
      gemini: { ms: 420, summary: 'Cloudflare Workers AI (@cf/meta/llama-3.1-8b-instruct) chấm Fit 91/100 · Trong ngân sách (18tr <= 25tr)', json: { model: '@cf/meta/llama-3.1-8b-instruct', is_spam: false, is_valid_cv: true, name: 'Nguyễn Minh Anh', phone: '0908123456', position: 'Performance Marketing Specialist', department: 'Phòng Marketing', expected_salary: '18.000.000 VNĐ', salary_over_budget: false, ai_fit_score: 91, ai_skills: ['Meta Ads', 'TikTok Ads', 'ROAS 4.2x', 'GA4'], ai_recommendation: 'Fast-Track' } },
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
    labelVi: '2. Đòi lương cao · Xin BGĐ',
    labelEn: '2. Over Budget · Ask CEO',
    badge: 'Vượt trần',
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
    labelVi: '3. Quên duyệt · Nhắc 48h',
    labelEn: '3. Pending · 48h Alert',
    badge: 'SLA 48h',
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
    labelVi: '4. Rớt vòng · Tự xóa 24h',
    labelEn: '4. Low Fit · Auto-Clean',
    badge: '24h Wait',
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
    labelVi: '5. Nhận Offer · Tạo acc tự động',
    labelEn: '5. Offer OK · Auto-Onboard',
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
    labelVi: '6. Đơn Nghỉ/OT · Leo thang SLA',
    labelEn: '6. Leave/OT · SLA Escalation',
    badge: '24h/48h',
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

const NODE_SIZE = 62;

const NODES: CanvasNode[] = [
  { id: 'trigger', label: 'Gmail Trigger', sub: 'CV / Offer Reply', x: 30, y: 150, color: '#EA4335', icon: <GmailLogo className="w-8 h-8" /> },
  { id: 'pdf', label: 'AI.toMarkdown', sub: 'CF PDF Extract', x: 170, y: 150, color: '#F38020', icon: <PdfFileLogo className="w-7 h-7" /> },
  { id: 'gemini', label: 'CF Workers AI', sub: 'Llama 3.1 8B JSON', x: 310, y: 150, color: '#F38020', icon: <CloudflareLogo className="w-8 h-8" /> },
  { id: 'if1', label: 'IF: Valid CV?', sub: 'Anti-Spam', x: 450, y: 150, color: '#16A34A', icon: <GitBranch className="w-6 h-6 text-emerald-600" /> },
  { id: 'switch', label: 'Switch Score', sub: '3-Tier Router', x: 590, y: 150, color: '#2563EB', icon: <Split className="w-6 h-6 text-blue-600" /> },

  // Branch A: >= 80
  { id: 'if2', label: 'IF: Budget?', sub: '<= Budget Max', x: 730, y: 40, color: '#16A34A', icon: <GitBranch className="w-6 h-6 text-emerald-600" /> },
  { id: 'fast_api', label: 'Fast-Track', sub: 'Cloudflare Worker', x: 870, y: 4, color: '#F38020', icon: <CloudflareLogo className="w-8 h-8" /> },
  { id: 'fast_mail', label: 'Invite Interview', sub: 'Gmail Reply', x: 1010, y: 4, color: '#EA4335', icon: <GmailLogo className="w-8 h-8" /> },
  { id: 'bgd_api', label: 'Exec Approval', sub: 'Cloudflare Worker', x: 870, y: 102, color: '#F38020', icon: <CloudflareLogo className="w-8 h-8" /> },
  { id: 'bgd_mail', label: 'Alert Director', sub: 'Gmail Escalate', x: 1010, y: 102, color: '#EA4335', icon: <GmailLogo className="w-8 h-8" /> },

  // Branch B: 55-79
  { id: 'mid_api', label: 'Potential Pool', sub: 'Cloudflare Worker', x: 730, y: 198, color: '#F38020', icon: <CloudflareLogo className="w-8 h-8" /> },
  { id: 'mid_wait', label: 'Wait 48h', sub: 'SLA Timer', x: 870, y: 198, color: '#6366F1', icon: <Clock className="w-6 h-6 text-indigo-600" /> },
  { id: 'mid_sla', label: 'SLA Alert', sub: 'Gmail Remind', x: 1010, y: 198, color: '#EA4335', icon: <GmailLogo className="w-8 h-8" /> },

  // Branch C: < 55
  { id: 'if3', label: 'Wait 24h', sub: 'Auto-Reject', x: 730, y: 300, color: '#16A34A', icon: <Clock className="w-6 h-6 text-amber-600" /> },
  { id: 'alt_mail', label: 'Alt Role Mail', sub: 'Gmail & Delete', x: 870, y: 300, color: '#EA4335', icon: <GmailLogo className="w-8 h-8" /> },

  // Offer Onboard shortcut
  { id: 'onboard_api', label: 'Auto-Onboard', sub: 'Cloudflare D1', x: 450, y: 300, color: '#F38020', icon: <CloudflareLogo className="w-8 h-8" /> },
  { id: 'onboard_mail', label: 'Welcome Mail', sub: 'Gmail Pass@123', x: 590, y: 300, color: '#EA4335', icon: <GmailLogo className="w-8 h-8" /> },

  // Approval SLA 24h/48h & Attendance Sync lane
  { id: 'leave_hook', label: 'Leave / OT', sub: 'n8n Webhook', x: 30, y: 300, color: '#EA4B71', icon: <N8nWebhookLogo className="w-7 h-7" /> },
  { id: 'sla_wait', label: 'Wait 24h / 48h', sub: 'Remind → BGĐ', x: 170, y: 300, color: '#F59E0B', icon: <Clock className="w-6 h-6 text-amber-600" /> },
  { id: 'escalate_sync', label: 'Sync Calendar', sub: 'Cloudflare D1', x: 310, y: 300, color: '#F38020', icon: <CloudflareLogo className="w-8 h-8" /> },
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
    }, 900);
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

      {/* 6 Among Us Emergency-Style 3D Red Arcade Buttons */}
      <div className="px-4 py-4 bg-[#fffdf8] border-b border-slate-200/90 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-slate-600">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
            {language === 'en'
              ? 'PRESS AN EMERGENCY DEMO BUTTON (6 SCENARIOS):'
              : 'BẤM NÚT ĐỎ ĐỂ CHẠY THỬ 6 TÌNH HUỐNG THỰC TẾ:'}
          </span>
          <span className="hidden sm:inline text-[11px] font-bold text-slate-400">
            {language === 'en' ? 'Click any red button to fire the flow' : 'Bấm nút đỏ bất kỳ để kích hoạt luồng'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {DEMO_SCENARIOS.map((sc, idx) => {
            const active = sc.id === scenario.id;
            const shortTitle = (language === 'en' ? sc.labelEn : sc.labelVi).replace(/^\d+\.\s*/, '');
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSelectScenario(sc.id)}
                className={`group flex flex-col items-center text-center p-2.5 rounded-2xl border-[1.5px] transition-all cursor-pointer ${
                  active
                    ? 'bg-red-50/90 border-red-400 shadow-sm'
                    : 'bg-white border-slate-200/90 hover:border-red-300 hover:bg-red-50/30'
                }`}
              >
                {/* Metallic Bezel Housing */}
                <div className="relative p-1.5 rounded-full bg-gradient-to-b from-slate-200 to-slate-400 border border-slate-500/50 shadow-inner">
                  {/* 3D Glossy Red Emergency Button */}
                  <span
                    className={`relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-b from-[#ff4d4d] via-[#ef4444] to-[#b91c1c] text-white font-black text-base border border-[#7f1d1d] transition-all duration-150 ${
                      active
                        ? 'translate-y-[3px] shadow-[0_2px_0_#7f1d1d,0_0_16px_rgba(239,68,68,0.65)] ring-4 ring-red-400/40'
                        : 'shadow-[0_5px_0_#7f1d1d,0_8px_14px_rgba(185,28,28,0.32)] group-hover:from-[#ff6666] group-active:translate-y-[4px] group-active:shadow-[0_1px_0_#7f1d1d]'
                    }`}
                  >
                    {/* Top-left glossy highlight */}
                    <span
                      className="absolute top-1.5 left-2.5 w-4 h-2 rounded-full bg-white/45 -rotate-25 pointer-events-none"
                      aria-hidden="true"
                    />
                    <span className="relative z-10 drop-shadow-[0_1px_1px_rgba(0,0,0,0.45)] font-mono">
                      0{idx + 1}
                    </span>
                  </span>
                </div>

                {/* Short Punchy Label */}
                <span className="mt-2.5 text-[11px] font-extrabold text-slate-900 leading-snug line-clamp-2">
                  {shortTitle}
                </span>

                {/* Compact Badge */}
                <span className={`mt-1 px-2 py-0.5 rounded-full text-[9.5px] font-black border ${sc.badgeColor}`}>
                  {sc.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Width Pure White Canvas (Clean n8n style, no dot grid) */}
      <div className="w-full overflow-x-auto p-5 sm:p-6 bg-white relative">
        <div className="relative mx-auto" style={{ width: '1120px', height: '405px' }}>
          {/* SVG Edges */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {EDGES.map(([fromId, toId], idx) => {
              const a = NODES.find(n => n.id === fromId);
              const b = NODES.find(n => n.id === toId);
              if (!a || !b) return null;
              if (fromId === 'trigger' && toId === 'gemini' && scenario.id !== 'offer-onboard') return null;
              const x1 = a.x + NODE_SIZE;
              const y1 = a.y + NODE_SIZE / 2;
              const x2 = b.x;
              const y2 = b.y + NODE_SIZE / 2;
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
                    stroke={isEdgeActive ? '#10B981' : '#94A3B8'}
                    strokeWidth={isEdgeActive ? 2.4 : 1.5}
                    strokeDasharray={isEdgeActive ? '6 3' : undefined}
                    className={isEdgeActive ? 'fx-edge-flow' : undefined}
                  />
                  <circle cx={x1} cy={y1} r={3.5} fill={isEdgeActive ? '#10B981' : '#94A3B8'} />
                  <circle cx={x2} cy={y2} r={3.5} fill={isEdgeActive ? '#10B981' : '#94A3B8'} />
                </g>
              );
            })}
          </svg>

          {/* Clean n8n-Style Square Brand Logo Nodes with Label Underneath */}
          {NODES.map((node) => {
            const isVisited = visitedSet.has(node.id);
            const isSelected = selectedNodeId === node.id;
            const out = scenario.nodeOutputs[node.id];
            return (
              <div
                key={node.id}
                style={{ left: `${node.x}px`, top: `${node.y}px`, width: `${NODE_SIZE}px` }}
                className="absolute flex flex-col items-center"
              >
                <button
                  type="button"
                  onClick={() => out && setSelectedNodeId(node.id)}
                  style={{ width: `${NODE_SIZE}px`, height: `${NODE_SIZE}px` }}
                  className={`relative rounded-[14px] flex items-center justify-center transition-all border cursor-pointer bg-white ${
                    isSelected
                      ? 'border-[#EE4D2D] ring-2 ring-[#EE4D2D]/25 shadow-md z-10'
                      : isVisited
                        ? 'border-emerald-500 shadow-sm hover:shadow-md'
                        : 'border-slate-300 opacity-70 hover:opacity-100 hover:border-slate-400'
                  }`}
                >
                  {node.icon}
                  {isVisited && out && (
                    <span className="fx-pop absolute -top-2 -right-2 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-mono font-bold shadow-xs">
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      {out.ms}
                    </span>
                  )}
                </button>
                <div className="mt-1.5 text-center w-[112px] pointer-events-none">
                  <div className="text-[11px] font-bold text-slate-800 leading-tight truncate">
                    {node.label}
                  </div>
                  <div className="text-[9.5px] text-slate-400 leading-tight truncate">
                    {node.sub}
                  </div>
                </div>
              </div>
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
          <div key={`${scenario.id}-${selectedNodeId}`} className="fx-rise grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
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
