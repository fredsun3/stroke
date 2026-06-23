import { useState } from 'react'
import { aneurysmInfo } from '../data/aneurysm'
import './AneurysmPage.css'

export default function AneurysmPage({ onNavigate }) {
  const [section, setSection] = useState('overview')

  const sections = [
    { key: 'overview', label: '概述' },
    { key: 'types', label: '类型与位置' },
    { key: 'risks', label: '危险因素' },
    { key: 'symptoms', label: '症状识别' },
    { key: 'treatment', label: '治疗方法' },
    { key: 'prevention', label: '预防措施' }
  ]

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => onNavigate('home')}>← 返回首页</button>
      <h1 className="page-title">🔬 脑血管瘤预防指南</h1>
      <p className="page-subtitle">颅内动脉瘤：了解风险，早期发现，科学预防</p>

      <div className="tab-bar">
        {sections.map(s => (
          <button key={s.key} className={`tab ${section === s.key ? 'active' : ''}`} onClick={() => setSection(s.key)}>
            {s.label}
          </button>
        ))}
      </div>

      {section === 'overview' && (
        <div>
          <div className="overview-card aneurysm-overview">
            <h3>{aneurysmInfo.overview.title}</h3>
            <p>{aneurysmInfo.overview.content}</p>
          </div>
          <div className="stat-grid">
            {aneurysmInfo.overview.stats.map((s, i) => (
              <div key={i} className="stat-card-purple">
                <span>{s}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'types' && (
        <div>
          <h3 className="section-title">动脉瘤类型</h3>
          <div className="card-grid">
            {aneurysmInfo.types.map((t, i) => (
              <div key={i} className="card aneurysm-type">
                <div className="type-header">
                  <h4>{t.name}</h4>
                  <span className="aneurysm-percent">{t.percent}</span>
                </div>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
          <h3 className="section-title">常见发病位置</h3>
          <div className="location-grid">
            {aneurysmInfo.locations.map((l, i) => (
              <div key={i} className="location-item">
                <div className="location-bar">
                  <div className="location-fill" style={{ width: l.percent }}></div>
                </div>
                <span className="location-name">{l.name}</span>
                <span className="location-percent">{l.percent}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'risks' && (
        <div>
          <h3 className="section-title">危险因素</h3>
          <div className="risk-grid">
            {aneurysmInfo.riskFactors.map((r, i) => (
              <div key={i} className={`risk-card risk-${r.level}`}>
                <div className="risk-header">
                  <span className="risk-name">{r.name}</span>
                  <span className={`risk-tag tag-${r.level}`}>
                    {r.level === 'high' ? '高风险' : '中风险'}
                  </span>
                </div>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'symptoms' && (
        <div>
          <h3 className="section-title">未破裂动脉瘤症状</h3>
          <div className="tip-box">
            大多数未破裂动脉瘤没有症状，常在体检中偶然发现。当动脉瘤增大压迫周围神经时可出现以下症状。
          </div>
          <div className="symptom-grid">
            {aneurysmInfo.symptoms.unruptured.map((s, i) => (
              <div key={i} className="symptom-card">
                <h4>{s.name}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>

          <h3 className="section-title">🚨 动脉瘤破裂症状（急症！）</h3>
          <div className="danger-box">
            <strong>动脉瘤破裂是致命的医疗急症！</strong>出现以下任何症状，立即拨打120急救电话！
          </div>
          <div className="ruptured-grid">
            {aneurysmInfo.symptoms.ruptured.map((s, i) => (
              <div key={i} className="ruptured-card">
                <span className="ruptured-icon">🚨</span>
                <div>
                  <strong>{s.name}</strong>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'treatment' && (
        <div>
          <h3 className="section-title">治疗方法</h3>
          {aneurysmInfo.treatment.map((t, i) => (
            <div key={i} className="treatment-card">
              <div className="treatment-header">
                <h4>{t.name}</h4>
                <span className="treatment-num">{i + 1}</span>
              </div>
              <p className="treatment-desc">{t.desc}</p>
              <div className="treatment-suitable">
                <strong>适用：</strong>{t.suitable}
              </div>
            </div>
          ))}
        </div>
      )}

      {section === 'prevention' && (
        <div>
          <h3 className="section-title">预防措施</h3>
          <div className="prevention-grid">
            {aneurysmInfo.prevention.map((p, i) => (
              <div key={i} className="prevention-card">
                <div className="prevention-num">{i + 1}</div>
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
