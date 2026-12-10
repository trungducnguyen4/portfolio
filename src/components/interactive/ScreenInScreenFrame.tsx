import React, { useEffect, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  ExternalLink,
  Globe,
  Sparkles,
  Copy,
  Check,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export interface DemoCredential {
  role: string;
  user: string;
  pass: string;
  note?: string;
}

interface ScreenInScreenFrameProps {
  title: string;
  addressUrl: string;
  liveUrl: string;
  techStatusText: string;
  credentials?: DemoCredential[];
  accentColor?: 'teal' | 'orange';
  children: React.ReactNode;
}

export const ScreenInScreenFrame: React.FC<ScreenInScreenFrameProps> = ({
  title,
  addressUrl,
  liveUrl,
  techStatusText,
  credentials,
  accentColor = 'teal',
  children,
}) => {
  const { language } = useLanguage();
  const [viewMode, setViewMode] = useState<'sandbox' | 'live'>('sandbox');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!isFullscreen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  const handleCopy = (val: string, key: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  const activePillClass =
    accentColor === 'orange'
      ? 'bg-orange-500 text-white shadow-xs'
      : 'bg-teal-600 text-white shadow-xs';

  const renderWindowContent = (expanded: boolean) => (
    <div
      className={`flex flex-col bg-white border border-slate-300/90 overflow-hidden ${
        expanded
          ? 'w-full h-full rounded-2xl shadow-2xl'
          : 'w-full rounded-2xl shadow-2xl shadow-slate-900/10'
      }`}
    >
      {/* Browser Top Chrome */}
      <div className="bg-slate-900 text-slate-200 px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-800 shrink-0">
        {/* Traffic lights + URL bar */}
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
          </div>

          <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700/80 text-[11px] font-mono text-slate-300 min-w-0 max-w-md flex-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">{viewMode === 'sandbox' ? addressUrl : liveUrl}</span>
          </div>
        </div>

        {/* Mode Switcher + Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="inline-flex items-center p-0.5 rounded-lg bg-slate-800 border border-slate-700 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setViewMode('sandbox')}
              className={`px-2.5 py-1 rounded-md transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                viewMode === 'sandbox' ? activePillClass : 'text-slate-300 hover:text-white'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>{language === 'en' ? 'Interactive App' : 'Tương tác ngay'}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('live')}
              className={`px-2.5 py-1 rounded-md transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                viewMode === 'live' ? activePillClass : 'text-slate-300 hover:text-white'
              }`}
            >
              <Globe className="w-3 h-3" />
              <span>{language === 'en' ? 'Live Embed' : 'Trang Live thật'}</span>
            </button>
          </div>

          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
            title={language === 'en' ? 'Open live app in new tab' : 'Mở trang thật ở tab mới'}
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
            title={
              expanded
                ? language === 'en'
                  ? 'Exit Fullscreen (Esc)'
                  : 'Thu nhỏ (Esc)'
                : language === 'en'
                  ? 'Expand Fullscreen'
                  : 'Phóng to toàn màn hình'
            }
          >
            {expanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>

          {expanded && (
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="p-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white transition-colors cursor-pointer"
              title="Đóng"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Viewport Area */}
      <div
        className={`relative bg-slate-50 overflow-hidden ${
          expanded ? 'flex-1 min-h-0 flex flex-col' : 'min-h-[560px]'
        }`}
      >
        {viewMode === 'sandbox' ? (
          <div className={expanded ? 'flex-1 min-h-0 overflow-y-auto' : ''}>{children}</div>
        ) : (
          <div className="flex flex-col h-full min-h-[560px]">
            {/* Live Demo Info + Quick Copy Accounts Bar */}
            <div className="px-4 py-2.5 bg-amber-50 border-b border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950">
              <div className="font-semibold">
                {language === 'en'
                  ? `Live deployment (${title}) — sign in to explore internal pages, or switch back to "Interactive App" for instant zero-login preview:`
                  : `Đang nhúng bản deploy thật (${title}) — đăng nhập để thao tác, hoặc quay lại tab "Tương tác ngay" để trải nghiệm không cần đăng nhập:`}
              </div>
              {credentials && credentials.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {credentials.map((cred) => {
                    const key = `${cred.user}-${cred.role}`;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleCopy(`${cred.user} / ${cred.pass}`, key)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-amber-300 hover:border-amber-500 text-[11px] font-mono font-bold text-slate-800 cursor-pointer transition-colors"
                        title="Click copy tài khoản / mật khẩu"
                      >
                        <span className="text-amber-700 font-sans">{cred.role}:</span>
                        <span>
                          {cred.user} / {cred.pass}
                        </span>
                        {copiedKey === key ? (
                          <Check className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Copy className="w-3 h-3 text-slate-400" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            <iframe
              src={liveUrl}
              title={`Live Preview - ${title}`}
              className={`w-full border-0 bg-white ${expanded ? 'flex-1' : 'h-[560px]'}`}
              loading="lazy"
              sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
            />
          </div>
        )}
      </div>

      {/* Bottom Technical Telemetry Bar */}
      <div className="px-4 py-2 bg-slate-950 text-slate-400 text-[11px] font-mono flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-slate-200 font-semibold">{title}</span>
          <span className="hidden sm:inline text-slate-500">|</span>
          <span className="hidden sm:inline">{techStatusText}</span>
        </div>
        <span className="text-slate-500">
          {viewMode === 'sandbox'
            ? language === 'en'
              ? 'Zero-login Interactive Screen-in-Screen'
              : 'Màn hình tương tác tức thì · Không cần đăng nhập'
            : 'Live Production Frame'}
        </span>
      </div>
    </div>
  );

  return (
    <>
      {renderWindowContent(false)}

      {isFullscreen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center"
          onClick={() => setIsFullscreen(false)}
        >
          <div
            className="w-full max-w-[1440px] h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {renderWindowContent(true)}
          </div>
        </div>
      )}
    </>
  );
};
