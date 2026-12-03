export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__bottom" style={{ borderTop: 0, paddingTop: 0 }}>
        <span className="u-mono">视频拍摄剪辑师 / AIGC 广告创作者 · {new Date().getFullYear()}</span>
        <span className="u-mono">策划 → 拍摄 → AIGC → 成片</span>
      </div>
    </footer>
  );
}
