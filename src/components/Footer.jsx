import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-section">
          <h4>健康守护</h4>
          <p>提供专业的健康知识科普，帮助您预防高血压、脑中风、脑血管瘤等常见疾病。</p>
        </div>
        <div className="footer-section">
          <h4>紧急电话</h4>
          <p>🚑 急救：120</p>
          <p>🚓 报警：110</p>
          <p>📞 卫生热线：12320</p>
        </div>
        <div className="footer-section">
          <h4>免责声明</h4>
          <p>本站内容仅供参考，不构成医疗建议。如有健康问题，请咨询专业医生。</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 健康守护 | 知识科普平台 | 关爱健康 预防为先</p>
      </div>
    </footer>
  )
}
