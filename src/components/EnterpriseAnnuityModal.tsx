import React from 'react';
import { X, Search } from 'lucide-react';

interface EnterpriseAnnuityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EnterpriseAnnuityModal({ isOpen, onClose }: EnterpriseAnnuityModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[100] p-4 backdrop-blur-sm transition-all duration-300">
      <div 
        className="bg-white rounded-2xl w-full max-w-5xl shadow-2xl flex flex-col h-[85vh] overflow-hidden transform transition-all duration-300 scale-100 opacity-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            企业年金查询
          </h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 overflow-y-auto flex flex-col md:flex-row gap-10 custom-scrollbar">
          
          {/* Left: Image Placeholder */}
          <div className="flex-1 bg-gray-50/50 rounded-2xl border border-gray-200 p-4 flex flex-col items-center justify-center relative shadow-inner">
             <div className="w-[300px] h-[580px] bg-white border border-gray-200 shadow-xl rounded-3xl overflow-hidden relative flex flex-col">
               {/* Simulating WeChat Interface Header */}
               <div className="bg-gray-100 px-4 py-3 flex items-center justify-center border-b border-gray-200 relative shrink-0">
                 <span className="text-[14px] font-medium text-gray-800 relative z-10 p-1 border-2 border-red-500 rounded">长江养老保险股份有限公司</span>
                 <span className="absolute top-2 right-4 text-white bg-red-500 rounded-full w-5 h-5 flex items-center justify-center font-bold text-[12px]">1</span>
               </div>
               
               {/* Messages Area */}
               <div className="flex-1 bg-[#f5f5f5] p-3 space-y-4 overflow-y-auto custom-scrollbar">
                  <div className="text-center text-xs text-gray-400 my-2">2月17日 07:57</div>
                  <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                    <div className="h-32 bg-blue-100 flex items-center justify-center text-blue-500 text-sm font-bold bg-gradient-to-r from-red-100 to-blue-100">
                       金马腾骧 复社绵长
                    </div>
                    <div className="p-3 text-[14px] text-gray-800 font-medium">长江养老恭祝您新春快乐！</div>
                  </div>

                  <div className="text-center text-xs text-gray-400 my-2">3月12日 11:04</div>
                  <div className="bg-white rounded-lg shadow-sm relative">
                    <div className="h-32 bg-blue-100 flex items-center justify-center text-blue-500 text-sm font-bold bg-gradient-to-br from-blue-500 to-blue-300 text-white p-4">
                       <span className="text-shadow">315消费者权益保护</span>
                    </div>
                    
                    {/* Simulated popup menu */}
                    <div className="absolute bottom-[-15px] left-2 bg-white border border-gray-200 shadow-2xl rounded-lg w-40 text-[13px] z-20 overflow-hidden transform translate-y-full mb-16">
                       <div className="p-3 border-b border-gray-100 border-2 border-red-500 relative bg-gray-50 hover:bg-gray-100 cursor-pointer text-gray-800 font-medium tracking-wide">
                         个人服务平台
                         <span className="absolute top-1 right-2 text-white bg-red-500 rounded-full w-5 h-5 flex items-center justify-center font-bold text-[12px]">3</span>
                       </div>
                       <div className="p-3 border-b border-gray-100 text-gray-600 hover:bg-gray-50 cursor-pointer">测测养老需要多少钱</div>
                       <div className="p-3 text-gray-600 hover:bg-gray-50 cursor-pointer flex justify-between">企业年金视频指南 <span>▸</span></div>
                    </div>
                  </div>
               </div>

               {/* Simulating WeChat Menu Footer */}
               <div className="bg-gray-50 h-12 border-t border-gray-200 flex text-[13px] font-medium shrink-0 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] relative z-30">
                 <div className="w-12 border-r border-gray-200 flex items-center justify-center text-gray-500 shrink-0">
                    <div className="w-6 h-6 rounded-full border-2 border-gray-400 flex items-center justify-center text-gray-400">
                       <span className="mb-1 text-lg">:::</span>
                    </div>
                 </div>
                 <div className="flex-[1.2] flex items-center justify-center border-r border-gray-200 border-2 border-red-500 relative bg-white tracking-wide">
                    个人服务 ≡
                    <span className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 text-white bg-red-500 rounded-full w-5 h-5 flex items-center justify-center font-bold text-[12px]">2</span>
                 </div>
                 <div className="flex-1 flex items-center justify-center border-r border-gray-200 text-gray-700 bg-white hover:bg-gray-50 cursor-pointer">企业服务 ≡</div>
                 <div className="flex-1 flex items-center justify-center text-gray-700 bg-white hover:bg-gray-50 cursor-pointer">更多服务 ≡</div>
               </div>
             </div>
          </div>

          {/* Right: Instructions */}
          <div className="flex-1 pt-4">
            <div className="bg-white border border-blue-100 shadow-sm rounded-2xl p-6 mb-8">
              <h4 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">
                 企业年金个人查询方式
              </h4>
              <ol className="space-y-4 text-[14px] text-gray-600">
                <li className="flex items-start gap-4 p-3 rounded-lg hover:bg-blue-50/50 transition-colors">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium shrink-0 mt-0.5 shadow-sm">1</span> 
                  <span className="flex-1 mt-1">关注<span className="text-gray-800 font-medium">「长江养老保险股份有限公司」</span>公众号</span>
                </li>
                <li className="flex items-start gap-4 p-3 rounded-lg hover:bg-blue-50/50 transition-colors">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium shrink-0 mt-0.5 shadow-sm">2</span> 
                  <span className="flex-1 mt-1">点击底部 <span className="bg-gray-100 px-2 py-1 rounded text-gray-700">「个人服务」</span> &rarr; <span className="bg-gray-100 px-2 py-1 rounded text-gray-700">「个人服务平台」</span></span>
                </li>
                <li className="flex items-start gap-4 p-3 rounded-lg hover:bg-blue-50/50 transition-colors">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-medium shrink-0 mt-0.5 shadow-sm">3</span> 
                  <span className="flex-1 mt-1">登录后即可查询您的企业年金账户详情</span>
                </li>
              </ol>
            </div>
            
            <div className="bg-gray-50/80 border border-gray-200 rounded-2xl p-6 mb-8">
              <h4 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">
                 附件下载
              </h4>
              <p className="text-[14px] text-gray-600 mb-4">
                如需查看完整材料，可下载企业年金查询指南PDF。
              </p>
              <a 
                 href="#" 
                 className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 shadow-sm hover:shadow-md rounded-xl text-[14px] text-blue-600 transition-all w-fit font-medium hover:-translate-y-0.5"
                 onClick={(e) => e.preventDefault()}
              >
                 中金所企业年金查询指南.pdf
              </a>
            </div>

            <p className="text-[13px] text-gray-500 flex items-center gap-2 pl-2">
               <Search size={14} className="text-gray-400" /> 如有疑问，请联系人力资源部薪酬福利岗。
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
