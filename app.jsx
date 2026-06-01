// app.jsx — assembles the page + Tweaks panel + render
const { useState: useStateApp, useEffect: useEffectApp } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#FF6F61",
  "tone": "Classic Blue",
  "heroLayout": "right",
  "headingFont": "ACaslonPro",
  "petals": true,
  "showQuiz": true
}/*EDITMODE-END*/;

const ACCENT_OPTS = ["#FF6F61", "#E0795A", "#D9657A", "#6FA06B"];
const ACCENT_INK = {
  "#FF6F61": "#DE4E3C",
  "#E0795A": "#C25C3C",
  "#D9657A": "#B8455C",
  "#6FA06B": "#4E7E54",
};
const FONT_OPTS = ["ACaslonPro", "Playfair Display", "MRCH NewYork"];

// primary tone palettes (green family → blue family)
const TONES = {
  "Xanh lá":      { g: "#5F8D6B", gd: "#2F4F37", gm: "#5A7A61", ss: "#97C5A0", m50: "#F6FAF6", m100: "#EAF4EE" },
  "Classic Blue": { g: "#1E5A8A", gd: "#102A43", gm: "#3F5E7A", ss: "#9DBBD6", m50: "#F1F6FB", m100: "#DEEAF6" },
};

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [pkg, setPkg] = useStateApp("kit");
  const [showToast, toastNode] = useToast();

  // apply tweaks to CSS variables
  useEffectApp(() => {
    const r = document.documentElement.style;
    r.setProperty("--accent", t.accent);
    r.setProperty("--accent-ink", ACCENT_INK[t.accent] || "#DE4E3C");
    r.setProperty("--font-serif", `"${t.headingFont}", Georgia, serif`);
    const tone = TONES[t.tone] || TONES["Xanh lá"];
    r.setProperty("--green", tone.g);
    r.setProperty("--green-deep", tone.gd);
    r.setProperty("--green-mid", tone.gm);
    r.setProperty("--sage-soft", tone.ss);
    r.setProperty("--mint-50", tone.m50);
    r.setProperty("--mint-100", tone.m100);
  }, [t.accent, t.headingFont, t.tone]);

  useEffectApp(() => {
    document.body.classList.toggle("petals-off", !t.petals);
  }, [t.petals]);

  const goForm = (id) => { if (id) setPkg(id); scrollToId("dang-ky"); };
  const selectPkg = (id) => { setPkg(id); scrollToId("dang-ky"); };

  return (
    <React.Fragment>
      <Header onCTA={() => goForm("kit")} />
      <main>
        <Hero layout={t.heroLayout} petals={t.petals} onCTA={() => goForm("kit")} />
        {t.showQuiz && <Quiz />}
        <Problem />
        <Method />
        <Receive onCTA={() => goForm("kit")} />
        <Journey />
        <AboutLinh />
        <Pricing selected={pkg} onSelect={selectPkg} />
        <BetaNote />
        <WhoFor />
        <SignupForm selected={pkg} setSelected={setPkg} toast={showToast} />
        <FAQ />
      </main>
      <Footer onCTA={() => goForm("kit")} />
      {toastNode}

      <TweaksPanel>
        <TweakSection label="Sắc & bố cục" />
        <TweakRadio label="Tông chủ đạo" value={t.tone}
          options={["Xanh lá", "Classic Blue"]} onChange={(v) => setTweak("tone", v)} />
        <TweakColor label="Màu nhấn" value={t.accent} options={ACCENT_OPTS} onChange={(v) => setTweak("accent", v)} />
        <TweakRadio label="Bố cục hero" value={t.heroLayout}
          options={["right", "left"]} onChange={(v) => setTweak("heroLayout", v)} />
        <TweakSelect label="Font tiêu đề" value={t.headingFont}
          options={FONT_OPTS} onChange={(v) => setTweak("headingFont", v)} />
        <TweakSection label="Chi tiết" />
        <TweakToggle label="Cánh hoa bay" value={t.petals} onChange={(v) => setTweak("petals", v)} />
        <TweakToggle label="Hiện phần trắc nghiệm" value={t.showQuiz} onChange={(v) => setTweak("showQuiz", v)} />
      </TweaksPanel>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
