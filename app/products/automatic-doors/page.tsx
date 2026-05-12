import ProductDetailPage from "@/components/ProductDetailPage";

export default function AutomaticDoorsPage() {
  return (
    <ProductDetailPage
      badge="自动门系统"
      title="智能自动门系统"
      subtitle="Automatic Door Systems — Safety, Efficiency & Style"
      description="CROWN 皇冠自动门系统采用先进的感应技术与精密驱动机构，为商业楼宇、医疗机构、酒店及工业厂房提供安全、高效、美观的出入口解决方案，全系产品符合欧盟 EN16005 安全标准。"
      heroColor="linear-gradient(135deg, #0d1836 0%, #1a2b5e 50%, #1e3a8a 100%)"
      icon="🚪"
      features={[
        { title: "微波/红外感应", desc: "双重感应技术，精准检测人员进出，响应时间 ≤ 0.3 秒，避免误触发。" },
        { title: "防夹安全保护", desc: "内置压力传感器与光幕系统，确保人员安全，符合 EN16005 安全认证标准。" },
        { title: "超静音驱动", desc: "高精度齿轮减速电机，运行噪音 ≤ 45dB，适用于医院、酒店等安静场所。" },
        { title: "多种开门模式", desc: "支持自动、手动、常开、常闭、紧急逃生等多种模式，满足不同场景需求。" },
        { title: "防撬报警联动", desc: "内置防撬传感器，可与楼宇安防系统集成联动，提升整体安全性。" },
        { title: "断电应急开门", desc: "配备 UPS 备用电源模块，停电后可持续工作，确保紧急情况通道畅通。" },
      ]}
      specs={[
        { label: "门扇宽度", value: "600–1500 mm（单扇）" },
        { label: "门扇高度", value: "2000–3500 mm" },
        { label: "开门速度", value: "250–700 mm/s（可调）" },
        { label: "承重能力", value: "单扇最大 120 kg" },
        { label: "运行噪音", value: "≤ 45 dB" },
        { label: "工作温度", value: "-20°C ~ +60°C" },
        { label: "防护等级", value: "IP44（室外型 IP54）" },
        { label: "安全认证", value: "EN16005 / CE / ISO 9001" },
      ]}
      applications={["商业综合体", "医院 / 诊所", "酒店大堂", "写字楼", "工业厂房", "超市 / 零售", "机场 / 地铁", "政府机构"]}
      benefits={[
        "提升建筑入口形象，增强品牌专业感",
        "减少空调能耗，有效控制室内温度",
        "方便行动不便人士及物品推车通行",
        "减少人工操作，降低人力成本",
        "提高人员通行效率，避免拥堵",
      ]}
    />
  );
}
