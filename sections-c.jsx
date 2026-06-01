// sections-c.jsx — BetaNote, WhoFor, Form+QR, FAQ, Footer → window
const { useState: useStateC } = React;

function BetaNote() {
  useReveal();
  return (
    <section className="band bg-paper">
      <div className="wrap narrow">
        <SectionHead center kicker="Minh bạch & chân thành" title="Vì sao đây là bản thử nghiệm?" />
        <Reveal className="panel" delay={1} style={{ marginTop: "2.2rem" }}>
          <p className="dim" style={{ fontWeight: 300 }}>
            Đây là lần đầu tiên Trà Nương đóng gói Bản đồ Gu Trà thành một hành trình 7 ngày có thể đi từ xa. Vì vậy, bản thử nghiệm đầu tiên này sẽ có quy mô rất nhỏ.
          </p>
          <p className="dim" style={{ fontWeight: 300 }}>
            Mình muốn quan sát xem các bài dẫn gửi qua Zalo có đủ dễ theo không, bộ trà 7 ngày có giúp bạn nhận diện khẩu vị rõ hơn không, và những câu hỏi nào thật sự giúp bạn lắng lại để tự thấu hiểu mình.
          </p>
          <p className="serif-quote" style={{ color: "rgb(63, 94, 122)" }}>Bạn không bước vào một khóa học có kiến thức phức tạp. Mình giữ hành trình này gọn lại: 7 ngày, vài chén trà, vài câu hỏi, một nhịp đủ chậm để bạn tự quan sát gu trà của mình. Sau hành trình, những điều bạn cảm thấy, thích, chưa hợp hoặc còn bối rối sẽ giúp Trà Nương làm phiên bản sau rõ hơn và gần với người uống trà hơn.




          </p>
        </Reveal>
      </div>
    </section>);}
function WhoFor() {
  useReveal();
  return (
    <section className="band">
      <div className="wrap">
        <div className="whofor-grid">
          <Reveal className="whofor yes" delay={1}>
            <h3><Icon name="check" size={22} /> Hành trình này dành cho bạn nếu…</h3>
            <ul>
              {WHO_YES.map((t, i) => <li key={i}><span className="m"><Icon name="leaf" size={18} /></span><span>{t}</span></li>)}
            </ul>
          </Reveal>
          <Reveal className="whofor no" delay={2}>
            <h3><Icon name="warn" size={22} /> Có lẽ chưa phù hợp nếu…</h3>
            <ul>
              {WHO_NO.map((t, i) => <li key={i}><span className="m"><Icon name="close" size={16} /></span><span>{t}</span></li>)}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>);

}

function Field({ id, label, required, type = "text", textarea, value, onChange, placeholder, error }) {
  const Cmp = textarea ? "textarea" : "input";
  return (
    <div className="field">
      <label htmlFor={id}>{label}{required && <span className="req"> *</span>}</label>
      <Cmp id={id} type={textarea ? undefined : type} value={value} placeholder={placeholder}
      aria-required={required || undefined} aria-invalid={error || undefined}
      onChange={(e) => onChange(e.target.value)} />
      {error && <span style={{ fontSize: ".78rem", color: "var(--coral-ink)", display: "inline-flex", gap: ".3rem", alignItems: "center" }}><Icon name="warn" size={14} /> {error}</span>}
    </div>);

}

function Choice({ checked, radio, label, onClick }) {
  return (
    <button type="button" className={`choice${checked ? " sel" : ""}`} onClick={onClick} aria-pressed={checked}>
      <span className={`box${radio ? " radio" : ""}`}>{checked && <Icon name="check" size={12} />}</span>
      <span>{label}</span>
    </button>);

}

function SignupForm({ selected, setSelected, toast }) {
  useReveal();
  const [f, setF] = useStateC({ name: "", phone: "", email: "", city: "", address: "", exp: "", time: [], feeling: "", ware: "", terms: false });
  const [errs, setErrs] = useStateC({});
  const [busy, setBusy] = useStateC(false);
  const [qr, setQr] = useStateC(null);
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const toggleTime = (v) => setF((p) => ({ ...p, time: p.time.includes(v) ? p.time.filter((x) => x !== v) : [...p.time, v] }));

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = "Vui lòng nhập họ tên.";
    if (!f.phone.trim()) er.phone = "Vui lòng nhập số điện thoại / Zalo.";
    if (!f.email.trim()) er.email = "Vui lòng nhập email.";
    setErrs(er);
    if (Object.keys(er).length) {toast("Vui lòng điền các thông tin liên hệ cơ bản.", "err");return;}
    if (!f.terms) {toast("Vui lòng đồng ý với điều khoản tham gia thử nghiệm.", "err");return;}
    setBusy(true);
    await new Promise((r) => setTimeout(r, 1300));
    setBusy(false);
    const amount = PKG_PRICE[selected];
    const cleanPhone = f.phone.replace(/[^0-9]/g, "");
    const memo = `TN ${cleanPhone} ${selected.toUpperCase()}`;
    const accountNo = "19035252838016";
    const accountName = "LE NGOC LINH";
    const url = `https://img.vietqr.io/image/TCB-${accountNo}-compact.png?amount=${amount}&addInfo=${encodeURIComponent(memo)}&accountName=${encodeURIComponent(accountName)}`;
    setQr({ url, amount, memo, accountNo, accountName, bank: "Techcombank (TCB)" });
    toast("Đăng ký thành công! Mã VietQR đã được tạo phía dưới.");
    setTimeout(() => scrollToId("ket-qua-qr"), 250);
  };

  const pkgName = PRICING.find((p) => p.id === selected)?.name;
  const pkgPrice = PRICING.find((p) => p.id === selected)?.price;

  return (
    <section className="band bg-mint" id="dang-ky">
      <div className="wrap narrow">
        <SectionHead center eyebrow="keep your seat"
        kicker="Đăng ký" title="Giữ một chỗ trong bản thử nghiệm đầu tiên"
        lead="Chia sẻ một chút về thói quen vị giác của bạn để Trà Nương chuẩn bị hộp trải nghiệm chu đáo nhất." />
        <Reveal as="form" className="form-shell" delay={1} style={{ marginTop: "2.4rem" }} onSubmit={submit} noValidate>
          {/* Step 1 */}
          <div className="form-step">
            <h3><span className="step-num">1</span> Thông tin liên hệ & nhận trà</h3>
            <div className="grid-2">
              <Field id="name" label="Họ và tên" required value={f.name} onChange={(v) => set("name", v)} placeholder="Nguyễn Văn A" error={errs.name} />
              <Field id="phone" label="Số điện thoại (Zalo)" required value={f.phone} onChange={(v) => set("phone", v)} placeholder="0901234567" error={errs.phone} />
            </div>
            <div className="grid-2">
              <Field id="email" label="Email" required type="email" value={f.email} onChange={(v) => set("email", v)} placeholder="email@example.com" error={errs.email} />
              <Field id="city" label="Tỉnh / Thành phố" value={f.city} onChange={(v) => set("city", v)} placeholder="Hà Nội, TP. HCM…" />
            </div>
            <Field id="address" label="Địa chỉ nhận hộp trà" value={f.address} onChange={(v) => set("address", v)} placeholder="Số nhà, đường, phường/xã… (bỏ trống nếu chọn gói Từ những gì bạn có)" />
          </div>

          {/* Step 2 */}
          <div className="form-step">
            <h3><span className="step-num">2</span> Lựa chọn mức độ đồng hành</h3>
            <div className="pkg-pick">
              {PRICING.map((p) =>
              <button type="button" key={p.id} className={`pkg-opt${selected === p.id ? " sel" : ""}`} onClick={() => setSelected(p.id)} aria-pressed={selected === p.id}>
                  {p.feature && <span className="pk-flag">Khuyên dùng ⭐</span>}
                  <span className="pk-tier">{p.name}</span>
                  <span className="pk-price">{p.price}{p.was && <span className="pk-was">{p.was}</span>}</span>
                  <span className="pk-desc">{p.tier}</span>
                </button>
              )}
            </div>
          </div>

          {/* Step 3 */}
          <div className="form-step">
            <h3><span className="step-num">3</span> Thói quen vị giác của bạn</h3>
            <div>
              <label style={{ fontSize: ".7rem", letterSpacing: ".12em", textTransform: "uppercase", fontWeight: 600, color: "var(--green-mid)", display: "block", marginBottom: ".7rem" }}>Bạn thường uống trà ở mức độ nào?</label>
              <div className="choice-grid cols-3">
                {EXP_OPTS.map((o) => <Choice key={o.val} radio checked={f.exp === o.val} label={o.label} onClick={() => set("exp", o.val)} />)}
              </div>
            </div>
            <div>
              <label style={{ fontSize: ".7rem", letterSpacing: ".12em", textTransform: "uppercase", fontWeight: 600, color: "var(--green-mid)", display: "block", marginBottom: ".7rem" }}>Thời điểm bạn thích pha trà nhất? (chọn nhiều)</label>
              <div className="choice-grid cols-2">
                {TIME_OPTS.map((o) => <Choice key={o.val} checked={f.time.includes(o.val)} label={o.label} onClick={() => toggleTime(o.val)} />)}
              </div>
            </div>
            {selected === "premium" &&
            <div className="premium-q">
                <h4><Icon name="spark" size={18} /> Câu hỏi riêng cho gói Bàn Trà đầu tiên</h4>
                <Field id="ware" label="Không gian bạn định đặt bàn trà?" value={f.ware} onChange={(v) => set("ware", v)} placeholder="Góc bàn làm việc, ban công, phòng khách…" />
              </div>
            }
            <Field id="feeling" textarea label="Bạn mong tìm thấy cảm giác gì khi ngồi xuống pha trà?" value={f.feeling} onChange={(v) => set("feeling", v)} placeholder="Ví dụ: sự tĩnh lặng, sự ấm áp nhẹ nhàng, cảm giác tỉnh táo rạng rỡ…" />
          </div>

          {/* Terms + submit */}
          <div style={{ display: "grid", gap: "1.4rem", borderTop: "1px solid var(--line-soft)", paddingTop: "1.6rem" }}>
            <div className="terms">
              <button type="button" className={`box${f.terms ? " sel" : ""}`} onClick={() => set("terms", !f.terms)} role="checkbox" aria-checked={f.terms} aria-label="Đồng ý điều khoản">{f.terms && <Icon name="check" size={13} />}</button>
              <label onClick={() => set("terms", !f.terms)}>Tôi hiểu đây là chương trình thử nghiệm giới hạn. Tôi sẽ dành 10–15 phút mỗi ngày trong 7 ngày để thực hành và gửi phản hồi chân thật giúp Trà Nương hoàn thiện. <span className="req">*</span></label>
            </div>
            <div className="notice">
              <span className="t"><Icon name="shield" size={16} /> Quy trình & nhận trà</span>
              <span>1. Sau khi gửi form và thanh toán, chúng mình sẽ liên hệ riêng với bạn qua Zalo/số điện thoại trong vòng 24h để xác nhận.</span>
              <span>2. Với gói có trà và có trà cụ, sau khi đăng ký và thanh toán, chúng mình sẽ nhắn tin để bạn lựa chọn đồ bạn thích. Sau đó sẽ giao tận nơi.</span>
            </div>
            <Btn type="submit" variant="primary" size="lg" disabled={busy} style={{ width: "100%" }}>
              {busy ? "Đang xử lý…" : <React.Fragment><Icon name="send" size={18} /> Xác nhận đăng ký {pkgName} ({pkgPrice})</React.Fragment>}
            </Btn>
          </div>

          {qr &&
          <div className="qr-box" id="ket-qua-qr">
              <div style={{ textAlign: "center", display: "grid", gap: ".6rem", justifyItems: "center" }}>
                <span className="tag-ok"><Icon name="check" size={14} /> Gửi đăng ký thành công</span>
                <h3 style={{ fontSize: "1.4rem" }}>Mã VietQR thanh toán tự động</h3>
                <p className="dim" style={{ fontSize: ".85rem", maxWidth: "34em" }}>Quét mã QR dưới đây bằng app ngân hàng để hoàn tất giữ chỗ — mã đã chứa sẵn số tiền và nội dung chuyển khoản.</p>
              </div>
              <div className="qr-grid">
                <div className="qr-img"><img src={qr.url} alt="Mã VietQR chuyển khoản tự động" /></div>
                <div className="qr-rows">
                  <div className="qr-row"><span className="k">Ngân hàng</span><span className="v">{qr.bank}</span></div>
                  <div className="qr-row"><span className="k">Số tài khoản</span><span className="v mono">{qr.accountNo}</span></div>
                  <div className="qr-row"><span className="k">Chủ tài khoản</span><span className="v">{qr.accountName}</span></div>
                  <div className="qr-row"><span className="k">Số tiền</span><span className="v amt">{qr.amount.toLocaleString("vi-VN")}đ</span></div>
                  <div className="qr-row"><span className="k">Nội dung</span><span className="v mono" style={{ userSelect: "all" }}>{qr.memo}</span></div>
                </div>
              </div>
            </div>
          }
        </Reveal>
      </div>
    </section>);

}

function FAQ() {
  useReveal();
  const [open, setOpen] = useStateC(0);
  return (
    <section className="band bg-paper" id="cau-hoi">
      <div className="wrap narrow">
        <SectionHead center kicker="Hỏi đáp" title="Những câu hỏi thường gặp"
        lead="Giải đáp nhanh những thắc mắc của bạn về hành trình 7 ngày cùng Trà Nương." />
        <div className="faq-list">
          {FAQ_ITEMS.map((item, i) =>
          <Reveal className={`faq-item${open === i ? " open" : ""}`} key={i}>
              <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{item.q}</span><span className="ic"><Icon name="plus" size={20} /></span>
              </button>
              <div className="faq-a" style={{ maxHeight: open === i ? "320px" : "0" }}>
                <div className="faq-a-inner">{item.a}</div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

function Footer({ onCTA }) {
  useReveal();
  return (
    <footer className="footer">
      <div className="wrap">
        <Reveal className="center-block">
          <p className="closing">“Nếu bạn từng muốn uống trà gần hơn với đời sống của mình, nhưng chưa biết bắt đầu từ đâu, mình mời bạn đi cùng Trà Nương trong 7 ngày đầu tiên này.”</p>
          <p className="sub">Không cần vội. Chỉ cần một chén trà mỗi ngày, một câu hỏi nhỏ, và một chút chú ý dành lại cho mình.</p>
          <div><Btn variant="primary" size="lg" onClick={onCTA}>Giữ một chỗ trong bản thử nghiệm đầu tiên</Btn></div>
        </Reveal>
        <div className="footer-cols">
          <div>
            <div className="footer-brand">
              <img className="brand-logo" src="assets/tra-nuong-logo-white.png" alt="Trà Nương — Lady in Tea" />
              <span className="brand-en" style={{ color: "rgb(255, 255, 255)" }}>Lady in Tea</span>
            </div>
            <p>Dẫn dắt trải nghiệm trà và cùng bạn tìm ra Gu trà của riêng mình.</p>
          </div>
          <div>
            <h4>Hành trình 7 ngày</h4>
            <p>Bản thử nghiệm đầu tiên giới hạn</p>
            <p>Đồng hành qua bài dẫn & phiếu tự quan sát</p>
            <p>Đóng gói mộc mạc, giao trà tận nơi</p>
          </div>
          <div>
            <h4>Liên hệ Trà Nương</h4>
            <p>Email: tranuongvn@gmail.com</p>
            <p>Zalo: liên hệ riêng sau khi giữ chỗ</p>
            <p className="copy">© 2026 Trà Nương · Lady in Tea</p>
          </div>
        </div>
      </div>
    </footer>);

}

Object.assign(window, { BetaNote, WhoFor, SignupForm, FAQ, Footer });