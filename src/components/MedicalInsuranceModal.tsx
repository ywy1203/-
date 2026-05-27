import React, { useState } from 'react';
import { X, ShieldCheck, History, Info, AlertCircle, Plus, Trash2, Edit2, Save } from 'lucide-react';

interface MedicalInsuranceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MedicalInsuranceModal({ isOpen, onClose }: MedicalInsuranceModalProps) {
  const [activeTab, setActiveTab] = useState<'intro' | 'selection' | 'history'>('intro');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[100] p-4 backdrop-blur-sm transition-all duration-300">
      <div 
        className="bg-white rounded-2xl w-full max-w-6xl shadow-2xl flex flex-col h-[85vh] overflow-hidden transform transition-all duration-300 scale-100 opacity-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Tabs */}
        <div className="flex justify-between items-center px-6 pt-4 border-b border-gray-100 bg-gray-50/50 shrink-0">
          <div className="flex flex-wrap gap-x-6">
            <div className="flex items-center gap-2 pb-4 mr-4">
              <span className="text-lg font-semibold text-gray-800">医疗保险专区</span>
            </div>
            <button
              onClick={() => setActiveTab('intro')}
              className={`pb-4 text-[16px] font-medium transition-colors relative flex items-center gap-2 ${
                activeTab === 'intro' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              医疗保险介绍
              {activeTab === 'intro' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('selection')}
              className={`pb-4 text-[16px] font-medium transition-colors relative flex items-center gap-2 ${
                activeTab === 'selection' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              保险套餐选择
              {activeTab === 'selection' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`pb-4 text-[16px] font-medium transition-colors relative flex items-center gap-2 ${
                activeTab === 'history' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              保险套餐选择历史
              {activeTab === 'history' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>
              )}
            </button>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full transition-colors cursor-pointer mb-2 shrink-0"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden h-full">
          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
            
            {/* Selection Tab */}
            {activeTab === 'selection' && (
               <InsuranceSelectionTab />
            )}

            {/* History Tab */}
            {activeTab === 'history' && (
              <div className="animate-fade-in space-y-6">
                 <div>
                    <h3 className="text-lg font-medium text-gray-800 mb-2">历史选择记录</h3>
                 </div>
                 
                 <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                   <table className="w-full text-left border-collapse min-w-[700px]">
                     <thead>
                       <tr className="bg-gray-50 text-[14px] text-gray-600">
                         <th className="p-4 border-b border-gray-200 font-medium">年度</th>
                         <th className="p-4 border-b border-gray-200 font-medium">本人</th>
                         <th className="p-4 border-b border-gray-200 font-medium">配偶</th>
                         <th className="p-4 border-b border-gray-200 font-medium">父母</th>
                         <th className="p-4 border-b border-gray-200 font-medium">子女</th>
                       </tr>
                     </thead>
                     <tbody className="text-[14px] text-gray-700">
                       <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                         <td className="p-4">系统返回</td>
                         <td className="p-4">系统返回</td>
                         <td className="p-4">系统返回</td>
                         <td className="p-4">系统返回</td>
                         <td className="p-4">系统返回</td>
                       </tr>
                       <tr className="hover:bg-gray-50/50">
                         <td className="p-4">系统返回</td>
                         <td className="p-4">系统返回</td>
                         <td className="p-4">系统返回</td>
                         <td className="p-4">系统返回</td>
                         <td className="p-4">系统返回</td>
                       </tr>
                     </tbody>
                   </table>
                 </div>

                 {/* Pagination Mock */}
                 <div className="flex justify-end pt-4">
                   <div className="flex gap-1 text-[13px]">
                     <span className="px-3 py-1.5 border border-gray-200 rounded-md text-gray-400 cursor-not-allowed">上一页</span>
                     <span className="px-3 py-1.5 border border-gray-200 rounded-md bg-blue-50 text-blue-600 font-medium">1</span>
                     <span className="px-3 py-1.5 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer">下一页</span>
                   </div>
                 </div>
              </div>
            )}

            {/* Intro Tab */}
            {activeTab === 'intro' && (
              <div className="animate-fade-in space-y-10">
                 <div>
                    <h3 className="text-xl font-medium text-gray-800 mb-2">补充医疗保险服务手册</h3>
                    <p className="text-[14px] text-gray-600 bg-gray-50 p-4 rounded-xl border border-gray-100">
                      以下内容汇总了员工最常用、最关键的保障、就医、预授权与理赔信息。
                    </p>
                 </div>

                 <section>
                    <h4 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">方案概况与服务渠道</h4>
                    <div className="space-y-3 text-[14px] ml-2">
                       <p className="flex gap-2">
                         <span className="text-gray-500 font-medium shrink-0 w-24">承保机构：</span>
                         <span className="text-gray-700">由泰康养老保险股份有限公司提供医疗保险、就诊及健康维护服务。</span>
                       </p>
                       <p className="flex gap-2">
                         <span className="text-gray-500 font-medium shrink-0 w-24">服务热线：</span>
                         <span className="text-gray-700"><strong className="text-blue-600 font-bold">400-119-0088</strong>，提供全年 24 小时咨询服务。</span>
                       </p>
                       <p className="flex gap-2">
                         <span className="text-gray-500 font-medium shrink-0 w-24">核心功能：</span>
                         <span className="text-gray-700">客服人员可协助确认保障范围、选择直付医院、评估治疗方案必要性及协助预授权申请。</span>
                       </p>
                    </div>
                 </section>

                 <section>
                    <h4 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">就医模式与流程</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ml-2">
                       <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
                          <h5 className="font-medium text-gray-800 mb-3 flex items-center gap-2">
                            <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs">模式一</span>
                            网络医院（便捷模式）
                          </h5>
                          <ul className="space-y-2 text-[13px] text-gray-600">
                            <li><strong className="text-gray-700">适用方案：</strong>E1、E2、G3、G4、H3、H4、H5 等直付方案。</li>
                            <li><strong className="text-gray-700">操作流程：</strong>出示电子医疗卡（或直付卡）及有效身份证件就诊，符合范围内的费用由保险公司直接结算，无需个人垫付。</li>
                            <li><strong className="text-gray-700">查询方式：</strong>通过“中间带在线”微信公众号，进入会员中心查询合作医疗机构列表。</li>
                          </ul>
                       </div>
                       <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
                          <h5 className="font-medium text-gray-800 mb-3 flex items-center gap-2">
                            <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs">模式二</span>
                            非网络医院（事后理赔）
                          </h5>
                          <ul className="space-y-2 text-[13px] text-gray-600">
                            <li><strong className="text-gray-700">适用方案：</strong>F1、F2、K、G1、G2、H、H1、H2、Z 等非直付方案。</li>
                            <li><strong className="text-gray-700">操作流程：</strong>个人全额垫付费用，完整保留发票、病历、清单等票据，通过线上或线下提交理赔申请。</li>
                          </ul>
                       </div>
                    </div>
                 </section>

                 <section>
                    <h4 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">必须申请“预授权”的项目</h4>
                    <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl mb-4 text-[13px] text-blue-800 flex gap-2">
                      <AlertCircle size={16} className="shrink-0 mt-0.5" />
                      <span>在接受下列治疗前，须至少提前 48 小时提交申请，否则理赔比例可能降低为 60%。</span>
                    </div>
                    <ul className="space-y-3 text-[14px] text-gray-600 ml-2">
                      <li>• <strong className="text-gray-700">住院与手术：</strong>所有住院治疗及需要麻醉的门诊手术。</li>
                      <li>• <strong className="text-gray-700">重大疗法：</strong>首次放疗、化疗及肾透析。</li>
                      <li>• <strong className="text-gray-700">高价药品：</strong>单剂超过 3,000 元的药品。</li>
                      <li>• <strong className="text-gray-700">高额门急诊：</strong>当年度累计医疗费用达到 35,000 元后的门诊、牙科治疗。</li>
                      <li>• <strong className="text-gray-700">紧急牙科：</strong>因意外导致的紧急牙科治疗，紧急情况可先治疗，但须在 48 小时内补办申请。</li>
                    </ul>
                 </section>

                 <section>
                    <h4 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">理赔申请须知</h4>
                    <ul className="space-y-3 text-[14px] text-gray-600 ml-2">
                      <li>• <strong className="text-gray-700">理赔时效：</strong>请于就诊后 2 年内申请理赔服务。</li>
                      <li>• <strong className="text-gray-700">线上申请（直付方案）：</strong>搜索“中间带在线”公众号 &rarr; 享受服务 &rarr; 理赔申请。</li>
                      <li>• <strong className="text-gray-700">线上申请（非直付方案）：</strong>登录“泰康养老”官方小程序 &rarr; 我的 &rarr; 理赔服务 &rarr; 理赔申请。</li>
                      <li>• <strong className="text-gray-700">额度限制：</strong>单次门诊费用超过 3,000 元的部分不予理赔，重疾员工或门诊手术除外。</li>
                      <li>• <strong className="text-gray-700">配药限制：</strong>超过 1 个月剂量的配药不予理赔。</li>
                    </ul>
                 </section>

                 <section>
                    <h4 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">责任免除</h4>
                    <ul className="space-y-3 text-[14px] text-gray-600 ml-2">
                      <li>• <strong className="text-gray-700">美容整形：</strong>各类美容整形项目、视力矫正手术、配眼镜、减肥、增高、牙齿美容项目。</li>
                      <li>• <strong className="text-gray-700">非治疗行为：</strong>健康体检、疾病普查、各类鉴定费、非医学必需的激素治疗。</li>
                      <li>• <strong className="text-gray-700">特定滋补药品：</strong>冬虫夏草、阿胶、燕窝、各类参类（人参、西洋参等）及保健品。</li>
                      <li>• <strong className="text-gray-700">尖端疗法：</strong>质子重离子治疗、PET-CT、CAR-T 治疗等。</li>
                      <li>• <strong className="text-gray-700">既往症限制：</strong>新投保或非连续投保的家属，因投保前已罹患的严重既往症及其并发症导致的费用。</li>
                    </ul>
                 </section>

                 <section>
                    <h4 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">特色增值服务</h4>
                    <ul className="space-y-3 text-[14px] text-gray-600 ml-2">
                      <li>• <strong className="text-gray-700">慢病送药：</strong>病情稳定的慢病员工可凭 6 个月内处方申请药品配送，家属不适用。</li>
                      <li>• <strong className="text-gray-700">驻院代表：</strong>部分医院设有驻点代表，提供导医导诊、协助理赔及预约服务，建议提前 1 个工作日预约。</li>
                      <li>• <strong className="text-gray-700">中医理疗：</strong>涵盖针灸、推拿、拔罐等治疗，但中医膏方及滋补性营养中药不属于理赔范围。</li>
                    </ul>
                 </section>

                 <section>
                    <h4 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">附件下载</h4>
                    <div className="bg-gray-50 border border-gray-200 p-5 rounded-xl ml-2">
                       <p className="text-[13px] text-gray-500 mb-4 italic">注：手册说明仅用于帮助理解保障与服务内容，若有歧义或未尽事项，以正式保险合同和条款为准。</p>
                       <p className="text-[14px] text-gray-700 mb-3">查看完整材料，可下载 2025年中金所补充医疗保险服务手册 PDF。</p>
                       <a href="#" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 shadow-sm rounded-lg text-[14px] text-blue-600 hover:bg-gray-50 transition-colors" onClick={e => e.preventDefault()}>
                         2025年中金所补充医疗保险服务手册.pdf
                       </a>
                    </div>
                 </section>
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
}

function InsuranceSelectionTab() {
  const [isSelfWarningOpen, setIsSelfWarningOpen] = useState(false);
  const [isFamilyWarningOpen, setIsFamilyWarningOpen] = useState(false);
  
  return (
    <div className="animate-fade-in space-y-8 pb-10">
      <div>
        <h3 className="text-xl font-medium text-gray-800 mb-2">交易所保险套餐选择</h3>
        <p className="text-[14px] text-gray-500 flex items-center gap-2">
          选择截止时间为：<strong className="text-red-500">2026-06-30</strong>（系统返回截止日期），截止时间前可选择修改。
        </p>
      </div>

      <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-5">
         <h4 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">当前选择情况</h4>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-8 text-[13px] text-gray-700">
           <div className="flex justify-between border-b border-blue-100 pb-2">
             <span className="text-gray-500">当前状态</span>
             <span className="font-medium text-gray-900">已完成选择（系统返回状态）</span>
           </div>
           <div className="flex justify-between border-b border-blue-100 pb-2">
             <span className="text-gray-500">当前方案</span>
             <span className="font-medium text-gray-900">未选 / E1方案</span>
           </div>
           <div className="flex justify-between border-b border-blue-100 pb-2">
             <span className="text-gray-500">选择说明</span>
             <span>年度窗口期内确认的套餐作为当年的生效方案，逾期未调整则按已确认记录留存。</span>
           </div>
           <div className="flex justify-between border-b border-blue-100 pb-2">
             <span className="text-gray-500">当前年度</span>
             <span className="font-medium text-gray-900">2026年度</span>
           </div>
         </div>
      </div>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-medium text-gray-800">员工自选</h4>
          <button 
            className="text-[13px] text-blue-600 hover:text-blue-700 flex items-center gap-1 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors border border-blue-100"
            onClick={() => setIsSelfWarningOpen(!isSelfWarningOpen)}
          >
            <Info size={14} />
            员工自选注意事项
          </button>
        </div>

        {isSelfWarningOpen && (
          <div className="bg-white border border-blue-200 shadow-sm p-4 rounded-xl mb-4 animate-fade-in text-[13px] text-gray-600">
             <ul className="space-y-1.5 list-disc pl-5">
               <li>E1方案为40岁（含）以上员工直付方案；</li>
               <li>F1方案为40岁（含）以上员工非直付方案；</li>
               <li>E2方案为40岁以下员工直付方案；</li>
               <li>F2方案为40岁以下员工非直付方案；</li>
               <li>员工年龄计算以2025年7月1日为时间节点；</li>
               <li>公司借调交易所的人员，其补充医保方案选择由借调前所在部门统计。</li>
             </ul>
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
           <div className="max-w-md">
             <label className="block text-[14px] font-medium text-gray-700 mb-2">本人方案选择</label>
             <select className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700">
                <option value="">请选择方案</option>
                <option value="e1">E1方案（40岁及以上直付）</option>
                <option value="f1">F1方案（40岁及以上非直付）</option>
                <option value="e2">E2方案（40岁以下直付）</option>
                <option value="f2">F2方案（40岁以下非直付）</option>
             </select>
             <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg text-[14px] font-medium hover:bg-blue-700 transition-colors shadow-sm">
                确定提交
             </button>
           </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-medium text-gray-800">家属自选</h4>
          <button 
            className="text-[13px] text-blue-600 hover:text-blue-700 flex items-center gap-1 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors border border-blue-100"
            onClick={() => setIsFamilyWarningOpen(!isFamilyWarningOpen)}
          >
            <Info size={14} />
            家庭自选注意事项
          </button>
        </div>

        {isFamilyWarningOpen && (
          <div className="bg-white border border-blue-200 shadow-sm p-4 rounded-xl mb-4 animate-fade-in text-[13px] text-gray-600">
             <p className="mb-2 font-medium text-gray-700">员工家属自选方案中需满足一下条件：</p>
             <ul className="space-y-1.5 list-disc pl-5">
               <li>子女年龄在30天-18周岁，全日制学生可拓展至22周岁</li>
               <li>配偶年龄在20至70周岁</li>
               <li>父母年龄在40至70周岁</li>
               <li>年龄计算以2025年7月1日为时间节点</li>
               <li>若为多个家属投保，请分多行填写</li>
               <li>若员工在保险年度内离职，家属的投保方案将自动退保。</li>
             </ul>
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
           <div className="flex justify-between items-center mb-4">
             <h5 className="text-[14px] font-medium text-gray-700">家属投保人员名单</h5>
             <button className="text-[13px] text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 shadow-sm">
                <Plus size={14} /> 新增人员
             </button>
           </div>
           
           <div className="overflow-x-auto rounded-lg border border-gray-200 mb-4">
             <table className="w-full text-left border-collapse min-w-[800px]">
               <thead>
                 <tr className="bg-gray-50 text-[13px] text-gray-600">
                   <th className="p-3 border-b border-gray-200 font-medium">家属类别</th>
                   <th className="p-3 border-b border-gray-200 font-medium">家属姓名</th>
                   <th className="p-3 border-b border-gray-200 font-medium">方案选择</th>
                   <th className="p-3 border-b border-gray-200 font-medium">家属身份证号</th>
                   <th className="p-3 border-b border-gray-200 font-medium">家属手机号</th>
                   <th className="p-3 border-b border-gray-200 font-medium">最后更新时间</th>
                   <th className="p-3 border-b border-gray-200 font-medium text-center w-24">操作</th>
                 </tr>
               </thead>
               <tbody className="text-[13px] text-gray-700">
                 {/* Empty State */}
                 <tr>
                   <td colSpan={7} className="p-8 text-center text-gray-400">
                     暂无家属投保数据，请点击上方按钮新增
                   </td>
                 </tr>
               </tbody>
             </table>
           </div>
        </div>
      </section>

    </div>
  )
}
