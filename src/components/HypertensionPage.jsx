import { useState } from 'react'
import { hypertensionInfo, getRiskLevel } from '../data/hypertension'
import './HypertensionPage.css'

export default function HypertensionPage({ onNavigate }) {
  const [section, setSection] = useState('overview')

  const sections = [
    { key: 'overview', label: '概述' },
    { key: 'stages', label: '血压分级' },
    { key: 'risks', label: '危险因素' },
    { key: 'symptoms', label: '症状识别' },
    { key: 'complications', label: '并发症' },
    { key: 'prevention', label: '预防措施' }
  ]

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => onNavigate('home')}>← 返回首页</button>
      <h1 className="page-title">❤️ 高血压预防指南</h1>
      <p className="page-subtitle">了解高血压，远离"无声的杀手"</p>

      <div className="tab-bar">
        {sections.map(s => (
          <button key={s.key} className={`tab ${section === s.key ? 'active' : ''}`} onClick={() => setSection(s.key)}>
            {s.label}
          </button>
        ))}
      </div>

      {section === 'overview' && (
        <div>
          <div className="overview-card">
            <h3>{hypertensionInfo.overview.title}</h3>
            <p>{hypertensionInfo.overview.content}</p>
            <div className="stat-row">
              {hypertensionInfo.overview.stats.map((s, i) => (
                <div key={i} className="stat-item">
                  <div className="stat-value">{s.split(/[约亿人]/)[0] || s}</div>
                  <div className="stat-label">{s}</div>
                </div>
              ))}
            </div>
          </div>
          <h3 className="section-title">高血压类型</h3>
          <div className="card-grid">
            {hypertensionInfo.types.map((t, i) => (
              <div key={i} className="card">
                <h4>{t.name}</h4>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'stages' && (
        <div>
          <h3 className="section-title">血压水平分级</h3>
          <table className="stage-table">
            <thead>
              <tr>
                <th>分类</th>
                <th>收缩压(mmHg)</th>
                <th>舒张压(mmHg)</th>
                <th>建议</th>
              </tr>
            </thead>
            <tbody>
              {hypertensionInfo.stages.map((s, i) => (
                <tr key={i} className={`stage-row stage-${i}`}>
                  <td><strong>{s.stage}</strong></td>
                  <td>{s.systolic}</td>
                  <td>{s.diastolic}</td>
                  <td>{s.advice}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="tip-box">
            <strong>💡 提示：</strong>即使没有症状，持续的高血压也在悄悄损害您的血管和器官。定期监测血压是早期发现的关键。
          </div>
        </div>
      )}

      {section === 'risks' && (
        <div>
          <h3 className="section-title">危险因素</h3>
          <div className="risk-grid">
            {hypertensionInfo.riskFactors.map((r, i) => (
              <div key={i} className={`risk-card risk-${r.level}`}>
                <div className="risk-header">
                  <span className="risk-name">{r.name}</span>
                  <span className={`risk-tag tag-${r.level}`}>{getRiskLevel(r.level)}</span>
                </div>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'symptoms' && (
        <div>
          <h3 className="section-title">常见症状</h3>
          <div className="warning-box">
            <strong>⚠️ 注意：</strong>高血压被称为"无声的杀手"，很多患者早期没有明显症状。即使没有不适，也应定期监测血压。
          </div>
          <div className="symptom-grid">
            {hypertensionInfo.symptoms.map((s, i) => (
              <div key={i} className="symptom-card">
                <h4>{s.name}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'complications' && (
        <div>
          <h3 className="section-title">高血压并发症</h3>
          <div className="danger-box">
            <strong>🚨 警告：</strong>长期未控制的高血压可导致多个器官严重损害，以下并发症均可致命或致残。
          </div>
          <div className="comp-list">
            {hypertensionInfo.complications.map((c, i) => (
              <div key={i} className="comp-item">
                <span className="comp-icon">⚠️</span>
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'prevention' && (
        <div>
          <h3 className="section-title">预防措施</h3>
          <div className="prevention-grid">
            {hypertensionInfo.prevention.map((p, i) => (
              <div key={i} className="prevention-card">
                <div className="prevention-num">{i + 1}</div>
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="success-box">
            <strong>✅ 记住：</strong>高血压是可以预防和控制的。通过健康的生活方式，您可以显著降低患病风险。
          </div>
        </div>
      )}
    </div>
  )
}
