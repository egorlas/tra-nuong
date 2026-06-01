// sections-a.jsx — Header, Hero, Quiz, Problem → window
const { useState: useStateA } = React;

function Header({ onCTA }) {
  const [open, setOpen] = useStateA(false);
  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);
  const go = (href) => {setOpen(false);scrollToId(href.replace("#", ""));};
  return (
    <React.Fragment>
      <div className="topbar" style={{ fontFamily: "\"Neutraface Text\"" }}>Hành trình 7 ngày tìm nếp trà lành của riêng mình · Bản thử nghiệm giới hạn</div>
      <header className="header">
        <div className="header-inner">
          <a className="brand" href="#top" onClick={(e) => {e.preventDefault();window.scrollTo({ top: 0, behavior: "smooth" });}} aria-label="Trà Nương · Lady in Tea">
            <img className="brand-logo" src="assets/tra-nuong-logo.png" alt="Trà Nương — Lady in Tea" />
            <span className="brand-en" style={{ color: "rgb(229, 107, 92)", fontSize: "16px" }}>Lady in Tea</span>
          </a>
          <nav className="nav" aria-label="Điều hướng chính">
            {NAV.map((n) =>
            <a key={n.href} className="navlink" href={n.href} onClick={(e) => {e.preventDefault();go(n.href);}}>{n.label}</a>
            )}
            <Btn variant="solid-green" onClick={onCTA}>Giữ một chỗ thử nghiệm</Btn>
            <button className="hamburger" aria-label="Mở menu" aria-expanded={open} onClick={() => setOpen(true)}>
              <Icon name="menu" size={26} />
            </button>
          </nav>
        </div>
      </header>

      <div className={`mobile-nav${open ? " open" : ""}`} aria-hidden={!open}>
        <div className="mn-top">
          <span className="brand"><img className="brand-logo" src="assets/tra-nuong-logo.png" alt="Trà Nương — Lady in Tea" /><span className="brand-en">Lady in Tea</span></span>
          <button className="hamburger" aria-label="Đóng menu" onClick={() => setOpen(false)} style={{ display: "inline-flex" }}>
            <Icon name="close" size={26} />
          </button>
        </div>
        <nav className="mn-links" aria-label="Điều hướng">
          {NAV.map((n) =>
          <a key={n.href} href={n.href} onClick={(e) => {e.preventDefault();go(n.href);}}>{n.label}</a>
          )}
        </nav>
        <div className="mn-cta">
          <Btn variant="primary" size="lg" onClick={() => {setOpen(false);onCTA();}}>Giữ một chỗ trong bản thử nghiệm đầu tiên</Btn>
        </div>
      </div>
    </React.Fragment>);

}

function Hero({ layout, petals, onCTA }) {
  useReveal();
  return (
    <section className="hero" id="top" data-layout={layout}>
      {petals && <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}><Petals count={8} /></div>}
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <Reveal as="h1">
            7 ngày tìm <span className="accent-word">gu trà</span><br />của riêng bạn
          </Reveal>
          <Reveal as="p" className="lead" delay={2}>
            Một hành trình nhỏ để bạn bắt đầu nhận ra mình hợp với loại Trà nào, thích uống trà trong khoảnh khắc nào, và có thể để trà bước vào đời sống của mình ra sao.
          </Reveal>
          <Reveal className="hero-quote" delay={2}>
            Mỗi ngày, bạn nhận một bài dẫn ngắn, một câu hỏi tự quan sát, và một loại trà để uống (nếu bạn chọn gói có Trà). Sau 7 ngày, bạn sẽ có một bản đồ gu trà đầu tiên của riêng bạn, đủ để biết mình muốn đi tiếp với trà theo hướng nào.
          </Reveal>
          <Reveal className="hero-cta" delay={3}>
            <Btn variant="primary" size="lg" onClick={onCTA}>Giữ một chỗ thử nghiệm <Icon name="arrow" size={18} className="arr" /></Btn>
            <Btn variant="ghost" size="lg" onClick={() => scrollToId("lo-trinh")}>Xem lộ trình 7 ngày</Btn>
          </Reveal>
          <Reveal className="hero-meta" delay={3}>
            <span className="dot-live" /> Bản thử nghiệm giới hạn đầu tiên
          </Reveal>
        </div>
        <Reveal className="hero-art" delay={2}>
          <div className="hero-halo" />
          <img className="figure-art" src="assets/hero-tea.png" alt="Tranh vẽ tay cô gái đeo kính rót trà, có chú chim nhỏ đậu trên vai, bên khay trà và lọ hoa" />
        </Reveal>
      </div>
    </section>);

}

function Quiz() {
  useReveal();
  const [step, setStep] = useStateA(0); // 0 intro, 1..n questions, n+1 result
  const [answers, setAnswers] = useStateA([]);
  const [result, setResult] = useStateA("");
  const n = QUIZ_QUESTIONS.length;

  const answer = (type) => {
    const next = [...answers, type];
    setAnswers(next);
    if (next.length === n) {
      const counts = {};
      let best = next[0],max = 0;
      next.forEach((t) => {counts[t] = (counts[t] || 0) + 1;if (counts[t] > max) {max = counts[t];best = t;}});
      setResult(best);
      setStep(n + 1);
    } else {
      setStep(step + 1);
    }
  };
  const reset = () => {setStep(1);setAnswers([]);setResult("");};

  return (
    <section className="band bg-mint" id="trac-nghiem">
      <div className="wrap narrow">
        <SectionHead center eyebrow="a quiet little mirror"
        kicker="Trải nghiệm nhanh · 1 phút"
        title="Tìm thấy mình qua trà"
        lead="Trả lời nhanh 3 câu hỏi để xem tâm hồn bạn nghiêng về phong cách trà nào, và nhận một gợi ý trà phù hợp." />
        <Reveal className="quiz-card" delay={1} style={{ marginTop: "2.5rem" }}>
          {step === 0 &&
          <div className="quiz-center">
              <span style={{ color: "var(--green)" }}><Icon name="lotus" size={56} /></span>
              <h3 style={{ fontSize: "1.5rem" }}>Khám phá hương vị tâm hồn của bạn</h3>
              <p className="dim" style={{ maxWidth: "34em", fontSize: "0.95rem" }}>
                Mỗi chén trà là một chiếc gương phản chiếu thói quen sống và nội tâm. Bạn đã sẵn sàng đi chậm qua 3 câu hỏi để lắng nghe chính mình?
              </p>
              <Btn variant="solid-green" size="lg" onClick={() => setStep(1)}>Bắt đầu trắc nghiệm</Btn>
            </div>
          }

          {step >= 1 && step <= n &&
          <div>
              <div className="quiz-progress-row">
                <span>Câu hỏi {step} / {n}</span>
                <span className="pct">{Math.round(step / n * 100)}%</span>
              </div>
              <div className="quiz-track"><span style={{ width: `${step / n * 100}%` }} /></div>
              <h3 className="quiz-q">{QUIZ_QUESTIONS[step - 1].q}</h3>
              <div className="quiz-opts">
                {QUIZ_QUESTIONS[step - 1].options.map((o) =>
              <button key={o.id} className="quiz-opt" onClick={() => answer(o.type)}>
                    <span className="badge">{o.id}</span>
                    <span>{o.text}</span>
                  </button>
              )}
              </div>
            </div>
          }

          {step > n && result &&
          <div className="quiz-center" style={{ alignItems: "stretch", textAlign: "left", gap: "1.4rem" }}>
              <div style={{ textAlign: "center" }}>
                <span className="kicker" style={{ color: "var(--accent-ink)" }}>Kết quả của bạn</span>
                <h3 style={{ fontSize: "1.9rem", marginTop: ".5rem" }}>{QUIZ_RESULTS[result].title}</h3>
                <p className="dim" style={{ fontFamily: "var(--font-display)", letterSpacing: ".05em", fontSize: "1.6rem", color: "var(--accent-ink)" }}>{QUIZ_RESULTS[result].en}</p>
              </div>
              <div className={`quiz-result-box ${QUIZ_RESULTS[result].cls}`}>
                <p style={{ fontWeight: 300 }}>{QUIZ_RESULTS[result].desc}</p>
                <div className="divider" />
                <div>
                  <p className="label-tiny">Trà mộc đồng hành khuyên dùng</p>
                  <p className="res-tea"><span style={{ marginTop: 2 }}><Icon name="leaf" size={20} /></span>{QUIZ_RESULTS[result].tea}</p>
                </div>
                <div>
                  <p className="label-tiny">Lời khuyên cho hành trình</p>
                  <p style={{ fontWeight: 300, fontSize: "0.95rem" }}>{QUIZ_RESULTS[result].advice}</p>
                </div>
              </div>
              <div className="quiz-actions">
                <Btn variant="primary" onClick={() => scrollToId("dang-ky")}>Bắt đầu hành trình 7 ngày</Btn>
                <Btn variant="ghost" onClick={reset}>Làm lại trắc nghiệm</Btn>
              </div>
            </div>
          }
        </Reveal>
      </div>
    </section>);

}

function Problem() {
  useReveal();
  return (
    <section className="band" id="cau-chuyen">
      <div className="wrap mid">
        <Reveal as="p" className="problem-quote center" style={{ textAlign: "center", margin: "0 auto", maxWidth: "16em" }}>
          Mình chắc chắn bạn không ghét trà đâu. Bạn chỉ <em>chưa gặp đúng cách</em> để nhận ra gu riêng mình.
        </Reveal>
        <Reveal className="problem-cols" delay={1}>
          <div className="problem-col">
            <p>Có người uống trà nhiều năm rồi vẫn nói: <em>“mình không biết mình thích trà gì!”</em> Có người lại chỉ nhớ trà là chát đắng</p>
          </div>
          <div className="problem-col">
            <p>Có người thích hương thơm nhưng không thích nồng, ưa mùi tự nhiên. Lại có người muốn uống trà ở nhà, nhưng ngại mọi thứ cầu kỳ.</p>
          </div>
        </Reveal>
        <Reveal as="p" className="pull" delay={2}>
          “Gu trà không chỉ là bạn thích loại trà nào.<br />Nó còn là bạn muốn uống trà vào lúc nào, theo cách nào, và để trà ở đâu trong đời sống của mình.”
        </Reveal>
        <Reveal as="p" className="lead center" delay={2} style={{ textAlign: "center", maxWidth: "44em", margin: "1.5rem auto 0" }}>
          Nó nằm trong vị bạn thấy dễ chịu, hương bạn muốn hít hà thêm, phù hợp với cơ thể, thời gian và đời sống của bạn, và bối cảnh nơi chén trà ấy sẽ ở lại.
        </Reveal>
      </div>
    </section>);

}

Object.assign(window, { Header, Hero, Quiz, Problem });