import './Header.css'

const navItems = [
  { key: 'home', label: '首页', icon: '🏠' },
  { key: 'hypertension', label: '高血压', icon: '❤️' },
  { key: 'stroke', label: '脑中风', icon: '🧠' },
  { key: 'aneurysm', label: '脑血管瘤', icon: '🔬' },
  { key: 'prevention', label: '预防指南', icon: '🛡️' },
  { key: 'emergency', label: '急救知识', icon: '🚑' }
]

export default function Header({ currentPage, onNavigate }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo" onClick={() => onNavigate('home')}>
          <span className="logo-icon">💚</span>
          <span className="logo-text">健康守护</span>
        </div>
        <nav className="nav">
          {navItems.map(item => (
            <button
              key={item.key}
              className={`nav-item ${currentPage === item.key ? 'active' : ''}`}
              onClick={() => onNavigate(item.key)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
