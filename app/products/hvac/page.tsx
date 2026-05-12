import ProductDetailPage from "@/components/ProductDetailPage";

export default function HVACPage() {
  return (
    <ProductDetailPage
      badge="HVAC暖通系统"
      title="净化暖通空调系统"
      subtitle="HVAC Clean Air Systems — Precision Environment Control"
      description="CROWN 皇冠 HVAC 系统专为洁净室、手术室、实验室等受控环境设计，提供高效净化空调、通风及排风解决方案，精确控制洁净区域的温湿度与粒子浓度，满足 GMP 及 ISO 标准要求。"
      heroColor="linear-gradient(135deg, #061030 0%, #1565c0 50%, #1976d2 100%)"
      icon="❄️"
      features={[
        { title: "多级过滤系统", desc: "初效、中效、高效三级过滤，系统末端配置 HEPA/ULPA 过滤器，净化效率极高。" },
        { title: "新风热回收", desc: "全热交换器回收排风能量，最高回收效率 80%，大幅降低运营能耗。" },
        { title: "精密温湿控制", desc: "变频控制压缩机与加湿系统，温控 ±0.5°C，湿控 ±3% RH。" },
        { title: "正/负压维持", desc: "精密压差控制系统，确保洁净区与非洁净区之间维持稳定压差，防止交叉污染。" },
        { title: "变频节能技术", desc: "所有风机及压缩机采用变频驱动，按需运行，节能降耗效果显著。" },
        { title: "智能联控系统", desc: "与 BMS/BAS 楼控系统无缝集成，远程监控，故障自动报警，运维便捷。" },
      ]}
      specs={[
        { label: "适用洁净级别", value: "ISO Class 5 – 8" },
        { label: "温度控制精度", value: "±0.5°C" },
        { label: "湿度控制精度", value: "±3% RH" },
        { label: "过滤等级", value: "G4 + F8 + H14（ULPA）" },
        { label: "新风比例", value: "10–30%（可调）" },
        { label: "系统噪声", value: "≤ 55 dB(A)" },
        { label: "制冷剂", value: "R410A / R32（环保型）" },
        { label: "认证标准", value: "ASHRAE / EN 13779 / ISO 16890" },
      ]}
      applications={["洁净室 / 无菌室", "ICU / 手术室", "制药厂房", "生物安全实验室", "电子厂净化车间", "食品加工车间", "博物馆文物库", "数据中心机房"]}
      benefits={[
        "精确环境控制，保障工艺稳定性",
        "节能设计，降低长期运营电费支出",
        "过滤系统延长更换周期，减少维护成本",
        "符合 GMP 洁净区环境标准要求",
        "智能化控制，便于运维管理",
      ]}
    />
  );
}
