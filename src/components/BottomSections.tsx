import React, { useState } from "react";
import {
  ChevronRight,
  ScanFace,
  FileSignature,
  BookCopy,
  Home,
  CheckSquare,
  HeartHandshake,
  Building2,
  Stethoscope,
  BriefcaseMedical,
  Baby,
  Users,
  CheckCircle2,
  Target,
  MessageSquare,
  Briefcase,
  Zap,
  Shield,
  Star,
  Lightbulb,
  History,
} from "lucide-react";
import { RentModal } from "./RentModal";
import { EAPModal } from "./EAPModal";
import { FemaleEmployeeCareModal } from "./FemaleEmployeeCareModal";
import { EnterpriseAnnuityModal } from "./EnterpriseAnnuityModal";
import { NewEmployeeGuideModal } from "./NewEmployeeGuideModal";
import { HealthCheckModal } from "./HealthCheckModal";
import { MedicalInsuranceModal } from "./MedicalInsuranceModal";

export function CareerAndPersonality() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
      {/* 职业发展 */}
      <div className="bg-white rounded-2xl shadow-sm p-5 relative overflow-hidden lg:col-span-1 flex flex-col">
        <div className="flex items-center gap-2 mb-4 shrink-0">
          <h2 className="text-[17px] font-bold text-gray-900 tracking-tight">
            职业发展
          </h2>
        </div>

        <div className="flex gap-4 flex-1">
          <div className="flex-1 bg-white rounded-2xl border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow group p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-blue-600 font-bold text-[14px]">
                <Target size={16} strokeWidth={2.5} /> 职业发展愿景
              </div>
              <button className="text-gray-400 hover:text-blue-600 text-[12px] flex items-center gap-1 transition-colors">
                <History size={13} />
                提交历史
              </button>
            </div>

            <div className="w-[100px] h-[100px] relative my-4 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 bg-blue-50/80 rounded-full scale-75 group-hover:scale-95 transition-transform duration-500"></div>
              <div className="absolute bottom-3 w-12 h-14 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-xl z-10"></div>
              <div className="absolute bottom-3 -right-2 w-8 h-8 bg-blue-300 rounded-t-xl z-10"></div>
              <div className="absolute bottom-3 -left-2 w-8 h-10 bg-blue-500 rounded-t-xl z-10"></div>
              <div className="absolute top-4 w-7 h-7 bg-yellow-400 rounded-full z-20 flex items-center justify-center text-white"><Star size={12} fill="currentColor"/></div>
            </div>

            <div className="w-full text-center">
              <p className="text-[12px] text-gray-500 font-medium leading-relaxed mb-3">
                描绘职业愿景，定制专属成长与业务培训路径。
              </p>
              <button className="w-full h-8 border border-blue-200 text-blue-600 rounded shadow-sm hover:bg-blue-50 font-medium text-[13px] flex items-center justify-center transition-colors group/btn">
                进入填写
                <ChevronRight
                  size={14}
                  className="ml-0.5 group-hover/btn:translate-x-0.5 transition-transform"
                />
              </button>
            </div>
          </div>

          <div className="flex-1 bg-white rounded-2xl border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow group p-4">
            <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-[14px]">
              <Briefcase size={16} strokeWidth={2.5} /> 实践锻炼平台
            </div>

            <div className="w-[100px] h-[100px] relative my-4 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 bg-emerald-50/80 rounded-full scale-75 group-hover:scale-95 transition-transform duration-500"></div>
              <div className="absolute bottom-4 w-16 h-10 bg-gradient-to-tr from-gray-700 to-gray-600 rounded-t-lg z-10"></div>
              <div className="absolute bottom-2 w-20 h-2 bg-gray-300 rounded-full z-10"></div>
              <div className="absolute top-6 right-4 w-12 h-6 bg-white border border-emerald-100 shadow-sm rounded flex items-center px-1 z-20"><div className="w-3 h-3 bg-blue-500 rounded-full"></div></div>
            </div>

            <div className="w-full text-center">
              <p className="text-[12px] text-gray-500 font-medium leading-relaxed mb-3">
                提供多样化的实践机会，助力视野拓展与潜能激发。
              </p>
              <button className="w-full h-8 border border-emerald-200 text-emerald-600 rounded shadow-sm hover:bg-emerald-50 font-medium text-[13px] flex items-center justify-center transition-colors group/btn">
                查看机会
                <ChevronRight
                  size={14}
                  className="ml-0.5 group-hover/btn:translate-x-0.5 transition-transform"
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 我的个性 */}
      <div className="bg-white rounded-2xl shadow-sm p-5 lg:col-span-1 flex flex-col">
        <div className="flex justify-between items-center mb-4 shrink-0">
          <div className="flex items-center gap-2">
            <h2 className="text-[17px] font-bold text-gray-900 tracking-tight">
              我的个性
            </h2>
            <span className="text-xs text-gray-400 ml-2">
              测评结果随心境变化
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 flex-1">
          <div className="bg-gray-50/50 rounded-2xl p-4 border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5 text-gray-800 font-bold text-[15px]">
                  <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                    <UserIcon size={16} />
                  </div>
                  我眼中的我
                </div>
                <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center text-[13px] group cursor-pointer transition-colors">
                  重新测评{" "}
                  <ChevronRight
                    size={14}
                    className="group-hover:translate-x-0.5 transition-transform ml-0.5"
                  />
                </button>
              </div>

              <div className="flex gap-2 flex-wrap">
                {["自信", "逻辑思维", "积极主动", "同理心"].map((tag, j) => (
                  <span
                    key={j}
                    className="text-[13px] font-medium text-gray-700 bg-white border border-gray-200 px-3 py-1.5 rounded-lg"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gray-50/50 rounded-2xl p-4 border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5 text-gray-800 font-bold text-[15px]">
                  <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-500 flex items-center justify-center shrink-0">
                    <ScanFace size={16} />
                  </div>
                  我喜欢的方式
                </div>
                <button className="text-orange-500 hover:text-orange-600 font-medium flex items-center text-[13px] group cursor-pointer transition-colors">
                  去完善测评{" "}
                  <ChevronRight
                    size={14}
                    className="group-hover:translate-x-0.5 transition-transform ml-0.5"
                  />
                </button>
              </div>

              <div className="flex flex-col items-center justify-center py-2 text-center">
                <p className="text-[13px] text-gray-400">
                  暂无测评数据，马上去完善
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ExitAndService() {
  const [isRentModalOpen, setIsRentModalOpen] = useState(false);
  const [isEAPModalOpen, setIsEAPModalOpen] = useState(false);
  const [isFemaleEmployeeCareModalOpen, setIsFemaleEmployeeCareModalOpen] =
    useState(false);
  const [isEnterpriseAnnuityModalOpen, setIsEnterpriseAnnuityModalOpen] =
    useState(false);
  const [isNewEmployeeGuideModalOpen, setIsNewEmployeeGuideModalOpen] =
    useState(false);
  const [isHealthCheckModalOpen, setIsHealthCheckModalOpen] = useState(false);
  const [isMedicalInsuranceModalOpen, setIsMedicalInsuranceModalOpen] =
    useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
      <RentModal
        isOpen={isRentModalOpen}
        onClose={() => setIsRentModalOpen(false)}
      />
      <EAPModal
        isOpen={isEAPModalOpen}
        onClose={() => setIsEAPModalOpen(false)}
      />
      <FemaleEmployeeCareModal
        isOpen={isFemaleEmployeeCareModalOpen}
        onClose={() => setIsFemaleEmployeeCareModalOpen(false)}
      />
      <EnterpriseAnnuityModal
        isOpen={isEnterpriseAnnuityModalOpen}
        onClose={() => setIsEnterpriseAnnuityModalOpen(false)}
      />
      <NewEmployeeGuideModal
        isOpen={isNewEmployeeGuideModalOpen}
        onClose={() => setIsNewEmployeeGuideModalOpen(false)}
      />
      <HealthCheckModal
        isOpen={isHealthCheckModalOpen}
        onClose={() => setIsHealthCheckModalOpen(false)}
      />
      <MedicalInsuranceModal
        isOpen={isMedicalInsuranceModalOpen}
        onClose={() => setIsMedicalInsuranceModalOpen(false)}
      />

      {/* 出境管理 */}
      <div className="bg-white rounded-2xl shadow-sm p-5 lg:col-span-1">
        <div className="flex items-center gap-2 mb-4 shrink-0">
          <h2 className="text-[17px] font-bold text-gray-900 tracking-tight">
            出入境管理
          </h2>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between group cursor-pointer p-2 -mx-2 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <FileSignature size={20} strokeWidth={1.5} />
              </div>
              <span className="text-[15px] font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                申请签证
              </span>
            </div>
            <ChevronRight
              size={16}
              className="text-gray-300 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all"
            />
          </div>
          <div className="flex items-center justify-between group cursor-pointer p-2 -mx-2 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <PlaneIcon size={20} />
              </div>
              <span className="text-[15px] font-medium text-gray-700 group-hover:text-emerald-600 transition-colors">
                我要出国
              </span>
            </div>
            <ChevronRight
              size={16}
              className="text-gray-300 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all"
            />
          </div>
          <div className="flex items-center justify-between group cursor-pointer p-2 -mx-2 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
                <BookCopy size={20} strokeWidth={1.5} />
              </div>
              <span className="text-[15px] font-medium text-gray-700 group-hover:text-orange-500 transition-colors">
                出入境政策
              </span>
            </div>
            <ChevronRight
              size={16}
              className="text-gray-300 group-hover:text-orange-400 group-hover:translate-x-0.5 transition-all"
            />
          </div>
        </div>
      </div>

      {/* 服务专区 */}
      <div className="bg-white rounded-2xl shadow-sm p-5 lg:col-span-2">
        <div className="flex items-center gap-2 mb-4 shrink-0">
          <h2 className="text-[17px] font-bold text-gray-900 tracking-tight">
            服务专区
          </h2>
        </div>

        {/* Ordered: 新员工指南、女员工关爱、身心健康 EAP、医疗保险专区、体检专区、我要租房、企业年金、工会专区 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 mt-2">
          <ServiceItem
            icon={<BookCopy size={24} strokeWidth={1.5} />}
            text="新员工指南"
            onClick={() => setIsNewEmployeeGuideModalOpen(true)}
          />
          <ServiceItem
            icon={<Baby size={24} strokeWidth={1.5} />}
            text="女员工关爱"
            onClick={() => setIsFemaleEmployeeCareModalOpen(true)}
          />
          <ServiceItem
            icon={<BriefcaseMedical size={24} strokeWidth={1.5} />}
            text="身心健康EAP"
            onClick={() => setIsEAPModalOpen(true)}
          />
          <ServiceItem
            icon={<Stethoscope size={24} strokeWidth={1.5} />}
            text="医疗保险专区"
            onClick={() => setIsMedicalInsuranceModalOpen(true)}
          />
          <ServiceItem
            icon={<CheckCircle2 size={24} strokeWidth={1.5} />}
            text="体检专区"
            onClick={() => setIsHealthCheckModalOpen(true)}
          />
          <ServiceItem
            icon={<Home size={24} strokeWidth={1.5} />}
            text="我要租房"
            onClick={() => setIsRentModalOpen(true)}
          />
          <ServiceItem
            icon={<Briefcase size={24} strokeWidth={1.5} />}
            text="企业年金"
            onClick={() => setIsEnterpriseAnnuityModalOpen(true)}
          />
          <ServiceItem
            icon={<Users size={24} strokeWidth={1.5} />}
            text="工会专区"
          />
        </div>
      </div>
    </div>
  );
}

function ServiceItem({
  icon,
  text,
  onClick,
}: {
  icon: React.ReactNode;
  text: string;
  onClick?: () => void;
}) {
  return (
    <div
      className="flex flex-col items-center gap-3 group cursor-pointer"
      onClick={onClick}
    >
      <div className="w-14 h-14 rounded-[14px] bg-gradient-to-br from-white to-blue-50/80 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_2px_10px_rgba(37,99,235,0.06)] border border-blue-100/50 text-blue-500 flex items-center justify-center shrink-0 group-hover:scale-[1.03] group-hover:shadow-[0_4px_12px_rgba(37,99,235,0.12)] transition-all duration-300">
        {icon}
      </div>
      <span className="text-[14px] font-medium text-gray-700 group-hover:text-blue-600 transition-colors whitespace-nowrap">
        {text}
      </span>
    </div>
  );
}

function Tag({
  icon,
  text,
  className = "",
}: {
  icon?: React.ReactNode;
  text: string;
  className?: string;
  key?: React.Key | number | string;
}) {
  return (
    <div
      className={`px-4 py-1.5 rounded-full border border-gray-200 text-gray-600 text-[13px] flex items-center gap-1.5 ${className}`}
    >
      {icon && <span className="text-blue-500">{icon}</span>}
      {text}
    </div>
  );
}

function LongTag({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="px-4 py-2 rounded-full border border-gray-200 text-gray-700 text-[13px] flex items-center gap-2 w-max">
      <span className="text-blue-500">{icon}</span>
      {text}
    </div>
  );
}

function UserIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );
}

function PlaneIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.6L3 8l6 5v6l-1 2v1h6l2-1 4-2.8"></path>
    </svg>
  );
}

function ClockIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );
}
