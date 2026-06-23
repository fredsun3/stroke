import { useState } from 'react'
import { strokeInfo, getStrokeRiskColor } from '../data/stroke'
import './StrokePage.css'

export default function StrokePage({ onNavigate }) {
  const [section, setSection] = useState('overview')

  const sections = [
    { key: 'overview', label: '概述' },
    { key: 'types', label: '类型' },
    { key: 'risks', label: '危险因素' },
    { key: 'fast', label: 'FAST识别' },
    { key: 'prevention', label: '预防措施' },
    { key: 'golden', label: '黄金时间' }
  ]

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => onNavigate('home')}>← 返回首页</button>
      <h1 className="page-title">🧠 脑中风预防指南</h1>
      <p className="page-subtitle">时间就是大脑，掌握急救知识，预防脑卒中</p>

      <div className="tab-bar">
        {sections.map(s => (
          <button key={s.key} className={`tab ${section === s.key ? 'active' : ''}`} onClick={() => setSection(s.key)}>
            {s.label}
          </button>
        ))}
      </div>

      {section === 'overview' && (
        <div>
          <div className="overview-card stroke-overview">
            <h3>{strokeInfo.overview.title}</h3>
            <p>{strokeInfo.overview.content}</p>
            <div className="stat-row">
              {strokeInfo.overview.stats.map((s, i) => (
                <div key={i} className="stat-item stroke-stat">
                  <div className="stat-label">{s}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {section === 'types' && (
        <div>
          <h3 className="section-title">脑中风类型</h3>
          {strokeInfo.types.map((t, i) => (
            <div key={i} className="stroke-type-card">
              <div className="type-header">
                <h4>{t.name}</h4>
                <span className="type-percent">{t.percent}</span>
              </div>
              <p>{t.desc}</p>
              <div className="subtype-list">
                {t.subtypes.map((st, j) => (
                  <span key={j} className="subtype-tag">{st}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {section === 'risks' && (
        <div>
          <h3 className="section-title">危险因素</h3>
          <div className="risk-grid">
            {strokeInfo.riskFactors.map((r, i) => (
              <div key={i} className="risk-card" style={{ borderLeftColor: getStrokeRiskColor(r.level) }}>
                <div className="risk-header">
                  <span className="risk-name">{r.name}</span>
                  <span className="risk-tag" style={{ background: getStrokeRiskColor(r.level) }}>
                    {r.level === 'critical' ? '极高' : r.level === 'high' ? '高' : '中'}
                  </span>
                </div>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'fast' && (
        <div>
          <h3 className="section-title">🆘 FAST识别法</h3>
          <div className="tip-box">
            <strong>FAST</strong> 是国际通用的中风快速识别方法。发现以下任何症状，立即拨打120！
          </div>
          <div className="fast-grid">
            {strokeInfo.fastMethod.steps.map((step, i) => (
              <div key={i} className="fast-card">
                <div className="fast-letter">{step.letter}</div>
                <div className="fast-info">
                  <strong>{step.en} - {step.zh}</strong>
                  <p>{step.action}</p>
                </div>
              </div>
            ))}
          </div>
          <h3 className="section-title">⚡ 其他警告信号</h3>
          <div className="warning-grid">
            {strokeInfo.warningSigns.map((w, i) => (
              <div key={i} className="warning-card">
                <span className="warning-icon">{w.icon}</span>
                <div>
                  <strong>{w.sign}</strong>
                  <p>{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'prevention' && (
        <div>
          <h3 className="section-title">预防措施</h3>
          <div className="prevention-grid">
            {strokeInfo.prevention.map((p, i) => (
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

      {section === 'golden' && (
        <div>
          <h3 className="section-title">⏰ 黄金救治时间</h3>
          <div className="danger-box">
            <strong>{strokeInfo.goldenHours.content}</strong>
          </div>
          <div className="timeline">
            {strokeInfo.goldenHours.timeline.map((t, i) => (
              <div key={i} className={`timeline-item timeline-${i}`}>
                <div className="timeline-time">{t.time}</div>
                <div className="timeline-action">{t.action}</div>
              </div>
            ))}
          </div>
          <div className="success-box">
            <strong>✅ 记住：</strong>发现中风症状，不要等待！每一分钟都有190万个脑细胞死亡。立即拨打120！
          </div>
        </div>
      )}
    </div>
  )
}
