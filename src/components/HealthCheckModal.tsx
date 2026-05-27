import React, { useState } from 'react';
import { X, Navigation, Search, Activity, History } from 'lucide-react';

interface HealthCheckModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HealthCheckModal({ isOpen, onClose }: HealthCheckModalProps) {
  const [activeTab, setActiveTab] = useState<'poster' | 'intro' | 'history'>('poster');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[100] p-4 backdrop-blur-sm transition-all duration-300">
      <div 
        className="bg-white rounded-2xl w-full max-w-5xl shadow-2xl flex flex-col h-[85vh] overflow-hidden transform transition-all duration-300 scale-100 opacity-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Tabs */}
        <div className="flex justify-between items-center px-6 pt-4 border-b border-gray-100 bg-gray-50/50 shrink-0">
          <div className="flex flex-wrap gap-x-6">
            <div className="flex items-center gap-2 pb-4 mr-4">
              <span className="text-lg font-semibold text-gray-800">体检专区</span>
            </div>
            <button
              onClick={() => setActiveTab('poster')}
              className={`pb-4 text-[16px] font-medium transition-colors relative flex items-center gap-2 ${
                activeTab === 'poster' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              海报导览
              {activeTab === 'poster' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('intro')}
              className={`pb-4 text-[16px] font-medium transition-colors relative flex items-center gap-2 ${
                activeTab === 'intro' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              体检服务介绍
              {activeTab === 'intro' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`pb-4 text-[16px] font-medium transition-colors relative flex items-center gap-2 ${
                activeTab === 'history' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              体检历史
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
          <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar relative">
            
            {activeTab === 'poster' && (
              <div className="space-y-6 animate-fade-in">
                <div className="bg-gray-100 rounded-2xl flex items-center justify-center min-h-[500px] border border-gray-200">
                  <div className="text-gray-400 text-[14px]">页面展示体检服务海报图片</div>
                </div>
              </div>
            )}
            
            {activeTab === 'intro' && (
              <div className="space-y-10 animate-fade-in">
                <section>
                  <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">使用须知</h3>
                  <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <ul className="space-y-4 text-[14px] text-gray-600 mb-6">
                      <li className="flex gap-2">
                        <span className="text-blue-500 font-bold shrink-0">•</span>
                        <span>体检及健康服务平台网址：<a href="http://jrqh.tijian18.com" className="text-blue-600 hover:underline" target="_blank" rel="noreferrer">http://jrqh.tijian18.com</a> ，登录账号为身份证号，初始密码为身份证后6位；请妥善保管个人账户信息，登陆后须修改初始密码；</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-blue-500 font-bold shrink-0">•</span>
                        <span>本年度服务采用积点计数方式；</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-blue-500 font-bold shrink-0">•</span>
                        <span>本年度员工体检服务限本人使用，可自主选择体检机构及套餐；</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-blue-500 font-bold shrink-0">•</span>
                        <span>员工年度体检预约完成后，剩余积点可用于兑换“复查及新增体检预约、理疗服务（限上海）、洁牙、健康护理包及健康随访（限华检体检中心）服务”；五项服务中任一项兑换后，员工体检套餐及体检门店将不可再更改，但可致电400-6700-128改约体检时间；</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-blue-500 font-bold shrink-0">•</span>
                        <span>积点使用有效期至XXXX年12月31日止，过期积点将清零；</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-blue-500 font-bold shrink-0">•</span>
                        <span>选择华检体检中心体检的员工如存在以下异常需随访项目，可享检后一年内免费复查一次，具体条件详见下表；</span>
                      </li>
                    </ul>

                    <div className="overflow-x-auto rounded-xl border border-gray-200 mb-4">
                      <table className="w-full text-left border-collapse text-[13px]">
                        <thead>
                          <tr className="bg-gray-50 text-gray-600">
                            <th className="p-3 border-b border-gray-200 font-medium">体检项目</th>
                            <th className="p-3 border-b border-gray-200 font-medium">异常明细</th>
                            <th className="p-3 border-b border-gray-200 font-medium">免费复查指定内容标准</th>
                          </tr>
                        </thead>
                        <tbody className="text-gray-700">
                          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                            <td className="p-3">抽血检验项目</td>
                            <td className="p-3">甘油三脂</td>
                            <td className="p-3">体检建议中含“随访”字样；</td>
                          </tr>
                          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                            <td className="p-3">抽血检验项目</td>
                            <td className="p-3">胆固醇</td>
                            <td className="p-3">体检建议中含“随访”字样；</td>
                          </tr>
                          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                            <td className="p-3">抽血检验项目</td>
                            <td className="p-3">空腹血糖</td>
                            <td className="p-3">体检建议中含“随访”字样；</td>
                          </tr>
                          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                            <td className="p-3">抽血检验项目</td>
                            <td className="p-3">尿酸</td>
                            <td className="p-3">体检建议中含“随访”字样；</td>
                          </tr>
                          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                            <td className="p-3">B超项目</td>
                            <td className="p-3">脂肪肝</td>
                            <td className="p-3">体检建议中含“随访”字样；肝脏B超项目建议中有显示建议到医院的情况，华检不提供免费复查；</td>
                          </tr>
                          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                            <td className="p-3">B超项目</td>
                            <td className="p-3">乳腺结节</td>
                            <td className="p-3">体检建议中含“随访/定期随访”；乳房B超项目体检建议中若有建议到医院的情况，华检不提供免费复查；</td>
                          </tr>
                          <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                            <td className="p-3">B超项目</td>
                            <td className="p-3">甲状腺结节</td>
                            <td className="p-3">体检建议中含“随访/定期随访”；甲状腺B超项目体检建议中若建议到医院的情况，华检不提供免费复查；</td>
                          </tr>
                          <tr className="hover:bg-gray-50/50">
                            <td className="p-3">肺部CT</td>
                            <td className="p-3">肺部结节</td>
                            <td className="p-3">体检建议中含“3个月后随访”；肺部CT项目体检建议中若有建议到医院的情况，华检不提供免费复查；若“密切随访”需要尽快就医，华检不提供免费复查。</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <div className="bg-blue-50 text-blue-700 p-3 rounded-lg text-[13px] flex items-center gap-2 mt-4 inline-block border border-blue-100">
                      服务相关问题可致电华检体检客服热线  <strong>400-6700-128</strong> 咨询。
                    </div>
                  </div>
                </section>

                <section>
                  <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">服务说明</h3>
                  <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                    <ul className="space-y-3 text-[14px] text-gray-600">
                      <li className="flex gap-2">
                        <span className="text-gray-400 shrink-0 select-none">-</span>
                        <span>复查及新增体检预约、理疗服务（限上海）、洁牙、健康护理包及健康随访（限华检体检中心）服务”兑换确认后，不可取消、不可退改；</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-400 shrink-0 select-none">-</span>
                        <span>洁牙服务为瑞尔齿科洁牙电子兑换券，可用于瑞尔齿科全国门店；</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-400 shrink-0 select-none">-</span>
                        <span>中医理疗服务由上海含笑儿中医门诊部提供服务；成人干眼SPA由上海润尔眼科门诊部有限公司提供服务；</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-400 shrink-0 select-none">-</span>
                        <span>健康护理包为健康产品组合，多种搭配供员工选择；</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-400 shrink-0 select-none">-</span>
                        <span>健康随访服务仅限于90天内华检体检中心已检客户兑换；</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-400 shrink-0 select-none">-</span>
                        <span>系统中“理疗服务（限上海）、洁牙、健康护理包及健康随访（限华检体检中心）服务”仅限账户内积点兑换；</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-400 shrink-0 select-none">-</span>
                        <span>由第三方机构提供的服务项目，服务内容和方式具体以提供服务的机构告知为准，华检体检仅提供兑换平台，产品服务及质量由第三方机构承担相应责任。</span>
                      </li>
                    </ul>
                    <p className="mt-4 text-[13px] text-gray-500 italic">具体服务内容及使用说明参见服务平台相关页面。</p>
                  </div>
                </section>

                <section>
                  <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">附件下载</h3>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                    <p className="text-[14px] text-gray-600 mb-4">查看完整材料，可下载2025年中金所体检服务方案.pdf。</p>
                    <a href="#" className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 shadow-sm rounded-lg text-[14px] text-blue-600 hover:bg-gray-50 transition-colors" onClick={e => e.preventDefault()}>
                      下载2025年中金所体检服务方案PDF
                    </a>
                  </div>
                </section>
              </div>
            )}

            {activeTab === 'history' && (
              <div className="animate-fade-in space-y-6">
                 <div>
                    <h3 className="text-lg font-medium text-gray-800 mb-2">体检历史</h3>
                 </div>
                 
                 <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                   <table className="w-full text-left border-collapse min-w-[500px]">
                     <thead>
                       <tr className="bg-gray-50 text-[14px] text-gray-600">
                         <th className="p-4 border-b border-gray-200 font-medium">序列</th>
                         <th className="p-4 border-b border-gray-200 font-medium">年份</th>
                         <th className="p-4 border-b border-gray-200 font-medium">日期</th>
                       </tr>
                     </thead>
                     <tbody className="text-[14px] text-gray-700">
                       <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                         <td className="p-4">系统返回</td>
                         <td className="p-4">系统返回</td>
                         <td className="p-4">系统返回</td>
                       </tr>
                       <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                         <td className="p-4">系统返回</td>
                         <td className="p-4">系统返回</td>
                         <td className="p-4">系统返回</td>
                       </tr>
                       <tr className="hover:bg-gray-50/50">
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
                     <span className="px-3 py-1.5 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer">2</span>
                     <span className="px-3 py-1.5 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer">下一页</span>
                   </div>
                 </div>
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
}
