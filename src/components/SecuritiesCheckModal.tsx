import { X, ShieldCheck, AlertCircle, FileText, CheckCircle2 } from 'lucide-react';

export default function SecuritiesCheckModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0 bg-gray-50/50">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-gray-500" size={20} />
            <h2 className="text-lg font-semibold text-gray-900">
              五类人证券账户核查明细
            </h2>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors cursor-pointer shrink-0">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-5 flex-1 overflow-y-auto">
          {/* Status Banner */}
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex items-start gap-3 mb-6">
            <CheckCircle2 className="text-gray-500 mt-0.5 shrink-0" size={20} />
            <div>
              <h3 className="text-gray-800 font-medium mb-1">核查状态：暂无需开户</h3>
              <p className="text-gray-600/80 text-sm leading-relaxed">
                数据最近更新时间: 2026-05-25。根据监管要求，已结合人力系统信息完成本次周期内核查。当前员工身份无需上报特殊证券从业开户要求。
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {/* 个人身份信息 */}
            <section>
              <h4 className="text-[15px] font-semibold text-gray-800 flex items-center gap-2 mb-3">
                <FileText size={16} className="text-gray-400" />
                基本上报信息
              </h4>
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
                <div>
                  <div className="text-gray-500 mb-1 text-xs">姓名</div>
                  <div className="text-gray-900 font-medium">张三 (Zhang San)</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1 text-xs">工号</div>
                  <div className="text-gray-900 font-medium">EMP-2023901</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1 text-xs">所属部门</div>
                  <div className="text-gray-900 font-medium">零售业务部 / 产品研发组</div>
                </div>
                <div>
                  <div className="text-gray-500 mb-1 text-xs">岗位性质认定</div>
                  <div className="text-gray-900 font-medium">非敏感核心岗位</div>
                </div>
              </div>
            </section>

            {/* 核查明细列表 */}
            <section>
              <h4 className="text-[15px] font-semibold text-gray-800 mb-3">多维度核查结果</h4>
              <div className="border border-gray-100 rounded-xl overflow-hidden text-sm">
                <div className="flex bg-gray-50 p-3 border-b border-gray-100 font-medium text-gray-600">
                  <div className="flex-[2]">核查项目</div>
                  <div className="flex-1">数据来源</div>
                  <div className="flex-1">状态匹配</div>
                </div>
                
                <div className="flex p-3 border-b border-gray-100 items-center">
                  <div className="flex-[2] text-gray-800">直系亲属证券系统就业关联</div>
                  <div className="flex-1 text-gray-500">员工自主申报</div>
                  <div className="flex-1 text-gray-600 flex items-center gap-1.5"><CheckCircle2 size={14} /> 未见异常</div>
                </div>

                <div className="flex p-3 border-b border-gray-100 items-center">
                  <div className="flex-[2] text-gray-800">名下关联信托/基金账户注册</div>
                  <div className="flex-1 text-gray-500">中证登联网比对</div>
                  <div className="flex-1 text-gray-600 flex items-center gap-1.5"><CheckCircle2 size={14} /> 无特殊关联</div>
                </div>

                <div className="flex p-3 items-center bg-gray-50/30">
                  <div className="flex-[2] text-gray-800">兼职及高管持股排查</div>
                  <div className="flex-1 text-gray-500">工商系统交叉比对</div>
                  <div className="flex-1 text-gray-600 flex items-center gap-1.5"><CheckCircle2 size={14} /> 清晰合规</div>
                </div>
              </div>
              <div className="mt-3 flex items-start gap-1.5 p-3 bg-gray-50/50 rounded-lg border border-gray-100/50">
                <AlertCircle size={14} className="text-gray-500 mt-0.5 shrink-0" />
                <p className="text-xs text-gray-600 leading-relaxed">
                  温馨提示：五类人范畴包含高级管理人员、核心风控/投研人员、IT高管及特批人员等。如员工岗位异动，系统将在下个月度周期自动触发复核。
                </p>
              </div>
            </section>
          </div>
        </div>
        
        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3 shrink-0">
          <button onClick={onClose} className="px-5 py-2 rounded-lg text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 hover:text-gray-900 transition-colors cursor-pointer shadow-sm">
            我知道了
          </button>
        </div>
      </div>
    </div>
  );
}
