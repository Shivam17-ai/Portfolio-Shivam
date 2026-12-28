import './LoadingScreen.css'

export default function LoadingScreen({ progress }) {
  return (
    <div className="ls-wrap">
      <div className="ls-grid" />
      <div className="ls-scan" />
      <div className="ls-orb ls-orb-1" />
      <div className="ls-orb ls-orb-2" />

      <div className="ls-content">
        <div className="ls-logo">
          <span className="ls-bracket">&lt;</span>
          <span className="ls-letter">S</span>
          <span className="ls-bracket">/&gt;</span>
        </div>
        <p className="ls-name">SHIVAM</p>
        <p className="ls-role">Full Stack Developer</p>

        <div className="ls-bar-track">
          <div className="ls-bar-fill" style={{ width: `${progress}%` }} />
          <div className="ls-bar-glow" style={{ left: `${progress}%` }} />
        </div>

        <div className="ls-footer">
          <span className="ls-pct">{progress}%</span>
          <span className="ls-dots">
            <span /><span /><span />
          </span>
        </div>
      </div>

      <div className="ls-corner ls-tl" />
      <div className="ls-corner ls-tr" />
      <div className="ls-corner ls-bl" />
      <div className="ls-corner ls-br" />
    </div>
  )
}