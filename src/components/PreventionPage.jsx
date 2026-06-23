import { useState } from 'react'
import { preventionInfo } from '../data/prevention'
import './PreventionPage.css'

export default function PreventionPage({ onNavigate }) {
  const [section, setSection] = useState('diet')

  const sections = [
    { key: 'diet', label: '🥗 科学饮食', icon: '🥗' },
    { key: 'exercise', label: '🏃 运动指南', icon: '🏃' },
    { key: 'lifestyle', label: '🌿 生活方式', icon: '🌿' },
    { key: 'tcm', label: '🏥 中医养生', icon: '🏥' }
  ]

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => onNavigate('home')}>← 返回首页</button>
      <h1 className="page-title">🛡️ 综合预防指南</h1>
      <p className="page-subtitle">科学饮食、合理运动、健康生活，远离心脑血管疾病</p>

      <div className="tab-bar">
        {sections.map(s => (
          <button key={s.key} className={`tab ${section === s.key ? 'active' : ''}`} onClick={() => setSection(s.key)}>
            {s.label}
          </button>
        ))}
      </div>

      {section === 'diet' && (
        <div>
          <h3 className="section-title">饮食原则</h3>
          <div className="principle-grid">
            {preventionInfo.diet.principles.map((p, i) => (
              <div key={i} className="principle-card">
                <h4>{p.name}</h4>
                <div className="principle-target">{p.target}</div>
                <ul>
                  {p.tips.map((t, j) => <li key={j}>{t}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <h3 className="section-title">推荐食物</h3>
          <div className="food-grid">
            {preventionInfo.diet.recommended.map((f, i) => (
              <div key={i} className="food-card">
                <h4>{f.category}</h4>
                <p>{f.items}</p>
              </div>
            ))}
          </div>

          <h3 className="section-title">应避免的食物</h3>
          <div className="avoid-list">
            {preventionInfo.diet.avoid.map((a, i) => (
              <div key={i} className="avoid-item">
                <span className="avoid-icon">❌</span>
                <span>{a}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'exercise' && (
        <div>
          <h3 className="section-title">运动原则</h3>
          <div className="tip-box">
            <ul>
              {preventionInfo.exercise.principles.map((p, i) => <li key={i}><strong>{p}</strong></li>)}
            </ul>
          </div>

          <h3 className="section-title">推荐运动</h3>
          <div className="exercise-grid">
            {preventionInfo.exercise.recommended.map((e, i) => (
              <div key={i} className="exercise-card">
                <div className="exercise-header">
                  <h4>{e.name}</h4>
                  <span className={`intensity-tag intensity-${e.intensity}`}>{e.intensity}强度</span>
                </div>
                <div className="exercise-info">
                  <span>⏱️ {e.duration}</span>
                  <span>📅 {e.frequency}</span>
                </div>
                <p>{e.benefit}</p>
              </div>
            ))}
          </div>

          <h3 className="section-title">⚠️ 运动注意事项</h3>
          <div className="warning-box">
            <ul>
              {preventionInfo.exercise.warnings.map((w, i) => <li key={i}>{w}</li>)}
            </ul>
          </div>
        </div>
      )}

      {section === 'lifestyle' && (
        <div>
          <h3 className="section-title">健康生活方式</h3>
          <div className="habit-grid">
            {preventionInfo.lifestyle.habits.map((h, i) => (
              <div key={i} className="habit-card">
                <h4>{h.category}</h4>
                <ul>
                  {h.advice.map((a, j) => <li key={j}>{a}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'tcm' && (
        <div>
          <h3 className="section-title">穴位按摩</h3>
          <div className="acupoint-grid">
            {preventionInfo.tcm.methods[0].points.map((p, i) => (
              <div key={i} className="acupoint-card">
                <h4>{p.name}</h4>
                <div className="acupoint-location">📍 {p.location}</div>
                <p>功效：{p.effect}</p>
              </div>
            ))}
          </div>

          <h3 className="section-title">食疗方</h3>
          <div className="recipe-grid">
            {preventionInfo.tcm.methods[1].recipes.map((r, i) => (
              <div key={i} className="recipe-card">
                <h4>{r.name}</h4>
                <p>功效：{r.effect}</p>
              </div>
            ))}
          </div>

          <div className="tip-box">
            <strong>💡 提示：</strong>中医养生方法可以作为辅助手段，但不能替代正规医学治疗。如有不适请及时就医。
          </div>
        </div>
      )}
    </div>
  )
}
