import React, { useState } from 'react';
import { X, Heart, Shield, Gift, FileText, AlertCircle, Baby } from 'lucide-react';

interface FemaleEmployeeCareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FemaleEmployeeCareModal({ isOpen, onClose }: FemaleEmployeeCareModalProps) {
  const [activeTab, setActiveTab] = useState<'intro' | 'welfare' | 'maternity' | 'policy'>('intro');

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
              <span className="text-lg font-semibold text-gray-800">女员工关爱手册</span>
            </div>
            <button
              onClick={() => setActiveTab('intro')}
              className={`pb-4 text-[16px] font-medium transition-colors relative flex items-center gap-2 ${
                activeTab === 'intro' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              总则与申诉
              {activeTab === 'intro' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('welfare')}
              className={`pb-4 text-[16px] font-medium transition-colors relative flex items-center gap-2 ${
                activeTab === 'welfare' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              福利项目
              {activeTab === 'welfare' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('maternity')}
              className={`pb-4 text-[16px] font-medium transition-colors relative flex items-center gap-2 ${
                activeTab === 'maternity' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              生育相关假期
              {activeTab === 'maternity' && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('policy')}
              className={`pb-4 text-[16px] font-medium transition-colors relative flex items-center gap-2 ${
                activeTab === 'policy' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              保险与流程
              {activeTab === 'policy' && (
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
        <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar flex-1 bg-white">
          
          {activeTab === 'intro' && (
            <div className="animate-fade-in space-y-8">
              <div className="bg-gradient-to-r from-blue-50 to-blue-100/50 p-6 rounded-2xl border border-blue-100 text-blue-800 flex items-start gap-4">
                <Heart className="shrink-0 mt-1" size={24} />
                <div>
                  <p className="text-[15px] mb-2 font-medium">为进一步加强对女员工的关心关爱，切实保障您的合法权益，提升职业幸福感与归属感，特制定本福利手册。</p>
                  <p className="text-[14px]">本手册系统梳理了交易所为女员工提供的各项专属福利、假期及保障政策，旨在帮助您清晰了解并便捷享受相关权益。</p>
                </div>
              </div>

              <section>
                <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">总则</h3>
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-4">
                  <div className="flex gap-3">
                    <span className="font-bold text-gray-700 shrink-0 select-none">制定目的</span>
                    <span className="text-[14px] text-gray-600">为贯彻落实国家关于女职工特殊劳动保护的法律法规，结合交易所实际，规范并明确女员工各项福利政策，体现组织关怀。</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="font-bold text-gray-700 shrink-0 select-none">适用范围</span>
                    <span className="text-[14px] text-gray-600">本手册适用于交易所及下属公司全体女员工。</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="font-bold text-gray-700 shrink-0 select-none">基本原则</span>
                    <span className="text-[14px] text-gray-600">坚持以人为本，依法合规，保障基本权益，鼓励建功立业。</span>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">权益保障与申诉</h3>
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-4">
                   <div className="flex gap-3">
                    <span className="font-bold text-gray-700 shrink-0 select-none">政策依据</span>
                    <span className="text-[14px] text-gray-600">本手册各项福利政策均依据《中华人民共和国劳动法》《女职工劳动保护特别规定》等国家法律法规及交易所内部管理制度制定。</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="font-bold text-gray-700 shrink-0 select-none">工会监督</span>
                    <span className="text-[14px] text-gray-600">工会依法对用人单位遵守女职工劳动保护规定的情况进行监督。企业、事业单位、机关侵害女职工特殊权益的，工会及其女职工委员会有权要求纠正。</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="font-bold text-gray-700 shrink-0 select-none">申诉渠道</span>
                    <span className="text-[14px] text-gray-600">如您认为自身合法权益受到侵害，可依法向人力资源部、工会反映，或依法向劳动人事争议调解仲裁机构申请调解仲裁。</span>
                  </div>
                </div>
                <div className="mt-4 text-[13px] text-blue-600 bg-blue-50 p-3 rounded-lg border border-blue-100 flex items-center gap-2">
                  <AlertCircle size={16} /> 若您对以上福利政策有疑问，可随时联系人力资源部、工会等咨询。
                </div>
              </section>
            </div>
          )}

          {activeTab === 'welfare' && (
            <div className="animate-fade-in space-y-8">
              <section>
                <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">健康保障福利</h3>
                <p className="text-[14px] text-gray-500 mb-4">交易所为您提供多层次的健康保障，呵护您的身心健康。</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
                    <h4 className="font-medium text-gray-800 mb-2">补充医疗保险</h4>
                    <p className="text-[13px] text-gray-600 leading-relaxed">交易所为正式员工提供全面的补充医疗保险方案，其中包含多项女性专属保障。详见年度补充医保方案。</p>
                  </div>
                  <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
                    <h4 className="font-medium text-gray-800 mb-2">年度体检</h4>
                    <p className="text-[13px] text-gray-600 leading-relaxed">交易所每年组织全体员工进行健康体检，关注女性健康。体检项目涵盖常规检查及女性专项检查（如妇科检查、乳腺检查等），旨在早发现、早预防、早治疗。</p>
                  </div>
                  <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm md:col-span-2">
                    <h4 className="font-medium text-gray-800 mb-2">员工身心关爱计划（EAP）</h4>
                    <p className="text-[13px] text-gray-600 leading-relaxed">为缓解工作压力，促进心理健康，交易所定期开展 EAP 系列活动，包括年度身心健康测评、压力管理讲座、情绪疏导工作坊等，为您提供专业的心理支持与关怀。</p>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">节日与慰问福利</h3>
                <p className="text-[14px] text-gray-500 mb-4">交易所注重传统节日与女性节日的关怀，让您感受到家的温暖。</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
                    <h4 className="font-medium text-gray-800 mb-2">“三八”国际妇女节福利</h4>
                    <p className="text-[13px] text-gray-600 leading-relaxed">每年“三八”国际妇女节，交易所会组织系列庆祝活动，遇当天为工作日的，可以申请半天休假。</p>
                  </div>
                   <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
                    <h4 className="font-medium text-gray-800 mb-2">节日慰问</h4>
                    <p className="text-[13px] text-gray-600 leading-relaxed">在春节等节日，交易所工会会为员工发放节日慰问品，传递节日祝福。</p>
                  </div>
                   <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
                    <h4 className="font-medium text-gray-800 mb-2">婚育慰问</h4>
                    <p className="text-[13px] text-gray-600 leading-relaxed">结婚、生育时，交易所工会给予一定金额的慰问品，慰问标准每人不超过1000元。领取方式咨询部门工会小组长。</p>
                  </div>
                  <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
                    <h4 className="font-medium text-gray-800 mb-2">妈咪小屋</h4>
                    <p className="text-[13px] text-gray-600 leading-relaxed">女员工怀孕及产假结束返岗后，可与女工委相关同事联络，申请开通妈咪小屋使用权限。</p>
                  </div>
                  <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm md:col-span-2">
                    <h4 className="font-medium text-gray-800 mb-2">孕期营养餐</h4>
                    <p className="text-[13px] text-gray-600 leading-relaxed">女员工怀孕后，可以向食堂申请营养餐。具体咨询食堂工作人员办理。</p>
                  </div>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'maternity' && (
            <div className="animate-fade-in space-y-6">
               <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">生育相关假期</h3>
               <div className="bg-white border border-blue-100 rounded-xl overflow-hidden shadow-sm">
                 <div className="p-6 border-b border-gray-100">
                    <h4 className="font-medium text-gray-800 mb-2">产假与生育假</h4>
                    <p className="text-[14px] text-gray-600 leading-relaxed">女员工生育享受98天产假，其中产前可以休假15天；难产的，增加产假15天；生育多胞胎的，每多生育1个婴儿，增加产假15天。此外，还可享受生育假60天，<strong className="text-blue-600">总计158天</strong>。产假天数包含双休日和法定节假日，生育假遇法定节假日顺延。</p>
                 </div>
                 <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                    <h4 className="font-medium text-gray-800 mb-2">流产假</h4>
                    <p className="text-[14px] text-gray-600 leading-relaxed">女员工怀孕未满4个月流产的，享受15天产假；怀孕满4个月流产的，享受42天产假。</p>
                 </div>
                 <div className="p-6 border-b border-gray-100">
                    <h4 className="font-medium text-gray-800 mb-2">产前检查</h4>
                    <p className="text-[14px] text-gray-600 leading-relaxed">女员工妊娠期间在医疗保健机构约定的工作时间内进行产前检查视为正常出勤。申请时需提供医疗保健机构开具的相关证明（如建卡记录）。</p>
                 </div>
                 <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                    <h4 className="font-medium text-gray-800 mb-2">产前假与哺乳假</h4>
                    <p className="text-[14px] text-gray-600 leading-relaxed mb-3"><strong className="text-gray-700">产前假：</strong>女员工妊娠满28周（按周计算）以上，给予每天工间休息1小时。经二级以上医疗保健机构证明有特殊情况的，可申请产前假不超过两个半月。</p>
                    <p className="text-[14px] text-gray-600 leading-relaxed"><strong className="text-gray-700">哺乳假：</strong>女员工产假期满至小孩年满1周岁期间，给予每天工间休息1小时。经二级以上医疗保健机构证明有特殊情况的，可申请哺乳假不超过六个半月。</p>
                 </div>
                 <div className="p-6">
                    <h4 className="font-medium text-gray-800 mb-2">育儿假</h4>
                    <p className="text-[14px] text-gray-600 leading-relaxed">员工子女年满三周岁之前，<strong className="text-blue-600">每周年可以享受育儿假5天</strong>。育儿假按照生育的子女数量计算天数，原则上应当在子女每周岁的当年内使用，未在当年内使用完毕的，视为自动放弃。</p>
                 </div>
               </div>
            </div>
          )}

          {activeTab === 'policy' && (
            <div className="animate-fade-in space-y-8">
              <section>
                <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">生育保险政策</h3>
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-4">
                  <div className="flex gap-3">
                    <span className="font-bold text-gray-700 shrink-0 select-none">申领条件</span>
                    <span className="text-[14px] text-gray-600">属于计划内生育，并在规定医疗机构生产或流产，且所在单位已参加本市城镇社会保险并建立个人账户的生育妇女，可申请享受生育生活津贴和生育医疗费补贴。</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="font-bold text-gray-700 shrink-0 select-none">待遇标准</span>
                    <span className="text-[14px] text-gray-600">按上海市有关政策执行。</span>
                  </div>
                  <div className="flex gap-3 text-[14px]">
                    <span className="font-bold text-gray-700 shrink-0 select-none">办理流程</span>
                    <div className="text-gray-600 space-y-2">
                      <p>符合条件的生育妇女，可自生产或流产后直接在<strong className="text-blue-600">随申办办理申领手续</strong>。</p>
                      <p>产假结束时将生育保险待遇支付核定表提交至人力资源部薪酬组，交易所完成生育生活津贴的清算补差。</p>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-[16px] font-medium text-gray-800 mb-4 border-b border-gray-200 pb-2">福利申请与流程</h3>
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-4">
                  <div className="flex gap-3 text-[14px]">
                    <span className="font-bold text-gray-700 shrink-0 select-none">假期申请</span>
                    <span className="text-gray-600">员工至少提前1个工作日通过 OA 或飞书发起休假申请。除年假、调休、事假外，产假、婚假、丧假等需上传相应证明材料。基本审批流程为：部门负责人审批 &rarr; HR备案。</span>
                  </div>
                  <div className="flex gap-3 text-[14px]">
                    <span className="font-bold text-gray-700 shrink-0 select-none">补充医疗保险</span>
                    <span className="text-gray-600">每年固定时间，人力资源部会启动补充医疗保险投保工作，员工需在规定时间内完成方案选择并提交；理赔时按通知要求携带病历、发票等材料办理。</span>
                  </div>
                  <div className="flex gap-3 text-[14px]">
                    <span className="font-bold text-gray-700 shrink-0 select-none">其他福利</span>
                    <span className="text-gray-600">节日慰问、体检等福利，交易所会通过 OA 公告、飞书群、短信等渠道发布通知，员工按通知要求参与即可。</span>
                  </div>
                </div>
              </section>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
