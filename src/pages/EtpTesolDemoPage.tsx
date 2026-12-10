import React from 'react';
import {
  ArrowLeft,
  ArrowDown,
  Sparkles,
  Info,
  CheckCircle2,
  UserCheck,
  ShieldCheck,
  Layers,
  AlertCircle,
} from 'lucide-react';
import { SCOPE_ASSUMPTIONS, THREE_EVAL_STAGES } from '../data/etpTesolData';
import { EtpSandboxSection } from '../components/etp/EtpSandboxSection';
import { EtpArchitectureSection } from '../components/etp/EtpArchitectureSection';
import { EtpRoadmapDiscoverySection } from '../components/etp/EtpRoadmapDiscoverySection';

interface EtpTesolDemoPageProps {
  onNavigateHome: () => void;
}

export const EtpTesolDemoPage: React.FC<EtpTesolDemoPageProps> = ({ onNavigateHome }) => {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-800 to-blue-600 text-white flex items-center justify-center font-black text-xs tracking-tight shadow-sm shrink-0">
              ETP
            </div>
            <div className="min-w-0">
              <div className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5 whitespace-nowrap">
                <span>ETP TESOL Companion</span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold">
                  Concept Demo
                </span>
              </div>
              <div className="text-[11px] text-slate-500 font-medium whitespace-nowrap">
                Đề xuất bởi Nguyễn Trung Đức · Full-stack AI
              </div>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs font-bold text-slate-600 shrink-0">
            <a href="#context" className="hover:text-blue-700 transition-colors whitespace-nowrap">
              Bối cảnh
            </a>
            <a
              href="#sandbox"
              className="text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200 hover:bg-blue-100 transition-colors whitespace-nowrap"
            >
              Demo 3 Module
            </a>
            <a href="#architecture" className="hover:text-blue-700 transition-colors whitespace-nowrap">
              Kiến trúc
            </a>
            <a href="#roadmap" className="hover:text-blue-700 transition-colors whitespace-nowrap">
              Lộ trình & KPI
            </a>
            <a href="#discovery" className="hover:text-blue-700 transition-colors whitespace-nowrap">
              Discovery
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onNavigateHome}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Portfolio</span>
            </button>
            <a
              href="#sandbox"
              className="px-3.5 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm shadow-blue-700/20 transition-all whitespace-nowrap"
            >
              <span>Thử Prototype</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* =============================================================== */}
        {/* HERO SECTION                                                    */}
        {/* =============================================================== */}
        <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white pt-12 pb-14 sm:pt-16 sm:pb-16">
          {/* Subtle Architectural Grid Backdrop */}
          <div
            className="absolute inset-0 opacity-[0.35] pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(#cbd5e1 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Hero Left */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  {SCOPE_ASSUMPTIONS.badge}
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
                  AI-Assisted{' '}
                  <span className="text-blue-700">TESOL Assessment Companion</span>
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  Đề xuất mở rộng LMS hiện tại của <strong>ETP TESOL</strong> bằng hệ thống trợ lý
                  AI hỗ trợ xuyên suốt 3 chặng đánh giá học viên — từ{' '}
                  <strong className="text-slate-800">Module Assessment</strong>,{' '}
                  <strong className="text-slate-800">Lesson Plan Review</strong> đến{' '}
                  <strong className="text-slate-800">Teaching Demo Support</strong>, với nguyên tắc
                  cốt lõi:
                </p>

                <div className="p-4 rounded-xl bg-blue-950 text-white border border-blue-900 shadow-sm max-w-2xl">
                  <div className="text-xs font-bold text-amber-300 uppercase tracking-wider mb-1">
                    Core Design Principle
                  </div>
                  <p className="text-sm sm:text-base font-semibold">
                    “AI should support educators, not replace their professional judgment.”
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#sandbox"
                    className="px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-extrabold shadow-md shadow-blue-700/20 flex items-center gap-2 transition-all"
                  >
                    <span>Trải nghiệm Interactive Prototype</span>
                    <ArrowDown className="w-4 h-4" />
                  </a>
                  <a
                    href="#architecture"
                    className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-sm font-bold transition-colors"
                  >
                    Xem Kiến trúc & Phương án Tích hợp
                  </a>
                </div>
              </div>

              {/* Hero Right: 3 Value Pillars Card */}
              <div className="lg:col-span-5">
                <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-lg shadow-slate-900/5 space-y-4">
                  <div className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">
                    3 Định hướng Kỹ thuật Cốt lõi
                  </div>

                  <div className="space-y-3.5">
                    <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <Layers className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-extrabold text-slate-900">
                          Mở rộng LMS — Không đập bỏ làm lại
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                          Tách AI Service giao tiếp qua Connector/API; tận dụng hạ tầng quản lý lớp
                          học hiện có của ETP.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <UserCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-extrabold text-slate-900">
                          Human-in-the-loop & Risk-Based AI
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                          AI làm tốt phần cấu trúc lặp lại; Trainer giữ 100% quyền phê duyệt kết
                          quả & đánh giá Demo Teaching.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-extrabold text-slate-900">
                          Bắt đầu từ Discovery → MVP Nhỏ
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                          Đo lường tỷ lệ Trainer chấp nhận, độ chính xác bám Rubric và chi phí thực
                          tế trước khi mở rộng.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Scope & Assumption Callout */}
            <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-start gap-3.5">
              <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                <strong className="font-extrabold">{SCOPE_ASSUMPTIONS.title}: </strong>
                {SCOPE_ASSUMPTIONS.description}
              </div>
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* SECTION 1: CONTEXT & 3-STAGE EVALUATION MATRIX                  */}
        {/* =============================================================== */}
        <section id="context" className="scroll-mt-20 py-14 sm:py-16 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-3xl">
              <div className="text-xs font-extrabold text-blue-700 uppercase tracking-wider mb-1.5">
                Bối cảnh Đào tạo TESOL
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Không Áp Dụng Cùng Một Mức Tự Động Hóa Cho Cả 3 Giai Đoạn
              </h2>
              <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
                Mỗi chặng học tập trong hành trình TESOL có độ cấu trúc khác nhau. Phân bổ đúng vai
                trò của AI và giảng viên giúp tối ưu hiệu quả mà vẫn giữ chuẩn mực học thuật.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {THREE_EVAL_STAGES.map((stage) => {
                const badgeCls =
                  stage.badgeTone === 'amber'
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : stage.badgeTone === 'indigo'
                      ? 'bg-indigo-50 text-indigo-800 border-indigo-200'
                      : 'bg-blue-50 text-blue-800 border-blue-200';

                return (
                  <div
                    key={stage.id}
                    className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between hover:border-blue-300 hover:shadow-md transition-all space-y-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-black text-slate-400">
                          CHẶNG {stage.stageNumber}
                        </span>
                        <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${badgeCls}`}>
                          {stage.automationLevel}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xl font-extrabold text-slate-900">{stage.title}</h3>
                        <div className="text-xs font-semibold text-slate-500">{stage.subtitle}</div>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {stage.summary}
                      </p>

                      <div className="pt-2 space-y-2">
                        <div className="text-[11px] font-extrabold text-blue-800 uppercase tracking-wider">
                          AI hỗ trợ được gì?
                        </div>
                        <ul className="space-y-1.5 text-xs text-slate-700">
                          {stage.aiCanDo.map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 space-y-1.5">
                      <div className="text-[11px] font-extrabold text-emerald-800 uppercase tracking-wider">
                        Vai trò của Trainer / Con người
                      </div>
                      <ul className="space-y-1 text-xs text-slate-600">
                        {stage.humanRole.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <UserCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-xs sm:text-sm text-slate-700">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>Lưu ý sư phạm:</strong> Teaching Demo không nên được tự động chấm điểm hoàn
                toàn bằng LLM vì năng lực giảng dạy phụ thuộc rất lớn vào tương tác trực tiếp, ngôn
                ngữ cơ thể và quản lý lớp học. Video/transcript chỉ đóng vai trò cung cấp bằng chứng
                hỗ trợ Trainer.
              </span>
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* SECTION 2: LIVE INTERACTIVE SANDBOX                             */}
        {/* =============================================================== */}
        <EtpSandboxSection />

        {/* =============================================================== */}
        {/* SECTION 3: ARCHITECTURE & SYSTEM INTEGRATION                    */}
        {/* =============================================================== */}
        <EtpArchitectureSection />

        {/* =============================================================== */}
        {/* SECTION 4 & 5: ROADMAP, METRICS, DISCOVERY & CANDIDATE FIT      */}
        {/* =============================================================== */}
        <EtpRoadmapDiscoverySection onNavigateHome={onNavigateHome} />
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            <strong className="text-white">ETP TESOL × AI Companion Concept Demo</strong> · Chuẩn bị
            cho buổi trao đổi vị trí Full-stack Developer (AI-Augmented).
          </div>
          <div>
            Ứng viên: <strong className="text-slate-200">Nguyễn Trung Đức</strong> · TDTU Software
            Engineering (GPA 8.34/10)
          </div>
        </div>
      </footer>
    </div>
  );
};
