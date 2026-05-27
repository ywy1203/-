import { ChevronRight } from "lucide-react";
import { useState } from "react";
import NewsModal from "./NewsModal";

// Move these outside or inside, let's keep them here
const newsItems = [
  {
    type: "公告",
    title: "关于2022年高质量考核的通知",
    date: "2026-04-07",
    typeColor: "text-orange-500",
  },
  {
    type: "活动",
    title: "夏季科技竞赛的活动进行...",
    date: "2026-04-02",
    typeColor: "text-blue-500",
  },
  {
    type: "发文",
    title: "服务系统V2.0功能更新更...",
    date: "2026-03-29",
    typeColor: "text-green-500",
  },
  {
    type: "公告",
    title: "一季度招聘目标发布",
    date: "2026-03-25",
    typeColor: "text-orange-500",
  },
  {
    type: "活动",
    title: "租房新政的调研新活动",
    date: "2026-03-20",
    typeColor: "text-blue-500",
  },
  {
    type: "公告",
    title: "关于部门调整结构优化通知",
    date: "2026-03-15",
    typeColor: "text-orange-500",
  },
  {
    type: "公告",
    title: "最新广州市防疫手册说明",
    date: "2026-03-10",
    typeColor: "text-orange-500",
  },
];

const courseItems = [
  { type: "业务", title: "衍生品风险控制", date: "2026-04-15" },
  { type: "技术", title: "金融科技发展趋势", date: "2026-04-18" },
  { type: "合规", title: "新规下合规与内控实务", date: "2026-04-20" },
  { type: "管理", title: "跨部门沟通与协作技巧", date: "2026-04-25" },
];

export default function LeftColumn() {
  const [isNewsModalOpen, setIsNewsModalOpen] = useState(false);
  const [activeNewsTab, setActiveNewsTab] = useState("全部");

  return (
    <div className="flex flex-col gap-4 h-full">
      <NewsModal
        isOpen={isNewsModalOpen}
        onClose={() => setIsNewsModalOpen(false)}
      />

      {/* 人力动态 */}
      <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col flex-1 min-h-0">
        <div className="flex justify-between items-center mb-4 shrink-0">
          <h2 className="text-[17px] font-bold text-gray-900 tracking-tight">
            人力动态
          </h2>
          <button
            onClick={() => setIsNewsModalOpen(true)}
            className="text-gray-500 hover:text-blue-600 font-medium flex items-center text-[13px] cursor-pointer transition-colors"
          >
            更多 <ChevronRight size={14} className="ml-0.5" />
          </button>
        </div>

        <div className="flex gap-6 border-b border-gray-100 mb-3 pb-2.5 shrink-0 px-1">
          {["全部", "培训", "会议", "公示"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveNewsTab(tab)}
              className={`text-[13px] pb-2 font-medium relative transition-colors cursor-pointer ${activeNewsTab === tab ? "text-blue-600" : "text-gray-500 hover:text-gray-800"}`}
            >
              {tab}
              {activeNewsTab === tab && (
                <div className="absolute -bottom-[11px] left-1/2 -translate-x-1/2 w-4 h-0.5 bg-blue-600 rounded-full"></div>
              )}
            </button>
          ))}
        </div>

        <div className="flex flex-col overflow-y-auto pr-2 mt-1 flex-1 scrollbar-hide space-y-2.5">
          {newsItems
            .filter(
              (item) =>
                activeNewsTab === "全部" || item.title.includes(activeNewsTab),
            )
            .map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between group cursor-pointer hover:bg-gray-50/50 transition-colors px-1 rounded"
              >
                <div className="flex items-center gap-3.5 overflow-hidden">
                  <span
                    className={`text-[13px] font-medium shrink-0 ${item.typeColor}`}
                  >
                    {item.type}
                  </span>
                  <span className="text-[14px] text-gray-700 group-hover:text-blue-600 truncate transition-colors">
                    {item.title}
                  </span>
                </div>
                <span className="text-[13px] text-gray-400 shrink-0 ml-4">
                  {item.date}
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* 员工课程 */}
      <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col flex-1 min-h-0">
        <div className="flex justify-between items-center mb-4 shrink-0">
          <h2 className="text-[17px] font-bold text-gray-900 tracking-tight">
            员工课程
          </h2>
          <button className="text-gray-500 hover:text-blue-600 font-medium flex items-center text-[13px] cursor-pointer transition-colors">
            更多 <ChevronRight size={14} className="ml-0.5" />
          </button>
        </div>

        <div className="flex flex-col overflow-y-auto pr-2 flex-1 scrollbar-hide space-y-2.5 mt-1">
          {courseItems.map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between group cursor-pointer hover:bg-gray-50/50 transition-colors px-1 rounded"
            >
              <div className="flex items-center gap-3.5 overflow-hidden">
                <span className="text-[13px] font-medium text-gray-800 shrink-0">
                  {item.type}
                </span>
                <span className="text-[14px] text-gray-700 group-hover:text-blue-600 truncate transition-colors">
                  {item.title}
                </span>
              </div>
              <span className="text-[13px] text-gray-400 shrink-0 ml-4">
                {item.date}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
