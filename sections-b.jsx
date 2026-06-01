// sections-b.jsx — Method (axes), Receive, Journey, Pricing → window

function Method() {
  useReveal();
  return (
    <section className="band bg-paper" id="ban-do">
      <div className="wrap">
        <SectionHead center eyebrow="seven gentle axes"
        kicker="Bản đồ gu trà"
        title="Trong 7 ngày, bạn sẽ nhận ra mình hợp với trà như thế nào?"
        lead="Trà Nương không bắt đầu bằng câu hỏi “Bạn thích trà gì?”. Câu hỏi ấy đôi khi quá rộng. Thay vào đó, mình cùng bạn thong dong đi qua từng câu hỏi nho nhỏ trong một bối cảnh hơi to to, với Trà." />
        <Reveal className="axes" delay={1}>
          {AXES.map((a, i) =>
          <div className={`axis${a.synth ? " axis-synth" : ""}`} key={a.title}>
              <span className="num">{a.synth ? "✦" : "0" + (i + 1)}</span>
              <span className="ico"><Icon name={a.icon} size={34} /></span>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
            </div>
          )}
        </Reveal>
        <Reveal as="p" className="serif-quote center" delay={2} style={{ textAlign: "center", maxWidth: "34em", margin: "3rem auto 0", fontSize: "1.2rem" }}>
          Bạn không cần vội gọi tên Gu trà của mình. Chỉ cần chậm lại với từng chén trà.
          <br /><br />
          <em>Bởi, dành thời gian cho trà, đôi khi, là dành một khoảng nhỏ lắng nghe chính mình.</em>
        </Reveal>
      </div>
    </section>);
}

function Receive({ onCTA }) {
  useReveal();
  return (
    <section className="band" id="nhan-gi">
      <div className="wrap">
        <SectionHead eyebrow="gentle guidance, day by day"
        kicker="MỘT CHÚT DẪN DắT, MỖI NGÀY"
        title="Bạn sẽ có gì đi cùng?"
        lead="Không có tài liệu học thuật nặng nề hay slide bài giảng. Hành trình này mang lại sự đồng hành nhẹ nhàng, mộc mạc và chân thật nhất." />
        <div style={{ marginTop: "3rem" }}>
          <Reveal className="receive-list" style={{ maxWidth: "760px" }}>
            {RECEIVE.map((r) =>
            <div className="receive-item" key={r.title}>
                <span className="ico"><Icon name={r.icon} size={26} /></span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.desc}</p>
                </div>
              </div>
            )}
            <div style={{ paddingTop: ".4rem" }}>
              <Btn variant="ghost" onClick={onCTA}>Chọn gói Có Trà Đồng Hành <Icon name="arrow" size={18} className="arr" /></Btn>
            </div>
          </Reveal>
        </div>
      </div>
    </section>);

}

function Journey() {
  useReveal();
  return (
    <section className="band bg-mint" id="lo-trinh">
      <div className="wrap mid">
        <SectionHead center eyebrow="one unhurried week"
        kicker="Một khoảng nhỏ mỗi ngày để trở về với mình"
        title="Một tuần thong dong"
        lead="Khi không uống quá vội, bạn sẽ bắt đầu nhận ra: hương nào làm mình dễ chịu, vị nào khiến mình muốn quay lại, và chén trà nào thật sự hợp với nhịp sống của mình." />
        <div className="timeline">
          {JOURNEY.map((s, i) =>
          <Reveal className="tl-item" key={s.day} delay={Math.min(i % 4 + 1, 4)}>
              <span className="tl-node">{i + 1}</span>
              <div className="tl-head">
                <span className="tl-day" style={{ fontFamily: "Pacifico" }}>{s.day}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

function AboutLinh() {
  useReveal();
  return (
    <section className="band bg-paper" id="ve-linh">
      <div className="wrap mid">
        <div className="about-grid">
          <Reveal className="about-art">
            <div className="hero-halo" style={{ inset: "8% 8% auto 8%" }} />
            <img className="figure-art" src="assets/linh.png" alt="Tranh vẽ tay Lê Ngọc Linh — người sáng lập Trà Nương, áo đỏ, đeo kính" style={{ objectFit: "cover", width: "320px" }} />
          </Reveal>
          <div className="about-copy">
            <Reveal as="span" className="kicker" style={{ color: "var(--accent-ink)" }}></Reveal>
            <Reveal as="h2" delay={1} style={{ fontSize: "clamp(1.9rem,4vw,3rem)", lineHeight: 1.14, marginTop: ".9rem" }}>
              Người dẫn bạn trong hành trình này
            </Reveal>
            <Reveal delay={1} style={{ marginTop: "1.4rem", display: "grid", gap: "1.1rem" }}>
              <p className="dim" style={{ fontWeight: 300 }}>
                Hành trình này bạn sẽ đi cùng <strong style={{ color: "var(--green-deep)", fontWeight: 500 }}>Lê Ngọc Linh</strong>, người dẫn dắt dự án Trà Nương.
              </p>
              <p className="dim" style={{ fontWeight: 300 }}>Linh đã có 11 năm gắn bó với Thưởng Trà tại Hà Nội, đồng tác giả cuốn “Thưởng trà dưới mái hiên nhà”, và là người đang từng ngày thực hành, gọi tên, giải thích nghề Trà Nương.
                <br /><br />
                Giữa thế giới trà rất rộng, Linh tin rằng bạn không cần bắt đầu bằng thật nhiều kiến thức.</p>
            </Reveal>
            <Reveal as="blockquote" delay={2} className="about-quote">
              “Nếu bạn vẫn chưa tìm được loại trà mình thích, hãy cho bản thân 7 ngày, mỗi ngày một chén trà nhỏ, để mình và bạn, cùng nhau lắng nghe xem hương nào, vị nào, khoảnh khắc nào thật sự hợp với bạn”.
            </Reveal>
            <Reveal delay={2} className="about-sign-block">
              <span className="about-sign" style={{ fontFamily: "Pacifico" }}>Trà Nương Lê Ngọc Linh</span>
              <span className="about-role"></span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>);}

function Pricing({ selected, onSelect }) {
  useReveal();
  return (
    <section className="band" id="goi">
      <div className="wrap">
        <SectionHead center eyebrow="three gentle ways to begin"
        kicker="Các gói trải nghiệm"
        title="Bạn có thể bắt đầu theo ba cách"
        lead="Chọn mức độ đồng hành phù hợp nhất với điều kiện và mong muốn bắt đầu của bạn cho bản thử nghiệm này." />
        <div className="price-grid">
          {PRICING.map((p) =>
          <Reveal className={`price-card${p.feature ? " feature" : ""}`} key={p.id} delay={1}>
              {p.feature && <span className="ribbon">{p.ribbon} ✦</span>}
              {p.art ?
            <div className="price-thumb"><img src={`assets/${p.art}`} alt={`Minh hoạ gói ${p.name}`} /></div> :
            <div className="price-thumb price-thumb-empty"><Icon name="leaf" size={64} /></div>
            }
              <div className="pc-head">
                <span className="tier">{p.tier}</span>
                <h3>{p.name}</h3>
              </div>
              <p className="blurb">{p.blurb}</p>
              <div className="price">
                <span className="amt">{p.price}</span>
                {p.was && <span className="was">{p.was}</span>}
                <span className="note">{p.note}</span>
              </div>
              <ul className="price-feats">
                {p.feats.map((f, i) =>
              <li key={i} className={f.strong ? "strong" : f.warn ? "warn" : ""}>
                    <span className="chk"><Icon name={f.warn ? "warn" : "check"} size={17} /></span>
                    <span>{f.t}</span>
                  </li>
              )}
              </ul>
              <Btn variant={p.feature ? "solid-green" : "ghost"} onClick={() => onSelect(p.id)}>{p.cta || `Chọn gói ${p.name}`}</Btn>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

Object.assign(window, { Method, Receive, Journey, AboutLinh, Pricing });