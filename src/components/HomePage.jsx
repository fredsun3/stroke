import './HomePage.css'

const diseaseCards = [
  {
    key: 'hypertension',
    icon: '❤️',
    title: '高血压',
    subtitle: 'Hypertension',
    desc: '被称为"无声的杀手"，中国约2.7亿人患病。了解血压管理、饮食控制、运动处方等预防知识。',
    color: '#c62828',
    stats: '2.7亿患者'
  },
  {
    key: 'stroke',
    icon: '🧠',
    title: '脑中风',
    subtitle: 'Stroke',
    desc: '中国成年人致死致残的首要原因。学习FAST识别法、黄金救治时间和日常预防措施。',
    color: '#1565c0',
    stats: '年发240万例'
  },
  {
    key: 'aneurysm',
    icon: '🔬',
    title: '脑血管瘤',
    subtitle: 'Cerebral Aneurysm',
    desc: '患病率约3.2%，破裂后死亡率高达40%。了解危险因素、早期症状和治疗选择。',
    color: '#6a1b9a',
    stats: '破裂死亡率40%'
  }
]

const quickTips = [
  { icon: '🧂', text: '每日食盐<5g', desc: '减少盐摄入可有效降低血压' },
  { icon: '🚶', text: '每天快走30分钟', desc: '规律运动降低中风风险25-30%' },
  { icon: '🚭', text: '彻底戒烟', desc: '戒烟是保护血管最有效的措施' },
  { icon: '📊', text: '定期测血压', desc: '35岁以上每年至少测量一次' },
  { icon: '🥗', text: '多吃蔬果', desc: '每天蔬菜500g、水果200-350g' },
  { icon: '😴', text: '保证7-8小时睡眠', desc: '充足睡眠保护心脑血管' }
]

export default function HomePage({ onNavigate }) {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>健康守护</h1>
          <h2>高血压 · 脑中风 · 脑血管瘤</h2>
          <p>预防知识科普平台</p>
          <p className="hero-desc">
            了解疾病知识，掌握预防方法，守护您和家人的健康
          </p>
          <button className="hero-btn" onClick={() => onNavigate('prevention')}>
            开始学习预防知识
          </button>
        </div>
      </section>

      <div className="page-container">
        <section className="section">
          <h2 className="section-title">常见疾病</h2>
          <div className="card-grid">
            {diseaseCards.map(card => (
              <div
                key={card.key}
                className="disease-card"
                onClick={() => onNavigate(card.key)}
              >
                <div className="disease-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p className="disease-subtitle">{card.subtitle}</p>
                <p className="disease-desc">{card.desc}</p>
                <span className="disease-stat" style={{ background: card.color }}>
                  {card.stats}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">每日健康小贴士</h2>
          <div className="tips-grid">
            {quickTips.map((tip, i) => (
              <div key={i} className="tip-card">
                <span className="tip-icon">{tip.icon}</span>
                <div>
                  <strong>{tip.text}</strong>
                  <p>{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="emergency-banner" onClick={() => onNavigate('emergency')}>
            <div className="emergency-icon">🚑</div>
            <div>
              <h3>急救知识</h3>
              <p>掌握急救技能，关键时刻救命 —— 点击学习高血压急症、脑中风、动脉瘤破裂的急救处理</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
