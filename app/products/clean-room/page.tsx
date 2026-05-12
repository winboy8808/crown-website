import ProductDetailPage from "@/components/ProductDetailPage";

export default function CleanRoomPage() {
  return (
    <ProductDetailPage
      badge="洁净室工程"
      title="专业洁净室工程"
      subtitle="Clean Room Engineering — GMP Certified Solutions"
      description="CROWN 皇冠提供 ISO Class 5–8 洁净室交钥匙工程，涵盖设计、施工、调试、验收全流程，广泛服务于制药、半导体、医疗器械、食品饮料及科研实验室等行业，确保符合 GMP、FDA 及地方法规要求。"
      heroColor="linear-gradient(135deg, #062040 0%, #0d47a1 50%, #1565c0 100%)"
      icon="🏭"
      features={[
        { title: "全流程交钥匙", desc: "从工艺设计、围护结构、洁净空调到电气控制，提供一站式完整解决方案。" },
        { title: "GMP / FDA 合规", desc: "严格按照 GMP 规范及 ISO 14644 标准设计施工，验收文件完整，审计无忧。" },
        { title: "高效净化系统", desc: "HEPA/ULPA 过滤系统，捕捉效率 ≥ 99.995%，有效去除 0.3μm 级别微粒。" },
        { title: "精密环境控制", desc: "温度 ±1°C、湿度 ±5% RH 精密控制，关键参数实时监控与报警。" },
        { title: "密封围护结构", desc: "彩钢夹芯板或实验室级密封墙板，无尘施工，气密性测试通过 EN ISO 9972。" },
        { title: "BMS 智能监控", desc: "楼控系统集成，压差、温湿度、粒子实时数据采集，自动生成合规报告。" },
      ]}
      specs={[
        { label: "洁净级别", value: "ISO Class 5 – 8 (GMP A-D级)" },
        { label: "温度范围", value: "18–26°C（±1°C）" },
        { label: "湿度范围", value: "30–60% RH（±5%）" },
        { label: "换气次数", value: "15–500 次/小时（按级别）" },
        { label: "过滤效率", value: "HEPA ≥ 99.97% @ 0.3μm" },
        { label: "压差控制", value: "10–15 Pa（相邻区间）" },
        { label: "材质标准", value: "50mm 夹芯彩钢板 / 环氧地坪" },
        { label: "认证体系", value: "ISO 14644 / GMP / FDA" },
      ]}
      applications={["制药厂 / 生物制药", "医疗器械制造", "半导体电子", "医院手术室", "科研实验室", "食品 / 饮料生产", "化妆品制造", "基因检测中心"]}
      benefits={[
        "满足 GMP 监管要求，顺利通过政府审计",
        "降低产品污染风险，提升良品率",
        "能源管理优化，相比传统方案节能 20%+",
        "全程文件化管理，质量可追溯",
        "交钥匙服务减少项目协调成本",
      ]}
    />
  );
}
