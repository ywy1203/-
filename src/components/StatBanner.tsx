import { Edit2, User, Wallet, FileText, FileBadge } from 'lucide-react';
import { useState } from 'react';
import WorkStatusModal from './WorkStatusModal';

export default function StatBanner() {
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<string>('能量满格');

  return (
    <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-20 mb-6">
      <div className="bg-white rounded-2xl shadow-sm px-8 py-4 flex items-center">
        {/* 左侧信息组 (40%) */}
        <div className="w-[40%] flex justify-start items-center gap-8 lg:gap-12">
          <div>
            <div className="text-[15px] text-gray-800 flex items-baseline tracking-wide">
              已在交易所：<span className="text-[36px] text-blue-600 font-bold mx-2 leading-none font-mono">426</span> 天
            </div>
            <div className="text-gray-400 text-[13px] mt-1.5 flex items-center gap-1.5 font-medium">
              很高兴每天都有您！ <span className="text-[18px] leading-none">🎉</span>
            </div>
          </div>

          <div className="h-10 w-px bg-gray-100 shrink-0"></div>

          <div className="flex flex-col justify-center gap-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[15px] text-gray-800 font-bold">修改个人信息</span>
              <button className="text-gray-400 hover:text-blue-500 cursor-pointer transition-colors p-1">
                <Edit2 size={16} strokeWidth={2.5}/>
              </button>
            </div>
            <div className="text-gray-400 text-[12px] font-medium">
              上次修改时间：无
            </div>
          </div>
        </div>

        {/* 右侧信息组 (60%) */}
        <div className="w-[60%] flex justify-between items-center pl-10 border-l border-transparent">
          <button className="flex flex-col items-center gap-2.5 group cursor-pointer p-1 shrink-0">
            <div className="w-[48px] h-[48px] rounded-[14px] bg-gradient-to-br from-white to-blue-50/80 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_2px_10px_rgba(37,99,235,0.06)] border border-blue-100/50 text-blue-500 flex items-center justify-center group-hover:scale-105 group-hover:shadow-[0_4px_12px_rgba(37,99,235,0.12)] group-hover:text-blue-600 transition-all duration-300">
              <User size={24} strokeWidth={2.5} />
            </div>
            <span className="text-gray-600 text-[14px] font-bold group-hover:text-blue-600 transition-colors">我的信息</span>
          </button>
          
          <button className="flex flex-col items-center gap-2.5 group cursor-pointer p-1 shrink-0">
            <div className="w-[48px] h-[48px] rounded-[14px] bg-gradient-to-br from-white to-orange-50/80 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_2px_10px_rgba(249,115,22,0.08)] border border-orange-100/50 text-orange-500 flex items-center justify-center group-hover:scale-105 group-hover:shadow-[0_4px_12px_rgba(249,115,22,0.12)] group-hover:text-orange-600 transition-all duration-300">
              <Wallet size={24} strokeWidth={2.5} />
            </div>
            <span className="text-gray-600 text-[14px] font-bold group-hover:text-orange-600 transition-colors">我的工资</span>
          </button>
          
          <button className="flex flex-col items-center gap-2.5 group cursor-pointer p-1 shrink-0">
            <div className="w-[48px] h-[48px] rounded-[14px] bg-gradient-to-br from-white to-blue-50/80 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_2px_10px_rgba(37,99,235,0.06)] border border-blue-100/50 text-blue-500 flex items-center justify-center group-hover:scale-105 group-hover:shadow-[0_4px_12px_rgba(37,99,235,0.12)] group-hover:text-blue-600 transition-all duration-300">
              <FileText size={24} strokeWidth={2.5} />
            </div>
            <span className="text-gray-600 text-[14px] font-bold group-hover:text-blue-600 transition-colors">我的合同</span>
          </button>
          
          <button className="flex flex-col items-center gap-2.5 group cursor-pointer p-1 shrink-0">
            <div className="w-[48px] h-[48px] rounded-[14px] bg-gradient-to-br from-white to-pink-50/80 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_2px_10px_rgba(244,63,94,0.08)] border border-pink-100/50 text-pink-500 flex items-center justify-center group-hover:scale-105 group-hover:shadow-[0_4px_12px_rgba(244,63,94,0.12)] group-hover:text-pink-600 transition-all duration-300">
              <FileBadge size={24} strokeWidth={2.5} />
            </div>
            <span className="text-gray-600 text-[14px] font-bold group-hover:text-pink-600 transition-colors">收入证明</span>
          </button>
        </div>
      </div>
    </div>
  );
}
