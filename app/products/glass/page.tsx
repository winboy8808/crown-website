import ProductDetailPage from "@/components/ProductDetailPage";

export default function GlassPage() {
  return (
    <ProductDetailPage
      badge="玻璃工程"
      title="铝合金门窗 & 玻璃工程"
      subtitle="Glass & Aluminum Engineering — Modern Aesthetics Meets Function"
      description="CROWN 皇冠玻璃工程涵盖铝合金幕墙、玻璃隔断、门窗定制及阳光房工程，融合现代建筑美学与高性能材料，为商业楼宇、住宅及工厂提供兼具颜值与功能的建筑围护解决方案。"
      heroColor="linear-gradient(135deg, #0a1828 0%, #1976d2 50%, #2196f3 100%)"
      icon="🪟"
      features={[
        { title: "隔热断桥铝型材", desc: "PA66 尼龙隔热条断桥技术，导热系数 ≤ 1.4 W/(m²·K)，显著降低建筑能耗。" },
        { title: "Low-E 镀膜玻璃", desc: "低辐射节能玻璃，遮阳系数最低 0.25，有效阻挡红外线，降低空调负荷。" },
        { title: "多腔密封结构", desc: "三道密封设计，气密性达 4 级（600 Pa），水密性达 4 级（700 Pa）。" },
        { title: "钢化安全玻璃", desc: "全系标配 6+12A+6mm 钢化中空玻璃，抗冲击强度是普通玻璃的 5 倍。" },
        { title: "CNC 精密加工", desc: "数控铣型材，精度 ±0.1mm，现场组装误差控制在极小范围，确保美观。" },
        { title: "多色氧化表面", desc: "粉末喷涂 / 阳极氧化，提供银白、古铜、黑色、仿木纹等百余种表面处理。" },
      ]}
      specs={[
        { label: "型材壁厚", value: "≥ 1.4 mm（主要受力件 ≥ 1.8mm）" },
        { label: "玻璃配置", value: "6+12A+6mm 钢化中空（标准）" },
        { label: "隔热系数 U值", value: "≤ 1.8 W/(m²·K)" },
        { label: "隔声量", value: "Rw ≥ 35 dB（中空玻璃）" },
        { label: "气密性等级", value: "4 级（EN 12207）" },
        { label: "水密性等级", value: "4 级（EN 12208）" },
        { label: "表面处理", value: "粉末喷涂 / 阳极氧化 / 仿木纹" },
        { label: "认证标准", value: "EN 14351 / AS 2047" },
      ]}
      applications={["商业楼宇幕墙", "办公室玻璃隔断", "高档住宅门窗", "购物中心入口", "工厂厂房门窗", "阳光房 / 连廊", "酒店客房门窗", "医院洁净区隔断"]}
      benefits={[
        "节能降耗，降低建筑全生命周期能源成本",
        "隔声降噪，提升室内环境品质",
        "美化建筑外观，提升物业品质与价值",
        "定制设计，与建筑风格完美融合",
        "高强度安全玻璃，保障人员安全",
      ]}
    />
  );
}
