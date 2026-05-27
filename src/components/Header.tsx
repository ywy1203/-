import { Search, MonitorDot, MessageSquare, Download, Loader2 } from 'lucide-react';
import { useState } from 'react';
import WorkStatusModal, { flatStatusData } from './WorkStatusModal';

export default function Header() {
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const activeStatusObj = flatStatusData.find(s => s.title === currentStatus);

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      const res = await fetch('/api/download-single-html');
      if (!res.ok) throw new Error('Download failed');
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'app.html';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    } catch (error) {
      console.error(error);
      alert('下载失败，请稍后重试');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="relative w-full h-[220px] bg-gradient-to-r from-blue-500 to-blue-400 overflow-hidden shrink-0">
      <WorkStatusModal 
        isOpen={isStatusModalOpen} 
        onClose={() => setIsStatusModalOpen(false)} 
        currentStatus={currentStatus}
        onSave={(status) => {
          setCurrentStatus(status);
          setIsStatusModalOpen(false);
        }}
      />
      
      {/* Decorative background waves */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full object-cover">
          <path fill="#ffffff" fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,165.3C960,149,1056,171,1152,186.7C1248,203,1344,213,1392,218.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 h-full pb-[76px] flex justify-between relative z-10">
        <div className="text-white self-start">
          <h1 className="text-3xl font-semibold tracking-wide mb-2">人力挚友</h1>
          <p className="text-2xl font-light mb-4">一站式挚友伴您同行</p>
          <div className="flex gap-4 text-sm text-blue-100 opacity-90 font-light">
            <span>更近更更聆听 |</span>
            <span>更多更优互动 |</span>
            <span>懂您更懂意思</span>
          </div>
        </div>

        <div className="flex items-center gap-4 self-end">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-500 text-sm">智能问答：</span>
            </div>
            <input
              type="text"
              placeholder="请输入您的问题..."
              className="bg-white/90 backdrop-blur-sm text-sm rounded-full pl-20 pr-10 py-2.5 w-[380px] focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-800 placeholder-gray-400"
            />
            <button className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-blue-500">
              <span className="text-lg">→</span>
            </button>
          </div>

          <button 
            onClick={() => setIsStatusModalOpen(true)}
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2.5 rounded-full text-sm transition-colors cursor-pointer border border-white/30"
          >
            {activeStatusObj ? activeStatusObj.headerIcon : <MonitorDot size={16} />}
            <span>{currentStatus ?? '我的工作状态'}</span>
          </button>
          <button 
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2.5 rounded-full text-sm transition-colors cursor-pointer border border-white/30 disabled:opacity-50"
          >
            {isDownloading ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
            <span>{isDownloading ? '打包中...' : '下载单页 HTML'}</span>
          </button>
          <button className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2.5 rounded-full text-sm transition-colors cursor-pointer border border-white/30">
            <MessageSquare size={16} />
            <span>意见反馈</span>
          </button>
        </div>
      </div>
    </div>
  );
}
