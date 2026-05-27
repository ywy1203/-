import { X, Battery, BatteryWarning, Compass, Anchor, Frown, Zap, Mountain, Rocket, Coffee } from 'lucide-react';
import { useState, useEffect } from 'react';

export const flatStatusData = [
  { title: '能量满格', description: '目标笃定，正处于高能上升期。', icon: <Battery size={20} className="text-blue-500" />, headerIcon: <Battery size={16} /> },
  { title: '稳步前行', description: '节奏稳定，各项任务有条不紊推进。', icon: <Rocket size={20} className="text-blue-500" />, headerIcon: <Rocket size={16} /> },
  { title: '轻松从容', description: '游刃有余，心态放松地处理日常事务。', icon: <Coffee size={20} className="text-emerald-500" />, headerIcon: <Coffee size={16} /> },
  { title: '电量 1%', description: '身心透支，急需物理断网和长假。', icon: <BatteryWarning size={20} className="text-red-500" />, headerIcon: <BatteryWarning size={16} /> },
  { title: '迷茫寻路中', description: '站在转折点，重新校准未来方向。', icon: <Compass size={20} className="text-blue-500" />, headerIcon: <Compass size={16} /> },
  { title: '低调蓄能', description: '处于沉淀期，默默打磨核心能力。', icon: <Anchor size={20} className="text-blue-500" />, headerIcon: <Anchor size={16} /> },
  { title: '职业倦怠期', description: '热情暂时失联，陷入间歇性低谷。', icon: <Frown size={20} className="text-blue-500" />, headerIcon: <Frown size={16} /> },
  { title: '高压抗载', description: '核心硬仗连轴转，长期神经紧绷。', icon: <Zap size={20} className="text-red-500" />, headerIcon: <Zap size={16} /> },
  { title: '艰难破局', description: '外部变数密集，正在努力稳住阵脚。', icon: <Mountain size={20} className="text-blue-600" />, headerIcon: <Mountain size={16} /> },
];

export default function WorkStatusModal({ isOpen, onClose, currentStatus, onSave }: { isOpen: boolean, onClose: () => void, currentStatus: string | null, onSave: (status: string) => void }) {
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedStatus(currentStatus);
    }
  }, [isOpen, currentStatus]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-3xl h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0 bg-gray-50/50">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            选择工作状态
          </h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors cursor-pointer shrink-0">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-5 flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {flatStatusData.map((item, itemIdx) => (
              <button
                key={itemIdx}
                onClick={() => setSelectedStatus(item.title)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                  selectedStatus === item.title 
                    ? 'border-blue-500 bg-blue-50 shadow-sm' 
                    : 'border-gray-100 bg-white hover:border-blue-200 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`p-1.5 rounded-lg ${selectedStatus === item.title ? 'bg-white shadow-sm' : 'bg-gray-50'}`}>
                    {item.icon}
                  </div>
                  <span className={`text-sm font-medium ${selectedStatus === item.title ? 'text-blue-700' : 'text-gray-800'}`}>
                    {item.title}
                  </span>
                </div>
                <p className={`text-xs ${selectedStatus === item.title ? 'text-blue-600' : 'text-gray-500'}`}>
                  {item.description}
                </p>
              </button>
            ))}
          </div>
        </div>
        
        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3 shrink-0">
           <button onClick={onClose} className="px-5 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-200 transition-colors cursor-pointer">
             取消
           </button>
           <button 
             onClick={() => { if (selectedStatus) onSave(selectedStatus); }}
             disabled={!selectedStatus}
             className="px-5 py-2 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
           >
             保存状态
           </button>
        </div>
      </div>
    </div>
  );
}
