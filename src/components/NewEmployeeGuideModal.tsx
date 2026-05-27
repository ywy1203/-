import React, { useState } from 'react';
import { X, Clock, FileText, UserPlus, MonitorSmartphone, MapPin, Home } from 'lucide-react';

interface NewEmployeeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NewEmployeeGuideModal({ isOpen, onClose }: NewEmployeeGuideModalProps) {
  const [activeTab, setActiveTab] = useState<'guide' | 'hukou' | 'rent'>('guide');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[100] p-4 backdrop-blur-sm transition-all duration-300">
      <div 
        className="bg-white rounded-2xl w-full max-w-4xl shadow-2xl flex flex-col h-[85vh] overflow-hidden transform transition-all duration-300 scale-100 opacity-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Tabs */}
        <div className="flex justify-between items-center px-6 pt-4 border-b border-gray-100 bg-gray-50/50 shrink-0">
          <div className="flex flex-wrap gap-x-6">
            <div className="flex items-center gap-2 pb-4 mr-4">
              <span className="text-lg font-semibold text-gray-800">新员工指南</span>
            </div>
            <button
              onClick={() => setActiveTab('guide')}
              className={`pb-4 text-[16px] font-medium transition-colors relative flex items-center gap-2 ${
                activeTab === 'guide' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              入职指引
              {activeTab === 'guide' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('hukou')}
              className={`pb-4 text-[16px] font-medium transition-colors relative flex items-center gap-2 ${
                activeTab === 'hukou' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              落户指南
              {activeTab === 'hukou' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('rent')}
              className={`pb-4 text-[16px] font-medium transition-colors relative flex items-center gap-2 ${
                activeTab === 'rent' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              我要租房
              {activeTab === 'rent' && (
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

        {/* Content */}
        <div className="p-6 md:p-8 overflow-y-auto bg-white custom-scrollbar h-full">
          {activeTab === 'guide' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-[15px] text-gray-600 mb-8 bg-blue-50 text-blue-800 p-4 rounded-xl border border-blue-100">
                为了帮助你快速进入工作状态，请仔细阅读以下关键事项。
              </p>

              <div className="space-y-10">
                {/* Section 1 */}
                <section>
                  <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">
                    考勤与打卡
                  </h3>
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                    <div className="mb-6">
                      <h4 className="text-[14px] font-medium text-gray-700 mb-3">标准工时制：周一至周五</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-white px-4 py-3 rounded-lg border border-gray-200 shadow-sm flex flex-col items-center justify-center">
                          <span className="text-xs text-gray-500 mb-1">早班</span>
                          <span className="text-[15px] font-medium text-gray-800">8:30-17:00</span>
                        </div>
                        <div className="bg-white px-4 py-3 rounded-lg border border-gray-200 shadow-sm flex flex-col items-center justify-center">
                          <span className="text-xs text-gray-500 mb-1">晚班</span>
                          <span className="text-[15px] font-medium text-gray-800">9:00-17:30</span>
                        </div>
                        <div className="bg-white px-4 py-3 rounded-lg border border-gray-200 shadow-sm flex flex-col items-center justify-center">
                          <span className="text-xs text-gray-500 mb-1">午餐</span>
                          <span className="text-[15px] font-medium text-gray-800">12:00-13:30</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[14px] font-medium text-gray-700 mb-3">打卡方式（二选一）</h4>
                      <ul className="space-y-3">
                        <li className="flex items-start gap-2 text-[14px] text-gray-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                          <span><strong className="text-gray-700">闸机刷脸：</strong>需提前开通人脸识别（飞书搜索“一楼闸机刷脸打卡操作说明”）。</span>
                        </li>
                        <li className="flex items-start gap-2 text-[14px] text-gray-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
                          <span><strong className="text-gray-700">飞书打卡：</strong>手机连接交易所 WiFi（CFFEX_5G）后操作。</span>
                        </li>
                      </ul>
                      <div className="mt-4 text-[13px] text-gray-500 bg-white inline-block px-3 py-1.5 rounded-md border border-gray-200">
                        联系人：人力资源部（党委组织部）李畅（50160551）
                      </div>
                    </div>
                  </div>
                </section>

                {/* Section 2 */}
                <section>
                  <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">
                    组织关系与档案转接
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-gray-200 mb-4">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                      <thead>
                        <tr className="bg-gray-50 text-[14px] text-gray-600">
                          <th className="p-4 border-b border-gray-200 font-medium">类别</th>
                          <th className="p-4 border-b border-gray-200 font-medium">核心要求</th>
                          <th className="p-4 border-b border-gray-200 font-medium">接收信息</th>
                          <th className="p-4 border-b border-gray-200 font-medium">负责人</th>
                        </tr>
                      </thead>
                      <tbody className="text-[14px]">
                        <tr className="border-b border-gray-100 hover:bg-gray-50/50">
                          <td className="p-4 font-medium text-gray-800">党组织关系</td>
                          <td className="p-4 text-gray-600">仅支持线下接转；需准备介绍信原件、入党申请书复印件、党员信息登记表。</td>
                          <td className="p-4 text-gray-600">抬头：中共中国金融期货交易所股份有限公司委员会</td>
                          <td className="p-4 text-gray-600">邵楠（50160546）</td>
                        </tr>
                        <tr className="hover:bg-gray-50/50">
                          <td className="p-4 font-medium text-gray-800">人事档案</td>
                          <td className="p-4 text-gray-600">通过 EMS 档案专递或机要件形式转入。如需调档函请联系老师。</td>
                          <td className="p-4 text-gray-600">地址：上海市浦东新区杨高南路288号党委组织部</td>
                          <td className="p-4 text-gray-600">李学成（50160486）</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-[13px] text-blue-600 bg-blue-50 px-4 py-2 rounded-lg border border-blue-100 flex items-start gap-2">
                    <span className="font-bold shrink-0">注：</span>
                    组织关系介绍信有效期一般不得超过 3 个月，请务必在有效期内办理接转手续。
                  </p>
                </section>

                {/* Section 3 */}
                <section>
                  <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">
                    人事信息填报
                  </h3>
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                    <ul className="space-y-3 mb-4">
                      <li className="flex items-start gap-2 text-[14px] text-gray-600">
                        <span className="text-blue-500 font-medium shrink-0">1.</span>
                        <span>新员工签订劳动合同后，员工本人将收到人力系统信息填报的 OA 待办，请根据提示准确填写。</span>
                      </li>
                      <li className="flex items-start gap-2 text-[14px] text-gray-600">
                        <span className="text-blue-500 font-medium shrink-0">2.</span>
                        <span>员工本人是第一责任人，信息准确性将直接影响薪资、考核、福利及合规核查等事项。</span>
                      </li>
                      <li className="flex items-start gap-2 text-[14px] text-gray-600">
                        <span className="text-blue-500 font-medium shrink-0">3.</span>
                        <span>个人信息如有变更，须在 20 个工作日内完成人力系统更新。</span>
                      </li>
                    </ul>
                    <div className="bg-white p-3 rounded-lg border border-gray-200 text-[13px] text-gray-600 mb-3 flex items-center gap-2">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">路径指引</span>
                      OA右上角 &rarr; 人力系统 &rarr; 常用服务 &rarr; 修改个人信息
                    </div>
                    <div className="text-[13px] text-gray-500 bg-white inline-block px-3 py-1.5 rounded-md border border-gray-200">
                      联系人：人力资源部（党委组织部）刘璐（50160793）
                    </div>
                  </div>
                </section>

                {/* Section 4 */}
                <section>
                  <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">
                    办公资源与权限
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                      <div className="text-[14px] text-gray-700 mb-1 font-medium">办公系统密码</div>
                      <div className="text-[13px] text-gray-500">飞书工作台 &rarr; 微办理 &rarr; 重置密码（获取初始密码）。</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                      <div className="text-[14px] text-gray-700 mb-1 font-medium">办公用品</div>
                      <div className="text-[13px] text-gray-500">请咨询所属部门老师或文员。</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                      <div className="text-[14px] text-gray-700 mb-1 font-medium">内网公盘</div>
                      <div className="text-[13px] text-gray-500">入职流程发起后由技术公司自动同步开启。</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                      <div className="text-[14px] text-gray-700 mb-1 font-medium">生活权限</div>
                      <div className="text-[13px] text-gray-500">餐卡、医务室、理发室权限由唐银公司自动开启。</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm md:col-span-2">
                      <div className="text-[14px] text-gray-700 mb-1 font-medium">系统报修</div>
                      <div className="text-[13px] text-blue-600 font-medium text-lg">50160567</div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          )}

          {activeTab === 'hukou' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-[14px] text-gray-600 mb-8 bg-blue-50 p-4 rounded-xl border border-blue-100">
                不同人员类型，交易所提供应届生落户、海外留学生落户和人才引进落户三类办理指引。
              </p>

              <div className="space-y-8">
                {/* Category 1 */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">
                    应届生落户
                  </h3>
                  <p className="text-[14px] text-gray-600 mb-4">上海市每年落户政策办理，面向交易所每年招录的国内大学应届毕业生。</p>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-[13px] text-gray-700">
                    <div className="flex gap-2">
                      <span className="font-medium text-gray-500 shrink-0 w-20">政策官网：</span>
                      <a href="http://www.firstjob.shec.edu.cn/folder76/folder79/2025-05-06/5529.html" className="text-blue-600 hover:underline break-all" target="_blank" rel="noreferrer">
                        http://www.firstjob.shec.edu.cn/folder76/folder79/2025-05-06/5529.html
                      </a>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-medium text-gray-500 shrink-0 w-20">办理时间：</span>
                      <span>一般在新员工入所当年 7 月办理。</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-medium text-gray-500 shrink-0 w-20">流程周期：</span>
                      <span>约需 3-4 个月。</span>
                    </div>
                  </div>
                </div>

                {/* Category 2 */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">
                    海外留学生落户
                  </h3>
                  <p className="text-[14px] text-gray-600 mb-4">《留学回国人员申办上海常住户口实施细则》（沪人社规﹝2020﹞25号），按照海外留学生落户条件和流程办理。</p>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-[13px] text-gray-700">
                    <div className="flex gap-2">
                      <span className="font-medium text-gray-500 shrink-0 w-20">基础要求：</span>
                      <span>需满足社保缴纳满 6 个月。</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-medium text-gray-500 shrink-0 w-20">办理时间：</span>
                      <span>一般在每年 3 月左右办理。</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-medium text-gray-500 shrink-0 w-20">流程周期：</span>
                      <span>约需 2-3 个月。</span>
                    </div>
                  </div>
                </div>

                {/* Category 3 */}
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">
                    人才引进落户
                  </h3>
                  <p className="text-[14px] text-gray-600 mb-4">《上海市引进人才申办本市常住户口办法》（沪府规﹝2020﹞25号），按照引进人才落户条件和流程办理。</p>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3 text-[13px] text-gray-700">
                    <div className="flex gap-2">
                      <span className="font-medium text-gray-500 shrink-0 w-20">单位条件：</span>
                      <span>交易所属于上海市重点扶持用人单位。</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-medium text-gray-500 shrink-0 w-20">硕士研究生：</span>
                      <span>需满足社保缴纳满 12 个月。</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-medium text-gray-500 shrink-0 w-20">本 科：</span>
                      <span>需满足社保缴纳满 24 个月，且属于急需紧缺人才范畴，所在部门需为业务部门。</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-medium text-gray-500 shrink-0 w-20">办理时间：</span>
                      <span>一般在每年 3 月左右办理。</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-medium text-gray-500 shrink-0 w-20">流程周期：</span>
                      <span>约需 2-3 个月。</span>
                    </div>
                  </div>
                </div>

                {/* Category 4 */}
                <div>
                  <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">
                    落户申请表
                  </h3>
                  <div className="bg-gray-100 rounded-xl border border-gray-200 p-8 flex items-center justify-center min-h-[300px]">
                    <div className="text-gray-400 flex flex-col items-center gap-3">
                      <FileText size={48} className="opacity-20" />
                      <span>落户申请表图片展示区域</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rent' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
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
          )}
        </div>
      </div>
    </div>
  );
}
