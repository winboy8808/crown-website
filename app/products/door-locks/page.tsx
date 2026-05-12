import ProductDetailPage from "@/components/ProductDetailPage";

export default function DoorLocksPage() {
  return (
    <ProductDetailPage
      badge="智能门锁系统"
      title="智能门禁与门锁系统"
      subtitle="Smart Lock & Access Control — Secure, Connected, Intelligent"
      description="CROWN 皇冠智能门锁系统融合人脸识别、指纹、虹膜、IC卡、密码及远程APP等多种认证方式，配合云端管理平台，为企业、工厂、医院及住宅提供安全可靠、便捷高效的门禁管理解决方案。"
      heroColor="linear-gradient(135deg, #0a1230 0%, #283593 50%, #3949ab 100%)"
      icon="🔐"
      features={[
        { title: "AI 人脸识别", desc: "百万人脸库 1:N 识别，识别速度 ≤ 0.3 秒，准确率 ≥ 99.7%，活体检测防照片攻击。" },
        { title: "多模式认证", desc: "支持人脸 + 指纹 + IC卡 + 密码 + 手机 NFC 等多种方式，支持双重认证模式。" },
        { title: "离线 & 在线双模", desc: "本地存储 5000 条权限数据，断网仍可正常使用；联网时实时同步云端数据。" },
        { title: "云端集中管理", desc: "Web 后台及手机 APP 集中管理所有门点，授权、查询、报警一键操作。" },
        { title: "完整访问日志", desc: "所有开门事件实时记录，支持按时间、人员、门点多维度查询导出，可追溯审计。" },
        { title: "告警联动集成", desc: "异常闯入、超时未关门自动报警，可联动视频监控、警报器及消防系统。" },
      ]}
      specs={[
        { label: "人脸识别容量", value: "10,000 张（可扩展）" },
        { label: "指纹容量", value: "5,000 枚" },
        { label: "IC 卡容量", value: "50,000 张" },
        { label: "识别速度", value: "≤ 0.3 秒（人脸）" },
        { label: "识别准确率", value: "≥ 99.7%（人脸）" },
        { label: "门锁电压", value: "12V DC / 24V DC" },
        { label: "通信协议", value: "TCP/IP / RS-485 / Wiegand" },
        { label: "防护等级", value: "IP65（室外机)" },
      ]}
      applications={["工厂 / 仓库门禁", "办公室门禁管理", "医院药房管控", "洁净室出入管理", "住宅小区门禁", "数据中心机房", "政府机构办公", "酒店客房智能锁"]}
      benefits={[
        "杜绝证件借用，确保门禁系统可靠性",
        "免钥匙管理，降低物理钥匙管理成本",
        "完整访问记录，满足合规审计需求",
        "远程授权管理，降低人力运营成本",
        "灵活扩展，支持未来门点增加需求",
      ]}
    />
  );
}
