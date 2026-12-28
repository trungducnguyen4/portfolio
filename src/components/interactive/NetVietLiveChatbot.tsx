import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Loader2, ExternalLink, Info, ShieldCheck, User } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const API_BASE = 'https://nexrall-hr-demo.netviettv-hr-manager.workers.dev';

interface ChatMsg {
  role: 'user' | 'assistant';
  content: string;
  meta?: string;
}

const DEMO_ACCOUNTS = {
  employee: { login: 'nhanvien', password: '123456', labelVi: 'Nhân viên', labelEn: 'Employee' },
  admin: { login: 'admin', password: '123456', labelVi: 'Admin (BGĐ)', labelEn: 'Admin (Exec)' },
} as const;

export const NetVietLiveChatbot: React.FC = () => {
  const { language } = useLanguage();
  const [role, setRole] = useState<'employee' | 'admin'>('admin');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [tokens, setTokens] = useState<Partial<Record<'employee' | 'admin', string>>>({});
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: 'assistant',
      content:
        language === 'en'
          ? 'Hi! I am the live NetViet HR AI Copilot connected directly to the demo backend. Ask me about September 2026 attendance, payroll, open positions, or leave policies!'
          : 'Chào bạn! Mình là **NetViet HR AI Copilot** kết nối trực tiếp API demo. Bạn hãy thử hỏi về **chấm công / bảng lương tháng 9/2026**, vị trí tuyển dụng hoặc quy định nghỉ phép nhé!',
    },
  ]);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  const quickPrompts =
    language === 'en'
      ? [
          'Attendance summary for September 2026',
          'Payroll overview for September 2026',
          'Which job openings are currently open?',
          'Annual leave policy?',
        ]
      : [
          'Tình hình chấm công tháng 9/2026',
          'Tổng quan bảng lương tháng 9/2026',
          'Hiện đang mở tuyển vị trí nào?',
          'Quy định nghỉ phép năm',
        ];

  const getToken = async (targetRole: 'employee' | 'admin'): Promise<string> => {
    if (tokens[targetRole]) return tokens[targetRole] as string;
    const creds = DEMO_ACCOUNTS[targetRole];
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login: creds.login, password: creds.password }),
    });
    if (!res.ok) {
      throw new Error(`Login HTTP ${res.status}`);
    }
    const data = await res.json();
    const token = data?.token || data?.accessToken;
    if (!token) throw new Error('Missing auth token');
    setTokens((prev) => ({ ...prev, [targetRole]: token }));
    return token;
  };

  const sendMessage = async (rawText?: string) => {
    const text = (rawText ?? input).trim();
    if (!text || loading) return;

    const nextHistory = [...messages, { role: 'user' as const, content: text }];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const token = await getToken(role);
      const started = performance.now();
      const res = await fetch(`${API_BASE}/api/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          message: text,
          history: nextHistory.slice(-6).map((m) => ({ role: m.role, content: m.content })),
          conversationId: `portfolio-demo-${role}`,
          stream: false,
        }),
      });

      const data = await res.json().catch(() => ({}));
      const elapsed = Math.round(performance.now() - started);

      if (!res.ok) {
        const errMsg = data?.error || data?.message || `HTTP ${res.status}`;
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content:
              language === 'en'
                ? `API returned an error (${errMsg}). You can also test directly in the full NetViet HR Live Demo.`
                : `API phản hồi lỗi (${errMsg}). Bạn cũng có thể mở trực tiếp bản Live Demo NetViet HR để trải nghiệm đầy đủ.`,
          },
        ]);
        return;
      }

      const replyText =
        data?.answer ||
        data?.reply ||
        data?.message ||
        data?.text ||
        (typeof data?.content === 'string' ? data.content : '') ||
        JSON.stringify(data, null, 2);

      const modelName = data?.model || data?.provider || '';
      const meta = [modelName, `${elapsed}ms`, DEMO_ACCOUNTS[role].login].filter(Boolean).join(' · ');

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: String(replyText), meta },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            language === 'en'
              ? 'Could not reach the live API directly from this browser origin (CORS or network). Please click "Open Full Demo" to chat directly with the live backend.'
              : 'Trình duyệt hiện bị chặn CORS khi gọi chéo sang API demo hoặc lỗi mạng. Bạn bấm nút **"Mở Full Demo"** bên góc phải để chat trực tiếp trên server thật nhé!',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-xs overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 bg-[#f7fafc] border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#7c9eb2] to-[#b8a9c9] text-white flex items-center justify-center shrink-0">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#2d3748] flex items-center gap-1.5">
              <span>NetViet HR AI Chatbot (Live API)</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 fx-twinkle" />
            </div>
            <div className="text-[10.5px] font-mono text-[#718096]">
              POST /api/ai/chat · Tool-Layer RBAC
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Role Switcher */}
          <div className="inline-flex items-center rounded-xl bg-[#edf3f7] p-0.5 border border-[#c3d6e3] text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setRole('employee')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                role === 'employee'
                  ? 'bg-white text-[#2d3748] shadow-xs'
                  : 'text-[#718096] hover:text-[#2d3748]'
              }`}
            >
              <User className="w-3 h-3" />
              {language === 'en' ? DEMO_ACCOUNTS.employee.labelEn : DEMO_ACCOUNTS.employee.labelVi}
            </button>
            <button
              type="button"
              onClick={() => setRole('admin')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                role === 'admin'
                  ? 'bg-white text-[#2d3748] shadow-xs'
                  : 'text-[#718096] hover:text-[#2d3748]'
              }`}
            >
              <ShieldCheck className="w-3 h-3 text-[#5b7f95]" />
              {language === 'en' ? DEMO_ACCOUNTS.admin.labelEn : DEMO_ACCOUNTS.admin.labelVi}
            </button>
          </div>

          <a
            href={API_BASE}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#7c9eb2] hover:bg-[#688ca2] text-white text-[11px] font-bold transition-colors"
          >
            <ExternalLink className="w-3 h-3" />
            <span>{language === 'en' ? 'Open Full Demo' : 'Mở Full Demo'}</span>
          </a>
        </div>
      </div>

      {/* September Data Notice Banner */}
      <div className="px-4 py-2 bg-[#edf3f7] border-b border-[#c3d6e3]/70 flex items-center gap-2 text-[11.5px] text-[#364c5b]">
        <Info className="w-3.5 h-3.5 text-[#5b7f95] shrink-0" />
        <span>
          {language === 'en' ? (
            <>
              <strong>Tip:</strong> Ask about <strong>September 2026 data</strong> (attendance, payroll, headcount) — it has the <strong>cleanest dataset</strong>.
            </>
          ) : (
            <>
              <strong>Lưu ý:</strong> Hãy hỏi về <strong>dữ liệu tháng 9/2026</strong> (chấm công, bảng lương, nhân sự...) vì đây là tháng có <strong>data sạch nhất</strong>!
            </>
          )}
        </span>
      </div>

      {/* Messages Area */}
      <div ref={listRef} className="p-4 space-y-3 max-h-64 overflow-y-auto bg-[#fafcfe]">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`fx-rise flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'bg-[#7c9eb2] text-white font-medium'
                  : 'bg-white text-[#2d3748] border border-slate-200 shadow-2xs'
              }`}
            >
              <div>{msg.content.replace(/\*\*/g, '')}</div>
              {msg.meta && (
                <div className="mt-1 pt-1 border-t border-slate-100 text-[9.5px] font-mono text-[#718096]">
                  {msg.meta}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white border border-slate-200 text-xs text-[#5b7f95]">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>{language === 'en' ? 'Calling NetViet AI API...' : 'Đang gọi API NetViet AI...'}</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="px-4 py-2 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto">
        {quickPrompts.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => sendMessage(p)}
            disabled={loading}
            className="px-2.5 py-1 rounded-lg bg-[#f0f4f8] hover:bg-[#dce7ef] text-[11px] font-semibold text-[#456072] shrink-0 transition-colors cursor-pointer disabled:opacity-50"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="px-4 py-3 bg-[#f7fafc] border-t border-slate-200 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            language === 'en'
              ? 'Ask about September 2026 attendance, payroll, policies...'
              : 'Hỏi về chấm công, lương tháng 9/2026, quy định...'
          }
          className="flex-1 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-[#2d3748] placeholder:text-[#a0aec0] focus:outline-none focus:border-[#7c9eb2]"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#7c9eb2] hover:bg-[#688ca2] text-white text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          <span>{language === 'en' ? 'Send' : 'Gửi'}</span>
        </button>
      </form>
    </div>
  );
};
