import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  UserCheck,
  GraduationCap,
  FileText,
  Code2,
  Play,
  Clock,
  ShieldCheck,
  Eye,
  RotateCcw,
  ChevronRight,
} from 'lucide-react';
import {
  MODULE_ASSESSMENT_SCENARIOS,
  LESSON_PLAN_SCENARIOS,
  TEACHING_DEMO_SEGMENTS,
} from '../../data/etpTesolData';

type SandboxTab = 'assessment' | 'lesson-plan' | 'teaching-demo';
type SandboxRole = 'student' | 'trainer';

export const EtpSandboxSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SandboxTab>('assessment');
  const [role, setRole] = useState<SandboxRole>('student');

  // Module 1 state
  const [assessmentIdx, setAssessmentIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>('B');
  const [submittedAssessment, setSubmittedAssessment] = useState<boolean>(true);
  const [approvedBankIds, setApprovedBankIds] = useState<Record<string, boolean>>({
    'grammar-present-perfect': true,
    'classroom-stt': false,
  });

  // Module 2 state
  const [lessonIdx, setLessonIdx] = useState(0);
  const [isAnalyzingLp, setIsAnalyzingLp] = useState(false);
  const [hasAnalyzedLp, setHasAnalyzedLp] = useState(true);
  const [lpViewMode, setLpViewMode] = useState<'visual' | 'json'>('visual');
  const [trainerReviewState, setTrainerReviewState] = useState<
    Record<string, 'pending' | 'approved' | 'revision_requested'>
  >({
    'lp-present-perfect-draft': 'pending',
    'lp-ordering-food-strong': 'pending',
  });
  const [trainerCustomNote, setTrainerCustomNote] = useState(
    'Đồng ý với gợi ý của hệ thống: Em cần viết lại mục tiêu bài học đo lường được và thêm 10 phút pair-work cuối giờ trước khi dạy thử nhé.'
  );

  // Module 3 state
  const [activeSegmentId, setActiveSegmentId] = useState<string>(TEACHING_DEMO_SEGMENTS[2].id);
  const [trainerChecklist, setTrainerChecklist] = useState<Record<string, boolean>>({
    eyeContact: true,
    bodyLanguage: true,
    classRapport: true,
    timeControl: false,
  });
  const [demoTrainerComment, setDemoTrainerComment] = useState(
    'Giáo sinh dẫn nhập tự nhiên, CCQs tốt ở phút 03:12. Tuy nhiên ở phút 05:35 cần chia nhỏ chỉ dẫn (step-by-step) và thêm ICQs để học viên không bị khựng khi bắt đầu làm việc cặp.'
  );
  const [demoOutcome, setDemoOutcome] = useState<'pass' | 'coaching' | 'pending'>('coaching');
  const [demoSaved, setDemoSaved] = useState(false);

  const currentAssessment = MODULE_ASSESSMENT_SCENARIOS[assessmentIdx];
  const selectedOption = currentAssessment.options.find((o) => o.id === selectedOptionId) || null;
  const isCurrentBankApproved = approvedBankIds[currentAssessment.id];

  const currentLp = LESSON_PLAN_SCENARIOS[lessonIdx];
  const currentLpReviewStatus = trainerReviewState[currentLp.id] || 'pending';

  const currentSegment =
    TEACHING_DEMO_SEGMENTS.find((s) => s.id === activeSegmentId) || TEACHING_DEMO_SEGMENTS[0];

  const handleSelectAssessmentScenario = (idx: number) => {
    setAssessmentIdx(idx);
    setSelectedOptionId(null);
    setSubmittedAssessment(false);
  };

  const handleSelectLessonScenario = (idx: number) => {
    setLessonIdx(idx);
    setHasAnalyzedLp(true);
    setIsAnalyzingLp(false);
  };

  const handleRunLpAnalysis = () => {
    setIsAnalyzingLp(true);
    setHasAnalyzedLp(false);
    window.setTimeout(() => {
      setIsAnalyzingLp(false);
      setHasAnalyzedLp(true);
    }, 450);
  };

  return (
    <section id="sandbox" className="scroll-mt-20 py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            Interactive Concept Prototype · Dữ liệu minh họa
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Trải nghiệm 3 Module:{' '}
            <span className="text-blue-700">AI-Assisted TESOL Assessment Companion</span>
          </h2>
          <p className="mt-2.5 text-slate-600 text-sm sm:text-base leading-relaxed">
            Bản mẫu tương tác mô phỏng cách mở rộng LMS hiện tại bằng 3 công cụ AI theo mức độ kiểm soát
            tăng dần của con người. Anh/chị có thể bấm chuyển đổi giữa 3 module và thử vai trò{' '}
            <strong className="text-slate-800">Học viên / Trainer</strong> ngay bên dưới.
          </p>
        </div>

        {/* LMS Workspace Frame */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-900/5 overflow-hidden">
          {/* Simulated LMS Header Bar */}
          <div className="bg-slate-900 text-white px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <div className="h-4 w-px bg-slate-700 hidden sm:block" />
              <div className="text-xs sm:text-sm font-semibold text-slate-100 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-sky-400 shrink-0" />
                <span>ETP LMS Concept Sandbox</span>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[11px] font-medium border border-slate-700">
                  Mock Prototype · Không phải hệ thống thật
                </span>
              </div>
            </div>

            {/* Role Switcher */}
            <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl border border-slate-700 text-xs font-bold">
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                  role === 'student'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Góc nhìn Học viên
              </button>
              <button
                type="button"
                onClick={() => setRole('trainer')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                  role === 'trainer'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                Góc nhìn Trainer Review
              </button>
            </div>
          </div>

          {/* 3 Module Tabs */}
          <div className="bg-slate-50 border-b border-slate-200 px-4 sm:px-6 pt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('assessment')}
              className={`px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-bold border border-b-0 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'assessment'
                  ? 'bg-white text-blue-700 border-slate-200 shadow-2xs relative top-px'
                  : 'bg-slate-100/70 text-slate-600 border-transparent hover:bg-slate-100'
              }`}
            >
              <span className="w-5 h-5 rounded-md bg-blue-100 text-blue-700 inline-flex items-center justify-center text-[11px] font-extrabold">
                1
              </span>
              <span>Module Assessment Assistant</span>
              <span className="hidden lg:inline px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] border border-blue-200">
                AI cao · Có duyệt
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('lesson-plan')}
              className={`px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-bold border border-b-0 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'lesson-plan'
                  ? 'bg-white text-indigo-700 border-slate-200 shadow-2xs relative top-px'
                  : 'bg-slate-100/70 text-slate-600 border-transparent hover:bg-slate-100'
              }`}
            >
              <span className="w-5 h-5 rounded-md bg-indigo-100 text-indigo-700 inline-flex items-center justify-center text-[11px] font-extrabold">
                2
              </span>
              <span>AI Lesson Plan Reviewer</span>
              <span className="hidden lg:inline px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] border border-indigo-200">
                Theo Rubric
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('teaching-demo')}
              className={`px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-bold border border-b-0 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'teaching-demo'
                  ? 'bg-white text-amber-800 border-slate-200 shadow-2xs relative top-px'
                  : 'bg-slate-100/70 text-slate-600 border-transparent hover:bg-slate-100'
              }`}
            >
              <span className="w-5 h-5 rounded-md bg-amber-100 text-amber-800 inline-flex items-center justify-center text-[11px] font-extrabold">
                3
              </span>
              <span>Teaching Demo Copilot</span>
              <span className="hidden lg:inline px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 text-[10px] border border-amber-200">
                Human-led
              </span>
            </button>
          </div>

          {/* ========================================================== */}
          {/* TAB 1: MODULE ASSESSMENT ASSISTANT                         */}
          {/* ========================================================== */}
          {activeTab === 'assessment' && (
            <div className="p-5 sm:p-7">
              {/* Scenario switcher & Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">
                    Chọn Module:
                  </span>
                  {MODULE_ASSESSMENT_SCENARIOS.map((sc, idx) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => handleSelectAssessmentScenario(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                        assessmentIdx === idx
                          ? 'bg-blue-50 text-blue-700 border-blue-300'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {sc.moduleName}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-medium border border-slate-200">
                    📚 Nguồn: {currentAssessment.approvedSource}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-md font-bold border ${
                      isCurrentBankApproved
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}
                  >
                    {isCurrentBankApproved
                      ? '✅ Approved in Question Bank'
                      : '⏳ AI Draft · Chưa đưa vào bài thi chính thức'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left: Question Interaction */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center justify-between text-xs font-bold text-blue-700 mb-2">
                      <span>CÂU HỎI TÌNH HUỐNG SƯ PHẠM · {currentAssessment.level}</span>
                      <span className="text-slate-500 font-mono">
                        DupCheck: {(currentAssessment.similarityScore * 100).toFixed(0)}% (OK)
                      </span>
                    </div>
                    <p className="text-slate-900 font-semibold text-base leading-relaxed">
                      {currentAssessment.question}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {currentAssessment.options.map((opt) => {
                      const isSelected = selectedOptionId === opt.id;
                      const showResult = submittedAssessment;

                      let optionStyles =
                        'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/30';
                      if (showResult && opt.isCorrect) {
                        optionStyles = 'border-emerald-400 bg-emerald-50/70 ring-1 ring-emerald-400';
                      } else if (showResult && isSelected && !opt.isCorrect) {
                        optionStyles = 'border-rose-300 bg-rose-50/70';
                      } else if (isSelected) {
                        optionStyles = 'border-blue-500 bg-blue-50/60 ring-1 ring-blue-500';
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setSelectedOptionId(opt.id);
                            setSubmittedAssessment(true);
                          }}
                          className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${optionStyles}`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-extrabold border ${
                              showResult && opt.isCorrect
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : showResult && isSelected && !opt.isCorrect
                                  ? 'bg-rose-600 text-white border-rose-600'
                                  : isSelected
                                    ? 'bg-blue-600 text-white border-blue-600'
                                    : 'bg-slate-100 text-slate-700 border-slate-200'
                            }`}
                          >
                            {opt.label}
                          </span>
                          <span className="text-sm text-slate-800 leading-relaxed pt-0.5">
                            {opt.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Grounded Explanation & Control Gates */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="p-5 rounded-xl bg-blue-50/60 border border-blue-200">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-extrabold text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-blue-600" />
                        Giải thích dựa trên học liệu ETP
                      </span>
                      {submittedAssessment && selectedOption && (
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                            selectedOption.isCorrect
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {selectedOption.isCorrect ? 'Đáp án phù hợp' : 'Cần xem lại khái niệm'}
                        </span>
                      )}
                    </div>

                    {submittedAssessment && selectedOption ? (
                      <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                        <p>{selectedOption.aiExplanation}</p>
                        <div className="p-3 rounded-lg bg-white border border-blue-100 text-xs space-y-1">
                          <div className="font-bold text-slate-900">
                            Chủ đề ôn tập đề xuất: {currentAssessment.revisionTopic}
                          </div>
                          <div className="text-slate-600">{currentAssessment.revisionAdvice}</div>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-slate-600 italic">
                        Chọn một phương án bên trái để xem cách AI giải thích lý do sư phạm và gợi ý
                        tài liệu ôn tập.
                      </p>
                    )}
                  </div>

                  {/* Governance / Trainer Control Box */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        Kiểm soát ngân hàng câu hỏi
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {role === 'trainer' ? 'Quyền Trainer đang bật' : 'Chế độ xem'}
                      </span>
                    </div>
                    <ul className="text-xs text-slate-600 space-y-1.5">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        Chỉ trích xuất từ tài liệu khóa học đã được phê duyệt
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        Kiểm tra trùng lặp câu hỏi (Cosine Similarity check)
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        Lưu phiên bản, nguồn trích dẫn và lịch sử phê duyệt
                      </li>
                    </ul>

                    {role === 'trainer' && (
                      <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-700">
                          Thao tác học thuật:
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setApprovedBankIds((prev) => ({
                              ...prev,
                              [currentAssessment.id]: !prev[currentAssessment.id],
                            }))
                          }
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            isCurrentBankApproved
                              ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                              : 'bg-emerald-600 text-white hover:bg-emerald-700'
                          }`}
                        >
                          {isCurrentBankApproved
                            ? 'Chuyển về Bản nháp'
                            : 'Phê duyệt vào Ngân hàng thi'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 2: AI LESSON PLAN REVIEWER                             */}
          {/* ========================================================== */}
          {activeTab === 'lesson-plan' && (
            <div className="p-5 sm:p-7">
              {/* Top Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">
                    Giáo án mẫu:
                  </span>
                  {LESSON_PLAN_SCENARIOS.map((lp, idx) => (
                    <button
                      key={lp.id}
                      type="button"
                      onClick={() => handleSelectLessonScenario(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                        lessonIdx === idx
                          ? 'bg-indigo-50 text-indigo-700 border-indigo-300'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {lp.title}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRunLpAnalysis}
                    disabled={isAnalyzingLp}
                    className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                  >
                    <RotateCcw className={`w-3.5 h-3.5 ${isAnalyzingLp ? 'animate-spin' : ''}`} />
                    {isAnalyzingLp ? 'Đang đối chiếu Rubric...' : 'Chạy lại AI Rà soát Rubric'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left: Submitted Lesson Plan */}
                <div className="lg:col-span-5 bg-slate-50 rounded-xl border border-slate-200 p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-indigo-600" />
                      Bản nộp của Học viên
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                      Parsed Input
                    </span>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm">
                    <div>
                      <div className="text-[11px] font-bold text-slate-500 uppercase">Topic</div>
                      <div className="font-semibold text-slate-900">{currentLp.topic}</div>
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-slate-500 uppercase">
                        Learner Profile
                      </div>
                      <div className="text-slate-700">{currentLp.learnerProfile}</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white border border-slate-200">
                      <div className="text-[11px] font-bold text-slate-500 uppercase mb-0.5">
                        Learning Objectives
                      </div>
                      <div className="text-slate-800 italic">“{currentLp.objectives}”</div>
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-slate-500 uppercase">
                        Methodology
                      </div>
                      <div className="text-slate-800 font-medium">{currentLp.methodology}</div>
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-slate-500 uppercase mb-1">
                        Stages & Timing
                      </div>
                      <ul className="space-y-1 text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                        {currentLp.stages.map((st, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-indigo-500 font-bold">•</span>
                            <span>{st}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-slate-500 uppercase">
                        Assessment
                      </div>
                      <div className="text-slate-700 text-xs">{currentLp.assessment}</div>
                    </div>
                  </div>
                </div>

                {/* Right: Structured Rubric Review + JSON Toggle + Trainer Gate */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-md text-xs font-bold border ${
                          currentLpReviewStatus === 'approved'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : currentLpReviewStatus === 'revision_requested'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                        }`}
                      >
                        {currentLpReviewStatus === 'approved'
                          ? '✅ Trainer Approved · Feedback chính thức'
                          : currentLpReviewStatus === 'revision_requested'
                            ? '↩️ Trainer yêu cầu chỉnh sửa lại giáo án'
                            : '⏳ AI-generated draft · Đang chờ Trainer review'}
                      </span>
                    </div>

                    {/* Visual / JSON Toggle */}
                    <div className="inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200 text-xs font-bold">
                      <button
                        type="button"
                        onClick={() => setLpViewMode('visual')}
                        className={`px-2.5 py-1 rounded-md cursor-pointer transition-all ${
                          lpViewMode === 'visual'
                            ? 'bg-white text-slate-900 shadow-2xs'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        Giao diện góp ý
                      </button>
                      <button
                        type="button"
                        onClick={() => setLpViewMode('json')}
                        className={`px-2.5 py-1 rounded-md cursor-pointer transition-all flex items-center gap-1 ${
                          lpViewMode === 'json'
                            ? 'bg-slate-900 text-sky-300 shadow-2xs'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        Structured JSON
                      </button>
                    </div>
                  </div>

                  {isAnalyzingLp ? (
                    <div className="h-72 rounded-xl border border-indigo-100 bg-indigo-50/40 flex flex-col items-center justify-center gap-3 text-indigo-700">
                      <RotateCcw className="w-6 h-6 animate-spin" />
                      <span className="text-sm font-semibold">
                        Đang đối chiếu giáo án với Rubric ETP & kiểm tra Schema JSON...
                      </span>
                    </div>
                  ) : hasAnalyzedLp && lpViewMode === 'visual' ? (
                    <div className="space-y-4">
                      {/* 6 Criteria Table */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {currentLp.criteria.map((c) => (
                          <div
                            key={c.key}
                            className="p-3 rounded-xl border border-slate-200 bg-white space-y-1"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-slate-900">{c.label}</span>
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  c.status === 'good'
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                    : 'bg-amber-50 text-amber-800 border border-amber-200'
                                }`}
                              >
                                {c.status === 'good' ? 'Đạt' : 'Cần cải thiện'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 leading-snug">{c.feedback}</p>
                          </div>
                        ))}
                      </div>

                      {/* Strengths / Areas / Suggestions */}
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
                        <div>
                          <span className="font-extrabold text-emerald-700 uppercase">
                            Strengths:{' '}
                          </span>
                          <span className="text-slate-700">{currentLp.strengths.join(' ')}</span>
                        </div>
                        <div>
                          <span className="font-extrabold text-amber-700 uppercase">
                            Areas to improve:{' '}
                          </span>
                          <span className="text-slate-700">
                            {currentLp.areasToImprove.join(' ')}
                          </span>
                        </div>
                        <div>
                          <span className="font-extrabold text-blue-700 uppercase">
                            Suggestions:{' '}
                          </span>
                          <span className="text-slate-700">{currentLp.suggestions.join(' ')}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl bg-slate-900 p-4 border border-slate-800 text-xs font-mono text-slate-100 overflow-x-auto space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-emerald-400 border-b border-slate-800 pb-2">
                        <span>✓ JSON Schema Validated (No raw unprompted free-text)</span>
                        <span>requires_trainer_review: true</span>
                      </div>
                      <pre className="leading-relaxed text-sky-200">
                        {JSON.stringify(currentLp.structuredJson, null, 2)}
                      </pre>
                    </div>
                  )}

                  {/* Trainer Review Gate Box */}
                  <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-emerald-900 uppercase flex items-center gap-1.5">
                        <UserCheck className="w-4 h-4 text-emerald-700" />
                        Trainer Review Gate (Human-in-the-loop)
                      </span>
                      <span className="text-[11px] text-emerald-800 font-medium">
                        {role === 'student'
                          ? 'Thử chuyển sang "Góc nhìn Trainer" để duyệt'
                          : 'Trainer có thể chỉnh sửa trước khi gửi'}
                      </span>
                    </div>

                    {role === 'trainer' ? (
                      <div className="space-y-2.5">
                        <textarea
                          rows={2}
                          value={trainerCustomNote}
                          onChange={(e) => setTrainerCustomNote(e.target.value)}
                          className="w-full rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setTrainerReviewState((p) => ({ ...p, [currentLp.id]: 'approved' }))
                            }
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                          >
                            Xác nhận & Gửi học viên
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setTrainerReviewState((p) => ({
                                ...p,
                                [currentLp.id]: 'revision_requested',
                              }))
                            }
                            className="px-3 py-1.5 rounded-lg bg-white hover:bg-amber-50 text-amber-800 border border-amber-300 text-xs font-bold cursor-pointer"
                          >
                            Yêu cầu học viên sửa thêm
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-emerald-900">
                        {currentLpReviewStatus === 'approved'
                          ? `Nhận xét đã được Trainer xác nhận: “${trainerCustomNote}”`
                          : 'Feedback AI tạo ra đang ở hàng đợi kiểm duyệt. Học viên chỉ nhìn thấy kết luận chính thức sau khi Trainer xác nhận.'}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 3: TEACHING DEMO COPILOT (HUMAN-LED)                   */}
          {/* ========================================================== */}
          {activeTab === 'teaching-demo' && (
            <div className="p-5 sm:p-7 space-y-5">
              {/* Important Guardrail Callout */}
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                  <strong>Nguyên tắc Human-led Evaluation:</strong> AI <strong>không</strong> tự
                  động chấm điểm Demo Teaching. Video và transcript chỉ giúp Trainer tra cứu nhanh mốc
                  thời gian và đối chiếu với Lesson Plan; Trainer trực tiếp quan sát tương tác lớp và
                  đưa ra đánh giá chuyên môn cuối cùng.
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left: Timestamped Transcript + Keyframe Context */}
                <div className="lg:col-span-7 space-y-4">
                  {/* Mock Video Bar */}
                  <div className="rounded-xl bg-slate-900 text-white p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span className="font-semibold flex items-center gap-2">
                        <Play className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        Recording: Demo_Teaching_PresentPerfect_A2.mp4
                      </span>
                      <span className="font-mono text-slate-400">Consent Verified ✓ · 09:20</span>
                    </div>

                    {/* Clickable Timeline Segments */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {TEACHING_DEMO_SEGMENTS.map((seg) => (
                        <button
                          key={seg.id}
                          type="button"
                          onClick={() => setActiveSegmentId(seg.id)}
                          className={`p-2.5 rounded-lg text-left border transition-all cursor-pointer ${
                            activeSegmentId === seg.id
                              ? 'bg-amber-500/20 border-amber-400 text-white'
                              : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] font-mono text-amber-300 mb-0.5">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {seg.timeRange}
                            </span>
                            {seg.needsAttention && (
                              <span className="px-1.5 py-0.2 rounded bg-amber-500 text-slate-950 font-extrabold text-[9px]">
                                Review
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-bold truncate">{seg.stage}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Transcript + AI Evidence Detail */}
                  <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <div>
                        <div className="text-xs font-bold text-amber-700 uppercase">
                          {currentSegment.timeRange} · {currentSegment.stage}
                        </div>
                        <div className="text-xs text-slate-500">{currentSegment.lessonPlanRef}</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold">
                        Speech-to-Text Transcript
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {currentSegment.speakerTurns.map((turn, idx) => (
                        <div
                          key={idx}
                          className={`p-3 rounded-lg text-xs sm:text-sm leading-relaxed ${
                            turn.speaker === 'Note'
                              ? 'bg-amber-50 border border-amber-200 text-amber-900 italic'
                              : turn.speaker === 'Students'
                                ? 'bg-blue-50/60 border border-blue-100 text-slate-800'
                                : 'bg-slate-50 border border-slate-200 text-slate-900'
                          }`}
                        >
                          <span className="font-extrabold mr-2">
                            {turn.speaker === 'Note' ? 'Ghi chú kỹ thuật:' : `${turn.speaker}:`}
                          </span>
                          <span>{turn.text}</span>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
                        <div className="font-bold text-slate-800 flex items-center gap-1.5">
                          <Eye className="w-3.5 h-3.5 text-slate-500" />
                          Ngữ cảnh Keyframe chọn lọc
                        </div>
                        <p>{currentSegment.keyframeContext}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-blue-50/50 border border-blue-100 text-xs text-slate-700 space-y-1">
                        <div className="font-bold text-blue-900 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                          Tổng hợp bằng chứng gợi ý
                        </div>
                        <p>{currentSegment.aiEvidenceNote}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Trainer Observation & Final Authority */}
                <div className="lg:col-span-5 bg-slate-50 rounded-xl border border-slate-200 p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                      <UserCheck className="w-4 h-4 text-emerald-700" />
                      Bảng Đánh giá của Trainer
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      Human Final Decision
                    </span>
                  </div>

                  {/* AI Prompting Questions for Trainer */}
                  <div className="p-3 rounded-lg bg-white border border-slate-200 text-xs text-slate-700 space-y-1">
                    <div className="font-bold text-amber-800">
                      Câu hỏi gợi ý cho Trainer tại mốc {currentSegment.timeRange}:
                    </div>
                    <p>{currentSegment.reviewPromptForTrainer}</p>
                  </div>

                  {/* Direct Observation Checklist (Things AI cannot judge) */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-slate-500 uppercase">
                      Hạng mục Trainer quan sát trực tiếp (AI không thể chấm)
                    </div>
                    {[
                      { key: 'eyeContact', label: 'Giao tiếp ánh mắt & bao quát cả lớp' },
                      { key: 'bodyLanguage', label: 'Ngôn ngữ cơ thể, giọng nói & năng lượng' },
                      { key: 'classRapport', label: 'Tương tác thật & không khí học tập' },
                      { key: 'timeControl', label: 'Xử lý tình huống & kiểm soát nhịp độ chuyển bước' },
                    ].map((item) => (
                      <label
                        key={item.key}
                        className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-800 cursor-pointer hover:border-blue-300"
                      >
                        <input
                          type="checkbox"
                          checked={trainerChecklist[item.key]}
                          onChange={() => {
                            setTrainerChecklist((prev) => ({
                              ...prev,
                              [item.key]: !prev[item.key],
                            }));
                            setDemoSaved(false);
                          }}
                          className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="font-medium">{item.label}</span>
                      </label>
                    ))}
                  </div>

                  {/* Trainer Comment & Final Verdict */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-slate-500 uppercase">
                      Kết luận chuyên môn của Trainer
                    </div>
                    <textarea
                      rows={3}
                      value={demoTrainerComment}
                      onChange={(e) => {
                        setDemoTrainerComment(e.target.value);
                        setDemoSaved(false);
                      }}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <div className="flex flex-wrap gap-2">
                      {[
                        { id: 'pass' as const, label: 'Đạt chuẩn giảng dạy' },
                        { id: 'coaching' as const, label: 'Đạt · Góp ý cải thiện ICQs' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setDemoOutcome(opt.id);
                            setDemoSaved(false);
                          }}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-all ${
                            demoOutcome === opt.id
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setDemoSaved(true)}
                      className="w-full mt-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {demoSaved
                        ? 'Đã lưu đánh giá chính thức của Trainer ✓'
                        : 'Lưu Đánh giá chính thức (Trainer-Owned)'}
                    </button>
                    {demoSaved && (
                      <div className="text-[11px] text-emerald-700 font-semibold flex items-center justify-center gap-1">
                        <ChevronRight className="w-3.5 h-3.5" />
                        Bản ghi học tập được đồng bộ về LMS kèm chữ ký xác nhận của Trainer.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
