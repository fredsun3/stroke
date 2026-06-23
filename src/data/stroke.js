// 脑中风详细知识数据
export const strokeInfo = {
  overview: {
    title: '什么是脑中风',
    content: '脑中风（Stroke），医学上称为脑卒中，是由于脑部血管突然破裂或因血管阻塞导致血液不能流入大脑而引起脑组织损伤的疾病。中风是一种急性脑血管疾病，具有发病率高、死亡率高、致残率高和复发率高的特点，是中国成年人致死和致残的首要原因。',
    stats: [
      '中国每年新发脑卒中约240万例',
      '每年因脑卒中死亡约154万人',
      '存活患者中约75%遗留残疾',
      '发病后3小时内治疗可显著改善预后'
    ]
  },
  types: [
    {
      name: '缺血性脑卒中',
      percent: '约80%',
      desc: '由脑血管阻塞导致，包括脑梗死和脑栓塞。血栓在脑内动脉形成或从身体其他部位（如心脏）脱落的栓子堵塞脑血管。',
      subtypes: ['动脉粥样硬化性脑梗死', '心源性脑栓塞', '腔隙性脑梗死', '不明原因性脑梗死']
    },
    {
      name: '出血性脑卒中',
      percent: '约20%',
      desc: '由脑血管破裂导致，包括脑出血和蛛网膜下腔出血。血压控制不良是最常见的出血原因。',
      subtypes: ['高血压性脑出血', '蛛网膜下腔出血', '脑血管畸形破裂', '脑淀粉样血管病']
    }
  ],
  riskFactors: [
    { name: '高血压', level: 'critical', desc: '是脑中风最重要的危险因素，高血压患者中风风险是正常人的4-6倍' },
    { name: '糖尿病', level: 'high', desc: '糖尿病使中风风险增加2-3倍，且预后更差' },
    { name: '心房颤动', level: 'high', desc: '房颤患者中风风险增加5倍，是心源性脑栓塞的主要原因' },
    { name: '高脂血症', level: 'high', desc: '总胆固醇每升高1mmol/L，缺血性中风风险增加25%' },
    { name: '吸烟', level: 'high', desc: '吸烟者中风风险是不吸烟者的2-4倍，戒烟后风险逐步降低' },
    { name: '肥胖', level: 'medium', desc: '腹型肥胖（中心性肥胖）与中风风险密切相关' },
    { name: '缺乏运动', level: 'medium', desc: '适量运动可降低中风风险25-30%' },
    { name: '酗酒', level: 'medium', desc: '大量饮酒可使中风风险增加2-3倍' },
    { name: '颈动脉狭窄', level: 'high', desc: '颈动脉狭窄超过70%时，中风风险显著增高' },
    { name: '既往中风/TIA', level: 'critical', desc: '有过中风或短暂性脑缺血发作者，复发风险极高' }
  ],
  warningSigns: [
    { sign: '面部下垂', en: 'Face drooping', desc: '一侧面部麻木或下垂，微笑时面部不对称', icon: '😐' },
    { sign: '手臂无力', en: 'Arm weakness', desc: '一侧手臂或腿部突然无力、麻木，无法抬举', icon: '💪' },
    { sign: '言语困难', en: 'Speech difficulty', desc: '说话含糊不清，无法理解他人言语', icon: '🗣️' },
    { sign: '突发头痛', en: 'Sudden headache', desc: '突然剧烈头痛，如"一生中最严重的头痛"', icon: '🤕' },
    { sign: '视力障碍', en: 'Vision problems', desc: '突然一只或两只眼睛看不清、发黑或重影', icon: '👁️' },
    { sign: '行走困难', en: 'Walking difficulty', desc: '突然头晕、失去平衡或行走困难', icon: '🚶' }
  ],
  fastMethod: {
    title: 'FAST识别法',
    steps: [
      { letter: 'F', en: 'Face', zh: '面部', action: '请患者微笑，观察面部是否对称' },
      { letter: 'A', en: 'Arm', zh: '手臂', action: '请患者举起双臂，观察是否有一侧下垂' },
      { letter: 'S', en: 'Speech', zh: '言语', action: '请患者重复一句话，观察言语是否清晰' },
      { letter: 'T', en: 'Time', zh: '时间', action: '发现以上任何症状，立即拨打120急救电话' }
    ]
  },
  prevention: [
    { title: '控制血压', detail: '将血压控制在140/90mmHg以下，糖尿病患者控制在130/80以下，定期监测' },
    { title: '抗凝/抗血小板', detail: '房颤患者遵医嘱使用抗凝药物，高危人群使用阿司匹林等抗血小板药物' },
    { title: '控制血糖', detail: '糖尿病患者严格控制血糖，糖化血红蛋白控制在7%以下' },
    { title: '调脂治疗', detail: '高血脂患者使用他汀类药物，将LDL-C控制在目标值以下' },
    { title: '健康饮食', detail: '地中海饮食模式，多食蔬果、鱼类、全谷物，少食红肉和加工食品' },
    { title: '适量运动', detail: '每周至少5次，每次30分钟以上中等强度运动' },
    { title: '戒烟限酒', detail: '戒烟是降低中风风险最有效的措施之一，限制饮酒量' },
    { title: '定期体检', detail: '40岁以上人群定期检查颈动脉超声、心电图、血脂、血糖等' }
  ],
  goldenHours: {
    title: '黄金救治时间',
    content: '脑中风发病后，时间就是大脑。每延误1分钟，就有190万个脑细胞死亡。',
    timeline: [
      { time: '0-3小时', action: '溶栓治疗黄金窗口期，使用rt-PA静脉溶栓效果最佳' },
      { time: '3-6小时', action: '部分患者仍可溶栓或进行机械取栓' },
      { time: '6-24小时', action: '机械取栓窗口期（需影像学评估）' },
      { time: '>24小时', action: '以保守治疗和康复为主，预后可能较差' }
    ]
  }
}

export function getStrokeRiskColor(level) {
  const map = { critical: '#c62828', high: '#ef6c00', medium: '#f9a825', low: '#2e7d32' }
  return map[level] || '#546e7a'
}
