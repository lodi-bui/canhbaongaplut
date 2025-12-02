import React, { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMenuOpen(false);
    }
  };

  return (
    <div className="app">
      {/* Background waves */}
      <div className="bg-waves" />

      {/* Navbar */}
      <header className="navbar">
        <div className="navbar-logo" onClick={() => handleScrollTo("hero")}>
          <span className="logo-icon">🌧️</span>
          <span className="logo-text">FloodWatch</span>
        </div>

        <nav className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <button onClick={() => handleScrollTo("goals")}>Mục tiêu</button>
          <button onClick={() => handleScrollTo("solution")}>Giải pháp</button>
          <button onClick={() => handleScrollTo("report-form")}>Báo cáo</button>
          <button onClick={() => handleScrollTo("map")}>Bản đồ</button>
        </nav>

        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      {/* Hero */}
      <section id="hero" className="hero section">
        <div className="hero-content">
          <h1>
            Hệ thống theo dõi <span className="highlight">ngập lụt</span> khu
            vực trường học
          </h1>
          <p>
            Cập nhật nhanh tình hình ngập, hỗ trợ phụ huynh chọn tuyến đường
            an toàn và thu thập dữ liệu số cho UBND phường.
          </p>

          <div className="hero-actions">
            <button
              className="btn primary"
              onClick={() => handleScrollTo("report-form")}
            >
              Gửi báo cáo ngập
            </button>
            <button
              className="btn ghost"
              onClick={() => handleScrollTo("map")}
            >
              Xem bản đồ ngập
            </button>
          </div>

          <div className="hero-badges">
            <div className="badge">
              ⏱️ Cập nhật theo thời gian thực
            </div>
            <div className="badge">
              🛣️ Gợi ý tuyến đường an toàn
            </div>
            <div className="badge">
              🏛️ Dữ liệu cho UBND phường
            </div>
          </div>
        </div>

        <div className="hero-card">
          <div className="hero-card-header">
            <span className="pill danger">Cảnh báo</span>
            <span className="pill subtle">Xuân Hương – Đà Lạt</span>
          </div>
          <div className="hero-card-body">
            <h2>Mức ngập hiện tại</h2>
            <div className="level-indicator">
              <span className="level-dot level-red" />
              <span className="level-dot level-yellow" />
              <span className="level-dot level-green" />
            </div>
            <p className="hero-card-text">
              Vui lòng kiểm tra bản đồ và báo cáo nhanh nếu bạn phát hiện điểm
              ngập mới trên tuyến đường đến trường.
            </p>
            <div className="hero-mini-stats">
              <div>
                <span className="stat-label">Điểm ngập</span>
                <span className="stat-value">12</span>
              </div>
              <div>
                <span className="stat-label">Báo cáo hôm nay</span>
                <span className="stat-value">5</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Goals */}
      <section id="goals" className="section goals">
        <h2>Mục tiêu của hệ thống</h2>
        <p className="section-subtitle">
          4 mục tiêu chính để bảo vệ an toàn cho học sinh, phụ huynh và cộng
          đồng.
        </p>

        <div className="goals-grid">
          <GoalCard
            icon="📡"
            title="Thông tin nhanh – chính xác"
            text="Cung cấp kênh thông tin cập nhật liên tục về tình hình ngập lụt quanh trường và khu dân cư."
          />
          <GoalCard
            icon="🛣️"
            title="Chọn tuyến đường an toàn"
            text="Giúp phụ huynh dễ dàng xem khu vực nào đang ngập để tránh và chọn lộ trình phù hợp."
          />
          <GoalCard
            icon="📊"
            title="Dữ liệu cho UBND phường"
            text="Thu thập dữ liệu vị trí, mức độ và tần suất ngập để đề xuất cải thiện hạ tầng thoát nước."
          />
          <GoalCard
            icon="💻"
            title="Thúc đẩy chuyển đổi số"
            text="Ứng dụng công cụ số đơn giản, dễ triển khai để xây dựng thói quen báo cáo và tra cứu online."
          />
        </div>
      </section>

      {/* Solution overview */}
      <section id="solution" className="section solution">
        <h2>Ba thành phần của giải pháp</h2>
        <p className="section-subtitle">
          Kết hợp biểu mẫu số, bản đồ số và mã QR để tạo thành hệ sinh thái
          đơn giản nhưng hiệu quả.
        </p>

        <div className="steps-timeline">
          <SolutionStep
            number="01"
            title="Biểu mẫu số báo cáo điểm ngập"
            pill="Google Form"
            text={[
              "Người dân, phụ huynh, giáo viên gửi báo cáo khi phát hiện ngập.",
              "Thông tin bao gồm: vị trí, mức ngập, thời gian, hình ảnh minh họa.",
              "Dữ liệu được cập nhật ngay khi gửi – phục vụ cảnh báo nhanh."
            ]}
          />
          <SolutionStep
            number="02"
            title="Bản đồ số điểm ngập"
            pill="Google My Maps"
            text={[
              "Tự động tổng hợp dữ liệu từ Google Form lên bản đồ.",
              "Thể hiện bằng màu: đỏ (ngập nặng), vàng (trung bình), xanh (an toàn).",
              "Phụ huynh có thể mở trên điện thoại để xem nhanh trước khi đưa trẻ đến trường."
            ]}
          />
          <SolutionStep
            number="03"
            title="Mã QR kết nối hệ thống"
            pill="QR Code"
            text={[
              "Mã QR đặt tại cổng trường, bảng tin tổ dân phố, lớp học.",
              "Quét QR để xem bản đồ và mở Form báo cáo ngay trên điện thoại.",
              "Không cần cài app, chỉ cần camera điện thoại là sử dụng được."
            ]}
          />
        </div>
      </section>

      {/* Report form section */}
      <section id="report-form" className="section form-section">
        <div className="section-header-row">
          <div>
            <h2>Gửi báo cáo điểm ngập</h2>
            <p className="section-subtitle left">
              Biểu mẫu số giúp thu thập dữ liệu từ cộng đồng một cách nhanh
              chóng và có cấu trúc.
            </p>
          </div>
          <div className="section-cta">
            <span className="hint-text">
              👉 Dán link Google Form thật của bạn vào nút bên dưới.
            </span>
          </div>
        </div>

        <div className="form-layout">
          <div className="form-info-card">
            <h3>Thông tin cần báo cáo</h3>
            <ul>
              <li>📍 Vị trí (đường, số nhà, khu vực)</li>
              <li>📏 Mức ngập (ngập bánh xe, nửa bánh xe, trên đầu gối...)</li>
              <li>⏰ Thời gian ghi nhận</li>
              <li>📷 Hình ảnh (nếu có)</li>
            </ul>
            <p className="tip">
              Hãy ghi rõ mô tả để dữ liệu có giá trị hơn cho cộng đồng và UBND
              phường.
            </p>
          </div>

          <div className="form-frame-card">
            <div className="fake-frame">
              <p className="fake-frame-title">Biểu mẫu Google Form</p>
              <p className="fake-frame-desc">
                Bấm vào nút bên dưới để mở biểu mẫu báo cáo điểm ngập.
              </p>
             <a
  className="btn small primary"
  href="https://forms.gle/bLGfcxLC8i67Ezuz7"
  target="_blank"
  rel="noopener noreferrer"
>
  Mở Google Form báo cáo điểm ngập
</a>

              <p className="fake-frame-note">
                
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map section */}
      <section id="map" className="section map-section">
        <div className="section-header-row">
          <div>
            <h2>Bản đồ số điểm ngập</h2>
            <p className="section-subtitle left">
              Bản đồ tổng hợp tất cả báo cáo từ cộng đồng, hiển thị trực quan
              bằng màu sắc.
            </p>
          </div>
          <div className="legend">
            <span>
              <span className="legend-dot red" /> Ngập nặng
            </span>
            <span>
              <span className="legend-dot yellow" /> Ngập trung bình
            </span>
            <span>
              <span className="legend-dot green" /> An toàn
            </span>
          </div>
        </div>

        <div className="map-layout">
          <div className="map-frame">
            <p className="fake-frame-title">Google My Maps</p>
            <p className="fake-frame-desc">
              Tại đây là bản đồ mẫu. Bấm nút bên dưới để mở bản đồ ngập
              thực tế.
            </p>
            <a
  className="btn small ghost"
  href="https://www.google.com/maps/d/embed?mid=1LOba09IfFpq00rdAC7s9I32Wi0WAGGQ&ehbc=2E312F"  // dán link My Maps vào đây
  target="_blank"
  rel="noopener noreferrer"
>
  Mở bản đồ
</a>

            <p className="fake-frame-note">
              Thay link trong code bằng link Google My Maps thực tế.
            </p>
          </div>

          <div className="map-right">
            <h3>Ứng dụng trên điện thoại</h3>
            <p>
              Phụ huynh và người dân chỉ cần quét mã QR tại cổng trường hoặc
              bảng tin tổ dân phố để:
            </p>
            <ul>
              <li>Xem bản đồ ngập mới nhất.</li>
              <li>Kiểm tra tuyến đường đến trường có an toàn không.</li>
              <li>Gửi báo cáo khi phát hiện ngập mới.</li>
            </ul>

            <div className="qr-card">
             <div className="qr-placeholder">
  <img
    src="/qr-form.png"
    alt="QR truy cập Google Form báo cáo ngập"
    style={{ width: "100%", height: "100%", objectFit: "contain" }}
  />
</div>

              <div className="qr-text">
                <h4>Mã QR kết nối hệ thống</h4>
                <p>
                  Quét mã QR để mở biểu mẫu báo cáo và bản đồ ngập trên điện
                  thoại.
                </p>
                <ul>
                  <li>Cổng trường mầm non/ tiểu học.</li>
                  <li>Bảng tin tổ dân phố, khu dân cư.</li>
                  <li>Phòng giáo viên, lớp học.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          🌧️ Hệ thống cảnh báo & bản đồ ngập lụt –{" "}
          <span className="highlight">Tác giả: Hồ Thị Thanh Thu - Giáo viên Trường Mầm non 1</span>
        </p>
        <p className="footer-sub">
          
        </p>
      </footer>
    </div>
  );
}

function GoalCard({ icon, title, text }) {
  return (
    <div className="goal-card">
      <div className="goal-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function SolutionStep({ number, pill, title, text }) {
  return (
    <div className="solution-step">
      <div className="step-left">
        <span className="step-number">{number}</span>
        <span className="step-pill">{pill}</span>
      </div>
      <div className="step-right">
        <h3>{title}</h3>
        <ul>
          {text.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
