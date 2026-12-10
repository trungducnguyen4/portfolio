import React, { useState } from 'react';
import {
  Layers,
  Server,
  Shield,
  Workflow,
  ArrowRight,
  Cpu,
  CheckCircle2,
  Database,
  DollarSign,
  Lock,
} from 'lucide-react';
import {
  LMS_COMPANION_NODES,
  LIFECYCLE_AUTOMATION_NODES,
  TECH_STACK_ITEMS,
} from '../../data/etpTesolData';
import type { ArchitectureNode } from '../../data/etpTesolData';

type ArchMode = 'lms-companion' | 'lifecycle-automation';

export const EtpArchitectureSection: React.FC = () => {
  const [archMode, setArchMode] = useState<ArchMode>('lms-companion');
  const [selectedNodeId, setSelectedNodeId] = useState<string>(LMS_COMPANION_NODES[3].id);

  const nodes: ArchitectureNode[] =
    archMode === 'lms-companion' ? LMS_COMPANION_NODES : LIFECYCLE_AUTOMATION_NODES;

  const activeNode = nodes.find((n) => n.id === selectedNodeId) || nodes[0];

  const handleSwitchMode = (mode: ArchMode) => {
    setArchMode(mode);
    const nextNodes = mode === 'lms-companion' ? LMS_COMPANION_NODES : LIFECYCLE_AUTOMATION_NODES;
    setSelectedNodeId(mode === 'lms-companion' ? nextNodes[3].id : nextNodes[1].id);
  };

  const getLayerBadge = (layer: ArchitectureNode['layer']) => {
    switch (layer) {
      case 'lms':
        return { label: 'Core System', cls: 'bg-slate-100 text-slate-700 border-slate-300' };
      case 'integration':
        return { label: 'API & Integration', cls: 'bg-blue-50 text-blue-700 border-blue-200' };
      case 'ai':
        return { label: 'AI & Knowledge', cls: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
      case 'review':
        return { label: 'Validation / Gate', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
      case 'ops':
        return { label: 'Sync & Messaging', cls: 'bg-amber-50 text-amber-800 border-amber-200' };
    }
  };

  return (
    <section id="architecture" className="scroll-mt-20 py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading + Architecture Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold mb-3">
              <Layers className="w-3.5 h-3.5 text-blue-700" />
              Kiến trúc Kỹ thuật & Tích hợp Hệ thống
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Tách AI Service Độc Lập — <span className="text-blue-700">Mở rộng LMS Hiện Tại</span>
            </h2>
            <p className="mt-2.5 text-slate-600 text-sm sm:text-base leading-relaxed">
              Không thay thế LMS ngay từ đầu. Tích hợp qua Connector & REST/Webhook để dễ bảo trì,
              không phụ thuộc một model duy nhất và đảm bảo toàn vẹn dữ liệu.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => handleSwitchMode('lms-companion')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                archMode === 'lms-companion'
                  ? 'bg-blue-700 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              1. AI Companion Tích hợp LMS
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('lifecycle-automation')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                archMode === 'lifecycle-automation'
                  ? 'bg-blue-700 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Workflow className="w-3.5 h-3.5" />
              2. Phương án Dự phòng: CRM ↔ LMS Automation
            </button>
          </div>
        </div>

        {/* Interactive Node Flow Visualizer */}
        <div className="p-5 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              {archMode === 'lms-companion'
                ? 'Sơ đồ Luồng dữ liệu AI Service (Bấm từng khối để xem cơ chế bảo vệ)'
                : 'Sơ đồ Tự động hóa Vòng đời Học viên: CRM → Payment → LMS (Bấm từng khối để xem chi tiết)'}
            </div>
            <span className="text-xs font-semibold text-blue-700">
              Logging, Monitoring & Data Privacy xuyên suốt
            </span>
          </div>

          {/* Clickable Pipeline Nodes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {nodes.map((node, index) => {
              const isSelected = activeNode.id === node.id;
              const badge = getLayerBadge(node.layer);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer relative ${
                    isSelected
                      ? 'bg-white border-blue-600 ring-2 ring-blue-600/20 shadow-md'
                      : 'bg-white/90 border-slate-200 hover:border-blue-300 hover:shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold border ${badge.cls}`}
                    >
                      Bước {index + 1} · {badge.label}
                    </span>
                    {index < nodes.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 hidden lg:block" />
                    )}
                  </div>
                  <div className="font-bold text-slate-900 text-sm">{node.title}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{node.shortRole}</div>
                </button>
              );
            })}
          </div>

          {/* Selected Node Deep-Dive Inspector */}
          <div className="p-5 rounded-xl bg-slate-900 text-white grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-sky-400">
                Selected Component · Technical Breakdown
              </div>
              <h3 className="text-lg font-extrabold text-white">{activeNode.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeNode.details}
              </p>
            </div>
            <div className="lg:col-span-5 bg-slate-800/80 rounded-xl p-4 border border-slate-700 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                Kiểm soát kỹ thuật áp dụng
              </div>
              <ul className="space-y-1.5">
                {activeNode.safeguards.map((sg, i) => (
                  <li key={i} className="text-xs text-slate-200 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{sg}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Lower Two Columns: Reference Tech Stack + Cost/Reliability Optimization */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Reference Tech Stack Table */}
          <div className="lg:col-span-6 p-6 rounded-2xl border border-slate-200 bg-white space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                  <Server className="w-5 h-5 text-blue-700" />
                  Stack Công nghệ Tham khảo
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Phương án đề xuất khả thi, điều chỉnh theo hạ tầng ETP đang vận hành.
                </p>
              </div>
              <span className="px-2 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold shrink-0">
                Xác minh ở Phase 0
              </span>
            </div>

            <div className="divide-y divide-slate-100 border-t border-slate-100">
              {TECH_STACK_ITEMS.map((item) => (
                <div
                  key={item.layer}
                  className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 text-xs"
                >
                  <div className="sm:col-span-4 font-bold text-slate-800">{item.layer}</div>
                  <div className="sm:col-span-4 font-semibold text-blue-700">{item.tech}</div>
                  <div className="sm:col-span-4 text-slate-500">{item.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Cost Optimization & AI Reliability */}
          <div className="lg:col-span-6 p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-5">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-emerald-600" />
                Tối ưu Chi phí Token & Độ tin cậy Hệ thống
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Không mặc định đẩy toàn bộ tài liệu hay video thô vào LLM; kiểm soát chặt chi phí và
                chất lượng đầu ra.
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
                <div className="text-xs font-extrabold text-blue-900 uppercase flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-blue-600" />
                  Với Module Assessment & Lesson Plan
                </div>
                <ul className="text-xs text-slate-600 space-y-1.5 leading-relaxed">
                  <li>
                    • Chỉ retrieve các đoạn tài liệu/rubric liên quan (RAG Chunking) thay vì gửi cả
                    kho tài liệu.
                  </li>
                  <li>
                    • Định tuyến model theo độ phức tạp tác vụ (Tiered Routing) & Cache kết quả
                    dùng chung an toàn.
                  </li>
                  <li>
                    • Bắt buộc <strong>Structured Output + JSON Validation</strong>, retry có giới
                    hạn khi lỗi định dạng.
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
                <div className="text-xs font-extrabold text-amber-900 uppercase flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-amber-600" />
                  Với Teaching Demo & Dữ liệu Cá nhân
                </div>
                <ul className="text-xs text-slate-600 space-y-1.5 leading-relaxed">
                  <li>
                    • <strong>Audio-first Pipeline:</strong> Tách audio → Speech-to-Text có timestamp
                    trước khi gọi LLM tóm tắt bằng chứng.
                  </li>
                  <li>
                    • Chỉ trích xuất đoạn cần review và keyframe chọn lọc khi đủ chất lượng ảnh/âm
                    thanh.
                  </li>
                  <li>
                    • Có chính sách <strong>Consent, RBAC và Retention/Auto-delete</strong> rõ ràng
                    với bản ghi lớp học.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
