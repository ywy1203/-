import { X, Search } from 'lucide-react';
import { useState } from 'react';

const mockData = {
  全部: [
    { title: '关于2022年高愿夏考核的通知', summary: '为了更好地开展年度考核工作，现将有关事项通知如下。本次考核旨在公平、公正、客观地评估各位员工在过去一年的工作表现、业务能力及团队协作精神，请各部门积极配合执行，确保提交材料的真实性与完整性。', date: '2026-04-07', type: '公告' },
    { title: '一季度招聘目标发布', summary: '根据公司年度战略规划，经管理层深入研究决定，正式发布第一季度招聘目标。重点将围绕技术研发团队引进核心骨干人才，同时扩大市场营销团队人员规模，以支撑即将到来的业务高峰期，请HR部门协同各业务线负责人迅速推进。', date: '2026-03-25', type: '公告' },
    { title: '夏季科技竞赛的活动进行中', summary: '一年一度的夏季科技竞赛即将拉开帷幕，快来报名参与，展现你的技术实力与创新！本次竞赛设立了算法挑战、架构设计与黑客马拉松三个赛道，旨在激发团队创新活力，发掘优秀技术极客，优胜团队将获得丰厚奖金及年度大奖。', date: '2026-04-02', type: '活动' },
    { title: '租房新政的调研家活动', summary: '关于员工租房福利政策的调研活动正式开启，期待您的真实反馈，我们将根据反馈优化住宿补贴。为了更好地了解大家在租房过程中遇到的痛点与需求，公司工会联合行政部特地展开此次深入调研，您的有效建议将成为核心参考。', date: '2026-03-20', type: '活动' },
    { title: '服务系统V2.0功能更新', summary: '经过产研团队数月的努力，服务系统V2.0正式上线，带来多项全新交互与效能提升体验。新版本重构了底层架构，大幅提升了页面加载速度，并新增了智能工单分发、一键可视化报表生成等高级功能，将极大助力一线客服团队提升业务处理效率。', date: '2026-03-29', type: '发文' },
    { title: '最新广州市防疫手册说明', summary: '积极响应并贯彻落实广州市最新防疫政策要求，特编制并下发最新版防疫指导手册供全体员工学习。手册详细规定了办公场所的日常消杀要求、员工出行申报流程及突发状况应急预案，请各部门务必认真组织全员仔细阅读。', date: '2026-03-10', type: '发文' },
  ],
};

const tabs = ['全部', '活动', '公告', '发文'] as const;
type TabType = typeof tabs[number];

export default function NewsModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<TabType>('全部');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const currentData = mockData.全部.filter(item => {
    const matchesSearch = item.title.includes(searchQuery);
    const matchesTab = activeTab === '全部' || item.type === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header Tabs */}
        <div className="flex justify-between items-center px-6 pt-4 border-b border-gray-100 bg-gray-50/50 shrink-0">
          <div className="flex flex-wrap gap-x-6">
            <div className="flex items-center gap-2 pb-4 mr-4">
              <span className="text-lg font-bold text-gray-800">人力动态</span>
            </div>
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-[16px] font-medium transition-colors relative flex items-center gap-2 cursor-pointer ${
                  activeTab === tab ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>
                )}
              </button>
            ))}
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors cursor-pointer mb-2 shrink-0">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-5 flex-1 overflow-y-auto flex flex-col">
          {/* Search Box */}
          <div className="relative mb-6 shrink-0">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="text-gray-400" size={16} />
            </div>
            <input 
              type="text" 
              placeholder="搜索标题..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 text-sm transition-all text-gray-800"
            />
          </div>

          {/* List */}
          <div className="flex flex-col gap-4 overflow-y-auto pr-2 pb-2 custom-scrollbar">
            {currentData.length > 0 ? (
              currentData.map((item, i) => (
                <div key={i} className="group p-5 rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-sm transition-all cursor-pointer bg-white">
                  <div className="flex justify-between items-start mb-2 gap-4">
                    <div className="flex items-center gap-2">
                       <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 shrink-0">{item.type}</span>
                       <h3 className="text-base font-bold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-1">{item.title}</h3>
                    </div>
                    <span className="text-xs text-gray-400 shrink-0 font-mono mt-0.5">{item.date}</span>
                  </div>
                  <p className="text-[13px] text-gray-500 line-clamp-2 leading-relaxed">{item.summary}</p>
                </div>
              ))
            ) : (
              <div className="py-16 flex flex-col items-center justify-center text-gray-400 gap-3">
                <Search size={32} className="text-gray-200" />
                <span className="text-[13px]">没有找到相关内容</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
