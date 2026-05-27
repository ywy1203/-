import { GraduationCap, ShieldCheck, FileText, ChevronRight } from "lucide-react";
import { useState } from "react";
import SecuritiesCheckModal from "./SecuritiesCheckModal";

const quickLinks = [
  "与监管有效交往情况报告",
  "劳动报酬",
  "兼职",
  "离私出国（境）",
  "任职、公司回避",
  "投资行为",
  "离职人员亲属报告",
];

export default function RightColumn() {
  const [isSecuritiesModalOpen, setIsSecuritiesModalOpen] = useState(false);
  const iconBaseClass =
    "text-blue-500 flex items-center justify-center shrink-0 mt-0.5";

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-4 bg-blue-600 rounded-sm"></div>
        <h2 className="text-[17px] font-bold text-gray-900 tracking-tight">
          稳健成长
        </h2>
      </div>

      <div className="flex flex-col mb-4">
        <div className="group flex items-start justify-between py-4 border-b border-gray-100 px-2 -mx-2 hover:bg-gray-50/50 rounded-xl transition-colors cursor-pointer">
          <div className="flex items-start gap-2.5">
            <div className="text-blue-500 flex items-center justify-center shrink-0 mt-0.5">
              <GraduationCap size={18} strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-gray-900 text-[15px] font-semibold mb-1 group-hover:text-blue-600 transition-colors">
                每学学堂
              </h3>
              <p className="text-[13px] text-gray-500">上次学习: 2026-03-15</p>
            </div>
          </div>
          <button className="text-blue-600 text-[13px] font-medium hover:text-blue-700 cursor-pointer pt-0.5">
            待学习
          </button>
        </div>

        <div className="group flex items-start justify-between py-4 border-b border-gray-100 px-2 -mx-2 hover:bg-gray-50/50 rounded-xl transition-colors cursor-pointer">
          <div className="flex items-start gap-2.5">
            <div className="text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck size={18} strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-gray-900 text-[15px] font-semibold mb-1 group-hover:text-emerald-500 transition-colors">
                五类人证券账户核查
              </h3>
              <p className="text-[13px] text-gray-500 mb-0.5">
                核查时间: 2026-05-25
              </p>
              <p className="text-[12px] text-gray-400">
                数据来源：系统查询，仅供核查参考
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1 mt-0.5">
            <span className="text-emerald-600 text-[13px] whitespace-nowrap font-medium bg-emerald-50 px-2 py-0.5 rounded">
              暂无需开户
            </span>
            <button 
              onClick={(e) => { e.stopPropagation(); setIsSecuritiesModalOpen(true); }}
              className="text-[12px] text-gray-400 hover:text-emerald-600 transition-colors flex items-center group pt-0.5"
            >
              <span>明细</span>
              <ChevronRight size={12} className="group-hover:translate-x-0.5 transition-transform ml-0.5" />
            </button>
          </div>
        </div>
      </div>

      <SecuritiesCheckModal 
        isOpen={isSecuritiesModalOpen} 
        onClose={() => setIsSecuritiesModalOpen(false)} 
      />

      <div className="flex items-center gap-2 mb-4 mt-2">
        <FileText size={18} className="text-blue-600" strokeWidth={2.5} />
        <h3 className="text-[17px] font-bold text-gray-900 tracking-tight">
          要点速览
        </h3>
      </div>

      <div className="flex flex-col justify-between flex-1 overflow-y-auto scrollbar-hide pr-1 pb-1 space-y-2.5">
        {quickLinks.map((link, i) => (
          <div
            key={i}
            className="flex items-center justify-between group py-1 cursor-pointer hover:bg-gray-50/50 px-2 -mx-2 rounded transition-colors"
          >
            <div className="flex items-center gap-2">
              <div className="w-[4px] h-[13px] bg-blue-600 rounded-[1px]"></div>
              <span className="text-[13px] text-gray-700 group-hover:text-blue-600 transition-colors">
                {link}
              </span>
            </div>
            <button className="text-blue-600 text-[13px] hover:underline cursor-pointer font-medium">
              填报
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
