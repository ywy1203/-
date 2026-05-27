import {
  BarChart2,
  FileText,
  Calendar,
  Clock,
  ChevronRight,
} from "lucide-react";

export default function MiddleColumn() {
  const iconBaseClass =
    "text-blue-500 flex items-center justify-center shrink-0 mt-0.5";

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-4 bg-blue-600 rounded-sm"></div>
        <h2 className="text-[17px] font-bold text-gray-900 tracking-tight">
          工作信息
        </h2>
      </div>

      <div className="flex flex-col overflow-y-auto scrollbar-hide">
        {/* 我的绩效 */}
        <div className="group relative flex flex-col py-3 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-gray-50/50 transition-colors px-2 -mx-2 rounded-xl">
          <div className="flex justify-between items-start mb-1.5">
            <div className="flex items-center gap-2.5">
              <div className={iconBaseClass}>
                <BarChart2 size={18} strokeWidth={2.5} />
              </div>
              <h3 className="text-[15px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                我的绩效
              </h3>
            </div>
            <div className="flex items-center text-[13px] text-blue-600 font-medium">
              详情 <ChevronRight size={14} className="ml-0.5" />
            </div>
          </div>
          <p className="text-[13px] text-gray-500 mb-3 pl-7">
            记录您的一次成长与突破，查看历史绩效及晋升轨迹。
          </p>

          <div className="flex justify-between items-center pl-7 pr-1">
            <div className="text-[13px] text-gray-400">
              当前阶段{" "}
              <span className="font-semibold text-gray-800 ml-2">专家</span>
            </div>
            <div className="text-[13px] text-gray-400">
              晋升时间{" "}
              <span className="font-semibold text-gray-800 ml-2">2024-06</span>
            </div>
          </div>
        </div>

        {/* 我的工作 */}
        <div className="group relative flex flex-col py-3 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-gray-50/50 transition-colors px-2 -mx-2 rounded-xl">
          <div className="flex justify-between items-start mb-1.5">
            <div className="flex items-center gap-2.5">
              <div className={iconBaseClass}>
                <FileText size={18} strokeWidth={2.5} />
              </div>
              <h3 className="text-[15px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                我的工作
              </h3>
            </div>
            <div className="flex items-center text-[13px] text-blue-600 font-medium">
              详情 <ChevronRight size={14} className="ml-0.5" />
            </div>
          </div>
          <p className="text-[13px] text-gray-500 mb-3 pl-7">
            追踪您的考勤付出，查看年度工作总结与历年工作明细。
          </p>

          <div className="flex items-center pl-7 pr-1">
            <div className="text-[13px] text-gray-400">
              历年总结{" "}
              <span className="font-semibold text-gray-800 ml-2">12</span> 份
            </div>
          </div>
        </div>

        {/* 我的请假 */}
        <div className="group relative flex flex-col py-3 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-gray-50/50 transition-colors px-2 -mx-2 rounded-xl">
          <div className="flex justify-between items-start mb-1.5">
            <div className="flex items-center gap-2.5">
              <div className={iconBaseClass}>
                <Calendar size={18} strokeWidth={2.5} />
              </div>
              <h3 className="text-[15px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                我的请假
              </h3>
            </div>
            <div className="flex items-center text-[13px] text-blue-600 font-medium">
              详情 <ChevronRight size={14} className="ml-0.5" />
            </div>
          </div>
          <p className="text-[13px] text-gray-500 mb-3 pl-7">
            合理安排休息时间，轻松查看请假统计与假期明细。
          </p>

          <div className="flex items-center pl-7 pr-1">
            <div className="text-[13px] text-gray-400">
              已请 / 全年{" "}
              <span className="font-semibold text-gray-800 ml-2">5</span> / 15
              天
            </div>
          </div>
        </div>

        {/* 我的考勤 */}
        <div className="group relative flex flex-col py-3 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-gray-50/50 transition-colors px-2 -mx-2 rounded-xl">
          <div className="flex justify-between items-start mb-1.5">
            <div className="flex items-center gap-2.5">
              <div className={iconBaseClass}>
                <Clock size={18} strokeWidth={2.5} />
              </div>
              <h3 className="text-[15px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                我的考勤
              </h3>
            </div>
            <div className="flex items-center text-[13px] text-blue-600 font-medium">
              详情 <ChevronRight size={14} className="ml-0.5" />
            </div>
          </div>
          <p className="text-[13px] text-gray-500 mb-3 pl-7">
            记录您的出勤点滴，快速统计每天的上下班打卡时间。
          </p>

          <div className="flex items-center pl-7 pr-1">
            <div className="text-[13px] text-gray-400">
              上下班时间{" "}
              <span className="font-semibold text-gray-800 ml-2">
                08:45 - 18:30
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
