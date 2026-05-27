import React from 'react';
import { X, Heart, MessageCircle, Phone } from 'lucide-react';

interface EAPModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EAPModal({ isOpen, onClose }: EAPModalProps) {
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
            身心健康EAP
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
          <div className="bg-blue-50 border border-blue-100 p-5 rounded-xl mb-8 flex text-[14px] text-blue-800">
            <Heart className="shrink-0 mr-3 mt-0.5 text-blue-600" size={20} />
            <div>
              <p className="mb-1 text-[15px] font-medium">员工身心关爱计划（EAP）为您和家人提供便捷、私密、持续的心理支持服务。</p>
              <p>您可以通过智慧心理平台或人工热线预约，获取即时倾诉、心理咨询、测评与科普内容等帮助。</p>
            </div>
          </div>

          <div className="mb-10">
            <h4 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">
              服务内容
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-100 p-2.5 rounded-xl text-blue-600">
                    <MessageCircle size={22} />
                  </div>
                  <div>
                    <h5 className="text-[15px] text-gray-800 font-medium">智慧心理平台，24h 掌上心理管家</h5>
                    <p className="text-[13px] text-gray-500 mt-0.5">一站式服务平台，支持随时随地获取心理支持。</p>
                  </div>
                </div>
                <ul className="space-y-3 text-[14px] text-gray-600">
                  <li className="flex items-start gap-2">
                     <span className="text-blue-500 mt-1 shrink-0">•</span> 
                     <span>提供咨询预约、即时倾诉、心理文章、心理测评等一站式服务。</span>
                  </li>
                  <li className="flex items-start gap-2">
                     <span className="text-blue-500 mt-1 shrink-0">•</span> 
                     <span>支持全天候在线使用，帮助员工在工作和生活节奏中及时获得心理支持。</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-100 p-2.5 rounded-xl text-blue-600">
                    <Heart size={22} />
                  </div>
                  <div>
                    <h5 className="text-[15px] text-gray-800 font-medium">心理咨询服务，全覆盖身心关爱</h5>
                    <p className="text-[13px] text-gray-500 mt-0.5">围绕工作与生活常见议题，提供一对一专业支持。</p>
                  </div>
                </div>
                <ul className="space-y-3 text-[14px] text-gray-600">
                  <li className="flex items-start gap-2">
                     <span className="text-blue-500 mt-1 shrink-0">•</span> 
                     <span>提供一对一心理咨询服务，围绕工作、个人成长、人际关系、原生家庭、婚恋情感、子女教育、情绪困扰、睡眠等常见议题，给予温暖陪伴与专业支持。</span>
                  </li>
                </ul>
                <div className="mt-4 pt-4 border-t border-gray-100 text-[13px] text-gray-500 font-medium">
                  适用范围：本人、配偶、父母、子女均可使用。
                </div>
              </div>

            </div>
          </div>

          <div>
            <h4 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">
              使用方式
            </h4>
            <div className="bg-gray-50 border border-gray-200 p-6 rounded-2xl flex flex-col sm:flex-row gap-6 items-center justify-around">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-blue-500 shrink-0">
                    <MessageCircle size={24} />
                 </div>
                 <div className="text-[14px] text-gray-700">
                   在“易普斯咨询”公众号登录智慧心理平台，使用手机号验证登录。
                 </div>
              </div>
              
              <div className="hidden sm:block w-px h-12 bg-gray-200"></div>

              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-blue-500 shrink-0">
                    <Phone size={24} />
                 </div>
                 <div className="text-[14px] text-gray-700">
                   拨打 <strong className="text-[16px] text-blue-600">400-619-1990</strong> 热线进行人工预约。
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
