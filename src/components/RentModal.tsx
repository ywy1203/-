import React from 'react';
import { X, Home } from 'lucide-react';

interface RentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RentModal({ isOpen, onClose }: RentModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[100] p-4 backdrop-blur-sm transition-all duration-300">
      <div 
        className="bg-white rounded-2xl w-full max-w-4xl shadow-2xl flex flex-col h-[85vh] overflow-hidden transform transition-all duration-300 scale-100 opacity-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            我要租房
          </h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar">
          <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl mb-8 flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-full text-blue-600 shrink-0">
               <Home size={24} />
            </div>
            <div>
               <h3 className="text-[16px] font-medium text-gray-800 mb-2">低租金青年公寓</h3>
               <p className="text-[14px] text-gray-600 leading-relaxed">
                 浦东新区低租金青年公寓政策于 2025 年正式上线，房源分布在陆家嘴、北蔡、张江、康桥等地，为新来浦东的青年人才提供安居选择。
               </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <h4 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">
                 申请条件
              </h4>
              <ul className="list-none space-y-3 text-[14px] text-gray-600">
                <li className="flex items-start gap-2">
                   <span className="text-blue-500 mt-1">•</span> 高水平大学本科及以上学历。
                </li>
                <li className="flex items-start gap-2">
                   <span className="text-blue-500 mt-1">•</span> 毕业三年内。
                </li>
                <li className="flex items-start gap-2">
                   <span className="text-blue-500 mt-1">•</span> 40周岁以下。
                </li>
                <li className="flex items-start gap-2">
                   <span className="text-blue-500 mt-1">•</span> 2025年1月1日之后来浦东新区重点单位工作。
                </li>
                <li className="flex items-start gap-2">
                   <span className="text-blue-500 mt-1">•</span> 上海无房产。
                </li>
              </ul>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <h4 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">
                 申请方式
              </h4>
              <ul className="list-none space-y-3 text-[14px] text-gray-600">
                <li className="flex items-start gap-2">
                   <span className="text-blue-500 mt-1">•</span> 微信小程序搜索“浦东明珠在线”。
                </li>
                <li className="flex items-start gap-2">
                   <span className="text-blue-500 mt-1">•</span> 线上完成资格审核。
                </li>
                <li className="flex items-start gap-2">
                   <span className="text-blue-500 mt-1">•</span> 由员工本人与出租方签订合同。
                </li>
                <li className="flex items-start gap-2">
                   <span className="text-blue-500 mt-1">•</span> 房租由员工本人承担。
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
