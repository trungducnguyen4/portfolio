import React, { useRef, useState } from 'react';
import {
  BarChart3,
  Sparkles,
  Upload,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileText,
  Loader2,
  Save,
  TrendingUp,
  RotateCcw,
  BookOpen,
  ShieldCheck,
  Cpu,
  GraduationCap,
  Wand2,
} from 'lucide-react';
import {
  EXAM_ANALYTICS_DATASETS,
  SAMPLE_DOC_PRESETS,
  GENERATED_QUESTION_BANK,
} from '../../data/interactiveDemoData';
import type { GeneratedQuestionItem } from '../../data/interactiveDemoData';

export type ExamTrustSubScreen = 'analytics' | 'ai-gen';

interface ExamTrustScreenInScreenProps {
  activeScreen: ExamTrustSubScreen;
  onChangeScreen: (screen: ExamTrustSubScreen) => void;
}

export const ExamTrustScreenInScreen: React.FC<ExamTrustScreenInScreenProps> = ({
  activeScreen,
  onChangeScreen,
}) => {
  // === ANALYTICS STATE ===
  const [selectedExamId, setSelectedExamId] = useState(EXAM_ANALYTICS_DATASETS[0].id);
  const [attemptScope, setAttemptScope] = useState<'all' | 'best' | 'first'>('best');
  const [improvingQId, setImprovingQId] = useState<string | null>(null);
  const [openDiffQId, setOpenDiffQId] = useState<string | null>('q-104');
  const [questionDecision, setQuestionDecision] = useState<
    Record<string, 'applied' | 'rejected' | undefined>
  >({});

  // === AI QUESTION GEN STATE ===
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [aiStep, setAiStep] = useState<'upload' | 'configure' | 'generating' | 'review'>('configure');
  const [selectedPresetId, setSelectedPresetId] = useState(SAMPLE_DOC_PRESETS[0].id);
  const [customFileName, setCustomFileName] = useState<string | null>(null);
  const [customExcerpt, setCustomExcerpt] = useState<string | null>(null);
  const [numQuestions, setNumQuestions] = useState('3');
  const [targetDifficulty, setTargetDifficulty] = useState<'easy' | 'medium' | 'hard' | 'mixed'>('mixed');
  const [questionType, setQuestionType] = useState('MIXED');
  const [focusPrompt, setFocusPrompt] = useState(
    'Tập trung câu hỏi hiểu bản chất thuật toán & tình huống ứng dụng, tránh học vẹt định nghĩa.'
  );
  const [queueProgress, setQueueProgress] = useState(0);
  const [generatedQuestions, setGeneratedQuestions] = useState<GeneratedQuestionItem[]>(
    () => GENERATED_QUESTION_BANK[SAMPLE_DOC_PRESETS[0].id]
  );
  const [savedBankToast, setSavedBankToast] = useState<string | null>(null);

  const exam =
    EXAM_ANALYTICS_DATASETS.find((e) => e.id === selectedExamId) || EXAM_ANALYTICS_DATASETS[0];

  // Scope subtly adjusts visible numbers to demonstrate dynamic filtering
  const scopeBonus = attemptScope === 'best' ? 0 : attemptScope === 'first' ? -0.4 : -0.1;
  const displayAvgScore = Math.max(0, Number((exam.avgScore + scopeBonus).toFixed(1)));
  const displayPassRate = Math.min(100, Math.max(0, exam.passRate + (attemptScope === 'first' ? -4 : 0)));

  const activePreset =
    SAMPLE_DOC_PRESETS.find((p) => p.id === selectedPresetId) || SAMPLE_DOC_PRESETS[0];

  const handleTriggerAiImprove = (qId: string) => {
    if (openDiffQId === qId) {
      setOpenDiffQId(null);
      return;
    }
    setImprovingQId(qId);
    window.setTimeout(() => {
      setImprovingQId(null);
      setOpenDiffQId(qId);
    }, 500);
  };

  const handleSelectPresetDoc = (presetId: string) => {
    setSelectedPresetId(presetId);
    setCustomFileName(null);
    setCustomExcerpt(null);
    setGeneratedQuestions(
      (GENERATED_QUESTION_BANK[presetId] || GENERATED_QUESTION_BANK['doc-ai-heuristic']).map(
        (q) => ({ ...q })
      )
    );
    setSavedBankToast(null);
    setAiStep('configure');
  };

  const handleUploadRealTextFile = async (file: File) => {
    try {
      const raw = await file.text();
      const cleaned = raw.replace(/\s+/g, ' ').trim();
      setCustomFileName(file.name);
      setCustomExcerpt(cleaned.slice(0, 320) || 'Đã nạp tệp thành công từ máy cá nhân.');
      setSavedBankToast(null);
      setAiStep('configure');
    } catch {
      setCustomFileName(file.name);
      setAiStep('configure');
    }
  };

  const handleRunAiGeneration = () => {
    setSavedBankToast(null);
    setAiStep('generating');
    setQueueProgress(22);
    window.setTimeout(() => setQueueProgress(58), 260);
    window.setTimeout(() => setQueueProgress(88), 520);
    window.setTimeout(() => {
      setQueueProgress(100);
      const baseList =
        GENERATED_QUESTION_BANK[selectedPresetId] || GENERATED_QUESTION_BANK['doc-ai-heuristic'];
      setGeneratedQuestions(baseList.map((q) => ({ ...q })));
      setAiStep('review');
    }, 820);
  };

  const approvedCount = generatedQuestions.filter((q) => q.approved === true).length;
  const pendingCount = generatedQuestions.filter((q) => q.approved === null).length;
  const rejectedCount = generatedQuestions.filter((q) => q.approved === false).length;

  // Donut chart stroke-dasharray calculations (circumference ~ 251.2 for r=40)
  const r = 40;
  const circ = 2 * Math.PI * r;
  const correctLen = (exam.distribution.correct / 100) * circ;
  const incorrectLen = (exam.distribution.incorrect / 100) * circ;
  const skippedLen = (exam.distribution.skipped / 100) * circ;

  return (
    <div className="flex flex-col lg:flex-row min-h-[580px] bg-[#F7F9FB] text-slate-900">
      {/* Authentic ExamTrust Dark Teal Sidebar */}
      <aside className="lg:w-56 bg-[#0F1D2C] text-slate-300 flex flex-col justify-between shrink-0 border-b lg:border-b-0 lg:border-r border-slate-800">
        <div>
          {/* Brand */}
          <div className="px-4 py-3.5 border-b border-slate-800/80 flex items-center justify-between lg:justify-start gap-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#148296] flex items-center justify-center text-white shadow-xs">
                <GraduationCap className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-sm text-white tracking-tight">ExamTrust</span>
            </div>
            <span className="lg:hidden text-[10px] font-mono text-teal-300 bg-teal-950/80 px-2 py-0.5 rounded border border-teal-800">
              Lecturer Portal
            </span>
          </div>

          {/* Navigation Links */}
          <div className="p-2.5 flex lg:flex-col gap-1.5 overflow-x-auto">
            <div className="hidden lg:block px-2.5 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Điều hướng giảng viên
            </div>

            <button
              type="button"
              onClick={() => onChangeScreen('analytics')}
              className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeScreen === 'analytics'
                  ? 'bg-[#148296] text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 shrink-0" />
                <span>Phân tích (Analyze)</span>
              </span>
              {activeScreen === 'analytics' && <span className="text-[10px]">›</span>}
            </button>

            <button
              type="button"
              onClick={() => onChangeScreen('ai-gen')}
              className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeScreen === 'ai-gen'
                  ? 'bg-[#148296] text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Tạo câu hỏi bằng AI</span>
              </span>
              {activeScreen === 'ai-gen' && <span className="text-[10px]">›</span>}
            </button>

            {/* Contextual subtle indicators matching real sidebar */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-500 select-none">
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Ngân hàng câu hỏi (513)</span>
            </div>
            <div className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-500 select-none">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Giám sát rủi ro (10 tín hiệu)</span>
            </div>
          </div>
        </div>

        {/* Bottom Lecturer Badge */}
        <div className="hidden lg:flex items-center gap-2.5 p-3.5 border-t border-slate-800/80 bg-slate-950/30">
          <div className="w-8 h-8 rounded-full bg-[#148296] text-white font-bold text-xs flex items-center justify-center shrink-0">
            N
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-white truncate">Nguyễn Văn An</div>
            <div className="text-[10px] font-semibold text-teal-400 uppercase tracking-wider">
              Giảng viên · TDTU
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 p-4 sm:p-6 space-y-5 overflow-y-auto max-h-[680px]">
        {/* ============================================================= */}
        {/* SCREEN 1: EXAM ANALYTICS (/lecturer/analytics)                */}
        {/* ============================================================= */}
        {activeScreen === 'analytics' && (
          <>
            {/* Top Bar: Title + Exam Switcher + Scope */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-extrabold text-slate-900">
                    Phân tích kết quả bài thi
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 text-[10px] font-bold">
                    {exam.code}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {exam.courseName} · {exam.term} · {exam.submissionsCount} lượt nộp đã chấm
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {EXAM_ANALYTICS_DATASETS.map((ds) => (
                  <button
                    key={ds.id}
                    type="button"
                    onClick={() => {
                      setSelectedExamId(ds.id);
                      setOpenDiffQId(ds.mostIncorrectQuestions[0]?.id || null);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                      selectedExamId === ds.id
                        ? 'bg-[#0F1D2C] text-white border-[#0F1D2C]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
                    }`}
                  >
                    {ds.courseName}
                  </button>
                ))}

                <div className="inline-flex rounded-lg bg-slate-200/70 p-0.5 text-[11px] font-bold">
                  {(
                    [
                      { id: 'best', label: 'Lượt tốt nhất' },
                      { id: 'all', label: 'Tất cả' },
                      { id: 'first', label: 'Lượt đầu' },
                    ] as const
                  ).map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setAttemptScope(sc.id)}
                      className={`px-2 py-1 rounded-md cursor-pointer transition-all ${
                        attemptScope === sc.id
                          ? 'bg-white text-slate-900 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* AI Summary Highlight Box (Exact violet border design from ExamAnalytics.tsx) */}
            <div className="p-4 rounded-xl bg-white border border-slate-200 border-l-4 border-l-violet-600 shadow-2xs flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-slate-900">Tóm tắt nhận định AI</span>
                  <span className="px-2 py-0.5 rounded-md bg-violet-50 text-violet-700 border border-violet-200 text-[10px] font-bold">
                    AI Insights · Grounded
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{exam.aiSummary}</p>
              </div>
            </div>

            {/* 3 KPI Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">Điểm trung bình</span>
                  <span className="px-2 py-0.5 rounded bg-teal-50 text-teal-700 text-[10px] font-bold border border-teal-200">
                    Đạt ≥ {exam.passingPoint}
                  </span>
                </div>
                <div className="text-2xl font-black text-slate-900 font-mono mt-1.5">
                  {displayAvgScore}
                  <span className="text-xs font-semibold text-slate-400"> / 10</span>
                </div>
                <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#148296] rounded-full transition-all duration-300"
                    style={{ width: `${displayAvgScore * 10}%` }}
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">Tỷ lệ đạt chuẩn</span>
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="text-2xl font-black text-emerald-600 font-mono mt-1.5">
                  {displayPassRate}%
                  <span className="text-xs font-semibold text-slate-500 ml-1.5 font-sans">
                    ({exam.passedCount}/{exam.submissionsCount} SV)
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                    style={{ width: `${displayPassRate}%` }}
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">Câu hỏi cần rà soát</span>
                  <AlertTriangle className="w-4 h-4 text-rose-500" />
                </div>
                <div className="text-2xl font-black text-rose-600 font-mono mt-1.5">
                  {exam.highErrorCount}
                  <span className="text-xs font-semibold text-slate-500 ml-1.5 font-sans">
                    câu sai &gt; 55%
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 mt-1.5">
                  Có sẵn gợi ý chỉnh đề bằng AI bên dưới
                </div>
              </div>
            </div>

            {/* Charts Row: Donut (Đúng/Sai/Bỏ qua) + Horizontal Bars (Chủ đề yếu nhất) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Donut Chart */}
              <div className="md:col-span-5 p-4 rounded-xl bg-white border border-slate-200 shadow-2xs flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900">Đúng / Sai / Bỏ qua</h4>
                  <p className="text-[11px] text-slate-500">Tỷ lệ phân bố câu trả lời toàn bài thi</p>
                </div>

                <div className="flex items-center justify-center gap-5 py-3">
                  <svg viewBox="0 0 100 100" className="w-28 h-28 -rotate-90 shrink-0">
                    <circle cx="50" cy="50" r={r} fill="none" stroke="#e2e8f0" strokeWidth="12" />
                    <circle
                      cx="50"
                      cy="50"
                      r={r}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="12"
                      strokeDasharray={`${correctLen} ${circ}`}
                      strokeDashoffset={0}
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r={r}
                      fill="none"
                      stroke="#f43f5e"
                      strokeWidth="12"
                      strokeDasharray={`${incorrectLen} ${circ}`}
                      strokeDashoffset={-correctLen}
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r={r}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="12"
                      strokeDasharray={`${skippedLen} ${circ}`}
                      strokeDashoffset={-(correctLen + incorrectLen)}
                    />
                  </svg>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <span className="text-slate-600">Đúng:</span>
                      <strong className="font-mono text-slate-900">{exam.distribution.correct}%</strong>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      <span className="text-slate-600">Sai:</span>
                      <strong className="font-mono text-slate-900">{exam.distribution.incorrect}%</strong>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                      <span className="text-slate-600">Bỏ qua:</span>
                      <strong className="font-mono text-slate-900">{exam.distribution.skipped}%</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Weakest Topics Bar Chart */}
              <div className="md:col-span-7 p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-900">
                      Chủ đề yếu nhất (So sánh tỷ lệ sai)
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Xếp hạng từ cao xuống thấp để giảng viên ưu tiên ôn tập
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-bold">
                    {exam.weakestTopics.length} chủ đề
                  </span>
                </div>

                <div className="space-y-2.5">
                  {exam.weakestTopics.map((topic) => (
                    <div key={topic.name} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-800">{topic.name}</span>
                        <span className="font-mono font-bold text-rose-600">
                          {topic.errorRate}% sai{' '}
                          <span className="text-[10px] font-normal text-slate-400">
                            ({topic.attempts} lượt)
                          </span>
                        </span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            topic.errorRate >= 60
                              ? 'bg-rose-500'
                              : topic.errorRate >= 40
                                ? 'bg-amber-500'
                                : 'bg-teal-500'
                          }`}
                          style={{ width: `${topic.errorRate}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Most Incorrect Questions + Interactive AI Improvement Diff */}
            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900">
                    Điểm cần chú ý · Câu hỏi sai nhiều nhất &amp; AI Đề xuất cải thiện
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Bấm <strong>“AI Đề xuất cải thiện”</strong> để xem so sánh Bản gốc vs. Đề xuất
                    mới (kèm chấm điểm LLM-as-a-Judge)
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {exam.mostIncorrectQuestions.map((q) => {
                  const decision = questionDecision[q.id];
                  const isOpen = openDiffQId === q.id;
                  const isBusy = improvingQId === q.id;

                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden"
                    >
                      <div className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                            <span className="font-mono font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-800">
                              {q.code}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 font-bold">
                              {q.errorRate}% sai ({q.attempts} lượt)
                            </span>
                            <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                              {q.issueTag}
                            </span>
                            {decision === 'applied' && (
                              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                                ✓ Đã duyệt cập nhật Version mới
                              </span>
                            )}
                            {decision === 'rejected' && (
                              <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-600 font-bold">
                                Giữ bản gốc
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm font-semibold text-slate-900">
                            {decision === 'applied' ? q.aiProposedContent : q.originalContent}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleTriggerAiImprove(q.id)}
                          disabled={isBusy}
                          className="shrink-0 px-3 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          {isBusy ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Wand2 className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {isBusy
                              ? 'AI đang phân tích...'
                              : isOpen
                                ? 'Ẩn so sánh Diff'
                                : 'AI Đề xuất cải thiện'}
                          </span>
                        </button>
                      </div>

                      {/* Side-by-side Comparison Diff */}
                      {isOpen && (
                        <div className="p-4 bg-white border-t border-slate-200 space-y-3">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                            <div className="p-3 rounded-lg bg-rose-50/50 border border-rose-200 space-y-2">
                              <div className="font-extrabold text-rose-800 uppercase text-[10px]">
                                Bản gốc hiện tại (v1)
                              </div>
                              <p className="font-semibold text-slate-800">{q.originalContent}</p>
                              <ul className="space-y-1 text-slate-600">
                                {q.originalOptions.map((o, i) => (
                                  <li key={i}>{o}</li>
                                ))}
                              </ul>
                            </div>

                            <div className="p-3 rounded-lg bg-emerald-50/60 border border-emerald-300 space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="font-extrabold text-emerald-800 uppercase text-[10px]">
                                  Đề xuất AI mới (v2 · Đã kiểm JSON)
                                </span>
                                <span className="font-mono font-bold text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                                  Judge: {q.judgeScore}/10
                                </span>
                              </div>
                              <p className="font-semibold text-slate-900">{q.aiProposedContent}</p>
                              <ul className="space-y-1 text-slate-700">
                                {q.aiProposedOptions.map((o, i) => (
                                  <li
                                    key={i}
                                    className={
                                      o.startsWith(`${q.aiProposedAnswer}.`)
                                        ? 'font-bold text-emerald-800'
                                        : ''
                                    }
                                  >
                                    {o}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="p-2.5 rounded-lg bg-violet-50 border border-violet-200 text-xs text-violet-950">
                            <strong>Lý do AI đề xuất: </strong>
                            {q.aiRationale}
                          </div>

                          <div className="flex flex-wrap items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setQuestionDecision((p) => ({ ...p, [q.id]: 'rejected' }))
                              }
                              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer"
                            >
                              Từ chối (Giữ v1)
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setQuestionDecision((p) => ({ ...p, [q.id]: 'applied' }))
                              }
                              className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Duyệt lưu thành Version 2
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* ============================================================= */}
        {/* SCREEN 2: AI QUESTION GENERATOR (/lecturer/upload-doc-ai)     */}
        {/* ============================================================= */}
        {activeScreen === 'ai-gen' && (
          <>
            {/* Header + 4-Step Indicator */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Tải tài liệu &amp; tạo câu hỏi bằng AI
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Trích xuất văn bản từ giáo trình → BullMQ Async Worker → Giảng viên kiểm duyệt
                  trước khi xuất bản.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                {(
                  [
                    { id: 'upload', label: '1. Tài liệu' },
                    { id: 'configure', label: '2. Cấu hình AI' },
                    { id: 'review', label: '3. Giảng viên duyệt' },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setAiStep(s.id)}
                    className={`px-2.5 py-1 rounded-lg border cursor-pointer transition-all ${
                      aiStep === s.id
                        ? 'bg-[#148296] text-white border-[#148296]'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-teal-400'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* STEP 1: UPLOAD / SELECT DOC */}
            {aiStep === 'upload' && (
              <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-4">
                <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Upload className="w-4 h-4 text-[#148296]" />
                  Chọn giáo trình mẫu hoặc tải tệp thật (.txt, .md)
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.md,.csv,.json"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleUploadRealTextFile(f);
                  }}
                />

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-300 hover:border-[#148296] rounded-xl p-6 text-center cursor-pointer transition-colors bg-slate-50/70"
                >
                  <Upload className="w-8 h-8 text-[#148296] mx-auto mb-2" />
                  <p className="text-sm font-bold text-slate-800">
                    Nhấn để tải tệp giáo trình (.txt, .md, .json) từ máy tính
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Hoặc chọn nhanh 1 trong 2 giáo trình TDTU mẫu bên dưới:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SAMPLE_DOC_PRESETS.map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => handleSelectPresetDoc(doc.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                        selectedPresetId === doc.id && !customFileName
                          ? 'border-[#148296] bg-teal-50/50 ring-1 ring-[#148296]'
                          : 'border-slate-200 bg-white hover:border-teal-300'
                      }`}
                    >
                      <FileText className="w-6 h-6 text-[#148296] shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          {doc.fileName}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {doc.courseLabel} · {doc.sizeLabel}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: CONFIGURE AI GENERATION */}
            {aiStep === 'configure' && (
              <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-4">
                {/* Active Extracted Doc Bar */}
                <div className="p-3 rounded-xl bg-teal-50/60 border border-teal-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FileText className="w-5 h-5 text-[#148296] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-slate-900 truncate">
                        {customFileName || activePreset.fileName}
                      </div>
                      <div className="text-[11px] text-teal-800">
                        Đã trích xuất {(customExcerpt?.length || activePreset.charCount).toLocaleString()} ký tự ·
                        Sẵn sàng gửi vào hàng đợi AI
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {SAMPLE_DOC_PRESETS.map((doc) => (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => handleSelectPresetDoc(doc.id)}
                        className={`px-2 py-1 rounded text-[11px] font-bold border cursor-pointer ${
                          selectedPresetId === doc.id && !customFileName
                            ? 'bg-[#148296] text-white border-[#148296]'
                            : 'bg-white text-slate-600 border-slate-200'
                        }`}
                      >
                        {doc.id === 'doc-ai-heuristic' ? 'Mẫu A* (AI)' : 'Mẫu BullMQ (Web)'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Extracted Preview Snippet */}
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 italic leading-relaxed">
                  “{customExcerpt || activePreset.excerpt}”
                </div>

                {/* Config Grid matching UploadDocAIGen.tsx */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Số lượng câu hỏi
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={numQuestions}
                      onChange={(e) => setNumQuestions(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-900 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Độ khó mục tiêu
                    </label>
                    <select
                      value={targetDifficulty}
                      onChange={(e) =>
                        setTargetDifficulty(
                          e.target.value as 'easy' | 'medium' | 'hard' | 'mixed'
                        )
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-900 bg-white"
                    >
                      <option value="mixed">Kết hợp (Dễ – Trung bình – Khó)</option>
                      <option value="easy">Dễ</option>
                      <option value="medium">Trung bình</option>
                      <option value="hard">Khó</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                      Loại câu hỏi
                    </label>
                    <select
                      value={questionType}
                      onChange={(e) => setQuestionType(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-900 bg-white"
                    >
                      <option value="MIXED">Kết hợp (7+ dạng câu hỏi)</option>
                      <option value="MULTIPLE_CHOICE">Trắc nghiệm nhiều lựa chọn</option>
                      <option value="TRUE_FALSE">Đúng / Sai</option>
                      <option value="SHORT_ANSWER">Trả lời ngắn</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Định hướng của giảng viên (Prompt Focus)
                  </label>
                  <textarea
                    rows={2}
                    value={focusPrompt}
                    onChange={(e) => setFocusPrompt(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#148296]"
                  />
                </div>

                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    Nội dung do AI tạo chỉ được lưu vào Ngân hàng câu hỏi sau khi giảng viên xem và
                    bấm <strong>Duyệt</strong> (Human-in-the-loop).
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => setAiStep('upload')}
                    className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
                  >
                    Đổi tài liệu
                  </button>
                  <button
                    type="button"
                    onClick={handleRunAiGeneration}
                    className="px-4 py-2 rounded-lg bg-[#148296] hover:bg-[#0f6d7e] text-white text-xs font-extrabold flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <Sparkles className="w-4 h-4" />
                    Tạo câu hỏi bằng AI (BullMQ)
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: ASYNC BULLMQ PIPELINE ANIMATION */}
            {aiStep === 'generating' && (
              <div className="p-8 rounded-xl bg-white border border-slate-200 text-center space-y-4">
                <Loader2 className="w-10 h-10 text-[#148296] animate-spin mx-auto" />
                <div>
                  <h4 className="text-base font-extrabold text-slate-900">
                    AI Worker đang sinh câu hỏi từ giáo trình...
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    NestJS → Redis BullMQ → Multi-Provider LLM → JSON Repair → Vector Deduplication →
                    LLM-as-a-Judge
                  </p>
                </div>
                <div className="max-w-md mx-auto h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#148296] rounded-full transition-all duration-300"
                    style={{ width: `${queueProgress}%` }}
                  />
                </div>
                <div className="flex flex-wrap justify-center gap-2 text-[11px] font-mono text-slate-600">
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                    ✓ Structured JSON Repair
                  </span>
                  <span className="px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                    ✓ Cosine Dedup &lt; 0.30
                  </span>
                  <span className="px-2 py-0.5 rounded bg-violet-50 text-violet-700 border border-violet-200">
                    ✓ LLM-as-a-Judge
                  </span>
                </div>
              </div>
            )}

            {/* STEP 4: LECTURER REVIEW & APPROVE */}
            {aiStep === 'review' && (
              <div className="space-y-4">
                {/* Summary Counters */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-white border border-slate-200 text-center">
                    <div className="text-xl font-black text-emerald-600 font-mono">{approvedCount}</div>
                    <div className="text-[11px] font-semibold text-slate-500">Đã duyệt</div>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-slate-200 text-center">
                    <div className="text-xl font-black text-amber-600 font-mono">{pendingCount}</div>
                    <div className="text-[11px] font-semibold text-slate-500">Chờ xem xét</div>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-slate-200 text-center">
                    <div className="text-xl font-black text-rose-600 font-mono">{rejectedCount}</div>
                    <div className="text-[11px] font-semibold text-slate-500">Đã từ chối</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setAiStep('configure')}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Cấu hình &amp; tạo lại
                  </button>

                  <button
                    type="button"
                    disabled={approvedCount === 0}
                    onClick={() =>
                      setSavedBankToast(
                        `Đã lưu thành công ${approvedCount} câu hỏi đã duyệt vào Ngân hàng câu hỏi (${activePreset.courseId}) kèm Version History!`
                      )
                    }
                    className="px-4 py-1.5 rounded-lg bg-[#148296] hover:bg-[#0f6d7e] disabled:opacity-50 text-white text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Lưu {approvedCount} câu vào Ngân hàng
                  </button>
                </div>

                {savedBankToast && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-xs font-bold text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{savedBankToast}</span>
                  </div>
                )}

                {/* Generated Questions Cards */}
                <div className="space-y-3">
                  {generatedQuestions.map((q, idx) => (
                    <div
                      key={q.id}
                      className={`p-4 rounded-xl bg-white border transition-all space-y-2.5 ${
                        q.approved === true
                          ? 'border-emerald-300 ring-1 ring-emerald-200'
                          : q.approved === false
                            ? 'border-slate-200 opacity-60'
                            : 'border-slate-200'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                          <span className="font-mono font-bold text-slate-500">#{idx + 1}</span>
                          <span className="px-2 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200 font-bold">
                            {q.typeLabel}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded font-bold border ${
                              q.difficulty === 'easy'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : q.difficulty === 'medium'
                                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                                  : 'bg-rose-50 text-rose-700 border-rose-200'
                            }`}
                          >
                            {q.difficultyLabel}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-violet-50 text-violet-700 border border-violet-200 font-mono font-bold flex items-center gap-1">
                            <Cpu className="w-3 h-3" />
                            Judge {q.judgeScore}/10 · Dup {(q.cosineDupScore * 100).toFixed(0)}%
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setGeneratedQuestions((prev) =>
                                prev.map((it) => (it.id === q.id ? { ...it, approved: true } : it))
                              )
                            }
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold border flex items-center gap-1 cursor-pointer ${
                              q.approved === true
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-white text-emerald-700 border-emerald-300 hover:bg-emerald-50'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Duyệt
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setGeneratedQuestions((prev) =>
                                prev.map((it) => (it.id === q.id ? { ...it, approved: false } : it))
                              )
                            }
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold border flex items-center gap-1 cursor-pointer ${
                              q.approved === false
                                ? 'bg-rose-600 text-white border-rose-600'
                                : 'bg-white text-rose-700 border-rose-300 hover:bg-rose-50'
                            }`}
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            Từ chối
                          </button>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm font-bold text-slate-900">{q.content}</p>

                      {q.options && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          {q.options.map((opt) => (
                            <div
                              key={opt.key}
                              className={`p-2 rounded-lg border flex items-start gap-2 ${
                                opt.isCorrect
                                  ? 'border-emerald-400 bg-emerald-50/70 font-semibold text-emerald-950'
                                  : 'border-slate-200 bg-slate-50/60 text-slate-700'
                              }`}
                            >
                              <span className="font-mono font-bold shrink-0">{opt.key}.</span>
                              <span>{opt.text}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {q.shortAnswer && (
                        <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-300 text-xs text-emerald-950">
                          <strong>Đáp án gợi ý: </strong>
                          {q.shortAnswer}
                        </div>
                      )}

                      <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-600">
                        <strong>Giải thích: </strong>
                        {q.explanation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
