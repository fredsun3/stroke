import { useState } from 'react'
import { emergencyInfo } from '../data/emergency'
import './EmergencyPage.css'

export default function EmergencyPage({ onNavigate }) {
  const [section, setSection] = useState('hotlines')

  const sections = [
    { key: 'hotlines', label: '📞 急救电话' },
    { key: 'hbp', label: '❤️ 高血压急症' },
    { key: 'stroke', label: '🧠 中风急救' },
    { key: 'aneurysm', label: '🔬 动脉瘤破裂' },
    { key: 'monitoring', label: '📊 日常监测' }
  ]

  const data = emergencyInfo

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => onNavigate('home')}>← 返回首页</button>
      <h1 className="page-title">🚑 急救知识</h1>
      <p className="page-subtitle">掌握急救技能，关键时刻挽救生命</p>

      <div className="tab-bar">
        {sections.map(s => (
          <button key={s.key} className={`tab ${section === s.key ? 'active' : ''}`} onClick={() => setSection(s.key)}>
            {s.label}
          </button>
        ))}
      </div>

      {section === 'hotlines' && (
        <div>
          <div className="danger-box">
            <strong>🚨 紧急情况，请立即拨打急救电话！</strong>
          </div>
          <div className="hotline-grid">
            {data.hotlines.map((h, i) => (
              <div key={i} className="hotline-card">
                <div className="hotline-number">{h.number}</div>
                <h4>{h.name}</h4>
                <p>{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'hbp' && renderEmergencySection(data.hypertension_crisis)}
      {section === 'stroke' && renderEmergencySection(data.stroke_emergency)}
      {section === 'aneurysm' && renderEmergencySection(data.aneurysm_rupture)}

      {section === 'monitoring' && (
        <div>
          <h3 className="section-title">{data.dailyMonitoring.title}</h3>
          {data.dailyMonitoring.items.map((item, i) => (
            <div key={i} className="monitor-card">
              <div className="monitor-header">
                <h4>{item.name}</h4>
                <span className="monitor-freq">{item.frequency}</span>
              </div>
              <div className="monitor-row">
                <strong>方法：</strong>{item.method}
              </div>
              <div className="monitor-row">
                <strong>目标：</strong>{item.target}
              </div>
              <div className="monitor-row">
                <strong>记录：</strong>{item.record}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function renderEmergencySection(section) {
  return (
    <div>
      <h3 className="section-title">{section.title}</h3>

      <h4 className="sub-title danger-title">⚠️ 识别信号</h4>
      <div className="signs-list">
        {section.signs.map((s, i) => (
          <div key={i} className="sign-item">
            <span className="sign-bullet">⚠️</span>
            <span>{s}</span>
          </div>
        ))}
      </div>

      <h4 className="sub-title action-title">✅ 正确做法</h4>
      <div className="action-list">
        {section.actions.map((a, i) => (
          <div key={i} className="action-item">
            <span className="action-num">{i + 1}</span>
            <span>{a}</span>
          </div>
        ))}
      </div>

      <h4 className="sub-title forbid-title">❌ 禁忌事项</h4>
      <div className="forbid-list">
        {section.donots.map((d, i) => (
          <div key={i} className="forbid-item">
            <span className="forbid-icon">❌</span>
            <span>{d}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
