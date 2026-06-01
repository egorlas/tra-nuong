// data.jsx — all Vietnamese content for the Trà Nương landing page → window
const NAV = [
  { href: "#cau-chuyen", label: "Câu chuyện" },
  { href: "#ban-do", label: "Bản đồ gu trà" },
  { href: "#lo-trinh", label: "Lộ trình 7 ngày" },
  { href: "#goi", label: "Các gói" },
  { href: "#cau-hoi", label: "Hỏi đáp" },
];

const QUIZ_QUESTIONS = [
  {
    q: "Mỗi khi ngồi xuống trước một chén trà, điều bạn tìm kiếm nhiều nhất là gì?",
    options: [
      { id: "A", text: "Một khoảng lặng để lắng nghe bản thân, gác lại bộn bề.", type: "zen" },
      { id: "B", text: "Sự tỉnh táo, rạng rỡ để bắt đầu ngày làm việc hiệu quả.", type: "focus" },
      { id: "C", text: "Cảm giác ấm áp, kết nối khi trò chuyện cùng người thương.", type: "warm" },
      { id: "D", text: "Một trải nghiệm hương vị mới mẻ, đánh thức mọi giác quan.", type: "explore" },
    ],
  },
  {
    q: "Đâu là không gian bạn thích ở lại nhất?",
    options: [
      { id: "A", text: "Khu rừng già, mộc mạc và tĩnh mịch.", type: "zen" },
      { id: "B", text: "Góc làm việc tràn ngập nắng ban mai và nhiều cảm hứng.", type: "focus" },
      { id: "C", text: "Hiên nhà xế chiều muộn, có tiếng cười nói ấm cúng.", type: "warm" },
      { id: "D", text: "Con đường mòn dẫn lên đỉnh núi cao lộng gió, tự do tự tại.", type: "explore" },
    ],
  },
  {
    q: "Hương vị nào thường dễ chạm đến cảm xúc của bạn nhất?",
    options: [
      { id: "A", text: "Vị đắng dịu, chát nhẹ nhưng đọng lại hậu vị ngọt sâu rất lâu.", type: "zen" },
      { id: "B", text: "Hương thơm thanh khiết, sảng khoái của hoa cỏ sớm mai.", type: "focus" },
      { id: "C", text: "Hương mật ngọt ngào, ấm áp như mật ong rừng chín.", type: "warm" },
      { id: "D", text: "Hương khói bếp mộc mạc hay hương gỗ thông ấm áp, độc đáo.", type: "explore" },
    ],
  },
];

const QUIZ_RESULTS = {
  zen: {
    title: "Tâm Hồn Tĩnh Lặng",
    en: "The Zen Soul",
    desc: "Bạn là người sâu sắc, có nội tâm phong phú và luôn trân trọng những khoảng lặng. Với bạn, trà không chỉ là thức uống, mà là một chiếc mỏ neo để neo giữ tâm mình giữa nhịp sống hối hả.",
    tea: "Trà Búp Cổ Thụ Shan Tuyết Tây Côn Lĩnh — vị chát dịu, hậu ngọt sâu",
    advice: "Hành trình 7 ngày sẽ giúp bạn xây dựng một 'nếp trà' tĩnh lặng mỗi sáng, nơi bạn học cách lắng nghe nhịp thở qua từng chén trà.",
    cls: "res-zen",
  },
  focus: {
    title: "Tư Duy Rạng Rỡ",
    en: "The Focus Mind",
    desc: "Bạn tràn đầy năng lượng, thực tế và luôn hướng về phía trước. Bạn yêu thích sự ngăn nắp, rõ ràng và cần những nguồn cảm hứng tinh khiết để bắt đầu ngày mới.",
    tea: "Bạch Trà Cổ Thụ Tây Bắc — hương hoa cỏ thanh khiết, tỉnh táo nhẹ nhàng",
    advice: "Hành trình 7 ngày sẽ đồng hành cùng bạn thiết lập một nhịp pha trà tinh gọn tại bàn làm việc, tối ưu sự tập trung mà không cầu kỳ.",
    cls: "res-focus",
  },
  warm: {
    title: "Trái Tim Ấm Áp",
    en: "The Warm Heart",
    desc: "Bạn coi trọng các mối quan hệ, thích sự kết nối chân thật và luôn mang lại cảm giác dễ chịu cho người xung quanh. Bạn tìm kiếm sự ấm áp trong từng cử chỉ nhỏ.",
    tea: "Hồng Trà Cổ Thụ Thượng Sơn — hương mật ngọt ngào, ấm áp thân trà",
    advice: "Hành trình 7 ngày sẽ gợi ý cách bạn chia sẻ chén trà nhỏ với người thương, hoặc biến chén trà thành một cái ôm ấm áp tự vỗ về mình sau ngày dài.",
    cls: "res-warm",
  },
  explore: {
    title: "Nhà Khám Phá Tự Do",
    en: "The Free Explorer",
    desc: "Bạn tò mò, thích trải nghiệm mới và không ngại thử thách. Bạn không thích bị gán nhãn hay đi theo những lối mòn cứng nhắc. Bạn muốn tự định nghĩa gu của mình.",
    tea: "Trà Phổ Nhĩ Sống/Chín Cổ Thụ — hương vị độc đáo biến chuyển theo thời gian",
    advice: "Hành trình 7 ngày sẽ cung cấp cho bạn một Bản đồ Gu Trà sơ khởi với 5 trục nhỏ, để bạn tự do thử nghiệm và tự gọi tên gu trà của riêng mình.",
    cls: "res-explore",
  },
};

const AXES = [
  { title: "Vị", desc: "Bạn dễ chịu hơn với trà đậm đà rõ nét, hay khi vị đi thật nhẹ nhàng?", icon: "taste" },
  { title: "Hương", desc: "Hương nào gọi bạn quay lại: hương hoa, hương quả, hương mật, hương khói hay hương gỗ?", icon: "scent" },
  { title: "Pha", desc: "Trà ngon bao pha, vậy hãy chọn trà thật ngon.", icon: "brew" },
  { title: "Hậu vị", desc: "Sau mỗi ngụm, vị ngọt hậu ở lại thật lâu hay tan đi nhẹ nhàng trong bạn?", icon: "leaf" },
  { title: "Nhịp uống", desc: "Bạn uống trà một mình, lúc làm việc, hay khi ngồi lại cùng người thương?", icon: "rhythm" },
  { title: "Thời điểm", desc: "Trà hợp với buổi sáng tỉnh táo, giờ làm việc, hay buổi tối chậm lại của bạn?", icon: "clock" },
  { title: "Bối cảnh", desc: "Chén trà ấy sẽ ở lại nơi nào: bàn làm việc, hiên nhà, hay trong vali đường xa?", icon: "context" },
  { title: "Gu của bạn", desc: "Bảy quan sát nhỏ, gộp lại thành bản đồ gu trà của riêng bạn.", icon: "map", synth: true },
];

const RECEIVE = [
  { title: "Một bài dẫn ngắn mỗi ngày", desc: "Gửi trực tiếp qua Zalo của bạn, giúp bạn biết hôm nay mình đang quan sát điều gì trong chén trà.", icon: "spark" },
  { title: "Một phiếu ghi nhận nhỏ", desc: "Để bạn viết lại cảm giác, cảm xúc của mình sau mỗi chén trà, không cần bất kỳ quy chuẩn nào.", icon: "note" },
  { title: "Một bản đồ gu trà sơ khởi", desc: "Để cuối hành trình bạn nhìn thấy mình đã nghiêng về những hương, vị, nhịp uống và bối cảnh nào.", icon: "map" },
];

const JOURNEY = [
  { day: "Ngày 1", title: "Chén trà đầu tiên của bạn", desc: "Bạn nhìn lại: mình đang tìm kiếm điều gì khi muốn uống trà?", icon: "sprout" },
  { day: "Ngày 2", title: "Hương nào gọi mình lại?", desc: "Bạn ngửi trà khô, trà đã pha, và ghi lại những liên tưởng mộc mạc đầu tiên.", icon: "blossom" },
  { day: "Ngày 3", title: "Vị nào làm mình dễ chịu?", desc: "Bạn quan sát chát, đắng nhẹ, ngọt hậu, mỏng, dày, tròn hay có lực.", icon: "taste" },
  { day: "Ngày 4", title: "Pha trà không cần cầu kỳ", desc: "Bạn thử một cách pha đủ đơn giản để chén trà ngon có thể bắt đầu ở nhà.", icon: "brew" },
  { day: "Ngày 5", title: "Đặt hai chén trà cạnh nhau", desc: "Bạn so sánh trực tiếp để thấy rõ khẩu vị của mình đang nghiêng về sắc thái nào.", icon: "compare" },
  { day: "Ngày 6", title: "Trà sống ở đâu trong ngày của bạn?", desc: "Bạn chọn trà theo buổi sáng, sau bữa ăn, giờ làm việc, buổi tối, hay một cuộc gặp.", icon: "rhythm" },
  { day: "Ngày 7", title: "Bản đồ gu trà đầu tiên", desc: "Bạn tổng hợp lại điều mình thích, không thích, muốn thử tiếp, và cách để trà ở lại trong đời sống.", icon: "map" },
];

const PRICING = [
  {
    id: "digital", tier: "Trải nghiệm", name: "Từ những gì bạn có", cta: "Chọn gói từ những gì bạn có",
    blurb: "Dành cho bạn đã có sẵn trà và trà cụ tại nhà, muốn đi qua 7 ngày bài dẫn và phiếu tự quan sát để bắt đầu gọi tên gu trà.",
    price: "790.000đ", was: "990.000đ", note: "ưu đãi thử nghiệm",
    feats: [
      { t: "7 bài dẫn ngắn mỗi ngày" },
      { t: "Phiếu ghi nhận mỗi ngày" },
      { t: "Bản đồ gu trà sơ khởi (PDF)" },
    ],
  },
  {
    id: "kit", tier: "Trải nghiệm", name: "Có Trà Đồng Hành", feature: true, art: "chim-1.webp",
    ribbon: "Khuyên chọn",
    blurb: "Dành cho bạn muốn có trà thật đi cùng từng ngày, để việc tìm gu không chỉ nằm trên trang giấy mà đi qua từng lần ngửi, nếm.",
    price: "1.490.000đ", was: "1.690.000đ", note: "ưu đãi thử nghiệm",
    feats: [
      { t: "Tất cả trong gói Từ những gì bạn có", strong: true },
      { t: "Bộ trà 7 ngày được Trà Nương chuẩn bị sẵn" },
      { t: "Hướng dẫn uống từng ngày theo hành trình" },
      { t: "Gợi ý đọc lại gu trà của mình ở cuối chặng" },
    ],
  },
  {
    id: "premium", tier: "Trải nghiệm", name: "Bàn Trà đầu tiên", art: "chim-2.webp",
    blurb: "Dành cho bạn muốn bắt đầu từ đầu với một bàn trà nhỏ: có trà, có trà cụ cơ bản, và một nhịp đủ nhẹ để trà ở lại trong nhà.",
    price: "2.990.000đ", was: "3.490.000đ", note: "ưu đãi thử nghiệm",
    feats: [
      { t: "Tất cả trong gói Có Trà Đồng Hành", strong: true },
      { t: "Khải, tống, chén uống trà cơ bản phù hợp với loại trà bạn dùng" },
      { t: "Liên hệ riêng trước khi gửi để chọn trà cụ hợp gu" },
      { t: "Giới hạn 03 suất trong bản thử nghiệm đầu tiên", warn: true },
    ],
  },
];

const PKG_PRICE = { digital: 790000, kit: 1490000, premium: 2990000 };

const WHO_YES = [
  "Bạn yêu trà, nhưng chưa biết mình thật sự thích kiểu trà nào.",
  "Bạn muốn bắt đầu uống trà ở nhà mà không muốn mọi thứ trở nên quá cầu kỳ.",
  "Bạn từng mua trà nhưng không biết vì sao có loại mình uống được, có loại lại bỏ quên trong tủ.",
  "Bạn muốn một người dẫn nhẹ nhàng, không giảng đạo, không bắt bạn phải thành người sành trà.",
  "Bạn muốn tìm một cách để trà bước vào đời sống của mình tự nhiên hơn.",
];
const WHO_NO = [
  "Bạn đang tìm một khóa học trà học thuật chuyên sâu về vùng trồng và kỹ thuật.",
  "Bạn muốn một chứng chỉ hay danh hiệu 'người sành trà' sau khi hoàn thành.",
  "Bạn cần kết quả tức thì và không có 10–15 phút mỗi ngày trong vòng một tuần.",
  "Bạn mong đợi một sản phẩm thương mại hoàn chỉnh, đã được tối ưu nhiều phiên bản.",
];

const FAQ_ITEMS = [
  { q: "Tôi chưa biết gì về trà, có tham gia được không?", a: "Có. Hành trình này được làm để phù hợp cho tất cả những ai thích uống trà. Bạn không cần biết tên vùng trà, giống trà hay kỹ thuật pha phức tạp. Bạn chỉ cần sẵn lòng ngửi, nếm, ghi lại cảm giác và đi chậm trong 7 ngày." },
  { q: "Tôi không có trà cụ thì sao?", a: "Bạn vẫn có thể bắt đầu. Trong hành trình có một ngày dành riêng cho cách pha trà không cần cầu kỳ, để bạn biết rằng một chén trà có thể bắt đầu từ những gì mình đang có. Nếu muốn đầu tư đầy đủ từ đầu, gói Bàn Trà Nhỏ đã chuẩn bị sẵn khải, tống, chén gốm mộc cơ bản cho bạn." },
  { q: "Đây có phải khóa học trà không?", a: "Không. Đây là một hành trình tự quan sát gu trà có Trà nương dẫn dắt. Bạn sẽ học một vài khái niệm cần thiết, nhưng trọng tâm không phải là ghi nhớ kiến thức mà trọng tâm chính là bạn. Để bạn nhận ra mình hợp với hương, vị, nhịp uống và bối cảnh nào." },
  { q: "Tôi nên chọn gói nào?", a: "Nếu bạn đã có trà ở nhà, chọn gói “Từ những gì bạn có”. Nếu muốn có trà thật để trải nghiệm từng ngày, hãy chọn gói Có Trà Đồng Hành (gói mình khuyên chọn). Nếu muốn bắt đầu cả một bàn trà nhỏ, chọn gói Bàn Trà đầu tiên (số lượng rất giới hạn)." },
  { q: "Sau 7 ngày tôi có chọn được loại trà yêu thích không?", a: "Có thể bạn sẽ có vài hướng trà mình muốn quay lại. Nhưng lời hứa chính của hành trình không phải là chốt một loại trà duy nhất suốt đời. Điều quan trọng hơn là bạn có ngôn ngữ đầu tiên để hiểu mình đang thích gì, không thích gì, và nên thử tiếp theo hướng nào." },
];

const EXP_OPTS = [
  { val: "none", label: "Hầu như chưa uống trà bao giờ" },
  { val: "sometimes", label: "Thỉnh thoảng uống trà đá, trà túi lọc." },
  { val: "often", label: "Đã quen uống trà nhưng chưa rõ Gu" },
];
const TIME_OPTS = [
  { val: "morning", label: "Buổi sáng sớm tĩnh lặng" },
  { val: "work", label: "Lúc làm việc cần tập trung" },
  { val: "afternoon", label: "Xế chiều muộn nghỉ ngơi" },
  { val: "evening", label: "Buổi tối trước khi đi ngủ" },
];

Object.assign(window, {
  NAV, QUIZ_QUESTIONS, QUIZ_RESULTS, AXES, RECEIVE, JOURNEY,
  PRICING, PKG_PRICE, WHO_YES, WHO_NO, FAQ_ITEMS, EXP_OPTS, TIME_OPTS,
});
