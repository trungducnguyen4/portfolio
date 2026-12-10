import React, { useRef, useState } from 'react';
import {
  LayoutDashboard,
  Clock,
  CalendarDays,
  CheckSquare,
  Wallet,
  Users,
  MapPin,
  Bot,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  XCircle,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import {
  INITIAL_NETVIET_RADAR_PINS,
  NETVIET_CHIPS_BY_ROLE,
  resolveNetVietCopilotReply,
} from '../../data/interactiveDemoData';
import type { NetVietChatReply, NetVietRadarPin } from '../../data/interactiveDemoData';

interface ChatMessageItem {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  meta?: Omit<NetVietChatReply, 'text'>;
  actionConfirmed?: boolean;
}

const renderSimpleMarkdown = (text: string) => {
  const lines = text.split('\n');
  return lines.map((line, lIdx) => {
    const parts = line.split(/(\*\*.*?\*\*|`.*?`|\*.*?\*)/g);
    return (
      <p key={lIdx} className={lIdx > 0 ? 'mt-1.5' : ''}>
        {parts.map((part, pIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={pIdx} className="font-bold text-slate-900">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code
                key={pIdx}
                className="px-1 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[10px] text-rose-700 font-semibold"
              >
                {part.slice(1, -1)}
              </code>
            );
          }
          if (part.startsWith('*') && part.endsWith('*')) {
            return (
              <em key={pIdx} className="italic">
                {part.slice(1, -1)}
              </em>
            );
          }
          return part;
        })}
      </p>
    );
  });
};

export const NetVietScreenInScreen: React.FC = () => {
  // === DASHBOARD & GPS RADAR STATE ===
  const [pins, setPins] = useState<NetVietRadarPin[]>(INITIAL_NETVIET_RADAR_PINS);
  const [checkedInCount, setCheckedInCount] = useState(29);
  const totalEmployees = 39;
  const [gpsFeedback, setGpsFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  // === AI COPILOT CHATBOT STATE ===
  const [chatRole, setChatRole] = useState<'director' | 'employee'>('director');
  const [chatInput, setChatInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const idCounterRef = useRef<number>(1);
  const nextId = (prefix: string) => {
    idCounterRef.current += 1;
    return `${prefix}-${idCounterRef.current}`;
  };
  const [messages, setMessages] = useState<ChatMessageItem[]>([
    {
      id: 'm-welcome',
      sender: 'assistant',
      text: 'Xin chào **Quản trị viên**. Tôi là **Director Insights** — trợ lý AI kết nối 24 Native Tools & Hybrid RAG. Hãy thử bấm các gợi ý bên trên hoặc chuyển sang vai trò **Nhân viên** để test bảo mật **Tool-Layer RBAC**!',
      meta: {
        provider: 'edge-guardrail',
        latencyMs: 15,
        tokens: 94,
        citation: 'NetViet HR • Policy & AI Assistant',
      },
    },
  ]);

  const checkInPct = Math.min(100, Math.round((checkedInCount / totalEmployees) * 100));
  const ringR = 28;
  const ringCirc = 2 * Math.PI * ringR;
  const ringFill = (checkInPct / 100) * ringCirc;

  const handleSimulateGpsCheckin = (mode: 'inside' | 'outside') => {
    const newId = nextId('sim');
    if (mode === 'inside') {
      const simPin: NetVietRadarPin = {
        id: newId,
        name: 'Bạn (Demo Check-in)',
        dept: 'Kỹ thuật / AI',
        office: 'hcm',
        distanceMeters: 42,
        time: 'Vừa xong',
        inRange: true,
        x: 59,
        y: 62,
        isSimulated: true,
      };
      setPins((prev) => [...prev.filter((p) => !p.isSimulated), simPin]);
      setCheckedInCount((c) => Math.min(totalEmployees, c === 29 ? 30 : c));
      setGpsFeedback({
        ok: true,
        message:
          'Haversine GPS: 42m ≤ 150m (VP HCM — UNIASIA) → Check-in thành công, đã ghi vào Cloudflare D1!',
      });
    } else {
      const simPin: NetVietRadarPin = {
        id: newId,
        name: 'Bạn (Ngoài phạm vi)',
        dept: 'Kỹ thuật / AI',
        office: 'hcm',
        distanceMeters: 310,
        time: 'Bị chặn',
        inRange: false,
        x: 91,
        y: 16,
        isSimulated: true,
      };
      setPins((prev) => [...prev.filter((p) => !p.isSimulated), simPin]);
      setGpsFeedback({
        ok: false,
        message:
          'Haversine GPS: 310m > 150m → Từ chối chấm công ngoài bán kính văn phòng (Anti-spoof geofence).',
      });
    }
  };

  const scrollToBottom = () => {
    window.setTimeout(() => {
      if (chatScrollRef.current) {
        chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
      }
    }, 60);
  };

  const handleSendChat = (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || isStreaming) return;

    const userMsg: ChatMessageItem = {
      id: nextId('u'),
      sender: 'user',
      text: clean,
    };
    setMessages((prev) => [...prev, userMsg]);
    setChatInput('');
    setIsStreaming(true);
    scrollToBottom();

    const reply = resolveNetVietCopilotReply(clean, chatRole);
    window.setTimeout(() => {
      const assistantMsg: ChatMessageItem = {
        id: nextId('a'),
        sender: 'assistant',
        text: reply.text,
        meta: {
          provider: reply.provider,
          latencyMs: reply.latencyMs,
          tokens: reply.tokens,
          toolCalled: reply.toolCalled,
          citation: reply.citation,
          blocked403: reply.blocked403,
          actionCard: reply.actionCard,
        },
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsStreaming(false);
      scrollToBottom();
    }, 480);
  };

  const handleSwitchChatRole = (nextRole: 'director' | 'employee') => {
    setChatRole(nextRole);
    setMessages([
      {
        id: nextId('role'),
        sender: 'assistant',
        text:
          nextRole === 'director'
            ? 'Đã chuyển sang phiên **Quản trị viên / Giám đốc** (`role: admin`). Toàn quyền sử dụng 24 Tools điều hành, kiểm toán lương và so sánh phòng ban.'
            : 'Đã chuyển sang phiên **Nhân viên** (`role: employee`). Chỉ truy vấn được dữ liệu cá nhân (phép năm, phiếu lương, đơn nghỉ). Hãy bấm chip **🛡️ Test RBAC** bên trên để kiểm chứng chặn Prompt Injection!',
        meta: {
          provider: 'edge-guardrail',
          latencyMs: 12,
          tokens: 68,
          citation: `JWT Role Context · ${nextRole === 'director' ? 'ADMIN' : 'EMPLOYEE'}`,
        },
      },
    ]);
  };

  const hcmPins = pins.filter((p) => p.office === 'hcm');
  const hnPins = pins.filter((p) => p.office === 'hn');

  return (
    <div className="flex flex-col lg:flex-row min-h-[600px] bg-[#F4F6FA] text-slate-900">
      {/* Authentic NetViet HR Dark Slate Sidebar */}
      <aside className="lg:w-48 bg-[#0F172A] text-slate-300 flex flex-col justify-between shrink-0 border-b lg:border-b-0 lg:border-r border-slate-800">
        <div>
          <div className="px-4 py-3.5 border-b border-slate-800 flex items-center justify-between lg:block">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-white text-[#EE4D2D] font-black text-xs tracking-tight">
                NetViet<span className="text-slate-900 ml-0.5">HR</span>
              </span>
              <span className="text-[10px] font-semibold text-slate-400">Marketing Pro</span>
            </div>
            <span className="lg:hidden text-[10px] font-bold px-2 py-0.5 rounded bg-[#EE4D2D]/20 text-orange-300 border border-[#EE4D2D]/40">
              Dashboard + Copilot
            </span>
          </div>

          {/* User Profile Box */}
          <div className="hidden lg:flex items-center gap-2.5 px-4 py-3 border-b border-slate-800/80">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
              {chatRole === 'director' ? 'VH' : 'NV'}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-white truncate">
                {chatRole === 'director' ? 'Quản trị viên' : 'Nguyễn Trung Đức'}
              </div>
              <div className="text-[10px] text-slate-400">
                {chatRole === 'director' ? 'Admin · Ban GĐ' : 'Nhân viên · IT'}
              </div>
            </div>
          </div>

          {/* Sidebar Nav (Authentic layout from netviet-hr-dashboard.png) */}
          <div className="p-2.5 hidden lg:flex flex-col gap-1 text-xs">
            <div className="px-2.5 pt-1 pb-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Tổng quan
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#EE4D2D]/15 text-[#ff7355] font-bold border border-[#EE4D2D]/25">
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </div>

            <div className="px-2.5 pt-2.5 pb-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Nhân sự (12 phân hệ)
            </div>
            {[
              { icon: Clock, label: 'Chấm công GPS' },
              { icon: CalendarDays, label: 'Nghỉ phép' },
              { icon: CheckSquare, label: 'Công việc Kanban' },
              { icon: Wallet, label: 'Phiếu lương' },
              { icon: Users, label: 'Nhân viên (39)' },
            ].map((nav) => (
              <div
                key={nav.label}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-slate-400 select-none"
              >
                <nav.icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{nav.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:block p-3 border-t border-slate-800 text-[10px] text-slate-400 font-mono">
          <div className="text-emerald-400 font-bold">● Serverless $0/mo</div>
          <div className="mt-0.5">Cloudflare Workers + D1</div>
        </div>
      </aside>

      {/* Split Workspace: Dashboard (Left 7 cols) + AI Copilot Chatbot (Right 5 cols) */}
      <div className="flex-1 min-w-0 grid grid-cols-1 xl:grid-cols-12">
        {/* ============================================================= */}
        {/* LEFT: TRANG CHỦ DASHBOARD + RADAR GPS                         */}
        {/* ============================================================= */}
        <div className="xl:col-span-7 p-4 sm:p-5 space-y-4 overflow-y-auto max-h-[680px]">
          {/* Navy Greeting Banner matching netviet-hr-dashboard.png */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#13294B] to-[#1D3E6E] text-white flex flex-wrap items-center justify-between gap-3 shadow-sm">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-sky-300">
                Tổng quan vận hành · NetViet HR Pro
              </div>
              <h3 className="text-lg font-extrabold mt-0.5">
                {chatRole === 'director' ? 'Chào Quản trị viên' : 'Chào Nguyễn Trung Đức'}
              </h3>
              <p className="text-[11px] text-slate-300 mt-0.5">
                Phục vụ 40+ nhân sự · 7 phòng ban · Chi phí hạ tầng $0/tháng
              </p>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-[11px] font-semibold">
              <div className="flex items-center gap-1.5 text-emerald-300 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Hệ thống đang hoạt động
              </div>
              <div className="text-[10px] text-slate-300 mt-0.5">Lighthouse Perf: 99/100</div>
            </div>
          </div>

          {/* KPI Summary Row (Circular Gauge + Metrics) */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Circular Check-in Ring */}
            <div className="sm:col-span-5 p-3.5 rounded-xl bg-white border border-slate-200 flex items-center gap-3.5 shadow-2xs">
              <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 70 70" className="w-16 h-16 -rotate-90">
                  <circle cx="35" cy="35" r={ringR} fill="none" stroke="#e2e8f0" strokeWidth="6" />
                  <circle
                    cx="35"
                    cy="35"
                    r={ringR}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${ringFill} ${ringCirc}`}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-sm font-black text-emerald-700 font-mono leading-none">
                    {checkInPct}%
                  </span>
                  <span className="text-[9px] text-slate-500 font-mono mt-0.5">
                    {checkedInCount}/{totalEmployees}
                  </span>
                </div>
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-slate-900">Tỷ lệ Check-in</div>
                <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                  {checkedInCount} đã chấm công GPS
                </div>
                <div className="text-[10px] text-amber-700 font-semibold mt-0.5">
                  6 đi muộn · 0 nghỉ phép
                </div>
              </div>
            </div>

            {/* 2 Mini Stat Cards */}
            <div className="sm:col-span-7 grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 border-t-2 border-t-blue-600 shadow-2xs">
                <div className="text-xl font-black text-slate-900 font-mono">{totalEmployees}</div>
                <div className="text-xs font-bold text-slate-700">Nhân sự hoạt động</div>
                <div className="text-[10px] text-slate-500 mt-0.5">7 phòng ban · 2 chi nhánh</div>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 border-t-2 border-t-emerald-500 shadow-2xs">
                <div className="text-xl font-black text-emerald-600 font-mono">$0</div>
                <div className="text-xs font-bold text-slate-700">Chi phí VPS / IP tĩnh</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Tiết kiệm 8.4tr VNĐ/năm</div>
              </div>
            </div>
          </div>

          {/* Interactive GPS Radar Geofencing Card */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#EE4D2D]" />
                  Bản đồ Radar Check-in GPS hôm nay (Haversine Geofence)
                </h4>
                <p className="text-[11px] text-slate-500">
                  Thay thế Wifi IP tĩnh bằng định vị GPS bán kính 150m tại 2 văn phòng:
                </p>
              </div>
            </div>

            {/* Interactive GPS Simulation Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleSimulateGpsCheckin('inside')}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" />
                Thử Check-in Trong vùng (42m)
              </button>
              <button
                type="button"
                onClick={() => handleSimulateGpsCheckin('outside')}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                Thử Check-in Ngoài vùng (310m)
              </button>
              {gpsFeedback && (
                <button
                  type="button"
                  onClick={() => {
                    setPins(INITIAL_NETVIET_RADAR_PINS);
                    setCheckedInCount(29);
                    setGpsFeedback(null);
                  }}
                  className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-800 cursor-pointer"
                  title="Đặt lại radar"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {gpsFeedback && (
              <div
                className={`p-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
                  gpsFeedback.ok
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                {gpsFeedback.ok ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                )}
                <span>{gpsFeedback.message}</span>
              </div>
            )}

            {/* Two Radar Panels (HCM & HN) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  key: 'hcm',
                  title: 'Văn phòng HCM (Tòa nhà UNIASIA)',
                  sub: 'A8 Trường Sơn, Tân Bình',
                  pinsList: hcmPins,
                },
                {
                  key: 'hn',
                  title: 'Văn phòng Hà Nội',
                  sub: 'Chelsea Park, Trung Kính',
                  pinsList: hnPins,
                },
              ].map((office) => (
                <div
                  key={office.key}
                  className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2"
                >
                  <div className="flex items-center justify-between gap-1">
                    <div className="min-w-0">
                      <div className="text-[11px] font-extrabold text-slate-900 truncate">
                        {office.title}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">{office.sub}</div>
                    </div>
                    <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold shrink-0">
                      150m
                    </span>
                  </div>

                  {/* Radar Circle Canvas */}
                  <div className="relative h-36 rounded-lg bg-white border border-slate-200 flex items-center justify-center overflow-hidden">
                    <div className="w-28 h-28 rounded-full bg-blue-50/80 border border-dashed border-blue-400 flex items-center justify-center relative">
                      <span className="absolute -right-8 top-1/2 -translate-y-1/2 text-[9px] font-mono text-slate-400">
                        150m
                      </span>
                      {/* Center Office Pin */}
                      <div className="w-3.5 h-3.5 rounded-full bg-rose-500 border-2 border-white shadow-sm z-10" />
                    </div>

                    {/* Employee Check-in Dots */}
                    {office.pinsList.map((pin) => (
                      <div
                        key={pin.id}
                        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                        title={`${pin.name} (${pin.dept}) · ${pin.distanceMeters}m · ${pin.time}`}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-xs transition-all ${
                          pin.isSimulated
                            ? pin.inRange
                              ? 'w-3.5 h-3.5 bg-emerald-500 ring-4 ring-emerald-400/40 animate-pulse z-20'
                              : 'w-3.5 h-3.5 bg-rose-600 ring-4 ring-rose-400/40 animate-pulse z-20'
                            : 'w-2.5 h-2.5 bg-blue-600 z-10'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ============================================================= */}
        {/* RIGHT: TRỢ LÝ ẢO HR NETVIET / NEXRALL AI COPILOT CHATBOT      */}
        {/* ============================================================= */}
        <div className="xl:col-span-5 border-t xl:border-t-0 xl:border-l border-slate-200 bg-white flex flex-col max-h-[680px]">
          {/* Chatbot Header matching netviet-ai-copilot-chat.png */}
          <div className="bg-[#111C33] text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-[#EE4D2D] flex items-center justify-center shrink-0 shadow-sm">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold truncate">
                  {chatRole === 'director'
                    ? 'Trợ lý ảo HR NetViet · Director'
                    : 'Trợ lý ảo HR NetViet · Cá nhân'}
                </div>
                <div className="text-[10px] text-slate-300 truncate">
                  Multi-Provider Gateway · Hybrid RAG · 24 Tools
                </div>
              </div>
            </div>

            {/* Persona Role Switcher (Proves Tool-Layer RBAC!) */}
            <div className="inline-flex p-0.5 rounded-lg bg-slate-800 border border-slate-700 text-[10px] font-bold shrink-0">
              <button
                type="button"
                onClick={() => handleSwitchChatRole('director')}
                className={`px-2 py-1 rounded-md cursor-pointer transition-all ${
                  chatRole === 'director'
                    ? 'bg-[#EE4D2D] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Admin
              </button>
              <button
                type="button"
                onClick={() => handleSwitchChatRole('employee')}
                className={`px-2 py-1 rounded-md cursor-pointer transition-all ${
                  chatRole === 'employee'
                    ? 'bg-[#5B5CE6] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Nhân viên
              </button>
            </div>
          </div>

          {/* Quick Chips Bar */}
          <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-1.5 shrink-0">
            {NETVIET_CHIPS_BY_ROLE[chatRole].map((chip) => (
              <button
                key={chip.label}
                type="button"
                disabled={isStreaming}
                onClick={() => handleSendChat(chip.prompt)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                  chip.isSecurityTest
                    ? 'bg-rose-50 text-rose-700 border-rose-300 hover:bg-rose-100'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#EE4D2D] hover:text-[#EE4D2D]'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Messages Scroll Area */}
          <div
            ref={chatScrollRef}
            className="flex-1 min-h-[300px] overflow-y-auto p-3.5 space-y-3 bg-[#F8FAFC]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs ${
                    msg.sender === 'user'
                      ? 'bg-[#EE4D2D] text-white font-semibold rounded-br-sm'
                      : msg.meta?.blocked403
                        ? 'bg-rose-50 border-2 border-rose-300 text-rose-950 rounded-bl-sm'
                        : 'bg-white border border-slate-200 text-slate-700 rounded-bl-sm'
                  }`}
                >
                  {msg.sender === 'user' ? msg.text : renderSimpleMarkdown(msg.text)}

                  {/* Interactive Human-in-the-loop Action Card */}
                  {msg.meta?.actionCard && (
                    <div className="mt-2.5 p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-1.5 text-[11px]">
                      <div className="font-extrabold text-indigo-900 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                        {msg.meta.actionCard.title}
                      </div>
                      <div className="text-slate-700">
                        <div>
                          <strong>Thời gian:</strong> {msg.meta.actionCard.date}
                        </div>
                        <div>
                          <strong>Lý do:</strong> {msg.meta.actionCard.reason}
                        </div>
                        <div>
                          <strong>Luồng duyệt:</strong> {msg.meta.actionCard.approverFlow}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={msg.actionConfirmed}
                        onClick={() =>
                          setMessages((prev) =>
                            prev.map((m) =>
                              m.id === msg.id ? { ...m, actionConfirmed: true } : m
                            )
                          )
                        }
                        className={`w-full mt-1 py-1.5 px-3 rounded-lg font-bold text-[11px] flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          msg.actionConfirmed
                            ? 'bg-emerald-600 text-white'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {msg.actionConfirmed
                          ? 'Đã gửi đơn vào luồng duyệt Bước 1 ✓'
                          : 'Xác nhận gửi đơn nghỉ phép'}
                      </button>
                    </div>
                  )}
                </div>

                {/* Authentic Telemetry Pill under Assistant messages */}
                {msg.sender === 'assistant' && msg.meta && (
                  <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-slate-500 px-1">
                    <span
                      className={`px-1.5 py-0.5 rounded border font-semibold ${
                        msg.meta.blocked403
                          ? 'bg-rose-100 text-rose-700 border-rose-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {msg.meta.provider}
                    </span>
                    <span>{msg.meta.latencyMs}ms</span>
                    <span>{msg.meta.tokens} tokens</span>
                    {msg.meta.toolCalled && (
                      <span className="text-indigo-600 font-semibold flex items-center gap-0.5">
                        <ShieldCheck className="w-3 h-3" />
                        {msg.meta.toolCalled}
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}

            {isStreaming && (
              <div className="flex items-center gap-2 text-xs text-slate-500 px-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#EE4D2D]" />
                <span>AI Copilot đang truy xuất Hybrid RAG &amp; Function Calling...</span>
              </div>
            )}
          </div>

          {/* Chat Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendChat(chatInput);
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Hỏi nội quy, chấm công, kiểm toán lương..."
              className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#EE4D2D]/40 focus:border-[#EE4D2D]"
            />
            <button
              type="submit"
              disabled={!chatInput.trim() || isStreaming}
              className="p-2 rounded-xl bg-[#EE4D2D] hover:bg-[#d84223] disabled:opacity-50 text-white cursor-pointer transition-colors shrink-0"
              title="Gửi câu hỏi"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
