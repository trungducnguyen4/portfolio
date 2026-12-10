import React, { useState } from 'react';
import {
  Compass,
  BarChart3,
  MessageSquareMore,
  CheckCircle2,
  Award,
  Sparkles,
  ExternalLink,
  Mail,
  ArrowLeft,
  ShieldAlert,
} from 'lucide-react';
import {
  ROADMAP_PHASES,
  EVALUATION_METRICS,
  DISCOVERY_QUESTIONS,
} from '../../data/etpTesolData';

interface EtpRoadmapDiscoverySectionProps {
  onNavigateHome: () => void;
}

export const EtpRoadmapDiscoverySection: React.FC<EtpRoadmapDiscoverySectionProps> = ({
  onNavigateHome,
}) => {
  const [selectedPhaseIdx, setSelectedPhaseIdx] = useState(0);

  return (
    <>
      {/* ================================================================= */}
      {/* ROADMAP, RISK GOVERNANCE & METRICS SECTION                        */}
      {/* ================================================================= */}
      <section id="roadmap" className="scroll-mt-20 py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Roadmap Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold mb-3">
                <Compass className="w-3.5 h-3.5 text-blue-600" />
                Lộ trình Triển khai theo Giai đoạn
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Bắt đầu từ <span className="text-blue-700">Discovery & MVP Nhỏ</span>, Mở rộng Bằng
                Dữ liệu
              </h2>
              <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
                Không đề xuất xây toàn bộ hệ thống cùng lúc. Thứ tự từng giai đoạn linh hoạt điều
                chỉnh dựa trên pain point thực tế và mức độ sẵn sàng của rubric/LMS sau Phase 0.
              </p>
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900 shrink-0">
              💡 Nếu ETP ưu tiên Lesson Plan Review ngay, có thể đưa làm MVP đầu tiên.
            </div>
          </div>

          {/* Interactive Phase Timeline */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {ROADMAP_PHASES.map((item, idx) => {
                const isSelected = selectedPhaseIdx === idx;
                return (
                  <button
                    key={item.phase}
                    type="button"
                    onClick={() => setSelectedPhaseIdx(idx)}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-700 text-white border-blue-700 shadow-md shadow-blue-700/20'
                        : 'bg-white text-slate-800 border-slate-200 hover:border-blue-300'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-mono font-bold uppercase ${
                        isSelected ? 'text-sky-200' : 'text-blue-700'
                      }`}
                    >
                      {item.phase} · {item.duration}
                    </div>
                    <div className="text-xs sm:text-sm font-extrabold mt-1 leading-snug">
                      {item.name}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-7 space-y-1.5">
                <div className="text-xs font-extrabold text-blue-700 uppercase tracking-wider">
                  {ROADMAP_PHASES[selectedPhaseIdx].phase} —{' '}
                  {ROADMAP_PHASES[selectedPhaseIdx].duration}
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {ROADMAP_PHASES[selectedPhaseIdx].name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {ROADMAP_PHASES[selectedPhaseIdx].focus}
                </p>
              </div>
              <div className="md:col-span-5 p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1">
                <div className="text-xs font-extrabold text-emerald-800 uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Kết quả kỳ vọng
                </div>
                <p className="text-xs sm:text-sm text-emerald-950 font-medium leading-relaxed">
                  {ROADMAP_PHASES[selectedPhaseIdx].deliverable}
                </p>
              </div>
            </div>
          </div>

          {/* Risk-based Automation Table + Evaluation Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Risk-based Automation Balance */}
            <div className="lg:col-span-6 p-6 rounded-2xl bg-white border border-slate-200 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-amber-600" />
                  Cân bằng AI Automation & Chất lượng Sư phạm
                </h3>
              </div>
              <p className="text-xs text-slate-500">
                Nguyên tắc <strong>Risk-Based Automation + Human-in-the-loop</strong>: Tác vụ càng
                ảnh hưởng tới đánh giá năng lực nghề nghiệp, con người càng giữ vai trò quyết định.
              </p>

              <div className="space-y-2.5 text-xs">
                {[
                  {
                    task: 'Tác vụ hành chính lặp lại (format, báo cáo, đồng bộ CRM)',
                    ai: 'Tự động hóa cao sau kiểm thử',
                    human: 'Xử lý ngoại lệ & đối soát lỗi',
                    tone: 'bg-blue-50 text-blue-800 border-blue-200',
                  },
                  {
                    task: 'Module Assessment (ôn tập, giải thích, đề xuất học lại)',
                    ai: 'AI tạo bản nháp & giải thích',
                    human: 'Duyệt ngân hàng câu hỏi & bài thi chính',
                    tone: 'bg-blue-50 text-blue-800 border-blue-200',
                  },
                  {
                    task: 'Lesson Plan Review',
                    ai: 'AI rà cấu trúc & gợi ý theo rubric',
                    human: 'Trainer xác nhận chất lượng sư phạm',
                    tone: 'bg-indigo-50 text-indigo-800 border-indigo-200',
                  },
                  {
                    task: 'Teaching Demo',
                    ai: 'Transcript, timestamp & gợi ý bằng chứng',
                    human: 'Trainer quan sát trực tiếp & chấm điểm',
                    tone: 'bg-amber-50 text-amber-900 border-amber-200',
                  },
                  {
                    task: 'Quyết định chứng nhận năng lực / hoàn thành khóa',
                    ai: 'Không giao hoàn toàn cho AI',
                    human: 'Người có thẩm quyền quyết định cuối',
                    tone: 'bg-rose-50 text-rose-800 border-rose-200',
                  },
                ].map((row, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5"
                  >
                    <div className="font-bold text-slate-900">{row.task}</div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`px-2 py-0.5 rounded border font-semibold ${row.tone}`}>
                        AI: {row.ai}
                      </span>
                      <span className="text-slate-600 font-medium">
                        Con người: <strong>{row.human}</strong>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Meaningful Metrics */}
            <div className="lg:col-span-6 p-6 rounded-2xl bg-white border border-slate-200 space-y-4">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-700" />
                  Chỉ số Đánh giá Đề xuất (Không chỉ đo Token)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Đo lường hiệu quả đào tạo, mức độ tin cậy với Trainer và chi phí vận hành thực tế.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EVALUATION_METRICS.map((m) => (
                  <div
                    key={m.title}
                    className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1"
                  >
                    <div className="text-xs font-extrabold text-slate-900">{m.title}</div>
                    <div className="text-[11px] font-bold text-blue-700">{m.target}</div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">{m.why}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* DISCOVERY QUESTIONS & CANDIDATE FIT SECTION                       */}
      {/* ================================================================= */}
      <section id="discovery" className="scroll-mt-20 py-16 sm:py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Discovery Questions */}
          <div className="space-y-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold mb-3">
                <MessageSquareMore className="w-3.5 h-3.5 text-blue-700" />
                Trao đổi Discovery cùng Đội ngũ ETP
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                6 Câu hỏi Em Muốn Tìm hiểu Thêm từ Anh/Chị
              </h2>
              <p className="mt-2 text-slate-600 text-sm sm:text-base">
                Để thiết kế giải pháp bám sát nhu cầu thật của ETP thay vì giả định từ bên ngoài.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {DISCOVERY_QUESTIONS.map((q) => (
                <div
                  key={q.num}
                  className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-blue-300 hover:shadow-sm transition-all space-y-2"
                >
                  <span className="inline-block px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-mono text-[11px] font-extrabold">
                    Câu hỏi #{q.num}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">{q.question}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">Mục tiêu: {q.intent}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Candidate Engineering Bridge */}
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 text-white space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 uppercase tracking-wider mb-1">
                  <Award className="w-4 h-4" />
                  Kinh nghiệm Liên quan của Ứng viên · Nguyễn Trung Đức
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold">
                  Từ Hệ thống Khảo thí & Doanh nghiệp Thực tế đến Bài toán của ETP
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://exam-trust.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>ExamTrust Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://nexrall-hr-demo.netviettv-hr-manager.workers.dev/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white flex items-center gap-1.5 transition-colors"
                >
                  <span>NetViet AI Copilot</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-base text-sky-300">
                    ExamTrust — Nền tảng Đánh giá Học thuật AI
                  </h4>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
                    Tốt nghiệp Giỏi · TDTU (8.34)
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Trực tiếp thiết kế pipeline AI bất đồng bộ (<strong>NestJS + Redis + Bull Queue</strong>)
                  tích hợp đa model (<strong>Gemini, DeepSeek, Ollama</strong>), tạo 7+ dạng câu hỏi
                  với <strong>Structured Output validation, JSON repair</strong>, kiểm tra trùng lặp
                  bằng Vector Cosine Similarity và đánh giá tự động <strong>LLM-as-a-Judge</strong>{' '}
                  có giảng viên kiểm duyệt.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-base text-emerald-300">
                    NetViet HR Pro — Enterprise AI Copilot & Serverless
                  </h4>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    40+ Users · $0 Hạ tầng
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Làm việc trực tiếp cùng bộ phận nghiệp vụ để số hóa quy trình, xây dựng{' '}
                  <strong>Hybrid RAG</strong> (Vector + Keyword + Reciprocal Rank Fusion) trên tài
                  liệu quy chế nội bộ, <strong>Multi-provider AI Gateway</strong> có Circuit Breaker
                  và bảo mật <strong>Tool-Layer RBAC</strong> độc lập khỏi prompt.
                </p>
              </div>
            </div>

            {/* Closing Statement */}
            <div className="p-5 rounded-xl bg-gradient-to-r from-blue-900/80 to-indigo-900/80 border border-blue-700/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-3xl">
                <div className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Thông điệp đồng hành cùng ETP TESOL
                </div>
                <blockquote className="text-sm sm:text-base font-semibold text-white leading-relaxed italic">
                  “Em muốn đóng góp vào việc xây dựng một hệ thống mà giá trị của nó không kết thúc
                  khi học viên nhận được chứng chỉ, mà tiếp tục đồng hành cùng họ trong quá trình
                  trở thành một giáo viên chuyên nghiệp.”
                </blockquote>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href="mailto:nguyentrungduc.forwork@gmail.com"
                  className="px-4 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs font-extrabold flex items-center gap-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Liên hệ Ứng viên
                </a>
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Về Portfolio chính
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
