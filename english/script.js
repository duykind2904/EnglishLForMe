// Mỗi phần tử trong LESSONS gắn với 1 ngày dương lịch cụ thể (trường `date`, định dạng YYYY-MM-DD).
// Chỉ các ngày từ MIN_DATE (ngày bắt đầu học) trở đi mới được hiển thị/chọn.
const LESSONS = [
  {
    date: "2026-11-30",
    topic: "Giới thiệu bản thân (Self-Introduction)",
    sentences: [
      {
        en: "Hello, my name is Linh and I am twenty-five years old.",
        ipa: "/həˈloʊ, maɪ neɪm ɪz lɪn ənd aɪ æm ˌtwɛnti ˈfaɪv jɪrz oʊld/",
        vi: "Xin chào, tên tôi là Linh và tôi hai mươi lăm tuổi."
      },
      {
        en: "I come from Vietnam and I currently live in Ho Chi Minh City.",
        ipa: "/aɪ kʌm frʌm ˌviɛtˈnɑːm ənd aɪ ˈkɜːrəntli lɪv ɪn hoʊ tʃi mɪn ˈsɪti/",
        vi: "Tôi đến từ Việt Nam và hiện tại tôi đang sống ở Thành phố Hồ Chí Minh."
      },
      {
        en: "I work as a software engineer at a technology company.",
        ipa: "/aɪ wɜːrk æz ə ˈsɔːftwɛr ˌɛndʒɪˈnɪr æt ə tɛkˈnɑːlədʒi ˈkʌmpəni/",
        vi: "Tôi làm việc với vai trò là kỹ sư phần mềm tại một công ty công nghệ."
      },
      {
        en: "In my free time, I enjoy reading books and learning new languages.",
        ipa: "/ɪn maɪ fri taɪm, aɪ ɪnˈdʒɔɪ ˈriːdɪŋ bʊks ənd ˈlɜːrnɪŋ nu ˈlæŋɡwɪdʒɪz/",
        vi: "Vào thời gian rảnh, tôi thích đọc sách và học các ngôn ngữ mới."
      },
      {
        en: "Nice to meet you, and I hope we can be good friends.",
        ipa: "/naɪs tu mit ju, ənd aɪ hoʊp wi kæn bi ɡʊd frɛndz/",
        vi: "Rất vui được gặp bạn, và tôi hy vọng chúng ta có thể trở thành bạn tốt."
      },
      {
        en: "I live with my parents and my younger sister in a small apartment.",
        ipa: "/aɪ lɪv wɪð maɪ ˈpɛrənts ənd maɪ ˈjʌŋɡər ˈsɪstər ɪn ə smɔːl əˈpɑːrtmənt/",
        vi: "Tôi sống cùng bố mẹ và em gái trong một căn hộ nhỏ."
      },
      {
        en: "Every morning, I wake up early and go for a short run before breakfast.",
        ipa: "/ˈɛvri ˈmɔːrnɪŋ, aɪ weɪk ʌp ˈɜːrli ənd ɡoʊ fɔːr ə ʃɔːrt rʌn bɪˈfɔːr ˈbrɛkfəst/",
        vi: "Mỗi buổi sáng, tôi dậy sớm và chạy bộ một quãng ngắn trước khi ăn sáng."
      },
      {
        en: "After work, I usually meet my friends for coffee or go to the gym.",
        ipa: "/ˈæftər wɜːrk, aɪ ˈjuʒuəli mit maɪ frɛndz fɔːr ˈkɔːfi ɔːr ɡoʊ tu ðə dʒɪm/",
        vi: "Sau giờ làm, tôi thường gặp bạn bè để uống cà phê hoặc đi tập gym."
      },
      {
        en: "I am also planning to travel to Japan next year to learn about its culture.",
        ipa: "/aɪ æm ˈɔːlsoʊ ˈplænɪŋ tu ˈtrævəl tu dʒəˈpæn nɛkst jɪr tu lɜːrn əˈbaʊt ɪts ˈkʌltʃər/",
        vi: "Tôi cũng đang dự định đi du lịch Nhật Bản vào năm tới để tìm hiểu về văn hóa nước này."
      },
      {
        en: "Overall, I consider myself a friendly and hard-working person who loves new challenges.",
        ipa: "/ˌoʊvərˈɔːl, aɪ kənˈsɪdər maɪˈsɛlf ə ˈfrɛndli ənd hɑːrd ˈwɜːrkɪŋ ˈpɜːrsən hu lʌvz nu ˈtʃælɪndʒɪz/",
        vi: "Nhìn chung, tôi tự nhận thấy mình là một người thân thiện, chăm chỉ và luôn thích những thử thách mới."
      }
    ],
    vocabulary: [
      { word: "currently", ipa: "/ˈkɜːrəntli/", type: "adv", meaning: "hiện tại, hiện nay" },
      { word: "software engineer", ipa: "/ˈsɔːftwɛr ˌɛndʒɪˈnɪr/", type: "n", meaning: "kỹ sư phần mềm" },
      { word: "technology company", ipa: "/tɛkˈnɑːlədʒi ˈkʌmpəni/", type: "n", meaning: "công ty công nghệ" },
      { word: "free time", ipa: "/fri taɪm/", type: "n", meaning: "thời gian rảnh" },
      { word: "enjoy", ipa: "/ɪnˈdʒɔɪ/", type: "v", meaning: "thích, tận hưởng" },
      { word: "language", ipa: "/ˈlæŋɡwɪdʒ/", type: "n", meaning: "ngôn ngữ" },
      { word: "nice to meet you", ipa: "/naɪs tu mit ju/", type: "phrase", meaning: "rất vui được gặp bạn" },
      { word: "hope", ipa: "/hoʊp/", type: "v", meaning: "hy vọng" },
      { word: "friend", ipa: "/frɛnd/", type: "n", meaning: "bạn bè" },
      { word: "parents", ipa: "/ˈpɛrənts/", type: "n", meaning: "bố mẹ" },
      { word: "apartment", ipa: "/əˈpɑːrtmənt/", type: "n", meaning: "căn hộ" },
      { word: "wake up", ipa: "/weɪk ʌp/", type: "phrasal verb", meaning: "thức dậy" },
      { word: "go for a run", ipa: "/ɡoʊ fɔːr ə rʌn/", type: "phrase", meaning: "đi chạy bộ" },
      { word: "breakfast", ipa: "/ˈbrɛkfəst/", type: "n", meaning: "bữa sáng" },
      { word: "usually", ipa: "/ˈjuʒuəli/", type: "adv", meaning: "thường xuyên, thường thì" },
      { word: "gym", ipa: "/dʒɪm/", type: "n", meaning: "phòng tập gym" },
      { word: "plan to", ipa: "/plæn tu/", type: "v phrase", meaning: "dự định làm gì" },
      { word: "culture", ipa: "/ˈkʌltʃər/", type: "n", meaning: "văn hóa" },
      { word: "consider", ipa: "/kənˈsɪdər/", type: "v", meaning: "coi là, cho rằng" },
      { word: "hard-working", ipa: "/hɑːrd ˈwɜːrkɪŋ/", type: "adj", meaning: "chăm chỉ" },
      { word: "challenge", ipa: "/ˈtʃælɪndʒ/", type: "n", meaning: "thử thách" }
    ],
    grammar: [
      {
        sentence: "Hello, my name is Linh and I am twenty-five years old.",
        explain: "Hai mệnh đề đơn được nối bằng liên từ <b>and</b>. Cấu trúc nói tuổi: <b>S + am/is/are + số tuổi + years old</b>."
      },
      {
        sentence: "I come from Vietnam and I currently live in Ho Chi Minh City.",
        explain: "Thì hiện tại đơn (Present Simple) diễn tả sự thật/thông tin cố định. <b>come from</b> + nơi chốn (quê quán). Trạng từ tần suất/thời gian <b>currently</b> đứng trước động từ thường."
      },
      {
        sentence: "I work as a software engineer at a technology company.",
        explain: "Cấu trúc <b>work as + danh từ chỉ nghề nghiệp</b> để nói về công việc. Giới từ <b>at</b> dùng trước nơi làm việc."
      },
      {
        sentence: "In my free time, I enjoy reading books and learning new languages.",
        explain: "Cụm trạng từ chỉ thời gian <b>In my free time</b> đứng đầu câu, có dấu phẩy ngăn cách. Động từ <b>enjoy</b> luôn theo sau bởi V-ing (danh động từ): enjoy + V-ing."
      },
      {
        sentence: "Nice to meet you, and I hope we can be good friends.",
        explain: "<b>Nice to meet you</b> là cụm chào xã giao thông dụng. <b>hope</b> + mệnh đề (S + can/will...) diễn tả điều mong muốn ở tương lai."
      },
      {
        sentence: "I live with my parents and my younger sister in a small apartment.",
        explain: "Giới từ <b>with</b> diễn tả \"sống cùng ai\". Tính từ so sánh hơn <b>younger</b> (trẻ hơn) dùng để chỉ em gái. Giới từ <b>in</b> + nơi chốn cụ thể."
      },
      {
        sentence: "Every morning, I wake up early and go for a short run before breakfast.",
        explain: "<b>Every morning</b> là trạng từ chỉ tần suất đứng đầu câu. Hai động từ thường <b>wake up</b> và <b>go</b> được nối bằng <b>and</b> (thì hiện tại đơn diễn tả thói quen). Giới từ <b>before</b> + danh từ chỉ thời điểm."
      },
      {
        sentence: "After work, I usually meet my friends for coffee or go to the gym.",
        explain: "Cụm giới từ <b>After work</b> đứng đầu câu chỉ thời gian. Trạng từ tần suất <b>usually</b> đứng trước động từ thường. Liên từ <b>or</b> nối hai lựa chọn hành động."
      },
      {
        sentence: "I am also planning to travel to Japan next year to learn about its culture.",
        explain: "Thì hiện tại tiếp diễn <b>am planning</b> diễn tả dự định trong tương lai gần. Cấu trúc <b>plan to + V</b>. Cụm <b>to learn about...</b> là mệnh đề chỉ mục đích (to + V nguyên mẫu)."
      },
      {
        sentence: "Overall, I consider myself a friendly and hard-working person who loves new challenges.",
        explain: "<b>Overall</b> là trạng từ mở đầu để tổng kết. Cấu trúc <b>consider + tân ngữ + danh từ/tính từ</b> nghĩa là \"coi ai/cái gì là...\". Đại từ quan hệ <b>who</b> dùng để mô tả thêm cho \"person\"."
      }
    ],
    speaking: [
      {
        cues: "name / age",
        question: "What's your name and how old are you?",
        vi: "Bạn tên gì và bao nhiêu tuổi?",
        hint: "Dùng cấu trúc <b>My name is... and I am ... years old.</b>"
      },
      {
        cues: "from / currently live",
        question: "Where are you from and where do you currently live?",
        vi: "Bạn đến từ đâu và hiện đang sống ở đâu?",
        hint: "Dùng <b>come from</b> + quê quán, <b>currently live in</b> + nơi ở hiện tại."
      },
      {
        cues: "do / work",
        question: "What do you do for work?",
        vi: "Bạn làm công việc gì?",
        hint: "Dùng <b>work as a/an + nghề nghiệp</b>, có thể thêm <b>at + tên công ty/lĩnh vực</b>."
      },
      {
        cues: "usually / free time",
        question: "What do you usually do in your free time?",
        vi: "Lúc rảnh bạn thường làm gì?",
        hint: "Dùng <b>In my free time, I enjoy + V-ing...</b>, liệt kê 2 hoạt động nối bằng <b>and</b>."
      },
      {
        cues: "daily routine / morning, after work",
        question: "What does your daily routine look like — morning and after work?",
        vi: "Thói quen hằng ngày của bạn ra sao — buổi sáng và sau giờ làm?",
        hint: "Dùng <b>Every morning, I...</b> và <b>After work, I usually...</b>."
      },
      {
        cues: "travel plans / why",
        question: "Do you have any travel plans? Why do you want to go there?",
        vi: "Bạn có dự định đi du lịch không? Vì sao bạn muốn đến đó?",
        hint: "Dùng <b>I am planning to travel to... to + V (mục đích)</b>."
      },
      {
        cues: "describe / personality",
        question: "How would you describe your own personality in one sentence?",
        vi: "Bạn sẽ mô tả tính cách của mình như thế nào trong một câu?",
        hint: "Dùng <b>I consider myself a/an + tính từ + person who + động từ...</b>."
      }
    ]
  },
  {
    date: "2026-12-01",
    topic: "Gia đình (Family)",
    sentences: [
      {
        en: "My family has four members: my father, my mother, my older brother, and me.",
        ipa: "/maɪ ˈfæməli hæz fɔːr ˈmɛmbərz: maɪ ˈfɑːðər, maɪ ˈmʌðər, maɪ ˈoʊldər ˈbrʌðər, ənd mi/",
        vi: "Gia đình tôi có bốn thành viên: bố, mẹ, anh trai và tôi."
      },
      {
        en: "My father is fifty-two years old and he works as an accountant at a bank.",
        ipa: "/maɪ ˈfɑːðər ɪz ˈfɪfti tu jɪrz oʊld ənd hi wɜːrks æz ən əˈkaʊntənt æt ə bæŋk/",
        vi: "Bố tôi năm mươi hai tuổi và làm kế toán tại một ngân hàng."
      },
      {
        en: "My mother is a housewife, but she used to be a teacher before I was born.",
        ipa: "/maɪ ˈmʌðər ɪz ə ˈhaʊswaɪf, bʌt ʃi juːzd tu bi ə ˈtiːtʃər bɪˈfɔːr aɪ wəz bɔːrn/",
        vi: "Mẹ tôi là nội trợ, nhưng trước khi tôi ra đời mẹ từng là giáo viên."
      },
      {
        en: "My older brother is married and has a two-year-old daughter.",
        ipa: "/maɪ ˈoʊldər ˈbrʌðər ɪz ˈmærid ənd hæz ə tu jɪr oʊld ˈdɔːtər/",
        vi: "Anh trai tôi đã kết hôn và có một cô con gái hai tuổi."
      },
      {
        en: "We usually gather for a big family dinner every Sunday evening.",
        ipa: "/wi ˈjuʒuəli ˈɡæðər fɔːr ə bɪɡ ˈfæməli ˈdɪnər ˈɛvri ˈsʌndeɪ ˈiːvnɪŋ/",
        vi: "Chúng tôi thường tụ họp ăn tối gia đình vào mỗi tối Chủ nhật."
      },
      {
        en: "My grandparents live in the countryside, so we visit them once a month.",
        ipa: "/maɪ ˈɡrænpɛrənts lɪv ɪn ðə ˈkʌntriˌsaɪd, soʊ wi ˈvɪzɪt ðɛm wʌns ə mʌnθ/",
        vi: "Ông bà tôi sống ở vùng quê, nên chúng tôi ghé thăm một tháng một lần."
      },
      {
        en: "I get along very well with my brother, even though we sometimes argue about small things.",
        ipa: "/aɪ ɡɛt əˈlɔːŋ ˈvɛri wɛl wɪð maɪ ˈbrʌðər, ˈiːvən ðoʊ wi ˈsʌmtaɪmz ˈɑːrɡju əˈbaʊt smɔːl θɪŋz/",
        vi: "Tôi rất hòa hợp với anh trai, mặc dù đôi khi chúng tôi cãi nhau về những chuyện nhỏ nhặt."
      },
      {
        en: "My parents always encourage me to follow my own dreams.",
        ipa: "/maɪ ˈpɛrənts ˈɔːlweɪz ɪnˈkɜːrɪdʒ mi tu ˈfɑːloʊ maɪ oʊn driːmz/",
        vi: "Bố mẹ tôi luôn khuyến khích tôi theo đuổi ước mơ của chính mình."
      },
      {
        en: "I feel very grateful to have such a loving and supportive family.",
        ipa: "/aɪ fiːl ˈvɛri ˈɡreɪtfəl tu hæv sʌtʃ ə ˈlʌvɪŋ ənd səˈpɔːrtɪv ˈfæməli/",
        vi: "Tôi cảm thấy rất biết ơn vì có một gia đình yêu thương và luôn ủng hộ mình."
      },
      {
        en: "Family is the most important thing in my life.",
        ipa: "/ˈfæməli ɪz ðə moʊst ɪmˈpɔːrtənt θɪŋ ɪn maɪ laɪf/",
        vi: "Gia đình là điều quan trọng nhất trong cuộc đời tôi."
      }
    ],
    vocabulary: [
      { word: "family", ipa: "/ˈfæməli/", type: "n", meaning: "gia đình" },
      { word: "member", ipa: "/ˈmɛmbər/", type: "n", meaning: "thành viên" },
      { word: "accountant", ipa: "/əˈkaʊntənt/", type: "n", meaning: "kế toán viên" },
      { word: "housewife", ipa: "/ˈhaʊswaɪf/", type: "n", meaning: "người nội trợ" },
      { word: "used to", ipa: "/juːzd tu/", type: "v phrase", meaning: "đã từng (làm gì trong quá khứ)" },
      { word: "married", ipa: "/ˈmærid/", type: "adj", meaning: "đã kết hôn" },
      { word: "gather", ipa: "/ˈɡæðər/", type: "v", meaning: "tụ họp" },
      { word: "grandparents", ipa: "/ˈɡrænpɛrənts/", type: "n", meaning: "ông bà" },
      { word: "countryside", ipa: "/ˈkʌntriˌsaɪd/", type: "n", meaning: "vùng quê, nông thôn" },
      { word: "get along with", ipa: "/ɡɛt əˈlɔːŋ wɪð/", type: "phrasal verb", meaning: "hòa hợp với" },
      { word: "argue", ipa: "/ˈɑːrɡju/", type: "v", meaning: "cãi nhau, tranh luận" },
      { word: "encourage", ipa: "/ɪnˈkɜːrɪdʒ/", type: "v", meaning: "khuyến khích" },
      { word: "grateful", ipa: "/ˈɡreɪtfəl/", type: "adj", meaning: "biết ơn" },
      { word: "supportive", ipa: "/səˈpɔːrtɪv/", type: "adj", meaning: "luôn ủng hộ, hỗ trợ" },
      { word: "follow one's dreams", ipa: "/ˈfɑːloʊ wʌnz driːmz/", type: "phrase", meaning: "theo đuổi ước mơ" }
    ],
    grammar: [
      {
        sentence: "My family has four members: my father, my mother, my older brother, and me.",
        explain: "Dấu hai chấm <b>:</b> dùng để liệt kê chi tiết. <b>family</b> là danh từ tập hợp, chia động từ số ít <b>has</b>."
      },
      {
        sentence: "My father is fifty-two years old and he works as an accountant at a bank.",
        explain: "Cấu trúc tuổi <b>S + is + số tuổi + years old</b>; liên từ <b>and</b> nối hai mệnh đề. <b>work as</b> + nghề nghiệp."
      },
      {
        sentence: "My mother is a housewife, but she used to be a teacher before I was born.",
        explain: "Liên từ <b>but</b> thể hiện sự tương phản. Cấu trúc <b>used to + V</b> diễn tả thói quen/tình trạng trong quá khứ không còn đúng ở hiện tại. <b>before</b> + mệnh đề quá khứ đơn."
      },
      {
        sentence: "My older brother is married and has a two-year-old daughter.",
        explain: "Tính từ <b>married</b> đứng sau động từ <b>to be</b>. Tính từ ghép <b>two-year-old</b> (số + danh từ + old) bổ nghĩa cho danh từ đứng sau."
      },
      {
        sentence: "We usually gather for a big family dinner every Sunday evening.",
        explain: "Trạng từ tần suất <b>usually</b> đứng trước động từ thường. <b>every + thời gian</b> chỉ sự lặp lại đều đặn."
      },
      {
        sentence: "My grandparents live in the countryside, so we visit them once a month.",
        explain: "Liên từ <b>so</b> chỉ kết quả. Cụm <b>once a month</b> là cấu trúc tần suất (once/twice + a + đơn vị thời gian)."
      },
      {
        sentence: "I get along very well with my brother, even though we sometimes argue about small things.",
        explain: "Phrasal verb <b>get along well with</b> (hòa hợp với). Liên từ nhượng bộ <b>even though</b> + mệnh đề, dùng khi hai vế có ý trái ngược nhau."
      },
      {
        sentence: "My parents always encourage me to follow my own dreams.",
        explain: "Cấu trúc <b>encourage + tân ngữ + to V</b> nghĩa là khuyến khích ai làm gì."
      },
      {
        sentence: "I feel very grateful to have such a loving and supportive family.",
        explain: "Cấu trúc <b>feel + tính từ + to V</b>. <b>such a + tính từ + danh từ</b> dùng để nhấn mạnh mức độ."
      },
      {
        sentence: "Family is the most important thing in my life.",
        explain: "Cấu trúc so sánh nhất: <b>the most + tính từ dài + danh từ</b>."
      }
    ],
    speaking: [
      {
        cues: "family members / how many",
        question: "How many people are there in your family?",
        vi: "Gia đình bạn có bao nhiêu người?",
        hint: "Dùng <b>There are ... people in my family: ...</b>"
      },
      {
        cues: "father / job",
        question: "What does your father do for a living?",
        vi: "Bố bạn làm nghề gì?",
        hint: "Dùng <b>He works as a/an + nghề nghiệp</b>."
      },
      {
        cues: "mother / used to",
        question: "What did your mother use to do before she got married?",
        vi: "Trước khi lập gia đình mẹ bạn từng làm gì?",
        hint: "Dùng <b>used to + V</b> để nói về thói quen/công việc trong quá khứ."
      },
      {
        cues: "siblings / get along",
        question: "Do you get along well with your siblings?",
        vi: "Bạn có hòa hợp với anh chị em của mình không?",
        hint: "Dùng <b>get along (very) well with...</b>, có thể thêm <b>even though...</b>."
      },
      {
        cues: "family / gather / when",
        question: "When does your family usually gather together?",
        vi: "Gia đình bạn thường tụ họp khi nào?",
        hint: "Dùng <b>We usually gather + thời gian</b>."
      },
      {
        cues: "grandparents / live",
        question: "Where do your grandparents live, and how often do you visit them?",
        vi: "Ông bà bạn sống ở đâu và bạn ghé thăm bao lâu một lần?",
        hint: "Dùng <b>live in + nơi chốn</b>, tần suất <b>once a week/month</b>."
      },
      {
        cues: "parents / encourage",
        question: "How do your parents encourage you in life?",
        vi: "Bố mẹ khuyến khích bạn như thế nào trong cuộc sống?",
        hint: "Dùng <b>encourage + tân ngữ + to V</b>."
      }
    ]
  },
  {
    date: "2026-12-02",
    topic: "Đồ ăn & Nhà hàng (Food & Dining)",
    sentences: [
      {
        en: "I usually have a light breakfast, such as bread and eggs, before going to work.",
        ipa: "/aɪ ˈjuʒuəli hæv ə laɪt ˈbrɛkfəst, sʌtʃ æz brɛd ənd ɛɡz, bɪˈfɔːr ˈɡoʊɪŋ tu wɜːrk/",
        vi: "Tôi thường ăn sáng nhẹ, chẳng hạn như bánh mì và trứng, trước khi đi làm."
      },
      {
        en: "For lunch, I often order a bowl of noodle soup near my office.",
        ipa: "/fɔːr lʌntʃ, aɪ ˈɔːfən ˈɔːrdər ə boʊl ʌv ˈnuːdəl suːp nɪr maɪ ˈɔːfɪs/",
        vi: "Vào buổi trưa, tôi thường gọi một tô mì/phở gần văn phòng."
      },
      {
        en: "My favorite dish is grilled fish with steamed rice and fresh vegetables.",
        ipa: "/maɪ ˈfeɪvərɪt dɪʃ ɪz ɡrɪld fɪʃ wɪð stiːmd raɪs ənd frɛʃ ˈvɛdʒtəbəlz/",
        vi: "Món ăn yêu thích của tôi là cá nướng với cơm hấp và rau tươi."
      },
      {
        en: "Last weekend, I tried a new restaurant that serves spicy Thai food.",
        ipa: "/læst ˈwiːkɛnd, aɪ traɪd ə nu ˈrɛstərɑːnt ðæt sɜːrvz ˈspaɪsi taɪ fuːd/",
        vi: "Cuối tuần trước, tôi đã thử một nhà hàng mới chuyên phục vụ món Thái cay."
      },
      {
        en: "The waiter recommended a special dish, so I decided to order it.",
        ipa: "/ðə ˈweɪtər ˌrɛkəˈmɛndɪd ə ˈspɛʃəl dɪʃ, soʊ aɪ dɪˈsaɪdɪd tu ˈɔːrdər ɪt/",
        vi: "Người phục vụ đã giới thiệu một món đặc biệt, nên tôi quyết định gọi món đó."
      },
      {
        en: "The food was delicious, but the portion was a bit too small for the price.",
        ipa: "/ðə fuːd wəz dɪˈlɪʃəs, bʌt ðə ˈpɔːrʃən wəz ə bɪt tu smɔːl fɔːr ðə praɪs/",
        vi: "Đồ ăn rất ngon, nhưng khẩu phần hơi ít so với giá tiền."
      },
      {
        en: "I always ask for the bill in English when I eat at a foreign restaurant.",
        ipa: "/aɪ ˈɔːlweɪz æsk fɔːr ðə bɪl ɪn ˈɪŋɡlɪʃ wɛn aɪ iːt æt ə ˈfɔːrɪn ˈrɛstərɑːnt/",
        vi: "Tôi luôn xin thanh toán bằng tiếng Anh khi ăn ở nhà hàng nước ngoài."
      },
      {
        en: "I try to avoid fast food because it's not very healthy.",
        ipa: "/aɪ traɪ tu əˈvɔɪd fæst fuːd bɪˈkɔːz ɪts nɑːt ˈvɛri ˈhɛlθi/",
        vi: "Tôi cố gắng tránh đồ ăn nhanh vì nó không tốt cho sức khỏe lắm."
      },
      {
        en: "On special occasions, my family likes to go out for a nice dinner together.",
        ipa: "/ɑːn ˈspɛʃəl əˈkeɪʒənz, maɪ ˈfæməli laɪks tu ɡoʊ aʊt fɔːr ə naɪs ˈdɪnər təˈɡɛðər/",
        vi: "Vào những dịp đặc biệt, gia đình tôi thích cùng nhau đi ăn tối bên ngoài."
      },
      {
        en: "Trying new dishes is one of the best ways to learn about a different culture.",
        ipa: "/ˈtraɪɪŋ nu ˈdɪʃɪz ɪz wʌn ʌv ðə bɛst weɪz tu lɜːrn əˈbaʊt ə ˈdɪfərənt ˈkʌltʃər/",
        vi: "Thử các món ăn mới là một trong những cách tốt nhất để tìm hiểu một nền văn hóa khác."
      }
    ],
    vocabulary: [
      { word: "light breakfast", ipa: "/laɪt ˈbrɛkfəst/", type: "phrase", meaning: "bữa sáng nhẹ" },
      { word: "order", ipa: "/ˈɔːrdər/", type: "v", meaning: "gọi món, đặt hàng" },
      { word: "favorite dish", ipa: "/ˈfeɪvərɪt dɪʃ/", type: "n phrase", meaning: "món ăn yêu thích" },
      { word: "steamed rice", ipa: "/stiːmd raɪs/", type: "n", meaning: "cơm hấp/cơm trắng" },
      { word: "vegetable", ipa: "/ˈvɛdʒtəbəl/", type: "n", meaning: "rau củ" },
      { word: "spicy", ipa: "/ˈspaɪsi/", type: "adj", meaning: "cay" },
      { word: "recommend", ipa: "/ˌrɛkəˈmɛnd/", type: "v", meaning: "giới thiệu, đề xuất" },
      { word: "portion", ipa: "/ˈpɔːrʃən/", type: "n", meaning: "khẩu phần" },
      { word: "bill", ipa: "/bɪl/", type: "n", meaning: "hóa đơn" },
      { word: "fast food", ipa: "/fæst fuːd/", type: "n", meaning: "đồ ăn nhanh" },
      { word: "healthy", ipa: "/ˈhɛlθi/", type: "adj", meaning: "lành mạnh, tốt cho sức khỏe" },
      { word: "special occasion", ipa: "/ˈspɛʃəl əˈkeɪʒən/", type: "n phrase", meaning: "dịp đặc biệt" },
      { word: "go out for dinner", ipa: "/ɡoʊ aʊt fɔːr ˈdɪnər/", type: "phrase", meaning: "đi ăn tối bên ngoài" },
      { word: "avoid", ipa: "/əˈvɔɪd/", type: "v", meaning: "tránh" },
      { word: "try", ipa: "/traɪ/", type: "v", meaning: "thử" }
    ],
    grammar: [
      {
        sentence: "I usually have a light breakfast, such as bread and eggs, before going to work.",
        explain: "<b>such as</b> dùng để đưa ra ví dụ. <b>before + V-ing</b> nghĩa là trước khi làm gì."
      },
      {
        sentence: "For lunch, I often order a bowl of noodle soup near my office.",
        explain: "Cụm trạng từ chỉ thời gian <b>For lunch</b> đứng đầu câu. Trạng từ tần suất <b>often</b> đứng trước động từ thường."
      },
      {
        sentence: "My favorite dish is grilled fish with steamed rice and fresh vegetables.",
        explain: "Cấu trúc <b>My favorite... is...</b> để nêu sở thích. Giới từ <b>with</b> liệt kê món ăn kèm."
      },
      {
        sentence: "Last weekend, I tried a new restaurant that serves spicy Thai food.",
        explain: "Thì quá khứ đơn <b>tried</b> diễn tả hành động đã xảy ra. Mệnh đề quan hệ <b>that serves...</b> bổ nghĩa cho danh từ đứng trước."
      },
      {
        sentence: "The waiter recommended a special dish, so I decided to order it.",
        explain: "Thì quá khứ đơn <b>recommended</b>, <b>decided</b>. Liên từ <b>so</b> chỉ kết quả. Cấu trúc <b>decide to + V</b>."
      },
      {
        sentence: "The food was delicious, but the portion was a bit too small for the price.",
        explain: "Liên từ <b>but</b> thể hiện sự tương phản. Cấu trúc <b>a bit too + tính từ</b> diễn tả mức độ hơi quá."
      },
      {
        sentence: "I always ask for the bill in English when I eat at a foreign restaurant.",
        explain: "Trạng từ <b>always</b> + động từ thường. <b>ask for</b> + danh từ. <b>when</b> mở đầu mệnh đề chỉ thời gian/hoàn cảnh."
      },
      {
        sentence: "I try to avoid fast food because it's not very healthy.",
        explain: "Cấu trúc <b>try to + V</b> (cố gắng làm gì). Liên từ <b>because</b> giải thích lý do."
      },
      {
        sentence: "On special occasions, my family likes to go out for a nice dinner together.",
        explain: "Cụm giới từ <b>On special occasions</b> chỉ thời điểm, đứng đầu câu. Cấu trúc <b>like to + V</b>."
      },
      {
        sentence: "Trying new dishes is one of the best ways to learn about a different culture.",
        explain: "Danh động từ <b>Trying new dishes</b> làm chủ ngữ của câu. Cấu trúc so sánh nhất <b>one of the best ways to + V</b>."
      }
    ],
    speaking: [
      {
        cues: "breakfast / usually",
        question: "What do you usually have for breakfast?",
        vi: "Bạn thường ăn gì vào bữa sáng?",
        hint: "Dùng <b>I usually have + món ăn, such as...</b>"
      },
      {
        cues: "favorite dish / why",
        question: "What is your favorite dish and why do you like it?",
        vi: "Món ăn yêu thích của bạn là gì và vì sao bạn thích nó?",
        hint: "Dùng <b>My favorite dish is... with...</b>"
      },
      {
        cues: "new restaurant / recently",
        question: "Have you tried any new restaurant recently?",
        vi: "Gần đây bạn có thử nhà hàng mới nào không?",
        hint: "Dùng thì quá khứ đơn: <b>I tried a new restaurant that...</b>"
      },
      {
        cues: "food / opinion",
        question: "What did you think about the food and the price?",
        vi: "Bạn nghĩ sao về món ăn và giá cả?",
        hint: "Dùng <b>The food was..., but...</b>"
      },
      {
        cues: "fast food / avoid",
        question: "Do you eat fast food often, or do you try to avoid it?",
        vi: "Bạn có hay ăn đồ ăn nhanh không, hay bạn cố tránh nó?",
        hint: "Dùng <b>try to avoid... because...</b>"
      },
      {
        cues: "special occasion / family dinner",
        question: "What do you do with your family on special occasions?",
        vi: "Gia đình bạn làm gì vào những dịp đặc biệt?",
        hint: "Dùng <b>On special occasions, my family likes to...</b>"
      },
      {
        cues: "new dishes / culture",
        question: "Why is trying new dishes a good way to learn about culture?",
        vi: "Vì sao thử món ăn mới là cách tốt để tìm hiểu văn hóa?",
        hint: "Dùng <b>Trying new dishes is one of the best ways to...</b>"
      }
    ]
  },
  {
    date: "2026-12-03",
    topic: "Thời tiết & Các mùa (Weather & Seasons)",
    sentences: [
      {
        en: "Vietnam has a tropical climate with four seasons in the north.",
        ipa: "/ˌviɛtˈnɑːm hæz ə ˈtrɑːpɪkəl ˈklaɪmət wɪð fɔːr ˈsiːzənz ɪn ðə nɔːrθ/",
        vi: "Việt Nam có khí hậu nhiệt đới với bốn mùa ở miền Bắc."
      },
      {
        en: "Summer here is extremely hot and humid, especially in July and August.",
        ipa: "/ˈsʌmər hɪr ɪz ɪkˈstriːmli hɑːt ənd ˈhjuːmɪd, ɪˈspɛʃəli ɪn dʒʊˈlaɪ ənd ˈɔːɡəst/",
        vi: "Mùa hè ở đây rất nóng và ẩm, đặc biệt là vào tháng Bảy và tháng Tám."
      },
      {
        en: "It usually rains heavily during the monsoon season from June to September.",
        ipa: "/ɪt ˈjuʒuəli reɪnz ˈhɛvɪli ˈdʊrɪŋ ðə mɑːnˈsuːn ˈsiːzən frʌm dʒun tu sɛpˈtɛmbər/",
        vi: "Trời thường mưa rất to trong mùa mưa, từ tháng Sáu đến tháng Chín."
      },
      {
        en: "I always carry an umbrella with me because the weather can change suddenly.",
        ipa: "/aɪ ˈɔːlweɪz ˈkæri ən ʌmˈbrɛlə wɪð mi bɪˈkɔːz ðə ˈwɛðər kæn tʃeɪndʒ ˈsʌdənli/",
        vi: "Tôi luôn mang theo ô vì thời tiết có thể thay đổi đột ngột."
      },
      {
        en: "Autumn is my favorite season because the weather becomes cooler and drier.",
        ipa: "/ˈɔːtəm ɪz maɪ ˈfeɪvərɪt ˈsiːzən bɪˈkɔːz ðə ˈwɛðər bɪˈkʌmz ˈkulər ənd ˈdraɪər/",
        vi: "Mùa thu là mùa tôi yêu thích nhất vì thời tiết trở nên mát mẻ và khô ráo hơn."
      },
      {
        en: "In winter, the temperature can drop below fifteen degrees Celsius in the north.",
        ipa: "/ɪn ˈwɪntər, ðə ˈtɛmprətʃər kæn drɑːp bɪˈloʊ ˈfɪftiːn dɪˈɡriz ˈsɛlsiəs ɪn ðə nɔːrθ/",
        vi: "Vào mùa đông, nhiệt độ ở miền Bắc có thể xuống dưới mười lăm độ C."
      },
      {
        en: "I have to wear a thick jacket and a scarf when it gets that cold.",
        ipa: "/aɪ hæv tu wɛr ə θɪk ˈdʒækɪt ənd ə skɑːrf wɛn ɪt ɡɛts ðæt koʊld/",
        vi: "Tôi phải mặc áo khoác dày và quàng khăn khi trời lạnh như vậy."
      },
      {
        en: "Before I leave the house, I always check the weather forecast on my phone.",
        ipa: "/bɪˈfɔːr aɪ liv ðə haʊs, aɪ ˈɔːlweɪz tʃɛk ðə ˈwɛðər ˈfɔːrkæst ɑːn maɪ foʊn/",
        vi: "Trước khi ra khỏi nhà, tôi luôn kiểm tra dự báo thời tiết trên điện thoại."
      },
      {
        en: "If it is sunny at the weekend, I usually go for a walk in the park.",
        ipa: "/ɪf ɪt ɪz ˈsʌni æt ðə ˈwiːkɛnd, aɪ ˈjuʒuəli ɡoʊ fɔːr ə wɔːk ɪn ðə pɑːrk/",
        vi: "Nếu trời nắng vào cuối tuần, tôi thường đi dạo trong công viên."
      },
      {
        en: "No matter what the weather is like, I try to stay positive every day.",
        ipa: "/noʊ ˈmætər wʌt ðə ˈwɛðər ɪz laɪk, aɪ traɪ tu steɪ ˈpɑːzətɪv ˈɛvri deɪ/",
        vi: "Dù thời tiết có ra sao, tôi vẫn cố gắng giữ tinh thần lạc quan mỗi ngày."
      }
    ],
    vocabulary: [
      { word: "climate", ipa: "/ˈklaɪmət/", type: "n", meaning: "khí hậu" },
      { word: "humid", ipa: "/ˈhjuːmɪd/", type: "adj", meaning: "ẩm" },
      { word: "monsoon season", ipa: "/mɑːnˈsuːn ˈsiːzən/", type: "n", meaning: "mùa mưa" },
      { word: "umbrella", ipa: "/ʌmˈbrɛlə/", type: "n", meaning: "cái ô/dù" },
      { word: "suddenly", ipa: "/ˈsʌdənli/", type: "adv", meaning: "đột ngột" },
      { word: "cooler", ipa: "/ˈkulər/", type: "adj (so sánh hơn)", meaning: "mát hơn" },
      { word: "temperature", ipa: "/ˈtɛmprətʃər/", type: "n", meaning: "nhiệt độ" },
      { word: "degrees Celsius", ipa: "/dɪˈɡriz ˈsɛlsiəs/", type: "n", meaning: "độ C" },
      { word: "jacket", ipa: "/ˈdʒækɪt/", type: "n", meaning: "áo khoác" },
      { word: "scarf", ipa: "/skɑːrf/", type: "n", meaning: "khăn quàng cổ" },
      { word: "weather forecast", ipa: "/ˈwɛðər ˈfɔːrkæst/", type: "n", meaning: "dự báo thời tiết" },
      { word: "sunny", ipa: "/ˈsʌni/", type: "adj", meaning: "nắng" },
      { word: "go for a walk", ipa: "/ɡoʊ fɔːr ə wɔːk/", type: "phrase", meaning: "đi dạo" },
      { word: "no matter what", ipa: "/noʊ ˈmætər wʌt/", type: "phrase", meaning: "dù cho thế nào" },
      { word: "positive", ipa: "/ˈpɑːzətɪv/", type: "adj", meaning: "tích cực, lạc quan" }
    ],
    grammar: [
      {
        sentence: "Vietnam has a tropical climate with four seasons in the north.",
        explain: "Thì hiện tại đơn diễn tả sự thật địa lý. Cụm giới từ <b>with four seasons</b> bổ nghĩa cho <b>climate</b>."
      },
      {
        sentence: "Summer here is extremely hot and humid, especially in July and August.",
        explain: "Trạng từ nhấn mạnh <b>extremely</b> + tính từ. <b>especially in + thời gian</b> để nhấn mạnh."
      },
      {
        sentence: "It usually rains heavily during the monsoon season from June to September.",
        explain: "Trạng từ <b>heavily</b> bổ nghĩa cho động từ <b>rains</b>. Cấu trúc <b>during + danh từ</b> và <b>from...to...</b> chỉ khoảng thời gian."
      },
      {
        sentence: "I always carry an umbrella with me because the weather can change suddenly.",
        explain: "Trạng từ <b>always</b> + động từ thường. Liên từ <b>because</b> giải thích lý do. <b>can</b> diễn tả khả năng."
      },
      {
        sentence: "Autumn is my favorite season because the weather becomes cooler and drier.",
        explain: "Liên từ <b>because</b> giải thích lý do thích mùa thu. Động từ <b>becomes</b> + tính từ so sánh hơn (<b>cooler, drier</b>)."
      },
      {
        sentence: "In winter, the temperature can drop below fifteen degrees Celsius in the north.",
        explain: "<b>can</b> diễn tả khả năng xảy ra. Cấu trúc <b>drop below + số</b> nghĩa là giảm xuống dưới mức nào đó."
      },
      {
        sentence: "I have to wear a thick jacket and a scarf when it gets that cold.",
        explain: "Cấu trúc <b>have to + V</b> diễn tả sự bắt buộc. <b>when</b> mở đầu mệnh đề chỉ điều kiện/thời gian."
      },
      {
        sentence: "Before I leave the house, I always check the weather forecast on my phone.",
        explain: "Mệnh đề <b>Before + S + V</b> đứng đầu câu, có dấu phẩy ngăn cách. Trạng từ <b>always</b> + động từ thường."
      },
      {
        sentence: "If it is sunny at the weekend, I usually go for a walk in the park.",
        explain: "Câu điều kiện loại 0/1: <b>If + hiện tại đơn, S + hiện tại đơn</b>, diễn tả thói quen theo điều kiện."
      },
      {
        sentence: "No matter what the weather is like, I try to stay positive every day.",
        explain: "Cấu trúc nhượng bộ <b>No matter what + mệnh đề</b>, nghĩa là dù cho điều gì xảy ra. <b>try to + V</b>."
      }
    ],
    speaking: [
      {
        cues: "climate / hometown",
        question: "What is the climate like in your hometown?",
        vi: "Khí hậu ở quê bạn như thế nào?",
        hint: "Dùng <b>My hometown has a ... climate with...</b>"
      },
      {
        cues: "summer / hot",
        question: "What is summer like where you live?",
        vi: "Mùa hè ở nơi bạn sống như thế nào?",
        hint: "Dùng <b>Summer here is extremely + tính từ</b>."
      },
      {
        cues: "rain / when",
        question: "When does it usually rain the most in your area?",
        vi: "Ở khu vực bạn, trời thường mưa nhiều nhất vào lúc nào?",
        hint: "Dùng <b>It usually rains during... from... to...</b>"
      },
      {
        cues: "favorite season / why",
        question: "What is your favorite season and why?",
        vi: "Mùa bạn thích nhất là mùa nào và vì sao?",
        hint: "Dùng <b>... is my favorite season because...</b>"
      },
      {
        cues: "winter / cold",
        question: "How cold does it get in winter where you live?",
        vi: "Mùa đông ở nơi bạn sống lạnh đến mức nào?",
        hint: "Dùng <b>The temperature can drop below...</b>"
      },
      {
        cues: "weather forecast / check",
        question: "Do you usually check the weather forecast before going out?",
        vi: "Bạn có thường kiểm tra dự báo thời tiết trước khi ra ngoài không?",
        hint: "Dùng <b>Before I..., I always check...</b>"
      },
      {
        cues: "sunny weekend / activity",
        question: "What do you like to do when it's sunny at the weekend?",
        vi: "Bạn thích làm gì khi trời nắng vào cuối tuần?",
        hint: "Dùng câu điều kiện: <b>If it is sunny, I usually...</b>"
      }
    ]
  },
  {
    date: "2026-12-04",
    topic: "Mua sắm (Shopping)",
    sentences: [
      {
        en: "I usually go grocery shopping once a week, mostly on Saturday mornings.",
        ipa: "/aɪ ˈjuʒuəli ɡoʊ ˈɡroʊsəri ˈʃɑːpɪŋ wʌns ə wik, ˈmoʊstli ɑːn ˈsætərdeɪ ˈmɔːrnɪŋz/",
        vi: "Tôi thường đi mua sắm đồ tạp hóa một tuần một lần, chủ yếu vào sáng thứ Bảy."
      },
      {
        en: "Before I go shopping, I always make a list of the things I need to buy.",
        ipa: "/bɪˈfɔːr aɪ ɡoʊ ˈʃɑːpɪŋ, aɪ ˈɔːlweɪz meɪk ə lɪst ʌv ðə θɪŋz aɪ nid tu baɪ/",
        vi: "Trước khi đi mua sắm, tôi luôn lập một danh sách những thứ cần mua."
      },
      {
        en: "Yesterday, I went to the supermarket to buy some fruit and household items.",
        ipa: "/ˈjɛstərdeɪ, aɪ wɛnt tu ðə ˈsuːpərˌmɑːrkɪt tu baɪ sʌm fruːt ənd ˈhaʊshoʊld ˈaɪtəmz/",
        vi: "Hôm qua, tôi đã đến siêu thị để mua trái cây và đồ dùng gia đình."
      },
      {
        en: "I found a nice jacket on sale, so I decided to try it on.",
        ipa: "/aɪ faʊnd ə naɪs ˈdʒækɪt ɑːn seɪl, soʊ aɪ dɪˈsaɪdɪd tu traɪ ɪt ɑːn/",
        vi: "Tôi tìm thấy một chiếc áo khoác đẹp đang giảm giá, nên quyết định thử nó."
      },
      {
        en: "The shop assistant asked if I needed a different size.",
        ipa: "/ðə ʃɑːp əˈsɪstənt æskt ɪf aɪ ˈniːdɪd ə ˈdɪfərənt saɪz/",
        vi: "Nhân viên bán hàng hỏi liệu tôi có cần một kích cỡ khác không."
      },
      {
        en: "I compared the prices at two stores before making my final decision.",
        ipa: "/aɪ kəmˈpɛrd ðə ˈpraɪsɪz æt tu stɔːrz bɪˈfɔːr ˈmeɪkɪŋ maɪ ˈfaɪnəl dɪˈsɪʒən/",
        vi: "Tôi đã so sánh giá ở hai cửa hàng trước khi đưa ra quyết định cuối cùng."
      },
      {
        en: "These days, I prefer shopping online because it saves both time and money.",
        ipa: "/ðiz deɪz, aɪ prɪˈfɜːr ˈʃɑːpɪŋ ˈɔːnlaɪn bɪˈkɔːz ɪt seɪvz boʊθ taɪm ənd ˈmʌni/",
        vi: "Dạo này, tôi thích mua sắm trực tuyến hơn vì nó tiết kiệm cả thời gian lẫn tiền bạc."
      },
      {
        en: "However, I still like going to the mall sometimes just to look around.",
        ipa: "/haʊˈɛvər, aɪ stɪl laɪk ˈɡoʊɪŋ tu ðə mɔːl ˈsʌmtaɪmz dʒʌst tu lʊk əˈraʊnd/",
        vi: "Tuy nhiên, thỉnh thoảng tôi vẫn thích đi đến trung tâm thương mại chỉ để dạo xem."
      },
      {
        en: "If the quality is not good, I always ask for a refund or an exchange.",
        ipa: "/ɪf ðə ˈkwɑːləti ɪz nɑːt ɡʊd, aɪ ˈɔːlweɪz æsk fɔːr ə ˈriːfʌnd ɔːr ən ɪksˈtʃeɪndʒ/",
        vi: "Nếu chất lượng không tốt, tôi luôn yêu cầu hoàn tiền hoặc đổi hàng."
      },
      {
        en: "In general, I try to shop wisely and avoid buying things I don't really need.",
        ipa: "/ɪn ˈdʒɛnərəl, aɪ traɪ tu ʃɑːp ˈwaɪzli ənd əˈvɔɪd ˈbaɪɪŋ θɪŋz aɪ doʊnt ˈrɪəli nid/",
        vi: "Nhìn chung, tôi cố gắng mua sắm khôn ngoan và tránh mua những thứ mình không thực sự cần."
      }
    ],
    vocabulary: [
      { word: "grocery shopping", ipa: "/ˈɡroʊsəri ˈʃɑːpɪŋ/", type: "n phrase", meaning: "mua sắm đồ tạp hóa" },
      { word: "make a list", ipa: "/meɪk ə lɪst/", type: "phrase", meaning: "lập danh sách" },
      { word: "supermarket", ipa: "/ˈsuːpərˌmɑːrkɪt/", type: "n", meaning: "siêu thị" },
      { word: "household items", ipa: "/ˈhaʊshoʊld ˈaɪtəmz/", type: "n", meaning: "đồ dùng gia đình" },
      { word: "on sale", ipa: "/ɑːn seɪl/", type: "phrase", meaning: "đang giảm giá" },
      { word: "try on", ipa: "/traɪ ɑːn/", type: "phrasal verb", meaning: "mặc thử" },
      { word: "shop assistant", ipa: "/ʃɑːp əˈsɪstənt/", type: "n", meaning: "nhân viên bán hàng" },
      { word: "compare", ipa: "/kəmˈpɛr/", type: "v", meaning: "so sánh" },
      { word: "prefer", ipa: "/prɪˈfɜːr/", type: "v", meaning: "thích hơn" },
      { word: "save", ipa: "/seɪv/", type: "v", meaning: "tiết kiệm" },
      { word: "mall", ipa: "/mɔːl/", type: "n", meaning: "trung tâm thương mại" },
      { word: "quality", ipa: "/ˈkwɑːləti/", type: "n", meaning: "chất lượng" },
      { word: "refund", ipa: "/ˈriːfʌnd/", type: "n", meaning: "hoàn tiền" },
      { word: "exchange", ipa: "/ɪksˈtʃeɪndʒ/", type: "n", meaning: "đổi hàng" },
      { word: "wisely", ipa: "/ˈwaɪzli/", type: "adv", meaning: "một cách khôn ngoan" }
    ],
    grammar: [
      {
        sentence: "I usually go grocery shopping once a week, mostly on Saturday mornings.",
        explain: "Trạng từ tần suất <b>usually</b> + <b>once a week</b>. <b>mostly on + thời gian</b> bổ nghĩa thêm."
      },
      {
        sentence: "Before I go shopping, I always make a list of the things I need to buy.",
        explain: "Mệnh đề <b>Before + S + V</b> đứng đầu câu. Trạng từ <b>always</b> + động từ thường. Mệnh đề quan hệ rút gọn <b>the things (that) I need to buy</b>."
      },
      {
        sentence: "Yesterday, I went to the supermarket to buy some fruit and household items.",
        explain: "Thì quá khứ đơn <b>went</b> (do có <b>Yesterday</b>). <b>to + V</b> chỉ mục đích."
      },
      {
        sentence: "I found a nice jacket on sale, so I decided to try it on.",
        explain: "Thì quá khứ đơn <b>found, decided</b>. Liên từ <b>so</b> chỉ kết quả. Phrasal verb <b>try on</b>."
      },
      {
        sentence: "The shop assistant asked if I needed a different size.",
        explain: "Câu hỏi gián tiếp (tường thuật câu hỏi Yes/No): <b>asked if + mệnh đề</b>."
      },
      {
        sentence: "I compared the prices at two stores before making my final decision.",
        explain: "Thì quá khứ đơn <b>compared</b>. <b>before + V-ing</b> nghĩa là trước khi làm gì."
      },
      {
        sentence: "These days, I prefer shopping online because it saves both time and money.",
        explain: "<b>These days</b> mở đầu câu chỉ hiện tại. <b>prefer + V-ing</b>. Liên từ <b>because</b> giải thích lý do."
      },
      {
        sentence: "However, I still like going to the mall sometimes just to look around.",
        explain: "Trạng từ liên kết <b>However</b> đứng đầu câu, có dấu phẩy, thể hiện sự tương phản. <b>just to + V</b> chỉ mục đích."
      },
      {
        sentence: "If the quality is not good, I always ask for a refund or an exchange.",
        explain: "Câu điều kiện loại 1: <b>If + hiện tại đơn, S + always + V</b>."
      },
      {
        sentence: "In general, I try to shop wisely and avoid buying things I don't really need.",
        explain: "<b>In general</b> mở đầu câu để tổng kết. <b>try to + V</b>; <b>avoid + V-ing</b>."
      }
    ],
    speaking: [
      {
        cues: "grocery shopping / how often",
        question: "How often do you go grocery shopping?",
        vi: "Bạn đi mua đồ tạp hóa bao lâu một lần?",
        hint: "Dùng <b>I usually go... once a week/month</b>."
      },
      {
        cues: "shopping list / before",
        question: "Do you make a shopping list before you go shopping?",
        vi: "Bạn có lập danh sách trước khi đi mua sắm không?",
        hint: "Dùng <b>Before I go shopping, I always...</b>"
      },
      {
        cues: "last time / bought",
        question: "What did you buy the last time you went shopping?",
        vi: "Lần gần nhất đi mua sắm bạn đã mua gì?",
        hint: "Dùng thì quá khứ đơn: <b>I went to... to buy...</b>"
      },
      {
        cues: "online / in person",
        question: "Do you prefer shopping online or in a store? Why?",
        vi: "Bạn thích mua sắm online hay tại cửa hàng hơn? Vì sao?",
        hint: "Dùng <b>I prefer... because it...</b>"
      },
      {
        cues: "sale / discount",
        question: "Have you ever bought something on sale recently?",
        vi: "Gần đây bạn có mua món gì đang giảm giá không?",
        hint: "Dùng <b>I found... on sale, so I...</b>"
      },
      {
        cues: "bad quality / refund",
        question: "What do you do if the quality of a product is not good?",
        vi: "Bạn sẽ làm gì nếu chất lượng sản phẩm không tốt?",
        hint: "Dùng câu điều kiện: <b>If the quality is not good, I...</b>"
      },
      {
        cues: "shop wisely / avoid",
        question: "How do you try to shop more wisely?",
        vi: "Bạn cố gắng mua sắm khôn ngoan hơn bằng cách nào?",
        hint: "Dùng <b>I try to... and avoid + V-ing...</b>"
      }
    ]
  },
  {
    date: "2026-12-05",
    topic: "Ôn tập tuần 1: Từ vựng & Ngữ pháp (Weekly Review 1 — Vocabulary & Grammar)",
    sentences: [
      {
        en: "This week, I practiced introducing myself in English, talking about my name, age, and job.",
        ipa: "/ðɪs wik, aɪ ˈpræktɪst ˌɪntrəˈdusɪŋ maɪˈsɛlf ɪn ˈɪŋɡlɪʃ, ˈtɔːkɪŋ əˈbaʊt maɪ neɪm, eɪdʒ, ənd dʒɑːb/",
        vi: "Tuần này, tôi đã luyện giới thiệu bản thân bằng tiếng Anh, nói về tên, tuổi và công việc của mình."
      },
      {
        en: "I also learned how to describe my family members and their personalities.",
        ipa: "/aɪ ˈɔːlsoʊ lɜːrnd haʊ tu dɪˈskraɪb maɪ ˈfæməli ˈmɛmbərz ənd ðɛr ˌpɜːrsəˈnælətiz/",
        vi: "Tôi cũng đã học cách mô tả các thành viên trong gia đình và tính cách của họ."
      },
      {
        en: "One useful phrase I picked up is 'get along well with', which means to have a good relationship.",
        ipa: "/wʌn ˈjusfəl freɪz aɪ pɪkt ʌp ɪz ɡɛt əˈlɔːŋ wɛl wɪð, wɪtʃ minz tu hæv ə ɡʊd rɪˈleɪʃənʃɪp/",
        vi: "Một cụm từ hữu ích tôi học được là 'get along well with', nghĩa là có mối quan hệ tốt."
      },
      {
        en: "I remember that 'used to' describes a habit or state that existed in the past but not now.",
        ipa: "/aɪ rɪˈmɛmbər ðæt juːzd tu dɪˈskraɪbz ə ˈhæbɪt ɔːr steɪt ðæt ɪɡˈzɪstɪd ɪn ðə pæst bʌt nɑːt naʊ/",
        vi: "Tôi nhớ rằng 'used to' diễn tả một thói quen hay tình trạng đã có trong quá khứ nhưng không còn ở hiện tại."
      },
      {
        en: "Talking about food, I learned words like 'portion', 'recommend', and 'fast food'.",
        ipa: "/ˈtɔːkɪŋ əˈbaʊt fuːd, aɪ lɜːrnd wɜːrdz laɪk ˈpɔːrʃən, ˌrɛkəˈmɛnd, ənd fæst fuːd/",
        vi: "Nói về đồ ăn, tôi đã học các từ như 'portion' (khẩu phần), 'recommend' (giới thiệu) và 'fast food' (đồ ăn nhanh)."
      },
      {
        en: "I still remember that dish I tried at the new restaurant was spicy but delicious.",
        ipa: "/aɪ stɪl rɪˈmɛmbər ðæt dɪʃ aɪ traɪd æt ðə nu ˈrɛstərɑːnt wəz ˈspaɪsi bʌt dɪˈlɪʃəs/",
        vi: "Tôi vẫn nhớ món ăn mình đã thử ở nhà hàng mới đó cay nhưng rất ngon."
      },
      {
        en: "For the weather topic, I now know how to say 'humid', 'monsoon season', and 'weather forecast'.",
        ipa: "/fɔːr ðə ˈwɛðər ˈtɑːpɪk, aɪ naʊ noʊ haʊ tu seɪ ˈhjuːmɪd, mɑːnˈsuːn ˈsiːzən, ənd ˈwɛðər ˈfɔːrkæst/",
        vi: "Về chủ đề thời tiết, giờ tôi đã biết cách nói 'humid' (ẩm), 'monsoon season' (mùa mưa) và 'weather forecast' (dự báo thời tiết)."
      },
      {
        en: "I also reviewed the structure 'no matter what', which is used to show that something does not change a result.",
        ipa: "/aɪ ˈɔːlsoʊ rɪˈvjud ðə ˈstrʌktʃər noʊ ˈmætər wʌt, wɪtʃ ɪz juzd tu ʃoʊ ðæt ˈsʌmθɪŋ dʌz nɑːt tʃeɪndʒ ə rɪˈzʌlt/",
        vi: "Tôi cũng ôn lại cấu trúc 'no matter what', dùng để cho thấy điều gì đó không làm thay đổi kết quả."
      },
      {
        en: "In the shopping lesson, I learned to compare prices and ask for a refund when needed.",
        ipa: "/ɪn ðə ˈʃɑːpɪŋ ˈlɛsən, aɪ lɜːrnd tu kəmˈpɛr ˈpraɪsɪz ənd æsk fɔːr ə ˈriːfʌnd wɛn ˈniːdɪd/",
        vi: "Trong bài học mua sắm, tôi đã học cách so sánh giá và yêu cầu hoàn tiền khi cần."
      },
      {
        en: "Overall, this week taught me a lot of practical vocabulary that I can use in real conversations.",
        ipa: "/ˌoʊvərˈɔːl, ðɪs wik tɔːt mi ə lɑːt ʌv ˈpræktɪkəl vəˈkæbjəlɛri ðæt aɪ kæn juz ɪn rɪəl ˌkɑːnvərˈseɪʃənz/",
        vi: "Nhìn chung, tuần này đã dạy tôi rất nhiều từ vựng thực tế mà tôi có thể dùng trong các cuộc hội thoại thật."
      }
    ],
    vocabulary: [
      { word: "introduce oneself", ipa: "/ˌɪntrəˈdus wʌnˈsɛlf/", type: "phrase", meaning: "giới thiệu bản thân (Ngày 1)" },
      { word: "get along well with", ipa: "/ɡɛt əˈlɔːŋ wɛl wɪð/", type: "phrase", meaning: "hòa hợp với (Ngày 2)" },
      { word: "used to", ipa: "/juːzd tu/", type: "v phrase", meaning: "đã từng (Ngày 2)" },
      { word: "portion", ipa: "/ˈpɔːrʃən/", type: "n", meaning: "khẩu phần (Ngày 3)" },
      { word: "recommend", ipa: "/ˌrɛkəˈmɛnd/", type: "v", meaning: "giới thiệu, đề xuất (Ngày 3)" },
      { word: "fast food", ipa: "/fæst fuːd/", type: "n", meaning: "đồ ăn nhanh (Ngày 3)" },
      { word: "humid", ipa: "/ˈhjuːmɪd/", type: "adj", meaning: "ẩm (Ngày 4)" },
      { word: "monsoon season", ipa: "/mɑːnˈsuːn ˈsiːzən/", type: "n", meaning: "mùa mưa (Ngày 4)" },
      { word: "weather forecast", ipa: "/ˈwɛðər ˈfɔːrkæst/", type: "n", meaning: "dự báo thời tiết (Ngày 4)" },
      { word: "no matter what", ipa: "/noʊ ˈmætər wʌt/", type: "phrase", meaning: "dù cho thế nào (Ngày 4)" },
      { word: "compare", ipa: "/kəmˈpɛr/", type: "v", meaning: "so sánh (Ngày 5)" },
      { word: "refund", ipa: "/ˈriːfʌnd/", type: "n", meaning: "hoàn tiền (Ngày 5)" },
      { word: "practical", ipa: "/ˈpræktɪkəl/", type: "adj", meaning: "thực tế, thực dụng" }
    ],
    grammar: [
      {
        sentence: "This week, I practiced introducing myself in English, talking about my name, age, and job.",
        explain: "Cấu trúc <b>practice + V-ing</b>. Ôn lại nội dung giới thiệu bản thân (tên, tuổi, nghề nghiệp) đã học ở Ngày 1."
      },
      {
        sentence: "I also learned how to describe my family members and their personalities.",
        explain: "Cấu trúc <b>learn how to + V</b>. Ôn lại chủ đề gia đình ở Ngày 2."
      },
      {
        sentence: "One useful phrase I picked up is 'get along well with', which means to have a good relationship.",
        explain: "Ôn lại phrasal verb <b>get along well with</b> (Ngày 2 – Gia đình): nghĩa là hòa hợp, thân thiết với ai. Mệnh đề quan hệ <b>which means...</b> bổ nghĩa cho cụm từ đứng trước."
      },
      {
        sentence: "I remember that 'used to' describes a habit or state that existed in the past but not now.",
        explain: "Ôn lại cấu trúc <b>used to + V</b> (Ngày 2 – Gia đình): diễn tả thói quen/tình trạng đã có trong quá khứ nhưng không còn đúng ở hiện tại."
      },
      {
        sentence: "Talking about food, I learned words like 'portion', 'recommend', and 'fast food'.",
        explain: "Cụm phân từ <b>Talking about...</b> mở đầu câu (dạng rút gọn của mệnh đề). Ôn từ vựng chủ đề đồ ăn ở Ngày 3."
      },
      {
        sentence: "I still remember that dish I tried at the new restaurant was spicy but delicious.",
        explain: "Mệnh đề quan hệ rút gọn <b>that dish (that) I tried...</b>. Ôn lại chủ đề đồ ăn & nhà hàng ở Ngày 3."
      },
      {
        sentence: "For the weather topic, I now know how to say 'humid', 'monsoon season', and 'weather forecast'.",
        explain: "Cấu trúc <b>know how to + V</b>. Ôn lại từ vựng chủ đề thời tiết ở Ngày 4."
      },
      {
        sentence: "I also reviewed the structure 'no matter what', which is used to show that something does not change a result.",
        explain: "Ôn lại cấu trúc <b>no matter what</b> (Ngày 4 – Thời tiết): dùng để nhấn mạnh điều gì đó không thay đổi kết quả, dù hoàn cảnh ra sao. Mệnh đề quan hệ <b>which is used to...</b> bổ nghĩa."
      },
      {
        sentence: "In the shopping lesson, I learned to compare prices and ask for a refund when needed.",
        explain: "Cấu trúc <b>learn to + V</b>. Ôn lại chủ đề mua sắm ở Ngày 5 (so sánh giá, xin hoàn tiền)."
      },
      {
        sentence: "Overall, this week taught me a lot of practical vocabulary that I can use in real conversations.",
        explain: "Cấu trúc <b>teach + tân ngữ + danh từ</b>. Mệnh đề quan hệ <b>that I can use...</b> bổ nghĩa cho <b>vocabulary</b>."
      }
    ],
    speaking: [
      {
        cues: "family + weather / weekend",
        question: "What does your family usually do together when the weather is nice at the weekend?",
        vi: "Gia đình bạn thường làm gì cùng nhau khi thời tiết đẹp vào cuối tuần?",
        hint: "Kết hợp <b>My family usually...</b> (Ngày 2) và <b>when the weather is...</b> (Ngày 4)."
      },
      {
        cues: "food + shopping / grocery",
        question: "What food do you usually buy when you go grocery shopping?",
        vi: "Bạn thường mua món ăn gì khi đi mua đồ tạp hóa?",
        hint: "Kết hợp từ vựng đồ ăn (Ngày 3) và <b>go grocery shopping</b> (Ngày 5)."
      },
      {
        cues: "introduce / family",
        question: "How would you introduce yourself and your family in one short paragraph?",
        vi: "Bạn sẽ giới thiệu về bản thân và gia đình mình như thế nào trong một đoạn ngắn?",
        hint: "Kết hợp cấu trúc Ngày 1 (giới thiệu bản thân) và Ngày 2 (gia đình)."
      },
      {
        cues: "used to / job",
        question: "Did anyone in your family use to have a different job in the past?",
        vi: "Có ai trong gia đình bạn từng làm công việc khác trong quá khứ không?",
        hint: "Dùng <b>used to + V</b> (ôn Ngày 2)."
      },
      {
        cues: "restaurant / weather",
        question: "Would you rather eat out or cook at home when the weather is bad?",
        vi: "Bạn thích ăn ngoài hay nấu ở nhà khi thời tiết xấu?",
        hint: "Kết hợp chủ đề đồ ăn (Ngày 3) và thời tiết (Ngày 4)."
      },
      {
        cues: "refund / clothes",
        question: "Have you ever asked for a refund because of bad quality?",
        vi: "Bạn đã bao giờ yêu cầu hoàn tiền vì chất lượng kém chưa?",
        hint: "Ôn từ <b>refund</b> và cấu trúc điều kiện (Ngày 5)."
      },
      {
        cues: "no matter what / attitude",
        question: "No matter what the weather is like, what do you usually do to stay positive?",
        vi: "Dù thời tiết thế nào, bạn thường làm gì để giữ tinh thần lạc quan?",
        hint: "Ôn cấu trúc <b>no matter what</b> (Ngày 4)."
      }
    ]
  },
  {
    date: "2026-12-06",
    topic: "Ôn tập tuần 1: Luyện nói tổng hợp (Weekly Review 2 — Speaking Synthesis)",
    sentences: [
      {
        en: "I like my job as a software engineer, but sometimes it can be quite stressful.",
        ipa: "/aɪ laɪk maɪ dʒɑːb æz ə ˈsɔːftwɛr ˌɛndʒɪˈnɪr, bʌt ˈsʌmtaɪmz ɪt kæn bi kwaɪt ˈstrɛsfəl/",
        vi: "Tôi thích công việc kỹ sư phần mềm của mình, nhưng đôi khi nó khá căng thẳng."
      },
      {
        en: "Although I live far from my grandparents, I try to call them every weekend.",
        ipa: "/ɔːlˈðoʊ aɪ lɪv fɑːr frʌm maɪ ˈɡrænpɛrənts, aɪ traɪ tu kɔːl ðɛm ˈɛvri ˈwiːkɛnd/",
        vi: "Mặc dù sống xa ông bà, tôi vẫn cố gắng gọi điện cho họ mỗi cuối tuần."
      },
      {
        en: "It was raining heavily yesterday, so my family decided to cook dinner at home instead of eating out.",
        ipa: "/ɪt wəz ˈreɪnɪŋ ˈhɛvɪli ˈjɛstərdeɪ, soʊ maɪ ˈfæməli dɪˈsaɪdɪd tu kʊk ˈdɪnər æt hoʊm ɪnˈstɛd ʌv ˈiːtɪŋ aʊt/",
        vi: "Hôm qua trời mưa rất to, nên gia đình tôi quyết định nấu ăn ở nhà thay vì đi ăn ngoài."
      },
      {
        en: "I wanted to buy a warm jacket because the weather has become much colder recently.",
        ipa: "/aɪ ˈwɑːntɪd tu baɪ ə wɔːrm ˈdʒækɪt bɪˈkɔːz ðə ˈwɛðər hæz bɪˈkʌm mʌtʃ ˈkoʊldər rɪˈsɛntli/",
        vi: "Tôi muốn mua một chiếc áo khoác ấm vì thời tiết gần đây đã trở nên lạnh hơn nhiều."
      },
      {
        en: "However, all the jackets in that shop were too expensive, so I decided to shop online instead.",
        ipa: "/haʊˈɛvər, ɔːl ðə ˈdʒækɪts ɪn ðæt ʃɑːp wɜːr tu ɪkˈspɛnsɪv, soʊ aɪ dɪˈsaɪdɪd tu ʃɑːp ˈɔːnlaɪn ɪnˈstɛd/",
        vi: "Tuy nhiên, tất cả áo khoác ở cửa hàng đó đều quá đắt, nên tôi quyết định mua sắm trực tuyến thay vào đó."
      },
      {
        en: "My mother used to cook every day, but now she sometimes orders food because she's busy at work.",
        ipa: "/maɪ ˈmʌðər juːzd tu kʊk ˈɛvri deɪ, bʌt naʊ ʃi ˈsʌmtaɪmz ˈɔːrdərz fuːd bɪˈkɔːz ʃiz ˈbɪzi æt wɜːrk/",
        vi: "Mẹ tôi trước đây từng nấu ăn mỗi ngày, nhưng giờ đôi khi mẹ đặt đồ ăn vì bận đi làm."
      },
      {
        en: "In addition to loving spicy food, my brother also enjoys trying dishes from different countries.",
        ipa: "/ɪn əˈdɪʃən tu ˈlʌvɪŋ ˈspaɪsi fuːd, maɪ ˈbrʌðər ˈɔːlsoʊ ɪnˈdʒɔɪz ˈtraɪɪŋ ˈdɪʃɪz frʌm ˈdɪfərənt ˈkʌntriz/",
        vi: "Ngoài việc thích đồ ăn cay, anh trai tôi còn thích thử các món ăn từ nhiều quốc gia khác nhau."
      },
      {
        en: "No matter how busy I am, I always make time to have dinner with my family.",
        ipa: "/noʊ ˈmætər haʊ ˈbɪzi aɪ æm, aɪ ˈɔːlweɪz meɪk taɪm tu hæv ˈdɪnər wɪð maɪ ˈfæməli/",
        vi: "Dù bận rộn đến đâu, tôi vẫn luôn dành thời gian ăn tối cùng gia đình."
      },
      {
        en: "The quality of the shirt I bought was poor, so I went back to the shop to ask for an exchange.",
        ipa: "/ðə ˈkwɑːləti ʌv ðə ʃɜːrt aɪ bɔːt wəz pʊr, soʊ aɪ wɛnt bæk tu ðə ʃɑːp tu æsk fɔːr ən ɪksˈtʃeɪndʒ/",
        vi: "Chất lượng chiếc áo tôi mua khá kém, nên tôi đã quay lại cửa hàng để xin đổi hàng."
      },
      {
        en: "Even though this week was quite busy, I feel grateful because I learned so many useful things about myself, my family, food, weather, and shopping.",
        ipa: "/ˈiːvən ðoʊ ðɪs wik wəz kwaɪt ˈbɪzi, aɪ fiːl ˈɡreɪtfəl bɪˈkɔːz aɪ lɜːrnd soʊ ˈmɛni ˈjusfəl θɪŋz əˈbaʊt maɪˈsɛlf, maɪ ˈfæməli, fuːd, ˈwɛðər, ənd ˈʃɑːpɪŋ/",
        vi: "Dù tuần này khá bận rộn, tôi vẫn cảm thấy biết ơn vì đã học được rất nhiều điều hữu ích về bản thân, gia đình, đồ ăn, thời tiết và mua sắm."
      }
    ],
    vocabulary: [
      { word: "although", ipa: "/ɔːlˈðoʊ/", type: "conj", meaning: "mặc dù" },
      { word: "so", ipa: "/soʊ/", type: "conj", meaning: "vì vậy, nên" },
      { word: "because", ipa: "/bɪˈkɔːz/", type: "conj", meaning: "bởi vì" },
      { word: "however", ipa: "/haʊˈɛvər/", type: "adv", meaning: "tuy nhiên" },
      { word: "instead of", ipa: "/ɪnˈstɛd ʌv/", type: "phrase", meaning: "thay vì" },
      { word: "in addition to", ipa: "/ɪn əˈdɪʃən tu/", type: "phrase", meaning: "ngoài ra, thêm vào đó" },
      { word: "no matter how", ipa: "/noʊ ˈmætər haʊ/", type: "phrase", meaning: "dù cho... đến đâu" },
      { word: "even though", ipa: "/ˈiːvən ðoʊ/", type: "conj", meaning: "mặc dù (nhấn mạnh)" },
      { word: "stressful", ipa: "/ˈstrɛsfəl/", type: "adj", meaning: "căng thẳng" },
      { word: "expensive", ipa: "/ɪkˈspɛnsɪv/", type: "adj", meaning: "đắt đỏ" },
      { word: "recently", ipa: "/ˈriːsəntli/", type: "adv", meaning: "gần đây" },
      { word: "poor quality", ipa: "/pʊr ˈkwɑːləti/", type: "phrase", meaning: "chất lượng kém" }
    ],
    grammar: [
      {
        sentence: "I like my job as a software engineer, but sometimes it can be quite stressful.",
        explain: "Liên từ tương phản <b>but</b> nối hai mệnh đề trái ngược nhau (thích công việc >< căng thẳng)."
      },
      {
        sentence: "Although I live far from my grandparents, I try to call them every weekend.",
        explain: "Liên từ nhượng bộ <b>although</b> đứng đầu câu, theo sau là mệnh đề chính (không dùng thêm <b>but</b>)."
      },
      {
        sentence: "It was raining heavily yesterday, so my family decided to cook dinner at home instead of eating out.",
        explain: "Liên từ chỉ kết quả <b>so</b> nối nguyên nhân (mưa to) với kết quả (nấu ở nhà). <b>instead of + V-ing</b> nghĩa là thay vì làm gì."
      },
      {
        sentence: "I wanted to buy a warm jacket because the weather has become much colder recently.",
        explain: "Liên từ chỉ lý do <b>because</b>. Thì hiện tại hoàn thành <b>has become</b> diễn tả sự thay đổi tính đến hiện tại."
      },
      {
        sentence: "However, all the jackets in that shop were too expensive, so I decided to shop online instead.",
        explain: "Trạng từ liên kết <b>However</b> đứng đầu câu, có dấu phẩy, thể hiện sự tương phản với câu trước. Liên từ <b>so</b> nối kết quả."
      },
      {
        sentence: "My mother used to cook every day, but now she sometimes orders food because she's busy at work.",
        explain: "Liên từ <b>but</b> đối lập giữa quá khứ (<b>used to cook</b>) và hiện tại (<b>now she sometimes orders</b>). Liên từ <b>because</b> giải thích lý do."
      },
      {
        sentence: "In addition to loving spicy food, my brother also enjoys trying dishes from different countries.",
        explain: "Cụm từ nối <b>in addition to + V-ing</b> đứng đầu câu để bổ sung thông tin."
      },
      {
        sentence: "No matter how busy I am, I always make time to have dinner with my family.",
        explain: "Cấu trúc nhượng bộ <b>no matter how + tính từ + S + V</b>, nghĩa là dù... đến đâu."
      },
      {
        sentence: "The quality of the shirt I bought was poor, so I went back to the shop to ask for an exchange.",
        explain: "Liên từ <b>so</b> nối nguyên nhân - kết quả. <b>to + V</b> chỉ mục đích (<b>to ask for...</b>)."
      },
      {
        sentence: "Even though this week was quite busy, I feel grateful because I learned so many useful things about myself, my family, food, weather, and shopping.",
        explain: "Liên từ nhượng bộ mạnh <b>even though</b> đứng đầu câu. Liên từ <b>because</b> giải thích lý do biết ơn. Liệt kê nhiều danh từ nối bằng dấu phẩy và <b>and</b> ở cuối."
      }
    ],
    speaking: [
      {
        cues: "job / weather",
        question: "How does the weather affect your mood at work?",
        vi: "Thời tiết ảnh hưởng đến tâm trạng làm việc của bạn như thế nào?",
        hint: "Kết hợp ý công việc (Ngày 1) và thời tiết (Ngày 4) bằng <b>because</b> hoặc <b>so</b>."
      },
      {
        cues: "family / far away / call",
        question: "How do you stay connected with family members who live far away?",
        vi: "Bạn giữ liên lạc với người thân sống xa như thế nào?",
        hint: "Dùng <b>although/even though...</b> để nối ý khoảng cách và hành động (Ngày 2)."
      },
      {
        cues: "rain / cook at home",
        question: "What do you usually do when it rains and you don't want to go out to eat?",
        vi: "Bạn thường làm gì khi trời mưa và không muốn ra ngoài ăn?",
        hint: "Dùng <b>so</b> để nối thời tiết (Ngày 4) và đồ ăn (Ngày 3): <b>..., so I...</b>"
      },
      {
        cues: "cold weather / buy jacket / online",
        question: "What do you do when the weather gets cold and you need new clothes?",
        vi: "Bạn làm gì khi trời trở lạnh và cần mua quần áo mới?",
        hint: "Kết hợp <b>because</b> (Ngày 4) và mua sắm online (Ngày 5)."
      },
      {
        cues: "busy / family dinner / no matter",
        question: "No matter how busy you are, what do you always make time for?",
        vi: "Dù bận đến đâu, bạn luôn dành thời gian cho điều gì?",
        hint: "Dùng <b>No matter how + tính từ + S + V, S + always...</b>"
      },
      {
        cues: "bad quality / refund / feeling",
        question: "How do you feel and what do you do when you buy something of poor quality?",
        vi: "Bạn cảm thấy thế nào và làm gì khi mua phải hàng kém chất lượng?",
        hint: "Dùng <b>so</b> để nối cảm xúc và hành động (Ngày 5)."
      },
      {
        cues: "this week / grateful / topics",
        question: "Looking back at this whole week, what is one thing you're grateful you learned?",
        vi: "Nhìn lại cả tuần này, điều bạn biết ơn nhất khi học được là gì?",
        hint: "Dùng <b>Even though..., I feel grateful because...</b>"
      }
    ]
  },
  {
    date: "2026-12-07",
    topic: "Du lịch & Phương tiện di chuyển (Travel & Transportation)",
    sentences: [
      {
        en: "Last month, I took a short trip to Da Lat with two of my close friends.",
        ipa: "/læst mʌnθ, aɪ tʊk ə ʃɔːrt trɪp tu dɑː lɑːt wɪð tu ʌv maɪ kloʊs frɛndz/",
        vi: "Tháng trước, tôi đã có một chuyến đi ngắn đến Đà Lạt cùng hai người bạn thân."
      },
      {
        en: "We decided to travel by bus because it was cheaper than flying.",
        ipa: "/wi dɪˈsaɪdɪd tu ˈtrævəl baɪ bʌs bɪˈkɔːz ɪt wəz ˈtʃiːpər ðæn ˈflaɪɪŋ/",
        vi: "Chúng tôi quyết định đi bằng xe buýt vì rẻ hơn đi máy bay."
      },
      {
        en: "The bus ride took about seven hours, but the scenery along the way was beautiful.",
        ipa: "/ðə bʌs raɪd tʊk əˈbaʊt ˈsɛvən ˈaʊərz, bʌt ðə ˈsiːnəri əˈlɔːŋ ðə weɪ wəz ˈbjuːtəfəl/",
        vi: "Chuyến xe mất khoảng bảy tiếng, nhưng phong cảnh dọc đường lại rất đẹp."
      },
      {
        en: "When we arrived, we rented a motorbike to get around the city more easily.",
        ipa: "/wɛn wi əˈraɪvd, wi ˈrɛntɪd ə ˈmoʊtərbaɪk tu ɡɛt əˈraʊnd ðə ˈsɪti mɔːr ˈiːzəli/",
        vi: "Khi đến nơi, chúng tôi thuê một chiếc xe máy để đi lại trong thành phố dễ dàng hơn."
      },
      {
        en: "Riding a motorbike in the mountains was a bit scary at first, but I got used to it quickly.",
        ipa: "/ˈraɪdɪŋ ə ˈmoʊtərbaɪk ɪn ðə ˈmaʊntənz wəz ə bɪt ˈskɛri æt fɜːrst, bʌt aɪ ɡɑːt just tu ɪt ˈkwɪkli/",
        vi: "Lái xe máy trên núi lúc đầu hơi đáng sợ, nhưng tôi nhanh chóng quen với nó."
      },
      {
        en: "We stayed at a small guesthouse that offered a great view of the pine forest.",
        ipa: "/wi steɪd æt ə smɔːl ˈɡɛsthaʊs ðæt ˈɔːfərd ə ɡreɪt vju ʌv ðə paɪn ˈfɔːrɪst/",
        vi: "Chúng tôi ở tại một nhà nghỉ nhỏ có tầm nhìn tuyệt đẹp ra rừng thông."
      },
      {
        en: "Every morning, we woke up early to catch the sunrise before the fog rolled in.",
        ipa: "/ˈɛvri ˈmɔːrnɪŋ, wi woʊk ʌp ˈɜːrli tu kætʃ ðə ˈsʌnraɪz bɪˈfɔːr ðə fɔːɡ roʊld ɪn/",
        vi: "Mỗi buổi sáng, chúng tôi dậy sớm để ngắm bình minh trước khi sương mù kéo đến."
      },
      {
        en: "On the second day, we visited a famous waterfall and took a lot of photos.",
        ipa: "/ɑːn ðə ˈsɛkənd deɪ, wi ˈvɪzɪtɪd ə ˈfeɪməs ˈwɔːtərfɔːl ənd tʊk ə lɑːt ʌv ˈfoʊtoʊz/",
        vi: "Vào ngày thứ hai, chúng tôi ghé thăm một thác nước nổi tiếng và chụp rất nhiều ảnh."
      },
      {
        en: "Unfortunately, our flight back was delayed by two hours because of bad weather.",
        ipa: "/ənˈfɔːrtʃənətli, aʊər flaɪt bæk wəz dɪˈleɪd baɪ tu ˈaʊərz bɪˈkɔːz ʌv bæd ˈwɛðər/",
        vi: "Thật không may, chuyến bay về của chúng tôi bị hoãn hai tiếng vì thời tiết xấu."
      },
      {
        en: "Even so, the whole trip was worth it, and I'm already planning my next adventure.",
        ipa: "/ˈiːvən soʊ, ðə hoʊl trɪp wəz wɜːrθ ɪt, ənd aɪm ɔːlˈrɛdi ˈplænɪŋ maɪ nɛkst ədˈvɛntʃər/",
        vi: "Dù vậy, cả chuyến đi vẫn rất đáng giá, và tôi đã đang lên kế hoạch cho cuộc phiêu lưu tiếp theo."
      }
    ],
    vocabulary: [
      { word: "trip", ipa: "/trɪp/", type: "n", meaning: "chuyến đi" },
      { word: "travel by bus", ipa: "/ˈtrævəl baɪ bʌs/", type: "phrase", meaning: "đi bằng xe buýt" },
      { word: "scenery", ipa: "/ˈsiːnəri/", type: "n", meaning: "phong cảnh" },
      { word: "rent", ipa: "/rɛnt/", type: "v", meaning: "thuê" },
      { word: "motorbike", ipa: "/ˈmoʊtərbaɪk/", type: "n", meaning: "xe máy" },
      { word: "get around", ipa: "/ɡɛt əˈraʊnd/", type: "phrasal verb", meaning: "di chuyển quanh (một khu vực)" },
      { word: "get used to", ipa: "/ɡɛt just tu/", type: "phrase", meaning: "dần quen với" },
      { word: "guesthouse", ipa: "/ˈɡɛsthaʊs/", type: "n", meaning: "nhà nghỉ" },
      { word: "pine forest", ipa: "/paɪn ˈfɔːrɪst/", type: "n", meaning: "rừng thông" },
      { word: "sunrise", ipa: "/ˈsʌnraɪz/", type: "n", meaning: "bình minh" },
      { word: "fog", ipa: "/fɔːɡ/", type: "n", meaning: "sương mù" },
      { word: "waterfall", ipa: "/ˈwɔːtərfɔːl/", type: "n", meaning: "thác nước" },
      { word: "delayed", ipa: "/dɪˈleɪd/", type: "adj", meaning: "bị hoãn, bị trì hoãn" },
      { word: "worth it", ipa: "/wɜːrθ ɪt/", type: "phrase", meaning: "đáng giá" },
      { word: "adventure", ipa: "/ədˈvɛntʃər/", type: "n", meaning: "cuộc phiêu lưu" }
    ],
    grammar: [
      {
        sentence: "Last month, I took a short trip to Da Lat with two of my close friends.",
        explain: "Thì quá khứ đơn <b>took</b> diễn tả hành động đã xảy ra và kết thúc, có mốc thời gian rõ ràng (<b>Last month</b>). Giới từ <b>with</b> + người đi cùng."
      },
      {
        sentence: "We decided to travel by bus because it was cheaper than flying.",
        explain: "Cấu trúc <b>decide to + V</b>. So sánh hơn <b>cheaper than + V-ing</b> (danh động từ đứng sau than khi so sánh hai hành động)."
      },
      {
        sentence: "The bus ride took about seven hours, but the scenery along the way was beautiful.",
        explain: "Cấu trúc <b>take + khoảng thời gian</b> diễn tả việc gì đó mất bao lâu. Liên từ <b>but</b> nối hai ý tương phản."
      },
      {
        sentence: "When we arrived, we rented a motorbike to get around the city more easily.",
        explain: "Mệnh đề thời gian <b>When + S + V (quá khứ)</b> mở đầu câu. Cụm <b>to get around...</b> là mệnh đề chỉ mục đích."
      },
      {
        sentence: "Riding a motorbike in the mountains was a bit scary at first, but I got used to it quickly.",
        explain: "Danh động từ <b>Riding a motorbike...</b> làm chủ ngữ của câu. Cấu trúc <b>get used to + N/V-ing</b> nghĩa là dần quen với điều gì đó."
      },
      {
        sentence: "We stayed at a small guesthouse that offered a great view of the pine forest.",
        explain: "Mệnh đề quan hệ <b>that offered...</b> bổ nghĩa cho <b>guesthouse</b> (đại từ quan hệ thay cho vật)."
      },
      {
        sentence: "Every morning, we woke up early to catch the sunrise before the fog rolled in.",
        explain: "Cụm <b>to catch...</b> là mệnh đề chỉ mục đích. Liên từ thời gian <b>before</b> + mệnh đề quá khứ đơn."
      },
      {
        sentence: "On the second day, we visited a famous waterfall and took a lot of photos.",
        explain: "Cụm giới từ chỉ thời gian <b>On the second day</b> đứng đầu câu. Hai động từ quá khứ được nối bằng <b>and</b>."
      },
      {
        sentence: "Unfortunately, our flight back was delayed by two hours because of bad weather.",
        explain: "Trạng từ <b>Unfortunately</b> mở đầu câu thể hiện thái độ. Câu bị động <b>was delayed by + khoảng thời gian</b>. <b>because of</b> + danh từ (khác với because + mệnh đề)."
      },
      {
        sentence: "Even so, the whole trip was worth it, and I'm already planning my next adventure.",
        explain: "<b>Even so</b> là liên từ nối ý tương phản nhẹ, nghĩa là \"dù vậy\". Thì hiện tại tiếp diễn <b>am planning</b> diễn tả dự định trong tương lai gần."
      }
    ],
    speaking: [
      {
        cues: "last trip / where / who",
        question: "Where did you go on your last trip, and who did you go with?",
        vi: "Chuyến đi gần nhất của bạn là ở đâu, và bạn đi cùng ai?",
        hint: "Dùng <b>Last + thời gian, I took a trip to... with...</b>"
      },
      {
        cues: "means of transport / why",
        question: "How do you usually decide which means of transport to use when you travel?",
        vi: "Bạn thường quyết định dùng phương tiện gì khi đi du lịch như thế nào?",
        hint: "Dùng <b>I decided to... because...</b>"
      },
      {
        cues: "accommodation / stay",
        question: "What kind of place do you usually stay at when you travel?",
        vi: "Bạn thường ở loại chỗ nào khi đi du lịch?",
        hint: "Dùng <b>We stayed at a/an... that + mệnh đề quan hệ</b>"
      },
      {
        cues: "scary / new experience",
        question: "Have you ever done something a bit scary while traveling that you later got used to?",
        vi: "Bạn đã bao giờ làm điều gì hơi đáng sợ khi đi du lịch mà sau đó lại quen chưa?",
        hint: "Dùng <b>...was a bit scary at first, but I got used to it</b>"
      },
      {
        cues: "morning routine / trip",
        question: "What do you usually do first thing in the morning during a trip?",
        vi: "Bạn thường làm gì đầu tiên vào buổi sáng khi đi du lịch?",
        hint: "Dùng <b>Every morning, we + V để + mục đích</b>"
      },
      {
        cues: "delay / bad weather",
        question: "Has your flight or trip ever been delayed? What happened?",
        vi: "Chuyến bay hay chuyến đi của bạn đã từng bị hoãn chưa? Chuyện gì đã xảy ra?",
        hint: "Dùng câu bị động <b>was delayed by/because of...</b>"
      },
      {
        cues: "worth it / next adventure",
        question: "Was your last trip worth it, and what's your next travel plan?",
        vi: "Chuyến đi gần nhất có đáng không, và kế hoạch du lịch tiếp theo của bạn là gì?",
        hint: "Dùng <b>..., and I'm planning to...</b>"
      }
    ]
  },
  {
    date: "2026-12-08",
    topic: "Sức khỏe & Tập luyện (Health & Exercise)",
    sentences: [
      {
        en: "I started going to the gym three months ago to improve my overall health.",
        ipa: "/aɪ ˈstɑːrtɪd ˈɡoʊɪŋ tu ðə dʒɪm θriː mʌnθs əˈɡoʊ tu ɪmˈpruːv maɪ ˌoʊvərˈɔːl hɛlθ/",
        vi: "Tôi bắt đầu đến phòng tập ba tháng trước để cải thiện sức khỏe tổng thể."
      },
      {
        en: "At first, I could barely run for five minutes without feeling exhausted.",
        ipa: "/æt fɜːrst, aɪ kʊd ˈbɛrli rʌn fɔːr faɪv ˈmɪnəts wɪðˈaʊt ˈfiːlɪŋ ɪɡˈzɔːstɪd/",
        vi: "Lúc đầu, tôi hầu như không thể chạy nổi năm phút mà không thấy kiệt sức."
      },
      {
        en: "Now I exercise four times a week, mixing cardio with strength training.",
        ipa: "/naʊ aɪ ˈɛksərsaɪz fɔːr taɪmz ə wik, ˈmɪksɪŋ ˈkɑːrdioʊ wɪð strɛŋθ ˈtreɪnɪŋ/",
        vi: "Giờ tôi tập bốn lần một tuần, kết hợp bài tập tim mạch với tập sức mạnh."
      },
      {
        en: "I always warm up for ten minutes before lifting any weights.",
        ipa: "/aɪ ˈɔːlweɪz wɔːrm ʌp fɔːr tɛn ˈmɪnəts bɪˈfɔːr ˈlɪftɪŋ ˈɛni weɪts/",
        vi: "Tôi luôn khởi động mười phút trước khi tập bất kỳ bài tạ nào."
      },
      {
        en: "My trainer suggested that I drink more water and eat more protein.",
        ipa: "/maɪ ˈtreɪnər səɡˈdʒɛstɪd ðæt aɪ drɪŋk mɔːr ˈwɔːtər ənd iːt mɔːr ˈproʊtiːn/",
        vi: "Huấn luyện viên của tôi khuyên rằng tôi nên uống nhiều nước hơn và ăn nhiều protein hơn."
      },
      {
        en: "Since I began working out regularly, I have slept much better at night.",
        ipa: "/sɪns aɪ bɪˈɡæn ˈwɜːrkɪŋ aʊt ˈrɛɡjələrli, aɪ hæv slɛpt mʌtʃ ˈbɛtər æt naɪt/",
        vi: "Kể từ khi tôi bắt đầu tập luyện đều đặn, tôi đã ngủ ngon hơn nhiều vào ban đêm."
      },
      {
        en: "I try to avoid junk food, although I still allow myself a treat once in a while.",
        ipa: "/aɪ traɪ tu əˈvɔɪd dʒʌŋk fuːd, ɔːlˈðoʊ aɪ stɪl əˈlaʊ maɪˈsɛlf ə triːt wʌns ɪn ə waɪl/",
        vi: "Tôi cố tránh đồ ăn vặt, mặc dù thỉnh thoảng tôi vẫn tự thưởng cho mình một chút."
      },
      {
        en: "On rest days, I usually go for a light walk instead of staying completely inactive.",
        ipa: "/ɑːn rɛst deɪz, aɪ ˈjuʒuəli ɡoʊ fɔːr ə laɪt wɔːk ɪnˈstɛd ʌv ˈsteɪɪŋ kəmˈpliːtli ɪnˈæktɪv/",
        vi: "Vào ngày nghỉ tập, tôi thường đi bộ nhẹ nhàng thay vì ngồi yên hoàn toàn."
      },
      {
        en: "My biggest challenge is staying motivated when I don't see quick results.",
        ipa: "/maɪ ˈbɪɡɪst ˈtʃælɪndʒ ɪz ˈsteɪɪŋ ˈmoʊtɪveɪtɪd wɛn aɪ doʊnt si kwɪk rɪˈzʌlts/",
        vi: "Thử thách lớn nhất của tôi là giữ động lực khi không thấy kết quả nhanh chóng."
      },
      {
        en: "Overall, exercising has made me feel stronger, both physically and mentally.",
        ipa: "/ˌoʊvərˈɔːl, ˈɛksərsaɪzɪŋ hæz meɪd mi fiːl ˈstrɔːŋɡər, boʊθ ˈfɪzɪkəli ənd ˈmɛntəli/",
        vi: "Nhìn chung, việc tập luyện đã giúp tôi cảm thấy khỏe mạnh hơn, cả về thể chất lẫn tinh thần."
      }
    ],
    vocabulary: [
      { word: "gym", ipa: "/dʒɪm/", type: "n", meaning: "phòng tập" },
      { word: "overall health", ipa: "/ˌoʊvərˈɔːl hɛlθ/", type: "n", meaning: "sức khỏe tổng thể" },
      { word: "exhausted", ipa: "/ɪɡˈzɔːstɪd/", type: "adj", meaning: "kiệt sức" },
      { word: "cardio", ipa: "/ˈkɑːrdioʊ/", type: "n", meaning: "bài tập tim mạch" },
      { word: "strength training", ipa: "/strɛŋθ ˈtreɪnɪŋ/", type: "n", meaning: "tập luyện sức mạnh" },
      { word: "warm up", ipa: "/wɔːrm ʌp/", type: "phrasal verb", meaning: "khởi động" },
      { word: "lift weights", ipa: "/lɪft weɪts/", type: "phrase", meaning: "tập tạ" },
      { word: "trainer", ipa: "/ˈtreɪnər/", type: "n", meaning: "huấn luyện viên" },
      { word: "protein", ipa: "/ˈproʊtiːn/", type: "n", meaning: "chất đạm" },
      { word: "work out", ipa: "/wɜːrk aʊt/", type: "phrasal verb", meaning: "tập luyện" },
      { word: "junk food", ipa: "/dʒʌŋk fuːd/", type: "n", meaning: "đồ ăn vặt không lành mạnh" },
      { word: "once in a while", ipa: "/wʌns ɪn ə waɪl/", type: "phrase", meaning: "thỉnh thoảng" },
      { word: "rest day", ipa: "/rɛst deɪ/", type: "n", meaning: "ngày nghỉ tập" },
      { word: "motivated", ipa: "/ˈmoʊtɪveɪtɪd/", type: "adj", meaning: "có động lực" }
    ],
    grammar: [
      {
        sentence: "I started going to the gym three months ago to improve my overall health.",
        explain: "Cấu trúc <b>start + V-ing</b>. Cụm <b>three months ago</b> chỉ mốc thời gian trong quá khứ. <b>to improve...</b> là mệnh đề chỉ mục đích."
      },
      {
        sentence: "At first, I could barely run for five minutes without feeling exhausted.",
        explain: "Trạng từ <b>barely</b> (hầu như không) đứng giữa <b>could</b> và động từ. Giới từ <b>without + V-ing</b>."
      },
      {
        sentence: "Now I exercise four times a week, mixing cardio with strength training.",
        explain: "Cấu trúc tần suất <b>four times a week</b>. Phân từ hiện tại <b>mixing...</b> bổ sung thông tin, thay cho mệnh đề quan hệ rút gọn."
      },
      {
        sentence: "I always warm up for ten minutes before lifting any weights.",
        explain: "Trạng từ tần suất <b>always</b> đứng trước động từ thường. Giới từ <b>before + V-ing</b>."
      },
      {
        sentence: "My trainer suggested that I drink more water and eat more protein.",
        explain: "Cấu trúc <b>suggest that + S + V (nguyên mẫu)</b>: động từ trong mệnh đề <b>that</b> không chia, giữ nguyên dạng gốc."
      },
      {
        sentence: "Since I began working out regularly, I have slept much better at night.",
        explain: "Liên từ <b>since</b> + mệnh đề quá khứ, đi cùng thì hiện tại hoàn thành <b>have slept</b> ở mệnh đề chính diễn tả sự việc kéo dài đến hiện tại."
      },
      {
        sentence: "I try to avoid junk food, although I still allow myself a treat once in a while.",
        explain: "Cấu trúc <b>try to + V</b>. Liên từ nhượng bộ <b>although</b> nối hai ý trái ngược."
      },
      {
        sentence: "On rest days, I usually go for a light walk instead of staying completely inactive.",
        explain: "Cụm giới từ thời gian đứng đầu câu. <b>instead of + V-ing</b> nghĩa là thay vì làm gì."
      },
      {
        sentence: "My biggest challenge is staying motivated when I don't see quick results.",
        explain: "Danh động từ <b>staying</b> làm bổ ngữ sau <b>is</b>. Mệnh đề thời gian <b>when + hiện tại đơn</b>."
      },
      {
        sentence: "Overall, exercising has made me feel stronger, both physically and mentally.",
        explain: "Cấu trúc <b>make + tân ngữ + V nguyên mẫu (feel)</b>. Cấu trúc <b>both... and...</b> nối hai trạng từ song song."
      }
    ],
    speaking: [
      {
        cues: "start / gym / why",
        question: "Why did you start exercising, and how long ago did you begin?",
        vi: "Vì sao bạn bắt đầu tập thể dục, và bạn bắt đầu từ bao lâu rồi?",
        hint: "Dùng <b>I started + V-ing... ago to...</b>"
      },
      {
        cues: "exercise routine / how often",
        question: "How often do you exercise, and what kind of workout do you usually do?",
        vi: "Bạn tập bao nhiêu lần một tuần, và thường tập kiểu gì?",
        hint: "Dùng <b>I exercise + số lần a week, mixing... with...</b>"
      },
      {
        cues: "warm up / before",
        question: "What do you usually do to warm up before exercising?",
        vi: "Bạn thường làm gì để khởi động trước khi tập?",
        hint: "Dùng <b>I warm up for... before + V-ing</b>"
      },
      {
        cues: "advice / trainer or doctor",
        question: "Has a trainer or doctor ever given you advice about your diet or exercise?",
        vi: "Huấn luyện viên hay bác sĩ đã từng khuyên bạn về chế độ ăn hay tập luyện chưa?",
        hint: "Dùng <b>suggested that I + V (nguyên mẫu)</b>"
      },
      {
        cues: "junk food / treat",
        question: "Do you avoid junk food completely, or do you allow yourself a treat sometimes?",
        vi: "Bạn có tránh hoàn toàn đồ ăn vặt không, hay thỉnh thoảng vẫn tự thưởng cho mình?",
        hint: "Dùng <b>although</b> để nối hai ý trái ngược"
      },
      {
        cues: "rest day / activity",
        question: "What do you do on your rest days instead of exercising?",
        vi: "Vào ngày nghỉ tập, bạn làm gì thay vì tập luyện?",
        hint: "Dùng <b>instead of + V-ing</b>"
      },
      {
        cues: "motivation / challenge",
        question: "What is your biggest challenge in staying motivated to exercise?",
        vi: "Thử thách lớn nhất của bạn trong việc giữ động lực tập luyện là gì?",
        hint: "Dùng <b>My biggest challenge is + V-ing</b>"
      }
    ]
  },
  {
    date: "2026-12-09",
    topic: "Sở thích & Thời gian rảnh (Hobbies & Free Time)",
    sentences: [
      {
        en: "One of my favorite hobbies is painting, which helps me relax after a long day.",
        ipa: "/wʌn ʌv maɪ ˈfeɪvərɪt ˈhɑːbiz ɪz ˈpeɪntɪŋ, wɪtʃ hɛlps mi rɪˈlæks ˈæftər ə lɔːŋ deɪ/",
        vi: "Một trong những sở thích yêu thích của tôi là vẽ tranh, giúp tôi thư giãn sau một ngày dài."
      },
      {
        en: "I usually spend my weekends reading novels or watching documentaries.",
        ipa: "/aɪ ˈjuʒuəli spɛnd maɪ ˈwiːkɛndz ˈriːdɪŋ ˈnɑːvəlz ɔːr ˈwɑːtʃɪŋ ˌdɑːkjəˈmɛntəriz/",
        vi: "Tôi thường dành cuối tuần để đọc tiểu thuyết hoặc xem phim tài liệu."
      },
      {
        en: "Last year, I picked up photography as a new hobby, and I have loved it ever since.",
        ipa: "/læst jɪr, aɪ pɪkt ʌp fəˈtɑːɡrəfi æz ə nu ˈhɑːbi, ənd aɪ hæv lʌvd ɪt ˈɛvər sɪns/",
        vi: "Năm ngoái, tôi bắt đầu chụp ảnh như một sở thích mới, và tôi đã yêu thích nó từ đó đến giờ."
      },
      {
        en: "Whenever I have free time, I try to spend at least an hour on something creative.",
        ipa: "/wɛnˈɛvər aɪ hæv fri taɪm, aɪ traɪ tu spɛnd æt liːst ən ˈaʊər ɑːn ˈsʌmθɪŋ kriˈeɪtɪv/",
        vi: "Bất cứ khi nào có thời gian rảnh, tôi cố dành ít nhất một tiếng cho việc gì đó sáng tạo."
      },
      {
        en: "My friends and I sometimes play board games together on Friday nights.",
        ipa: "/maɪ frɛndz ənd aɪ ˈsʌmtaɪmz pleɪ bɔːrd ɡeɪmz təˈɡɛðər ɑːn ˈfraɪdeɪ naɪts/",
        vi: "Bạn bè tôi và tôi thỉnh thoảng cùng chơi trò chơi cờ bàn vào tối thứ Sáu."
      },
      {
        en: "I also enjoy gardening, even though I don't have a lot of outdoor space.",
        ipa: "/aɪ ˈɔːlsoʊ ɪnˈdʒɔɪ ˈɡɑːrdənɪŋ, ˈiːvən ðoʊ aɪ doʊnt hæv ə lɑːt ʌv ˈaʊtdɔːr speɪs/",
        vi: "Tôi cũng thích làm vườn, mặc dù tôi không có nhiều không gian ngoài trời."
      },
      {
        en: "Learning to play the guitar has been on my to-do list for years, but I never seem to find the time.",
        ipa: "/ˈlɜːrnɪŋ tu pleɪ ðə ɡɪˈtɑːr hæz bɪn ɑːn maɪ tu du lɪst fɔːr jɪrz, bʌt aɪ ˈnɛvər siːm tu faɪnd ðə taɪm/",
        vi: "Học chơi ghi-ta đã nằm trong danh sách việc cần làm của tôi nhiều năm nay, nhưng tôi chưa bao giờ tìm được thời gian."
      },
      {
        en: "Some people think hobbies are a waste of time, but I completely disagree.",
        ipa: "/sʌm ˈpiːpəl θɪŋk ˈhɑːbiz ɑːr ə weɪst ʌv taɪm, bʌt aɪ kəmˈpliːtli ˌdɪsəˈɡri/",
        vi: "Một số người nghĩ sở thích là lãng phí thời gian, nhưng tôi hoàn toàn không đồng ý."
      },
      {
        en: "Having a hobby gives me a sense of accomplishment outside of work.",
        ipa: "/ˈhævɪŋ ə ˈhɑːbi ɡɪvz mi ə sɛns ʌv əˈkɑːmplɪʃmənt aʊtˈsaɪd ʌv wɜːrk/",
        vi: "Có một sở thích mang lại cho tôi cảm giác thành tựu ngoài công việc."
      },
      {
        en: "If I could choose only one hobby to keep forever, it would definitely be painting.",
        ipa: "/ɪf aɪ kʊd tʃuz ˈoʊnli wʌn ˈhɑːbi tu kiːp fərˈɛvər, ɪt wʊd ˈdɛfənətli bi ˈpeɪntɪŋ/",
        vi: "Nếu chỉ được chọn một sở thích để giữ mãi mãi, chắc chắn tôi sẽ chọn vẽ tranh."
      }
    ],
    vocabulary: [
      { word: "hobby", ipa: "/ˈhɑːbi/", type: "n", meaning: "sở thích" },
      { word: "painting", ipa: "/ˈpeɪntɪŋ/", type: "n", meaning: "hội họa, vẽ tranh" },
      { word: "relax", ipa: "/rɪˈlæks/", type: "v", meaning: "thư giãn" },
      { word: "novel", ipa: "/ˈnɑːvəl/", type: "n", meaning: "tiểu thuyết" },
      { word: "documentary", ipa: "/ˌdɑːkjəˈmɛntəri/", type: "n", meaning: "phim tài liệu" },
      { word: "pick up", ipa: "/pɪk ʌp/", type: "phrasal verb", meaning: "bắt đầu (một sở thích)" },
      { word: "photography", ipa: "/fəˈtɑːɡrəfi/", type: "n", meaning: "nhiếp ảnh" },
      { word: "creative", ipa: "/kriˈeɪtɪv/", type: "adj", meaning: "sáng tạo" },
      { word: "board game", ipa: "/bɔːrd ɡeɪm/", type: "n", meaning: "trò chơi cờ bàn" },
      { word: "gardening", ipa: "/ˈɡɑːrdənɪŋ/", type: "n", meaning: "làm vườn" },
      { word: "to-do list", ipa: "/tu du lɪst/", type: "n", meaning: "danh sách việc cần làm" },
      { word: "waste of time", ipa: "/weɪst ʌv taɪm/", type: "phrase", meaning: "lãng phí thời gian" },
      { word: "sense of accomplishment", ipa: "/sɛns ʌv əˈkɑːmplɪʃmənt/", type: "n", meaning: "cảm giác thành tựu" }
    ],
    grammar: [
      {
        sentence: "One of my favorite hobbies is painting, which helps me relax after a long day.",
        explain: "Cấu trúc <b>One of + tính từ sở hữu + danh từ số nhiều + is/are...</b>. Mệnh đề quan hệ không xác định <b>which helps...</b> bổ sung thông tin cho cả mệnh đề trước."
      },
      {
        sentence: "I usually spend my weekends reading novels or watching documentaries.",
        explain: "Cấu trúc <b>spend + thời gian + V-ing</b> nghĩa là dành thời gian làm gì."
      },
      {
        sentence: "Last year, I picked up photography as a new hobby, and I have loved it ever since.",
        explain: "Cụm thời gian quá khứ <b>Last year</b> đứng đầu câu. Thì hiện tại hoàn thành <b>have loved</b> với <b>ever since</b> diễn tả cảm xúc kéo dài từ quá khứ đến hiện tại."
      },
      {
        sentence: "Whenever I have free time, I try to spend at least an hour on something creative.",
        explain: "Liên từ <b>whenever</b> (bất cứ khi nào) mở đầu mệnh đề thời gian. Cấu trúc <b>spend + thời gian + on + danh từ</b>."
      },
      {
        sentence: "My friends and I sometimes play board games together on Friday nights.",
        explain: "Trạng từ tần suất <b>sometimes</b> đứng trước động từ thường. Giới từ <b>on + Friday nights</b> chỉ thời điểm lặp lại."
      },
      {
        sentence: "I also enjoy gardening, even though I don't have a lot of outdoor space.",
        explain: "Cấu trúc <b>enjoy + V-ing</b>. Liên từ nhượng bộ <b>even though</b> nối hai ý trái ngược."
      },
      {
        sentence: "Learning to play the guitar has been on my to-do list for years, but I never seem to find the time.",
        explain: "Danh động từ <b>Learning to play...</b> làm chủ ngữ. Thì hiện tại hoàn thành <b>has been... for years</b> diễn tả trạng thái kéo dài."
      },
      {
        sentence: "Some people think hobbies are a waste of time, but I completely disagree.",
        explain: "Mệnh đề tân ngữ sau <b>think</b> (đã lược bỏ <b>that</b>). Liên từ <b>but</b> thể hiện quan điểm trái ngược."
      },
      {
        sentence: "Having a hobby gives me a sense of accomplishment outside of work.",
        explain: "Danh động từ <b>Having a hobby</b> làm chủ ngữ của câu, chia động từ số ít <b>gives</b>."
      },
      {
        sentence: "If I could choose only one hobby to keep forever, it would definitely be painting.",
        explain: "Câu điều kiện loại 2 (giả định không có thật ở hiện tại): <b>If + S + could + V, S + would + V</b>."
      }
    ],
    speaking: [
      {
        cues: "favorite hobby / why",
        question: "What is your favorite hobby, and why do you enjoy it?",
        vi: "Sở thích yêu thích nhất của bạn là gì, và vì sao bạn thích nó?",
        hint: "Dùng <b>One of my favorite hobbies is..., which...</b>"
      },
      {
        cues: "weekend / activities",
        question: "How do you usually spend your weekends?",
        vi: "Bạn thường dành cuối tuần như thế nào?",
        hint: "Dùng <b>I usually spend my weekends + V-ing</b>"
      },
      {
        cues: "new hobby / recently",
        question: "Have you picked up any new hobby recently? Tell me about it.",
        vi: "Gần đây bạn có bắt đầu sở thích mới nào không? Kể cho tôi nghe.",
        hint: "Dùng <b>I picked up... as a new hobby, and I have...</b>"
      },
      {
        cues: "free time / creative",
        question: "What do you like to do with your free time to feel creative?",
        vi: "Bạn thích làm gì trong thời gian rảnh để cảm thấy sáng tạo?",
        hint: "Dùng <b>Whenever I have free time, I try to...</b>"
      },
      {
        cues: "hobby / never enough time",
        question: "Is there a hobby you've always wanted to try but never found time for?",
        vi: "Có sở thích nào bạn luôn muốn thử nhưng chưa bao giờ có thời gian không?",
        hint: "Dùng <b>...has been on my to-do list, but I never seem to...</b>"
      },
      {
        cues: "hobbies / waste of time / opinion",
        question: "Do you think hobbies are a waste of time, or are they important? Why?",
        vi: "Bạn nghĩ sở thích có lãng phí thời gian không, hay chúng quan trọng? Vì sao?",
        hint: "Dùng <b>Some people think..., but I...</b>"
      },
      {
        cues: "one hobby forever / choose",
        question: "If you could only keep one hobby forever, which one would you choose?",
        vi: "Nếu chỉ được giữ một sở thích duy nhất mãi mãi, bạn sẽ chọn gì?",
        hint: "Dùng câu điều kiện loại 2 <b>If I could..., it would be...</b>"
      }
    ]
  },
  {
    date: "2026-12-10",
    topic: "Công việc & Cuộc sống văn phòng (Work & Office Life)",
    sentences: [
      {
        en: "I usually arrive at the office around eight thirty, half an hour before my shift starts.",
        ipa: "/aɪ ˈjuʒuəli əˈraɪv æt ðə ˈɔːfɪs əˈraʊnd eɪt ˈθɜːrti, hæf ən ˈaʊər bɪˈfɔːr maɪ ʃɪft stɑːrts/",
        vi: "Tôi thường đến văn phòng lúc tám giờ rưỡi, nửa tiếng trước khi ca làm bắt đầu."
      },
      {
        en: "My typical day involves attending meetings, replying to emails, and working on ongoing projects.",
        ipa: "/maɪ ˈtɪpɪkəl deɪ ɪnˈvɑːlvz əˈtɛndɪŋ ˈmiːtɪŋz, rɪˈplaɪɪŋ tu ˈiːmeɪlz, ənd ˈwɜːrkɪŋ ɑːn ˈɑːnɡoʊɪŋ ˈprɑːdʒɛkts/",
        vi: "Một ngày điển hình của tôi gồm tham dự họp, trả lời email, và làm việc trên các dự án đang thực hiện."
      },
      {
        en: "I share an open-plan office with about twenty other colleagues.",
        ipa: "/aɪ ʃɛr ən ˈoʊpən plæn ˈɔːfɪs wɪð əˈbaʊt ˈtwɛnti ˈʌðər ˈkɑːliːɡz/",
        vi: "Tôi dùng chung một văn phòng mở với khoảng hai mươi đồng nghiệp khác."
      },
      {
        en: "My manager expects the whole team to submit weekly progress reports every Friday.",
        ipa: "/maɪ ˈmænɪdʒər ɪkˈspɛkts ðə hoʊl tiːm tu səbˈmɪt ˈwiːkli ˈprɑːɡrɛs rɪˈpɔːrts ˈɛvri ˈfraɪdeɪ/",
        vi: "Quản lý của tôi mong cả nhóm nộp báo cáo tiến độ hàng tuần vào mỗi thứ Sáu."
      },
      {
        en: "Sometimes I have to work overtime when there is an urgent deadline to meet.",
        ipa: "/ˈsʌmtaɪmz aɪ hæv tu wɜːrk ˈoʊvərtaɪm wɛn ðɛr ɪz ən ˈɜːrdʒənt ˈdɛdlaɪn tu miːt/",
        vi: "Thỉnh thoảng tôi phải làm thêm giờ khi có hạn chót gấp cần hoàn thành."
      },
      {
        en: "I get along well with most of my coworkers, especially the ones on my project team.",
        ipa: "/aɪ ɡɛt əˈlɔːŋ wɛl wɪð moʊst ʌv maɪ ˈkoʊwɜːrkərz, ɪˈspɛʃəli ðə wʌnz ɑːn maɪ ˈprɑːdʒɛkt tiːm/",
        vi: "Tôi hòa hợp tốt với hầu hết đồng nghiệp, đặc biệt là những người trong nhóm dự án của tôi."
      },
      {
        en: "Since I started working remotely two days a week, I have felt less stressed overall.",
        ipa: "/sɪns aɪ ˈstɑːrtɪd ˈwɜːrkɪŋ rɪˈmoʊtli tu deɪz ə wik, aɪ hæv fɛlt lɛs strɛst ˌoʊvərˈɔːl/",
        vi: "Kể từ khi tôi bắt đầu làm việc từ xa hai ngày một tuần, tôi đã cảm thấy bớt căng thẳng hơn."
      },
      {
        en: "One thing I dislike about my job is having too many back-to-back meetings.",
        ipa: "/wʌn θɪŋ aɪ dɪsˈlaɪk əˈbaʊt maɪ dʒɑːb ɪz ˈhævɪŋ tu ˈmɛni bæk tu bæk ˈmiːtɪŋz/",
        vi: "Một điều tôi không thích ở công việc là phải họp liên tiếp quá nhiều."
      },
      {
        en: "Whenever I feel overwhelmed, I take a short break to clear my head.",
        ipa: "/wɛnˈɛvər aɪ fiːl ˌoʊvərˈwɛlmd, aɪ teɪk ə ʃɔːrt breɪk tu klɪr maɪ hɛd/",
        vi: "Bất cứ khi nào cảm thấy quá tải, tôi nghỉ ngắn một chút để đầu óc thoải mái hơn."
      },
      {
        en: "Despite the occasional pressure, I generally find my job rewarding and meaningful.",
        ipa: "/dɪˈspaɪt ðə əˈkeɪʒənəl ˈprɛʃər, aɪ ˈdʒɛnərəli faɪnd maɪ dʒɑːb rɪˈwɔːrdɪŋ ənd ˈmiːnɪŋfəl/",
        vi: "Dù đôi khi có áp lực, nhìn chung tôi thấy công việc của mình xứng đáng và ý nghĩa."
      }
    ],
    vocabulary: [
      { word: "shift", ipa: "/ʃɪft/", type: "n", meaning: "ca làm việc" },
      { word: "attend a meeting", ipa: "/əˈtɛnd ə ˈmiːtɪŋ/", type: "phrase", meaning: "tham dự cuộc họp" },
      { word: "ongoing project", ipa: "/ˈɑːnɡoʊɪŋ ˈprɑːdʒɛkt/", type: "n", meaning: "dự án đang thực hiện" },
      { word: "open-plan office", ipa: "/ˈoʊpən plæn ˈɔːfɪs/", type: "n", meaning: "văn phòng mở" },
      { word: "colleague", ipa: "/ˈkɑːliːɡ/", type: "n", meaning: "đồng nghiệp" },
      { word: "manager", ipa: "/ˈmænɪdʒər/", type: "n", meaning: "quản lý" },
      { word: "progress report", ipa: "/ˈprɑːɡrɛs rɪˈpɔːrt/", type: "n", meaning: "báo cáo tiến độ" },
      { word: "overtime", ipa: "/ˈoʊvərtaɪm/", type: "n", meaning: "làm thêm giờ" },
      { word: "deadline", ipa: "/ˈdɛdlaɪn/", type: "n", meaning: "hạn chót" },
      { word: "coworker", ipa: "/ˈkoʊwɜːrkər/", type: "n", meaning: "đồng nghiệp" },
      { word: "remotely", ipa: "/rɪˈmoʊtli/", type: "adv", meaning: "từ xa" },
      { word: "back-to-back", ipa: "/bæk tu bæk/", type: "adj", meaning: "liên tiếp, dồn dập" },
      { word: "overwhelmed", ipa: "/ˌoʊvərˈwɛlmd/", type: "adj", meaning: "choáng ngợp, quá tải" },
      { word: "rewarding", ipa: "/rɪˈwɔːrdɪŋ/", type: "adj", meaning: "xứng đáng, bổ ích" }
    ],
    grammar: [
      {
        sentence: "I usually arrive at the office around eight thirty, half an hour before my shift starts.",
        explain: "Trạng từ tần suất <b>usually</b> đứng trước động từ thường. Liên từ thời gian <b>before</b> + mệnh đề hiện tại đơn."
      },
      {
        sentence: "My typical day involves attending meetings, replying to emails, and working on ongoing projects.",
        explain: "Cấu trúc <b>involve + V-ing</b>. Liệt kê ba danh động từ song song, nối bằng dấu phẩy và <b>and</b>."
      },
      {
        sentence: "I share an open-plan office with about twenty other colleagues.",
        explain: "Giới từ <b>with</b> diễn tả chia sẻ cùng ai. Cụm <b>about + số lượng</b> nghĩa là khoảng."
      },
      {
        sentence: "My manager expects the whole team to submit weekly progress reports every Friday.",
        explain: "Cấu trúc <b>expect + tân ngữ + to V</b> nghĩa là mong đợi ai làm gì."
      },
      {
        sentence: "Sometimes I have to work overtime when there is an urgent deadline to meet.",
        explain: "<b>have to + V</b> chỉ sự bắt buộc. Mệnh đề <b>to meet</b> rút gọn bổ nghĩa cho <b>deadline</b>."
      },
      {
        sentence: "I get along well with most of my coworkers, especially the ones on my project team.",
        explain: "Phrasal verb <b>get along well with</b>. Đại từ <b>the ones</b> thay cho <b>the coworkers</b> để tránh lặp từ."
      },
      {
        sentence: "Since I started working remotely two days a week, I have felt less stressed overall.",
        explain: "Liên từ <b>since</b> + mệnh đề quá khứ, mệnh đề chính dùng thì hiện tại hoàn thành <b>have felt</b> diễn tả thay đổi tính đến hiện tại."
      },
      {
        sentence: "One thing I dislike about my job is having too many back-to-back meetings.",
        explain: "Mệnh đề quan hệ rút gọn <b>One thing (that) I dislike...</b>. Danh động từ <b>having</b> làm bổ ngữ."
      },
      {
        sentence: "Whenever I feel overwhelmed, I take a short break to clear my head.",
        explain: "Liên từ <b>whenever</b> mở đầu mệnh đề thời gian. Cụm <b>to clear my head</b> chỉ mục đích."
      },
      {
        sentence: "Despite the occasional pressure, I generally find my job rewarding and meaningful.",
        explain: "Giới từ <b>despite</b> + danh từ (khác với <b>although</b> + mệnh đề). Cấu trúc <b>find + tân ngữ + tính từ</b> nghĩa là thấy cái gì đó như thế nào."
      }
    ],
    speaking: [
      {
        cues: "typical day / office",
        question: "What does a typical day at your job look like?",
        vi: "Một ngày điển hình trong công việc của bạn diễn ra như thế nào?",
        hint: "Dùng <b>My typical day involves + V-ing, V-ing, and V-ing</b>"
      },
      {
        cues: "manager / expectations",
        question: "What does your manager expect from you and your team?",
        vi: "Quản lý của bạn mong đợi gì ở bạn và nhóm của bạn?",
        hint: "Dùng <b>My manager expects + tân ngữ + to V</b>"
      },
      {
        cues: "overtime / deadline",
        question: "Do you often have to work overtime? When does that usually happen?",
        vi: "Bạn có thường phải làm thêm giờ không? Điều đó thường xảy ra khi nào?",
        hint: "Dùng <b>I have to... when there is...</b>"
      },
      {
        cues: "coworkers / relationship",
        question: "How well do you get along with your coworkers?",
        vi: "Bạn hòa hợp với đồng nghiệp như thế nào?",
        hint: "Dùng <b>get along well with</b>"
      },
      {
        cues: "remote work / stress",
        question: "Has working remotely (or in the office) changed how stressed you feel?",
        vi: "Việc làm từ xa (hay ở văn phòng) có thay đổi mức độ căng thẳng của bạn không?",
        hint: "Dùng <b>Since I started..., I have felt...</b>"
      },
      {
        cues: "dislike / job",
        question: "What is one thing you dislike about your job?",
        vi: "Điều bạn không thích ở công việc của mình là gì?",
        hint: "Dùng <b>One thing I dislike about my job is + V-ing</b>"
      },
      {
        cues: "overwhelmed / cope",
        question: "What do you do when you feel overwhelmed at work?",
        vi: "Bạn làm gì khi cảm thấy quá tải trong công việc?",
        hint: "Dùng <b>Whenever I feel..., I...</b>"
      }
    ]
  },
  {
    date: "2026-12-11",
    topic: "Công nghệ & Mạng xã hội (Technology & Social Media)",
    sentences: [
      {
        en: "I spend a lot of time on my phone every day, mostly checking social media and messaging apps.",
        ipa: "/aɪ spɛnd ə lɑːt ʌv taɪm ɑːn maɪ foʊn ˈɛvri deɪ, ˈmoʊstli ˈtʃɛkɪŋ ˈsoʊʃəl ˈmiːdiə ənd ˈmɛsɪdʒɪŋ æps/",
        vi: "Mỗi ngày tôi dành rất nhiều thời gian cho điện thoại, chủ yếu để kiểm tra mạng xã hội và các ứng dụng nhắn tin."
      },
      {
        en: "Instagram is the platform I use the most to keep up with friends and follow interesting accounts.",
        ipa: "/ˈɪnstəɡræm ɪz ðə ˈplætfɔːrm aɪ juz ðə moʊst tu kiːp ʌp wɪð frɛndz ənd ˈfɑːloʊ ˈɪntrəstɪŋ əˈkaʊnts/",
        vi: "Instagram là nền tảng tôi dùng nhiều nhất để cập nhật tin tức của bạn bè và theo dõi các tài khoản thú vị."
      },
      {
        en: "I try to limit my screen time to two hours a day, although I don't always succeed.",
        ipa: "/aɪ traɪ tu ˈlɪmɪt maɪ skriːn taɪm tu tu ˈaʊərz ə deɪ, ɔːlˈðoʊ aɪ doʊnt ˈɔːlweɪz səkˈsiːd/",
        vi: "Tôi cố giới hạn thời gian dùng màn hình xuống hai tiếng một ngày, mặc dù không phải lúc nào cũng thành công."
      },
      {
        en: "Social media can be a great way to stay connected, but it can also be quite addictive.",
        ipa: "/ˈsoʊʃəl ˈmiːdiə kæn bi ə ɡreɪt weɪ tu steɪ kəˈnɛktɪd, bʌt ɪt kæn ˈɔːlsoʊ bi kwaɪt əˈdɪktɪv/",
        vi: "Mạng xã hội có thể là cách tuyệt vời để giữ liên lạc, nhưng nó cũng có thể khá gây nghiện."
      },
      {
        en: "Sometimes I compare my life to what other people post online, which makes me feel a bit anxious.",
        ipa: "/ˈsʌmtaɪmz aɪ kəmˈpɛr maɪ laɪf tu wʌt ˈʌðər ˈpiːpəl poʊst ˈɑːnlaɪn, wɪtʃ meɪks mi fiːl ə bɪt ˈæŋkʃəs/",
        vi: "Đôi khi tôi so sánh cuộc sống của mình với những gì người khác đăng trên mạng, điều đó khiến tôi hơi lo lắng."
      },
      {
        en: "To avoid that, I have started following accounts that inspire and motivate me instead.",
        ipa: "/tu əˈvɔɪd ðæt, aɪ hæv ˈstɑːrtɪd ˈfɑːloʊɪŋ əˈkaʊnts ðæt ɪnˈspaɪr ənd ˈmoʊtɪveɪt mi ɪnˈstɛd/",
        vi: "Để tránh điều đó, tôi đã bắt đầu theo dõi những tài khoản truyền cảm hứng và tạo động lực cho tôi thay vào đó."
      },
      {
        en: "New technology, such as AI tools, has completely changed the way I study and work.",
        ipa: "/nu tɛkˈnɑːlədʒi, sʌtʃ æz eɪ aɪ tuːlz, hæz kəmˈpliːtli tʃeɪndʒd ðə weɪ aɪ ˈstʌdi ənd wɜːrk/",
        vi: "Công nghệ mới, chẳng hạn như các công cụ AI, đã hoàn toàn thay đổi cách tôi học và làm việc."
      },
      {
        en: "I use several apps to manage my schedule, take notes, and stay organized.",
        ipa: "/aɪ juz ˈsɛvərəl æps tu ˈmænɪdʒ maɪ ˈskɛdʒuːl, teɪk noʊts, ənd steɪ ˈɔːrɡənaɪzd/",
        vi: "Tôi dùng một số ứng dụng để quản lý lịch trình, ghi chú, và giữ mọi thứ có tổ chức."
      },
      {
        en: "My parents often ask me to spend less time on my phone and more time with the family.",
        ipa: "/maɪ ˈpɛrənts ˈɔːfən æsk mi tu spɛnd lɛs taɪm ɑːn maɪ foʊn ənd mɔːr taɪm wɪð ðə ˈfæməli/",
        vi: "Bố mẹ tôi thường yêu cầu tôi dùng điện thoại ít lại và dành nhiều thời gian hơn cho gia đình."
      },
      {
        en: "Overall, I believe technology is useful as long as we use it wisely and in moderation.",
        ipa: "/ˌoʊvərˈɔːl, aɪ bɪˈliːv tɛkˈnɑːlədʒi ɪz ˈjusfəl æz lɔːŋ æz wi juz ɪt ˈwaɪzli ənd ɪn ˌmɑːdəˈreɪʃən/",
        vi: "Nhìn chung, tôi tin công nghệ hữu ích miễn là chúng ta dùng nó khôn ngoan và điều độ."
      }
    ],
    vocabulary: [
      { word: "screen time", ipa: "/skriːn taɪm/", type: "n", meaning: "thời gian sử dụng màn hình" },
      { word: "messaging app", ipa: "/ˈmɛsɪdʒɪŋ æp/", type: "n", meaning: "ứng dụng nhắn tin" },
      { word: "platform", ipa: "/ˈplætfɔːrm/", type: "n", meaning: "nền tảng" },
      { word: "keep up with", ipa: "/kiːp ʌp wɪð/", type: "phrasal verb", meaning: "theo kịp, cập nhật với" },
      { word: "limit", ipa: "/ˈlɪmɪt/", type: "v", meaning: "giới hạn" },
      { word: "addictive", ipa: "/əˈdɪktɪv/", type: "adj", meaning: "gây nghiện" },
      { word: "compare", ipa: "/kəmˈpɛr/", type: "v", meaning: "so sánh" },
      { word: "anxious", ipa: "/ˈæŋkʃəs/", type: "adj", meaning: "lo lắng" },
      { word: "inspire", ipa: "/ɪnˈspaɪr/", type: "v", meaning: "truyền cảm hứng" },
      { word: "motivate", ipa: "/ˈmoʊtɪveɪt/", type: "v", meaning: "tạo động lực" },
      { word: "AI tool", ipa: "/eɪ aɪ tuːl/", type: "n", meaning: "công cụ trí tuệ nhân tạo" },
      { word: "manage", ipa: "/ˈmænɪdʒ/", type: "v", meaning: "quản lý" },
      { word: "organized", ipa: "/ˈɔːrɡənaɪzd/", type: "adj", meaning: "có tổ chức" },
      { word: "in moderation", ipa: "/ɪn ˌmɑːdəˈreɪʃən/", type: "phrase", meaning: "một cách điều độ" }
    ],
    grammar: [
      {
        sentence: "I spend a lot of time on my phone every day, mostly checking social media and messaging apps.",
        explain: "Cấu trúc <b>spend + thời gian + on + danh từ</b>. Phân từ <b>checking...</b> bổ sung thông tin về cách dùng thời gian đó."
      },
      {
        sentence: "Instagram is the platform I use the most to keep up with friends and follow interesting accounts.",
        explain: "Mệnh đề quan hệ rút gọn <b>the platform (that) I use the most</b>. Cụm <b>to keep up with...</b> chỉ mục đích."
      },
      {
        sentence: "I try to limit my screen time to two hours a day, although I don't always succeed.",
        explain: "Cấu trúc <b>try to + V</b>. Liên từ nhượng bộ <b>although</b>."
      },
      {
        sentence: "Social media can be a great way to stay connected, but it can also be quite addictive.",
        explain: "Động từ khiếm khuyết <b>can</b> diễn tả khả năng. Liên từ <b>but</b> nối hai ý trái ngược."
      },
      {
        sentence: "Sometimes I compare my life to what other people post online, which makes me feel a bit anxious.",
        explain: "Cấu trúc <b>compare... to...</b>. Mệnh đề danh từ <b>what other people post online</b> làm tân ngữ. Mệnh đề quan hệ không xác định <b>which makes...</b> bổ sung cho cả câu trước."
      },
      {
        sentence: "To avoid that, I have started following accounts that inspire and motivate me instead.",
        explain: "Cụm <b>To avoid that</b> chỉ mục đích đứng đầu câu. Cấu trúc <b>start + V-ing</b>. Mệnh đề quan hệ <b>that inspire and motivate me</b>."
      },
      {
        sentence: "New technology, such as AI tools, has completely changed the way I study and work.",
        explain: "Cụm <b>such as</b> đưa ra ví dụ, chen giữa câu bằng dấu phẩy. Thì hiện tại hoàn thành <b>has changed</b> diễn tả kết quả kéo dài đến hiện tại."
      },
      {
        sentence: "I use several apps to manage my schedule, take notes, and stay organized.",
        explain: "Cụm <b>to + V</b> chỉ mục đích, liệt kê ba động từ nguyên mẫu song song nối bằng dấu phẩy và <b>and</b>."
      },
      {
        sentence: "My parents often ask me to spend less time on my phone and more time with the family.",
        explain: "Cấu trúc <b>ask + tân ngữ + to V</b>. So sánh song song <b>less... and more...</b>."
      },
      {
        sentence: "Overall, I believe technology is useful as long as we use it wisely and in moderation.",
        explain: "Liên từ điều kiện <b>as long as</b> (miễn là) nối hai mệnh đề."
      }
    ],
    speaking: [
      {
        cues: "phone / daily use",
        question: "How much time do you spend on your phone every day, and what do you mainly use it for?",
        vi: "Mỗi ngày bạn dùng điện thoại bao lâu, và chủ yếu dùng để làm gì?",
        hint: "Dùng <b>I spend + thời gian + on my phone, mostly + V-ing</b>"
      },
      {
        cues: "favorite platform / why",
        question: "Which social media platform do you use the most, and why?",
        vi: "Bạn dùng nền tảng mạng xã hội nào nhiều nhất, và vì sao?",
        hint: "Dùng <b>...is the platform I use the most to...</b>"
      },
      {
        cues: "limit screen time / succeed",
        question: "Do you try to limit your screen time? How successful are you at it?",
        vi: "Bạn có cố gắng giới hạn thời gian dùng màn hình không? Bạn làm được điều đó tốt đến mức nào?",
        hint: "Dùng <b>I try to..., although...</b>"
      },
      {
        cues: "social media / compare",
        question: "Have you ever felt anxious after comparing your life to what you see online?",
        vi: "Bạn đã bao giờ cảm thấy lo lắng sau khi so sánh cuộc sống mình với những gì thấy trên mạng chưa?",
        hint: "Dùng <b>compare... to..., which makes me feel...</b>"
      },
      {
        cues: "follow / inspire",
        question: "What kind of accounts do you follow that inspire or motivate you?",
        vi: "Bạn theo dõi những tài khoản nào truyền cảm hứng hay tạo động lực cho bạn?",
        hint: "Dùng mệnh đề quan hệ <b>accounts that...</b>"
      },
      {
        cues: "AI / study or work",
        question: "How has new technology, like AI tools, changed the way you study or work?",
        vi: "Công nghệ mới, như các công cụ AI, đã thay đổi cách bạn học hay làm việc như thế nào?",
        hint: "Dùng <b>has completely changed the way + S + V</b>"
      },
      {
        cues: "family / less phone time",
        question: "Does your family ever ask you to spend less time on your phone? How do you respond?",
        vi: "Gia đình bạn có bao giờ yêu cầu bạn dùng điện thoại ít lại không? Bạn phản ứng thế nào?",
        hint: "Dùng <b>ask me to + V</b>"
      }
    ]
  },
  {
    date: "2026-12-12",
    topic: "Ôn tập tuần 2: Từ vựng & Ngữ pháp (Weekly Review 3 — Vocabulary & Grammar)",
    sentences: [
      {
        en: "This week, I learned how to talk about a recent trip, including transportation and accommodation.",
        ipa: "/ðɪs wik, aɪ lɜːrnd haʊ tu tɔːk əˈbaʊt ə ˈriːsənt trɪp, ɪnˈkluːdɪŋ ˌtrænspərˈteɪʃən ənd əˌkɑːməˈdeɪʃən/",
        vi: "Tuần này, tôi đã học cách nói về một chuyến đi gần đây, bao gồm phương tiện di chuyển và chỗ ở."
      },
      {
        en: "One useful phrase from the travel lesson is 'get used to', which describes becoming familiar with something over time.",
        ipa: "/wʌn ˈjusfəl freɪz frʌm ðə ˈtrævəl ˈlɛsən ɪz ɡɛt just tu, wɪtʃ dɪˈskraɪbz bɪˈkʌmɪŋ fəˈmɪljər wɪð ˈsʌmθɪŋ ˈoʊvər taɪm/",
        vi: "Một cụm từ hữu ích trong bài du lịch là 'get used to', diễn tả việc dần trở nên quen thuộc với điều gì đó."
      },
      {
        en: "I also reviewed vocabulary related to exercise, like 'cardio', 'warm up', and 'work out'.",
        ipa: "/aɪ ˈɔːlsoʊ rɪˈvjud vəˈkæbjəlɛri rɪˈleɪtɪd tu ˈɛksərsaɪz, laɪk ˈkɑːrdioʊ, wɔːrm ʌp, ənd wɜːrk aʊt/",
        vi: "Tôi cũng ôn lại từ vựng liên quan đến tập luyện, như 'cardio', 'warm up', và 'work out'."
      },
      {
        en: "I remember that 'suggest that + S + V' uses the base form of the verb, without 's' or 'to'.",
        ipa: "/aɪ rɪˈmɛmbər ðæt səɡˈdʒɛst ðæt juzɪz ðə beɪs fɔːrm ʌv ðə vɜːrb, wɪðˈaʊt ɛs ɔːr tu/",
        vi: "Tôi nhớ rằng cấu trúc 'suggest that + S + V' dùng động từ ở dạng nguyên mẫu, không thêm 's' hay 'to'."
      },
      {
        en: "For hobbies, I practiced structures like 'spend + time + V-ing' to describe how I use my free time.",
        ipa: "/fɔːr ˈhɑːbiz, aɪ ˈpræktɪst ˈstrʌktʃərz laɪk spɛnd taɪm ˈvɜːrb ɪŋ tu dɪˈskraɪb haʊ aɪ juz maɪ fri taɪm/",
        vi: "Về sở thích, tôi đã luyện cấu trúc như 'spend + time + V-ing' để mô tả cách tôi dùng thời gian rảnh."
      },
      {
        en: "I still remember the second conditional structure: 'If I could..., it would be...' for imaginary situations.",
        ipa: "/aɪ stɪl rɪˈmɛmbər ðə ˈsɛkənd kənˈdɪʃənəl ˈstrʌktʃər: ɪf aɪ kʊd, ɪt wʊd bi, fɔːr ɪˈmædʒɪnɛri ˌsɪtʃuˈeɪʃənz/",
        vi: "Tôi vẫn nhớ cấu trúc câu điều kiện loại 2: 'If I could..., it would be...' dùng cho các tình huống giả định."
      },
      {
        en: "In the work lesson, I learned expressions such as 'get along well with' and 'back-to-back meetings'.",
        ipa: "/ɪn ðə wɜːrk ˈlɛsən, aɪ lɜːrnd ɪkˈsprɛʃənz sʌtʃ æz ɡɛt əˈlɔːŋ wɛl wɪð ənd bæk tu bæk ˈmiːtɪŋz/",
        vi: "Trong bài học công việc, tôi đã học các cụm như 'get along well with' và 'back-to-back meetings'."
      },
      {
        en: "I also reviewed the structure 'expect someone to do something', which shows what one person wants from another.",
        ipa: "/aɪ ˈɔːlsoʊ rɪˈvjud ðə ˈstrʌktʃər ɪkˈspɛkt ˈsʌmwʌn tu du ˈsʌmθɪŋ, wɪtʃ ʃoʊz wʌt wʌn ˈpɜːrsən wɑːnts frʌm əˈnʌðər/",
        vi: "Tôi cũng ôn lại cấu trúc 'expect someone to do something', cho thấy điều một người mong đợi từ người khác."
      },
      {
        en: "About technology, I now know how to say 'screen time', 'addictive', and 'in moderation'.",
        ipa: "/əˈbaʊt tɛkˈnɑːlədʒi, aɪ naʊ noʊ haʊ tu seɪ skriːn taɪm, əˈdɪktɪv, ənd ɪn ˌmɑːdəˈreɪʃən/",
        vi: "Về chủ đề công nghệ, giờ tôi đã biết cách nói 'screen time', 'addictive', và 'in moderation'."
      },
      {
        en: "Overall, this week taught me how to describe travel, health, hobbies, work, and technology more naturally.",
        ipa: "/ˌoʊvərˈɔːl, ðɪs wik tɔːt mi haʊ tu dɪˈskraɪb ˈtrævəl, hɛlθ, ˈhɑːbiz, wɜːrk, ənd tɛkˈnɑːlədʒi mɔːr ˈnætʃərəli/",
        vi: "Nhìn chung, tuần này đã dạy tôi cách mô tả du lịch, sức khỏe, sở thích, công việc, và công nghệ tự nhiên hơn."
      }
    ],
    vocabulary: [
      { word: "take a trip", ipa: "/teɪk ə trɪp/", type: "phrase", meaning: "đi một chuyến (Ngày 8)" },
      { word: "get used to", ipa: "/ɡɛt just tu/", type: "phrase", meaning: "dần quen với (Ngày 8)" },
      { word: "cardio", ipa: "/ˈkɑːrdioʊ/", type: "n", meaning: "bài tập tim mạch (Ngày 9)" },
      { word: "warm up", ipa: "/wɔːrm ʌp/", type: "phrasal verb", meaning: "khởi động (Ngày 9)" },
      { word: "work out", ipa: "/wɜːrk aʊt/", type: "phrasal verb", meaning: "tập luyện (Ngày 9)" },
      { word: "pick up (a hobby)", ipa: "/pɪk ʌp/", type: "phrasal verb", meaning: "bắt đầu một sở thích (Ngày 10)" },
      { word: "to-do list", ipa: "/tu du lɪst/", type: "n", meaning: "danh sách việc cần làm (Ngày 10)" },
      { word: "get along well with", ipa: "/ɡɛt əˈlɔːŋ wɛl wɪð/", type: "phrase", meaning: "hòa hợp với (Ngày 11)" },
      { word: "back-to-back", ipa: "/bæk tu bæk/", type: "adj", meaning: "liên tiếp (Ngày 11)" },
      { word: "deadline", ipa: "/ˈdɛdlaɪn/", type: "n", meaning: "hạn chót (Ngày 11)" },
      { word: "screen time", ipa: "/skriːn taɪm/", type: "n", meaning: "thời gian dùng màn hình (Ngày 12)" },
      { word: "addictive", ipa: "/əˈdɪktɪv/", type: "adj", meaning: "gây nghiện (Ngày 12)" },
      { word: "in moderation", ipa: "/ɪn ˌmɑːdəˈreɪʃən/", type: "phrase", meaning: "một cách điều độ (Ngày 12)" }
    ],
    grammar: [
      {
        sentence: "This week, I learned how to talk about a recent trip, including transportation and accommodation.",
        explain: "Cấu trúc <b>learn how to + V</b>. Ôn lại chủ đề du lịch ở Ngày 8."
      },
      {
        sentence: "One useful phrase from the travel lesson is 'get used to', which describes becoming familiar with something over time.",
        explain: "Ôn lại cấu trúc <b>get used to + N/V-ing</b> (Ngày 8 – Du lịch): nghĩa là dần quen với điều gì đó. Mệnh đề quan hệ <b>which describes...</b> bổ nghĩa."
      },
      {
        sentence: "I also reviewed vocabulary related to exercise, like 'cardio', 'warm up', and 'work out'.",
        explain: "Cấu trúc <b>like + danh từ</b> để đưa ví dụ. Ôn từ vựng chủ đề sức khỏe & tập luyện ở Ngày 9."
      },
      {
        sentence: "I remember that 'suggest that + S + V' uses the base form of the verb, without 's' or 'to'.",
        explain: "Ôn lại cấu trúc <b>suggest that + S + V (nguyên mẫu)</b> (Ngày 9 – Sức khỏe): động từ trong mệnh đề <b>that</b> không chia, dùng nguyên mẫu."
      },
      {
        sentence: "For hobbies, I practiced structures like 'spend + time + V-ing' to describe how I use my free time.",
        explain: "Ôn lại cấu trúc <b>spend + thời gian + V-ing</b> (Ngày 10 – Sở thích): diễn tả dành thời gian làm gì."
      },
      {
        sentence: "I still remember the second conditional structure: 'If I could..., it would be...' for imaginary situations.",
        explain: "Ôn lại câu điều kiện loại 2 <b>If + S + could + V, S + would + V</b> (Ngày 10 – Sở thích): diễn tả tình huống giả định không có thật ở hiện tại."
      },
      {
        sentence: "In the work lesson, I learned expressions such as 'get along well with' and 'back-to-back meetings'.",
        explain: "Ôn phrasal verb <b>get along well with</b> và cụm tính từ ghép <b>back-to-back</b> (Ngày 11 – Công việc)."
      },
      {
        sentence: "I also reviewed the structure 'expect someone to do something', which shows what one person wants from another.",
        explain: "Ôn lại cấu trúc <b>expect + tân ngữ + to V</b> (Ngày 11 – Công việc): nghĩa là mong đợi ai làm gì."
      },
      {
        sentence: "About technology, I now know how to say 'screen time', 'addictive', and 'in moderation'.",
        explain: "Cấu trúc <b>know how to say</b> + từ vựng. Ôn từ vựng chủ đề công nghệ ở Ngày 12."
      },
      {
        sentence: "Overall, this week taught me how to describe travel, health, hobbies, work, and technology more naturally.",
        explain: "Cấu trúc <b>teach + tân ngữ + how to + V</b>. Tổng kết năm chủ đề đã học, nối bằng dấu phẩy và <b>and</b> ở cuối."
      }
    ],
    speaking: [
      {
        cues: "travel + technology / apps",
        question: "What apps or technology do you use to help you when traveling?",
        vi: "Bạn dùng ứng dụng hay công nghệ gì để hỗ trợ khi đi du lịch?",
        hint: "Kết hợp chủ đề du lịch (Ngày 8) và công nghệ (Ngày 12)."
      },
      {
        cues: "health + work / stress",
        question: "How do you stay healthy despite a busy work schedule?",
        vi: "Bạn giữ gìn sức khỏe thế nào dù lịch làm việc bận rộn?",
        hint: "Kết hợp sức khỏe (Ngày 9) và công việc (Ngày 11), dùng <b>despite</b>."
      },
      {
        cues: "hobby + travel",
        question: "Do you have a hobby that you enjoy doing while traveling?",
        vi: "Bạn có sở thích nào bạn thích làm khi đi du lịch không?",
        hint: "Kết hợp sở thích (Ngày 10) và du lịch (Ngày 8)."
      },
      {
        cues: "screen time / hobby offline",
        question: "Do you think spending less screen time and doing more hobbies would make you happier?",
        vi: "Bạn nghĩ giảm thời gian dùng màn hình và làm nhiều sở thích hơn có khiến bạn hạnh phúc hơn không?",
        hint: "Kết hợp công nghệ (Ngày 12) và sở thích (Ngày 10)."
      },
      {
        cues: "work / motivation / exercise",
        question: "Does exercising help you feel more motivated at work?",
        vi: "Việc tập thể dục có giúp bạn cảm thấy có động lực hơn trong công việc không?",
        hint: "Kết hợp sức khỏe (Ngày 9) và công việc (Ngày 11)."
      },
      {
        cues: "remote work / travel",
        question: "Would working remotely make it easier for you to travel more often?",
        vi: "Làm việc từ xa có giúp bạn dễ dàng đi du lịch thường xuyên hơn không?",
        hint: "Kết hợp công việc (Ngày 11) và du lịch (Ngày 8), dùng câu điều kiện."
      },
      {
        cues: "this week / favorite topic",
        question: "Which topic from this week did you enjoy learning about the most, and why?",
        vi: "Chủ đề nào trong tuần này bạn thích học nhất, và vì sao?",
        hint: "Dùng <b>I enjoyed learning about... because...</b>"
      }
    ]
  },
  {
    date: "2026-12-13",
    topic: "Ôn tập tuần 2: Luyện nói tổng hợp (Weekly Review 4 — Speaking Synthesis)",
    sentences: [
      {
        en: "Although I love traveling, I don't have much time for trips because of my busy work schedule.",
        ipa: "/ɔːlˈðoʊ aɪ lʌv ˈtrævəlɪŋ, aɪ doʊnt hæv mʌtʃ taɪm fɔːr trɪps bɪˈkɔːz ʌv maɪ ˈbɪzi wɜːrk ˈskɛdʒuːl/",
        vi: "Mặc dù rất thích đi du lịch, tôi không có nhiều thời gian cho các chuyến đi vì lịch làm việc bận rộn."
      },
      {
        en: "I try to exercise regularly, so I usually feel more energetic when I'm at the office.",
        ipa: "/aɪ traɪ tu ˈɛksərsaɪz ˈrɛɡjələrli, soʊ aɪ ˈjuʒuəli fiːl mɔːr ˌɛnərˈdʒɛtɪk wɛn aɪm æt ðə ˈɔːfɪs/",
        vi: "Tôi cố gắng tập thể dục đều đặn, nên tôi thường cảm thấy tràn đầy năng lượng hơn khi ở văn phòng."
      },
      {
        en: "My hobby of photography actually helps me relax after a stressful day at work.",
        ipa: "/maɪ ˈhɑːbi ʌv fəˈtɑːɡrəfi ˈæktʃuəli hɛlps mi rɪˈlæks ˈæftər ə ˈstrɛsfəl deɪ æt wɜːrk/",
        vi: "Sở thích chụp ảnh của tôi thực sự giúp tôi thư giãn sau một ngày làm việc căng thẳng."
      },
      {
        en: "Even though I enjoy using social media, I try not to let it distract me from my hobbies.",
        ipa: "/ˈiːvən ðoʊ aɪ ɪnˈdʒɔɪ ˈjuzɪŋ ˈsoʊʃəl ˈmiːdiə, aɪ traɪ nɑːt tu lɛt ɪt dɪˈstrækt mi frʌm maɪ ˈhɑːbiz/",
        vi: "Mặc dù tôi thích dùng mạng xã hội, tôi cố không để nó làm xao nhãng khỏi các sở thích của mình."
      },
      {
        en: "Because my job requires long hours at a screen, I make sure to exercise to protect my eyesight and posture.",
        ipa: "/bɪˈkɔːz maɪ dʒɑːb rɪˈkwaɪərz lɔːŋ ˈaʊərz æt ə skriːn, aɪ meɪk ʃʊr tu ˈɛksərsaɪz tu prəˈtɛkt maɪ ˈaɪsaɪt ənd ˈpɑːstʃər/",
        vi: "Vì công việc đòi hỏi ngồi nhiều giờ trước màn hình, tôi luôn tập thể dục để bảo vệ thị lực và tư thế của mình."
      },
      {
        en: "However busy I am with work, I always try to plan a short trip every few months to recharge.",
        ipa: "/haʊˈɛvər ˈbɪzi aɪ æm wɪð wɜːrk, aɪ ˈɔːlweɪz traɪ tu plæn ə ʃɔːrt trɪp ˈɛvri fju mʌnθs tu riˈtʃɑːrdʒ/",
        vi: "Dù bận rộn với công việc đến đâu, tôi luôn cố lên kế hoạch cho một chuyến đi ngắn vài tháng một lần để nạp lại năng lượng."
      },
      {
        en: "In addition to going to the gym, I also use a fitness app to track my progress and stay motivated.",
        ipa: "/ɪn əˈdɪʃən tu ˈɡoʊɪŋ tu ðə dʒɪm, aɪ ˈɔːlsoʊ juz ə ˈfɪtnəs æp tu træk maɪ ˈprɑːɡrɛs ənd steɪ ˈmoʊtɪveɪtɪd/",
        vi: "Ngoài việc đến phòng tập, tôi còn dùng một ứng dụng thể hình để theo dõi tiến độ và giữ động lực."
      },
      {
        en: "No matter how tired I am after work, I still make time for my hobbies on the weekend.",
        ipa: "/noʊ ˈmætər haʊ ˈtaɪərd aɪ æm ˈæftər wɜːrk, aɪ stɪl meɪk taɪm fɔːr maɪ ˈhɑːbiz ɑːn ðə ˈwiːkɛnd/",
        vi: "Dù mệt đến đâu sau giờ làm, tôi vẫn dành thời gian cho sở thích của mình vào cuối tuần."
      },
      {
        en: "My last trip was so relaxing that I came back to work feeling much more productive.",
        ipa: "/maɪ læst trɪp wəz soʊ rɪˈlæksɪŋ ðæt aɪ keɪm bæk tu wɜːrk ˈfiːlɪŋ mʌtʃ mɔːr prəˈdʌktɪv/",
        vi: "Chuyến đi gần nhất của tôi thư giãn đến mức khi quay lại làm việc tôi cảm thấy hiệu quả hơn hẳn."
      },
      {
        en: "Overall, balancing work, health, hobbies, travel, and technology has taught me the importance of a well-rounded life.",
        ipa: "/ˌoʊvərˈɔːl, ˈbælənsɪŋ wɜːrk, hɛlθ, ˈhɑːbiz, ˈtrævəl, ənd tɛkˈnɑːlədʒi hæz tɔːt mi ðə ɪmˈpɔːrtəns ʌv ə wɛl ˈraʊndɪd laɪf/",
        vi: "Nhìn chung, việc cân bằng công việc, sức khỏe, sở thích, du lịch, và công nghệ đã dạy tôi tầm quan trọng của một cuộc sống toàn diện."
      }
    ],
    vocabulary: [
      { word: "although", ipa: "/ɔːlˈðoʊ/", type: "conj", meaning: "mặc dù" },
      { word: "because of", ipa: "/bɪˈkɔːz ʌv/", type: "phrase", meaning: "bởi vì (do)" },
      { word: "energetic", ipa: "/ˌɛnərˈdʒɛtɪk/", type: "adj", meaning: "tràn đầy năng lượng" },
      { word: "distract", ipa: "/dɪˈstrækt/", type: "v", meaning: "làm xao nhãng" },
      { word: "posture", ipa: "/ˈpɑːstʃər/", type: "n", meaning: "tư thế" },
      { word: "however", ipa: "/haʊˈɛvər/", type: "adv", meaning: "dù thế nào, tuy nhiên" },
      { word: "recharge", ipa: "/riˈtʃɑːrdʒ/", type: "v", meaning: "nạp lại năng lượng" },
      { word: "in addition to", ipa: "/ɪn əˈdɪʃən tu/", type: "phrase", meaning: "ngoài ra, thêm vào đó" },
      { word: "track progress", ipa: "/træk ˈprɑːɡrɛs/", type: "phrase", meaning: "theo dõi tiến độ" },
      { word: "no matter how", ipa: "/noʊ ˈmætər haʊ/", type: "phrase", meaning: "dù... đến đâu" },
      { word: "productive", ipa: "/prəˈdʌktɪv/", type: "adj", meaning: "năng suất, hiệu quả" },
      { word: "well-rounded", ipa: "/wɛl ˈraʊndɪd/", type: "adj", meaning: "toàn diện" }
    ],
    grammar: [
      {
        sentence: "Although I love traveling, I don't have much time for trips because of my busy work schedule.",
        explain: "Liên từ nhượng bộ <b>although</b> đứng đầu câu. <b>because of</b> + danh từ (khác với <b>because</b> + mệnh đề) giải thích lý do."
      },
      {
        sentence: "I try to exercise regularly, so I usually feel more energetic when I'm at the office.",
        explain: "Liên từ chỉ kết quả <b>so</b> nối nguyên nhân - kết quả. Mệnh đề thời gian <b>when</b>."
      },
      {
        sentence: "My hobby of photography actually helps me relax after a stressful day at work.",
        explain: "Cấu trúc <b>help + tân ngữ + V nguyên mẫu</b>. Giới từ <b>after</b> + danh từ chỉ thời gian."
      },
      {
        sentence: "Even though I enjoy using social media, I try not to let it distract me from my hobbies.",
        explain: "Liên từ nhượng bộ mạnh <b>even though</b>. Cấu trúc <b>let + tân ngữ + V nguyên mẫu</b>, phủ định với <b>try not to</b>."
      },
      {
        sentence: "Because my job requires long hours at a screen, I make sure to exercise to protect my eyesight and posture.",
        explain: "Liên từ chỉ lý do <b>because</b> đứng đầu câu, theo sau là mệnh đề chính. Hai cụm <b>to V</b> liên tiếp (<b>make sure to, to protect</b>) chỉ hành động nối tiếp."
      },
      {
        sentence: "However busy I am with work, I always try to plan a short trip every few months to recharge.",
        explain: "Cấu trúc nhượng bộ <b>however + tính từ + S + V</b>, nghĩa là dù... thế nào."
      },
      {
        sentence: "In addition to going to the gym, I also use a fitness app to track my progress and stay motivated.",
        explain: "Cụm từ nối <b>in addition to + V-ing</b> đứng đầu câu để bổ sung thông tin."
      },
      {
        sentence: "No matter how tired I am after work, I still make time for my hobbies on the weekend.",
        explain: "Cấu trúc nhượng bộ <b>no matter how + tính từ + S + V</b>, nghĩa là dù... đến đâu."
      },
      {
        sentence: "My last trip was so relaxing that I came back to work feeling much more productive.",
        explain: "Cấu trúc kết quả <b>so + tính từ + that + mệnh đề</b>, nghĩa là quá... đến nỗi."
      },
      {
        sentence: "Overall, balancing work, health, hobbies, travel, and technology has taught me the importance of a well-rounded life.",
        explain: "Danh động từ <b>balancing...</b> làm chủ ngữ. Liệt kê nhiều danh từ nối bằng dấu phẩy và <b>and</b> ở cuối."
      }
    ],
    speaking: [
      {
        cues: "travel / busy schedule / although",
        question: "Although you might be busy, how do you still make time to travel?",
        vi: "Dù có thể bận rộn, bạn vẫn dành thời gian đi du lịch như thế nào?",
        hint: "Dùng <b>Although..., I still...</b>"
      },
      {
        cues: "exercise / energy / work",
        question: "How does exercising affect your energy level at work?",
        vi: "Việc tập thể dục ảnh hưởng đến mức năng lượng của bạn trong công việc như thế nào?",
        hint: "Dùng <b>..., so I feel...</b>"
      },
      {
        cues: "hobby / stress relief",
        question: "How does your hobby help you deal with a stressful day at work?",
        vi: "Sở thích của bạn giúp bạn đối phó với ngày làm việc căng thẳng như thế nào?",
        hint: "Dùng <b>help + tân ngữ + V nguyên mẫu</b>"
      },
      {
        cues: "social media / hobbies / distraction",
        question: "Does social media ever distract you from your hobbies or work? How do you handle it?",
        vi: "Mạng xã hội có bao giờ làm bạn xao nhãng khỏi sở thích hay công việc không? Bạn xử lý thế nào?",
        hint: "Dùng <b>even though..., I try not to let it...</b>"
      },
      {
        cues: "screen time / posture / exercise",
        question: "Because of long hours at a screen, what do you do to protect your health?",
        vi: "Vì phải ngồi màn hình lâu, bạn làm gì để bảo vệ sức khỏe?",
        hint: "Dùng <b>because + mệnh đề, I make sure to...</b>"
      },
      {
        cues: "no matter how tired / hobbies",
        question: "No matter how tired you are, do you still make time for your hobbies?",
        vi: "Dù mệt đến đâu, bạn có vẫn dành thời gian cho sở thích không?",
        hint: "Dùng <b>No matter how + tính từ + S + V, S + still...</b>"
      },
      {
        cues: "work + health + hobbies + travel + tech / balance",
        question: "How do you balance work, health, hobbies, travel, and technology in your life?",
        vi: "Bạn cân bằng công việc, sức khỏe, sở thích, du lịch và công nghệ trong cuộc sống như thế nào?",
        hint: "Dùng danh động từ làm chủ ngữ <b>Balancing... has taught me...</b>"
      }
    ]
  },
  {
    date: "2026-12-14",
    topic: "Họp hành (Meetings)",
    sentences: [
      {
        en: "Every Monday morning, our team holds a short meeting to go over the plan for the week.",
        ipa: "/ˈɛvri ˈmʌndeɪ ˈmɔːrnɪŋ, ˈaʊər tiːm hoʊldz ə ʃɔːrt ˈmiːtɪŋ tu ɡoʊ ˈoʊvər ðə plæn fɔːr ðə wiːk/",
        vi: "Mỗi sáng thứ Hai, nhóm chúng tôi tổ chức một cuộc họp ngắn để điểm qua kế hoạch trong tuần."
      },
      {
        en: "Before the meeting, the organizer sends out an agenda so that everyone can prepare in advance.",
        ipa: "/bɪˈfɔːr ðə ˈmiːtɪŋ, ði ˈɔːrɡənaɪzər sɛndz aʊt ən əˈdʒɛndə soʊ ðæt ˈɛvriwʌn kæn prɪˈpɛr ɪn ədˈvæns/",
        vi: "Trước cuộc họp, người tổ chức gửi chương trình họp để mọi người có thể chuẩn bị trước."
      },
      {
        en: "During the meeting, I take notes and write down the action items assigned to me.",
        ipa: "/ˈdʊrɪŋ ðə ˈmiːtɪŋ, aɪ teɪk noʊts ənd raɪt daʊn ði ˈækʃən ˈaɪtəmz əˈsaɪnd tu mi/",
        vi: "Trong lúc họp, tôi ghi chép và viết lại những đầu việc được giao cho mình."
      },
      {
        en: "If I can't attend, I let my team leader know and ask a colleague to fill me in afterward.",
        ipa: "/ɪf aɪ kænt əˈtɛnd, aɪ lɛt maɪ tiːm ˈliːdər noʊ ənd æsk ə ˈkɑːliːɡ tu fɪl mi ɪn ˈæftərwərd/",
        vi: "Nếu không thể tham dự, tôi báo cho trưởng nhóm biết và nhờ một đồng nghiệp cập nhật lại cho tôi sau đó."
      },
      {
        en: "When I want to share an idea, I politely say, 'Could I add something here?'",
        ipa: "/wɛn aɪ wɑːnt tu ʃɛr ən aɪˈdiə, aɪ pəˈlaɪtli seɪ, kʊd aɪ æd ˈsʌmθɪŋ hɪr/",
        vi: "Khi muốn chia sẻ một ý tưởng, tôi lịch sự nói: 'Tôi có thể bổ sung một chút được không?'"
      },
      {
        en: "If someone is speaking too fast, it's perfectly fine to ask them to clarify their point.",
        ipa: "/ɪf ˈsʌmwʌn ɪz ˈspiːkɪŋ tu fæst, ɪts ˈpɜːrfɪktli faɪn tu æsk ðɛm tu ˈklɛrəfaɪ ðɛr pɔɪnt/",
        vi: "Nếu ai đó nói quá nhanh, hoàn toàn bình thường khi đề nghị họ làm rõ ý của mình."
      },
      {
        en: "Our manager keeps the discussion on track and makes sure we don't run over time.",
        ipa: "/ˈaʊər ˈmænɪdʒər kiːps ðə dɪˈskʌʃən ɑːn træk ənd meɪks ʃʊr wi doʊnt rʌn ˈoʊvər taɪm/",
        vi: "Quản lý của chúng tôi giữ cho cuộc thảo luận đi đúng hướng và đảm bảo chúng tôi không họp quá giờ."
      },
      {
        en: "Last week, we had to postpone a meeting because two key people were out sick.",
        ipa: "/læst wiːk, wi hæd tu poʊstˈpoʊn ə ˈmiːtɪŋ bɪˈkɔːz tu kiː ˈpiːpəl wɜːr aʊt sɪk/",
        vi: "Tuần trước, chúng tôi phải hoãn một cuộc họp vì hai người chủ chốt bị ốm phải nghỉ."
      },
      {
        en: "Online meetings save travel time, but it is harder to read people's reactions on a screen.",
        ipa: "/ˈɑːnlaɪn ˈmiːtɪŋz seɪv ˈtrævəl taɪm, bʌt ɪt ɪz ˈhɑːrdər tu riːd ˈpiːpəlz riˈækʃənz ɑːn ə skriːn/",
        vi: "Họp trực tuyến tiết kiệm thời gian di chuyển, nhưng khó đọc được phản ứng của mọi người qua màn hình hơn."
      },
      {
        en: "At the end, someone always sums up the key decisions so that nobody leaves confused.",
        ipa: "/æt ði ɛnd, ˈsʌmwʌn ˈɔːlweɪz sʌmz ʌp ðə kiː dɪˈsɪʒənz soʊ ðæt ˈnoʊbɑːdi liːvz kənˈfjuzd/",
        vi: "Cuối buổi, luôn có người tóm tắt lại các quyết định chính để không ai ra về mà còn mơ hồ."
      }
    ],
    vocabulary: [
      { word: "hold a meeting", ipa: "/hoʊld ə ˈmiːtɪŋ/", type: "phrase", meaning: "tổ chức cuộc họp" },
      { word: "go over", ipa: "/ɡoʊ ˈoʊvər/", type: "phrasal verb", meaning: "xem lại, điểm qua" },
      { word: "organizer", ipa: "/ˈɔːrɡənaɪzər/", type: "n", meaning: "người tổ chức" },
      { word: "agenda", ipa: "/əˈdʒɛndə/", type: "n", meaning: "chương trình họp, nội dung họp" },
      { word: "in advance", ipa: "/ɪn ədˈvæns/", type: "phrase", meaning: "trước, sớm" },
      { word: "take notes", ipa: "/teɪk noʊts/", type: "phrase", meaning: "ghi chép" },
      { word: "action item", ipa: "/ˈækʃən ˈaɪtəm/", type: "n", meaning: "đầu việc cần làm (sau cuộc họp)" },
      { word: "fill someone in", ipa: "/fɪl ˈsʌmwʌn ɪn/", type: "phrasal verb", meaning: "cập nhật thông tin cho ai" },
      { word: "clarify", ipa: "/ˈklɛrəfaɪ/", type: "v", meaning: "làm rõ" },
      { word: "keep on track", ipa: "/kiːp ɑːn træk/", type: "phrase", meaning: "giữ đúng hướng, đúng tiến độ" },
      { word: "run over time", ipa: "/rʌn ˈoʊvər taɪm/", type: "phrase", meaning: "kéo dài quá giờ" },
      { word: "postpone", ipa: "/poʊstˈpoʊn/", type: "v", meaning: "hoãn lại" },
      { word: "sum up", ipa: "/sʌm ʌp/", type: "phrasal verb", meaning: "tóm tắt" },
      { word: "decision", ipa: "/dɪˈsɪʒən/", type: "n", meaning: "quyết định" }
    ],
    grammar: [
      {
        sentence: "Every Monday morning, our team holds a short meeting to go over the plan for the week.",
        explain: "Thì <b>hiện tại đơn</b> (<b>holds</b>) cho thói quen lặp lại, đi với <b>every + thời gian</b>. Cụm <b>to go over</b> chỉ mục đích."
      },
      {
        sentence: "Before the meeting, the organizer sends out an agenda so that everyone can prepare in advance.",
        explain: "Cấu trúc <b>so that + S + can + V</b> chỉ mục đích (để ai có thể làm gì). Phrasal verb <b>send out</b> = gửi đi (cho nhiều người)."
      },
      {
        sentence: "During the meeting, I take notes and write down the action items assigned to me.",
        explain: "Giới từ <b>during + danh từ</b> = trong suốt. Phân từ II <b>assigned to me</b> là mệnh đề quan hệ rút gọn bị động (= <b>which are assigned to me</b>)."
      },
      {
        sentence: "If I can't attend, I let my team leader know and ask a colleague to fill me in afterward.",
        explain: "Câu điều kiện loại 0 (<b>If + hiện tại, hiện tại</b>) cho việc luôn làm. Cấu trúc <b>let + O + V nguyên mẫu</b> và <b>ask + O + to V</b>."
      },
      {
        sentence: "When I want to share an idea, I politely say, 'Could I add something here?'",
        explain: "<b>Could I + V...?</b> là cách xin phép lịch sự, nhẹ nhàng hơn <b>Can I</b>. Trạng từ <b>politely</b> đứng trước động từ."
      },
      {
        sentence: "If someone is speaking too fast, it's perfectly fine to ask them to clarify their point.",
        explain: "Cấu trúc <b>It's + adj + to V</b> (chủ ngữ giả <b>it</b>). <b>too + adj/adv</b> = quá mức. <b>ask + O + to V</b>."
      },
      {
        sentence: "Our manager keeps the discussion on track and makes sure we don't run over time.",
        explain: "Cấu trúc <b>keep + O + trạng thái</b> (giữ cái gì ở trạng thái nào). <b>make sure (that) + mệnh đề</b> = đảm bảo rằng."
      },
      {
        sentence: "Last week, we had to postpone a meeting because two key people were out sick.",
        explain: "<b>had to + V</b> là quá khứ của <b>have to</b> (đã phải). <b>because + mệnh đề</b> chỉ lý do. <b>be out sick</b> = nghỉ ốm."
      },
      {
        sentence: "Online meetings save travel time, but it is harder to read people's reactions on a screen.",
        explain: "So sánh hơn <b>harder</b> với tính từ ngắn. Cấu trúc <b>it is + adj + to V</b>. Liên từ <b>but</b> nối hai ý tương phản."
      },
      {
        sentence: "At the end, someone always sums up the key decisions so that nobody leaves confused.",
        explain: "Phrasal verb <b>sum up</b>. <b>so that</b> chỉ mục đích/kết quả. <b>leave + adj</b> (<b>leaves confused</b>) = ra về trong trạng thái..."
      }
    ],
    speaking: [
      {
        cues: "how often / team / meetings",
        question: "How often does your team hold meetings, and what are they usually about?",
        vi: "Nhóm của bạn họp bao lâu một lần, và thường họp về nội dung gì?",
        hint: "Dùng <b>Every + thời gian, our team holds... to + V</b>"
      },
      {
        cues: "prepare / before / meeting",
        question: "How do you prepare before an important meeting?",
        vi: "Bạn chuẩn bị như thế nào trước một cuộc họp quan trọng?",
        hint: "Dùng <b>Before the meeting, I... so that I can...</b>"
      },
      {
        cues: "can't attend / what / do",
        question: "What do you do if you can't attend a meeting?",
        vi: "Bạn làm gì nếu không thể tham dự một cuộc họp?",
        hint: "Dùng <b>If I can't..., I let... know and ask... to fill me in</b>"
      },
      {
        cues: "share idea / interrupt / politely",
        question: "How do you politely share your idea or interrupt someone in a meeting?",
        vi: "Bạn chia sẻ ý kiến hoặc ngắt lời ai đó một cách lịch sự trong cuộc họp như thế nào?",
        hint: "Dùng <b>I usually say, 'Could I...?'</b>"
      },
      {
        cues: "meeting / run over time / why",
        question: "Do your meetings often run over time? Why do you think that happens?",
        vi: "Các cuộc họp của bạn có hay bị kéo dài quá giờ không? Bạn nghĩ tại sao lại như vậy?",
        hint: "Dùng <b>... because + mệnh đề</b> và <b>make sure (that)...</b>"
      },
      {
        cues: "online meetings / in-person / prefer",
        question: "Do you prefer online meetings or in-person meetings? Why?",
        vi: "Bạn thích họp trực tuyến hay họp trực tiếp hơn? Tại sao?",
        hint: "Dùng so sánh hơn <b>It is easier/harder to + V...</b>"
      },
      {
        cues: "end of meeting / decisions / clear",
        question: "How does your team make sure everyone understands the decisions at the end of a meeting?",
        vi: "Nhóm của bạn đảm bảo mọi người hiểu các quyết định vào cuối buổi họp bằng cách nào?",
        hint: "Dùng <b>someone sums up... so that nobody...</b>"
      }
    ]
  },
  {
    date: "2026-12-15",
    topic: "Email & Giao tiếp công sở (Emails & Workplace Communication)",
    sentences: [
      {
        en: "Most of my communication at work happens through email and our team chat app.",
        ipa: "/moʊst ʌv maɪ kəˌmjunɪˈkeɪʃən æt wɜːrk ˈhæpənz θru ˈiːmeɪl ənd ˈaʊər tiːm tʃæt æp/",
        vi: "Phần lớn việc giao tiếp trong công việc của tôi diễn ra qua email và ứng dụng chat của nhóm."
      },
      {
        en: "When I write a formal email, I start with 'Dear' followed by the person's name.",
        ipa: "/wɛn aɪ raɪt ə ˈfɔːrməl ˈiːmeɪl, aɪ stɑːrt wɪð dɪr ˈfɑːloʊd baɪ ðə ˈpɜːrsənz neɪm/",
        vi: "Khi viết email trang trọng, tôi mở đầu bằng 'Dear' rồi đến tên người nhận."
      },
      {
        en: "A clear subject line helps the reader understand what the message is about at a glance.",
        ipa: "/ə klɪr ˈsʌbdʒɪkt laɪn hɛlps ðə ˈriːdər ˌʌndərˈstænd wʌt ðə ˈmɛsɪdʒ ɪz əˈbaʊt æt ə ɡlæns/",
        vi: "Một dòng tiêu đề rõ ràng giúp người đọc hiểu ngay email nói về điều gì chỉ qua một cái nhìn."
      },
      {
        en: "I always try to keep my emails short and get straight to the point.",
        ipa: "/aɪ ˈɔːlweɪz traɪ tu kiːp maɪ ˈiːmeɪlz ʃɔːrt ənd ɡɛt streɪt tu ðə pɔɪnt/",
        vi: "Tôi luôn cố giữ email ngắn gọn và đi thẳng vào vấn đề."
      },
      {
        en: "If I need something from a colleague, I write, 'Could you please send me the file by Thursday?'",
        ipa: "/ɪf aɪ niːd ˈsʌmθɪŋ frʌm ə ˈkɑːliːɡ, aɪ raɪt, kʊd ju pliːz sɛnd mi ðə faɪl baɪ ˈθɜːrzdeɪ/",
        vi: "Nếu cần gì từ đồng nghiệp, tôi viết: 'Bạn vui lòng gửi tôi tập tin trước thứ Năm được không?'"
      },
      {
        en: "I attach any relevant documents and copy my manager when the topic is important.",
        ipa: "/aɪ əˈtætʃ ˈɛni ˈrɛləvənt ˈdɑːkjəmənts ənd ˈkɑːpi maɪ ˈmænɪdʒər wɛn ðə ˈtɑːpɪk ɪz ɪmˈpɔːrtənt/",
        vi: "Tôi đính kèm các tài liệu liên quan và CC cho quản lý khi vấn đề quan trọng."
      },
      {
        en: "It is polite to reply within twenty-four hours, even if it is just to say you received the message.",
        ipa: "/ɪt ɪz pəˈlaɪt tu rɪˈplaɪ wɪˈðɪn ˈtwɛnti fɔːr ˈaʊərz, ˈiːvən ɪf ɪt ɪz dʒʌst tu seɪ ju rɪˈsiːvd ðə ˈmɛsɪdʒ/",
        vi: "Trả lời trong vòng hai mươi bốn giờ là lịch sự, kể cả khi chỉ để báo rằng bạn đã nhận được thư."
      },
      {
        en: "If I haven't heard back after a few days, I send a friendly follow-up.",
        ipa: "/ɪf aɪ ˈhævənt hɜːrd bæk ˈæftər ə fju deɪz, aɪ sɛnd ə ˈfrɛndli ˈfɑːloʊ ʌp/",
        vi: "Nếu sau vài ngày vẫn chưa nhận được phản hồi, tôi gửi một email nhắc lại thân thiện."
      },
      {
        en: "Before clicking 'Send,' I always proofread my email to avoid embarrassing typos.",
        ipa: "/bɪˈfɔːr ˈklɪkɪŋ sɛnd, aɪ ˈɔːlweɪz ˈpruːfriːd maɪ ˈiːmeɪl tu əˈvɔɪd ɪmˈbærəsɪŋ ˈtaɪpoʊz/",
        vi: "Trước khi bấm 'Gửi', tôi luôn đọc soát lại email để tránh những lỗi chính tả đáng xấu hổ."
      },
      {
        en: "I usually end with 'Best regards' and my name, which sounds professional but not too stiff.",
        ipa: "/aɪ ˈjuʒuəli ɛnd wɪð bɛst rɪˈɡɑːrdz ənd maɪ neɪm, wɪtʃ saʊndz prəˈfɛʃənəl bʌt nɑːt tu stɪf/",
        vi: "Tôi thường kết thúc bằng 'Best regards' và tên mình, nghe vừa chuyên nghiệp vừa không quá cứng nhắc."
      }
    ],
    vocabulary: [
      { word: "communication", ipa: "/kəˌmjunɪˈkeɪʃən/", type: "n", meaning: "sự giao tiếp, trao đổi" },
      { word: "formal", ipa: "/ˈfɔːrməl/", type: "adj", meaning: "trang trọng" },
      { word: "subject line", ipa: "/ˈsʌbdʒɪkt laɪn/", type: "n", meaning: "dòng tiêu đề email" },
      { word: "at a glance", ipa: "/æt ə ɡlæns/", type: "phrase", meaning: "chỉ cần nhìn qua" },
      { word: "get straight to the point", ipa: "/ɡɛt streɪt tu ðə pɔɪnt/", type: "phrase", meaning: "đi thẳng vào vấn đề" },
      { word: "attach", ipa: "/əˈtætʃ/", type: "v", meaning: "đính kèm" },
      { word: "relevant", ipa: "/ˈrɛləvənt/", type: "adj", meaning: "liên quan" },
      { word: "copy (cc)", ipa: "/ˈkɑːpi/", type: "v", meaning: "gửi kèm một bản (CC) cho ai" },
      { word: "reply", ipa: "/rɪˈplaɪ/", type: "v", meaning: "trả lời, phản hồi" },
      { word: "hear back", ipa: "/hɪr bæk/", type: "phrasal verb", meaning: "nhận được hồi âm" },
      { word: "follow-up", ipa: "/ˈfɑːloʊ ʌp/", type: "n", meaning: "email/tin nhắn nhắc lại, theo dõi tiếp" },
      { word: "proofread", ipa: "/ˈpruːfriːd/", type: "v", meaning: "đọc soát lỗi" },
      { word: "typo", ipa: "/ˈtaɪpoʊ/", type: "n", meaning: "lỗi đánh máy" },
      { word: "Best regards", ipa: "/bɛst rɪˈɡɑːrdz/", type: "phrase", meaning: "Trân trọng (câu kết email)" },
      { word: "stiff", ipa: "/stɪf/", type: "adj", meaning: "cứng nhắc, khách sáo" }
    ],
    grammar: [
      {
        sentence: "Most of my communication at work happens through email and our team chat app.",
        explain: "<b>Most of + my/the + danh từ</b> = phần lớn. Danh từ không đếm được <b>communication</b> đi với động từ số ít <b>happens</b>. Giới từ <b>through</b> = thông qua."
      },
      {
        sentence: "When I write a formal email, I start with 'Dear' followed by the person's name.",
        explain: "Mệnh đề thời gian <b>When + hiện tại đơn</b>. <b>followed by</b> = theo sau là. Sở hữu cách <b>the person's name</b>."
      },
      {
        sentence: "A clear subject line helps the reader understand what the message is about at a glance.",
        explain: "Cấu trúc <b>help + O + V nguyên mẫu</b>. Câu hỏi gián tiếp <b>what the message is about</b> (chủ ngữ đứng trước động từ, không đảo)."
      },
      {
        sentence: "I always try to keep my emails short and get straight to the point.",
        explain: "<b>try to + V</b> = cố gắng làm gì. <b>keep + O + adj</b> (<b>keep my emails short</b>) = giữ cho cái gì như thế nào."
      },
      {
        sentence: "If I need something from a colleague, I write, 'Could you please send me the file by Thursday?'",
        explain: "<b>Could you please + V...?</b> là lời đề nghị lịch sự. Giới từ <b>by + thời điểm</b> = trước/muộn nhất là."
      },
      {
        sentence: "I attach any relevant documents and copy my manager when the topic is important.",
        explain: "<b>any + danh từ số nhiều</b> trong câu khẳng định = bất kỳ ... nào. Mệnh đề <b>when</b> chỉ điều kiện/thời điểm."
      },
      {
        sentence: "It is polite to reply within twenty-four hours, even if it is just to say you received the message.",
        explain: "Cấu trúc <b>It is + adj + to V</b>. <b>within + khoảng thời gian</b> = trong vòng. <b>even if</b> = kể cả khi."
      },
      {
        sentence: "If I haven't heard back after a few days, I send a friendly follow-up.",
        explain: "Mệnh đề <b>If</b> dùng <b>hiện tại hoàn thành</b> (<b>haven't heard back</b>) để nhấn mạnh việc chưa xảy ra tính đến lúc đó. <b>a few + danh từ số nhiều</b> = một vài."
      },
      {
        sentence: "Before clicking 'Send,' I always proofread my email to avoid embarrassing typos.",
        explain: "<b>Before + V-ing</b> (rút gọn khi cùng chủ ngữ). <b>avoid + danh từ/V-ing</b>. Tính từ đuôi <b>-ing</b> (<b>embarrassing</b>) mô tả tính chất của sự vật."
      },
      {
        sentence: "I usually end with 'Best regards' and my name, which sounds professional but not too stiff.",
        explain: "Mệnh đề quan hệ không xác định <b>, which...</b> bổ nghĩa cho cả cụm phía trước. <b>sound + adj</b> = nghe có vẻ. <b>not too + adj</b> = không quá."
      }
    ],
    speaking: [
      {
        cues: "communicate / colleagues / mostly",
        question: "How do you mostly communicate with your colleagues: email, chat, or face to face?",
        vi: "Bạn chủ yếu giao tiếp với đồng nghiệp bằng cách nào: email, chat hay gặp trực tiếp?",
        hint: "Dùng <b>Most of my communication happens through...</b>"
      },
      {
        cues: "formal email / start / end",
        question: "How do you usually start and end a formal email?",
        vi: "Bạn thường mở đầu và kết thúc một email trang trọng như thế nào?",
        hint: "Dùng <b>I start with... followed by...</b> và <b>I end with...</b>"
      },
      {
        cues: "good email / qualities",
        question: "In your opinion, what makes a work email clear and effective?",
        vi: "Theo bạn, điều gì làm cho một email công việc rõ ràng và hiệu quả?",
        hint: "Dùng <b>help + O + V</b> và <b>keep + O + adj</b>"
      },
      {
        cues: "ask colleague / favor / politely",
        question: "How do you politely ask a colleague to do something for you in writing?",
        vi: "Bạn nhờ đồng nghiệp làm việc gì đó bằng văn bản một cách lịch sự như thế nào?",
        hint: "Dùng <b>Could you please + V... by + thời điểm?</b>"
      },
      {
        cues: "how quickly / reply / emails",
        question: "How quickly do you usually reply to work emails?",
        vi: "Bạn thường trả lời email công việc nhanh đến mức nào?",
        hint: "Dùng <b>I try to reply within...</b> và <b>even if...</b>"
      },
      {
        cues: "no reply / what / do",
        question: "What do you do if someone doesn't reply to your email?",
        vi: "Bạn làm gì nếu ai đó không trả lời email của bạn?",
        hint: "Dùng <b>If I haven't heard back after..., I...</b>"
      },
      {
        cues: "mistake / email / ever",
        question: "Have you ever sent an email with an embarrassing mistake? What happened?",
        vi: "Bạn đã bao giờ gửi một email có lỗi đáng xấu hổ chưa? Chuyện gì đã xảy ra?",
        hint: "Dùng <b>Once, I sent... Since then, I always + V before + V-ing</b>"
      }
    ]
  },
  {
    date: "2026-12-16",
    topic: "Thuyết trình (Giving Presentations)",
    sentences: [
      {
        en: "Next Wednesday, I have to give a presentation on our quarterly sales results.",
        ipa: "/nɛkst ˈwɛnzdeɪ, aɪ hæv tu ɡɪv ə ˌprɛzənˈteɪʃən ɑːn ˈaʊər ˈkwɔːrtərli seɪlz rɪˈzʌlts/",
        vi: "Thứ Tư tới, tôi phải thuyết trình về kết quả kinh doanh quý của chúng tôi."
      },
      {
        en: "I'm preparing about fifteen slides, and each one will have only a few key points.",
        ipa: "/aɪm prɪˈpɛrɪŋ əˈbaʊt ˌfɪfˈtiːn slaɪdz, ənd iːtʃ wʌn wɪl hæv ˈoʊnli ə fju kiː pɔɪnts/",
        vi: "Tôi đang chuẩn bị khoảng mười lăm trang chiếu, và mỗi trang chỉ có vài ý chính."
      },
      {
        en: "To make the numbers easier to understand, I'm going to use simple charts and graphs.",
        ipa: "/tu meɪk ðə ˈnʌmbərz ˈiːziər tu ˌʌndərˈstænd, aɪm ˈɡoʊɪŋ tu juz ˈsɪmpəl tʃɑːrts ənd ɡræfs/",
        vi: "Để các con số dễ hiểu hơn, tôi sẽ dùng các biểu đồ đơn giản."
      },
      {
        en: "I will open with a short story to grab the audience's attention.",
        ipa: "/aɪ wɪl ˈoʊpən wɪð ə ʃɔːrt ˈstɔːri tu ɡræb ði ˈɔːdiənsɪz əˈtɛnʃən/",
        vi: "Tôi sẽ mở đầu bằng một câu chuyện ngắn để thu hút sự chú ý của khán giả."
      },
      {
        en: "After the introduction, I'll say, 'Let's move on to the main results.'",
        ipa: "/ˈæftər ði ˌɪntrəˈdʌkʃən, aɪl seɪ, lɛts muv ɑːn tu ðə meɪn rɪˈzʌlts/",
        vi: "Sau phần giới thiệu, tôi sẽ nói: 'Bây giờ chúng ta chuyển sang các kết quả chính.'"
      },
      {
        en: "I have rehearsed my talk several times in front of a mirror to build my confidence.",
        ipa: "/aɪ hæv rɪˈhɜːrst maɪ tɔːk ˈsɛvrəl taɪmz ɪn frʌnt ʌv ə ˈmɪrər tu bɪld maɪ ˈkɑːnfɪdəns/",
        vi: "Tôi đã tập dượt bài nói vài lần trước gương để tăng sự tự tin."
      },
      {
        en: "Even though I still get nervous, I try to speak slowly and make eye contact.",
        ipa: "/ˈiːvən ðoʊ aɪ stɪl ɡɛt ˈnɜːrvəs, aɪ traɪ tu spiːk ˈsloʊli ənd meɪk aɪ ˈkɑːntækt/",
        vi: "Dù vẫn còn hồi hộp, tôi cố nói chậm và giao tiếp bằng mắt."
      },
      {
        en: "If the projector stops working, I will have a printed handout as a backup.",
        ipa: "/ɪf ðə prəˈdʒɛktər stɑːps ˈwɜːrkɪŋ, aɪ wɪl hæv ə ˈprɪntɪd ˈhændaʊt æz ə ˈbækʌp/",
        vi: "Nếu máy chiếu ngừng hoạt động, tôi sẽ có tài liệu in sẵn để dự phòng."
      },
      {
        en: "At the end, I'll invite questions, and if I don't know an answer, I'll promise to get back to them.",
        ipa: "/æt ði ɛnd, aɪl ɪnˈvaɪt ˈkwɛstʃənz, ənd ɪf aɪ doʊnt noʊ ən ˈænsər, aɪl ˈprɑːmɪs tu ɡɛt bæk tu ðɛm/",
        vi: "Cuối buổi, tôi sẽ mời mọi người đặt câu hỏi, và nếu không biết câu trả lời, tôi sẽ hứa phản hồi họ sau."
      },
      {
        en: "A good presentation is not about showing everything you know, but about delivering a clear message.",
        ipa: "/ə ɡʊd ˌprɛzənˈteɪʃən ɪz nɑːt əˈbaʊt ˈʃoʊɪŋ ˈɛvriθɪŋ ju noʊ, bʌt əˈbaʊt dɪˈlɪvərɪŋ ə klɪr ˈmɛsɪdʒ/",
        vi: "Một bài thuyết trình hay không phải là khoe hết những gì bạn biết, mà là truyền tải một thông điệp rõ ràng."
      }
    ],
    vocabulary: [
      { word: "give a presentation", ipa: "/ɡɪv ə ˌprɛzənˈteɪʃən/", type: "phrase", meaning: "thuyết trình" },
      { word: "quarterly", ipa: "/ˈkwɔːrtərli/", type: "adj", meaning: "hàng quý" },
      { word: "slide", ipa: "/slaɪd/", type: "n", meaning: "trang chiếu (slide)" },
      { word: "key point", ipa: "/kiː pɔɪnt/", type: "n", meaning: "ý chính" },
      { word: "chart", ipa: "/tʃɑːrt/", type: "n", meaning: "biểu đồ" },
      { word: "grab attention", ipa: "/ɡræb əˈtɛnʃən/", type: "phrase", meaning: "thu hút sự chú ý" },
      { word: "audience", ipa: "/ˈɔːdiəns/", type: "n", meaning: "khán giả, người nghe" },
      { word: "move on to", ipa: "/muv ɑːn tu/", type: "phrasal verb", meaning: "chuyển sang (phần tiếp theo)" },
      { word: "rehearse", ipa: "/rɪˈhɜːrs/", type: "v", meaning: "tập dượt" },
      { word: "confidence", ipa: "/ˈkɑːnfɪdəns/", type: "n", meaning: "sự tự tin" },
      { word: "make eye contact", ipa: "/meɪk aɪ ˈkɑːntækt/", type: "phrase", meaning: "giao tiếp bằng mắt" },
      { word: "projector", ipa: "/prəˈdʒɛktər/", type: "n", meaning: "máy chiếu" },
      { word: "handout", ipa: "/ˈhændaʊt/", type: "n", meaning: "tài liệu phát tay" },
      { word: "backup", ipa: "/ˈbækʌp/", type: "n", meaning: "phương án dự phòng" },
      { word: "get back to someone", ipa: "/ɡɛt bæk tu ˈsʌmwʌn/", type: "phrasal verb", meaning: "phản hồi lại ai sau" }
    ],
    grammar: [
      {
        sentence: "Next Wednesday, I have to give a presentation on our quarterly sales results.",
        explain: "<b>have to + V</b> diễn tả nghĩa vụ trong tương lai gần (đi với <b>next Wednesday</b>). Giới từ <b>on</b> = về (chủ đề)."
      },
      {
        sentence: "I'm preparing about fifteen slides, and each one will have only a few key points.",
        explain: "<b>Hiện tại tiếp diễn</b> (<b>I'm preparing</b>) cho việc đang làm dạo này. <b>each + danh từ số ít</b>; <b>one</b> thay cho <b>slide</b>. <b>only a few</b> = chỉ một vài."
      },
      {
        sentence: "To make the numbers easier to understand, I'm going to use simple charts and graphs.",
        explain: "<b>To + V</b> đặt đầu câu chỉ mục đích. <b>make + O + adj</b> (so sánh hơn <b>easier</b>) + <b>to V</b>. <b>be going to + V</b> cho dự định đã lên kế hoạch."
      },
      {
        sentence: "I will open with a short story to grab the audience's attention.",
        explain: "<b>open with + danh từ</b> = mở đầu bằng. Sở hữu cách của danh từ tập hợp <b>the audience's</b>. <b>to grab</b> chỉ mục đích."
      },
      {
        sentence: "After the introduction, I'll say, 'Let's move on to the main results.'",
        explain: "<b>Let's + V</b> = chúng ta hãy (đề nghị). <b>move on to</b> là cụm chuyển ý rất hay dùng khi thuyết trình."
      },
      {
        sentence: "I have rehearsed my talk several times in front of a mirror to build my confidence.",
        explain: "<b>Hiện tại hoàn thành</b> (<b>have rehearsed</b>) + <b>several times</b> diễn tả việc đã làm nhiều lần tính đến nay. <b>in front of</b> = phía trước."
      },
      {
        sentence: "Even though I still get nervous, I try to speak slowly and make eye contact.",
        explain: "<b>Even though + mệnh đề</b> = mặc dù (nhấn mạnh hơn <b>although</b>). <b>get + adj</b> (<b>get nervous</b>) = trở nên. Trạng từ <b>slowly</b> bổ nghĩa cho <b>speak</b>."
      },
      {
        sentence: "If the projector stops working, I will have a printed handout as a backup.",
        explain: "Câu điều kiện loại 1: <b>If + hiện tại đơn, will + V</b>. <b>stop + V-ing</b> = ngừng làm gì. <b>as</b> = với vai trò là."
      },
      {
        sentence: "At the end, I'll invite questions, and if I don't know an answer, I'll promise to get back to them.",
        explain: "Câu điều kiện loại 1 lồng trong câu ghép. <b>promise + to V</b> = hứa làm gì. <b>get back to + người</b> = phản hồi lại ai."
      },
      {
        sentence: "A good presentation is not about showing everything you know, but about delivering a clear message.",
        explain: "Cấu trúc <b>not about A, but about B</b> (không phải là A mà là B), A và B đều là <b>V-ing</b>. Mệnh đề quan hệ rút gọn <b>everything (that) you know</b>."
      }
    ],
    speaking: [
      {
        cues: "last time / give / presentation",
        question: "When was the last time you gave a presentation, and what was it about?",
        vi: "Lần gần nhất bạn thuyết trình là khi nào, và nó nói về điều gì?",
        hint: "Dùng quá khứ đơn <b>I gave a presentation on...</b>"
      },
      {
        cues: "prepare / slides / how",
        question: "How do you usually prepare your slides for a presentation?",
        vi: "Bạn thường chuẩn bị các trang chiếu cho bài thuyết trình như thế nào?",
        hint: "Dùng <b>To make..., I use...</b> và <b>each slide has...</b>"
      },
      {
        cues: "start / presentation / attention",
        question: "How do you like to start a presentation to get people's attention?",
        vi: "Bạn thích mở đầu bài thuyết trình như thế nào để thu hút sự chú ý của mọi người?",
        hint: "Dùng <b>I open with... to grab...</b>"
      },
      {
        cues: "nervous / speaking / audience",
        question: "Do you get nervous when you speak in front of an audience? How do you deal with it?",
        vi: "Bạn có hồi hộp khi nói trước khán giả không? Bạn xử lý điều đó thế nào?",
        hint: "Dùng <b>Even though I get nervous, I try to...</b>"
      },
      {
        cues: "rehearse / how many times",
        question: "How many times do you usually rehearse before an important presentation?",
        vi: "Bạn thường tập dượt bao nhiêu lần trước một bài thuyết trình quan trọng?",
        hint: "Dùng <b>I have rehearsed... several times</b>"
      },
      {
        cues: "technical problem / what / do",
        question: "What would you do if something went wrong with the technology during your talk?",
        vi: "Bạn sẽ làm gì nếu thiết bị gặp sự cố trong lúc bạn đang trình bày?",
        hint: "Dùng <b>If + S + V..., I will have/use... as a backup</b>"
      },
      {
        cues: "difficult question / answer / don't know",
        question: "How do you respond when someone asks a question you can't answer?",
        vi: "Bạn phản ứng thế nào khi ai đó hỏi một câu bạn không trả lời được?",
        hint: "Dùng <b>I promise to get back to them...</b>"
      },
      {
        cues: "good presentation / most important",
        question: "In your opinion, what is the most important thing in a good presentation?",
        vi: "Theo bạn, điều quan trọng nhất trong một bài thuyết trình hay là gì?",
        hint: "Dùng <b>It is not about + V-ing, but about + V-ing</b>"
      }
    ]
  },
  {
    date: "2026-12-17",
    topic: "Làm việc với sếp: Phản hồi & Xin nghỉ phép (Working with Your Manager: Feedback & Time Off)",
    sentences: [
      {
        en: "Every month, I have a one-on-one meeting with my manager to discuss my performance.",
        ipa: "/ˈɛvri mʌnθ, aɪ hæv ə ˈwʌn ɑːn ˈwʌn ˈmiːtɪŋ wɪð maɪ ˈmænɪdʒər tu dɪˈskʌs maɪ pərˈfɔːrməns/",
        vi: "Mỗi tháng, tôi có một buổi gặp riêng với quản lý để trao đổi về hiệu quả công việc của mình."
      },
      {
        en: "She usually starts by pointing out what I have done well recently.",
        ipa: "/ʃi ˈjuʒuəli stɑːrts baɪ ˈpɔɪntɪŋ aʊt wʌt aɪ hæv dʌn wɛl ˈriːsəntli/",
        vi: "Chị ấy thường bắt đầu bằng việc chỉ ra những gì tôi đã làm tốt gần đây."
      },
      {
        en: "Then she gives me some constructive feedback on areas where I could improve.",
        ipa: "/ðɛn ʃi ɡɪvz mi sʌm kənˈstrʌktɪv ˈfiːdbæk ɑːn ˈɛriəz wɛr aɪ kʊd ɪmˈpruv/",
        vi: "Sau đó chị ấy đưa ra một số góp ý mang tính xây dựng về những mặt tôi có thể cải thiện."
      },
      {
        en: "At first, criticism made me feel defensive, but now I see it as a chance to grow.",
        ipa: "/æt fɜːrst, ˈkrɪtɪsɪzəm meɪd mi fiːl dɪˈfɛnsɪv, bʌt naʊ aɪ siː ɪt æz ə tʃæns tu ɡroʊ/",
        vi: "Lúc đầu, lời phê bình khiến tôi muốn phòng thủ, nhưng giờ tôi xem đó là cơ hội để phát triển."
      },
      {
        en: "Last time, she suggested that I delegate more tasks instead of doing everything myself.",
        ipa: "/læst taɪm, ʃi səɡˈdʒɛstɪd ðæt aɪ ˈdɛlɪɡeɪt mɔːr tæsks ɪnˈstɛd ʌv ˈduɪŋ ˈɛvriθɪŋ maɪˈsɛlf/",
        vi: "Lần trước, chị ấy gợi ý tôi nên giao bớt việc cho người khác thay vì tự làm mọi thứ."
      },
      {
        en: "I also asked her whether I could take on more responsibility next quarter.",
        ipa: "/aɪ ˈɔːlsoʊ æskt hɜːr ˈwɛðər aɪ kʊd teɪk ɑːn mɔːr rɪˌspɑːnsəˈbɪləti nɛkst ˈkwɔːrtər/",
        vi: "Tôi cũng hỏi chị ấy liệu tôi có thể đảm nhận thêm trách nhiệm vào quý tới không."
      },
      {
        en: "Next month, I'm planning to take three days off to attend my cousin's wedding.",
        ipa: "/nɛkst mʌnθ, aɪm ˈplænɪŋ tu teɪk θriː deɪz ɔːf tu əˈtɛnd maɪ ˈkʌzənz ˈwɛdɪŋ/",
        vi: "Tháng sau, tôi dự định nghỉ ba ngày để đi dự đám cưới của anh họ."
      },
      {
        en: "To request leave, I need to fill out a form at least two weeks ahead of time.",
        ipa: "/tu rɪˈkwɛst liːv, aɪ niːd tu fɪl aʊt ə fɔːrm æt liːst tu wiːks əˈhɛd ʌv taɪm/",
        vi: "Để xin nghỉ phép, tôi cần điền đơn trước ít nhất hai tuần."
      },
      {
        en: "Before I leave, I will hand over my urgent tasks to a teammate so nothing falls through the cracks.",
        ipa: "/bɪˈfɔːr aɪ liːv, aɪ wɪl hænd ˈoʊvər maɪ ˈɜːrdʒənt tæsks tu ə ˈtiːmmeɪt soʊ ˈnʌθɪŋ fɔːlz θru ðə kræks/",
        vi: "Trước khi nghỉ, tôi sẽ bàn giao các việc gấp cho một đồng đội để không việc gì bị bỏ sót."
      },
      {
        en: "If I ever get sick suddenly, I call my manager first thing in the morning to let her know.",
        ipa: "/ɪf aɪ ˈɛvər ɡɛt sɪk ˈsʌdənli, aɪ kɔːl maɪ ˈmænɪdʒər fɜːrst θɪŋ ɪn ðə ˈmɔːrnɪŋ tu lɛt hɜːr noʊ/",
        vi: "Nếu chẳng may ốm đột ngột, tôi gọi cho quản lý ngay đầu buổi sáng để báo cho chị ấy biết."
      }
    ],
    vocabulary: [
      { word: "one-on-one meeting", ipa: "/ˈwʌn ɑːn ˈwʌn ˈmiːtɪŋ/", type: "n", meaning: "buổi gặp riêng (giữa sếp và nhân viên)" },
      { word: "performance", ipa: "/pərˈfɔːrməns/", type: "n", meaning: "hiệu quả công việc, thành tích" },
      { word: "point out", ipa: "/pɔɪnt aʊt/", type: "phrasal verb", meaning: "chỉ ra" },
      { word: "constructive feedback", ipa: "/kənˈstrʌktɪv ˈfiːdbæk/", type: "n", meaning: "góp ý mang tính xây dựng" },
      { word: "improve", ipa: "/ɪmˈpruv/", type: "v", meaning: "cải thiện" },
      { word: "criticism", ipa: "/ˈkrɪtɪsɪzəm/", type: "n", meaning: "lời phê bình, chỉ trích" },
      { word: "defensive", ipa: "/dɪˈfɛnsɪv/", type: "adj", meaning: "phòng thủ, dễ tự ái" },
      { word: "delegate", ipa: "/ˈdɛlɪɡeɪt/", type: "v", meaning: "giao việc, ủy quyền" },
      { word: "take on", ipa: "/teɪk ɑːn/", type: "phrasal verb", meaning: "đảm nhận" },
      { word: "responsibility", ipa: "/rɪˌspɑːnsəˈbɪləti/", type: "n", meaning: "trách nhiệm" },
      { word: "take a day off", ipa: "/teɪk ə deɪ ɔːf/", type: "phrase", meaning: "nghỉ một ngày" },
      { word: "request leave", ipa: "/rɪˈkwɛst liːv/", type: "phrase", meaning: "xin nghỉ phép" },
      { word: "fill out", ipa: "/fɪl aʊt/", type: "phrasal verb", meaning: "điền (đơn, mẫu)" },
      { word: "hand over", ipa: "/hænd ˈoʊvər/", type: "phrasal verb", meaning: "bàn giao" },
      { word: "fall through the cracks", ipa: "/fɔːl θru ðə kræks/", type: "phrase", meaning: "bị bỏ sót, bị lãng quên" }
    ],
    grammar: [
      {
        sentence: "Every month, I have a one-on-one meeting with my manager to discuss my performance.",
        explain: "Hiện tại đơn cho việc định kỳ. <b>discuss + danh từ</b> (không có <b>about</b>). <b>to discuss</b> chỉ mục đích."
      },
      {
        sentence: "She usually starts by pointing out what I have done well recently.",
        explain: "<b>start by + V-ing</b> = bắt đầu bằng việc. Mệnh đề danh từ <b>what I have done</b> làm tân ngữ. Hiện tại hoàn thành đi với <b>recently</b>."
      },
      {
        sentence: "Then she gives me some constructive feedback on areas where I could improve.",
        explain: "<b>feedback</b> là danh từ không đếm được (dùng <b>some</b>, không thêm -s). Trạng từ quan hệ <b>where</b> bổ nghĩa cho <b>areas</b>. <b>could</b> chỉ khả năng."
      },
      {
        sentence: "At first, criticism made me feel defensive, but now I see it as a chance to grow.",
        explain: "Cấu trúc <b>make + O + V nguyên mẫu</b> (khiến ai làm/cảm thấy gì). <b>see A as B</b> = xem A là B. <b>a chance to + V</b>."
      },
      {
        sentence: "Last time, she suggested that I delegate more tasks instead of doing everything myself.",
        explain: "<b>suggest that + S + V nguyên mẫu</b> (thể giả định, không chia <b>delegates</b>). <b>instead of + V-ing</b> = thay vì. Đại từ phản thân <b>myself</b>."
      },
      {
        sentence: "I also asked her whether I could take on more responsibility next quarter.",
        explain: "Câu hỏi gián tiếp với <b>whether</b> (= liệu có... không), lùi thì <b>can → could</b>. Phrasal verb <b>take on</b>."
      },
      {
        sentence: "Next month, I'm planning to take three days off to attend my cousin's wedding.",
        explain: "<b>be planning to + V</b> diễn tả kế hoạch tương lai. <b>take + số ngày + off</b> = nghỉ bao nhiêu ngày."
      },
      {
        sentence: "To request leave, I need to fill out a form at least two weeks ahead of time.",
        explain: "<b>To + V</b> đầu câu chỉ mục đích. <b>need to + V</b>. <b>at least</b> = ít nhất; <b>ahead of time</b> = trước (thời hạn)."
      },
      {
        sentence: "Before I leave, I will hand over my urgent tasks to a teammate so nothing falls through the cracks.",
        explain: "Mệnh đề thời gian tương lai: <b>Before + hiện tại đơn, will + V</b> (không dùng <b>will</b> sau <b>before</b>). <b>hand over A to B</b>. <b>so</b> chỉ mục đích/kết quả."
      },
      {
        sentence: "If I ever get sick suddenly, I call my manager first thing in the morning to let her know.",
        explain: "<b>If + S + ever + V</b> = nếu chẳng may. Cụm <b>first thing in the morning</b> = ngay việc đầu tiên buổi sáng. <b>let + O + know</b> = báo cho ai biết."
      }
    ],
    speaking: [
      {
        cues: "how often / talk / manager",
        question: "How often do you talk with your manager about your work?",
        vi: "Bạn trao đổi với quản lý về công việc của mình bao lâu một lần?",
        hint: "Dùng <b>Every + thời gian, I have... to discuss...</b>"
      },
      {
        cues: "feedback / recently / receive",
        question: "What feedback have you received recently, and how did you feel about it?",
        vi: "Gần đây bạn đã nhận được góp ý gì, và bạn cảm thấy thế nào về nó?",
        hint: "Dùng <b>My manager pointed out...</b> và <b>It made me feel...</b>"
      },
      {
        cues: "criticism / react",
        question: "How do you usually react to criticism at work?",
        vi: "Bạn thường phản ứng thế nào trước lời phê bình trong công việc?",
        hint: "Dùng <b>At first..., but now I see it as...</b>"
      },
      {
        cues: "manager / suggest / improve",
        question: "What has your manager suggested you do to improve?",
        vi: "Quản lý đã gợi ý bạn làm gì để cải thiện?",
        hint: "Dùng <b>She/He suggested that I + V nguyên mẫu... instead of + V-ing</b>"
      },
      {
        cues: "more responsibility / ask",
        question: "Would you like to take on more responsibility at work? How would you ask for it?",
        vi: "Bạn có muốn đảm nhận thêm trách nhiệm trong công việc không? Bạn sẽ đề nghị điều đó như thế nào?",
        hint: "Dùng câu hỏi gián tiếp <b>I would ask whether I could...</b>"
      },
      {
        cues: "time off / process / company",
        question: "What is the process for requesting time off at your company?",
        vi: "Quy trình xin nghỉ phép ở công ty bạn như thế nào?",
        hint: "Dùng <b>To request leave, I need to... at least... ahead of time</b>"
      },
      {
        cues: "before vacation / prepare / tasks",
        question: "What do you do with your work before you go on leave?",
        vi: "Bạn làm gì với công việc của mình trước khi nghỉ phép?",
        hint: "Dùng <b>Before I leave, I will hand over... so (that)...</b>"
      }
    ]
  },
  {
    date: "2026-12-18",
    topic: "Gặp khách hàng & Đàm phán (Meeting Clients & Negotiating)",
    sentences: [
      {
        en: "This afternoon, my boss and I are meeting a potential client who wants to buy our software.",
        ipa: "/ðɪs ˌæftərˈnuːn, maɪ bɔːs ənd aɪ ɑːr ˈmiːtɪŋ ə pəˈtɛnʃəl ˈklaɪənt hu wɑːnts tu baɪ ˈaʊər ˈsɔːftwɛr/",
        vi: "Chiều nay, sếp và tôi sẽ gặp một khách hàng tiềm năng muốn mua phần mềm của chúng tôi."
      },
      {
        en: "When they arrive, I'll greet them with a firm handshake and offer them something to drink.",
        ipa: "/wɛn ðeɪ əˈraɪv, aɪl ɡriːt ðɛm wɪð ə fɜːrm ˈhændʃeɪk ənd ˈɔːfər ðɛm ˈsʌmθɪŋ tu drɪŋk/",
        vi: "Khi họ đến, tôi sẽ chào họ bằng một cái bắt tay chắc chắn và mời họ đồ uống."
      },
      {
        en: "We'll begin with some small talk to build rapport before getting down to business.",
        ipa: "/wil bɪˈɡɪn wɪð sʌm smɔːl tɔːk tu bɪld ræˈpɔːr bɪˈfɔːr ˈɡɛtɪŋ daʊn tu ˈbɪznəs/",
        vi: "Chúng tôi sẽ bắt đầu bằng vài câu chuyện xã giao để tạo thiện cảm trước khi vào việc chính."
      },
      {
        en: "First, we need to listen carefully to find out what the client really needs.",
        ipa: "/fɜːrst, wi niːd tu ˈlɪsən ˈkɛrfəli tu faɪnd aʊt wʌt ðə ˈklaɪənt ˈrɪli niːdz/",
        vi: "Trước tiên, chúng tôi cần lắng nghe kỹ để tìm hiểu khách hàng thực sự cần gì."
      },
      {
        en: "They have already told us that our price is a little higher than their budget.",
        ipa: "/ðeɪ hæv ɔːlˈrɛdi toʊld ʌs ðæt ˈaʊər praɪs ɪz ə ˈlɪtəl ˈhaɪər ðæn ðɛr ˈbʌdʒɪt/",
        vi: "Họ đã cho chúng tôi biết rằng giá của chúng tôi hơi cao hơn ngân sách của họ."
      },
      {
        en: "Instead of simply lowering the price, we could offer a longer contract with a small discount.",
        ipa: "/ɪnˈstɛd ʌv ˈsɪmpli ˈloʊərɪŋ ðə praɪs, wi kʊd ˈɔːfər ə ˈlɔːŋɡər ˈkɑːntrækt wɪð ə smɔːl ˈdɪskaʊnt/",
        vi: "Thay vì chỉ đơn giản hạ giá, chúng tôi có thể đề xuất một hợp đồng dài hơn kèm mức giảm giá nhỏ."
      },
      {
        en: "If they agree to sign for two years, we will include free training for their staff.",
        ipa: "/ɪf ðeɪ əˈɡriː tu saɪn fɔːr tu jɪrz, wi wɪl ɪnˈkluːd friː ˈtreɪnɪŋ fɔːr ðɛr stæf/",
        vi: "Nếu họ đồng ý ký hai năm, chúng tôi sẽ tặng kèm khóa đào tạo miễn phí cho nhân viên của họ."
      },
      {
        en: "A good negotiation should end in a win-win deal where both sides feel satisfied.",
        ipa: "/ə ɡʊd nɪˌɡoʊʃiˈeɪʃən ʃʊd ɛnd ɪn ə ˈwɪn ˈwɪn diːl wɛr boʊθ saɪdz fiːl ˈsætɪsfaɪd/",
        vi: "Một cuộc đàm phán tốt nên kết thúc bằng một thỏa thuận đôi bên cùng có lợi, nơi cả hai bên đều hài lòng."
      },
      {
        en: "If we can't reach an agreement today, we'll ask for some time to think it over.",
        ipa: "/ɪf wi kænt riːtʃ ən əˈɡriːmənt təˈdeɪ, wil æsk fɔːr sʌm taɪm tu θɪŋk ɪt ˈoʊvər/",
        vi: "Nếu hôm nay không đạt được thỏa thuận, chúng tôi sẽ xin thêm thời gian để cân nhắc."
      },
      {
        en: "After the meeting, I will send a summary email to confirm everything we have agreed on.",
        ipa: "/ˈæftər ðə ˈmiːtɪŋ, aɪ wɪl sɛnd ə ˈsʌməri ˈiːmeɪl tu kənˈfɜːrm ˈɛvriθɪŋ wi hæv əˈɡriːd ɑːn/",
        vi: "Sau cuộc gặp, tôi sẽ gửi email tóm tắt để xác nhận mọi điều chúng tôi đã thống nhất."
      }
    ],
    vocabulary: [
      { word: "potential client", ipa: "/pəˈtɛnʃəl ˈklaɪənt/", type: "n", meaning: "khách hàng tiềm năng" },
      { word: "firm handshake", ipa: "/fɜːrm ˈhændʃeɪk/", type: "n", meaning: "cái bắt tay chắc chắn" },
      { word: "small talk", ipa: "/smɔːl tɔːk/", type: "n", meaning: "chuyện xã giao" },
      { word: "build rapport", ipa: "/bɪld ræˈpɔːr/", type: "phrase", meaning: "tạo thiện cảm, xây dựng mối quan hệ" },
      { word: "get down to business", ipa: "/ɡɛt daʊn tu ˈbɪznəs/", type: "phrase", meaning: "bắt tay vào việc chính" },
      { word: "find out", ipa: "/faɪnd aʊt/", type: "phrasal verb", meaning: "tìm hiểu, phát hiện ra" },
      { word: "budget", ipa: "/ˈbʌdʒɪt/", type: "n", meaning: "ngân sách" },
      { word: "lower the price", ipa: "/ˈloʊər ðə praɪs/", type: "phrase", meaning: "hạ giá" },
      { word: "contract", ipa: "/ˈkɑːntrækt/", type: "n", meaning: "hợp đồng" },
      { word: "discount", ipa: "/ˈdɪskaʊnt/", type: "n", meaning: "giảm giá, chiết khấu" },
      { word: "sign", ipa: "/saɪn/", type: "v", meaning: "ký (hợp đồng)" },
      { word: "negotiation", ipa: "/nɪˌɡoʊʃiˈeɪʃən/", type: "n", meaning: "cuộc đàm phán" },
      { word: "win-win", ipa: "/ˈwɪn ˈwɪn/", type: "adj", meaning: "đôi bên cùng có lợi" },
      { word: "reach an agreement", ipa: "/riːtʃ ən əˈɡriːmənt/", type: "phrase", meaning: "đạt được thỏa thuận" },
      { word: "think it over", ipa: "/θɪŋk ɪt ˈoʊvər/", type: "phrasal verb", meaning: "cân nhắc kỹ" }
    ],
    grammar: [
      {
        sentence: "This afternoon, my boss and I are meeting a potential client who wants to buy our software.",
        explain: "<b>Hiện tại tiếp diễn</b> (<b>are meeting</b>) cho lịch hẹn đã sắp xếp trong tương lai gần. Mệnh đề quan hệ <b>who</b> bổ nghĩa cho người (<b>client</b>)."
      },
      {
        sentence: "When they arrive, I'll greet them with a firm handshake and offer them something to drink.",
        explain: "Mệnh đề thời gian <b>When + hiện tại đơn, will + V</b>. <b>offer + người + vật</b> = mời ai cái gì. <b>something to drink</b> = <b>to V</b> bổ nghĩa cho đại từ."
      },
      {
        sentence: "We'll begin with some small talk to build rapport before getting down to business.",
        explain: "<b>begin with + danh từ</b>. <b>before + V-ing</b> (cùng chủ ngữ). <b>to build</b> chỉ mục đích."
      },
      {
        sentence: "First, we need to listen carefully to find out what the client really needs.",
        explain: "Trạng từ <b>carefully</b> bổ nghĩa cho <b>listen</b>. Câu hỏi gián tiếp <b>what the client really needs</b> (không dùng trợ động từ <b>does</b>)."
      },
      {
        sentence: "They have already told us that our price is a little higher than their budget.",
        explain: "<b>Hiện tại hoàn thành</b> + <b>already</b>. <b>tell + O + that...</b>. So sánh hơn <b>a little higher than</b> (<b>a little</b> làm giảm nhẹ mức độ)."
      },
      {
        sentence: "Instead of simply lowering the price, we could offer a longer contract with a small discount.",
        explain: "<b>Instead of + V-ing</b> = thay vì. <b>could + V</b> dùng để đưa ra gợi ý/khả năng một cách mềm mỏng."
      },
      {
        sentence: "If they agree to sign for two years, we will include free training for their staff.",
        explain: "Câu điều kiện loại 1 <b>If + hiện tại đơn, will + V</b> — rất hay dùng khi đưa ra điều kiện đàm phán. <b>agree to + V</b>."
      },
      {
        sentence: "A good negotiation should end in a win-win deal where both sides feel satisfied.",
        explain: "<b>should + V</b> diễn tả điều nên có. <b>end in + danh từ</b> = kết thúc bằng. <b>where</b> mở mệnh đề quan hệ bổ nghĩa cho <b>deal</b>."
      },
      {
        sentence: "If we can't reach an agreement today, we'll ask for some time to think it over.",
        explain: "Điều kiện loại 1 với <b>can't</b> trong mệnh đề If. Phrasal verb tách được <b>think it over</b> (đại từ <b>it</b> phải đứng giữa)."
      },
      {
        sentence: "After the meeting, I will send a summary email to confirm everything we have agreed on.",
        explain: "Mệnh đề quan hệ rút gọn <b>everything (that) we have agreed on</b>, giới từ <b>on</b> đứng cuối. Hiện tại hoàn thành <b>have agreed</b>."
      }
    ],
    speaking: [
      {
        cues: "meet clients / often / job",
        question: "Do you often meet clients or customers in your job?",
        vi: "Trong công việc, bạn có thường gặp khách hàng không?",
        hint: "Dùng <b>I am meeting... who...</b> hoặc hiện tại đơn <b>I often/rarely meet...</b>"
      },
      {
        cues: "first meeting / client / impression",
        question: "How do you make a good first impression when you meet a new client?",
        vi: "Bạn tạo ấn tượng tốt ban đầu như thế nào khi gặp một khách hàng mới?",
        hint: "Dùng <b>When they arrive, I'll... and...</b>"
      },
      {
        cues: "small talk / topics",
        question: "What topics do you usually choose for small talk with clients?",
        vi: "Bạn thường chọn chủ đề gì để nói chuyện xã giao với khách hàng?",
        hint: "Dùng <b>I begin with... to build rapport before + V-ing</b>"
      },
      {
        cues: "client / price / too high",
        question: "What would you say if a client told you your price was too high?",
        vi: "Bạn sẽ nói gì nếu khách hàng bảo giá của bạn quá cao?",
        hint: "Dùng <b>Instead of + V-ing, we could...</b>"
      },
      {
        cues: "offer / condition / deal",
        question: "What kind of offer could you make to help close a deal?",
        vi: "Bạn có thể đưa ra đề xuất gì để giúp chốt được thỏa thuận?",
        hint: "Dùng điều kiện loại 1 <b>If you + V..., we will...</b>"
      },
      {
        cues: "win-win / negotiation / example",
        question: "Can you describe a negotiation that ended in a win-win result?",
        vi: "Bạn có thể kể về một cuộc đàm phán đã kết thúc với kết quả đôi bên cùng có lợi không?",
        hint: "Dùng <b>... ended in a deal where both sides...</b>"
      },
      {
        cues: "after meeting / follow up / client",
        question: "What do you do after a meeting with a client?",
        vi: "Bạn làm gì sau một buổi gặp khách hàng?",
        hint: "Dùng <b>After the meeting, I will... to confirm everything (that) we...</b>"
      }
    ]
  },
  {
    date: "2026-12-19",
    topic: "Ôn tập tuần 3: Từ vựng & Ngữ pháp (Weekly Review 5 — Vocabulary & Grammar)",
    sentences: [
      {
        en: "This week was all about office life, from running meetings to negotiating with clients.",
        ipa: "/ðɪs wiːk wəz ɔːl əˈbaʊt ˈɔːfɪs laɪf, frʌm ˈrʌnɪŋ ˈmiːtɪŋz tu nɪˈɡoʊʃieɪtɪŋ wɪð ˈklaɪənts/",
        vi: "Tuần này xoay quanh cuộc sống văn phòng, từ việc điều hành cuộc họp đến đàm phán với khách hàng."
      },
      {
        en: "In the meetings lesson, I learned phrases like 'go over the agenda', 'take notes', and 'sum up'.",
        ipa: "/ɪn ðə ˈmiːtɪŋz ˈlɛsən, aɪ lɜːrnd ˈfreɪzɪz laɪk ɡoʊ ˈoʊvər ði əˈdʒɛndə, teɪk noʊts, ənd sʌm ʌp/",
        vi: "Trong bài về họp hành, tôi đã học các cụm như 'go over the agenda', 'take notes', và 'sum up'."
      },
      {
        en: "I also remember that 'so that + S + can + V' explains the purpose of an action.",
        ipa: "/aɪ ˈɔːlsoʊ rɪˈmɛmbər ðæt soʊ ðæt ɛs kæn viː ɪkˈspleɪnz ðə ˈpɜːrpəs ʌv ən ˈækʃən/",
        vi: "Tôi cũng nhớ rằng 'so that + S + can + V' dùng để giải thích mục đích của một hành động."
      },
      {
        en: "From the email lesson, I picked up useful words such as 'subject line', 'attach', and 'follow-up'.",
        ipa: "/frʌm ði ˈiːmeɪl ˈlɛsən, aɪ pɪkt ʌp ˈjusfəl wɜːrdz sʌtʃ æz ˈsʌbdʒɪkt laɪn, əˈtætʃ, ənd ˈfɑːloʊ ʌp/",
        vi: "Từ bài về email, tôi học được những từ hữu ích như 'subject line', 'attach', và 'follow-up'."
      },
      {
        en: "The polite request 'Could you please + V...?' is something I now use in almost every email.",
        ipa: "/ðə pəˈlaɪt rɪˈkwɛst kʊd ju pliːz viː ɪz ˈsʌmθɪŋ aɪ naʊ juz ɪn ˈɔːlmoʊst ˈɛvri ˈiːmeɪl/",
        vi: "Lời đề nghị lịch sự 'Could you please + V...?' giờ là thứ tôi dùng trong gần như mọi email."
      },
      {
        en: "For presentations, I practiced the transition 'Let's move on to...' and words like 'rehearse' and 'handout'.",
        ipa: "/fɔːr ˌprɛzənˈteɪʃənz, aɪ ˈpræktɪst ðə trænˈzɪʃən lɛts muv ɑːn tu ənd wɜːrdz laɪk rɪˈhɜːrs ənd ˈhændaʊt/",
        vi: "Về thuyết trình, tôi đã luyện câu chuyển ý 'Let's move on to...' và các từ như 'rehearse' và 'handout'."
      },
      {
        en: "I reviewed the first conditional, 'If + present simple, will + V', which is perfect for planning ahead.",
        ipa: "/aɪ rɪˈvjud ðə fɜːrst kənˈdɪʃənəl, ɪf ˈprɛzənt ˈsɪmpəl, wɪl viː, wɪtʃ ɪz ˈpɜːrfɪkt fɔːr ˈplænɪŋ əˈhɛd/",
        vi: "Tôi đã ôn câu điều kiện loại 1, 'If + hiện tại đơn, will + V', rất phù hợp để lên kế hoạch trước."
      },
      {
        en: "In the lesson about my manager, I learned 'constructive feedback', 'delegate', and 'hand over'.",
        ipa: "/ɪn ðə ˈlɛsən əˈbaʊt maɪ ˈmænɪdʒər, aɪ lɜːrnd kənˈstrʌktɪv ˈfiːdbæk, ˈdɛlɪɡeɪt, ənd hænd ˈoʊvər/",
        vi: "Trong bài về làm việc với sếp, tôi đã học 'constructive feedback', 'delegate', và 'hand over'."
      },
      {
        en: "I must remember that 'feedback' is uncountable, so I should never say 'feedbacks'.",
        ipa: "/aɪ mʌst rɪˈmɛmbər ðæt ˈfiːdbæk ɪz ʌnˈkaʊntəbəl, soʊ aɪ ʃʊd ˈnɛvər seɪ ˈfiːdbæks/",
        vi: "Tôi phải nhớ rằng 'feedback' là danh từ không đếm được, nên không bao giờ nói 'feedbacks'."
      },
      {
        en: "Finally, the client lesson taught me how to build rapport, negotiate a discount, and reach an agreement.",
        ipa: "/ˈfaɪnəli, ðə ˈklaɪənt ˈlɛsən tɔːt mi haʊ tu bɪld ræˈpɔːr, nɪˈɡoʊʃieɪt ə ˈdɪskaʊnt, ənd riːtʃ ən əˈɡriːmənt/",
        vi: "Cuối cùng, bài về khách hàng đã dạy tôi cách tạo thiện cảm, đàm phán giảm giá, và đạt được thỏa thuận."
      }
    ],
    vocabulary: [
      { word: "agenda", ipa: "/əˈdʒɛndə/", type: "n", meaning: "chương trình họp (Ngày 15)" },
      { word: "take notes", ipa: "/teɪk noʊts/", type: "phrase", meaning: "ghi chép (Ngày 15)" },
      { word: "sum up", ipa: "/sʌm ʌp/", type: "phrasal verb", meaning: "tóm tắt (Ngày 15)" },
      { word: "postpone", ipa: "/poʊstˈpoʊn/", type: "v", meaning: "hoãn lại (Ngày 15)" },
      { word: "subject line", ipa: "/ˈsʌbdʒɪkt laɪn/", type: "n", meaning: "dòng tiêu đề email (Ngày 16)" },
      { word: "attach", ipa: "/əˈtætʃ/", type: "v", meaning: "đính kèm (Ngày 16)" },
      { word: "follow-up", ipa: "/ˈfɑːloʊ ʌp/", type: "n", meaning: "email nhắc lại, theo dõi tiếp (Ngày 16)" },
      { word: "proofread", ipa: "/ˈpruːfriːd/", type: "v", meaning: "đọc soát lỗi (Ngày 16)" },
      { word: "rehearse", ipa: "/rɪˈhɜːrs/", type: "v", meaning: "tập dượt (Ngày 17)" },
      { word: "handout", ipa: "/ˈhændaʊt/", type: "n", meaning: "tài liệu phát tay (Ngày 17)" },
      { word: "make eye contact", ipa: "/meɪk aɪ ˈkɑːntækt/", type: "phrase", meaning: "giao tiếp bằng mắt (Ngày 17)" },
      { word: "constructive feedback", ipa: "/kənˈstrʌktɪv ˈfiːdbæk/", type: "n", meaning: "góp ý mang tính xây dựng (Ngày 18)" },
      { word: "delegate", ipa: "/ˈdɛlɪɡeɪt/", type: "v", meaning: "giao việc, ủy quyền (Ngày 18)" },
      { word: "hand over", ipa: "/hænd ˈoʊvər/", type: "phrasal verb", meaning: "bàn giao (Ngày 18)" },
      { word: "build rapport", ipa: "/bɪld ræˈpɔːr/", type: "phrase", meaning: "tạo thiện cảm (Ngày 19)" }
    ],
    grammar: [
      {
        sentence: "This week was all about office life, from running meetings to negotiating with clients.",
        explain: "Cụm <b>be all about + N</b> = xoay quanh. Cấu trúc <b>from + V-ing to + V-ing</b> để nêu phạm vi. Tổng quan cả tuần (Ngày 15–19)."
      },
      {
        sentence: "In the meetings lesson, I learned phrases like 'go over the agenda', 'take notes', and 'sum up'.",
        explain: "Ôn phrasal verb <b>go over</b>, <b>sum up</b> và cụm <b>take notes</b> (Ngày 15 – Họp hành). <b>like + ví dụ</b> để liệt kê."
      },
      {
        sentence: "I also remember that 'so that + S + can + V' explains the purpose of an action.",
        explain: "Ôn cấu trúc chỉ mục đích <b>so that + S + can/could + V</b> (Ngày 15 – Họp hành). <b>remember that + mệnh đề</b>."
      },
      {
        sentence: "From the email lesson, I picked up useful words such as 'subject line', 'attach', and 'follow-up'.",
        explain: "Phrasal verb <b>pick up</b> = học được (một cách tự nhiên). <b>such as</b> = ví dụ như. Ôn từ vựng Ngày 16 – Email."
      },
      {
        sentence: "The polite request 'Could you please + V...?' is something I now use in almost every email.",
        explain: "Ôn lời đề nghị lịch sự <b>Could you please + V?</b> (Ngày 16 – Email). Mệnh đề quan hệ rút gọn <b>something (that) I now use</b>."
      },
      {
        sentence: "For presentations, I practiced the transition 'Let's move on to...' and words like 'rehearse' and 'handout'.",
        explain: "Ôn câu chuyển ý <b>Let's move on to + N</b> và từ vựng Ngày 17 – Thuyết trình. <b>practice + N/V-ing</b>."
      },
      {
        sentence: "I reviewed the first conditional, 'If + present simple, will + V', which is perfect for planning ahead.",
        explain: "Ôn câu điều kiện loại 1 <b>If + hiện tại đơn, will + V</b> (Ngày 17 – Thuyết trình, Ngày 19 – Đàm phán). Mệnh đề quan hệ không xác định <b>, which...</b>."
      },
      {
        sentence: "In the lesson about my manager, I learned 'constructive feedback', 'delegate', and 'hand over'.",
        explain: "Ôn từ vựng Ngày 18 – Làm việc với sếp. Nhớ cấu trúc đi kèm: <b>suggest that + S + V nguyên mẫu</b> và <b>hand over A to B</b>."
      },
      {
        sentence: "I must remember that 'feedback' is uncountable, so I should never say 'feedbacks'.",
        explain: "Ôn danh từ không đếm được <b>feedback</b> (Ngày 18): dùng <b>some feedback / a piece of feedback</b>. <b>must</b> (tự nhắc mình) và <b>should never</b> (lời khuyên)."
      },
      {
        sentence: "Finally, the client lesson taught me how to build rapport, negotiate a discount, and reach an agreement.",
        explain: "Cấu trúc <b>teach + O + how to + V</b> với ba động từ song song. Ôn cụm <b>build rapport</b>, <b>reach an agreement</b> (Ngày 19 – Gặp khách hàng & Đàm phán)."
      }
    ],
    speaking: [
      {
        cues: "meeting + email / after",
        question: "What do you usually do after a meeting to make sure everyone remembers the decisions?",
        vi: "Sau cuộc họp bạn thường làm gì để đảm bảo mọi người nhớ các quyết định?",
        hint: "Kết hợp họp hành (Ngày 15) và email (Ngày 16), dùng <b>so that + S + can + V</b>."
      },
      {
        cues: "presentation + meeting / nervous",
        question: "Is it harder for you to speak up in a meeting or to give a presentation?",
        vi: "Với bạn, phát biểu trong cuộc họp hay thuyết trình thì khó hơn?",
        hint: "Kết hợp họp hành (Ngày 15) và thuyết trình (Ngày 17), dùng so sánh hơn <b>It is harder to + V...</b>"
      },
      {
        cues: "feedback / presentation / manager",
        question: "What feedback has your manager given you about your presentations or reports?",
        vi: "Quản lý đã góp ý gì cho bạn về các bài thuyết trình hoặc báo cáo của bạn?",
        hint: "Kết hợp Ngày 17 và Ngày 18, dùng <b>She/He suggested that I + V nguyên mẫu</b>."
      },
      {
        cues: "email / client / polite",
        question: "How do you write a polite email to a client after a negotiation?",
        vi: "Bạn viết một email lịch sự cho khách hàng sau buổi đàm phán như thế nào?",
        hint: "Kết hợp email (Ngày 16) và đàm phán (Ngày 19), dùng <b>Could you please...?</b>"
      },
      {
        cues: "time off / hand over / clients",
        question: "If you took a week off, how would you make sure your clients were still taken care of?",
        vi: "Nếu bạn nghỉ một tuần, bạn sẽ đảm bảo khách hàng vẫn được chăm sóc như thế nào?",
        hint: "Kết hợp xin nghỉ phép (Ngày 18) và khách hàng (Ngày 19), dùng <b>hand over A to B</b>."
      },
      {
        cues: "first conditional / client / offer",
        question: "What would you offer a client who says your price is too high?",
        vi: "Bạn sẽ đề xuất gì với một khách hàng nói rằng giá của bạn quá cao?",
        hint: "Ôn điều kiện loại 1 <b>If you + V..., we will + V</b> (Ngày 19)."
      },
      {
        cues: "this week / most useful / office skill",
        question: "Which office skill from this week do you think will be the most useful for you, and why?",
        vi: "Kỹ năng văn phòng nào trong tuần này bạn nghĩ sẽ hữu ích nhất với bạn, và vì sao?",
        hint: "Dùng <b>I think... will be the most useful because...</b>"
      }
    ]
  },
  {
    date: "2026-12-20",
    topic: "Ôn tập tuần 3: Luyện nói tổng hợp (Weekly Review 6 — Speaking Synthesis)",
    sentences: [
      {
        en: "Although our weekly meetings are useful, they sometimes run over time because everyone wants to share their ideas.",
        ipa: "/ɔːlˈðoʊ ˈaʊər ˈwiːkli ˈmiːtɪŋz ɑːr ˈjusfəl, ðeɪ ˈsʌmtaɪmz rʌn ˈoʊvər taɪm bɪˈkɔːz ˈɛvriwʌn wɑːnts tu ʃɛr ðɛr aɪˈdiəz/",
        vi: "Mặc dù các cuộc họp hàng tuần rất hữu ích, đôi khi chúng kéo dài quá giờ vì ai cũng muốn chia sẻ ý tưởng."
      },
      {
        en: "After every meeting, I send a short follow-up email, so nobody forgets their action items.",
        ipa: "/ˈæftər ˈɛvri ˈmiːtɪŋ, aɪ sɛnd ə ʃɔːrt ˈfɑːloʊ ʌp ˈiːmeɪl, soʊ ˈnoʊbɑːdi fərˈɡɛts ðɛr ˈækʃən ˈaɪtəmz/",
        vi: "Sau mỗi cuộc họp, tôi gửi một email tóm tắt ngắn, nên không ai quên đầu việc của mình."
      },
      {
        en: "My manager said my presentations were clear, but she suggested that I make more eye contact.",
        ipa: "/maɪ ˈmænɪdʒər sɛd maɪ ˌprɛzənˈteɪʃənz wɜːr klɪr, bʌt ʃi səɡˈdʒɛstɪd ðæt aɪ meɪk mɔːr aɪ ˈkɑːntækt/",
        vi: "Quản lý nói các bài thuyết trình của tôi rõ ràng, nhưng chị ấy gợi ý tôi nên giao tiếp bằng mắt nhiều hơn."
      },
      {
        en: "In addition to rehearsing my slides, I now prepare answers to questions that clients might ask.",
        ipa: "/ɪn əˈdɪʃən tu rɪˈhɜːrsɪŋ maɪ slaɪdz, aɪ naʊ prɪˈpɛr ˈænsərz tu ˈkwɛstʃənz ðæt ˈklaɪənts maɪt æsk/",
        vi: "Ngoài việc tập dượt các trang chiếu, giờ tôi còn chuẩn bị sẵn câu trả lời cho những câu hỏi khách hàng có thể hỏi."
      },
      {
        en: "However well I prepare, negotiating with a difficult client still makes me a little nervous.",
        ipa: "/haʊˈɛvər wɛl aɪ prɪˈpɛr, nɪˈɡoʊʃieɪtɪŋ wɪð ə ˈdɪfɪkəlt ˈklaɪənt stɪl meɪks mi ə ˈlɪtəl ˈnɜːrvəs/",
        vi: "Dù chuẩn bị kỹ đến đâu, việc đàm phán với một khách hàng khó tính vẫn khiến tôi hơi hồi hộp."
      },
      {
        en: "Because I'm taking a few days off next month, I've started handing over my client emails to a teammate.",
        ipa: "/bɪˈkɔːz aɪm ˈteɪkɪŋ ə fju deɪz ɔːf nɛkst mʌnθ, aɪv ˈstɑːrtɪd ˈhændɪŋ ˈoʊvər maɪ ˈklaɪənt ˈiːmeɪlz tu ə ˈtiːmmeɪt/",
        vi: "Vì tháng sau tôi sẽ nghỉ vài ngày, tôi đã bắt đầu bàn giao việc trả lời email khách hàng cho một đồng đội."
      },
      {
        en: "No matter what the client decides, I always write a polite summary email to confirm the next steps.",
        ipa: "/noʊ ˈmætər wʌt ðə ˈklaɪənt dɪˈsaɪdz, aɪ ˈɔːlweɪz raɪt ə pəˈlaɪt ˈsʌməri ˈiːmeɪl tu kənˈfɜːrm ðə nɛkst stɛps/",
        vi: "Dù khách hàng quyết định thế nào, tôi luôn viết một email tóm tắt lịch sự để xác nhận các bước tiếp theo."
      },
      {
        en: "Presenting in meetings used to scare me; however, my manager's encouragement has made me much more confident.",
        ipa: "/prɪˈzɛntɪŋ ɪn ˈmiːtɪŋz just tu skɛr mi; haʊˈɛvər, maɪ ˈmænɪdʒərz ɪnˈkɜːrɪdʒmənt hæz meɪd mi mʌtʃ mɔːr ˈkɑːnfɪdənt/",
        vi: "Trước đây tôi rất sợ trình bày trong cuộc họp; tuy nhiên, sự động viên của quản lý đã giúp tôi tự tin hơn nhiều."
      },
      {
        en: "If a negotiation goes well, I share the good news at our next team meeting, so everyone stays motivated.",
        ipa: "/ɪf ə nɪˌɡoʊʃiˈeɪʃən ɡoʊz wɛl, aɪ ʃɛr ðə ɡʊd nuz æt ˈaʊər nɛkst tiːm ˈmiːtɪŋ, soʊ ˈɛvriwʌn steɪz ˈmoʊtɪveɪtɪd/",
        vi: "Nếu một cuộc đàm phán diễn ra suôn sẻ, tôi chia sẻ tin vui trong buổi họp nhóm tiếp theo, để mọi người luôn có động lực."
      },
      {
        en: "Overall, clear communication connects everything at work, whether I'm leading a meeting, writing an email, or talking to a client.",
        ipa: "/ˌoʊvərˈɔːl, klɪr kəˌmjunɪˈkeɪʃən kəˈnɛkts ˈɛvriθɪŋ æt wɜːrk, ˈwɛðər aɪm ˈliːdɪŋ ə ˈmiːtɪŋ, ˈraɪtɪŋ ən ˈiːmeɪl, ɔːr ˈtɔːkɪŋ tu ə ˈklaɪənt/",
        vi: "Nhìn chung, giao tiếp rõ ràng kết nối mọi thứ trong công việc, dù tôi đang chủ trì cuộc họp, viết email, hay nói chuyện với khách hàng."
      }
    ],
    vocabulary: [
      { word: "although", ipa: "/ɔːlˈðoʊ/", type: "conj", meaning: "mặc dù" },
      { word: "because", ipa: "/bɪˈkɔːz/", type: "conj", meaning: "bởi vì" },
      { word: "so", ipa: "/soʊ/", type: "conj", meaning: "vì vậy, nên" },
      { word: "in addition to", ipa: "/ɪn əˈdɪʃən tu/", type: "phrase", meaning: "ngoài ... ra, bên cạnh" },
      { word: "however + adj/adv", ipa: "/haʊˈɛvər/", type: "adv", meaning: "dù ... đến đâu" },
      { word: "no matter what", ipa: "/noʊ ˈmætər wʌt/", type: "phrase", meaning: "dù thế nào, bất kể điều gì" },
      { word: "used to", ipa: "/just tu/", type: "phrase", meaning: "đã từng (nay không còn)" },
      { word: "encouragement", ipa: "/ɪnˈkɜːrɪdʒmənt/", type: "n", meaning: "sự động viên, khích lệ" },
      { word: "confident", ipa: "/ˈkɑːnfɪdənt/", type: "adj", meaning: "tự tin" },
      { word: "next steps", ipa: "/nɛkst stɛps/", type: "n", meaning: "các bước tiếp theo" },
      { word: "motivated", ipa: "/ˈmoʊtɪveɪtɪd/", type: "adj", meaning: "có động lực" },
      { word: "whether... or...", ipa: "/ˈwɛðər ɔːr/", type: "conj", meaning: "dù là ... hay ..." }
    ],
    grammar: [
      {
        sentence: "Although our weekly meetings are useful, they sometimes run over time because everyone wants to share their ideas.",
        explain: "<b>Although + mệnh đề</b> (nhượng bộ) kết hợp <b>because + mệnh đề</b> (lý do) trong một câu. Nối ý Ngày 15 – Họp hành. <b>everyone</b> đi với động từ số ít <b>wants</b>."
      },
      {
        sentence: "After every meeting, I send a short follow-up email, so nobody forgets their action items.",
        explain: "Liên từ <b>so</b> (đứng sau dấu phẩy) chỉ kết quả. Nối họp hành (Ngày 15) với email (Ngày 16)."
      },
      {
        sentence: "My manager said my presentations were clear, but she suggested that I make more eye contact.",
        explain: "Câu tường thuật lùi thì <b>said (that)... were</b>. <b>but</b> nối hai ý tương phản. <b>suggest that + S + V nguyên mẫu</b>. Nối Ngày 17 và Ngày 18."
      },
      {
        sentence: "In addition to rehearsing my slides, I now prepare answers to questions that clients might ask.",
        explain: "<b>In addition to + V-ing/N</b> (lưu ý <b>to</b> ở đây là giới từ nên theo sau là V-ing). <b>might</b> chỉ khả năng. Nối Ngày 17 và Ngày 19."
      },
      {
        sentence: "However well I prepare, negotiating with a difficult client still makes me a little nervous.",
        explain: "<b>However + adj/adv + S + V</b> = dù ... đến đâu. Danh động từ <b>negotiating...</b> làm chủ ngữ (động từ số ít <b>makes</b>). <b>make + O + adj</b>."
      },
      {
        sentence: "Because I'm taking a few days off next month, I've started handing over my client emails to a teammate.",
        explain: "<b>Because</b> đứng đầu câu. Hiện tại tiếp diễn cho kế hoạch tương lai (<b>I'm taking</b>). Hiện tại hoàn thành <b>have started + V-ing</b>. Nối Ngày 18, 16 và 19."
      },
      {
        sentence: "No matter what the client decides, I always write a polite summary email to confirm the next steps.",
        explain: "<b>No matter what + S + V</b> = bất kể điều gì. <b>to confirm</b> chỉ mục đích. Nối đàm phán (Ngày 19) với email (Ngày 16)."
      },
      {
        sentence: "Presenting in meetings used to scare me; however, my manager's encouragement has made me much more confident.",
        explain: "<b>used to + V</b> = thói quen/trạng thái trong quá khứ nay đã khác. <b>; however,</b> nối hai mệnh đề độc lập tương phản. <b>much more + adj</b> nhấn mạnh so sánh."
      },
      {
        sentence: "If a negotiation goes well, I share the good news at our next team meeting, so everyone stays motivated.",
        explain: "Câu điều kiện loại 0 <b>If + hiện tại, hiện tại</b> cho thói quen. <b>so</b> chỉ kết quả. <b>stay + adj</b> = giữ trạng thái. Nối Ngày 19 và Ngày 15."
      },
      {
        sentence: "Overall, clear communication connects everything at work, whether I'm leading a meeting, writing an email, or talking to a client.",
        explain: "<b>whether A, B, or C</b> = dù là A, B hay C, với ba <b>V-ing</b> song song. Tổng kết cả năm chủ đề văn phòng."
      }
    ],
    speaking: [
      {
        cues: "although / meetings / emails",
        question: "Do you think some meetings could be replaced by emails? Why or why not?",
        vi: "Bạn có nghĩ một số cuộc họp có thể thay bằng email không? Tại sao?",
        hint: "Kết hợp họp hành (Ngày 15) và email (Ngày 16), dùng <b>Although..., ... because...</b>"
      },
      {
        cues: "however + adj / presentation / manager feedback",
        question: "However nervous you feel, how do you use your manager's feedback to improve your presentations?",
        vi: "Dù hồi hộp đến đâu, bạn sử dụng góp ý của quản lý để cải thiện bài thuyết trình như thế nào?",
        hint: "Kết hợp Ngày 17 và Ngày 18, dùng <b>However + adj + S + V, ...</b>"
      },
      {
        cues: "in addition to / prepare / client meeting",
        question: "Besides preparing slides, what else do you do to get ready for an important client meeting?",
        vi: "Ngoài việc chuẩn bị trang chiếu, bạn còn làm gì để sẵn sàng cho một buổi gặp khách hàng quan trọng?",
        hint: "Kết hợp thuyết trình (Ngày 17) và khách hàng (Ngày 19), dùng <b>In addition to + V-ing, I also...</b>"
      },
      {
        cues: "because / time off / clients + emails",
        question: "Because you'll be on leave soon, how will you make sure your clients' emails are still answered?",
        vi: "Vì sắp nghỉ phép, bạn sẽ đảm bảo email của khách hàng vẫn được trả lời như thế nào?",
        hint: "Kết hợp Ngày 18, 16 và 19, dùng <b>Because..., I will hand over... so...</b>"
      },
      {
        cues: "no matter what / negotiation / follow-up",
        question: "No matter what result a negotiation has, what do you always do afterward?",
        vi: "Dù cuộc đàm phán có kết quả thế nào, sau đó bạn luôn làm gì?",
        hint: "Kết hợp đàm phán (Ngày 19) và email (Ngày 16), dùng <b>No matter what + S + V, I always...</b>"
      },
      {
        cues: "used to / however / confident at work",
        question: "What used to be difficult for you at work, and what has helped you become more confident?",
        vi: "Điều gì trong công việc từng khó khăn với bạn, và điều gì đã giúp bạn tự tin hơn?",
        hint: "Dùng <b>... used to + V; however, ... has made me...</b> và nối ít nhất hai chủ đề trong tuần."
      },
      {
        cues: "whether / communication / meetings + emails + clients",
        question: "Why is clear communication important whether you are in a meeting, writing an email, or talking to a client?",
        vi: "Tại sao giao tiếp rõ ràng lại quan trọng dù bạn đang họp, viết email hay nói chuyện với khách hàng?",
        hint: "Dùng <b>whether A, B, or C</b> và <b>because/so</b> để nối các chủ đề (Ngày 15, 16, 19)."
      }
    ]
  },
  {
    date: "2026-12-21",
    topic: "Giới thiệu bản thân với team mới (Introducing Yourself to a New Team)",
    sentences: [
      {
        en: "Hi everyone, I'm Linh, and I've just joined the team as a backend developer.",
        ipa: "/haɪ ˈɛvriwʌn, aɪm lɪŋ, ənd aɪv dʒʌst dʒɔɪnd ðə tiːm æz ə ˈbækˌɛnd dɪˈvɛləpər/",
        vi: "Chào mọi người, mình là Linh, mình vừa gia nhập team với vai trò lập trình viên backend."
      },
      {
        en: "I mainly work with Node.js and PostgreSQL, and I've been doing backend work for about four years.",
        ipa: "/aɪ ˈmeɪnli wɜːrk wɪð noʊd dʒeɪ ɛs ənd ˈpoʊstɡrɛs ˌkjuː ˈɛl, ənd aɪv bɪn ˈduːɪŋ ˈbækˌɛnd wɜːrk fɔːr əˈbaʊt fɔːr jɪrz/",
        vi: "Mình chủ yếu làm việc với Node.js và PostgreSQL, và đã làm backend được khoảng bốn năm."
      },
      {
        en: "In this team, I'm mainly responsible for the order and payment APIs of our e-commerce app.",
        ipa: "/ɪn ðɪs tiːm, aɪm ˈmeɪnli rɪˈspɑːnsəbəl fɔːr ði ˈɔːrdər ənd ˈpeɪmənt ˌeɪ piː ˈaɪz ʌv ˈaʊər ˌiː ˈkɑːmərs æp/",
        vi: "Trong team này, mình chủ yếu phụ trách các API đơn hàng và thanh toán của ứng dụng thương mại điện tử."
      },
      {
        en: "At the moment, I'm working on the checkout service together with David, our tech lead.",
        ipa: "/æt ðə ˈmoʊmənt, aɪm ˈwɜːrkɪŋ ɑːn ðə ˈtʃɛkaʊt ˈsɜːrvɪs təˈɡɛðər wɪð ˈdeɪvɪd, ˈaʊər tɛk liːd/",
        vi: "Hiện tại, mình đang làm phần dịch vụ thanh toán cùng với David, trưởng nhóm kỹ thuật của chúng ta."
      },
      {
        en: "This week I'm also getting to know the codebase and setting up my local environment.",
        ipa: "/ðɪs wiːk aɪm ˈɔːlsoʊ ˈɡɛtɪŋ tu noʊ ðə ˈkoʊdbeɪs ənd ˈsɛtɪŋ ʌp maɪ ˈloʊkəl ɪnˈvaɪrənmənt/",
        vi: "Tuần này mình cũng đang làm quen với codebase và cài đặt môi trường phát triển trên máy."
      },
      {
        en: "Since Sarah is in Singapore and Tom is in Australia, I'm getting used to working across different time zones.",
        ipa: "/sɪns ˈsɛrə ɪz ɪn ˈsɪŋɡəpɔːr ənd tɑːm ɪz ɪn ɔːˈstreɪljə, aɪm ˈɡɛtɪŋ ˈjuːst tu ˈwɜːrkɪŋ əˈkrɔːs ˈdɪfərənt taɪm zoʊnz/",
        vi: "Vì Sarah ở Singapore còn Tom ở Úc, mình đang dần quen với việc làm việc qua nhiều múi giờ khác nhau."
      },
      {
        en: "I usually check messages first thing in the morning, so the best way to reach me is on Slack.",
        ipa: "/aɪ ˈjuːʒuəli tʃɛk ˈmɛsɪdʒɪz fɜːrst θɪŋ ɪn ðə ˈmɔːrnɪŋ, soʊ ðə bɛst weɪ tu riːtʃ mi ɪz ɑːn slæk/",
        vi: "Mình thường xem tin nhắn ngay đầu buổi sáng, nên cách tốt nhất để liên lạc với mình là qua Slack."
      },
      {
        en: "I'm not very familiar with your deployment process yet, so I'll probably ask a lot of questions in my first few weeks.",
        ipa: "/aɪm nɑːt ˈvɛri fəˈmɪljər wɪð jʊr dɪˈplɔɪmənt ˈprɑːsɛs jɛt, soʊ aɪl ˈprɑːbəbli æsk ə lɑːt ʌv ˈkwɛstʃənz ɪn maɪ fɜːrst fjuː wiːks/",
        vi: "Mình chưa quen lắm với quy trình triển khai của team, nên chắc mình sẽ hỏi khá nhiều trong mấy tuần đầu."
      },
      {
        en: "If anyone needs help with database queries, feel free to reach out to me anytime.",
        ipa: "/ɪf ˈɛniwʌn niːdz hɛlp wɪð ˈdeɪtəbeɪs ˈkwɪriz, fiːl friː tu riːtʃ aʊt tu mi ˈɛnitaɪm/",
        vi: "Nếu ai cần hỗ trợ về truy vấn cơ sở dữ liệu, cứ thoải mái liên hệ mình bất cứ lúc nào."
      },
      {
        en: "I'm really looking forward to working with all of you and learning from the team.",
        ipa: "/aɪm ˈrɪəli ˈlʊkɪŋ ˈfɔːrwərd tu ˈwɜːrkɪŋ wɪð ɔːl ʌv ju ənd ˈlɜːrnɪŋ frʌm ðə tiːm/",
        vi: "Mình rất mong được làm việc cùng mọi người và học hỏi từ cả team."
      }
    ],
    vocabulary: [
      { word: "join the team", ipa: "/dʒɔɪn ðə tiːm/", type: "phrase", meaning: "gia nhập nhóm" },
      { word: "backend developer", ipa: "/ˈbækˌɛnd dɪˈvɛləpər/", type: "n", meaning: "lập trình viên backend (phía máy chủ)" },
      { word: "be responsible for", ipa: "/bi rɪˈspɑːnsəbəl fɔːr/", type: "phrase", meaning: "chịu trách nhiệm, phụ trách" },
      { word: "work on", ipa: "/wɜːrk ɑːn/", type: "phrasal verb", meaning: "làm (một việc/dự án), đang xử lý" },
      { word: "tech lead", ipa: "/tɛk liːd/", type: "n", meaning: "trưởng nhóm kỹ thuật" },
      { word: "codebase", ipa: "/ˈkoʊdbeɪs/", type: "n", meaning: "toàn bộ mã nguồn của dự án" },
      { word: "set up", ipa: "/sɛt ʌp/", type: "phrasal verb", meaning: "cài đặt, thiết lập" },
      { word: "local environment", ipa: "/ˈloʊkəl ɪnˈvaɪrənmənt/", type: "n", meaning: "môi trường phát triển trên máy cá nhân" },
      { word: "get used to + V-ing", ipa: "/ɡɛt ˈjuːst tu/", type: "phrase", meaning: "dần quen với việc gì" },
      { word: "time zone", ipa: "/taɪm zoʊn/", type: "n", meaning: "múi giờ" },
      { word: "first thing in the morning", ipa: "/fɜːrst θɪŋ ɪn ðə ˈmɔːrnɪŋ/", type: "phrase", meaning: "việc đầu tiên vào buổi sáng" },
      { word: "deployment process", ipa: "/dɪˈplɔɪmənt ˈprɑːsɛs/", type: "n", meaning: "quy trình triển khai (deploy)" },
      { word: "reach out (to)", ipa: "/riːtʃ aʊt tu/", type: "phrasal verb", meaning: "liên hệ (với ai)" },
      { word: "look forward to + V-ing", ipa: "/lʊk ˈfɔːrwərd tu/", type: "phrase", meaning: "mong chờ (làm gì)" }
    ],
    grammar: [
      {
        sentence: "Hi everyone, I'm Linh, and I've just joined the team as a backend developer.",
        explain: "Hiện tại hoàn thành với <b>just</b> (<b>I've just joined</b>) cho việc vừa mới xảy ra. <b>as + vai trò</b> = với tư cách là."
      },
      {
        sentence: "I mainly work with Node.js and PostgreSQL, and I've been doing backend work for about four years.",
        explain: "<b>Hiện tại đơn</b> (<b>I mainly work with</b>) cho công việc ổn định, lâu dài. Hiện tại hoàn thành tiếp diễn <b>have been + V-ing + for + khoảng thời gian</b> cho việc kéo dài đến nay."
      },
      {
        sentence: "In this team, I'm mainly responsible for the order and payment APIs of our e-commerce app.",
        explain: "Mẫu giới thiệu vai trò: <b>I'm (mainly) responsible for + N/V-ing</b>. Dùng <b>hiện tại đơn</b> vì đây là trách nhiệm cố định, không phải việc tạm thời."
      },
      {
        sentence: "At the moment, I'm working on the checkout service together with David, our tech lead.",
        explain: "<b>Hiện tại tiếp diễn</b> với <b>at the moment</b> cho việc đang làm trong giai đoạn này: <b>I'm working on + N</b>. <b>our tech lead</b> là đồng vị ngữ giải thích cho David."
      },
      {
        sentence: "This week I'm also getting to know the codebase and setting up my local environment.",
        explain: "<b>Hiện tại tiếp diễn</b> + <b>this week</b> cho hoạt động tạm thời. Hai V-ing song song <b>getting to know... and setting up...</b> dùng chung <b>I'm</b>."
      },
      {
        sentence: "Since Sarah is in Singapore and Tom is in Australia, I'm getting used to working across different time zones.",
        explain: "<b>Since + mệnh đề</b> = vì. <b>get used to + V-ing</b> (to là giới từ) = dần quen với; dạng tiếp diễn <b>I'm getting used to</b> nhấn mạnh quá trình đang diễn ra."
      },
      {
        sentence: "I usually check messages first thing in the morning, so the best way to reach me is on Slack.",
        explain: "<b>Hiện tại đơn</b> + trạng từ tần suất <b>usually</b> cho thói quen. So sánh nhất <b>the best way to + V</b>. <b>so</b> chỉ kết quả."
      },
      {
        sentence: "I'm not very familiar with your deployment process yet, so I'll probably ask a lot of questions in my first few weeks.",
        explain: "<b>be familiar with + N</b> = quen thuộc với. <b>not... yet</b> = chưa. <b>will probably + V</b> cho dự đoán (trạng từ <b>probably</b> đứng sau <b>will</b>)."
      },
      {
        sentence: "If anyone needs help with database queries, feel free to reach out to me anytime.",
        explain: "<b>If + hiện tại đơn, câu mệnh lệnh</b>. Mẫu mời thân thiện <b>Feel free to + V</b> = cứ tự nhiên... <b>anyone</b> đi với động từ số ít <b>needs</b>."
      },
      {
        sentence: "I'm really looking forward to working with all of you and learning from the team.",
        explain: "<b>look forward to + V-ing</b> (to là giới từ). Thường dùng ở dạng tiếp diễn <b>I'm looking forward to</b> để thể hiện sự mong chờ."
      }
    ],
    speaking: [
      {
        cues: "introduce yourself / new team / role",
        question: "How would you introduce yourself to a new team in one or two sentences?",
        vi: "Bạn sẽ giới thiệu bản thân với một team mới trong một hai câu như thế nào?",
        hint: "Dùng <b>I'm..., and I've just joined the team as...</b>"
      },
      {
        cues: "tech stack / how long",
        question: "What technologies do you mainly work with, and how long have you been using them?",
        vi: "Bạn chủ yếu làm việc với những công nghệ nào, và đã dùng chúng bao lâu rồi?",
        hint: "Dùng <b>I mainly work with...</b> và <b>I've been + V-ing + for...</b>"
      },
      {
        cues: "responsible for / in your team",
        question: "What are you mainly responsible for in your current team?",
        vi: "Trong team hiện tại, bạn chủ yếu phụ trách những gì?",
        hint: "Dùng <b>I'm mainly responsible for + N/V-ing</b>"
      },
      {
        cues: "working on / at the moment",
        question: "What are you working on at the moment?",
        vi: "Hiện tại bạn đang làm gì?",
        hint: "Dùng <b>At the moment, I'm working on...</b> (hiện tại tiếp diễn)"
      },
      {
        cues: "new job / first week / getting to know",
        question: "What do you usually do in your first week at a new company?",
        vi: "Bạn thường làm gì trong tuần đầu tiên ở một công ty mới?",
        hint: "Dùng <b>I usually...</b> và <b>I'm getting to know... / setting up...</b>"
      },
      {
        cues: "different time zones / get used to",
        question: "Have you ever worked with people in different time zones? How did you get used to it?",
        vi: "Bạn đã từng làm việc với người ở múi giờ khác chưa? Bạn đã làm quen với điều đó như thế nào?",
        hint: "Dùng <b>get used to + V-ing</b>"
      },
      {
        cues: "best way / reach you / help",
        question: "What's the best way for your teammates to reach you if they need help?",
        vi: "Cách tốt nhất để đồng đội liên lạc với bạn khi họ cần giúp là gì?",
        hint: "Dùng <b>The best way to reach me is...</b> và <b>Feel free to + V</b>"
      }
    ]
  },
  {
    date: "2026-12-22",
    topic: "Con đường sự nghiệp lập trình (My Developer Background)",
    sentences: [
      {
        en: "I studied computer science at a university in Ho Chi Minh City and graduated in 2020.",
        ipa: "/aɪ ˈstʌdid kəmˈpjuːtər ˈsaɪəns æt ə ˌjuːnɪˈvɜːrsəti ɪn hoʊ tʃiː mɪn ˈsɪti ənd ˈɡrædʒueɪtɪd ɪn ˈtwɛnti ˈtwɛnti/",
        vi: "Mình học ngành khoa học máy tính ở một trường đại học tại TP. Hồ Chí Minh và tốt nghiệp năm 2020."
      },
      {
        en: "To be honest, I didn't plan to become a developer at first; I wanted to work in finance.",
        ipa: "/tu bi ˈɑːnɪst, aɪ ˈdɪdənt plæn tu bɪˈkʌm ə dɪˈvɛləpər æt fɜːrst; aɪ ˈwɑːntɪd tu wɜːrk ɪn ˈfaɪnæns/",
        vi: "Thật lòng mà nói, lúc đầu mình không định trở thành lập trình viên; mình muốn làm trong ngành tài chính."
      },
      {
        en: "Everything changed in my second year, when I built a simple website for my cousin's coffee shop.",
        ipa: "/ˈɛvriθɪŋ tʃeɪndʒd ɪn maɪ ˈsɛkənd jɪr, wɛn aɪ bɪlt ə ˈsɪmpəl ˈwɛbsaɪt fɔːr maɪ ˈkʌzənz ˈkɔːfi ʃɑːp/",
        vi: "Mọi thứ thay đổi vào năm hai, khi mình làm một trang web đơn giản cho quán cà phê của người anh họ."
      },
      {
        en: "After graduation, I joined a small outsourcing company, where I worked mostly on PHP projects.",
        ipa: "/ˈæftər ˌɡrædʒuˈeɪʃən, aɪ dʒɔɪnd ə smɔːl ˈaʊtsɔːrsɪŋ ˈkʌmpəni, wɛr aɪ wɜːrkt ˈmoʊstli ɑːn ˌpiː eɪtʃ ˈpiː ˈprɑːdʒɛkts/",
        vi: "Sau khi tốt nghiệp, mình vào làm ở một công ty outsourcing nhỏ, nơi mình chủ yếu làm các dự án PHP."
      },
      {
        en: "Two years later, I moved to a fintech startup and started using Node.js every day.",
        ipa: "/tuː jɪrz ˈleɪtər, aɪ muːvd tu ə ˈfɪntɛk ˈstɑːrtʌp ənd ˈstɑːrtɪd ˈjuːzɪŋ noʊd dʒeɪ ɛs ˈɛvri deɪ/",
        vi: "Hai năm sau, mình chuyển sang một startup fintech và bắt đầu dùng Node.js hằng ngày."
      },
      {
        en: "That job taught me how to write clean code and how to handle a lot of traffic.",
        ipa: "/ðæt dʒɑːb tɔːt mi haʊ tu raɪt kliːn koʊd ənd haʊ tu ˈhændəl ə lɑːt ʌv ˈtræfɪk/",
        vi: "Công việc đó dạy mình cách viết code sạch và cách xử lý lượng truy cập lớn."
      },
      {
        en: "I've worked with PostgreSQL ever since, so databases are now my strongest area.",
        ipa: "/aɪv wɜːrkt wɪð ˈpoʊstɡrɛs ˌkjuː ˈɛl ˈɛvər sɪns, soʊ ˈdeɪtəbeɪsɪz ɑːr naʊ maɪ ˈstrɔːŋɡəst ˈɛriə/",
        vi: "Từ đó đến nay mình làm việc với PostgreSQL, nên cơ sở dữ liệu giờ là thế mạnh nhất của mình."
      },
      {
        en: "These days, I'm learning more about system design because I want to grow into a senior role.",
        ipa: "/ðiːz deɪz, aɪm ˈlɜːrnɪŋ mɔːr əˈbaʊt ˈsɪstəm dɪˈzaɪn bɪˈkɔːz aɪ wɑːnt tu ɡroʊ ˈɪntu ə ˈsiːnjər roʊl/",
        vi: "Dạo này, mình đang học thêm về thiết kế hệ thống vì mình muốn phát triển lên vị trí senior."
      },
      {
        en: "I also take online courses in English, which helps me read documentation faster.",
        ipa: "/aɪ ˈɔːlsoʊ teɪk ˈɑːnlaɪn ˈkɔːrsɪz ɪn ˈɪŋɡlɪʃ, wɪtʃ hɛlps mi riːd ˌdɑːkjəmɛnˈteɪʃən ˈfæstər/",
        vi: "Mình cũng học các khóa online bằng tiếng Anh, điều đó giúp mình đọc tài liệu nhanh hơn."
      },
      {
        en: "Looking back, switching to backend development was one of the best decisions I've ever made.",
        ipa: "/ˈlʊkɪŋ bæk, ˈswɪtʃɪŋ tu ˈbækˌɛnd dɪˈvɛləpmənt wəz wʌn ʌv ðə bɛst dɪˈsɪʒənz aɪv ˈɛvər meɪd/",
        vi: "Nhìn lại, chuyển sang làm backend là một trong những quyết định đúng đắn nhất mình từng đưa ra."
      }
    ],
    vocabulary: [
      { word: "computer science", ipa: "/kəmˈpjuːtər ˈsaɪəns/", type: "n", meaning: "ngành khoa học máy tính" },
      { word: "graduate", ipa: "/ˈɡrædʒueɪt/", type: "v", meaning: "tốt nghiệp" },
      { word: "to be honest", ipa: "/tu bi ˈɑːnɪst/", type: "phrase", meaning: "thật lòng mà nói" },
      { word: "at first", ipa: "/æt fɜːrst/", type: "phrase", meaning: "lúc đầu, ban đầu" },
      { word: "outsourcing company", ipa: "/ˈaʊtsɔːrsɪŋ ˈkʌmpəni/", type: "n", meaning: "công ty gia công phần mềm" },
      { word: "fintech startup", ipa: "/ˈfɪntɛk ˈstɑːrtʌp/", type: "n", meaning: "công ty khởi nghiệp công nghệ tài chính" },
      { word: "clean code", ipa: "/kliːn koʊd/", type: "n", meaning: "code sạch, dễ đọc, dễ bảo trì" },
      { word: "handle traffic", ipa: "/ˈhændəl ˈtræfɪk/", type: "phrase", meaning: "xử lý lượng truy cập" },
      { word: "ever since", ipa: "/ˈɛvər sɪns/", type: "adv", meaning: "kể từ đó đến nay" },
      { word: "strongest area", ipa: "/ˈstrɔːŋɡəst ˈɛriə/", type: "n", meaning: "thế mạnh nhất" },
      { word: "system design", ipa: "/ˈsɪstəm dɪˈzaɪn/", type: "n", meaning: "thiết kế hệ thống" },
      { word: "grow into", ipa: "/ɡroʊ ˈɪntu/", type: "phrasal verb", meaning: "phát triển dần thành (vai trò nào)" },
      { word: "documentation", ipa: "/ˌdɑːkjəmɛnˈteɪʃən/", type: "n", meaning: "tài liệu kỹ thuật" },
      { word: "looking back", ipa: "/ˈlʊkɪŋ bæk/", type: "phrase", meaning: "nhìn lại" }
    ],
    grammar: [
      {
        sentence: "I studied computer science at a university in Ho Chi Minh City and graduated in 2020.",
        explain: "<b>Quá khứ đơn</b> (<b>studied, graduated</b>) cho sự việc đã kết thúc, có mốc thời gian rõ ràng (<b>in 2020</b>)."
      },
      {
        sentence: "To be honest, I didn't plan to become a developer at first; I wanted to work in finance.",
        explain: "Phủ định quá khứ đơn <b>didn't + V nguyên mẫu</b>. <b>plan to + V</b>, <b>want to + V</b>. Cụm mở đầu <b>To be honest,</b> giúp câu tự nhiên khi kể chuyện."
      },
      {
        sentence: "Everything changed in my second year, when I built a simple website for my cousin's coffee shop.",
        explain: "<b>, when + quá khứ đơn</b> bổ sung thời điểm. Động từ bất quy tắc <b>build – built</b>. Sở hữu cách <b>my cousin's</b>."
      },
      {
        sentence: "After graduation, I joined a small outsourcing company, where I worked mostly on PHP projects.",
        explain: "Mệnh đề quan hệ chỉ nơi chốn <b>, where + S + V</b>. <b>After + danh từ</b> (<b>graduation</b>). <b>work on + dự án</b>."
      },
      {
        sentence: "Two years later, I moved to a fintech startup and started using Node.js every day.",
        explain: "<b>khoảng thời gian + later</b> = ... sau đó. <b>start + V-ing</b>. <b>move to</b> = chuyển sang (công ty mới)."
      },
      {
        sentence: "That job taught me how to write clean code and how to handle a lot of traffic.",
        explain: "Cấu trúc <b>teach + O + how to + V</b>, quá khứ bất quy tắc <b>teach – taught</b>. Hai cụm <b>how to</b> song song."
      },
      {
        sentence: "I've worked with PostgreSQL ever since, so databases are now my strongest area.",
        explain: "<b>Hiện tại hoàn thành + ever since</b> cho việc bắt đầu trong quá khứ và kéo dài đến nay. So sánh nhất <b>my strongest area</b>."
      },
      {
        sentence: "These days, I'm learning more about system design because I want to grow into a senior role.",
        explain: "<b>Hiện tại tiếp diễn</b> + <b>these days</b> cho việc đang diễn ra trong giai đoạn này. Lưu ý <b>want</b> là động từ trạng thái nên dùng <b>hiện tại đơn</b>, không dùng <b>I'm wanting</b>."
      },
      {
        sentence: "I also take online courses in English, which helps me read documentation faster.",
        explain: "<b>Hiện tại đơn</b> cho thói quen. <b>, which</b> thay cho cả mệnh đề phía trước. <b>help + O + V nguyên mẫu</b>."
      },
      {
        sentence: "Looking back, switching to backend development was one of the best decisions I've ever made.",
        explain: "Danh động từ <b>switching...</b> làm chủ ngữ. <b>one of the + so sánh nhất + N số nhiều</b>. <b>the best... I've ever + V3</b> = ... nhất từng..."
      }
    ],
    speaking: [
      {
        cues: "study / university / major",
        question: "What did you study at university, and when did you graduate?",
        vi: "Bạn học ngành gì ở đại học, và tốt nghiệp khi nào?",
        hint: "Dùng <b>quá khứ đơn</b>: <b>I studied... and graduated in...</b>"
      },
      {
        cues: "always want / developer / at first",
        question: "Did you always want to become a developer?",
        vi: "Bạn có phải lúc nào cũng muốn trở thành lập trình viên không?",
        hint: "Dùng <b>To be honest, I didn't... at first; I wanted to...</b>"
      },
      {
        cues: "how / get into coding",
        question: "How did you get into coding?",
        vi: "Bạn đến với lập trình như thế nào?",
        hint: "Dùng <b>Everything changed when I + quá khứ đơn</b>"
      },
      {
        cues: "previous jobs / what / learn",
        question: "What did you learn from your previous jobs?",
        vi: "Bạn đã học được gì từ những công việc trước đây?",
        hint: "Dùng <b>That job taught me how to + V</b>"
      },
      {
        cues: "strongest area / since when",
        question: "What is your strongest technical area, and how long have you worked on it?",
        vi: "Thế mạnh kỹ thuật lớn nhất của bạn là gì, và bạn đã làm mảng đó bao lâu rồi?",
        hint: "Dùng <b>I've worked with... ever since / for...</b>"
      },
      {
        cues: "learning / these days / why",
        question: "What are you learning these days to improve your skills?",
        vi: "Dạo này bạn đang học gì để nâng cao kỹ năng?",
        hint: "Dùng <b>These days, I'm learning... because I want to...</b>"
      },
      {
        cues: "best decision / career",
        question: "What is the best decision you've ever made in your career?",
        vi: "Quyết định đúng đắn nhất bạn từng đưa ra trong sự nghiệp là gì?",
        hint: "Dùng <b>Looking back, ... was one of the best decisions I've ever made</b>"
      }
    ]
  },
  {
    date: "2026-12-23",
    topic: "Small talk ở pantry / máy pha cà phê (Small Talk at the Coffee Machine)",
    sentences: [
      {
        en: "Every morning around ten, a few of us meet at the coffee machine for a quick chat.",
        ipa: "/ˈɛvri ˈmɔːrnɪŋ əˈraʊnd tɛn, ə fjuː ʌv ʌs miːt æt ðə ˈkɔːfi məˈʃiːn fɔːr ə kwɪk tʃæt/",
        vi: "Sáng nào tầm mười giờ, vài người tụi mình cũng gặp nhau ở máy pha cà phê để tán gẫu một chút."
      },
      {
        en: "When I see Mai, I usually ask, 'How was your weekend? Did you do anything fun?'",
        ipa: "/wɛn aɪ siː maɪ, aɪ ˈjuːʒuəli æsk, haʊ wəz jʊr ˈwiːkɛnd? dɪd ju duː ˈɛniθɪŋ fʌn/",
        vi: "Khi gặp Mai, mình thường hỏi: 'Cuối tuần của bạn thế nào? Có làm gì vui không?'"
      },
      {
        en: "She told me she went to Vung Tau with her family, so I asked her how the beach was.",
        ipa: "/ʃi toʊld mi ʃi wɛnt tu vʊŋ taʊ wɪð hɜːr ˈfæməli, soʊ aɪ æskt hɜːr haʊ ðə biːtʃ wʌz/",
        vi: "Cô ấy kể là đã đi Vũng Tàu với gia đình, nên mình hỏi bãi biển ở đó thế nào."
      },
      {
        en: "Talking about the weather is always a safe way to start, for example, 'It's so hot today, isn't it?'",
        ipa: "/ˈtɔːkɪŋ əˈbaʊt ðə ˈwɛðər ɪz ˈɔːlweɪz ə seɪf weɪ tu stɑːrt, fɔːr ɪɡˈzæmpəl, ɪts soʊ hɑːt təˈdeɪ, ˈɪzənt ɪt/",
        vi: "Nói về thời tiết luôn là cách mở đầu an toàn, chẳng hạn: 'Hôm nay nóng quá nhỉ?'"
      },
      {
        en: "In Ho Chi Minh City, traffic is another easy topic because everyone has a story about it.",
        ipa: "/ɪn hoʊ tʃiː mɪn ˈsɪti, ˈtræfɪk ɪz əˈnʌðər ˈiːzi ˈtɑːpɪk bɪˈkɔːz ˈɛvriwʌn hæz ə ˈstɔːri əˈbaʊt ɪt/",
        vi: "Ở TP. Hồ Chí Minh, giao thông là một chủ đề dễ nói khác vì ai cũng có chuyện để kể về nó."
      },
      {
        en: "This morning it took me almost an hour to get to the office because of the rain.",
        ipa: "/ðɪs ˈmɔːrnɪŋ ɪt tʊk mi ˈɔːlmoʊst ən ˈaʊər tu ɡɛt tu ði ˈɔːfɪs bɪˈkɔːz ʌv ðə reɪn/",
        vi: "Sáng nay mình mất gần một tiếng mới tới được văn phòng vì trời mưa."
      },
      {
        en: "To keep the conversation going, I try to ask open questions instead of yes-or-no questions.",
        ipa: "/tu kiːp ðə ˌkɑːnvərˈseɪʃən ˈɡoʊɪŋ, aɪ traɪ tu æsk ˈoʊpən ˈkwɛstʃənz ɪnˈstɛd ʌv jɛs ɔːr noʊ ˈkwɛstʃənz/",
        vi: "Để giữ cho cuộc trò chuyện tiếp tục, mình cố hỏi câu hỏi mở thay vì câu hỏi có/không."
      },
      {
        en: "These days, I'm trying to remember small details, such as the names of my colleagues' kids or their favorite football team.",
        ipa: "/ðiːz deɪz, aɪm ˈtraɪɪŋ tu rɪˈmɛmbər smɔːl ˈdiːteɪlz, sʌtʃ æz ðə neɪmz ʌv maɪ ˈkɑːliːɡz kɪdz ɔːr ðɛr ˈfeɪvərɪt ˈfʊtbɔːl tiːm/",
        vi: "Dạo này, mình đang cố nhớ những chi tiết nhỏ, như tên con của đồng nghiệp hay đội bóng họ yêu thích."
      },
      {
        en: "When I need to go back to work, I say something like, 'Anyway, I'd better get back to my desk.'",
        ipa: "/wɛn aɪ niːd tu ɡoʊ bæk tu wɜːrk, aɪ seɪ ˈsʌmθɪŋ laɪk, ˈɛniweɪ, aɪd ˈbɛtər ɡɛt bæk tu maɪ dɛsk/",
        vi: "Khi cần quay lại làm việc, mình nói kiểu: 'Thôi, mình phải về chỗ làm tiếp đây.'"
      },
      {
        en: "These short chats don't take much time, but they help me feel more connected to the team.",
        ipa: "/ðiːz ʃɔːrt tʃæts doʊnt teɪk mʌtʃ taɪm, bʌt ðeɪ hɛlp mi fiːl mɔːr kəˈnɛktɪd tu ðə tiːm/",
        vi: "Những cuộc trò chuyện ngắn này không tốn nhiều thời gian, nhưng giúp mình thấy gắn kết với team hơn."
      }
    ],
    vocabulary: [
      { word: "quick chat", ipa: "/kwɪk tʃæt/", type: "n", meaning: "cuộc tán gẫu ngắn" },
      { word: "small talk", ipa: "/smɔːl tɔːk/", type: "n", meaning: "chuyện phiếm, nói chuyện xã giao" },
      { word: "do anything fun", ipa: "/duː ˈɛniθɪŋ fʌn/", type: "phrase", meaning: "làm gì đó vui" },
      { word: "safe topic", ipa: "/seɪf ˈtɑːpɪk/", type: "n", meaning: "chủ đề an toàn" },
      { word: "isn't it?", ipa: "/ˈɪzənt ɪt/", type: "phrase", meaning: "phải không? (câu hỏi đuôi)" },
      { word: "it takes + O + time + to V", ipa: "/ɪt teɪks/", type: "phrase", meaning: "ai mất bao lâu để làm gì" },
      { word: "because of", ipa: "/bɪˈkɔːz ʌv/", type: "phrase", meaning: "vì, do (+ danh từ)" },
      { word: "keep the conversation going", ipa: "/kiːp ðə ˌkɑːnvərˈseɪʃən ˈɡoʊɪŋ/", type: "phrase", meaning: "giữ cho cuộc trò chuyện tiếp tục" },
      { word: "open question", ipa: "/ˈoʊpən ˈkwɛstʃən/", type: "n", meaning: "câu hỏi mở" },
      { word: "instead of", ipa: "/ɪnˈstɛd ʌv/", type: "phrase", meaning: "thay vì" },
      { word: "detail", ipa: "/ˈdiːteɪl/", type: "n", meaning: "chi tiết" },
      { word: "anyway", ipa: "/ˈɛniweɪ/", type: "adv", meaning: "dù sao thì, thôi (dùng để kết thúc/chuyển ý)" },
      { word: "I'd better + V", ipa: "/aɪd ˈbɛtər/", type: "phrase", meaning: "tôi nên/phải (làm gì) thì hơn" },
      { word: "feel connected (to)", ipa: "/fiːl kəˈnɛktɪd tu/", type: "phrase", meaning: "cảm thấy gắn kết (với)" }
    ],
    grammar: [
      {
        sentence: "Every morning around ten, a few of us meet at the coffee machine for a quick chat.",
        explain: "<b>Hiện tại đơn</b> + <b>every morning</b> cho thói quen. <b>a few of us</b> = vài người trong chúng tôi (động từ số nhiều <b>meet</b>). <b>for + N</b> chỉ mục đích."
      },
      {
        sentence: "When I see Mai, I usually ask, 'How was your weekend? Did you do anything fun?'",
        explain: "Câu hỏi xã giao dùng <b>quá khứ đơn</b>: <b>How was...?</b> và <b>Did you + V...?</b> <b>anything</b> dùng trong câu hỏi."
      },
      {
        sentence: "She told me she went to Vung Tau with her family, so I asked her how the beach was.",
        explain: "Câu tường thuật: <b>tell + O + (that) + mệnh đề</b>. Câu hỏi gián tiếp <b>ask + O + how + S + V</b> (không đảo ngữ: <b>how the beach was</b>, không phải <b>how was the beach</b>)."
      },
      {
        sentence: "Talking about the weather is always a safe way to start, for example, 'It's so hot today, isn't it?'",
        explain: "Danh động từ <b>Talking about...</b> làm chủ ngữ (động từ số ít <b>is</b>). Câu hỏi đuôi <b>It's..., isn't it?</b> để mời người nghe đồng tình."
      },
      {
        sentence: "In Ho Chi Minh City, traffic is another easy topic because everyone has a story about it.",
        explain: "<b>Hiện tại đơn</b> cho sự thật chung. <b>another + N số ít</b> = một ... khác. <b>everyone</b> đi với động từ số ít <b>has</b>."
      },
      {
        sentence: "This morning it took me almost an hour to get to the office because of the rain.",
        explain: "Cấu trúc <b>It takes/took + O + thời gian + to V</b> = ai mất bao lâu để làm gì. <b>because of + danh từ</b> (khác <b>because + mệnh đề</b>)."
      },
      {
        sentence: "To keep the conversation going, I try to ask open questions instead of yes-or-no questions.",
        explain: "<b>To + V</b> đầu câu chỉ mục đích. <b>keep + O + V-ing</b> = giữ cho cái gì tiếp tục. <b>try to + V</b> = cố gắng. <b>instead of + N/V-ing</b>."
      },
      {
        sentence: "These days, I'm trying to remember small details, such as the names of my colleagues' kids or their favorite football team.",
        explain: "<b>Hiện tại tiếp diễn</b> + <b>these days</b> cho thói quen mới, đang hình thành (khác với <b>hiện tại đơn</b> ở câu trước = thói quen ổn định). Sở hữu cách số nhiều <b>colleagues'</b>."
      },
      {
        sentence: "When I need to go back to work, I say something like, 'Anyway, I'd better get back to my desk.'",
        explain: "<b>I'd better + V nguyên mẫu</b> (= I had better) = tôi nên làm gì. <b>Anyway,</b> là cách lịch sự để kết thúc cuộc trò chuyện. <b>something like</b> = kiểu như."
      },
      {
        sentence: "These short chats don't take much time, but they help me feel more connected to the team.",
        explain: "<b>much + danh từ không đếm được</b> (<b>much time</b>). <b>help + O + V nguyên mẫu</b>. So sánh hơn <b>more + adj</b> với tính từ dài."
      }
    ],
    speaking: [
      {
        cues: "coffee break / chat / colleagues",
        question: "Do you usually chat with your colleagues during coffee breaks?",
        vi: "Bạn có hay trò chuyện với đồng nghiệp trong giờ giải lao uống cà phê không?",
        hint: "Dùng <b>hiện tại đơn</b> + <b>Every morning / usually...</b>"
      },
      {
        cues: "how / weekend / anything fun",
        question: "How was your last weekend? Did you do anything fun?",
        vi: "Cuối tuần vừa rồi của bạn thế nào? Bạn có làm gì vui không?",
        hint: "Dùng <b>quá khứ đơn</b>: <b>I went... / It was...</b>"
      },
      {
        cues: "safe topics / small talk",
        question: "What topics do you think are safe for small talk at work?",
        vi: "Theo bạn chủ đề nào an toàn khi nói chuyện xã giao ở chỗ làm?",
        hint: "Dùng <b>V-ing... is a safe way to + V</b> và câu hỏi đuôi <b>..., isn't it?</b>"
      },
      {
        cues: "how long / get to work / traffic",
        question: "How long does it usually take you to get to work, and what is the traffic like?",
        vi: "Bạn thường mất bao lâu để đến chỗ làm, và giao thông thế nào?",
        hint: "Dùng <b>It takes me + thời gian + to V</b> và <b>because of + N</b>"
      },
      {
        cues: "keep conversation going / tips",
        question: "What do you do to keep a conversation going with someone you don't know well?",
        vi: "Bạn làm gì để duy trì cuộc trò chuyện với người bạn chưa thân lắm?",
        hint: "Dùng <b>To keep the conversation going, I try to... instead of...</b>"
      },
      {
        cues: "trying to / improve / these days",
        question: "What small habit are you trying to build these days to connect with your team?",
        vi: "Dạo này bạn đang cố tạo thói quen nhỏ nào để gắn kết với team?",
        hint: "Dùng <b>These days, I'm trying to + V</b> (hiện tại tiếp diễn)"
      },
      {
        cues: "end / chat / politely",
        question: "How do you politely end a chat when you need to get back to work?",
        vi: "Bạn kết thúc cuộc trò chuyện một cách lịch sự như thế nào khi cần quay lại làm việc?",
        hint: "Dùng <b>Anyway, I'd better + V...</b>"
      }
    ]
  },
  {
    date: "2026-12-24",
    topic: "Ăn trưa cùng đồng nghiệp (Lunch with Colleagues)",
    sentences: [
      {
        en: "On Thursdays, I usually have lunch with Mai and a few other developers at a small restaurant near the office.",
        ipa: "/ɑːn ˈθɜːrzdeɪz, aɪ ˈjuːʒuəli hæv lʌntʃ wɪð maɪ ənd ə fjuː ˈʌðər dɪˈvɛləpərz æt ə smɔːl ˈrɛstərɑːnt nɪr ði ˈɔːfɪs/",
        vi: "Vào các ngày thứ Năm, mình thường ăn trưa với Mai và vài bạn lập trình viên khác ở một quán nhỏ gần văn phòng."
      },
      {
        en: "Over lunch, we rarely talk about work; instead, we chat about hobbies and what we do in our free time.",
        ipa: "/ˈoʊvər lʌntʃ, wi ˈrɛrli tɔːk əˈbaʊt wɜːrk; ɪnˈstɛd, wi tʃæt əˈbaʊt ˈhɑːbiz ənd wʌt wi duː ɪn ˈaʊər friː taɪm/",
        vi: "Trong bữa trưa, tụi mình hiếm khi nói chuyện công việc; thay vào đó, tụi mình kể về sở thích và những gì làm lúc rảnh."
      },
      {
        en: "Mai is learning to play the guitar, and she's practicing for a small concert next month.",
        ipa: "/maɪ ɪz ˈlɜːrnɪŋ tu pleɪ ðə ɡɪˈtɑːr, ənd ʃiz ˈpræktɪsɪŋ fɔːr ə smɔːl ˈkɑːnsərt nɛkst mʌnθ/",
        vi: "Mai đang học chơi guitar, và cô ấy đang tập cho một buổi diễn nhỏ vào tháng sau."
      },
      {
        en: "When she mentioned it, I asked, 'How long have you been playing?' to show that I was interested.",
        ipa: "/wɛn ʃi ˈmɛnʃənd ɪt, aɪ æskt, haʊ lɔːŋ hæv ju bɪn ˈpleɪɪŋ, tu ʃoʊ ðæt aɪ wəz ˈɪntrəstɪd/",
        vi: "Khi cô ấy nhắc đến, mình hỏi: 'Bạn chơi được bao lâu rồi?' để thể hiện là mình quan tâm."
      },
      {
        en: "Another developer is building a side project, a mobile app that tracks his running.",
        ipa: "/əˈnʌðər dɪˈvɛləpər ɪz ˈbɪldɪŋ ə saɪd ˈprɑːdʒɛkt, ə ˈmoʊbəl æp ðæt træks hɪz ˈrʌnɪŋ/",
        vi: "Một bạn lập trình viên khác đang làm một dự án cá nhân, là một ứng dụng di động theo dõi việc chạy bộ của bạn ấy."
      },
      {
        en: "I'm working on a side project too: a simple tool that helps my mom manage orders for her online shop.",
        ipa: "/aɪm ˈwɜːrkɪŋ ɑːn ə saɪd ˈprɑːdʒɛkt tuː: ə ˈsɪmpəl tuːl ðæt hɛlps maɪ mɑːm ˈmænɪdʒ ˈɔːrdərz fɔːr hɜːr ˈɑːnlaɪn ʃɑːp/",
        vi: "Mình cũng đang làm một dự án cá nhân: một công cụ đơn giản giúp mẹ mình quản lý đơn hàng cho shop online."
      },
      {
        en: "We often share tech news, and today we had a fun debate about whether AI will replace junior developers.",
        ipa: "/wi ˈɔːfən ʃɛr tɛk nuːz, ənd təˈdeɪ wi hæd ə fʌn dɪˈbeɪt əˈbaʊt ˈwɛðər ˌeɪ ˈaɪ wɪl rɪˈpleɪs ˈdʒuːnjər dɪˈvɛləpərz/",
        vi: "Tụi mình hay chia sẻ tin công nghệ, và hôm nay có một cuộc tranh luận vui về việc liệu AI có thay thế lập trình viên junior không."
      },
      {
        en: "Asking follow-up questions like 'What got you into that?' makes the conversation feel more natural.",
        ipa: "/ˈæskɪŋ ˈfɑːloʊ ʌp ˈkwɛstʃənz laɪk wʌt ɡɑːt ju ˈɪntu ðæt, meɪks ðə ˌkɑːnvərˈseɪʃən fiːl mɔːr ˈnætʃərəl/",
        vi: "Hỏi thêm những câu nối tiếp như 'Sao bạn lại thích cái đó?' khiến cuộc trò chuyện tự nhiên hơn."
      },
      {
        en: "I've noticed that people open up more when you listen carefully and don't keep checking your phone.",
        ipa: "/aɪv ˈnoʊtɪst ðæt ˈpiːpəl ˈoʊpən ʌp mɔːr wɛn ju ˈlɪsən ˈkɛrfəli ənd doʊnt kiːp ˈtʃɛkɪŋ jʊr foʊn/",
        vi: "Mình nhận ra mọi người cởi mở hơn khi mình lắng nghe chăm chú và không liên tục nhìn điện thoại."
      },
      {
        en: "Thanks to these lunches, I now feel much more comfortable asking my colleagues for help.",
        ipa: "/θæŋks tu ðiːz ˈlʌntʃɪz, aɪ naʊ fiːl mʌtʃ mɔːr ˈkʌmftərbəl ˈæskɪŋ maɪ ˈkɑːliːɡz fɔːr hɛlp/",
        vi: "Nhờ những bữa trưa này, giờ mình thấy thoải mái hơn nhiều khi nhờ đồng nghiệp giúp đỡ."
      }
    ],
    vocabulary: [
      { word: "over lunch", ipa: "/ˈoʊvər lʌntʃ/", type: "phrase", meaning: "trong lúc ăn trưa" },
      { word: "rarely", ipa: "/ˈrɛrli/", type: "adv", meaning: "hiếm khi" },
      { word: "hobby", ipa: "/ˈhɑːbi/", type: "n", meaning: "sở thích" },
      { word: "free time", ipa: "/friː taɪm/", type: "n", meaning: "thời gian rảnh" },
      { word: "practice", ipa: "/ˈpræktɪs/", type: "v", meaning: "luyện tập" },
      { word: "mention", ipa: "/ˈmɛnʃən/", type: "v", meaning: "nhắc đến, đề cập" },
      { word: "side project", ipa: "/saɪd ˈprɑːdʒɛkt/", type: "n", meaning: "dự án cá nhân (làm ngoài giờ)" },
      { word: "track", ipa: "/træk/", type: "v", meaning: "theo dõi, ghi lại" },
      { word: "tech news", ipa: "/tɛk nuːz/", type: "n", meaning: "tin tức công nghệ" },
      { word: "debate", ipa: "/dɪˈbeɪt/", type: "n", meaning: "cuộc tranh luận" },
      { word: "replace", ipa: "/rɪˈpleɪs/", type: "v", meaning: "thay thế" },
      { word: "follow-up question", ipa: "/ˈfɑːloʊ ʌp ˈkwɛstʃən/", type: "n", meaning: "câu hỏi nối tiếp, hỏi thêm" },
      { word: "get into (something)", ipa: "/ɡɛt ˈɪntu/", type: "phrasal verb", meaning: "bắt đầu thích, dấn thân vào" },
      { word: "open up", ipa: "/ˈoʊpən ʌp/", type: "phrasal verb", meaning: "cởi mở, chia sẻ nhiều hơn" },
      { word: "thanks to", ipa: "/θæŋks tu/", type: "phrase", meaning: "nhờ có" }
    ],
    grammar: [
      {
        sentence: "On Thursdays, I usually have lunch with Mai and a few other developers at a small restaurant near the office.",
        explain: "<b>On + thứ số nhiều</b> (<b>On Thursdays</b>) + <b>hiện tại đơn</b> cho việc lặp lại hằng tuần. <b>have lunch</b> không dùng mạo từ."
      },
      {
        sentence: "Over lunch, we rarely talk about work; instead, we chat about hobbies and what we do in our free time.",
        explain: "Trạng từ tần suất <b>rarely</b> (mang nghĩa phủ định) đứng trước động từ thường. <b>; instead,</b> nối hai mệnh đề. <b>what we do</b> là mệnh đề danh từ."
      },
      {
        sentence: "Mai is learning to play the guitar, and she's practicing for a small concert next month.",
        explain: "<b>Hiện tại tiếp diễn</b> cho việc đang diễn ra trong giai đoạn này (<b>is learning, is practicing</b>), dù không phải đúng lúc nói. <b>play the + nhạc cụ</b>."
      },
      {
        sentence: "When she mentioned it, I asked, 'How long have you been playing?' to show that I was interested.",
        explain: "Câu hỏi <b>How long have you been + V-ing?</b> (hiện tại hoàn thành tiếp diễn) để hỏi việc kéo dài đến nay. <b>to show</b> chỉ mục đích. <b>interested</b> (cảm thấy) khác <b>interesting</b> (gây hứng thú)."
      },
      {
        sentence: "Another developer is building a side project, a mobile app that tracks his running.",
        explain: "<b>Hiện tại tiếp diễn</b> cho dự án đang làm. Mệnh đề quan hệ <b>that + V</b> bổ nghĩa cho <b>app</b>; <b>a mobile app...</b> là đồng vị ngữ giải thích <b>side project</b>."
      },
      {
        sentence: "I'm working on a side project too: a simple tool that helps my mom manage orders for her online shop.",
        explain: "<b>I'm working on + N</b> (hiện tại tiếp diễn). Dấu hai chấm <b>:</b> dùng để giải thích. <b>help + O + V nguyên mẫu</b>."
      },
      {
        sentence: "We often share tech news, and today we had a fun debate about whether AI will replace junior developers.",
        explain: "So sánh <b>hiện tại đơn</b> (<b>often share</b> – thói quen) và <b>quá khứ đơn</b> (<b>today we had</b> – việc đã xảy ra). <b>about whether + S + V</b> = về việc liệu..."
      },
      {
        sentence: "Asking follow-up questions like 'What got you into that?' makes the conversation feel more natural.",
        explain: "Danh động từ <b>Asking...</b> làm chủ ngữ → động từ số ít <b>makes</b>. Cấu trúc <b>make + O + V nguyên mẫu</b> (<b>make... feel</b>)."
      },
      {
        sentence: "I've noticed that people open up more when you listen carefully and don't keep checking your phone.",
        explain: "Hiện tại hoàn thành <b>I've noticed that...</b> = tôi nhận ra rằng. <b>you</b> mang nghĩa chung (người ta). <b>keep + V-ing</b> = cứ liên tục làm gì."
      },
      {
        sentence: "Thanks to these lunches, I now feel much more comfortable asking my colleagues for help.",
        explain: "<b>Thanks to + N</b> = nhờ có. <b>much more + adj</b> nhấn mạnh so sánh. <b>feel comfortable + V-ing</b>; <b>ask + O + for + N</b> = nhờ ai cái gì."
      }
    ],
    speaking: [
      {
        cues: "lunch / colleagues / how often",
        question: "How often do you have lunch with your colleagues, and where do you usually go?",
        vi: "Bạn ăn trưa với đồng nghiệp thường xuyên không, và thường đi đâu?",
        hint: "Dùng <b>On + thứ, I usually have lunch with... at...</b>"
      },
      {
        cues: "hobby / learning / these days",
        question: "Are you learning any new hobbies these days?",
        vi: "Dạo này bạn có đang học sở thích mới nào không?",
        hint: "Dùng <b>I'm learning to + V</b> và <b>I'm practicing...</b> (hiện tại tiếp diễn)"
      },
      {
        cues: "side project / working on",
        question: "Are you working on any side projects outside of work? What are they about?",
        vi: "Bạn có đang làm dự án cá nhân nào ngoài giờ không? Nó về cái gì?",
        hint: "Dùng <b>I'm working on... — a tool/app that + V...</b>"
      },
      {
        cues: "tech news / AI / opinion",
        question: "Do you think AI will replace junior developers? Why or why not?",
        vi: "Bạn có nghĩ AI sẽ thay thế lập trình viên junior không? Tại sao?",
        hint: "Dùng <b>I don't think AI will... because...</b>"
      },
      {
        cues: "follow-up questions / examples",
        question: "What follow-up questions do you use to show interest when someone talks about their hobby?",
        vi: "Bạn dùng những câu hỏi nối tiếp nào để thể hiện sự quan tâm khi ai đó kể về sở thích của họ?",
        hint: "Dùng <b>How long have you been + V-ing?</b> hoặc <b>What got you into...?</b>"
      },
      {
        cues: "good listener / open up",
        question: "What makes people open up to you in a conversation?",
        vi: "Điều gì khiến mọi người cởi mở với bạn khi trò chuyện?",
        hint: "Dùng <b>I've noticed that people open up more when...</b>"
      },
      {
        cues: "team lunches / benefits / work",
        question: "How do team lunches help you at work?",
        vi: "Những bữa trưa cùng team giúp ích gì cho bạn trong công việc?",
        hint: "Dùng <b>Thanks to..., I feel more comfortable + V-ing</b>"
      }
    ]
  },
  {
    date: "2026-12-25",
    topic: "Tuần đầu onboarding (First Week Onboarding)",
    sentences: [
      {
        en: "My first week is almost over, and I'm slowly finding my way around the codebase.",
        ipa: "/maɪ fɜːrst wiːk ɪz ˈɔːlmoʊst ˈoʊvər, ənd aɪm ˈsloʊli ˈfaɪndɪŋ maɪ weɪ əˈraʊnd ðə ˈkoʊdbeɪs/",
        vi: "Tuần đầu tiên của mình sắp kết thúc, và mình đang dần nắm được cấu trúc của codebase."
      },
      {
        en: "On Monday, David gave me a quick tour of the system architecture and the main repositories.",
        ipa: "/ɑːn ˈmʌndeɪ, ˈdeɪvɪd ɡeɪv mi ə kwɪk tʊr ʌv ðə ˈsɪstəm ˈɑːrkɪtɛktʃər ənd ðə meɪn rɪˈpɑːzətɔːriz/",
        vi: "Hôm thứ Hai, David đã dẫn mình đi một vòng nhanh qua kiến trúc hệ thống và các repository chính."
      },
      {
        en: "I'm still waiting for access to the staging database, so I've raised a ticket with the IT team.",
        ipa: "/aɪm stɪl ˈweɪtɪŋ fɔːr ˈæksɛs tu ðə ˈsteɪdʒɪŋ ˈdeɪtəbeɪs, soʊ aɪv reɪzd ə ˈtɪkɪt wɪð ði ˌaɪ ˈtiː tiːm/",
        vi: "Mình vẫn đang chờ được cấp quyền truy cập database staging, nên mình đã tạo ticket gửi team IT."
      },
      {
        en: "Just to confirm, should I create a new branch for each task, or do we work directly on the develop branch?",
        ipa: "/dʒʌst tu kənˈfɜːrm, ʃʊd aɪ kriˈeɪt ə nuː bræntʃ fɔːr iːtʃ tæsk, ɔːr duː wi wɜːrk dəˈrɛktli ɑːn ðə dɪˈvɛləp bræntʃ/",
        vi: "Cho mình xác nhận lại chút, mình nên tạo nhánh mới cho mỗi task, hay team làm trực tiếp trên nhánh develop?"
      },
      {
        en: "Mai showed me how the team uses Jira to track bugs and move tickets across the board.",
        ipa: "/maɪ ʃoʊd mi haʊ ðə tiːm ˈjuːzɪz ˈdʒɪrə tu træk bʌɡz ənd muːv ˈtɪkɪts əˈkrɔːs ðə bɔːrd/",
        vi: "Mai đã chỉ cho mình cách team dùng Jira để theo dõi lỗi và chuyển ticket qua các cột trên bảng."
      },
      {
        en: "Whenever I don't know who to ask, I post my question in the team channel instead of guessing.",
        ipa: "/wɛnˈɛvər aɪ doʊnt noʊ huː tu æsk, aɪ poʊst maɪ ˈkwɛstʃən ɪn ðə tiːm ˈtʃænəl ɪnˈstɛd ʌv ˈɡɛsɪŋ/",
        vi: "Bất cứ khi nào không biết nên hỏi ai, mình đăng câu hỏi lên kênh chung của team thay vì tự đoán."
      },
      {
        en: "Right now, I'm reading the onboarding docs and fixing a small bug to get familiar with the workflow.",
        ipa: "/raɪt naʊ, aɪm ˈriːdɪŋ ði ˈɑːnbɔːrdɪŋ dɑːks ənd ˈfɪksɪŋ ə smɔːl bʌɡ tu ɡɛt fəˈmɪljər wɪð ðə ˈwɜːrkfloʊ/",
        vi: "Hiện giờ, mình đang đọc tài liệu onboarding và sửa một lỗi nhỏ để làm quen với quy trình làm việc."
      },
      {
        en: "This morning I was blocked by a missing API key, so I asked Tom if he could help me.",
        ipa: "/ðɪs ˈmɔːrnɪŋ aɪ wəz blɑːkt baɪ ə ˈmɪsɪŋ ˌeɪ piː ˈaɪ kiː, soʊ aɪ æskt tɑːm ɪf hi kʊd hɛlp mi/",
        vi: "Sáng nay mình bị kẹt vì thiếu một API key, nên mình đã hỏi Tom xem anh ấy có giúp được không."
      },
      {
        en: "David suggested that I pair with a senior developer for my first few tasks.",
        ipa: "/ˈdeɪvɪd səɡˈdʒɛstɪd ðæt aɪ pɛr wɪð ə ˈsiːnjər dɪˈvɛləpər fɔːr maɪ fɜːrst fjuː tæsks/",
        vi: "David gợi ý mình nên làm cặp với một lập trình viên senior cho mấy task đầu tiên."
      },
      {
        en: "By the end of today, I hope to get my first pull request reviewed and merged.",
        ipa: "/baɪ ði ɛnd ʌv təˈdeɪ, aɪ hoʊp tu ɡɛt maɪ fɜːrst pʊl rɪˈkwɛst rɪˈvjuːd ənd mɜːrdʒd/",
        vi: "Trước khi hết hôm nay, mình hy vọng pull request đầu tiên của mình được review và merge."
      }
    ],
    vocabulary: [
      { word: "onboarding", ipa: "/ˈɑːnbɔːrdɪŋ/", type: "n", meaning: "quá trình hội nhập nhân viên mới" },
      { word: "find your way around", ipa: "/faɪnd jʊr weɪ əˈraʊnd/", type: "phrase", meaning: "dần nắm được, quen đường đi nước bước" },
      { word: "system architecture", ipa: "/ˈsɪstəm ˈɑːrkɪtɛktʃər/", type: "n", meaning: "kiến trúc hệ thống" },
      { word: "repository", ipa: "/rɪˈpɑːzətɔːri/", type: "n", meaning: "kho mã nguồn (repo)" },
      { word: "access (to)", ipa: "/ˈæksɛs tu/", type: "n", meaning: "quyền truy cập (vào)" },
      { word: "staging", ipa: "/ˈsteɪdʒɪŋ/", type: "n", meaning: "môi trường thử nghiệm trước khi lên production" },
      { word: "raise a ticket", ipa: "/reɪz ə ˈtɪkɪt/", type: "phrase", meaning: "tạo yêu cầu hỗ trợ (ticket)" },
      { word: "just to confirm", ipa: "/dʒʌst tu kənˈfɜːrm/", type: "phrase", meaning: "cho tôi xác nhận lại" },
      { word: "branch", ipa: "/bræntʃ/", type: "n", meaning: "nhánh (trong Git)" },
      { word: "team channel", ipa: "/tiːm ˈtʃænəl/", type: "n", meaning: "kênh chat chung của team" },
      { word: "get familiar with", ipa: "/ɡɛt fəˈmɪljər wɪð/", type: "phrase", meaning: "làm quen với" },
      { word: "workflow", ipa: "/ˈwɜːrkfloʊ/", type: "n", meaning: "quy trình làm việc" },
      { word: "be blocked by", ipa: "/bi blɑːkt baɪ/", type: "phrase", meaning: "bị kẹt/chặn bởi (không làm tiếp được)" },
      { word: "pair with", ipa: "/pɛr wɪð/", type: "phrasal verb", meaning: "làm cặp với (pair programming)" },
      { word: "pull request", ipa: "/pʊl rɪˈkwɛst/", type: "n", meaning: "yêu cầu gộp code (PR)" }
    ],
    grammar: [
      {
        sentence: "My first week is almost over, and I'm slowly finding my way around the codebase.",
        explain: "<b>be almost over</b> = sắp kết thúc. <b>Hiện tại tiếp diễn</b> + <b>slowly</b> diễn tả quá trình thay đổi dần dần."
      },
      {
        sentence: "On Monday, David gave me a quick tour of the system architecture and the main repositories.",
        explain: "<b>Quá khứ đơn</b> (<b>give – gave</b>) cho việc đã xong ở thời điểm xác định (<b>On Monday</b>). Cấu trúc <b>give + O (người) + O (vật)</b>."
      },
      {
        sentence: "I'm still waiting for access to the staging database, so I've raised a ticket with the IT team.",
        explain: "<b>Hiện tại tiếp diễn</b> + <b>still</b> cho việc chưa xong. Hiện tại hoàn thành <b>I've raised</b> cho việc đã làm, kết quả còn liên quan hiện tại. <b>wait for + N</b>."
      },
      {
        sentence: "Just to confirm, should I create a new branch for each task, or do we work directly on the develop branch?",
        explain: "Mẫu hỏi lại lịch sự <b>Just to confirm, ...?</b> Câu hỏi lựa chọn <b>should I + V..., or do we + V...?</b>; <b>do we work</b> (hiện tại đơn) hỏi về quy trình cố định của team."
      },
      {
        sentence: "Mai showed me how the team uses Jira to track bugs and move tickets across the board.",
        explain: "<b>show + O + how + S + V</b> (câu hỏi gián tiếp, không đảo ngữ). <b>Hiện tại đơn</b> <b>uses</b> cho cách làm cố định. <b>to + V</b> chỉ mục đích."
      },
      {
        sentence: "Whenever I don't know who to ask, I post my question in the team channel instead of guessing.",
        explain: "<b>Whenever + hiện tại đơn</b> = bất cứ khi nào. <b>who to ask</b> = <b>từ để hỏi + to V</b>. <b>instead of + V-ing</b>."
      },
      {
        sentence: "Right now, I'm reading the onboarding docs and fixing a small bug to get familiar with the workflow.",
        explain: "<b>Hiện tại tiếp diễn</b> + <b>right now</b> cho việc đang làm. Hai V-ing song song dùng chung <b>I'm</b>. <b>get familiar with + N</b>."
      },
      {
        sentence: "This morning I was blocked by a missing API key, so I asked Tom if he could help me.",
        explain: "Bị động quá khứ <b>was blocked by + N</b> = bị kẹt vì. Câu hỏi gián tiếp <b>ask + O + if + S + could + V</b>."
      },
      {
        sentence: "David suggested that I pair with a senior developer for my first few tasks.",
        explain: "Cấu trúc <b>suggest that + S + V nguyên mẫu</b> (không chia: <b>I pair</b>). <b>my first few + N số nhiều</b> = vài ... đầu tiên."
      },
      {
        sentence: "By the end of today, I hope to get my first pull request reviewed and merged.",
        explain: "Cấu trúc truyền khiến <b>get + O + V3</b> (= làm cho cái gì được ...). <b>by + mốc thời gian</b> = trước/muộn nhất là. <b>hope to + V</b>."
      }
    ],
    speaking: [
      {
        cues: "first week / new job / how",
        question: "How did your first week at your current job go?",
        vi: "Tuần đầu tiên ở công việc hiện tại của bạn diễn ra như thế nào?",
        hint: "Dùng <b>quá khứ đơn</b> cho việc đã xong và <b>I'm slowly + V-ing</b> cho việc đang tiến triển"
      },
      {
        cues: "access / tools / waiting",
        question: "What tools or access do new developers usually need in their first week?",
        vi: "Lập trình viên mới thường cần công cụ hoặc quyền truy cập gì trong tuần đầu?",
        hint: "Dùng <b>They usually need...</b> và <b>I'm still waiting for...</b>"
      },
      {
        cues: "just to confirm / team process",
        question: "How would you double-check a team rule you're not sure about?",
        vi: "Bạn sẽ hỏi lại một quy tắc của team mà bạn chưa chắc như thế nào?",
        hint: "Dùng <b>Just to confirm, should I..., or do we...?</b>"
      },
      {
        cues: "don't know / who to ask",
        question: "What do you do when you don't know who to ask about a problem?",
        vi: "Bạn làm gì khi không biết nên hỏi ai về một vấn đề?",
        hint: "Dùng <b>Whenever I..., I... instead of + V-ing</b>"
      },
      {
        cues: "blocked / what / do",
        question: "What do you do when you're blocked and can't continue your task?",
        vi: "Bạn làm gì khi bị kẹt và không thể tiếp tục task của mình?",
        hint: "Dùng <b>I'm blocked by...</b> và <b>I ask + O + if + S + could...</b>"
      },
      {
        cues: "get familiar / codebase / tips",
        question: "What is the best way for a new developer to get familiar with a large codebase?",
        vi: "Cách tốt nhất để một lập trình viên mới làm quen với một codebase lớn là gì?",
        hint: "Dùng <b>The best way to get familiar with... is to + V</b>"
      },
      {
        cues: "goal / end of week / onboarding",
        question: "What would you like to achieve by the end of your first week in a new team?",
        vi: "Bạn muốn đạt được điều gì vào cuối tuần đầu tiên ở một team mới?",
        hint: "Dùng <b>By the end of..., I hope to get + O + V3</b>"
      }
    ]
  },
  {
    date: "2026-12-26",
    topic: "Ôn tập tuần Dev 1: Từ vựng & Ngữ pháp (Dev Week 1 Review 1)",
    sentences: [
      {
        en: "This week, I introduced myself to my new team and explained that I'm mainly responsible for the order APIs.",
        ipa: "/ðɪs wiːk, aɪ ˌɪntrəˈduːst maɪˈsɛlf tu maɪ nuː tiːm ənd ɪkˈspleɪnd ðæt aɪm ˈmeɪnli rɪˈspɑːnsəbəl fɔːr ði ˈɔːrdər ˌeɪ piː ˈaɪz/",
        vi: "Tuần này, mình đã giới thiệu bản thân với team mới và giải thích rằng mình chủ yếu phụ trách các API đơn hàng."
      },
      {
        en: "I've been a backend developer for four years, and right now I'm working on the checkout service.",
        ipa: "/aɪv bɪn ə ˈbækˌɛnd dɪˈvɛləpər fɔːr fɔːr jɪrz, ənd raɪt naʊ aɪm ˈwɜːrkɪŋ ɑːn ðə ˈtʃɛkaʊt ˈsɜːrvɪs/",
        vi: "Mình đã làm lập trình viên backend được bốn năm, và hiện giờ mình đang làm dịch vụ thanh toán."
      },
      {
        en: "When Sarah asked about my background, I told her that I got into coding by building a website for my cousin.",
        ipa: "/wɛn ˈsɛrə æskt əˈbaʊt maɪ ˈbækɡraʊnd, aɪ toʊld hɜːr ðæt aɪ ɡɑːt ˈɪntu ˈkoʊdɪŋ baɪ ˈbɪldɪŋ ə ˈwɛbsaɪt fɔːr maɪ ˈkʌzən/",
        vi: "Khi Sarah hỏi về quá trình của mình, mình kể rằng mình đến với lập trình nhờ làm một trang web cho người anh họ."
      },
      {
        en: "I've used Node.js ever since I moved to a fintech startup, so it's the tool I know best.",
        ipa: "/aɪv juːzd noʊd dʒeɪ ɛs ˈɛvər sɪns aɪ muːvd tu ə ˈfɪntɛk ˈstɑːrtʌp, soʊ ɪts ðə tuːl aɪ noʊ bɛst/",
        vi: "Mình đã dùng Node.js kể từ khi chuyển sang một startup fintech, nên đó là công cụ mình rành nhất."
      },
      {
        en: "At the coffee machine, Mai and I chatted about the rain, and it turned out that it had taken her an hour to get to work too.",
        ipa: "/æt ðə ˈkɔːfi məˈʃiːn, maɪ ənd aɪ ˈtʃætɪd əˈbaʊt ðə reɪn, ənd ɪt tɜːrnd aʊt ðæt ɪt hæd ˈteɪkən hɜːr ən ˈaʊər tu ɡɛt tu wɜːrk tuː/",
        vi: "Ở máy pha cà phê, mình và Mai nói chuyện về cơn mưa, hóa ra cô ấy cũng mất một tiếng mới tới chỗ làm."
      },
      {
        en: "'Anyway, I'd better get back to my desk' is a handy phrase for ending a chat politely.",
        ipa: "/ˈɛniweɪ, aɪd ˈbɛtər ɡɛt bæk tu maɪ dɛsk ɪz ə ˈhændi freɪz fɔːr ˈɛndɪŋ ə tʃæt pəˈlaɪtli/",
        vi: "'Anyway, I'd better get back to my desk' là một câu tiện dụng để kết thúc cuộc trò chuyện một cách lịch sự."
      },
      {
        en: "Over lunch, I found out that one of my teammates is building a side project in his free time.",
        ipa: "/ˈoʊvər lʌntʃ, aɪ faʊnd aʊt ðæt wʌn ʌv maɪ ˈtiːmmeɪts ɪz ˈbɪldɪŋ ə saɪd ˈprɑːdʒɛkt ɪn hɪz friː taɪm/",
        vi: "Trong bữa trưa, mình biết được một bạn trong team đang làm một dự án cá nhân lúc rảnh."
      },
      {
        en: "I asked him, 'How long have you been working on it?', and he happily opened up about his plans.",
        ipa: "/aɪ æskt hɪm, haʊ lɔːŋ hæv ju bɪn ˈwɜːrkɪŋ ɑːn ɪt, ənd hi ˈhæpɪli ˈoʊpənd ʌp əˈbaʊt hɪz plænz/",
        vi: "Mình hỏi bạn ấy: 'Bạn làm nó được bao lâu rồi?', và bạn ấy vui vẻ kể hết về kế hoạch của mình."
      },
      {
        en: "During onboarding, I raised a ticket for staging access and posted my questions in the team channel.",
        ipa: "/ˈdʊrɪŋ ˈɑːnbɔːrdɪŋ, aɪ reɪzd ə ˈtɪkɪt fɔːr ˈsteɪdʒɪŋ ˈæksɛs ənd ˈpoʊstɪd maɪ ˈkwɛstʃənz ɪn ðə tiːm ˈtʃænəl/",
        vi: "Trong thời gian onboarding, mình đã tạo ticket xin quyền vào staging và đăng câu hỏi lên kênh của team."
      },
      {
        en: "I'm still getting familiar with the workflow, but I'm finding my way around the codebase much faster now.",
        ipa: "/aɪm stɪl ˈɡɛtɪŋ fəˈmɪljər wɪð ðə ˈwɜːrkfloʊ, bʌt aɪm ˈfaɪndɪŋ maɪ weɪ əˈraʊnd ðə ˈkoʊdbeɪs mʌtʃ ˈfæstər naʊ/",
        vi: "Mình vẫn đang làm quen với quy trình làm việc, nhưng giờ mình nắm codebase nhanh hơn nhiều rồi."
      }
    ],
    vocabulary: [
      { word: "be responsible for", ipa: "/bi rɪˈspɑːnsəbəl fɔːr/", type: "phrase", meaning: "phụ trách, chịu trách nhiệm (Ngày 22)" },
      { word: "work on", ipa: "/wɜːrk ɑːn/", type: "phrasal verb", meaning: "đang làm (dự án, tính năng) (Ngày 22)" },
      { word: "get used to + V-ing", ipa: "/ɡɛt ˈjuːst tu/", type: "phrase", meaning: "dần quen với (Ngày 22)" },
      { word: "reach out (to)", ipa: "/riːtʃ aʊt tu/", type: "phrasal verb", meaning: "liên hệ (Ngày 22)" },
      { word: "background", ipa: "/ˈbækɡraʊnd/", type: "n", meaning: "lý lịch, quá trình học tập và làm việc (Ngày 23)" },
      { word: "ever since", ipa: "/ˈɛvər sɪns/", type: "adv", meaning: "kể từ đó đến nay (Ngày 23)" },
      { word: "grow into", ipa: "/ɡroʊ ˈɪntu/", type: "phrasal verb", meaning: "phát triển lên (vai trò) (Ngày 23)" },
      { word: "keep the conversation going", ipa: "/kiːp ðə ˌkɑːnvərˈseɪʃən ˈɡoʊɪŋ/", type: "phrase", meaning: "duy trì cuộc trò chuyện (Ngày 24)" },
      { word: "I'd better + V", ipa: "/aɪd ˈbɛtər/", type: "phrase", meaning: "tôi nên (làm gì) thì hơn (Ngày 24)" },
      { word: "side project", ipa: "/saɪd ˈprɑːdʒɛkt/", type: "n", meaning: "dự án cá nhân (Ngày 25)" },
      { word: "follow-up question", ipa: "/ˈfɑːloʊ ʌp ˈkwɛstʃən/", type: "n", meaning: "câu hỏi nối tiếp (Ngày 25)" },
      { word: "open up", ipa: "/ˈoʊpən ʌp/", type: "phrasal verb", meaning: "cởi mở chia sẻ (Ngày 25)" },
      { word: "raise a ticket", ipa: "/reɪz ə ˈtɪkɪt/", type: "phrase", meaning: "tạo yêu cầu hỗ trợ (Ngày 26)" },
      { word: "be blocked by", ipa: "/bi blɑːkt baɪ/", type: "phrase", meaning: "bị kẹt vì (Ngày 26)" },
      { word: "find your way around", ipa: "/faɪnd jʊr weɪ əˈraʊnd/", type: "phrase", meaning: "dần nắm được, quen dần (Ngày 26)" }
    ],
    grammar: [
      {
        sentence: "This week, I introduced myself to my new team and explained that I'm mainly responsible for the order APIs.",
        explain: "<b>Quá khứ đơn</b> (<b>introduced, explained</b>) kể lại việc đã làm. Ôn mẫu <b>I'm mainly responsible for + N</b> (Ngày 22) – giữ <b>hiện tại</b> vì trách nhiệm vẫn đúng đến nay."
      },
      {
        sentence: "I've been a backend developer for four years, and right now I'm working on the checkout service.",
        explain: "Ôn trọng tâm tuần: <b>hiện tại hoàn thành + for</b> (kéo dài đến nay) và <b>hiện tại tiếp diễn + right now</b> (việc đang làm) (Ngày 22)."
      },
      {
        sentence: "When Sarah asked about my background, I told her that I got into coding by building a website for my cousin.",
        explain: "Ôn <b>quá khứ đơn</b> kể chuyện sự nghiệp (Ngày 23). <b>tell + O + that...</b>. <b>by + V-ing</b> = bằng cách. <b>get into + N/V-ing</b> = đến với, bắt đầu thích."
      },
      {
        sentence: "I've used Node.js ever since I moved to a fintech startup, so it's the tool I know best.",
        explain: "Ôn <b>hiện tại hoàn thành + ever since + quá khứ đơn</b> (Ngày 23). <b>the tool (that) I know best</b> = mệnh đề quan hệ lược bỏ <b>that</b>."
      },
      {
        sentence: "At the coffee machine, Mai and I chatted about the rain, and it turned out that it had taken her an hour to get to work too.",
        explain: "Ôn <b>It takes + O + time + to V</b> (Ngày 24) ở thì quá khứ hoàn thành <b>had taken</b> (xảy ra trước lúc nói chuyện). <b>it turned out that</b> = hóa ra là."
      },
      {
        sentence: "'Anyway, I'd better get back to my desk' is a handy phrase for ending a chat politely.",
        explain: "Ôn <b>I'd better + V nguyên mẫu</b> (Ngày 24). Cả câu trích dẫn làm chủ ngữ số ít (<b>is</b>). <b>for + V-ing</b> chỉ công dụng."
      },
      {
        sentence: "Over lunch, I found out that one of my teammates is building a side project in his free time.",
        explain: "<b>find out that...</b> = phát hiện ra. Giữ <b>hiện tại tiếp diễn</b> <b>is building</b> vì dự án vẫn đang diễn ra (Ngày 25). <b>one of + N số nhiều</b> + động từ số ít."
      },
      {
        sentence: "I asked him, 'How long have you been working on it?', and he happily opened up about his plans.",
        explain: "Ôn câu hỏi nối tiếp <b>How long have you been + V-ing?</b> và phrasal verb <b>open up</b> (Ngày 25). Trạng từ <b>happily</b> đứng trước động từ."
      },
      {
        sentence: "During onboarding, I raised a ticket for staging access and posted my questions in the team channel.",
        explain: "<b>During + N</b>. Ôn cụm <b>raise a ticket</b>, <b>access</b>, <b>team channel</b> (Ngày 26). Hai động từ quá khứ đơn song song."
      },
      {
        sentence: "I'm still getting familiar with the workflow, but I'm finding my way around the codebase much faster now.",
        explain: "Ôn <b>hiện tại tiếp diễn</b> cho quá trình đang thay đổi (Ngày 26): <b>still + V-ing</b>, <b>find my way around</b>. <b>much + so sánh hơn</b> để nhấn mạnh."
      }
    ],
    speaking: [
      {
        cues: "introduce / responsible for / working on",
        question: "Can you introduce yourself, including what you're responsible for and what you're working on now?",
        vi: "Bạn có thể giới thiệu bản thân, gồm việc bạn phụ trách và việc bạn đang làm hiện nay không?",
        hint: "Kết hợp <b>I'm mainly responsible for...</b> (hiện tại đơn) và <b>Right now, I'm working on...</b> (hiện tại tiếp diễn) (Ngày 22)."
      },
      {
        cues: "background / got into / ever since",
        question: "How did you get into your field, and what have you been doing since then?",
        vi: "Bạn đến với lĩnh vực của mình như thế nào, và từ đó đến nay bạn đã làm gì?",
        hint: "Dùng <b>quá khứ đơn</b> + <b>I've... ever since...</b> (Ngày 23)."
      },
      {
        cues: "small talk / start / end",
        question: "How do you start and end a short chat with a colleague at the coffee machine?",
        vi: "Bạn bắt đầu và kết thúc một cuộc trò chuyện ngắn với đồng nghiệp ở máy cà phê như thế nào?",
        hint: "Ôn <b>How was your weekend?</b>, câu hỏi đuôi <b>..., isn't it?</b> và <b>Anyway, I'd better...</b> (Ngày 24)."
      },
      {
        cues: "commute / it takes / today",
        question: "How long did it take you to get to work today, and why?",
        vi: "Hôm nay bạn mất bao lâu để đến chỗ làm, và vì sao?",
        hint: "Ôn <b>It took me + time + to V... because of + N</b> (Ngày 24)."
      },
      {
        cues: "colleague / hobby / follow-up",
        question: "Tell me about a colleague's hobby or side project. What follow-up questions did you ask?",
        vi: "Kể về sở thích hoặc dự án cá nhân của một đồng nghiệp. Bạn đã hỏi thêm những câu gì?",
        hint: "Ôn <b>He/She is building/learning...</b> và <b>How long have you been + V-ing?</b> (Ngày 25)."
      },
      {
        cues: "blocked / onboarding / solve",
        question: "Describe a time you were blocked at work. How did you solve it?",
        vi: "Kể về một lần bạn bị kẹt trong công việc. Bạn đã giải quyết như thế nào?",
        hint: "Ôn <b>I was blocked by...</b>, <b>raise a ticket</b>, <b>ask + O + if...</b> (Ngày 26)."
      },
      {
        cues: "this week / most useful phrase / why",
        question: "Which phrase from this week do you think you'll use most often at work, and why?",
        vi: "Bạn nghĩ cụm từ nào trong tuần này bạn sẽ dùng thường xuyên nhất ở chỗ làm, và vì sao?",
        hint: "Dùng <b>I think I'll use... most often because...</b>"
      }
    ]
  },
  {
    date: "2026-12-27",
    topic: "Ôn tập tuần Dev 1: Luyện nói tổng hợp (Dev Week 1 Review 2)",
    sentences: [
      {
        en: "Although I've only been on the team for a week, I'm already working on the checkout service.",
        ipa: "/ɔːlˈðoʊ aɪv ˈoʊnli bɪn ɑːn ðə tiːm fɔːr ə wiːk, aɪm ɔːlˈrɛdi ˈwɜːrkɪŋ ɑːn ðə ˈtʃɛkaʊt ˈsɜːrvɪs/",
        vi: "Mặc dù mới vào team được một tuần, mình đã bắt tay làm dịch vụ thanh toán rồi."
      },
      {
        en: "Because I built payment systems at a fintech startup, I'm now mainly responsible for the payment APIs.",
        ipa: "/bɪˈkɔːz aɪ bɪlt ˈpeɪmənt ˈsɪstəmz æt ə ˈfɪntɛk ˈstɑːrtʌp, aɪm naʊ ˈmeɪnli rɪˈspɑːnsəbəl fɔːr ðə ˈpeɪmənt ˌeɪ piː ˈaɪz/",
        vi: "Vì từng làm hệ thống thanh toán ở một startup fintech, giờ mình chủ yếu phụ trách các API thanh toán."
      },
      {
        en: "Whereas my old company mostly used PHP, my new team works with Node.js and PostgreSQL every day.",
        ipa: "/wɛrˈæz maɪ oʊld ˈkʌmpəni ˈmoʊstli juːzd ˌpiː eɪtʃ ˈpiː, maɪ nuː tiːm wɜːrks wɪð noʊd dʒeɪ ɛs ənd ˈpoʊstɡrɛs ˌkjuː ˈɛl ˈɛvri deɪ/",
        vi: "Trong khi công ty cũ của mình chủ yếu dùng PHP, team mới làm việc với Node.js và PostgreSQL hằng ngày."
      },
      {
        en: "Small talk at the coffee machine is useful because it helps me learn who to ask when I'm stuck.",
        ipa: "/smɔːl tɔːk æt ðə ˈkɔːfi məˈʃiːn ɪz ˈjuːsfəl bɪˈkɔːz ɪt hɛlps mi lɜːrn huː tu æsk wɛn aɪm stʌk/",
        vi: "Nói chuyện phiếm ở máy cà phê rất có ích vì nó giúp mình biết nên hỏi ai khi bị kẹt."
      },
      {
        en: "In addition to chatting about the weather and traffic, we often talk about side projects over lunch.",
        ipa: "/ɪn əˈdɪʃən tu ˈtʃætɪŋ əˈbaʊt ðə ˈwɛðər ənd ˈtræfɪk, wi ˈɔːfən tɔːk əˈbaʊt saɪd ˈprɑːdʒɛkts ˈoʊvər lʌntʃ/",
        vi: "Ngoài chuyện thời tiết và giao thông, tụi mình còn hay nói về dự án cá nhân trong bữa trưa."
      },
      {
        en: "However busy I am, I try to join the team for lunch, so I can get to know everyone better.",
        ipa: "/haʊˈɛvər ˈbɪzi aɪ æm, aɪ traɪ tu dʒɔɪn ðə tiːm fɔːr lʌntʃ, soʊ aɪ kæn ɡɛt tu noʊ ˈɛvriwʌn ˈbɛtər/",
        vi: "Dù bận đến đâu, mình cũng cố đi ăn trưa với team để có thể hiểu mọi người hơn."
      },
      {
        en: "As soon as I got access to the staging database, I started testing the order APIs that I'm responsible for.",
        ipa: "/æz suːn æz aɪ ɡɑːt ˈæksɛs tu ðə ˈsteɪdʒɪŋ ˈdeɪtəbeɪs, aɪ ˈstɑːrtɪd ˈtɛstɪŋ ði ˈɔːrdər ˌeɪ piː ˈaɪz ðæt aɪm rɪˈspɑːnsəbəl fɔːr/",
        vi: "Ngay khi được cấp quyền vào database staging, mình bắt đầu kiểm thử các API đơn hàng mà mình phụ trách."
      },
      {
        en: "No matter how awkward small talk feels at first, it becomes easier when you ask good follow-up questions.",
        ipa: "/noʊ ˈmætər haʊ ˈɔːkwərd smɔːl tɔːk fiːlz æt fɜːrst, ɪt bɪˈkʌmz ˈiːziər wɛn ju æsk ɡʊd ˈfɑːloʊ ʌp ˈkwɛstʃənz/",
        vi: "Dù lúc đầu nói chuyện xã giao có ngượng đến đâu, nó sẽ dễ hơn khi bạn biết hỏi những câu nối tiếp hay."
      },
      {
        en: "Since I can't meet Sarah and Tom at the coffee machine, I start our video calls with a little small talk instead.",
        ipa: "/sɪns aɪ kænt miːt ˈsɛrə ənd tɑːm æt ðə ˈkɔːfi məˈʃiːn, aɪ stɑːrt ˈaʊər ˈvɪdioʊ kɔːlz wɪð ə ˈlɪtəl smɔːl tɔːk ɪnˈstɛd/",
        vi: "Vì không thể gặp Sarah và Tom ở máy cà phê, mình mở đầu các cuộc gọi video bằng vài câu chuyện phiếm thay vào đó."
      },
      {
        en: "Overall, my first week went well because I asked questions early instead of staying blocked for hours.",
        ipa: "/ˌoʊvərˈɔːl, maɪ fɜːrst wiːk wɛnt wɛl bɪˈkɔːz aɪ æskt ˈkwɛstʃənz ˈɜːrli ɪnˈstɛd ʌv ˈsteɪɪŋ blɑːkt fɔːr ˈaʊərz/",
        vi: "Nhìn chung, tuần đầu của mình diễn ra suôn sẻ vì mình hỏi sớm thay vì bị kẹt hàng giờ liền."
      }
    ],
    vocabulary: [
      { word: "although", ipa: "/ɔːlˈðoʊ/", type: "conj", meaning: "mặc dù" },
      { word: "already", ipa: "/ɔːlˈrɛdi/", type: "adv", meaning: "đã ... rồi" },
      { word: "whereas", ipa: "/wɛrˈæz/", type: "conj", meaning: "trong khi (đối lập)" },
      { word: "be stuck", ipa: "/bi stʌk/", type: "phrase", meaning: "bị kẹt, bí" },
      { word: "in addition to + V-ing", ipa: "/ɪn əˈdɪʃən tu/", type: "phrase", meaning: "ngoài việc ... ra" },
      { word: "however + adj", ipa: "/haʊˈɛvər/", type: "adv", meaning: "dù ... đến đâu" },
      { word: "get to know", ipa: "/ɡɛt tu noʊ/", type: "phrase", meaning: "làm quen, tìm hiểu (ai/cái gì)" },
      { word: "as soon as", ipa: "/æz suːn æz/", type: "conj", meaning: "ngay khi" },
      { word: "no matter how", ipa: "/noʊ ˈmætər haʊ/", type: "phrase", meaning: "dù ... thế nào đi nữa" },
      { word: "awkward", ipa: "/ˈɔːkwərd/", type: "adj", meaning: "ngượng ngùng, khó xử" },
      { word: "since (= because)", ipa: "/sɪns/", type: "conj", meaning: "vì, bởi vì" },
      { word: "instead", ipa: "/ɪnˈstɛd/", type: "adv", meaning: "thay vào đó" },
      { word: "overall", ipa: "/ˌoʊvərˈɔːl/", type: "adv", meaning: "nhìn chung, tóm lại" },
      { word: "go well", ipa: "/ɡoʊ wɛl/", type: "phrase", meaning: "diễn ra suôn sẻ" }
    ],
    grammar: [
      {
        sentence: "Although I've only been on the team for a week, I'm already working on the checkout service.",
        explain: "<b>Although + mệnh đề</b> (nhượng bộ). Hiện tại hoàn thành <b>have been + for</b> và <b>hiện tại tiếp diễn</b> với <b>already</b>. Nối Ngày 22 và Ngày 26."
      },
      {
        sentence: "Because I built payment systems at a fintech startup, I'm now mainly responsible for the payment APIs.",
        explain: "<b>Because + quá khứ đơn</b> (lý do trong quá khứ) dẫn đến <b>hiện tại đơn</b> (vai trò hiện nay). Nối Ngày 23 và Ngày 22."
      },
      {
        sentence: "Whereas my old company mostly used PHP, my new team works with Node.js and PostgreSQL every day.",
        explain: "<b>Whereas + mệnh đề</b> = trong khi (so sánh đối lập hai sự việc). Quá khứ đơn (<b>used</b>) đối lập hiện tại đơn (<b>works</b>). Nối Ngày 23 và Ngày 22."
      },
      {
        sentence: "Small talk at the coffee machine is useful because it helps me learn who to ask when I'm stuck.",
        explain: "<b>because</b> chỉ lý do. <b>help + O + V nguyên mẫu</b>; <b>who to ask</b> = <b>từ để hỏi + to V</b>. Nối Ngày 24 và Ngày 26."
      },
      {
        sentence: "In addition to chatting about the weather and traffic, we often talk about side projects over lunch.",
        explain: "<b>In addition to + V-ing</b> (to là giới từ). Nối small talk (Ngày 24) với ăn trưa cùng đồng nghiệp (Ngày 25)."
      },
      {
        sentence: "However busy I am, I try to join the team for lunch, so I can get to know everyone better.",
        explain: "<b>However + adj + S + V</b> = dù ... đến đâu. <b>so (that) + S + can + V</b> chỉ mục đích. Nối Ngày 25 và Ngày 22."
      },
      {
        sentence: "As soon as I got access to the staging database, I started testing the order APIs that I'm responsible for.",
        explain: "<b>As soon as + quá khứ đơn</b> = ngay khi. <b>start + V-ing</b>. Giới từ <b>for</b> đứng cuối mệnh đề quan hệ <b>that I'm responsible for</b>. Nối Ngày 26 và Ngày 22."
      },
      {
        sentence: "No matter how awkward small talk feels at first, it becomes easier when you ask good follow-up questions.",
        explain: "<b>No matter how + adj + S + V</b> = dù ... thế nào. <b>feel/become + adj</b>. Nối Ngày 24 và Ngày 25."
      },
      {
        sentence: "Since I can't meet Sarah and Tom at the coffee machine, I start our video calls with a little small talk instead.",
        explain: "<b>Since + mệnh đề</b> = vì. <b>a little + danh từ không đếm được</b>. Trạng từ <b>instead</b> đứng cuối câu. Nối làm việc khác múi giờ (Ngày 22) với small talk (Ngày 24)."
      },
      {
        sentence: "Overall, my first week went well because I asked questions early instead of staying blocked for hours.",
        explain: "<b>Overall,</b> để tổng kết. <b>go – went well</b> = diễn ra suôn sẻ. <b>instead of + V-ing</b>; <b>stay + adj/V3</b> (<b>staying blocked</b>). Tổng kết cả tuần (Ngày 22–26)."
      }
    ],
    speaking: [
      {
        cues: "although / new / already",
        question: "Although you're new to a team, what can you already contribute?",
        vi: "Dù mới vào team, bạn đã có thể đóng góp được gì?",
        hint: "Kết hợp giới thiệu bản thân (Ngày 22) và onboarding (Ngày 26), dùng <b>Although I've only been... , I'm already + V-ing</b>"
      },
      {
        cues: "because / past job / current role",
        question: "How has your previous job prepared you for what you're responsible for now?",
        vi: "Công việc trước đây đã chuẩn bị cho bạn như thế nào cho vai trò hiện tại?",
        hint: "Kết hợp Ngày 23 và Ngày 22, dùng <b>Because I + quá khứ đơn, I'm now responsible for...</b>"
      },
      {
        cues: "whereas / old company / new team",
        question: "What is different between your old workplace and your current one?",
        vi: "Nơi làm việc cũ và hiện tại của bạn khác nhau ở điểm nào?",
        hint: "Kết hợp Ngày 23 và Ngày 22, dùng <b>Whereas + quá khứ đơn, + hiện tại đơn</b>"
      },
      {
        cues: "small talk / lunch / in addition to",
        question: "Besides the weather and traffic, what do you like to talk about with colleagues during breaks and lunch?",
        vi: "Ngoài thời tiết và giao thông, bạn thích nói chuyện gì với đồng nghiệp lúc giải lao và ăn trưa?",
        hint: "Kết hợp Ngày 24 và Ngày 25, dùng <b>In addition to + V-ing, we often...</b>"
      },
      {
        cues: "however busy / team / connected",
        question: "However busy you are, what do you do to stay connected with your team?",
        vi: "Dù bận đến đâu, bạn làm gì để giữ gắn kết với team?",
        hint: "Kết hợp Ngày 24 và Ngày 25, dùng <b>However busy I am, I try to... so I can...</b>"
      },
      {
        cues: "remote colleagues / small talk / video calls",
        question: "How do you build relationships with colleagues you only meet on video calls?",
        vi: "Bạn xây dựng quan hệ với những đồng nghiệp chỉ gặp qua cuộc gọi video như thế nào?",
        hint: "Kết hợp múi giờ (Ngày 22) và small talk (Ngày 24), dùng <b>Since I can't..., I... instead</b>"
      },
      {
        cues: "no matter how / ask questions / onboarding",
        question: "Why is it important to ask questions early when you join a new team?",
        vi: "Tại sao việc đặt câu hỏi sớm lại quan trọng khi bạn gia nhập một team mới?",
        hint: "Kết hợp Ngày 25 và Ngày 26, dùng <b>No matter how + adj..., ...</b> và <b>instead of + V-ing</b>"
      }
    ]
  },
  {
    date: "2026-12-28",
    topic: "Daily standup cơ bản (Daily Standup Basics)",
    sentences: [
      {
        en: "Our team has a daily standup at 9:30 every morning, and it never lasts more than fifteen minutes.",
        ipa: "/ˈaʊər tiːm hæz ə ˈdeɪli ˈstændʌp æt naɪn ˈθɜːrti ˈɛvri ˈmɔːrnɪŋ, ənd ɪt ˈnɛvər læsts mɔːr ðæn ˌfɪfˈtiːn ˈmɪnɪts/",
        vi: "Nhóm tôi họp standup hằng ngày lúc 9 giờ 30 mỗi sáng, và cuộc họp không bao giờ kéo dài quá mười lăm phút."
      },
      {
        en: "Each person answers three questions: what they did yesterday, what they're doing today, and whether anything is blocking them.",
        ipa: "/iːtʃ ˈpɜːrsən ˈænsərz θriː ˈkwɛstʃənz: wʌt ðeɪ dɪd ˈjɛstərdeɪ, wʌt ðɛr ˈduːɪŋ təˈdeɪ, ənd ˈwɛðər ˈɛniθɪŋ ɪz ˈblɑːkɪŋ ðɛm/",
        vi: "Mỗi người trả lời ba câu hỏi: hôm qua đã làm gì, hôm nay đang làm gì, và có điều gì đang cản trở mình không."
      },
      {
        en: "This morning I said, 'Yesterday I fixed the bug in the checkout API and wrote some unit tests.'",
        ipa: "/ðɪs ˈmɔːrnɪŋ aɪ sɛd, ˈjɛstərdeɪ aɪ fɪkst ðə bʌɡ ɪn ðə ˈtʃɛkaʊt ˌeɪ piː ˈaɪ ənd roʊt sʌm ˈjuːnɪt tɛsts/",
        vi: "Sáng nay tôi nói: 'Hôm qua tôi đã sửa lỗi trong API thanh toán và viết thêm vài unit test.'"
      },
      {
        en: "Then I added, 'Today I'm going to work on the discount code feature.'",
        ipa: "/ðɛn aɪ ˈædɪd, təˈdeɪ aɪm ˈɡoʊɪŋ tu wɜːrk ɑːn ðə ˈdɪskaʊnt koʊd ˈfiːtʃər/",
        vi: "Sau đó tôi nói thêm: 'Hôm nay tôi sẽ làm tính năng mã giảm giá.'"
      },
      {
        en: "I've learned that a good update is short and focuses on results, not on every small detail.",
        ipa: "/aɪv lɜːrnd ðæt ə ɡʊd ˈʌpdeɪt ɪz ʃɔːrt ənd ˈfoʊkəsɪz ɑːn rɪˈzʌlts, nɑːt ɑːn ˈɛvri smɔːl ˈdiːteɪl/",
        vi: "Tôi đã rút ra rằng một bản cập nhật tốt thì ngắn gọn và tập trung vào kết quả, chứ không sa vào từng chi tiết nhỏ."
      },
      {
        en: "If a topic needs a longer discussion, David asks us to take it offline after the standup.",
        ipa: "/ɪf ə ˈtɑːpɪk niːdz ə ˈlɔːŋɡər dɪˈskʌʃən, ˈdeɪvɪd æsks ʌs tu teɪk ɪt ˌɔːfˈlaɪn ˈæftər ðə ˈstændʌp/",
        vi: "Nếu một vấn đề cần thảo luận lâu hơn, David bảo chúng tôi bàn riêng sau buổi standup."
      },
      {
        en: "Last week I talked for five minutes about a database issue, and some people started to lose focus.",
        ipa: "/læst wiːk aɪ tɔːkt fɔːr faɪv ˈmɪnɪts əˈbaʊt ə ˈdeɪtəbeɪs ˈɪʃuː, ənd sʌm ˈpiːpəl ˈstɑːrtɪd tu luːz ˈfoʊkəs/",
        vi: "Tuần trước tôi nói suốt năm phút về một vấn đề cơ sở dữ liệu, và vài người bắt đầu mất tập trung."
      },
      {
        en: "Since then, I've always prepared my update as three bullet points before the call starts.",
        ipa: "/sɪns ðɛn, aɪv ˈɔːlweɪz prɪˈpɛrd maɪ ˈʌpdeɪt æz θriː ˈbʊlɪt pɔɪnts bɪˈfɔːr ðə kɔːl stɑːrts/",
        vi: "Từ đó đến nay, tôi luôn chuẩn bị phần cập nhật thành ba gạch đầu dòng trước khi cuộc gọi bắt đầu."
      },
      {
        en: "When it's my turn, I speak clearly and finish with, 'That's it from me.'",
        ipa: "/wɛn ɪts maɪ tɜːrn, aɪ spiːk ˈklɪrli ənd ˈfɪnɪʃ wɪð, ðæts ɪt frʌm miː/",
        vi: "Khi đến lượt mình, tôi nói rõ ràng và kết thúc bằng câu: 'Phần của tôi chỉ có vậy.'"
      },
      {
        en: "Thanks to these short standups, everyone knows what the others are working on.",
        ipa: "/θæŋks tu ðiːz ʃɔːrt ˈstændʌps, ˈɛvriwʌn noʊz wʌt ði ˈʌðərz ɑːr ˈwɜːrkɪŋ ɑːn/",
        vi: "Nhờ những buổi standup ngắn này, ai cũng biết những người khác đang làm gì."
      }
    ],
    vocabulary: [
      { word: "daily standup", ipa: "/ˈdeɪli ˈstændʌp/", type: "n", meaning: "cuộc họp nhanh hằng ngày (thường đứng, khoảng 15 phút)" },
      { word: "last", ipa: "/læst/", type: "v", meaning: "kéo dài (bao lâu)" },
      { word: "block", ipa: "/blɑːk/", type: "v", meaning: "cản trở, chặn (không làm tiếp được)" },
      { word: "checkout", ipa: "/ˈtʃɛkaʊt/", type: "n", meaning: "bước thanh toán (trong ứng dụng mua sắm)" },
      { word: "unit test", ipa: "/ˈjuːnɪt tɛst/", type: "n", meaning: "kiểm thử đơn vị" },
      { word: "work on", ipa: "/wɜːrk ɑːn/", type: "phrasal verb", meaning: "làm, xử lý (một đầu việc)" },
      { word: "feature", ipa: "/ˈfiːtʃər/", type: "n", meaning: "tính năng" },
      { word: "update", ipa: "/ˈʌpdeɪt/", type: "n", meaning: "phần cập nhật tình hình công việc" },
      { word: "focus on", ipa: "/ˈfoʊkəs ɑːn/", type: "phrasal verb", meaning: "tập trung vào" },
      { word: "detail", ipa: "/ˈdiːteɪl/", type: "n", meaning: "chi tiết" },
      { word: "take it offline", ipa: "/teɪk ɪt ˌɔːfˈlaɪn/", type: "phrase", meaning: "bàn riêng sau (ngoài cuộc họp chung)" },
      { word: "lose focus", ipa: "/luːz ˈfoʊkəs/", type: "phrase", meaning: "mất tập trung" },
      { word: "bullet point", ipa: "/ˈbʊlɪt pɔɪnt/", type: "n", meaning: "gạch đầu dòng, ý chính" },
      { word: "turn", ipa: "/tɜːrn/", type: "n", meaning: "lượt (đến lượt ai)" },
      { word: "That's it from me.", ipa: "/ðæts ɪt frʌm miː/", type: "phrase", meaning: "Phần của tôi chỉ có vậy." }
    ],
    grammar: [
      {
        sentence: "Our team has a daily standup at 9:30 every morning, and it never lasts more than fifteen minutes.",
        explain: "Thì <b>hiện tại đơn</b> (<b>has</b>, <b>lasts</b>) cho thói quen lặp lại, đi với <b>every morning</b>. <b>never</b> đứng trước động từ thường. <b>more than + số lượng</b> = hơn, quá."
      },
      {
        sentence: "Each person answers three questions: what they did yesterday, what they're doing today, and whether anything is blocking them.",
        explain: "<b>Each + danh từ số ít + động từ số ít</b> (<b>answers</b>). Ba mệnh đề danh từ dùng ba thì khác nhau: <b>did</b> (quá khứ đơn – hôm qua), <b>are doing</b> (hiện tại tiếp diễn – hôm nay), <b>whether</b> = liệu có... hay không."
      },
      {
        sentence: "This morning I said, 'Yesterday I fixed the bug in the checkout API and wrote some unit tests.'",
        explain: "<b>Quá khứ đơn</b> đi với mốc thời gian đã kết thúc (<b>yesterday</b>): <b>fixed</b> (có quy tắc), <b>wrote</b> (bất quy tắc: write – wrote – written). Đây là khuôn mẫu chuẩn cho phần \"yesterday\" trong standup: <b>Yesterday I + V-ed...</b>"
      },
      {
        sentence: "Then I added, 'Today I'm going to work on the discount code feature.'",
        explain: "<b>be going to + V</b> nói kế hoạch đã định cho hôm nay. Phrasal verb <b>work on + việc</b> = làm, xử lý. Khuôn mẫu phần \"today\": <b>Today I'm going to / I'm + V-ing...</b>"
      },
      {
        sentence: "I've learned that a good update is short and focuses on results, not on every small detail.",
        explain: "<b>Hiện tại hoàn thành</b> (<b>I've learned</b>) cho kinh nghiệm tích lũy đến bây giờ, không nêu thời điểm cụ thể. <b>focus on A, not on B</b> = tập trung vào A chứ không phải B."
      },
      {
        sentence: "If a topic needs a longer discussion, David asks us to take it offline after the standup.",
        explain: "Câu điều kiện loại 0 (<b>If + hiện tại đơn, hiện tại đơn</b>) cho việc luôn xảy ra. Cấu trúc <b>ask + O + to V</b>. Cụm <b>take it offline</b> = bàn riêng sau."
      },
      {
        sentence: "Last week I talked for five minutes about a database issue, and some people started to lose focus.",
        explain: "<b>Quá khứ đơn</b> (<b>talked</b>, <b>started</b>) với mốc <b>last week</b> – sự việc đã xong, thời điểm rõ ràng. <b>for + khoảng thời gian</b>. <b>start to V</b> = bắt đầu làm gì."
      },
      {
        sentence: "Since then, I've always prepared my update as three bullet points before the call starts.",
        explain: "<b>Since then + hiện tại hoàn thành</b> (<b>I've always prepared</b>): thói quen bắt đầu từ quá khứ và vẫn kéo dài đến nay. So sánh với câu trước: quá khứ đơn cho sự việc đã kết thúc. <b>before + hiện tại đơn</b> (<b>starts</b>)."
      },
      {
        sentence: "When it's my turn, I speak clearly and finish with, 'That's it from me.'",
        explain: "<b>When + hiện tại đơn</b> cho tình huống lặp lại. <b>It's my turn</b> = đến lượt tôi. <b>finish with + câu/cụm</b> = kết thúc bằng..."
      },
      {
        sentence: "Thanks to these short standups, everyone knows what the others are working on.",
        explain: "<b>Thanks to + danh từ</b> = nhờ có. <b>everyone + động từ số ít</b> (<b>knows</b>). Mệnh đề danh từ <b>what the others are working on</b>: giới từ <b>on</b> đứng cuối mệnh đề."
      }
    ],
    speaking: [
      {
        cues: "how long / daily standup / your team",
        question: "How long does your team's daily standup usually last?",
        vi: "Buổi standup hằng ngày của nhóm bạn thường kéo dài bao lâu?",
        hint: "Dùng <b>Our standup is at... and it never lasts more than...</b>"
      },
      {
        cues: "what / do / yesterday",
        question: "What did you do at work yesterday?",
        vi: "Hôm qua bạn đã làm gì ở chỗ làm?",
        hint: "Dùng quá khứ đơn <b>Yesterday I + V-ed... and...</b>"
      },
      {
        cues: "today / going to / work on",
        question: "What are you going to work on today?",
        vi: "Hôm nay bạn sẽ làm việc gì?",
        hint: "Dùng <b>Today I'm going to work on...</b>"
      },
      {
        cues: "good update / short / why",
        question: "Why should a standup update be short?",
        vi: "Tại sao phần cập nhật trong standup nên ngắn gọn?",
        hint: "Dùng <b>A good update focuses on..., not on...</b> và <b>because...</b>"
      },
      {
        cues: "long discussion / standup / what do",
        question: "What should your team do if a topic needs a longer discussion during standup?",
        vi: "Nhóm bạn nên làm gì nếu một vấn đề cần thảo luận lâu hơn trong buổi standup?",
        hint: "Dùng <b>If..., we take it offline after...</b>"
      },
      {
        cues: "since then / changed / give updates",
        question: "Have you changed the way you give updates since you started your current job?",
        vi: "Từ khi bắt đầu công việc hiện tại, bạn có thay đổi cách đưa ra cập nhật không?",
        hint: "Dùng quá khứ đơn cho chuyện cũ, rồi <b>Since then, I've + V3...</b>"
      },
      {
        cues: "end / your update / phrase",
        question: "How do you let others know that you have finished your update?",
        vi: "Bạn cho người khác biết mình đã nói xong phần cập nhật bằng cách nào?",
        hint: "Dùng <b>When it's my turn, I... and finish with '...'</b>"
      }
    ]
  },
  {
    date: "2026-12-29",
    topic: "Báo cáo việc đã làm xong (Reporting What You've Done)",
    sentences: [
      {
        en: "In standup, I always start with the work I've finished since the last meeting.",
        ipa: "/ɪn ˈstændʌp, aɪ ˈɔːlweɪz stɑːrt wɪð ðə wɜːrk aɪv ˈfɪnɪʃt sɪns ðə læst ˈmiːtɪŋ/",
        vi: "Trong buổi standup, tôi luôn bắt đầu bằng những việc mình đã hoàn thành kể từ buổi họp trước."
      },
      {
        en: "Today I said, 'I've finished the refund API, and I've opened a pull request for it.'",
        ipa: "/təˈdeɪ aɪ sɛd, aɪv ˈfɪnɪʃt ðə ˈriːfʌnd ˌeɪ piː ˈaɪ, ənd aɪv ˈoʊpənd ə pʊl rɪˈkwɛst fɔːr ɪt/",
        vi: "Hôm nay tôi nói: 'Tôi đã làm xong API hoàn tiền và đã tạo pull request cho nó.'"
      },
      {
        en: "Tom asked, 'Has David reviewed it yet?' and I answered, 'Not yet, but he's going to look at it this afternoon.'",
        ipa: "/tɑːm æskt, hæz ˈdeɪvɪd rɪˈvjuːd ɪt jɛt? ənd aɪ ˈænsərd, nɑːt jɛt, bʌt hiz ˈɡoʊɪŋ tu lʊk æt ɪt ðɪs ˌæftərˈnuːn/",
        vi: "Tom hỏi: 'David đã review chưa?' và tôi trả lời: 'Chưa, nhưng chiều nay anh ấy sẽ xem.'"
      },
      {
        en: "Yesterday afternoon, Mai tested the order history page and found two small bugs.",
        ipa: "/ˈjɛstərdeɪ ˌæftərˈnuːn, maɪ ˈtɛstɪd ði ˈɔːrdər ˈhɪstəri peɪdʒ ənd faʊnd tuː smɔːl bʌɡz/",
        vi: "Chiều hôm qua, Mai đã kiểm thử trang lịch sử đơn hàng và phát hiện hai lỗi nhỏ."
      },
      {
        en: "I fixed both of them last night, so the ticket is ready for QA again.",
        ipa: "/aɪ fɪkst boʊθ ʌv ðɛm læst naɪt, soʊ ðə ˈtɪkɪt ɪz ˈrɛdi fɔːr ˌkjuː ˈeɪ əˈɡɛn/",
        vi: "Tối qua tôi đã sửa cả hai lỗi, nên ticket đã sẵn sàng để QA kiểm tra lại."
      },
      {
        en: "My pull request for the login rate limit was approved and merged into the main branch on Monday.",
        ipa: "/maɪ pʊl rɪˈkwɛst fɔːr ðə ˈlɔːɡɪn reɪt ˈlɪmɪt wəz əˈpruːvd ənd mɜːrdʒd ˈɪntuː ðə meɪn bræntʃ ɑːn ˈmʌndeɪ/",
        vi: "Pull request giới hạn số lần đăng nhập của tôi đã được duyệt và merge vào nhánh chính hôm thứ Hai."
      },
      {
        en: "We deployed it to the staging server yesterday, and it has been running smoothly since then.",
        ipa: "/wi dɪˈplɔɪd ɪt tu ðə ˈsteɪdʒɪŋ ˈsɜːrvər ˈjɛstərdeɪ, ənd ɪt həz bɪn ˈrʌnɪŋ ˈsmuːðli sɪns ðɛn/",
        vi: "Hôm qua chúng tôi đã deploy nó lên máy chủ staging, và từ đó đến giờ nó chạy rất ổn định."
      },
      {
        en: "However, we haven't deployed it to production yet, because we only release on Thursdays.",
        ipa: "/haʊˈɛvər, wi ˈhævənt dɪˈplɔɪd ɪt tu prəˈdʌkʃən jɛt, bɪˈkɔːz wi ˈoʊnli rɪˈliːs ɑːn ˈθɜːrzdeɪz/",
        vi: "Tuy nhiên, chúng tôi vẫn chưa deploy lên production, vì chúng tôi chỉ phát hành vào thứ Năm."
      },
      {
        en: "When I report progress, I mention the ticket number so that everyone can find it on Jira.",
        ipa: "/wɛn aɪ rɪˈpɔːrt ˈprɑːɡrɛs, aɪ ˈmɛnʃən ðə ˈtɪkɪt ˈnʌmbər soʊ ðæt ˈɛvriwʌn kæn faɪnd ɪt ɑːn ˈdʒɪrə/",
        vi: "Khi báo cáo tiến độ, tôi nêu số ticket để mọi người có thể tìm thấy nó trên Jira."
      },
      {
        en: "Just saying 'It's done' isn't enough; it's better to explain what has changed and what still needs testing.",
        ipa: "/dʒʌst ˈseɪɪŋ ɪts dʌn ˈɪzənt ɪˈnʌf; ɪts ˈbɛtər tu ɪkˈspleɪn wʌt həz tʃeɪndʒd ənd wʌt stɪl niːdz ˈtɛstɪŋ/",
        vi: "Chỉ nói 'Xong rồi' là chưa đủ; tốt hơn nên giải thích điều gì đã thay đổi và phần nào vẫn cần kiểm thử."
      }
    ],
    vocabulary: [
      { word: "pull request", ipa: "/pʊl rɪˈkwɛst/", type: "n", meaning: "yêu cầu gộp code (PR) để người khác review" },
      { word: "refund", ipa: "/ˈriːfʌnd/", type: "n", meaning: "khoản hoàn tiền" },
      { word: "review", ipa: "/rɪˈvjuː/", type: "v", meaning: "xem xét, kiểm tra lại (code)" },
      { word: "look at", ipa: "/lʊk æt/", type: "phrasal verb", meaning: "xem qua, kiểm tra" },
      { word: "ticket", ipa: "/ˈtɪkɪt/", type: "n", meaning: "phiếu công việc (trên Jira...)" },
      { word: "ready for QA", ipa: "/ˈrɛdi fɔːr ˌkjuː ˈeɪ/", type: "phrase", meaning: "sẵn sàng để bộ phận QA kiểm thử" },
      { word: "approve", ipa: "/əˈpruːv/", type: "v", meaning: "phê duyệt, chấp thuận" },
      { word: "merge", ipa: "/mɜːrdʒ/", type: "v", meaning: "gộp (code vào nhánh)" },
      { word: "main branch", ipa: "/meɪn bræntʃ/", type: "n", meaning: "nhánh chính" },
      { word: "deploy", ipa: "/dɪˈplɔɪ/", type: "v", meaning: "triển khai (đưa code lên máy chủ)" },
      { word: "staging server", ipa: "/ˈsteɪdʒɪŋ ˈsɜːrvər/", type: "n", meaning: "máy chủ thử nghiệm trước khi phát hành" },
      { word: "smoothly", ipa: "/ˈsmuːðli/", type: "adv", meaning: "trơn tru, ổn định" },
      { word: "production", ipa: "/prəˈdʌkʃən/", type: "n", meaning: "môi trường chạy thật (người dùng thật)" },
      { word: "release", ipa: "/rɪˈliːs/", type: "v", meaning: "phát hành (phiên bản mới)" },
      { word: "report progress", ipa: "/rɪˈpɔːrt ˈprɑːɡrɛs/", type: "phrase", meaning: "báo cáo tiến độ" }
    ],
    grammar: [
      {
        sentence: "In standup, I always start with the work I've finished since the last meeting.",
        explain: "Mệnh đề quan hệ rút gọn <b>the work (that) I've finished</b>. <b>Hiện tại hoàn thành + since + mốc thời gian</b>: tính từ buổi họp trước đến bây giờ."
      },
      {
        sentence: "Today I said, 'I've finished the refund API, and I've opened a pull request for it.'",
        explain: "<b>Hiện tại hoàn thành</b> (<b>I've finished</b>, <b>I've opened</b>) để báo kết quả có liên quan đến hiện tại mà không cần nêu lúc nào làm. Đây là cách báo cáo việc xong phổ biến nhất trong standup."
      },
      {
        sentence: "Tom asked, 'Has David reviewed it yet?' and I answered, 'Not yet, but he's going to look at it this afternoon.'",
        explain: "Câu hỏi hiện tại hoàn thành <b>Has + S + V3 + yet?</b> = đã... chưa? Trả lời ngắn <b>Not yet</b> = chưa. <b>be going to + V</b> cho kế hoạch sắp tới."
      },
      {
        sentence: "Yesterday afternoon, Mai tested the order history page and found two small bugs.",
        explain: "<b>Quá khứ đơn</b> (<b>tested</b>, <b>found</b>) vì có mốc thời gian cụ thể đã qua (<b>yesterday afternoon</b>). find – found – found là động từ bất quy tắc."
      },
      {
        sentence: "I fixed both of them last night, so the ticket is ready for QA again.",
        explain: "<b>Quá khứ đơn</b> + <b>last night</b>. <b>both of them</b> = cả hai. <b>so</b> nối kết quả ở hiện tại (<b>is ready for</b>)."
      },
      {
        sentence: "My pull request for the login rate limit was approved and merged into the main branch on Monday.",
        explain: "<b>Bị động quá khứ đơn</b> <b>was + V3</b> (<b>was approved and merged</b>) – nhấn mạnh việc được làm, không cần nói ai làm. <b>merge into</b> = gộp vào. Có mốc <b>on Monday</b> nên dùng quá khứ đơn."
      },
      {
        sentence: "We deployed it to the staging server yesterday, and it has been running smoothly since then.",
        explain: "So sánh hai thì: <b>deployed ... yesterday</b> (quá khứ đơn – hành động xong tại một thời điểm) và <b>has been running since then</b> (hiện tại hoàn thành tiếp diễn – trạng thái kéo dài đến bây giờ)."
      },
      {
        sentence: "However, we haven't deployed it to production yet, because we only release on Thursdays.",
        explain: "Phủ định hiện tại hoàn thành <b>haven't + V3 + yet</b> = vẫn chưa. <b>However</b> nối ý trái ngược. <b>on + thứ + s</b> (<b>on Thursdays</b>) = vào mỗi thứ Năm."
      },
      {
        sentence: "When I report progress, I mention the ticket number so that everyone can find it on Jira.",
        explain: "<b>When + hiện tại đơn</b> cho thói quen. <b>so that + S + can + V</b> chỉ mục đích. <b>mention + N</b> (không có giới từ <b>about</b>)."
      },
      {
        sentence: "Just saying 'It's done' isn't enough; it's better to explain what has changed and what still needs testing.",
        explain: "<b>V-ing làm chủ ngữ</b> (<b>Just saying... isn't enough</b>). <b>It's better to + V</b>. <b>need + V-ing</b> mang nghĩa bị động (<b>needs testing</b> = cần được kiểm thử). <b>what has changed</b>: hiện tại hoàn thành trong mệnh đề danh từ."
      }
    ],
    speaking: [
      {
        cues: "finished / since / last meeting",
        question: "What have you finished since your last team meeting?",
        vi: "Bạn đã hoàn thành những gì kể từ buổi họp nhóm gần nhất?",
        hint: "Dùng hiện tại hoàn thành <b>I've finished... and I've...</b>"
      },
      {
        cues: "anyone / reviewed / your work / yet",
        question: "Has anyone reviewed your latest work yet?",
        vi: "Đã có ai review công việc gần nhất của bạn chưa?",
        hint: "Dùng <b>Yes, ... has already reviewed it</b> hoặc <b>Not yet, but... is going to...</b>"
      },
      {
        cues: "bug / found / when / fix",
        question: "Tell me about a bug someone found in your work recently. When did you fix it?",
        vi: "Kể về một lỗi gần đây ai đó phát hiện trong công việc của bạn. Bạn đã sửa nó khi nào?",
        hint: "Dùng quá khứ đơn với mốc thời gian: <b>... found..., and I fixed it last night/yesterday</b>"
      },
      {
        cues: "merge / deploy / difference",
        question: "What's the difference between merging code and deploying it?",
        vi: "Merge code và deploy code khác nhau như thế nào?",
        hint: "Dùng <b>When you merge..., ...; when you deploy..., ...</b>"
      },
      {
        cues: "how often / release / production",
        question: "How often does your team release to production?",
        vi: "Nhóm bạn phát hành lên production bao lâu một lần?",
        hint: "Dùng <b>We only release on... because...</b> và <b>We haven't... yet</b>"
      },
      {
        cues: "report progress / ticket / tool",
        question: "Which tools do you use to track and report your progress?",
        vi: "Bạn dùng công cụ nào để theo dõi và báo cáo tiến độ?",
        hint: "Dùng <b>I mention... so that everyone can...</b>"
      },
      {
        cues: "'It's done' / enough / why not",
        question: "Why isn't 'It's done' a good enough update?",
        vi: "Tại sao câu 'Xong rồi' chưa phải là một bản cập nhật đủ tốt?",
        hint: "Dùng <b>It's better to explain what has changed and what still needs...</b>"
      }
    ]
  },
  {
    date: "2026-12-30",
    topic: "Nói về vướng mắc & phụ thuộc (Talking About Blockers & Dependencies)",
    sentences: [
      {
        en: "Today I'm blocked by the payment team, because their new API isn't ready yet.",
        ipa: "/təˈdeɪ aɪm blɑːkt baɪ ðə ˈpeɪmənt tiːm, bɪˈkɔːz ðɛr nuː ˌeɪ piː ˈaɪ ˈɪzənt ˈrɛdi jɛt/",
        vi: "Hôm nay tôi bị kẹt vì đội thanh toán, do API mới của họ vẫn chưa sẵn sàng."
      },
      {
        en: "I've been waiting on their documentation since Monday, so I can't finish the integration.",
        ipa: "/aɪv bɪn ˈweɪtɪŋ ɑːn ðɛr ˌdɑːkjəmɛnˈteɪʃən sɪns ˈmʌndeɪ, soʊ aɪ kænt ˈfɪnɪʃ ði ˌɪntəˈɡreɪʃən/",
        vi: "Tôi đã chờ tài liệu của họ từ thứ Hai, nên tôi không thể hoàn thành phần tích hợp."
      },
      {
        en: "In standup, I said, 'I need access to the production logs. Could someone grant it to me?'",
        ipa: "/ɪn ˈstændʌp, aɪ sɛd, aɪ niːd ˈæksɛs tu ðə prəˈdʌkʃən lɔːɡz. kʊd ˈsʌmwʌn ɡrænt ɪt tu miː/",
        vi: "Trong buổi standup, tôi nói: 'Tôi cần quyền truy cập log production. Ai có thể cấp quyền cho tôi được không?'"
      },
      {
        en: "David replied that he would ask the DevOps team and get back to me before noon.",
        ipa: "/ˈdeɪvɪd rɪˈplaɪd ðæt hi wʊd æsk ðə ˈdɛvɑːps tiːm ənd ɡɛt bæk tu mi bɪˈfɔːr nuːn/",
        vi: "David trả lời rằng anh ấy sẽ hỏi đội DevOps và phản hồi lại tôi trước buổi trưa."
      },
      {
        en: "In the meantime, I'm working on the parts that don't depend on the new API.",
        ipa: "/ɪn ðə ˈmiːntaɪm, aɪm ˈwɜːrkɪŋ ɑːn ðə pɑːrts ðæt doʊnt dɪˈpɛnd ɑːn ðə nuː ˌeɪ piː ˈaɪ/",
        vi: "Trong lúc chờ, tôi làm những phần không phụ thuộc vào API mới."
      },
      {
        en: "Yesterday Tom was blocked by me, because my new endpoint wasn't on the staging server yet.",
        ipa: "/ˈjɛstərdeɪ tɑːm wəz blɑːkt baɪ miː, bɪˈkɔːz maɪ nuː ˈɛndpɔɪnt ˈwʌzənt ɑːn ðə ˈsteɪdʒɪŋ ˈsɜːrvər jɛt/",
        vi: "Hôm qua Tom lại bị kẹt vì tôi, do endpoint mới của tôi chưa có trên máy chủ staging."
      },
      {
        en: "As soon as I deployed it, I messaged him right away so that he could continue.",
        ipa: "/æz suːn æz aɪ dɪˈplɔɪd ɪt, aɪ ˈmɛsɪdʒd hɪm raɪt əˈweɪ soʊ ðæt hi kʊd kənˈtɪnjuː/",
        vi: "Ngay khi deploy xong, tôi nhắn cho anh ấy liền để anh ấy làm tiếp."
      },
      {
        en: "It's always better to raise a blocker early than to stay silent for days.",
        ipa: "/ɪts ˈɔːlweɪz ˈbɛtər tu reɪz ə ˈblɑːkər ˈɜːrli ðæn tu steɪ ˈsaɪlənt fɔːr deɪz/",
        vi: "Báo vướng mắc sớm luôn tốt hơn là im lặng nhiều ngày."
      },
      {
        en: "If the API isn't ready by Friday, the release might be delayed, so I've already let Sarah know.",
        ipa: "/ɪf ði ˌeɪ piː ˈaɪ ˈɪzənt ˈrɛdi baɪ ˈfraɪdeɪ, ðə rɪˈliːs maɪt bi dɪˈleɪd, soʊ aɪv ɔːlˈrɛdi lɛt ˈsɛrə noʊ/",
        vi: "Nếu đến thứ Sáu API vẫn chưa xong, đợt phát hành có thể bị trễ, nên tôi đã báo trước cho Sarah."
      },
      {
        en: "Just to confirm, I'll follow up with the payment team after this call and update the ticket.",
        ipa: "/dʒʌst tu kənˈfɜːrm, aɪl ˈfɑːloʊ ʌp wɪð ðə ˈpeɪmənt tiːm ˈæftər ðɪs kɔːl ənd ʌpˈdeɪt ðə ˈtɪkɪt/",
        vi: "Xin xác nhận lại, sau cuộc gọi này tôi sẽ liên hệ lại với đội thanh toán và cập nhật ticket."
      }
    ],
    vocabulary: [
      { word: "be blocked by", ipa: "/bi blɑːkt baɪ/", type: "phrase", meaning: "bị kẹt, không làm tiếp được vì (ai/cái gì)" },
      { word: "wait on", ipa: "/weɪt ɑːn/", type: "phrasal verb", meaning: "chờ (ai/cái gì) để làm tiếp" },
      { word: "documentation", ipa: "/ˌdɑːkjəmɛnˈteɪʃən/", type: "n", meaning: "tài liệu kỹ thuật" },
      { word: "integration", ipa: "/ˌɪntəˈɡreɪʃən/", type: "n", meaning: "sự tích hợp (kết nối hai hệ thống)" },
      { word: "access", ipa: "/ˈæksɛs/", type: "n", meaning: "quyền truy cập" },
      { word: "grant", ipa: "/ɡrænt/", type: "v", meaning: "cấp (quyền)" },
      { word: "get back to", ipa: "/ɡɛt bæk tu/", type: "phrasal verb", meaning: "phản hồi lại (ai) sau" },
      { word: "in the meantime", ipa: "/ɪn ðə ˈmiːntaɪm/", type: "phrase", meaning: "trong lúc chờ đợi" },
      { word: "depend on", ipa: "/dɪˈpɛnd ɑːn/", type: "phrasal verb", meaning: "phụ thuộc vào" },
      { word: "endpoint", ipa: "/ˈɛndpɔɪnt/", type: "n", meaning: "điểm cuối API (một URL xử lý yêu cầu)" },
      { word: "raise a blocker", ipa: "/reɪz ə ˈblɑːkər/", type: "phrase", meaning: "nêu ra vướng mắc" },
      { word: "delay", ipa: "/dɪˈleɪ/", type: "v", meaning: "làm chậm trễ, hoãn" },
      { word: "let somebody know", ipa: "/lɛt ˈsʌmbədi noʊ/", type: "phrase", meaning: "báo cho ai biết" },
      { word: "follow up with", ipa: "/ˈfɑːloʊ ʌp wɪð/", type: "phrasal verb", meaning: "liên hệ lại, theo sát (ai) sau đó" },
      { word: "Just to confirm", ipa: "/dʒʌst tu kənˈfɜːrm/", type: "phrase", meaning: "Xin xác nhận lại là..." }
    ],
    grammar: [
      {
        sentence: "Today I'm blocked by the payment team, because their new API isn't ready yet.",
        explain: "Cấu trúc <b>be blocked by + N</b> = bị kẹt vì ai/cái gì – câu báo vướng mắc chuẩn trong standup. <b>isn't ... yet</b> = vẫn chưa."
      },
      {
        sentence: "I've been waiting on their documentation since Monday, so I can't finish the integration.",
        explain: "<b>Hiện tại hoàn thành tiếp diễn</b> <b>have been + V-ing + since + mốc</b>: việc chờ bắt đầu từ thứ Hai và vẫn đang tiếp diễn. <b>wait on</b> = chờ (để làm tiếp). <b>so</b> chỉ kết quả."
      },
      {
        sentence: "In standup, I said, 'I need access to the production logs. Could someone grant it to me?'",
        explain: "<b>need access to + N</b> = cần quyền truy cập vào. Yêu cầu lịch sự <b>Could someone + V...?</b> khi chưa biết ai sẽ giúp. <b>grant + O + to + người</b>."
      },
      {
        sentence: "David replied that he would ask the DevOps team and get back to me before noon.",
        explain: "<b>Câu tường thuật</b>: <b>will</b> lùi thành <b>would</b> sau <b>replied that</b>. Phrasal verb <b>get back to + người</b> = phản hồi lại sau."
      },
      {
        sentence: "In the meantime, I'm working on the parts that don't depend on the new API.",
        explain: "<b>In the meantime</b> = trong lúc chờ. <b>Hiện tại tiếp diễn</b> (<b>I'm working on</b>) cho việc đang làm hiện nay. Mệnh đề quan hệ <b>that don't depend on...</b>."
      },
      {
        sentence: "Yesterday Tom was blocked by me, because my new endpoint wasn't on the staging server yet.",
        explain: "<b>Quá khứ đơn bị động</b> <b>was blocked by</b> vì có mốc <b>yesterday</b>. So sánh với câu 1: <b>I'm blocked</b> (hôm nay) – <b>was blocked</b> (hôm qua, đã xong)."
      },
      {
        sentence: "As soon as I deployed it, I messaged him right away so that he could continue.",
        explain: "<b>As soon as + quá khứ đơn, quá khứ đơn</b> = ngay khi... thì... <b>so that + S + could + V</b> chỉ mục đích trong quá khứ. <b>right away</b> = ngay lập tức."
      },
      {
        sentence: "It's always better to raise a blocker early than to stay silent for days.",
        explain: "So sánh hai hành động: <b>It's better to + V... than to + V...</b>. Cụm <b>raise a blocker</b> = nêu vướng mắc. <b>stay + adj</b> (<b>stay silent</b>)."
      },
      {
        sentence: "If the API isn't ready by Friday, the release might be delayed, so I've already let Sarah know.",
        explain: "Điều kiện loại 1 với <b>might</b> (khả năng): <b>If + hiện tại, might + be + V3</b> (bị động). <b>by + mốc</b> = trước/chậm nhất. <b>I've already + V3</b>: đã làm rồi, kết quả còn liên quan đến hiện tại. <b>let + O + V</b>."
      },
      {
        sentence: "Just to confirm, I'll follow up with the payment team after this call and update the ticket.",
        explain: "Cụm mở đầu <b>Just to confirm,...</b> dùng để chốt lại việc mình sẽ làm. <b>will + V</b> cho lời hứa/cam kết. <b>follow up with + người</b>."
      }
    ],
    speaking: [
      {
        cues: "blocked by / recently / what happened",
        question: "Have you been blocked by someone or something recently? What happened?",
        vi: "Gần đây bạn có bị kẹt vì ai hoặc điều gì không? Chuyện gì đã xảy ra?",
        hint: "Dùng <b>Last week I was blocked by... because...</b> (quá khứ đơn cho chuyện đã xong)"
      },
      {
        cues: "waiting on / how long",
        question: "What are you waiting on right now, and how long have you been waiting?",
        vi: "Hiện giờ bạn đang chờ điều gì, và bạn đã chờ bao lâu rồi?",
        hint: "Dùng <b>I've been waiting on... since/for...</b>"
      },
      {
        cues: "access / ask / politely",
        question: "How would you ask for access to a system you need?",
        vi: "Bạn sẽ xin quyền truy cập vào một hệ thống mình cần như thế nào?",
        hint: "Dùng <b>I need access to... Could someone grant...?</b>"
      },
      {
        cues: "in the meantime / blocked / do",
        question: "What do you do in the meantime when you're blocked?",
        vi: "Trong lúc bị kẹt, bạn làm gì?",
        hint: "Dùng <b>In the meantime, I work on the parts that don't depend on...</b>"
      },
      {
        cues: "raise blocker / early / why",
        question: "Why is it better to raise a blocker early?",
        vi: "Tại sao nêu vướng mắc sớm lại tốt hơn?",
        hint: "Dùng <b>It's better to... than to...</b> và <b>because...</b>"
      },
      {
        cues: "deadline / at risk / who tell",
        question: "If a deadline is at risk, who do you tell, and how?",
        vi: "Nếu một hạn chót có nguy cơ bị trễ, bạn báo cho ai và báo như thế nào?",
        hint: "Dùng <b>If... isn't ready by..., ... might be delayed, so I've already let... know</b>"
      },
      {
        cues: "blocker / solved / after standup",
        question: "How do you make sure a blocker actually gets solved after the standup?",
        vi: "Bạn làm thế nào để đảm bảo vướng mắc thực sự được giải quyết sau buổi standup?",
        hint: "Dùng <b>Just to confirm, I'll follow up with... and...</b>"
      }
    ]
  },
  {
    date: "2026-12-31",
    topic: "Standup qua video call (Remote Standup on Video Calls)",
    sentences: [
      {
        en: "Our standup is fully remote, since Sarah is in Singapore and Tom works from Australia.",
        ipa: "/ˈaʊər ˈstændʌp ɪz ˈfʊli rɪˈmoʊt, sɪns ˈsɛrə ɪz ɪn ˈsɪŋəpɔːr ənd tɑːm wɜːrks frʌm ɔːˈstreɪljə/",
        vi: "Buổi standup của chúng tôi hoàn toàn trực tuyến, vì Sarah ở Singapore còn Tom làm việc từ Úc."
      },
      {
        en: "Because of the time zones, 9:30 in Vietnam is already 1:30 in the afternoon in Sydney.",
        ipa: "/bɪˈkɔːz ʌv ðə taɪm zoʊnz, naɪn ˈθɜːrti ɪn ˌviːɛtˈnɑːm ɪz ɔːlˈrɛdi wʌn ˈθɜːrti ɪn ði ˌæftərˈnuːn ɪn ˈsɪdni/",
        vi: "Do chênh lệch múi giờ, 9 giờ 30 ở Việt Nam thì ở Sydney đã là 1 giờ 30 chiều."
      },
      {
        en: "This morning my internet was unstable, so I asked, 'Can you hear me okay?'",
        ipa: "/ðɪs ˈmɔːrnɪŋ maɪ ˈɪntərnɛt wəz ʌnˈsteɪbəl, soʊ aɪ æskt, kæn ju hɪr mi ˌoʊˈkeɪ/",
        vi: "Sáng nay mạng của tôi chập chờn, nên tôi hỏi: 'Mọi người nghe tôi rõ không?'"
      },
      {
        en: "Mai said, 'You're breaking up a bit, Linh. Could you turn off your camera?'",
        ipa: "/maɪ sɛd, jʊr ˈbreɪkɪŋ ʌp ə bɪt, lɪn. kʊd ju tɜːrn ɔːf jʊr ˈkæmərə/",
        vi: "Mai nói: 'Tiếng của Linh hơi bị ngắt quãng. Linh tắt camera được không?'"
      },
      {
        en: "I turned it off, and after that, my voice was much clearer.",
        ipa: "/aɪ tɜːrnd ɪt ɔːf, ənd ˈæftər ðæt, maɪ vɔɪs wəz mʌtʃ ˈklɪrər/",
        vi: "Tôi tắt camera, và sau đó giọng tôi rõ hơn hẳn."
      },
      {
        en: "Then David started talking, but he was still on mute, so we all said, 'David, you're muted!'",
        ipa: "/ðɛn ˈdeɪvɪd ˈstɑːrtɪd ˈtɔːkɪŋ, bʌt hi wəz stɪl ɑːn mjuːt, soʊ wi ɔːl sɛd, ˈdeɪvɪd, jʊr ˈmjuːtɪd/",
        vi: "Sau đó David bắt đầu nói, nhưng anh ấy vẫn đang tắt mic, nên cả nhóm cùng nói: 'David ơi, anh đang tắt mic!'"
      },
      {
        en: "I've noticed that most people stay muted when they're not speaking to avoid background noise.",
        ipa: "/aɪv ˈnoʊtɪst ðæt moʊst ˈpiːpəl steɪ ˈmjuːtɪd wɛn ðɛr nɑːt ˈspiːkɪŋ tu əˈvɔɪd ˈbækɡraʊnd nɔɪz/",
        vi: "Tôi để ý thấy hầu hết mọi người tắt mic khi không nói để tránh tiếng ồn xung quanh."
      },
      {
        en: "Last week Tom joined late because someone had changed the meeting link, so now we always use the same one.",
        ipa: "/læst wiːk tɑːm dʒɔɪnd leɪt bɪˈkɔːz ˈsʌmwʌn həd tʃeɪndʒd ðə ˈmiːtɪŋ lɪŋk, soʊ naʊ wi ˈɔːlweɪz juːz ðə seɪm wʌn/",
        vi: "Tuần trước Tom vào họp trễ vì ai đó đã đổi đường link cuộc họp, nên giờ chúng tôi luôn dùng một link cố định."
      },
      {
        en: "If the call drops, I rejoin right away and say, 'Sorry, I got disconnected. Where were we?'",
        ipa: "/ɪf ðə kɔːl drɑːps, aɪ riːˈdʒɔɪn raɪt əˈweɪ ənd seɪ, ˈsɑːri, aɪ ɡɑːt ˌdɪskəˈnɛktɪd. wɛr wɜːr wi/",
        vi: "Nếu cuộc gọi bị rớt, tôi vào lại ngay và nói: 'Xin lỗi, tôi bị mất kết nối. Mình đang nói đến đâu rồi nhỉ?'"
      },
      {
        en: "Although video standups can be awkward, they help our team feel connected across three countries.",
        ipa: "/ɔːlˈðoʊ ˈvɪdioʊ ˈstændʌps kæn bi ˈɔːkwərd, ðeɪ hɛlp ˈaʊər tiːm fiːl kəˈnɛktɪd əˈkrɔːs θriː ˈkʌntriz/",
        vi: "Dù standup qua video đôi khi hơi gượng gạo, chúng giúp nhóm chúng tôi cảm thấy gắn kết dù ở ba quốc gia."
      }
    ],
    vocabulary: [
      { word: "remote", ipa: "/rɪˈmoʊt/", type: "adj", meaning: "từ xa, trực tuyến" },
      { word: "time zone", ipa: "/taɪm zoʊn/", type: "n", meaning: "múi giờ" },
      { word: "unstable", ipa: "/ʌnˈsteɪbəl/", type: "adj", meaning: "không ổn định, chập chờn" },
      { word: "Can you hear me okay?", ipa: "/kæn ju hɪr mi ˌoʊˈkeɪ/", type: "phrase", meaning: "Mọi người nghe tôi rõ không?" },
      { word: "break up", ipa: "/breɪk ʌp/", type: "phrasal verb", meaning: "(tiếng) bị ngắt quãng, rè" },
      { word: "turn off", ipa: "/tɜːrn ɔːf/", type: "phrasal verb", meaning: "tắt (camera, mic...)" },
      { word: "on mute", ipa: "/ɑːn mjuːt/", type: "phrase", meaning: "đang tắt mic" },
      { word: "muted", ipa: "/ˈmjuːtɪd/", type: "adj", meaning: "bị tắt tiếng" },
      { word: "background noise", ipa: "/ˈbækɡraʊnd nɔɪz/", type: "n", meaning: "tiếng ồn xung quanh" },
      { word: "meeting link", ipa: "/ˈmiːtɪŋ lɪŋk/", type: "n", meaning: "đường link vào cuộc họp" },
      { word: "drop", ipa: "/drɑːp/", type: "v", meaning: "(cuộc gọi) bị rớt" },
      { word: "rejoin", ipa: "/riːˈdʒɔɪn/", type: "v", meaning: "vào lại (cuộc gọi)" },
      { word: "get disconnected", ipa: "/ɡɛt ˌdɪskəˈnɛktɪd/", type: "phrase", meaning: "bị mất kết nối" },
      { word: "Where were we?", ipa: "/wɛr wɜːr wi/", type: "phrase", meaning: "Mình đang nói đến đâu rồi nhỉ?" },
      { word: "awkward", ipa: "/ˈɔːkwərd/", type: "adj", meaning: "gượng gạo, ngượng ngùng" }
    ],
    grammar: [
      {
        sentence: "Our standup is fully remote, since Sarah is in Singapore and Tom works from Australia.",
        explain: "<b>since</b> ở đây = <b>because</b> (vì), không phải \"kể từ\". <b>work from + nơi chốn</b> = làm việc từ đâu. Hiện tại đơn cho sự thật."
      },
      {
        sentence: "Because of the time zones, 9:30 in Vietnam is already 1:30 in the afternoon in Sydney.",
        explain: "<b>Because of + danh từ</b> (khác <b>because + mệnh đề</b>). <b>already</b> = đã (sớm hơn mong đợi). Cách nói giờ: <b>1:30 in the afternoon</b>."
      },
      {
        sentence: "This morning my internet was unstable, so I asked, 'Can you hear me okay?'",
        explain: "<b>Quá khứ đơn</b> (<b>was</b>, <b>asked</b>) kể lại sự việc sáng nay (đã qua). Câu kiểm tra âm thanh <b>Can you hear me okay?</b>."
      },
      {
        sentence: "Mai said, 'You're breaking up a bit, Linh. Could you turn off your camera?'",
        explain: "<b>Hiện tại tiếp diễn</b> <b>You're breaking up</b> mô tả sự cố đang xảy ra. <b>a bit</b> làm nhẹ câu nói. Yêu cầu lịch sự <b>Could you + V?</b>, phrasal verb <b>turn off</b>."
      },
      {
        sentence: "I turned it off, and after that, my voice was much clearer.",
        explain: "Phrasal verb tách được: <b>turn it off</b> (đại từ phải nằm giữa). So sánh hơn nhấn mạnh <b>much + adj-er</b> (<b>much clearer</b>)."
      },
      {
        sentence: "Then David started talking, but he was still on mute, so we all said, 'David, you're muted!'",
        explain: "Chuỗi <b>quá khứ đơn</b> kể chuyện: <b>started</b>, <b>was</b>, <b>said</b>. <b>start + V-ing</b>. <b>on mute</b> = <b>muted</b> = đang tắt mic."
      },
      {
        sentence: "I've noticed that most people stay muted when they're not speaking to avoid background noise.",
        explain: "<b>Hiện tại hoàn thành</b> <b>I've noticed that...</b> = tôi để ý thấy (qua nhiều lần, đến giờ). <b>stay + adj</b>. <b>to + V</b> chỉ mục đích (<b>to avoid</b>)."
      },
      {
        sentence: "Last week Tom joined late because someone had changed the meeting link, so now we always use the same one.",
        explain: "<b>Quá khứ đơn</b> (<b>joined</b>) với <b>last week</b>; <b>quá khứ hoàn thành</b> <b>had changed</b> cho việc xảy ra trước đó. <b>the same one</b>: <b>one</b> thay cho <b>link</b>."
      },
      {
        sentence: "If the call drops, I rejoin right away and say, 'Sorry, I got disconnected. Where were we?'",
        explain: "Điều kiện loại 0 cho việc luôn làm. <b>get + V3</b> (<b>got disconnected</b>) = bị... <b>Where were we?</b> là câu cố định để quay lại chủ đề."
      },
      {
        sentence: "Although video standups can be awkward, they help our team feel connected across three countries.",
        explain: "<b>Although + mệnh đề</b> = mặc dù. <b>help + O + V nguyên mẫu</b> (<b>help our team feel</b>). <b>across + nơi chốn</b> = trải khắp."
      }
    ],
    speaking: [
      {
        cues: "different time zones / affect / meetings",
        question: "Do you work with people in different time zones? How does it affect your meetings?",
        vi: "Bạn có làm việc với người ở múi giờ khác không? Điều đó ảnh hưởng đến cuộc họp thế nào?",
        hint: "Dùng <b>Because of the time zones, ... is already... in...</b>"
      },
      {
        cues: "bad connection / what / say",
        question: "What do you say when your internet connection is bad during a call?",
        vi: "Bạn nói gì khi mạng kém trong lúc gọi video?",
        hint: "Dùng <b>Can you hear me okay?</b> hoặc <b>I think I'm breaking up...</b>"
      },
      {
        cues: "colleague / on mute / tell",
        question: "How do you politely tell a colleague that they're on mute?",
        vi: "Bạn nhắc đồng nghiệp đang tắt mic một cách lịch sự như thế nào?",
        hint: "Dùng <b>..., I think you're on mute</b> hoặc <b>..., you're muted!</b>"
      },
      {
        cues: "awkward moment / video call / ever",
        question: "What's the most awkward thing that has ever happened to you on a video call?",
        vi: "Chuyện ngượng nhất từng xảy ra với bạn trong một cuộc gọi video là gì?",
        hint: "Kể bằng quá khứ đơn: <b>Once/Last..., I + V-ed..., so...</b>"
      },
      {
        cues: "camera / on or off / prefer",
        question: "Do you prefer to keep your camera on or off during standup? Why?",
        vi: "Bạn thích bật hay tắt camera trong buổi standup? Tại sao?",
        hint: "Dùng <b>I prefer to keep it... because...</b>"
      },
      {
        cues: "call drops / rejoin / say",
        question: "What do you do and say if you get disconnected in the middle of a call?",
        vi: "Bạn làm gì và nói gì nếu bị mất kết nối giữa cuộc gọi?",
        hint: "Dùng <b>If the call drops, I... and say, '...'</b>"
      },
      {
        cues: "although / video standups / remote teams",
        question: "Are video standups useful for remote teams? Why or why not?",
        vi: "Standup qua video có hữu ích cho nhóm làm việc từ xa không? Vì sao?",
        hint: "Dùng <b>Although..., they help + O + V...</b>"
      }
    ]
  },
  {
    date: "2027-01-01",
    topic: "Standup bất đồng bộ trên Slack (Async Standup on Slack)",
    sentences: [
      {
        en: "On Fridays, we don't have a video call; instead, everyone posts a written update in the #standup channel on Slack.",
        ipa: "/ɑːn ˈfraɪdeɪz, wi doʊnt hæv ə ˈvɪdioʊ kɔːl; ɪnˈstɛd, ˈɛvriwʌn poʊsts ə ˈrɪtən ˈʌpdeɪt ɪn ðə ˈstændʌp ˈtʃænəl ɑːn slæk/",
        vi: "Vào các ngày thứ Sáu, chúng tôi không gọi video; thay vào đó, mọi người đăng bản cập nhật bằng chữ vào kênh #standup trên Slack."
      },
      {
        en: "A Slack bot reminds us at 10 a.m. to post our updates before lunch.",
        ipa: "/ə slæk bɑːt rɪˈmaɪndz ʌs æt tɛn ˌeɪ ˈɛm tu poʊst ˈaʊər ˈʌpdeɪts bɪˈfɔːr lʌntʃ/",
        vi: "Một bot Slack nhắc chúng tôi lúc 10 giờ sáng để đăng cập nhật trước giờ ăn trưa."
      },
      {
        en: "Today I wrote, 'Yesterday: fixed the slow search query. Today: adding pagination. Blockers: none.'",
        ipa: "/təˈdeɪ aɪ roʊt, ˈjɛstərdeɪ: fɪkst ðə sloʊ sɜːrtʃ ˈkwɪri. təˈdeɪ: ˈædɪŋ ˌpædʒɪˈneɪʃən. ˈblɑːkərz: nʌn/",
        vi: "Hôm nay tôi viết: 'Hôm qua: đã sửa câu truy vấn tìm kiếm bị chậm. Hôm nay: thêm phân trang. Vướng mắc: không có.'"
      },
      {
        en: "I've also added a link to my pull request so that reviewers can open it directly.",
        ipa: "/aɪv ˈɔːlsoʊ ˈædɪd ə lɪŋk tu maɪ pʊl rɪˈkwɛst soʊ ðæt rɪˈvjuːərz kæn ˈoʊpən ɪt dəˈrɛktli/",
        vi: "Tôi cũng đã gắn link pull request để người review có thể mở trực tiếp."
      },
      {
        en: "When I need help from someone, I tag them, for example, '@Mai, could you test this on staging?'",
        ipa: "/wɛn aɪ niːd hɛlp frʌm ˈsʌmwʌn, aɪ tæɡ ðɛm, fɔːr ɪɡˈzæmpəl, æt maɪ, kʊd ju tɛst ðɪs ɑːn ˈsteɪdʒɪŋ/",
        vi: "Khi cần ai đó giúp, tôi tag họ, ví dụ: '@Mai, chị test giúp phần này trên staging được không?'"
      },
      {
        en: "Mai replied in the thread instead of the main channel, which kept the conversation tidy.",
        ipa: "/maɪ rɪˈplaɪd ɪn ðə θrɛd ɪnˈstɛd ʌv ðə meɪn ˈtʃænəl, wɪtʃ kɛpt ðə ˌkɑːnvərˈseɪʃən ˈtaɪdi/",
        vi: "Mai trả lời trong thread thay vì ở kênh chính, nhờ vậy cuộc trao đổi gọn gàng hơn."
      },
      {
        en: "Sarah has reacted with a thumbs-up emoji, which means she has read my update.",
        ipa: "/ˈsɛrə həz riˈæktɪd wɪð ə ˈθʌmz ʌp ɪˈmoʊdʒi, wɪtʃ miːnz ʃi həz rɛd maɪ ˈʌpdeɪt/",
        vi: "Sarah đã thả emoji ngón tay cái, nghĩa là chị ấy đã đọc cập nhật của tôi."
      },
      {
        en: "On our team, the eyes emoji means 'I'm looking into it', and a green check mark means it's done.",
        ipa: "/ɑːn ˈaʊər tiːm, ði aɪz ɪˈmoʊdʒi miːnz aɪm ˈlʊkɪŋ ˈɪntuː ɪt, ənd ə ɡriːn tʃɛk mɑːrk miːnz ɪts dʌn/",
        vi: "Trong nhóm tôi, emoji đôi mắt nghĩa là 'Tôi đang xem xét', còn dấu tích xanh nghĩa là đã xong."
      },
      {
        en: "Async updates work well for us because Tom can read them later in his own time zone.",
        ipa: "/ˈeɪsɪŋk ˈʌpdeɪts wɜːrk wɛl fɔːr ʌs bɪˈkɔːz tɑːm kæn riːd ðɛm ˈleɪtər ɪn hɪz oʊn taɪm zoʊn/",
        vi: "Cập nhật bất đồng bộ rất hợp với chúng tôi vì Tom có thể đọc sau theo múi giờ của anh ấy."
      },
      {
        en: "Writing these updates has helped me improve my English, since I can check my grammar before I hit 'Send'.",
        ipa: "/ˈraɪtɪŋ ðiːz ˈʌpdeɪts həz hɛlpt mi ɪmˈpruːv maɪ ˈɪŋɡlɪʃ, sɪns aɪ kæn tʃɛk maɪ ˈɡræmər bɪˈfɔːr aɪ hɪt sɛnd/",
        vi: "Viết những bản cập nhật này đã giúp tôi cải thiện tiếng Anh, vì tôi có thể kiểm tra ngữ pháp trước khi bấm 'Gửi'."
      }
    ],
    vocabulary: [
      { word: "written update", ipa: "/ˈrɪtən ˈʌpdeɪt/", type: "n", meaning: "bản cập nhật bằng văn bản" },
      { word: "channel", ipa: "/ˈtʃænəl/", type: "n", meaning: "kênh (trên Slack)" },
      { word: "post", ipa: "/poʊst/", type: "v", meaning: "đăng (tin nhắn, bài)" },
      { word: "remind", ipa: "/rɪˈmaɪnd/", type: "v", meaning: "nhắc nhở" },
      { word: "search query", ipa: "/sɜːrtʃ ˈkwɪri/", type: "n", meaning: "câu truy vấn tìm kiếm" },
      { word: "pagination", ipa: "/ˌpædʒɪˈneɪʃən/", type: "n", meaning: "phân trang" },
      { word: "reviewer", ipa: "/rɪˈvjuːər/", type: "n", meaning: "người review (code)" },
      { word: "tag", ipa: "/tæɡ/", type: "v", meaning: "gắn tên, nhắc tên (@ai đó)" },
      { word: "thread", ipa: "/θrɛd/", type: "n", meaning: "chuỗi trả lời (thread) dưới một tin nhắn" },
      { word: "tidy", ipa: "/ˈtaɪdi/", type: "adj", meaning: "gọn gàng" },
      { word: "react", ipa: "/riˈækt/", type: "v", meaning: "thả biểu tượng cảm xúc (react)" },
      { word: "thumbs-up", ipa: "/ˈθʌmz ʌp/", type: "n", meaning: "biểu tượng ngón tay cái (đồng ý, đã xem)" },
      { word: "look into", ipa: "/lʊk ˈɪntuː/", type: "phrasal verb", meaning: "xem xét, tìm hiểu (vấn đề)" },
      { word: "check mark", ipa: "/tʃɛk mɑːrk/", type: "n", meaning: "dấu tích ✓" },
      { word: "async", ipa: "/ˈeɪsɪŋk/", type: "adj", meaning: "bất đồng bộ (không cần cùng lúc)" }
    ],
    grammar: [
      {
        sentence: "On Fridays, we don't have a video call; instead, everyone posts a written update in the #standup channel on Slack.",
        explain: "Hiện tại đơn cho lịch cố định (<b>On Fridays</b>). <b>instead</b> (trạng từ) = thay vào đó, thường đứng đầu mệnh đề sau dấu chấm phẩy."
      },
      {
        sentence: "A Slack bot reminds us at 10 a.m. to post our updates before lunch.",
        explain: "Cấu trúc <b>remind + O + to V</b> = nhắc ai làm gì. <b>at + giờ</b>, <b>before + danh từ</b>."
      },
      {
        sentence: "Today I wrote, 'Yesterday: fixed the slow search query. Today: adding pagination. Blockers: none.'",
        explain: "Văn phong cập nhật viết tắt: bỏ chủ ngữ, giữ <b>V-ed</b> cho việc đã làm (<b>fixed</b> – quá khứ đơn) và <b>V-ing</b> cho việc đang làm (<b>adding</b>). <b>none</b> = không có."
      },
      {
        sentence: "I've also added a link to my pull request so that reviewers can open it directly.",
        explain: "<b>Hiện tại hoàn thành</b> <b>I've added</b>: việc vừa làm, kết quả có ngay (link đang ở đó). <b>so that + S + can + V</b> chỉ mục đích."
      },
      {
        sentence: "When I need help from someone, I tag them, for example, '@Mai, could you test this on staging?'",
        explain: "<b>them</b> dùng cho một người không rõ giới tính (<b>someone ... them</b>). Mẫu nhờ vả trên Slack: <b>@Tên, could you + V...?</b>"
      },
      {
        sentence: "Mai replied in the thread instead of the main channel, which kept the conversation tidy.",
        explain: "<b>instead of + N/V-ing</b> = thay vì. <b>, which...</b> thay cho cả mệnh đề phía trước. <b>keep + O + adj</b> (<b>kept the conversation tidy</b>)."
      },
      {
        sentence: "Sarah has reacted with a thumbs-up emoji, which means she has read my update.",
        explain: "<b>Hiện tại hoàn thành</b> (<b>has reacted</b>, <b>has read</b>) vì không nêu thời điểm và kết quả quan trọng ở hiện tại. read – read – read (V3 phát âm /rɛd/)."
      },
      {
        sentence: "On our team, the eyes emoji means 'I'm looking into it', and a green check mark means it's done.",
        explain: "<b>mean + mệnh đề/câu trích</b> = có nghĩa là. Phrasal verb <b>look into</b> = xem xét. <b>it's done</b> = đã xong (<b>be + V3</b>)."
      },
      {
        sentence: "Async updates work well for us because Tom can read them later in his own time zone.",
        explain: "<b>work well for + người</b> = phù hợp với ai. <b>because + mệnh đề</b>. <b>one's own + N</b> (<b>his own time zone</b>) = của riêng mình."
      },
      {
        sentence: "Writing these updates has helped me improve my English, since I can check my grammar before I hit 'Send'.",
        explain: "<b>V-ing làm chủ ngữ</b> + động từ số ít (<b>Writing... has helped</b>). <b>Hiện tại hoàn thành</b> cho kết quả tích lũy đến nay. <b>help + O + V</b>. <b>since</b> = vì."
      }
    ],
    speaking: [
      {
        cues: "written update / video call / prefer",
        question: "Do you prefer giving updates in writing or on a video call? Why?",
        vi: "Bạn thích cập nhật công việc bằng văn bản hay qua cuộc gọi video hơn? Vì sao?",
        hint: "Dùng <b>I prefer + V-ing... because...</b>"
      },
      {
        cues: "short Slack update / yesterday / today / blockers",
        question: "How would you write a short Slack update about your work right now?",
        vi: "Bạn sẽ viết một cập nhật ngắn trên Slack về công việc hiện tại như thế nào?",
        hint: "Dùng mẫu <b>Yesterday: + V-ed... Today: + V-ing... Blockers:...</b>"
      },
      {
        cues: "ask / specific person / group chat",
        question: "How do you ask a specific person for help in a group chat?",
        vi: "Bạn nhờ một người cụ thể giúp đỡ trong nhóm chat như thế nào?",
        hint: "Dùng <b>I tag them: '@..., could you...?'</b>"
      },
      {
        cues: "reply / thread / why",
        question: "Why is it a good idea to reply in a thread instead of the main channel?",
        vi: "Tại sao trả lời trong thread thay vì kênh chính lại là ý hay?",
        hint: "Dùng <b>..., which keeps the conversation...</b>"
      },
      {
        cues: "emoji reactions / mean / your team",
        question: "Which emoji reactions does your team use, and what do they mean?",
        vi: "Nhóm bạn dùng những emoji nào để react, và chúng có nghĩa gì?",
        hint: "Dùng <b>The ... emoji means '...'</b>"
      },
      {
        cues: "async updates / international team / benefit",
        question: "What are the benefits of async updates for an international team?",
        vi: "Cập nhật bất đồng bộ có lợi ích gì cho một nhóm quốc tế?",
        hint: "Dùng <b>... work well because... can... in their own time zone</b>"
      },
      {
        cues: "writing at work / helped / English",
        question: "How has writing at work helped your English?",
        vi: "Việc viết lách trong công việc đã giúp tiếng Anh của bạn như thế nào?",
        hint: "Dùng <b>Writing... has helped me + V... since...</b>"
      }
    ]
  },
  {
    date: "2027-01-02",
    topic: "Ôn tập tuần Dev 2: Từ vựng & Ngữ pháp (Dev Week 2 Review 1)",
    sentences: [
      {
        en: "This week, I've learned how to give a clear daily update in English, both on video calls and on Slack.",
        ipa: "/ðɪs wiːk, aɪv lɜːrnd haʊ tu ɡɪv ə klɪr ˈdeɪli ˈʌpdeɪt ɪn ˈɪŋɡlɪʃ, boʊθ ɑːn ˈvɪdioʊ kɔːlz ənd ɑːn slæk/",
        vi: "Tuần này, tôi đã học cách đưa ra bản cập nhật hằng ngày rõ ràng bằng tiếng Anh, cả qua video call lẫn trên Slack."
      },
      {
        en: "A standup update has three parts: what I did yesterday, what I'm doing today, and what's blocking me.",
        ipa: "/ə ˈstændʌp ˈʌpdeɪt hæz θriː pɑːrts: wʌt aɪ dɪd ˈjɛstərdeɪ, wʌt aɪm ˈduːɪŋ təˈdeɪ, ənd wʌts ˈblɑːkɪŋ mi/",
        vi: "Một bản cập nhật standup gồm ba phần: hôm qua tôi đã làm gì, hôm nay tôi làm gì, và điều gì đang cản trở tôi."
      },
      {
        en: "I use the past simple with a finished time, as in 'Yesterday I fixed the search bug.'",
        ipa: "/aɪ juːz ðə pæst ˈsɪmpəl wɪð ə ˈfɪnɪʃt taɪm, æz ɪn ˈjɛstərdeɪ aɪ fɪkst ðə sɜːrtʃ bʌɡ/",
        vi: "Tôi dùng thì quá khứ đơn với mốc thời gian đã kết thúc, như trong câu 'Hôm qua tôi đã sửa lỗi tìm kiếm.'"
      },
      {
        en: "However, I use the present perfect when the exact time isn't important, as in 'I've merged the refund API.'",
        ipa: "/haʊˈɛvər, aɪ juːz ðə ˈprɛzənt ˈpɜːrfɪkt wɛn ði ɪɡˈzækt taɪm ˈɪzənt ɪmˈpɔːrtənt, æz ɪn aɪv mɜːrdʒd ðə ˈriːfʌnd ˌeɪ piː ˈaɪ/",
        vi: "Tuy nhiên, tôi dùng thì hiện tại hoàn thành khi thời điểm cụ thể không quan trọng, như trong câu 'Tôi đã merge API hoàn tiền.'"
      },
      {
        en: "To report progress, I now use verbs like 'finish', 'review', 'merge', and 'deploy'.",
        ipa: "/tu rɪˈpɔːrt ˈprɑːɡrɛs, aɪ naʊ juːz vɜːrbz laɪk ˈfɪnɪʃ, rɪˈvjuː, mɜːrdʒ, ənd dɪˈplɔɪ/",
        vi: "Để báo cáo tiến độ, giờ tôi dùng các động từ như 'finish', 'review', 'merge' và 'deploy'."
      },
      {
        en: "When I'm stuck, I say 'I'm blocked by...' or 'I've been waiting on... since Monday.'",
        ipa: "/wɛn aɪm stʌk, aɪ seɪ aɪm blɑːkt baɪ... ɔːr aɪv bɪn ˈweɪtɪŋ ɑːn... sɪns ˈmʌndeɪ/",
        vi: "Khi bị kẹt, tôi nói 'Tôi bị kẹt vì...' hoặc 'Tôi đã chờ... từ thứ Hai.'"
      },
      {
        en: "I also know how to ask for access politely: 'Could someone grant me access to the logs?'",
        ipa: "/aɪ ˈɔːlsoʊ noʊ haʊ tu æsk fɔːr ˈæksɛs pəˈlaɪtli: kʊd ˈsʌmwʌn ɡrænt mi ˈæksɛs tu ðə lɔːɡz/",
        vi: "Tôi cũng biết cách xin quyền truy cập một cách lịch sự: 'Ai có thể cấp cho tôi quyền xem log được không?'"
      },
      {
        en: "On video calls, phrases like 'You're on mute' and 'You're breaking up' are really handy.",
        ipa: "/ɑːn ˈvɪdioʊ kɔːlz, ˈfreɪzɪz laɪk jʊr ɑːn mjuːt ənd jʊr ˈbreɪkɪŋ ʌp ɑːr ˈrɪli ˈhændi/",
        vi: "Trong các cuộc gọi video, những câu như 'Bạn đang tắt mic' và 'Tiếng bạn bị ngắt quãng' rất hữu dụng."
      },
      {
        en: "On Slack, I reply in threads and tag the right person, so nothing gets lost.",
        ipa: "/ɑːn slæk, aɪ rɪˈplaɪ ɪn θrɛdz ənd tæɡ ðə raɪt ˈpɜːrsən, soʊ ˈnʌθɪŋ ɡɛts lɔːst/",
        vi: "Trên Slack, tôi trả lời trong thread và tag đúng người, nên không có gì bị trôi mất."
      },
      {
        en: "Next week, I'll keep my updates short and take long discussions offline.",
        ipa: "/nɛkst wiːk, aɪl kiːp maɪ ˈʌpdeɪts ʃɔːrt ənd teɪk lɔːŋ dɪˈskʌʃənz ˌɔːfˈlaɪn/",
        vi: "Tuần tới, tôi sẽ giữ phần cập nhật ngắn gọn và đem những cuộc thảo luận dài ra bàn riêng."
      }
    ],
    vocabulary: [
      { word: "daily standup", ipa: "/ˈdeɪli ˈstændʌp/", type: "n", meaning: "cuộc họp nhanh hằng ngày (Ngày 29)" },
      { word: "take it offline", ipa: "/teɪk ɪt ˌɔːfˈlaɪn/", type: "phrase", meaning: "bàn riêng sau (Ngày 29)" },
      { word: "bullet point", ipa: "/ˈbʊlɪt pɔɪnt/", type: "n", meaning: "gạch đầu dòng, ý chính (Ngày 29)" },
      { word: "pull request", ipa: "/pʊl rɪˈkwɛst/", type: "n", meaning: "yêu cầu gộp code (Ngày 30)" },
      { word: "merge", ipa: "/mɜːrdʒ/", type: "v", meaning: "gộp code vào nhánh (Ngày 30)" },
      { word: "deploy", ipa: "/dɪˈplɔɪ/", type: "v", meaning: "triển khai lên máy chủ (Ngày 30)" },
      { word: "staging server", ipa: "/ˈsteɪdʒɪŋ ˈsɜːrvər/", type: "n", meaning: "máy chủ thử nghiệm (Ngày 30)" },
      { word: "be blocked by", ipa: "/bi blɑːkt baɪ/", type: "phrase", meaning: "bị kẹt vì (Ngày 31)" },
      { word: "wait on", ipa: "/weɪt ɑːn/", type: "phrasal verb", meaning: "chờ (ai/cái gì) để làm tiếp (Ngày 31)" },
      { word: "grant access", ipa: "/ɡrænt ˈæksɛs/", type: "phrase", meaning: "cấp quyền truy cập (Ngày 31)" },
      { word: "follow up with", ipa: "/ˈfɑːloʊ ʌp wɪð/", type: "phrasal verb", meaning: "liên hệ lại, theo sát (Ngày 31)" },
      { word: "on mute", ipa: "/ɑːn mjuːt/", type: "phrase", meaning: "đang tắt mic (Ngày 32)" },
      { word: "break up", ipa: "/breɪk ʌp/", type: "phrasal verb", meaning: "(tiếng) bị ngắt quãng (Ngày 32)" },
      { word: "thread", ipa: "/θrɛd/", type: "n", meaning: "chuỗi trả lời dưới tin nhắn (Ngày 33)" },
      { word: "tag", ipa: "/tæɡ/", type: "v", meaning: "gắn tên, nhắc tên @ai đó (Ngày 33)" }
    ],
    grammar: [
      {
        sentence: "This week, I've learned how to give a clear daily update in English, both on video calls and on Slack.",
        explain: "<b>Hiện tại hoàn thành</b> với <b>this week</b> (khoảng thời gian chưa kết thúc). <b>how to + V</b> = cách làm gì. <b>both A and B</b> = cả A lẫn B."
      },
      {
        sentence: "A standup update has three parts: what I did yesterday, what I'm doing today, and what's blocking me.",
        explain: "Ôn khung standup (Ngày 29): ba mệnh đề danh từ với ba thì – <b>did</b> (quá khứ đơn), <b>am doing</b> (hiện tại tiếp diễn), <b>is blocking</b>."
      },
      {
        sentence: "I use the past simple with a finished time, as in 'Yesterday I fixed the search bug.'",
        explain: "Quy tắc trọng tâm tuần: <b>quá khứ đơn</b> đi với mốc thời gian đã kết thúc (<b>yesterday, last week, on Monday</b>) (Ngày 29, 33). <b>as in + ví dụ</b> = như trong."
      },
      {
        sentence: "However, I use the present perfect when the exact time isn't important, as in 'I've merged the refund API.'",
        explain: "<b>Hiện tại hoàn thành</b> (<b>have + V3</b>) khi chỉ quan tâm kết quả, không nêu thời điểm (Ngày 30). <b>However</b> nối ý đối lập với câu trước."
      },
      {
        sentence: "To report progress, I now use verbs like 'finish', 'review', 'merge', and 'deploy'.",
        explain: "<b>To + V</b> đứng đầu câu chỉ mục đích. Ôn nhóm động từ báo cáo tiến độ (Ngày 30); nhớ dạng V3: <b>finished, reviewed, merged, deployed</b>."
      },
      {
        sentence: "When I'm stuck, I say 'I'm blocked by...' or 'I've been waiting on... since Monday.'",
        explain: "Ôn <b>be blocked by + N</b> và <b>have been + V-ing + since</b> (Ngày 31). <b>be stuck</b> = bị kẹt."
      },
      {
        sentence: "I also know how to ask for access politely: 'Could someone grant me access to the logs?'",
        explain: "Ôn <b>Could someone + V...?</b> và <b>grant + O + access to + N</b> (Ngày 31). <b>ask for + N</b> = xin, yêu cầu cái gì."
      },
      {
        sentence: "On video calls, phrases like 'You're on mute' and 'You're breaking up' are really handy.",
        explain: "Ôn <b>on mute</b> và hiện tại tiếp diễn <b>You're breaking up</b> cho sự cố đang xảy ra (Ngày 32). <b>like + ví dụ</b> để liệt kê."
      },
      {
        sentence: "On Slack, I reply in threads and tag the right person, so nothing gets lost.",
        explain: "Ôn <b>reply in threads</b>, <b>tag + người</b> (Ngày 33). <b>get + V3</b> (<b>gets lost</b>) = bị... (bị động với get). <b>so</b> chỉ kết quả."
      },
      {
        sentence: "Next week, I'll keep my updates short and take long discussions offline.",
        explain: "<b>will + V</b> cho quyết tâm/dự định. <b>keep + O + adj</b> (<b>keep my updates short</b>). Ôn <b>take ... offline</b> (Ngày 29)."
      }
    ],
    speaking: [
      {
        cues: "three parts / standup update / example",
        question: "What are the three parts of a standup update? Can you give your own example?",
        vi: "Ba phần của một bản cập nhật standup là gì? Bạn có thể đưa ra ví dụ của riêng mình không?",
        hint: "Dùng <b>Yesterday I + V-ed..., today I'm + V-ing..., and I'm blocked by / no blockers</b> (Ngày 29)."
      },
      {
        cues: "'I fixed' / 'I've fixed' / difference",
        question: "When do you say 'I fixed it' and when do you say 'I've fixed it'?",
        vi: "Khi nào bạn nói 'I fixed it' và khi nào nói 'I've fixed it'?",
        hint: "Dùng <b>I use the past simple when...; I use the present perfect when...</b> (Ngày 29, 30)."
      },
      {
        cues: "finished / this week / yesterday",
        question: "What have you finished this week, and what did you do yesterday?",
        vi: "Tuần này bạn đã hoàn thành những gì, và hôm qua bạn đã làm gì?",
        hint: "Dùng <b>I've finished...</b> rồi <b>Yesterday I + V-ed...</b> (Ngày 30)."
      },
      {
        cues: "blocking you / waiting on / since",
        question: "Is anything blocking you at the moment? What are you waiting on?",
        vi: "Hiện tại có điều gì đang cản trở bạn không? Bạn đang chờ điều gì?",
        hint: "Dùng <b>I'm blocked by...</b> / <b>I've been waiting on... since...</b> (Ngày 31)."
      },
      {
        cues: "colleague's voice / cutting out / say",
        question: "What would you say if a colleague's voice kept cutting out during a call?",
        vi: "Bạn sẽ nói gì nếu giọng đồng nghiệp liên tục bị ngắt trong cuộc gọi?",
        hint: "Dùng <b>You're breaking up a bit. Could you...?</b> (Ngày 32)."
      },
      {
        cues: "Slack / right person / see message",
        question: "How do you make sure the right person sees your message on Slack?",
        vi: "Bạn làm thế nào để đảm bảo đúng người đọc được tin nhắn của bạn trên Slack?",
        hint: "Dùng <b>I tag... and reply in the thread, so...</b> (Ngày 33)."
      },
      {
        cues: "most useful phrase / this week / why",
        question: "Which standup phrase from this week will you use most often, and why?",
        vi: "Câu nói standup nào trong tuần này bạn sẽ dùng thường xuyên nhất, và vì sao?",
        hint: "Dùng <b>I think '...' will be the most useful because...</b>"
      }
    ]
  },
  {
    date: "2027-01-03",
    topic: "Ôn tập tuần Dev 2: Luyện nói tổng hợp (Dev Week 2 Review 2)",
    sentences: [
      {
        en: "Although our standup only lasts fifteen minutes, it's the best place to spot blockers early.",
        ipa: "/ɔːlˈðoʊ ˈaʊər ˈstændʌp ˈoʊnli læsts ˌfɪfˈtiːn ˈmɪnɪts, ɪts ðə bɛst pleɪs tu spɑːt ˈblɑːkərz ˈɜːrli/",
        vi: "Mặc dù buổi standup chỉ kéo dài mười lăm phút, đó là nơi tốt nhất để phát hiện sớm các vướng mắc."
      },
      {
        en: "As soon as I've merged a pull request, I mention it in standup so that Mai can start testing.",
        ipa: "/æz suːn æz aɪv mɜːrdʒd ə pʊl rɪˈkwɛst, aɪ ˈmɛnʃən ɪt ɪn ˈstændʌp soʊ ðæt maɪ kæn stɑːrt ˈtɛstɪŋ/",
        vi: "Ngay khi merge xong một pull request, tôi nhắc đến nó trong standup để Mai có thể bắt đầu kiểm thử."
      },
      {
        en: "I was blocked by the payment API yesterday, so I posted it in a Slack thread and tagged David right away.",
        ipa: "/aɪ wəz blɑːkt baɪ ðə ˈpeɪmənt ˌeɪ piː ˈaɪ ˈjɛstərdeɪ, soʊ aɪ ˈpoʊstɪd ɪt ɪn ə slæk θrɛd ənd tæɡd ˈdeɪvɪd raɪt əˈweɪ/",
        vi: "Hôm qua tôi bị kẹt vì API thanh toán, nên tôi đăng ngay vào một thread trên Slack và tag David."
      },
      {
        en: "Because Tom is four hours ahead of us, he sometimes reads our Slack updates instead of joining the call.",
        ipa: "/bɪˈkɔːz tɑːm ɪz fɔːr ˈaʊərz əˈhɛd ʌv ʌs, hi ˈsʌmtaɪmz riːdz ˈaʊər slæk ˈʌpdeɪts ɪnˈstɛd ʌv ˈdʒɔɪnɪŋ ðə kɔːl/",
        vi: "Vì Tom đi trước chúng tôi bốn tiếng, đôi khi anh ấy đọc cập nhật trên Slack thay vì vào cuộc gọi."
      },
      {
        en: "No matter how unstable my connection is, I always give my update, even if I have to type it in the chat.",
        ipa: "/noʊ ˈmætər haʊ ʌnˈsteɪbəl maɪ kəˈnɛkʃən ɪz, aɪ ˈɔːlweɪz ɡɪv maɪ ˈʌpdeɪt, ˈiːvən ɪf aɪ hæv tu taɪp ɪt ɪn ðə tʃæt/",
        vi: "Dù mạng có chập chờn đến đâu, tôi vẫn luôn báo cáo phần của mình, kể cả khi phải gõ vào khung chat."
      },
      {
        en: "Whereas video standups are good for quick questions, Slack updates are better for sharing links and details.",
        ipa: "/wɛrˈæz ˈvɪdioʊ ˈstændʌps ɑːr ɡʊd fɔːr kwɪk ˈkwɛstʃənz, slæk ˈʌpdeɪts ɑːr ˈbɛtər fɔːr ˈʃɛrɪŋ lɪŋks ənd ˈdiːteɪlz/",
        vi: "Trong khi standup qua video phù hợp cho câu hỏi nhanh, thì cập nhật trên Slack tốt hơn cho việc chia sẻ link và chi tiết."
      },
      {
        en: "In addition to saying what I've finished, I mention whether it has been deployed to staging yet.",
        ipa: "/ɪn əˈdɪʃən tu ˈseɪɪŋ wʌt aɪv ˈfɪnɪʃt, aɪ ˈmɛnʃən ˈwɛðər ɪt həz bɪn dɪˈplɔɪd tu ˈsteɪdʒɪŋ jɛt/",
        vi: "Ngoài việc nói mình đã làm xong gì, tôi còn nêu rõ nó đã được deploy lên staging hay chưa."
      },
      {
        en: "If I need access to something, I ask in standup and then follow up in a Slack thread so it doesn't get forgotten.",
        ipa: "/ɪf aɪ niːd ˈæksɛs tu ˈsʌmθɪŋ, aɪ æsk ɪn ˈstændʌp ənd ðɛn ˈfɑːloʊ ʌp ɪn ə slæk θrɛd soʊ ɪt ˈdʌzənt ɡɛt fərˈɡɑːtən/",
        vi: "Nếu cần quyền truy cập thứ gì, tôi hỏi trong standup rồi nhắc lại trong một thread Slack để việc đó không bị quên."
      },
      {
        en: "Since I started preparing my updates in bullet points, I haven't run over time once.",
        ipa: "/sɪns aɪ ˈstɑːrtɪd prɪˈpɛrɪŋ maɪ ˈʌpdeɪts ɪn ˈbʊlɪt pɔɪnts, aɪ ˈhævənt rʌn ˈoʊvər taɪm wʌns/",
        vi: "Từ khi bắt đầu chuẩn bị phần cập nhật theo gạch đầu dòng, tôi chưa lần nào nói quá giờ."
      },
      {
        en: "No matter what happens during the day, I want my team to know what I've done, what I'm doing, and what I need from them.",
        ipa: "/noʊ ˈmætər wʌt ˈhæpənz ˈdʊrɪŋ ðə deɪ, aɪ wɑːnt maɪ tiːm tu noʊ wʌt aɪv dʌn, wʌt aɪm ˈduːɪŋ, ənd wʌt aɪ niːd frʌm ðɛm/",
        vi: "Dù trong ngày có chuyện gì xảy ra, tôi muốn nhóm biết tôi đã làm gì, đang làm gì và cần gì ở họ."
      }
    ],
    vocabulary: [
      { word: "although", ipa: "/ɔːlˈðoʊ/", type: "conj", meaning: "mặc dù (nối Ngày 29 & 31)" },
      { word: "spot", ipa: "/spɑːt/", type: "v", meaning: "phát hiện, nhận ra" },
      { word: "as soon as", ipa: "/æz suːn æz/", type: "conj", meaning: "ngay khi (nối Ngày 30 & 29)" },
      { word: "ahead of", ipa: "/əˈhɛd ʌv/", type: "prep", meaning: "đi trước, sớm hơn (múi giờ – Ngày 32)" },
      { word: "instead of", ipa: "/ɪnˈstɛd ʌv/", type: "prep", meaning: "thay vì (Ngày 33)" },
      { word: "no matter how", ipa: "/noʊ ˈmætər haʊ/", type: "phrase", meaning: "dù... đến đâu" },
      { word: "even if", ipa: "/ˈiːvən ɪf/", type: "conj", meaning: "kể cả khi, ngay cả nếu" },
      { word: "connection", ipa: "/kəˈnɛkʃən/", type: "n", meaning: "kết nối mạng (Ngày 32)" },
      { word: "whereas", ipa: "/wɛrˈæz/", type: "conj", meaning: "trong khi (so sánh đối lập – nối Ngày 32 & 33)" },
      { word: "in addition to", ipa: "/ɪn əˈdɪʃən tu/", type: "phrase", meaning: "ngoài... ra, bên cạnh" },
      { word: "get forgotten", ipa: "/ɡɛt fərˈɡɑːtən/", type: "phrase", meaning: "bị lãng quên" },
      { word: "run over time", ipa: "/rʌn ˈoʊvər taɪm/", type: "phrase", meaning: "kéo dài quá giờ (Ngày 29)" },
      { word: "no matter what", ipa: "/noʊ ˈmætər wʌt/", type: "phrase", meaning: "dù có chuyện gì" }
    ],
    grammar: [
      {
        sentence: "Although our standup only lasts fifteen minutes, it's the best place to spot blockers early.",
        explain: "<b>Although + mệnh đề, mệnh đề</b> = mặc dù... nhưng (không dùng thêm <b>but</b>). <b>the best place to + V</b>. Kết hợp standup (Ngày 29) và vướng mắc (Ngày 31)."
      },
      {
        sentence: "As soon as I've merged a pull request, I mention it in standup so that Mai can start testing.",
        explain: "<b>As soon as + hiện tại hoàn thành</b> nhấn mạnh việc phải xong trước. <b>so that + S + can + V</b>. Kết hợp Ngày 30 và Ngày 29."
      },
      {
        sentence: "I was blocked by the payment API yesterday, so I posted it in a Slack thread and tagged David right away.",
        explain: "Chuỗi <b>quá khứ đơn</b> với <b>yesterday</b>: <b>was blocked</b>, <b>posted</b>, <b>tagged</b> (nhân đôi phụ âm: tag → tagged). <b>so</b> chỉ kết quả. Kết hợp Ngày 31 và Ngày 33."
      },
      {
        sentence: "Because Tom is four hours ahead of us, he sometimes reads our Slack updates instead of joining the call.",
        explain: "<b>Because + mệnh đề</b> chỉ lý do. <b>be + khoảng thời gian + ahead of</b> = sớm hơn. <b>instead of + V-ing</b>. Kết hợp Ngày 32 và Ngày 33."
      },
      {
        sentence: "No matter how unstable my connection is, I always give my update, even if I have to type it in the chat.",
        explain: "<b>No matter how + adj + S + be</b> = dù... đến đâu. <b>even if</b> = kể cả khi. <b>have to + V</b> = phải. Kết hợp Ngày 32 và Ngày 29."
      },
      {
        sentence: "Whereas video standups are good for quick questions, Slack updates are better for sharing links and details.",
        explain: "<b>Whereas</b> so sánh hai điều đối lập. <b>be good/better for + N/V-ing</b>. Kết hợp Ngày 32 và Ngày 33."
      },
      {
        sentence: "In addition to saying what I've finished, I mention whether it has been deployed to staging yet.",
        explain: "<b>In addition to + V-ing</b> (<b>to</b> là giới từ). <b>Bị động hiện tại hoàn thành</b> <b>has been + V3</b> (<b>has been deployed</b>). <b>whether</b> = liệu. Kết hợp Ngày 30 và Ngày 29."
      },
      {
        sentence: "If I need access to something, I ask in standup and then follow up in a Slack thread so it doesn't get forgotten.",
        explain: "Điều kiện loại 0 cho thói quen. <b>so</b> = <b>so that</b> (để). <b>get + V3</b> (<b>get forgotten</b>) = bị... Kết hợp Ngày 31 và Ngày 33."
      },
      {
        sentence: "Since I started preparing my updates in bullet points, I haven't run over time once.",
        explain: "Cấu trúc trọng tâm tuần: <b>Since + quá khứ đơn, hiện tại hoàn thành</b> – mốc bắt đầu dùng quá khứ đơn, kết quả đến nay dùng hiện tại hoàn thành. <b>not ... once</b> = chưa một lần nào. Ôn Ngày 29."
      },
      {
        sentence: "No matter what happens during the day, I want my team to know what I've done, what I'm doing, and what I need from them.",
        explain: "<b>No matter what + S + V</b> = dù có chuyện gì. <b>want + O + to V</b>. Ba mệnh đề danh từ: <b>what I've done</b> (hiện tại hoàn thành), <b>what I'm doing</b>, <b>what I need</b> – tóm tắt khung standup cả tuần."
      }
    ],
    speaking: [
      {
        cues: "although / short standup / blockers",
        question: "Although standups are short, why are they so useful for finding blockers?",
        vi: "Dù standup rất ngắn, tại sao nó lại hữu ích cho việc phát hiện vướng mắc?",
        hint: "Kết hợp Ngày 29 và Ngày 31, dùng <b>Although..., it's the best place to...</b>"
      },
      {
        cues: "as soon as / merged / tell team",
        question: "What do you do as soon as you've merged or deployed something?",
        vi: "Bạn làm gì ngay khi vừa merge hoặc deploy một thứ gì đó?",
        hint: "Kết hợp Ngày 30 và Ngày 33, dùng <b>As soon as I've + V3..., I... so that...</b>"
      },
      {
        cues: "whereas / video standup / Slack update",
        question: "Compare video standups with Slack updates. Which works better for your team?",
        vi: "Hãy so sánh standup qua video với cập nhật trên Slack. Cách nào hợp với nhóm bạn hơn?",
        hint: "Kết hợp Ngày 32 và Ngày 33, dùng <b>Whereas..., ...</b>"
      },
      {
        cues: "time zones / because / share updates",
        question: "How do time zones affect the way your team shares updates?",
        vi: "Múi giờ ảnh hưởng thế nào đến cách nhóm bạn chia sẻ cập nhật?",
        hint: "Kết hợp Ngày 32 và Ngày 33, dùng <b>Because... is ... hours ahead of us, ... instead of + V-ing</b>"
      },
      {
        cues: "no matter how / bad connection / update",
        question: "If your connection is terrible on standup day, how would you still share your update?",
        vi: "Nếu hôm họp standup mạng của bạn rất tệ, bạn vẫn chia sẻ cập nhật bằng cách nào?",
        hint: "Kết hợp Ngày 32 và Ngày 29, dùng <b>No matter how..., I always... even if...</b>"
      },
      {
        cues: "blocked / standup + Slack / get help",
        question: "When you're blocked, how do you use both the standup and Slack to get help?",
        vi: "Khi bị kẹt, bạn tận dụng cả standup lẫn Slack để nhờ trợ giúp như thế nào?",
        hint: "Kết hợp Ngày 31 và Ngày 33, dùng <b>If I..., I ask in standup and then follow up in... so...</b>"
      },
      {
        cues: "since / started / your updates / changed",
        question: "How have your standup updates changed since you started learning these phrases?",
        vi: "Phần cập nhật standup của bạn đã thay đổi thế nào kể từ khi bạn học những mẫu câu này?",
        hint: "Dùng <b>Since I started + V-ing..., I've / I haven't + V3...</b> và nối ít nhất hai chủ đề trong tuần (Ngày 29–33)."
      }
    ]
  },
  {
    date: "2027-01-04",
    topic: "Cập nhật tiến độ cho PM (Giving a Progress Update to Your PM)",
    sentences: [
      {
        en: "Hi Sarah, here's a quick update on the checkout API: it's about 70% done.",
        ipa: "/haɪ ˈsɛrə, hɪrz ə kwɪk ˈʌpdeɪt ɑːn ðə ˈtʃɛkaʊt ˌeɪ piː ˈaɪ: ɪts əˈbaʊt ˈsɛvənti pərˈsɛnt dʌn/",
        vi: "Chào Sarah, mình cập nhật nhanh về API thanh toán nhé: đã xong khoảng 70% rồi."
      },
      {
        en: "I've finished the database changes, and now I'm working on the payment validation.",
        ipa: "/aɪv ˈfɪnɪʃt ðə ˈdeɪtəbeɪs ˈtʃeɪndʒɪz, ənd naʊ aɪm ˈwɜːrkɪŋ ɑːn ðə ˈpeɪmənt ˌvæləˈdeɪʃən/",
        vi: "Mình đã làm xong phần thay đổi database, và giờ đang làm phần kiểm tra dữ liệu thanh toán."
      },
      {
        en: "The remaining part is mostly testing, so it should be ready by Thursday afternoon.",
        ipa: "/ðə rɪˈmeɪnɪŋ pɑːrt ɪz ˈmoʊstli ˈtɛstɪŋ, soʊ ɪt ʃʊd bi ˈrɛdi baɪ ˈθɜːrzdeɪ ˌæftərˈnuːn/",
        vi: "Phần còn lại chủ yếu là test, nên chắc là sẽ xong trước chiều thứ Năm."
      },
      {
        en: "I'm going to pair with Tom tomorrow to connect the new endpoint to the frontend.",
        ipa: "/aɪm ˈɡoʊɪŋ tu pɛr wɪð tɑːm təˈmɑːroʊ tu kəˈnɛkt ðə nuː ˈɛndpɔɪnt tu ðə ˈfrʌntɛnd/",
        vi: "Ngày mai mình sẽ làm cặp với Tom để nối endpoint mới vào frontend."
      },
      {
        en: "If the code review goes smoothly, we'll be able to merge it before the end of the sprint.",
        ipa: "/ɪf ðə koʊd rɪˈvjuː ɡoʊz ˈsmuːðli, wil bi ˈeɪbəl tu mɜːrdʒ ɪt bɪˈfɔːr ði ɛnd ʌv ðə sprɪnt/",
        vi: "Nếu review code suôn sẻ, tụi mình sẽ merge được trước khi hết sprint."
      },
      {
        en: "So far, everything is on schedule, but the third-party shipping API is still a bit of an unknown.",
        ipa: "/soʊ fɑːr, ˈɛvriθɪŋ ɪz ɑːn ˈskɛdʒuːl, bʌt ðə ˌθɜːrd ˈpɑːrti ˈʃɪpɪŋ ˌeɪ piː ˈaɪ ɪz stɪl ə bɪt ʌv ən ʌnˈnoʊn/",
        vi: "Đến giờ mọi thứ vẫn đúng tiến độ, nhưng API vận chuyển của bên thứ ba vẫn còn hơi khó đoán."
      },
      {
        en: "I'll let you know right away if anything changes, so you won't be caught off guard.",
        ipa: "/aɪl lɛt ju noʊ raɪt əˈweɪ ɪf ˈɛniθɪŋ ˈtʃeɪndʒɪz, soʊ ju woʊnt bi kɔːt ɔːf ɡɑːrd/",
        vi: "Có gì thay đổi mình sẽ báo ngay, để bạn không bị bất ngờ."
      },
      {
        en: "To be honest, I underestimated the refund logic, which took longer than I expected.",
        ipa: "/tu bi ˈɑːnɪst, aɪ ˌʌndərˈɛstɪmeɪtɪd ðə ˈriːfʌnd ˈlɑːdʒɪk, wɪtʃ tʊk ˈlɔːŋɡər ðæn aɪ ɪkˈspɛktɪd/",
        vi: "Thật lòng mà nói, mình đã đánh giá thấp phần xử lý hoàn tiền, nó tốn thời gian hơn mình nghĩ."
      },
      {
        en: "I'm fairly confident about the estimate, but I'd rather give you a realistic date than an optimistic one.",
        ipa: "/aɪm ˈfɛrli ˈkɑːnfɪdənt əˈbaʊt ði ˈɛstɪmət, bʌt aɪd ˈræðər ɡɪv ju ə ˌriːəˈlɪstɪk deɪt ðæn ən ˌɑːptɪˈmɪstɪk wʌn/",
        vi: "Mình khá chắc về con số ước tính, nhưng mình muốn đưa bạn một mốc thời gian thực tế hơn là một mốc lạc quan."
      },
      {
        en: "By the time we meet on Friday, I will have deployed it to the staging environment.",
        ipa: "/baɪ ðə taɪm wi miːt ɑːn ˈfraɪdeɪ, aɪ wɪl hæv dɪˈplɔɪd ɪt tu ðə ˈsteɪdʒɪŋ ɪnˈvaɪrənmənt/",
        vi: "Trước lúc mình họp vào thứ Sáu, mình sẽ đã deploy nó lên môi trường staging rồi."
      }
    ],
    vocabulary: [
      { word: "progress update", ipa: "/ˈprɑːɡrɛs ˈʌpdeɪt/", type: "n", meaning: "bản cập nhật tiến độ" },
      { word: "be about X% done", ipa: "/bi əˈbaʊt pərˈsɛnt dʌn/", type: "phrase", meaning: "đã xong khoảng X%" },
      { word: "remaining", ipa: "/rɪˈmeɪnɪŋ/", type: "adj", meaning: "còn lại" },
      { word: "be ready by", ipa: "/bi ˈrɛdi baɪ/", type: "phrase", meaning: "xong/sẵn sàng trước (mốc thời gian)" },
      { word: "pair with", ipa: "/pɛr wɪð/", type: "phrasal verb", meaning: "làm cặp với (pair programming)" },
      { word: "endpoint", ipa: "/ˈɛndpɔɪnt/", type: "n", meaning: "điểm cuối API, đường dẫn API" },
      { word: "merge", ipa: "/mɜːrdʒ/", type: "v", meaning: "gộp code (vào nhánh chính)" },
      { word: "so far", ipa: "/soʊ fɑːr/", type: "phrase", meaning: "cho đến giờ" },
      { word: "on schedule", ipa: "/ɑːn ˈskɛdʒuːl/", type: "phrase", meaning: "đúng tiến độ" },
      { word: "caught off guard", ipa: "/kɔːt ɔːf ɡɑːrd/", type: "phrase", meaning: "bị bất ngờ, không kịp trở tay" },
      { word: "underestimate", ipa: "/ˌʌndərˈɛstɪmeɪt/", type: "v", meaning: "đánh giá thấp, ước lượng thiếu" },
      { word: "estimate", ipa: "/ˈɛstɪmət/", type: "n", meaning: "con số ước tính (thời gian, công sức)" },
      { word: "realistic", ipa: "/ˌriːəˈlɪstɪk/", type: "adj", meaning: "thực tế" },
      { word: "staging environment", ipa: "/ˈsteɪdʒɪŋ ɪnˈvaɪrənmənt/", type: "n", meaning: "môi trường thử nghiệm trước khi lên production" }
    ],
    grammar: [
      {
        sentence: "Hi Sarah, here's a quick update on the checkout API: it's about 70% done.",
        explain: "Mở đầu cập nhật bằng <b>Here's a quick update on + N</b>. <b>It's about + X% + done</b> là cách nói mức độ hoàn thành gần đúng, rất hay dùng khi báo tiến độ."
      },
      {
        sentence: "I've finished the database changes, and now I'm working on the payment validation.",
        explain: "<b>Hiện tại hoàn thành</b> (<b>I've finished</b>) cho phần việc đã xong, kết hợp <b>hiện tại tiếp diễn</b> (<b>I'm working on</b>) cho việc đang làm. Đây là khung chuẩn của một bản cập nhật."
      },
      {
        sentence: "The remaining part is mostly testing, so it should be ready by Thursday afternoon.",
        explain: "<b>should + V</b> diễn tả dự đoán khá chắc chắn (khoảng 80–90%), an toàn hơn <b>will</b>. <b>by + thời điểm</b> = trước/chậm nhất là."
      },
      {
        sentence: "I'm going to pair with Tom tomorrow to connect the new endpoint to the frontend.",
        explain: "<b>be going to + V</b> cho kế hoạch đã quyết định từ trước. <b>to + V</b> (<b>to connect</b>) chỉ mục đích. <b>connect A to B</b>."
      },
      {
        sentence: "If the code review goes smoothly, we'll be able to merge it before the end of the sprint.",
        explain: "Câu điều kiện loại 1 <b>If + hiện tại đơn, will + V</b>. <b>will be able to + V</b> là tương lai của <b>can</b> (vì không nói <b>will can</b>)."
      },
      {
        sentence: "So far, everything is on schedule, but the third-party shipping API is still a bit of an unknown.",
        explain: "<b>So far</b> = cho đến giờ, thường đi đầu câu cập nhật. <b>a bit of an unknown</b> là cách nói giảm nhẹ một điều chưa chắc chắn."
      },
      {
        sentence: "I'll let you know right away if anything changes, so you won't be caught off guard.",
        explain: "<b>I'll + V</b> cho lời hứa/cam kết. <b>let + O + know</b> = báo cho ai biết. <b>won't be + V3</b> là bị động ở tương lai."
      },
      {
        sentence: "To be honest, I underestimated the refund logic, which took longer than I expected.",
        explain: "<b>To be honest,</b> mở đầu lời thừa nhận. Mệnh đề quan hệ không xác định <b>, which...</b> bổ sung ý. So sánh <b>longer than I expected</b> = lâu hơn dự kiến."
      },
      {
        sentence: "I'm fairly confident about the estimate, but I'd rather give you a realistic date than an optimistic one.",
        explain: "<b>fairly confident</b> thể hiện mức độ chắc chắn vừa phải. <b>would rather + V + than + ...</b> = thà ... còn hơn. <b>one</b> thay cho danh từ <b>date</b>."
      },
      {
        sentence: "By the time we meet on Friday, I will have deployed it to the staging environment.",
        explain: "<b>Tương lai hoàn thành</b> <b>will have + V3</b> cho việc sẽ xong trước một mốc tương lai. Sau <b>By the time</b> dùng <b>hiện tại đơn</b> (<b>we meet</b>), không dùng <b>will</b>."
      }
    ],
    speaking: [
      {
        cues: "current task / percent / done",
        question: "What are you working on right now, and how much of it is done?",
        vi: "Hiện bạn đang làm việc gì, và đã xong được bao nhiêu phần?",
        hint: "Dùng <b>I'm working on... It's about X% done.</b>"
      },
      {
        cues: "finished / still / remaining",
        question: "Give your manager a quick update: what have you finished, and what is still remaining?",
        vi: "Hãy cập nhật nhanh cho quản lý: bạn đã xong những gì và còn lại những gì?",
        hint: "Dùng <b>I've finished... and now I'm...</b> và <b>The remaining part is...</b>"
      },
      {
        cues: "ready by / deadline / confident",
        question: "When will your current task be ready, and how sure are you about that date?",
        vi: "Khi nào công việc hiện tại của bạn xong, và bạn chắc chắn về mốc đó đến mức nào?",
        hint: "Dùng <b>It should be ready by...</b> và <b>I'm fairly confident...</b>"
      },
      {
        cues: "plan / tomorrow / going to",
        question: "What are you going to do tomorrow to move your task forward?",
        vi: "Ngày mai bạn định làm gì để đẩy công việc tiến lên?",
        hint: "Dùng <b>I'm going to + V... to + V</b>"
      },
      {
        cues: "underestimate / took longer / why",
        question: "Tell me about a task that took longer than you expected. What happened?",
        vi: "Kể về một việc từng tốn thời gian hơn bạn dự kiến. Chuyện gì đã xảy ra?",
        hint: "Dùng <b>To be honest, I underestimated..., which took longer than I expected</b>"
      },
      {
        cues: "realistic / optimistic / estimate",
        question: "Do you prefer to give realistic or optimistic estimates to your PM? Why?",
        vi: "Bạn thích đưa ước tính thực tế hay lạc quan cho PM? Tại sao?",
        hint: "Dùng <b>I'd rather + V... than...</b>"
      },
      {
        cues: "by the time / Friday / will have",
        question: "What will you have finished by the end of this week?",
        vi: "Đến cuối tuần này bạn sẽ hoàn thành được những gì?",
        hint: "Dùng <b>By the time / By Friday, I will have + V3...</b>"
      }
    ]
  },
  {
    date: "2027-01-05",
    topic: "Trạng thái ticket trên Jira (Explaining Ticket Status in Jira)",
    sentences: [
      {
        en: "This ticket is still in progress because I'm waiting for the final API spec from David.",
        ipa: "/ðɪs ˈtɪkɪt ɪz stɪl ɪn ˈprɑːɡrɛs bɪˈkɔːz aɪm ˈweɪtɪŋ fɔːr ðə ˈfaɪnəl ˌeɪ piː ˈaɪ spɛk frʌm ˈdeɪvɪd/",
        vi: "Ticket này vẫn đang làm dở vì mình đang chờ bản đặc tả API cuối cùng từ David."
      },
      {
        en: "I moved the login bug to 'In Review' this morning, so it should be merged by the end of the day.",
        ipa: "/aɪ muːvd ðə ˈlɔːɡɪn bʌɡ tu ɪn rɪˈvjuː ðɪs ˈmɔːrnɪŋ, soʊ ɪt ʃʊd bi mɜːrdʒd baɪ ði ɛnd ʌv ðə deɪ/",
        vi: "Sáng nay mình đã chuyển bug đăng nhập sang 'In Review', nên chắc cuối ngày sẽ được merge."
      },
      {
        en: "Mai reopened the ticket because the fix didn't work on older Android phones.",
        ipa: "/maɪ riˈoʊpənd ðə ˈtɪkɪt bɪˈkɔːz ðə fɪks ˈdɪdənt wɜːrk ɑːn ˈoʊldər ˈændrɔɪd foʊnz/",
        vi: "Mai đã mở lại ticket vì bản sửa lỗi không chạy được trên các điện thoại Android đời cũ."
      },
      {
        en: "Could you assign this ticket to me? I'm going to start on it after lunch.",
        ipa: "/kʊd ju əˈsaɪn ðɪs ˈtɪkɪt tu mi? aɪm ˈɡoʊɪŋ tu stɑːrt ɑːn ɪt ˈæftər lʌntʃ/",
        vi: "Bạn giao ticket này cho mình được không? Sau bữa trưa mình sẽ bắt đầu làm."
      },
      {
        en: "The search feature is blocked by a database migration that hasn't been approved yet.",
        ipa: "/ðə sɜːrtʃ ˈfiːtʃər ɪz blɑːkt baɪ ə ˈdeɪtəbeɪs maɪˈɡreɪʃən ðæt ˈhæzənt bɪn əˈpruːvd jɛt/",
        vi: "Tính năng tìm kiếm đang bị chặn bởi một migration database chưa được duyệt."
      },
      {
        en: "Once the pull request is approved, I'll move the ticket to 'Done' and delete the branch.",
        ipa: "/wʌns ðə pʊl rɪˈkwɛst ɪz əˈpruːvd, aɪl muːv ðə ˈtɪkɪt tu dʌn ənd dɪˈliːt ðə bræntʃ/",
        vi: "Ngay khi pull request được duyệt, mình sẽ chuyển ticket sang 'Done' và xóa nhánh."
      },
      {
        en: "This task is bigger than we thought, so I'm going to split it into three smaller tickets.",
        ipa: "/ðɪs tæsk ɪz ˈbɪɡər ðæn wi θɔːt, soʊ aɪm ˈɡoʊɪŋ tu splɪt ɪt ˈɪntu θriː ˈsmɔːlər ˈtɪkɪts/",
        vi: "Việc này lớn hơn tụi mình tưởng, nên mình sẽ tách nó thành ba ticket nhỏ hơn."
      },
      {
        en: "I'll update the ticket with my findings so that the whole team can see what's going on.",
        ipa: "/aɪl ʌpˈdeɪt ðə ˈtɪkɪt wɪð maɪ ˈfaɪndɪŋz soʊ ðæt ðə hoʊl tiːm kæn siː wʌts ˈɡoʊɪŋ ɑːn/",
        vi: "Mình sẽ cập nhật những gì mình tìm ra vào ticket để cả nhóm nắm được tình hình."
      },
      {
        en: "There are still five tickets in the 'To Do' column, and we probably won't finish all of them this sprint.",
        ipa: "/ðɛr ɑːr stɪl faɪv ˈtɪkɪts ɪn ðə tu duː ˈkɑːləm, ənd wi ˈprɑːbəbli woʊnt ˈfɪnɪʃ ɔːl ʌv ðɛm ðɪs sprɪnt/",
        vi: "Vẫn còn năm ticket ở cột 'To Do', và có lẽ sprint này tụi mình sẽ không làm hết được."
      },
      {
        en: "Just to confirm, are we treating this as a bug or as a new feature request?",
        ipa: "/dʒʌst tu kənˈfɜːrm, ɑːr wi ˈtriːtɪŋ ðɪs æz ə bʌɡ ɔːr æz ə nuː ˈfiːtʃər rɪˈkwɛst?/",
        vi: "Cho mình xác nhận lại chút, mình coi cái này là bug hay là yêu cầu tính năng mới?"
      }
    ],
    vocabulary: [
      { word: "ticket", ipa: "/ˈtɪkɪt/", type: "n", meaning: "thẻ công việc (trên Jira)" },
      { word: "in progress", ipa: "/ɪn ˈprɑːɡrɛs/", type: "phrase", meaning: "đang thực hiện" },
      { word: "spec (specification)", ipa: "/spɛk/", type: "n", meaning: "bản đặc tả kỹ thuật" },
      { word: "in review", ipa: "/ɪn rɪˈvjuː/", type: "phrase", meaning: "đang được review" },
      { word: "reopen", ipa: "/riˈoʊpən/", type: "v", meaning: "mở lại (ticket đã đóng)" },
      { word: "assign", ipa: "/əˈsaɪn/", type: "v", meaning: "giao (việc) cho ai" },
      { word: "be blocked by", ipa: "/bi blɑːkt baɪ/", type: "phrase", meaning: "bị chặn/kẹt vì" },
      { word: "migration", ipa: "/maɪˈɡreɪʃən/", type: "n", meaning: "thay đổi cấu trúc database (migration)" },
      { word: "pull request", ipa: "/pʊl rɪˈkwɛst/", type: "n", meaning: "yêu cầu gộp code (PR)" },
      { word: "approve", ipa: "/əˈpruːv/", type: "v", meaning: "duyệt, phê duyệt" },
      { word: "split into", ipa: "/splɪt ˈɪntu/", type: "phrasal verb", meaning: "tách thành" },
      { word: "findings", ipa: "/ˈfaɪndɪŋz/", type: "n", meaning: "những điều tìm ra (khi điều tra)" },
      { word: "feature request", ipa: "/ˈfiːtʃər rɪˈkwɛst/", type: "n", meaning: "yêu cầu tính năng mới" },
      { word: "just to confirm", ipa: "/dʒʌst tu kənˈfɜːrm/", type: "phrase", meaning: "cho mình xác nhận lại" }
    ],
    grammar: [
      {
        sentence: "This ticket is still in progress because I'm waiting for the final API spec from David.",
        explain: "<b>still</b> đứng sau <b>be</b> để nhấn mạnh việc chưa xong. <b>Hiện tại tiếp diễn</b> <b>I'm waiting for</b> giải thích lý do sau <b>because</b>."
      },
      {
        sentence: "I moved the login bug to 'In Review' this morning, so it should be merged by the end of the day.",
        explain: "<b>Quá khứ đơn</b> với mốc thời gian đã qua (<b>this morning</b>). <b>should be + V3</b> là bị động kèm dự đoán khá chắc chắn."
      },
      {
        sentence: "Mai reopened the ticket because the fix didn't work on older Android phones.",
        explain: "Tiền tố <b>re-</b> = làm lại (<b>reopen, retest, redeploy</b>). <b>didn't work</b> = không chạy được, rất hay dùng khi nói về bug."
      },
      {
        sentence: "Could you assign this ticket to me? I'm going to start on it after lunch.",
        explain: "<b>assign + O + to + người</b>. <b>be going to</b> cho dự định đã có. <b>start on + N</b> = bắt tay vào làm việc gì."
      },
      {
        sentence: "The search feature is blocked by a database migration that hasn't been approved yet.",
        explain: "<b>be blocked by + N</b> = bị kẹt vì. Bị động hiện tại hoàn thành phủ định <b>hasn't been + V3 + yet</b> = vẫn chưa được..."
      },
      {
        sentence: "Once the pull request is approved, I'll move the ticket to 'Done' and delete the branch.",
        explain: "<b>Once + hiện tại đơn, will + V</b> = ngay khi... thì sẽ... Sau <b>once</b> không dùng <b>will</b>. Bị động <b>is approved</b>."
      },
      {
        sentence: "This task is bigger than we thought, so I'm going to split it into three smaller tickets.",
        explain: "So sánh hơn <b>bigger than we thought</b> = lớn hơn tưởng tượng. <b>going to</b> cho quyết định có căn cứ. <b>split A into B</b>."
      },
      {
        sentence: "I'll update the ticket with my findings so that the whole team can see what's going on.",
        explain: "<b>update + O + with + N</b>. <b>so that + S + can + V</b> chỉ mục đích. <b>what's going on</b> là câu hỏi gián tiếp (không đảo ngữ)."
      },
      {
        sentence: "There are still five tickets in the 'To Do' column, and we probably won't finish all of them this sprint.",
        explain: "<b>probably</b> đứng trước <b>won't</b> (nhưng sau <b>will</b>: <b>will probably</b>). Mức độ chắc chắn khoảng 70–80%. <b>all of them</b>."
      },
      {
        sentence: "Just to confirm, are we treating this as a bug or as a new feature request?",
        explain: "<b>Just to confirm,</b> mở đầu câu hỏi xác nhận lịch sự. <b>treat A as B</b> = coi A là B. Câu hỏi lựa chọn <b>... or ...?</b>"
      }
    ],
    speaking: [
      {
        cues: "ticket / status / why",
        question: "Pick one ticket you're working on. What is its status, and why?",
        vi: "Chọn một ticket bạn đang làm. Trạng thái của nó là gì, và tại sao?",
        hint: "Dùng <b>This ticket is still in progress because I'm + V-ing...</b>"
      },
      {
        cues: "blocked by / waiting for",
        question: "Have you ever been blocked by someone else's work? What did you do?",
        vi: "Bạn đã bao giờ bị kẹt vì việc của người khác chưa? Bạn đã làm gì?",
        hint: "Dùng <b>I was blocked by... that hadn't been + V3 yet</b>"
      },
      {
        cues: "reopened / bug / tester",
        question: "Why might a tester reopen a ticket that you have already closed?",
        vi: "Vì sao tester có thể mở lại một ticket mà bạn đã đóng?",
        hint: "Dùng <b>She might reopen it because the fix didn't...</b>"
      },
      {
        cues: "once / approved / next step",
        question: "What happens to a ticket after your pull request is approved?",
        vi: "Chuyện gì xảy ra với ticket sau khi pull request của bạn được duyệt?",
        hint: "Dùng <b>Once the PR is approved, I'll...</b>"
      },
      {
        cues: "big task / split / smaller",
        question: "What do you do when a task turns out to be much bigger than expected?",
        vi: "Bạn làm gì khi một việc hóa ra lớn hơn nhiều so với dự kiến?",
        hint: "Dùng <b>It's bigger than we thought, so I'm going to split it into...</b>"
      },
      {
        cues: "unclear ticket / confirm / bug or feature",
        question: "How do you ask your PM about a ticket that isn't clear?",
        vi: "Bạn hỏi PM thế nào về một ticket chưa rõ ràng?",
        hint: "Dùng <b>Just to confirm, are we...?</b>"
      },
      {
        cues: "this sprint / probably / finish",
        question: "Do you think your team will finish all its tickets this sprint?",
        vi: "Bạn có nghĩ nhóm bạn sẽ làm xong hết ticket trong sprint này không?",
        hint: "Dùng <b>We'll probably... / We probably won't...</b>"
      }
    ]
  },
  {
    date: "2027-01-06",
    topic: "Tin tốt: tính năng đã lên production (Good News: Shipping a Feature)",
    sentences: [
      {
        en: "Great news, everyone: the new wishlist feature went live on production last night!",
        ipa: "/ɡreɪt nuːz, ˈɛvriwʌn: ðə nuː ˈwɪʃlɪst ˈfiːtʃər wɛnt laɪv ɑːn prəˈdʌkʃən læst naɪt/",
        vi: "Tin vui cho mọi người: tính năng danh sách yêu thích mới đã lên production tối qua!"
      },
      {
        en: "We're rolling it out gradually, starting with 10% of users in Vietnam.",
        ipa: "/wɪr ˈroʊlɪŋ ɪt aʊt ˈɡrædʒuəli, ˈstɑːrtɪŋ wɪð tɛn pərˈsɛnt ʌv ˈjuːzərz ɪn ˌviːɛtˈnɑːm/",
        vi: "Tụi mình đang mở dần tính năng, bắt đầu với 10% người dùng ở Việt Nam."
      },
      {
        en: "The feature is hidden behind a feature flag, so we can turn it off instantly if something goes wrong.",
        ipa: "/ðə ˈfiːtʃər ɪz ˈhɪdən bɪˈhaɪnd ə ˈfiːtʃər flæɡ, soʊ wi kæn tɜːrn ɪt ɔːf ˈɪnstəntli ɪf ˈsʌmθɪŋ ɡoʊz rɔːŋ/",
        vi: "Tính năng được ẩn sau một feature flag, nên nếu có sự cố tụi mình có thể tắt nó ngay lập tức."
      },
      {
        en: "If the error rate stays low, we'll increase the rollout to 50% on Friday.",
        ipa: "/ɪf ði ˈɛrər reɪt steɪz loʊ, wil ɪnˈkriːs ðə ˈroʊlaʊt tu ˈfɪfti pərˈsɛnt ɑːn ˈfraɪdeɪ/",
        vi: "Nếu tỉ lệ lỗi vẫn thấp, thứ Sáu tụi mình sẽ tăng lên 50% người dùng."
      },
      {
        en: "So far, the monitoring dashboard looks healthy and we haven't seen any major issues.",
        ipa: "/soʊ fɑːr, ðə ˈmɑːnɪtərɪŋ ˈdæʃbɔːrd lʊks ˈhɛlθi ənd wi ˈhævənt siːn ˈɛni ˈmeɪdʒər ˈɪʃuːz/",
        vi: "Đến giờ, dashboard giám sát trông ổn và tụi mình chưa thấy vấn đề lớn nào."
      },
      {
        en: "Big thanks to Mai, who tested every edge case before the release.",
        ipa: "/bɪɡ θæŋks tu maɪ, huː ˈtɛstɪd ˈɛvri ɛdʒ keɪs bɪˈfɔːr ðə rɪˈliːs/",
        vi: "Cảm ơn Mai rất nhiều, người đã test mọi trường hợp biên trước khi phát hành."
      },
      {
        en: "Tom and I are going to keep an eye on the logs for the next 24 hours.",
        ipa: "/tɑːm ənd aɪ ɑːr ˈɡoʊɪŋ tu kiːp ən aɪ ɑːn ðə lɔːɡz fɔːr ðə nɛkst ˈtwɛnti fɔːr ˈaʊərz/",
        vi: "Tom và mình sẽ theo dõi log trong 24 giờ tới."
      },
      {
        en: "Users will be able to save products and get notified when the price drops.",
        ipa: "/ˈjuːzərz wɪl bi ˈeɪbəl tu seɪv ˈprɑːdʌkts ənd ɡɛt ˈnoʊtɪfaɪd wɛn ðə praɪs drɑːps/",
        vi: "Người dùng sẽ có thể lưu sản phẩm và nhận thông báo khi giá giảm."
      },
      {
        en: "The release went much more smoothly than the last one, thanks to our new checklist.",
        ipa: "/ðə rɪˈliːs wɛnt mʌtʃ mɔːr ˈsmuːðli ðæn ðə læst wʌn, θæŋks tu ˈaʊər nuː ˈtʃɛklɪst/",
        vi: "Lần phát hành này suôn sẻ hơn nhiều so với lần trước, nhờ có checklist mới."
      },
      {
        en: "We're going to share the results in the sprint review once we have enough data.",
        ipa: "/wɪr ˈɡoʊɪŋ tu ʃɛr ðə rɪˈzʌlts ɪn ðə sprɪnt rɪˈvjuː wʌns wi hæv ɪˈnʌf ˈdeɪtə/",
        vi: "Khi có đủ dữ liệu, tụi mình sẽ chia sẻ kết quả trong buổi sprint review."
      }
    ],
    vocabulary: [
      { word: "go live", ipa: "/ɡoʊ laɪv/", type: "phrase", meaning: "chính thức chạy, lên sóng" },
      { word: "production", ipa: "/prəˈdʌkʃən/", type: "n", meaning: "môi trường thật (người dùng đang dùng)" },
      { word: "roll out", ipa: "/roʊl aʊt/", type: "phrasal verb", meaning: "triển khai, mở dần cho người dùng" },
      { word: "rollout", ipa: "/ˈroʊlaʊt/", type: "n", meaning: "đợt triển khai" },
      { word: "gradually", ipa: "/ˈɡrædʒuəli/", type: "adv", meaning: "dần dần, từ từ" },
      { word: "feature flag", ipa: "/ˈfiːtʃər flæɡ/", type: "n", meaning: "công tắc bật/tắt tính năng" },
      { word: "turn off", ipa: "/tɜːrn ɔːf/", type: "phrasal verb", meaning: "tắt" },
      { word: "error rate", ipa: "/ˈɛrər reɪt/", type: "n", meaning: "tỉ lệ lỗi" },
      { word: "monitoring dashboard", ipa: "/ˈmɑːnɪtərɪŋ ˈdæʃbɔːrd/", type: "n", meaning: "bảng giám sát hệ thống" },
      { word: "edge case", ipa: "/ɛdʒ keɪs/", type: "n", meaning: "trường hợp biên, trường hợp hiếm" },
      { word: "release", ipa: "/rɪˈliːs/", type: "n", meaning: "bản phát hành, đợt phát hành" },
      { word: "keep an eye on", ipa: "/kiːp ən aɪ ɑːn/", type: "phrase", meaning: "để mắt tới, theo dõi" },
      { word: "get notified", ipa: "/ɡɛt ˈnoʊtɪfaɪd/", type: "phrase", meaning: "nhận được thông báo" },
      { word: "thanks to", ipa: "/θæŋks tu/", type: "phrase", meaning: "nhờ có" }
    ],
    grammar: [
      {
        sentence: "Great news, everyone: the new wishlist feature went live on production last night!",
        explain: "<b>Great news, everyone:</b> là cách mở đầu thông báo tin vui. <b>go live</b> chia quá khứ thành <b>went live</b>. <b>news</b> là danh từ không đếm được (không nói <b>a news</b>)."
      },
      {
        sentence: "We're rolling it out gradually, starting with 10% of users in Vietnam.",
        explain: "<b>Hiện tại tiếp diễn</b> cho quá trình đang diễn ra. Phrasal verb tách được: <b>roll it out</b> (đại từ đứng giữa). <b>starting with</b> = bắt đầu với."
      },
      {
        sentence: "The feature is hidden behind a feature flag, so we can turn it off instantly if something goes wrong.",
        explain: "Bị động <b>is hidden</b>. <b>so</b> chỉ kết quả. <b>turn it off</b> (đại từ đứng giữa phrasal verb). <b>go wrong</b> = gặp trục trặc."
      },
      {
        sentence: "If the error rate stays low, we'll increase the rollout to 50% on Friday.",
        explain: "Câu điều kiện loại 1 <b>If + hiện tại đơn, will + V</b> cho kế hoạch phụ thuộc điều kiện. <b>stay + adj</b> = vẫn giữ ở mức. <b>increase A to B</b>."
      },
      {
        sentence: "So far, the monitoring dashboard looks healthy and we haven't seen any major issues.",
        explain: "<b>So far</b> đi với <b>hiện tại hoàn thành</b> (<b>haven't seen</b>). <b>look + adj</b> (<b>looks healthy</b>). <b>any</b> trong câu phủ định."
      },
      {
        sentence: "Big thanks to Mai, who tested every edge case before the release.",
        explain: "<b>Big thanks to + người</b> = cảm ơn ai rất nhiều (thân mật, hay dùng trong Slack). Mệnh đề quan hệ không xác định <b>, who...</b> cho người."
      },
      {
        sentence: "Tom and I are going to keep an eye on the logs for the next 24 hours.",
        explain: "<b>be going to</b> cho kế hoạch đã sắp xếp. Chủ ngữ <b>Tom and I</b> (không nói <b>me and Tom</b> ở vị trí chủ ngữ). <b>for the next + thời gian</b>."
      },
      {
        sentence: "Users will be able to save products and get notified when the price drops.",
        explain: "<b>will be able to + V</b> mô tả khả năng mới trong tương lai. <b>get + V3</b> (<b>get notified</b>) là bị động thân mật. Sau <b>when</b> dùng hiện tại đơn."
      },
      {
        sentence: "The release went much more smoothly than the last one, thanks to our new checklist.",
        explain: "So sánh hơn của trạng từ dài <b>more smoothly than</b>, nhấn mạnh bằng <b>much</b>. <b>thanks to + N</b> = nhờ có (nguyên nhân tích cực)."
      },
      {
        sentence: "We're going to share the results in the sprint review once we have enough data.",
        explain: "<b>be going to</b> cho kế hoạch. <b>once + hiện tại đơn</b> chỉ thời điểm trong tương lai (không dùng <b>will</b> sau <b>once</b>). <b>enough + N</b>."
      }
    ],
    speaking: [
      {
        cues: "good news / feature / went live",
        question: "Announce a feature that your team has just released. What does it do?",
        vi: "Hãy thông báo một tính năng nhóm bạn vừa phát hành. Nó làm được gì?",
        hint: "Dùng <b>Great news, everyone: ... went live...</b> và <b>Users will be able to...</b>"
      },
      {
        cues: "rollout / gradually / percent",
        question: "Why do many teams roll out new features gradually instead of to everyone at once?",
        vi: "Vì sao nhiều nhóm mở tính năng mới dần dần thay vì cho tất cả mọi người cùng lúc?",
        hint: "Dùng <b>We roll it out gradually so that... / If something goes wrong, we can...</b>"
      },
      {
        cues: "feature flag / turn off / safe",
        question: "Have you ever used a feature flag? How does it make a release safer?",
        vi: "Bạn đã từng dùng feature flag chưa? Nó giúp việc phát hành an toàn hơn thế nào?",
        hint: "Dùng <b>The feature is hidden behind..., so we can turn it off...</b>"
      },
      {
        cues: "after release / keep an eye on / next",
        question: "What are you going to do in the first 24 hours after a release?",
        vi: "Bạn sẽ làm gì trong 24 giờ đầu sau khi phát hành?",
        hint: "Dùng <b>I'm going to keep an eye on...</b>"
      },
      {
        cues: "thank / teammate / helped",
        question: "Who helped you most with your last release, and how would you thank them?",
        vi: "Ai giúp bạn nhiều nhất trong lần phát hành gần đây, và bạn sẽ cảm ơn họ thế nào?",
        hint: "Dùng <b>Big thanks to..., who...</b>"
      },
      {
        cues: "this release / last one / compare",
        question: "Compare your team's last release with an earlier one. What went better?",
        vi: "So sánh lần phát hành gần nhất với một lần trước đó. Điều gì tốt hơn?",
        hint: "Dùng <b>It went much more smoothly than..., thanks to...</b>"
      }
    ]
  },
  {
    date: "2027-01-07",
    topic: "Tin xấu: gặp vấn đề & rủi ro (Bad News: Problems and Risks)",
    sentences: [
      {
        en: "I wanted to flag a risk early: the payment integration might take longer than planned.",
        ipa: "/aɪ ˈwɑːntɪd tu flæɡ ə rɪsk ˈɜːrli: ðə ˈpeɪmənt ˌɪntɪˈɡreɪʃən maɪt teɪk ˈlɔːŋɡər ðæn plænd/",
        vi: "Mình muốn báo trước một rủi ro: phần tích hợp thanh toán có thể mất nhiều thời gian hơn kế hoạch."
      },
      {
        en: "Unfortunately, the bank's sandbox has been down since Tuesday, so I can't test the refund flow.",
        ipa: "/ʌnˈfɔːrtʃənətli, ðə bæŋks ˈsændbɑːks hæz bɪn daʊn sɪns ˈtuːzdeɪ, soʊ aɪ kænt tɛst ðə ˈriːfʌnd floʊ/",
        vi: "Không may là môi trường sandbox của ngân hàng bị sập từ thứ Ba, nên mình không test được luồng hoàn tiền."
      },
      {
        en: "I'm afraid the report export won't be ready by Friday as we promised.",
        ipa: "/aɪm əˈfreɪd ðə rɪˈpɔːrt ˈɛkspɔːrt woʊnt bi ˈrɛdi baɪ ˈfraɪdeɪ æz wi ˈprɑːmɪst/",
        vi: "Mình e là chức năng xuất báo cáo sẽ không xong trước thứ Sáu như đã hứa."
      },
      {
        en: "It's not a blocker yet, but it could become one if we don't get access by Monday.",
        ipa: "/ɪts nɑːt ə ˈblɑːkər jɛt, bʌt ɪt kʊd bɪˈkʌm wʌn ɪf wi doʊnt ɡɛt ˈæksɛs baɪ ˈmʌndeɪ/",
        vi: "Hiện chưa đến mức chặn việc, nhưng có thể sẽ thành vấn đề chặn nếu đến thứ Hai mình chưa có quyền truy cập."
      },
      {
        en: "The good news is that the rest of the feature is on track and fully tested.",
        ipa: "/ðə ɡʊd nuːz ɪz ðæt ðə rɛst ʌv ðə ˈfiːtʃər ɪz ɑːn træk ənd ˈfʊli ˈtɛstɪd/",
        vi: "Tin tốt là phần còn lại của tính năng vẫn đúng tiến độ và đã được test đầy đủ."
      },
      {
        en: "To reduce the risk, I'm going to build a mock service so that I can keep working in the meantime.",
        ipa: "/tu rɪˈduːs ðə rɪsk, aɪm ˈɡoʊɪŋ tu bɪld ə mɑːk ˈsɜːrvɪs soʊ ðæt aɪ kæn kiːp ˈwɜːrkɪŋ ɪn ðə ˈmiːntaɪm/",
        vi: "Để giảm rủi ro, mình sẽ dựng một service giả lập để trong lúc chờ vẫn làm tiếp được."
      },
      {
        en: "There's a good chance we'll need to push the release back by two or three days.",
        ipa: "/ðɛrz ə ɡʊd tʃæns wil niːd tu pʊʃ ðə rɪˈliːs bæk baɪ tuː ɔːr θriː deɪz/",
        vi: "Nhiều khả năng tụi mình sẽ phải lùi ngày phát hành thêm hai hoặc ba ngày."
      },
      {
        en: "I should have raised this issue earlier, and I'll make sure to update you more often from now on.",
        ipa: "/aɪ ʃʊd hæv reɪzd ðɪs ˈɪʃuː ˈɜːrliər, ənd aɪl meɪk ʃʊr tu ʌpˈdeɪt ju mɔːr ˈɔːfən frʌm naʊ ɑːn/",
        vi: "Lẽ ra mình nên nêu vấn đề này sớm hơn, và từ giờ mình sẽ cập nhật cho bạn thường xuyên hơn."
      },
      {
        en: "Would it help if we released the feature without the refund option first?",
        ipa: "/wʊd ɪt hɛlp ɪf wi rɪˈliːst ðə ˈfiːtʃər wɪˈðaʊt ðə ˈriːfʌnd ˈɑːpʃən fɜːrst?/",
        vi: "Liệu có ổn hơn không nếu mình phát hành tính năng trước, chưa có phần hoàn tiền?"
      },
      {
        en: "I'll keep you posted and send a new estimate as soon as I hear back from the bank.",
        ipa: "/aɪl kiːp ju ˈpoʊstɪd ənd sɛnd ə nuː ˈɛstɪmət æz suːn æz aɪ hɪr bæk frʌm ðə bæŋk/",
        vi: "Mình sẽ cập nhật thường xuyên và gửi ước tính mới ngay khi ngân hàng phản hồi."
      }
    ],
    vocabulary: [
      { word: "flag a risk", ipa: "/flæɡ ə rɪsk/", type: "phrase", meaning: "cảnh báo/nêu ra một rủi ro" },
      { word: "integration", ipa: "/ˌɪntɪˈɡreɪʃən/", type: "n", meaning: "sự tích hợp (với hệ thống khác)" },
      { word: "unfortunately", ipa: "/ʌnˈfɔːrtʃənətli/", type: "adv", meaning: "không may là" },
      { word: "sandbox", ipa: "/ˈsændbɑːks/", type: "n", meaning: "môi trường thử nghiệm của đối tác" },
      { word: "be down", ipa: "/bi daʊn/", type: "phrase", meaning: "bị sập, không hoạt động" },
      { word: "I'm afraid (that)...", ipa: "/aɪm əˈfreɪd/", type: "phrase", meaning: "mình e là... (làm mềm tin xấu)" },
      { word: "blocker", ipa: "/ˈblɑːkər/", type: "n", meaning: "vấn đề chặn tiến độ" },
      { word: "on track", ipa: "/ɑːn træk/", type: "phrase", meaning: "đúng hướng, đúng tiến độ" },
      { word: "mock service", ipa: "/mɑːk ˈsɜːrvɪs/", type: "n", meaning: "service giả lập (để test)" },
      { word: "in the meantime", ipa: "/ɪn ðə ˈmiːntaɪm/", type: "phrase", meaning: "trong lúc chờ đợi" },
      { word: "push back", ipa: "/pʊʃ bæk/", type: "phrasal verb", meaning: "lùi lại (lịch, hạn)" },
      { word: "raise an issue", ipa: "/reɪz ən ˈɪʃuː/", type: "phrase", meaning: "nêu ra một vấn đề" },
      { word: "keep someone posted", ipa: "/kiːp ˈsʌmwʌn ˈpoʊstɪd/", type: "phrase", meaning: "cập nhật tình hình cho ai" },
      { word: "hear back from", ipa: "/hɪr bæk frʌm/", type: "phrasal verb", meaning: "nhận được phản hồi từ" }
    ],
    grammar: [
      {
        sentence: "I wanted to flag a risk early: the payment integration might take longer than planned.",
        explain: "<b>I wanted to + V</b> (quá khứ) nghe mềm và lịch sự hơn <b>I want to</b>. <b>might + V</b> = có thể (khoảng 30–50%), dùng để nêu rủi ro mà không gây hoảng."
      },
      {
        sentence: "Unfortunately, the bank's sandbox has been down since Tuesday, so I can't test the refund flow.",
        explain: "<b>Unfortunately,</b> đầu câu báo hiệu tin xấu. <b>Hiện tại hoàn thành</b> <b>has been down since + mốc</b> cho tình trạng kéo dài đến giờ."
      },
      {
        sentence: "I'm afraid the report export won't be ready by Friday as we promised.",
        explain: "<b>I'm afraid (that) + mệnh đề</b> làm mềm tin xấu (không phải \"sợ\"). <b>won't be ready by</b> = sẽ không xong trước. <b>as we promised</b> = như đã hứa."
      },
      {
        sentence: "It's not a blocker yet, but it could become one if we don't get access by Monday.",
        explain: "<b>not... yet</b> = chưa. <b>could + V</b> diễn tả khả năng trong tương lai. Câu điều kiện loại 1 dạng phủ định <b>if we don't...</b>."
      },
      {
        sentence: "The good news is that the rest of the feature is on track and fully tested.",
        explain: "Cấu trúc <b>The good news is that + mệnh đề</b> để cân bằng tin xấu bằng tin tốt. <b>news</b> đi với động từ số ít <b>is</b>."
      },
      {
        sentence: "To reduce the risk, I'm going to build a mock service so that I can keep working in the meantime.",
        explain: "<b>To + V</b> đầu câu chỉ mục đích. <b>be going to</b> cho kế hoạch xử lý. <b>keep + V-ing</b> = tiếp tục làm gì. <b>so that + S + can</b>."
      },
      {
        sentence: "There's a good chance we'll need to push the release back by two or three days.",
        explain: "<b>There's a good chance (that) + S + will</b> = nhiều khả năng sẽ... <b>push + O + back by + khoảng thời gian</b> = lùi lại bao lâu."
      },
      {
        sentence: "I should have raised this issue earlier, and I'll make sure to update you more often from now on.",
        explain: "<b>should have + V3</b> = lẽ ra nên làm (nhưng đã không làm), dùng để nhận lỗi. <b>make sure to + V</b>. <b>from now on</b> = từ giờ trở đi."
      },
      {
        sentence: "Would it help if we released the feature without the refund option first?",
        explain: "<b>Would it help if + quá khứ đơn?</b> (điều kiện loại 2) là cách đề xuất giải pháp rất mềm mỏng. <b>released</b> ở quá khứ nhưng nói về tương lai."
      },
      {
        sentence: "I'll keep you posted and send a new estimate as soon as I hear back from the bank.",
        explain: "<b>I'll keep you posted</b> = sẽ cập nhật tiếp. <b>as soon as + hiện tại đơn</b> (không dùng <b>will</b>) = ngay khi. <b>hear back from</b> = nhận phản hồi."
      }
    ],
    speaking: [
      {
        cues: "flag a risk / might / longer",
        question: "Tell your PM about a risk in your current project.",
        vi: "Hãy báo cho PM một rủi ro trong dự án hiện tại của bạn.",
        hint: "Dùng <b>I wanted to flag a risk early: ... might...</b>"
      },
      {
        cues: "I'm afraid / deadline / won't",
        question: "How would you tell your PM that you're going to miss a deadline?",
        vi: "Bạn sẽ nói với PM thế nào khi bạn sắp trễ hạn?",
        hint: "Dùng <b>I'm afraid... won't be ready by...</b> rồi <b>The good news is that...</b>"
      },
      {
        cues: "blocker / yet / could become",
        question: "What is the difference between a risk and a blocker? Give an example.",
        vi: "Rủi ro và vấn đề chặn khác nhau thế nào? Cho một ví dụ.",
        hint: "Dùng <b>It's not a blocker yet, but it could become one if...</b>"
      },
      {
        cues: "reduce risk / meantime / plan",
        question: "When you're waiting for another team, what can you do in the meantime?",
        vi: "Khi đang chờ một nhóm khác, bạn có thể làm gì trong lúc đó?",
        hint: "Dùng <b>To reduce the risk, I'm going to... so that I can keep + V-ing</b>"
      },
      {
        cues: "should have / mistake / earlier",
        question: "Describe a time you should have told your team about a problem earlier.",
        vi: "Kể về một lần lẽ ra bạn nên báo vấn đề cho nhóm sớm hơn.",
        hint: "Dùng <b>I should have + V3...</b> và <b>From now on, I'll...</b>"
      },
      {
        cues: "would it help / suggest / solution",
        question: "Suggest a solution to your PM when a feature can't be finished on time.",
        vi: "Đề xuất một giải pháp với PM khi một tính năng không thể xong đúng hạn.",
        hint: "Dùng <b>Would it help if we + V2...?</b>"
      },
      {
        cues: "keep posted / as soon as / update",
        question: "How do you end a message that contains bad news?",
        vi: "Bạn kết thúc một tin nhắn chứa tin xấu như thế nào?",
        hint: "Dùng <b>I'll keep you posted... as soon as I...</b>"
      }
    ]
  },
  {
    date: "2027-01-08",
    topic: "Báo cáo cuối tuần & sprint review (Weekly Report & Sprint Review)",
    sentences: [
      {
        en: "In this sprint, we completed eight out of ten stories, which is about 80% of what we planned.",
        ipa: "/ɪn ðɪs sprɪnt, wi kəmˈpliːtɪd eɪt aʊt ʌv tɛn ˈstɔːriz, wɪtʃ ɪz əˈbaʊt ˈeɪti pərˈsɛnt ʌv wʌt wi plænd/",
        vi: "Trong sprint này, tụi mình hoàn thành tám trên mười user story, khoảng 80% so với kế hoạch."
      },
      {
        en: "The highlight of the week was shipping the wishlist feature to half of our users.",
        ipa: "/ðə ˈhaɪlaɪt ʌv ðə wiːk wəz ˈʃɪpɪŋ ðə ˈwɪʃlɪst ˈfiːtʃər tu hæf ʌv ˈaʊər ˈjuːzərz/",
        vi: "Điểm nổi bật của tuần là đưa tính năng danh sách yêu thích tới một nửa số người dùng."
      },
      {
        en: "Two tickets are carrying over to the next sprint because of the bank API delay.",
        ipa: "/tuː ˈtɪkɪts ɑːr ˈkæriɪŋ ˈoʊvər tu ðə nɛkst sprɪnt bɪˈkɔːz ʌv ðə bæŋk ˌeɪ piː ˈaɪ dɪˈleɪ/",
        vi: "Hai ticket sẽ được chuyển sang sprint sau vì API của ngân hàng bị chậm."
      },
      {
        en: "Let me quickly demo the new checkout flow before we move on to the metrics.",
        ipa: "/lɛt mi ˈkwɪkli ˈdɛmoʊ ðə nuː ˈtʃɛkaʊt floʊ bɪˈfɔːr wi muːv ɑːn tu ðə ˈmɛtrɪks/",
        vi: "Để mình demo nhanh luồng thanh toán mới trước khi chuyển sang phần số liệu."
      },
      {
        en: "Our velocity was a bit lower than last sprint since David was on leave for three days.",
        ipa: "/ˈaʊər vəˈlɑːsəti wəz ə bɪt ˈloʊər ðæn læst sprɪnt sɪns ˈdeɪvɪd wəz ɑːn liːv fɔːr θriː deɪz/",
        vi: "Tốc độ làm việc của nhóm thấp hơn sprint trước một chút vì David nghỉ phép ba ngày."
      },
      {
        en: "Next sprint, we're going to focus on performance and fixing the bugs that Mai reported.",
        ipa: "/nɛkst sprɪnt, wɪr ˈɡoʊɪŋ tu ˈfoʊkəs ɑːn pərˈfɔːrməns ənd ˈfɪksɪŋ ðə bʌɡz ðæt maɪ rɪˈpɔːrtɪd/",
        vi: "Sprint tới, tụi mình sẽ tập trung vào hiệu năng và sửa các bug mà Mai đã báo."
      },
      {
        en: "I think the refund feature will probably be finished in the first week of the next sprint.",
        ipa: "/aɪ θɪŋk ðə ˈriːfʌnd ˈfiːtʃər wɪl ˈprɑːbəbli bi ˈfɪnɪʃt ɪn ðə fɜːrst wiːk ʌv ðə nɛkst sprɪnt/",
        vi: "Mình nghĩ tính năng hoàn tiền có lẽ sẽ xong trong tuần đầu của sprint tới."
      },
      {
        en: "One thing that went well was our communication with Tom's frontend team in Australia.",
        ipa: "/wʌn θɪŋ ðæt wɛnt wɛl wəz ˈaʊər kəˌmjuːnɪˈkeɪʃən wɪð tɑːmz ˈfrʌntɛnd tiːm ɪn ɔːˈstreɪljə/",
        vi: "Một điều làm tốt là việc phối hợp với nhóm frontend của Tom ở Úc."
      },
      {
        en: "One thing we could improve is writing clearer acceptance criteria before we start coding.",
        ipa: "/wʌn θɪŋ wi kʊd ɪmˈpruːv ɪz ˈraɪtɪŋ ˈklɪrər əkˈsɛptəns kraɪˈtɪriə bɪˈfɔːr wi stɑːrt ˈkoʊdɪŋ/",
        vi: "Một điều có thể cải thiện là viết tiêu chí nghiệm thu rõ ràng hơn trước khi bắt đầu code."
      },
      {
        en: "I'll send the weekly report to Sarah this afternoon so that she can share it with the stakeholders.",
        ipa: "/aɪl sɛnd ðə ˈwiːkli rɪˈpɔːrt tu ˈsɛrə ðɪs ˌæftərˈnuːn soʊ ðæt ʃi kæn ʃɛr ɪt wɪð ðə ˈsteɪkhoʊldərz/",
        vi: "Chiều nay mình sẽ gửi báo cáo tuần cho Sarah để chị ấy chia sẻ với các bên liên quan."
      }
    ],
    vocabulary: [
      { word: "sprint review", ipa: "/sprɪnt rɪˈvjuː/", type: "n", meaning: "buổi tổng kết sprint" },
      { word: "user story", ipa: "/ˈjuːzər ˈstɔːri/", type: "n", meaning: "yêu cầu viết theo góc nhìn người dùng" },
      { word: "X out of Y", ipa: "/aʊt ʌv/", type: "phrase", meaning: "X trên tổng số Y" },
      { word: "highlight", ipa: "/ˈhaɪlaɪt/", type: "n", meaning: "điểm nổi bật" },
      { word: "ship", ipa: "/ʃɪp/", type: "v", meaning: "phát hành (tính năng, sản phẩm)" },
      { word: "carry over", ipa: "/ˈkæri ˈoʊvər/", type: "phrasal verb", meaning: "chuyển sang (sprint sau)" },
      { word: "demo", ipa: "/ˈdɛmoʊ/", type: "v", meaning: "trình diễn, chạy thử cho xem" },
      { word: "metrics", ipa: "/ˈmɛtrɪks/", type: "n", meaning: "số liệu đo lường" },
      { word: "velocity", ipa: "/vəˈlɑːsəti/", type: "n", meaning: "tốc độ hoàn thành công việc của nhóm" },
      { word: "on leave", ipa: "/ɑːn liːv/", type: "phrase", meaning: "đang nghỉ phép" },
      { word: "focus on", ipa: "/ˈfoʊkəs ɑːn/", type: "phrasal verb", meaning: "tập trung vào" },
      { word: "acceptance criteria", ipa: "/əkˈsɛptəns kraɪˈtɪriə/", type: "n", meaning: "tiêu chí nghiệm thu" },
      { word: "weekly report", ipa: "/ˈwiːkli rɪˈpɔːrt/", type: "n", meaning: "báo cáo tuần" },
      { word: "stakeholder", ipa: "/ˈsteɪkhoʊldər/", type: "n", meaning: "bên liên quan (người có quyền lợi trong dự án)" }
    ],
    grammar: [
      {
        sentence: "In this sprint, we completed eight out of ten stories, which is about 80% of what we planned.",
        explain: "<b>X out of Y</b> = X trên Y. <b>, which...</b> bình luận cho cả mệnh đề trước. <b>what we planned</b> = những gì đã lên kế hoạch (mệnh đề danh từ)."
      },
      {
        sentence: "The highlight of the week was shipping the wishlist feature to half of our users.",
        explain: "<b>The highlight of + N + was + V-ing</b>: danh động từ làm bổ ngữ. <b>half of + N</b> = một nửa."
      },
      {
        sentence: "Two tickets are carrying over to the next sprint because of the bank API delay.",
        explain: "<b>Hiện tại tiếp diễn</b> cho sự việc tương lai đã được quyết định. <b>because of + N</b> (khác <b>because + mệnh đề</b>)."
      },
      {
        sentence: "Let me quickly demo the new checkout flow before we move on to the metrics.",
        explain: "<b>Let me + V</b> = để tôi... (xin phép tự nhiên khi thuyết trình). <b>move on to + N</b> = chuyển sang. Sau <b>before</b> dùng hiện tại đơn cho tương lai."
      },
      {
        sentence: "Our velocity was a bit lower than last sprint since David was on leave for three days.",
        explain: "<b>a bit + so sánh hơn</b> (<b>a bit lower</b>) làm nhẹ mức chênh lệch. <b>since</b> ở đây = <b>because</b> (vì), không phải \"kể từ\"."
      },
      {
        sentence: "Next sprint, we're going to focus on performance and fixing the bugs that Mai reported.",
        explain: "<b>be going to</b> cho kế hoạch sprint tới. Sau giới từ <b>on</b> dùng danh từ hoặc <b>V-ing</b> (<b>performance and fixing</b>). Mệnh đề quan hệ <b>that Mai reported</b>."
      },
      {
        sentence: "I think the refund feature will probably be finished in the first week of the next sprint.",
        explain: "<b>I think + will + probably</b> cho dự đoán chưa chắc chắn. Vị trí: <b>will probably be</b>. Bị động tương lai <b>will be finished</b>."
      },
      {
        sentence: "One thing that went well was our communication with Tom's frontend team in Australia.",
        explain: "Mẫu câu retrospective <b>One thing that went well was + N</b>. <b>go well</b> = diễn ra tốt. Sở hữu cách <b>Tom's team</b>."
      },
      {
        sentence: "One thing we could improve is writing clearer acceptance criteria before we start coding.",
        explain: "<b>One thing we could improve is + V-ing</b>: góp ý nhẹ nhàng, không đổ lỗi. <b>could</b> làm câu mềm hơn <b>should</b>. <b>start + V-ing</b>."
      },
      {
        sentence: "I'll send the weekly report to Sarah this afternoon so that she can share it with the stakeholders.",
        explain: "<b>I'll + V</b> cho cam kết. <b>send A to B</b>. <b>so that + S + can + V</b> chỉ mục đích. <b>share A with B</b>."
      }
    ],
    speaking: [
      {
        cues: "this sprint / completed / out of",
        question: "How much did your team complete last sprint compared to the plan?",
        vi: "Sprint vừa rồi nhóm bạn hoàn thành được bao nhiêu so với kế hoạch?",
        hint: "Dùng <b>We completed X out of Y..., which is about...%</b>"
      },
      {
        cues: "highlight / week / shipping",
        question: "What was the highlight of your week at work?",
        vi: "Điểm nổi bật trong tuần làm việc của bạn là gì?",
        hint: "Dùng <b>The highlight of the week was + V-ing...</b>"
      },
      {
        cues: "carry over / because of / delay",
        question: "Which tasks are carrying over to the next sprint, and why?",
        vi: "Những việc nào bị chuyển sang sprint sau, và tại sao?",
        hint: "Dùng <b>... are carrying over because of + N</b>"
      },
      {
        cues: "went well / could improve",
        question: "In your last retrospective, what went well and what could your team improve?",
        vi: "Trong buổi retrospective gần nhất, điều gì làm tốt và nhóm bạn có thể cải thiện điều gì?",
        hint: "Dùng <b>One thing that went well was...</b> và <b>One thing we could improve is + V-ing</b>"
      },
      {
        cues: "next sprint / focus on / going to",
        question: "What is your team going to focus on next sprint?",
        vi: "Sprint tới nhóm bạn sẽ tập trung vào điều gì?",
        hint: "Dùng <b>We're going to focus on + N / V-ing</b>"
      },
      {
        cues: "demo / show / before",
        question: "How would you start a short demo of your feature in a sprint review?",
        vi: "Bạn sẽ mở đầu một màn demo ngắn về tính năng của mình trong sprint review như thế nào?",
        hint: "Dùng <b>Let me quickly demo... before we move on to...</b>"
      },
      {
        cues: "weekly report / stakeholders / include",
        question: "What do you include in a weekly report for your PM?",
        vi: "Bạn đưa những gì vào báo cáo tuần cho PM?",
        hint: "Dùng <b>I include..., so that she can...</b>"
      }
    ]
  },
  {
    date: "2027-01-09",
    topic: "Ôn tập tuần Dev 3: Từ vựng & Ngữ pháp (Dev Week 3 Review 1)",
    sentences: [
      {
        en: "This week was all about updates, from a quick status message to a full sprint review.",
        ipa: "/ðɪs wiːk wəz ɔːl əˈbaʊt ˈʌpdeɪts, frʌm ə kwɪk ˈsteɪtəs ˈmɛsɪdʒ tu ə fʊl sprɪnt rɪˈvjuː/",
        vi: "Tuần này xoay quanh việc cập nhật, từ một tin nhắn báo trạng thái ngắn đến cả buổi sprint review."
      },
      {
        en: "When I'm not completely sure about a date, I say 'It should be ready by Thursday' instead of making a promise.",
        ipa: "/wɛn aɪm nɑːt kəmˈpliːtli ʃʊr əˈbaʊt ə deɪt, aɪ seɪ ɪt ʃʊd bi ˈrɛdi baɪ ˈθɜːrzdeɪ ɪnˈstɛd ʌv ˈmeɪkɪŋ ə ˈprɑːmɪs/",
        vi: "Khi không hoàn toàn chắc về ngày, mình nói 'It should be ready by Thursday' thay vì hứa chắc."
      },
      {
        en: "I use 'I'm going to' for plans I've already made and 'I'll' for decisions I make on the spot.",
        ipa: "/aɪ juːz aɪm ˈɡoʊɪŋ tu fɔːr plænz aɪv ɔːlˈrɛdi meɪd ənd aɪl fɔːr dɪˈsɪʒənz aɪ meɪk ɑːn ðə spɑːt/",
        vi: "Mình dùng 'I'm going to' cho kế hoạch đã có sẵn và 'I'll' cho quyết định đưa ra ngay lúc nói."
      },
      {
        en: "On our Jira board, a ticket moves from 'To Do' to 'In Progress', then to 'In Review', and finally to 'Done'.",
        ipa: "/ɑːn ˈaʊər ˈdʒɪrə bɔːrd, ə ˈtɪkɪt muːvz frʌm tu duː tu ɪn ˈprɑːɡrɛs, ðɛn tu ɪn rɪˈvjuː, ənd ˈfaɪnəli tu dʌn/",
        vi: "Trên bảng Jira của tụi mình, một ticket đi từ 'To Do' sang 'In Progress', rồi 'In Review', và cuối cùng là 'Done'."
      },
      {
        en: "If QA finds a problem after the fix, the ticket gets reopened and goes back to the developer.",
        ipa: "/ɪf ˌkjuː ˈeɪ faɪndz ə ˈprɑːbləm ˈæftər ðə fɪks, ðə ˈtɪkɪt ɡɛts riˈoʊpənd ənd ɡoʊz bæk tu ðə dɪˈvɛləpər/",
        vi: "Nếu QA phát hiện lỗi sau khi sửa, ticket sẽ bị mở lại và quay về tay developer."
      },
      {
        en: "When a big feature goes live, we usually roll it out gradually behind a feature flag.",
        ipa: "/wɛn ə bɪɡ ˈfiːtʃər ɡoʊz laɪv, wi ˈjuːʒuəli roʊl ɪt aʊt ˈɡrædʒuəli bɪˈhaɪnd ə ˈfiːtʃər flæɡ/",
        vi: "Khi một tính năng lớn lên sóng, tụi mình thường mở dần nó sau một feature flag."
      },
      {
        en: "'So far, so good' is a natural way to say that a release is going smoothly.",
        ipa: "/soʊ fɑːr, soʊ ɡʊd ɪz ə ˈnætʃərəl weɪ tu seɪ ðæt ə rɪˈliːs ɪz ˈɡoʊɪŋ ˈsmuːðli/",
        vi: "'So far, so good' là cách nói tự nhiên rằng một đợt phát hành đang diễn ra suôn sẻ."
      },
      {
        en: "To soften bad news, I start with 'I'm afraid' or 'Unfortunately' and then offer a solution.",
        ipa: "/tu ˈsɔːfən bæd nuːz, aɪ stɑːrt wɪð aɪm əˈfreɪd ɔːr ʌnˈfɔːrtʃənətli ənd ðɛn ˈɔːfər ə səˈluːʃən/",
        vi: "Để làm nhẹ tin xấu, mình mở đầu bằng 'I'm afraid' hoặc 'Unfortunately' rồi đưa ra giải pháp."
      },
      {
        en: "Saying 'I should have raised this earlier' is an honest and professional way to admit a mistake.",
        ipa: "/ˈseɪɪŋ aɪ ʃʊd hæv reɪzd ðɪs ˈɜːrliər ɪz ən ˈɑːnɪst ənd prəˈfɛʃənəl weɪ tu ədˈmɪt ə mɪˈsteɪk/",
        vi: "Nói 'I should have raised this earlier' là cách thừa nhận sai sót vừa thành thật vừa chuyên nghiệp."
      },
      {
        en: "In a sprint review, I cover what we completed, what's carrying over, and what we're going to focus on next.",
        ipa: "/ɪn ə sprɪnt rɪˈvjuː, aɪ ˈkʌvər wʌt wi kəmˈpliːtɪd, wʌts ˈkæriɪŋ ˈoʊvər, ənd wʌt wɪr ˈɡoʊɪŋ tu ˈfoʊkəs ɑːn nɛkst/",
        vi: "Trong sprint review, mình nói về những gì đã xong, những gì chuyển sang sprint sau, và sắp tới sẽ tập trung vào gì."
      }
    ],
    vocabulary: [
      { word: "be about X% done", ipa: "/bi əˈbaʊt pərˈsɛnt dʌn/", type: "phrase", meaning: "đã xong khoảng X% (Ngày 36)" },
      { word: "be ready by", ipa: "/bi ˈrɛdi baɪ/", type: "phrase", meaning: "xong trước (mốc thời gian) (Ngày 36)" },
      { word: "on schedule", ipa: "/ɑːn ˈskɛdʒuːl/", type: "phrase", meaning: "đúng tiến độ (Ngày 36)" },
      { word: "underestimate", ipa: "/ˌʌndərˈɛstɪmeɪt/", type: "v", meaning: "đánh giá thấp, ước lượng thiếu (Ngày 36)" },
      { word: "reopen", ipa: "/riˈoʊpən/", type: "v", meaning: "mở lại ticket (Ngày 37)" },
      { word: "be blocked by", ipa: "/bi blɑːkt baɪ/", type: "phrase", meaning: "bị chặn/kẹt vì (Ngày 37)" },
      { word: "pull request", ipa: "/pʊl rɪˈkwɛst/", type: "n", meaning: "yêu cầu gộp code (Ngày 37)" },
      { word: "go live", ipa: "/ɡoʊ laɪv/", type: "phrase", meaning: "chính thức lên sóng (Ngày 38)" },
      { word: "roll out", ipa: "/roʊl aʊt/", type: "phrasal verb", meaning: "triển khai dần (Ngày 38)" },
      { word: "feature flag", ipa: "/ˈfiːtʃər flæɡ/", type: "n", meaning: "công tắc bật/tắt tính năng (Ngày 38)" },
      { word: "flag a risk", ipa: "/flæɡ ə rɪsk/", type: "phrase", meaning: "cảnh báo một rủi ro (Ngày 39)" },
      { word: "push back", ipa: "/pʊʃ bæk/", type: "phrasal verb", meaning: "lùi lịch (Ngày 39)" },
      { word: "keep someone posted", ipa: "/kiːp ˈsʌmwʌn ˈpoʊstɪd/", type: "phrase", meaning: "cập nhật tình hình cho ai (Ngày 39)" },
      { word: "carry over", ipa: "/ˈkæri ˈoʊvər/", type: "phrasal verb", meaning: "chuyển sang sprint sau (Ngày 40)" },
      { word: "stakeholder", ipa: "/ˈsteɪkhoʊldər/", type: "n", meaning: "bên liên quan (Ngày 40)" }
    ],
    grammar: [
      {
        sentence: "This week was all about updates, from a quick status message to a full sprint review.",
        explain: "<b>be all about + N</b> = xoay quanh. <b>from A to B</b> liệt kê phạm vi, từ Ngày 36 (cập nhật nhanh) đến Ngày 40 (sprint review)."
      },
      {
        sentence: "When I'm not completely sure about a date, I say 'It should be ready by Thursday' instead of making a promise.",
        explain: "Ôn <b>should + V</b> cho dự đoán khá chắc và <b>by + mốc</b> (Ngày 36). <b>instead of + V-ing</b> = thay vì."
      },
      {
        sentence: "I use 'I'm going to' for plans I've already made and 'I'll' for decisions I make on the spot.",
        explain: "Ôn trọng tâm của tuần: <b>be going to</b> = kế hoạch có trước, <b>will</b> = quyết định tức thời / lời hứa (Ngày 36–40). <b>on the spot</b> = ngay tại chỗ."
      },
      {
        sentence: "On our Jira board, a ticket moves from 'To Do' to 'In Progress', then to 'In Review', and finally to 'Done'.",
        explain: "Ôn các trạng thái ticket (Ngày 37). Chuỗi trình tự <b>from... to..., then..., and finally...</b>. <b>Hiện tại đơn</b> mô tả quy trình."
      },
      {
        sentence: "If QA finds a problem after the fix, the ticket gets reopened and goes back to the developer.",
        explain: "Ôn <b>reopen</b> (Ngày 37). Điều kiện loại 0 <b>If + hiện tại, hiện tại</b> cho quy trình luôn đúng. <b>get + V3</b> là bị động thân mật."
      },
      {
        sentence: "When a big feature goes live, we usually roll it out gradually behind a feature flag.",
        explain: "Ôn <b>go live, roll out, feature flag</b> (Ngày 38). Phrasal verb tách được: <b>roll it out</b>. Trạng từ tần suất <b>usually</b> đứng trước động từ thường."
      },
      {
        sentence: "'So far, so good' is a natural way to say that a release is going smoothly.",
        explain: "Ôn <b>So far</b> (Ngày 36, 38). Cấu trúc <b>a + adj + way to + V</b> = một cách để... <b>go smoothly</b> = diễn ra suôn sẻ."
      },
      {
        sentence: "To soften bad news, I start with 'I'm afraid' or 'Unfortunately' and then offer a solution.",
        explain: "Ôn cách làm mềm tin xấu <b>I'm afraid (that)...</b>, <b>Unfortunately,...</b> (Ngày 39). <b>To + V</b> đầu câu chỉ mục đích."
      },
      {
        sentence: "Saying 'I should have raised this earlier' is an honest and professional way to admit a mistake.",
        explain: "Ôn <b>should have + V3</b> = lẽ ra nên (Ngày 39). Danh động từ <b>Saying...</b> làm chủ ngữ, đi với động từ số ít <b>is</b>."
      },
      {
        sentence: "In a sprint review, I cover what we completed, what's carrying over, and what we're going to focus on next.",
        explain: "Ôn <b>carry over</b>, <b>focus on</b> (Ngày 40). Ba mệnh đề danh từ <b>what...</b> song song với ba thì: quá khứ, tiếp diễn, <b>going to</b>."
      }
    ],
    speaking: [
      {
        cues: "status / percent / should be ready",
        question: "Give a short status update on something you're working on this week.",
        vi: "Hãy cập nhật ngắn về một việc bạn đang làm trong tuần này.",
        hint: "Ôn Ngày 36: <b>It's about X% done... It should be ready by...</b>"
      },
      {
        cues: "going to vs will / example",
        question: "Can you give one example with 'I'm going to' and one with 'I'll' from your work?",
        vi: "Bạn cho một ví dụ với 'I'm going to' và một ví dụ với 'I'll' từ công việc của bạn nhé?",
        hint: "Ôn trọng tâm tuần: <b>I'm going to</b> (kế hoạch) và <b>I'll</b> (quyết định ngay / lời hứa)."
      },
      {
        cues: "ticket / reopened / blocked",
        question: "Describe the journey of a ticket that got reopened or blocked.",
        vi: "Mô tả hành trình của một ticket từng bị mở lại hoặc bị chặn.",
        hint: "Ôn Ngày 37: <b>It was blocked by...</b>, <b>It got reopened because...</b>"
      },
      {
        cues: "release / rollout / so far",
        question: "Tell your team how a new release is going on its first day.",
        vi: "Hãy báo cho nhóm biết đợt phát hành mới đang diễn ra thế nào trong ngày đầu tiên.",
        hint: "Ôn Ngày 38: <b>So far, ... haven't seen...</b> và <b>If..., we'll increase the rollout...</b>"
      },
      {
        cues: "bad news / soften / solution",
        question: "Practice telling your PM some bad news in a soft and professional way.",
        vi: "Luyện báo tin xấu cho PM một cách nhẹ nhàng và chuyên nghiệp.",
        hint: "Ôn Ngày 39: <b>I'm afraid..., but the good news is that...</b> và <b>Would it help if...?</b>"
      },
      {
        cues: "sprint review / completed / carrying over",
        question: "Summarize your last sprint in three or four sentences.",
        vi: "Tóm tắt sprint vừa rồi của bạn trong ba bốn câu.",
        hint: "Ôn Ngày 40: <b>We completed X out of Y..., ... are carrying over..., Next sprint, we're going to...</b>"
      },
      {
        cues: "most useful / phrase / this week",
        question: "Which phrase from this week will you use most often at work, and why?",
        vi: "Cụm từ nào trong tuần này bạn sẽ dùng thường xuyên nhất ở chỗ làm, và vì sao?",
        hint: "Dùng <b>I think I'll use... most often because...</b>"
      }
    ]
  },
  {
    date: "2027-01-10",
    topic: "Ôn tập tuần Dev 3: Luyện nói tổng hợp (Dev Week 3 Review 2)",
    sentences: [
      {
        en: "Although the checkout API is about 90% done, I can't move the ticket to 'In Review' because one test is still failing.",
        ipa: "/ɔːlˈðoʊ ðə ˈtʃɛkaʊt ˌeɪ piː ˈaɪ ɪz əˈbaʊt ˈnaɪnti pərˈsɛnt dʌn, aɪ kænt muːv ðə ˈtɪkɪt tu ɪn rɪˈvjuː bɪˈkɔːz wʌn tɛst ɪz stɪl ˈfeɪlɪŋ/",
        vi: "Mặc dù API thanh toán đã xong khoảng 90%, mình chưa thể chuyển ticket sang 'In Review' vì vẫn còn một test bị lỗi."
      },
      {
        en: "As soon as Mai approves the fix, I'll close the ticket and tell Sarah that it's ready to ship.",
        ipa: "/æz suːn æz maɪ əˈpruːvz ðə fɪks, aɪl kloʊz ðə ˈtɪkɪt ənd tɛl ˈsɛrə ðæt ɪts ˈrɛdi tu ʃɪp/",
        vi: "Ngay khi Mai duyệt bản sửa, mình sẽ đóng ticket và báo Sarah là đã sẵn sàng phát hành."
      },
      {
        en: "The wishlist launch went smoothly; however, the payment integration is still at risk because of the bank's sandbox.",
        ipa: "/ðə ˈwɪʃlɪst lɔːntʃ wɛnt ˈsmuːðli; haʊˈɛvər, ðə ˈpeɪmənt ˌɪntɪˈɡreɪʃən ɪz stɪl æt rɪsk bɪˈkɔːz ʌv ðə bæŋks ˈsændbɑːks/",
        vi: "Đợt ra mắt danh sách yêu thích diễn ra suôn sẻ; tuy nhiên, phần tích hợp thanh toán vẫn đang có rủi ro vì sandbox của ngân hàng."
      },
      {
        en: "In addition to updating Jira every day, I'm going to send Sarah a short summary every Friday.",
        ipa: "/ɪn əˈdɪʃən tu ʌpˈdeɪtɪŋ ˈdʒɪrə ˈɛvri deɪ, aɪm ˈɡoʊɪŋ tu sɛnd ˈsɛrə ə ʃɔːrt ˈsʌməri ˈɛvri ˈfraɪdeɪ/",
        vi: "Ngoài việc cập nhật Jira mỗi ngày, mình sẽ gửi Sarah một bản tóm tắt ngắn vào mỗi thứ Sáu."
      },
      {
        en: "No matter how confident I am about an estimate, I always add a buffer in case something unexpected happens.",
        ipa: "/noʊ ˈmætər haʊ ˈkɑːnfɪdənt aɪ æm əˈbaʊt ən ˈɛstɪmət, aɪ ˈɔːlweɪz æd ə ˈbʌfər ɪn keɪs ˈsʌmθɪŋ ˌʌnɪkˈspɛktɪd ˈhæpənz/",
        vi: "Dù tự tin đến đâu về một ước tính, mình luôn cộng thêm thời gian dự phòng phòng khi có chuyện bất ngờ."
      },
      {
        en: "Since the feature is behind a feature flag, we can release it on time, even if the refund option isn't finished.",
        ipa: "/sɪns ðə ˈfiːtʃər ɪz bɪˈhaɪnd ə ˈfiːtʃər flæɡ, wi kæn rɪˈliːs ɪt ɑːn taɪm, ˈiːvən ɪf ðə ˈriːfʌnd ˈɑːpʃən ɪznt ˈfɪnɪʃt/",
        vi: "Vì tính năng nằm sau feature flag, tụi mình vẫn phát hành đúng hạn được, kể cả khi phần hoàn tiền chưa xong."
      },
      {
        en: "Whereas good news can wait until the sprint review, bad news should reach the PM right away.",
        ipa: "/wɛrˈæz ɡʊd nuːz kæn weɪt ənˈtɪl ðə sprɪnt rɪˈvjuː, bæd nuːz ʃʊd riːtʃ ðə ˌpiː ˈɛm raɪt əˈweɪ/",
        vi: "Trong khi tin tốt có thể đợi đến buổi sprint review, thì tin xấu nên đến tai PM ngay lập tức."
      },
      {
        en: "If the bank replies by Monday, the delayed tickets won't need to carry over to the next sprint.",
        ipa: "/ɪf ðə bæŋk rɪˈplaɪz baɪ ˈmʌndeɪ, ðə dɪˈleɪd ˈtɪkɪts woʊnt niːd tu ˈkæri ˈoʊvər tu ðə nɛkst sprɪnt/",
        vi: "Nếu ngân hàng phản hồi trước thứ Hai, các ticket bị chậm sẽ không cần chuyển sang sprint sau."
      },
      {
        en: "Because I flagged the risk early, Sarah had enough time to adjust the release plan with the stakeholders.",
        ipa: "/bɪˈkɔːz aɪ flæɡd ðə rɪsk ˈɜːrli, ˈsɛrə hæd ɪˈnʌf taɪm tu əˈdʒʌst ðə rɪˈliːs plæn wɪð ðə ˈsteɪkhoʊldərz/",
        vi: "Vì mình đã cảnh báo rủi ro sớm, Sarah có đủ thời gian để điều chỉnh kế hoạch phát hành với các bên liên quan."
      },
      {
        en: "Overall, clear updates build trust, whether the news is good, bad, or somewhere in between.",
        ipa: "/ˌoʊvərˈɔːl, klɪr ˈʌpdeɪts bɪld trʌst, ˈwɛðər ðə nuːz ɪz ɡʊd, bæd, ɔːr ˈsʌmwɛr ɪn bɪˈtwiːn/",
        vi: "Nhìn chung, cập nhật rõ ràng giúp xây dựng lòng tin, dù tin đó tốt, xấu hay lưng chừng."
      }
    ],
    vocabulary: [
      { word: "although", ipa: "/ɔːlˈðoʊ/", type: "conj", meaning: "mặc dù" },
      { word: "as soon as", ipa: "/æz suːn æz/", type: "conj", meaning: "ngay khi" },
      { word: "however", ipa: "/haʊˈɛvər/", type: "adv", meaning: "tuy nhiên" },
      { word: "at risk", ipa: "/æt rɪsk/", type: "phrase", meaning: "có nguy cơ, đang gặp rủi ro" },
      { word: "in addition to + V-ing", ipa: "/ɪn əˈdɪʃən tu/", type: "phrase", meaning: "ngoài việc... ra" },
      { word: "no matter how", ipa: "/noʊ ˈmætər haʊ/", type: "phrase", meaning: "dù ... đến đâu" },
      { word: "buffer", ipa: "/ˈbʌfər/", type: "n", meaning: "khoảng dự phòng (thời gian)" },
      { word: "in case", ipa: "/ɪn keɪs/", type: "conj", meaning: "phòng khi" },
      { word: "since", ipa: "/sɪns/", type: "conj", meaning: "vì, bởi vì" },
      { word: "even if", ipa: "/ˈiːvən ɪf/", type: "conj", meaning: "kể cả khi, ngay cả nếu" },
      { word: "whereas", ipa: "/wɛrˈæz/", type: "conj", meaning: "trong khi (đối lập)" },
      { word: "adjust", ipa: "/əˈdʒʌst/", type: "v", meaning: "điều chỉnh" },
      { word: "build trust", ipa: "/bɪld trʌst/", type: "phrase", meaning: "xây dựng lòng tin" },
      { word: "whether... or...", ipa: "/ˈwɛðər ɔːr/", type: "conj", meaning: "dù là ... hay ..." }
    ],
    grammar: [
      {
        sentence: "Although the checkout API is about 90% done, I can't move the ticket to 'In Review' because one test is still failing.",
        explain: "<b>Although</b> (tương phản) + <b>because</b> (lý do) trong cùng một câu. Nối cập nhật tiến độ (Ngày 36) với trạng thái ticket (Ngày 37)."
      },
      {
        sentence: "As soon as Mai approves the fix, I'll close the ticket and tell Sarah that it's ready to ship.",
        explain: "<b>As soon as + hiện tại đơn, will + V</b> (không dùng <b>will</b> sau <b>as soon as</b>). Nối Ngày 37 (duyệt ticket) với Ngày 38 (phát hành)."
      },
      {
        sentence: "The wishlist launch went smoothly; however, the payment integration is still at risk because of the bank's sandbox.",
        explain: "<b>; however,</b> nối hai mệnh đề độc lập tương phản: tin tốt (Ngày 38) và tin xấu (Ngày 39). <b>because of + N</b>."
      },
      {
        sentence: "In addition to updating Jira every day, I'm going to send Sarah a short summary every Friday.",
        explain: "<b>In addition to + V-ing</b> (<b>to</b> là giới từ nên đi với V-ing). <b>send + người + vật</b>. Nối Jira (Ngày 37) với báo cáo tuần (Ngày 40)."
      },
      {
        sentence: "No matter how confident I am about an estimate, I always add a buffer in case something unexpected happens.",
        explain: "<b>No matter how + adj + S + V</b> = dù ... đến đâu. <b>in case + hiện tại đơn</b> = phòng khi. Nối ước tính (Ngày 36) với rủi ro (Ngày 39)."
      },
      {
        sentence: "Since the feature is behind a feature flag, we can release it on time, even if the refund option isn't finished.",
        explain: "<b>Since</b> = vì (lý do đã biết). <b>even if</b> = kể cả khi. Nối feature flag (Ngày 38) với giải pháp khi gặp vấn đề (Ngày 39)."
      },
      {
        sentence: "Whereas good news can wait until the sprint review, bad news should reach the PM right away.",
        explain: "<b>Whereas</b> = trong khi (so sánh đối lập hai ý). <b>can</b> vs <b>should</b>. Nối Ngày 38, 39 và 40."
      },
      {
        sentence: "If the bank replies by Monday, the delayed tickets won't need to carry over to the next sprint.",
        explain: "Câu điều kiện loại 1 dạng phủ định <b>won't need to + V</b>. Nối rủi ro (Ngày 39) với <b>carry over</b> (Ngày 40)."
      },
      {
        sentence: "Because I flagged the risk early, Sarah had enough time to adjust the release plan with the stakeholders.",
        explain: "<b>Because</b> đứng đầu câu, có dấu phẩy ngăn cách. <b>enough + N + to V</b>. Nối <b>flag a risk</b> (Ngày 39) với <b>stakeholders</b> (Ngày 40)."
      },
      {
        sentence: "Overall, clear updates build trust, whether the news is good, bad, or somewhere in between.",
        explain: "<b>Overall,</b> để tổng kết. <b>whether A, B, or C</b> = dù là A, B hay C. Tổng kết cả năm chủ đề cập nhật tiến độ của tuần."
      }
    ],
    speaking: [
      {
        cues: "although / almost done / ticket status",
        question: "Describe a task that is almost done but can't be closed yet. What's stopping it?",
        vi: "Mô tả một việc gần xong nhưng chưa thể đóng. Điều gì đang cản nó?",
        hint: "Kết hợp tiến độ (Ngày 36) và trạng thái ticket (Ngày 37), dùng <b>Although..., ... because...</b>"
      },
      {
        cues: "good news + bad news / however",
        question: "Give your PM one piece of good news and one piece of bad news in the same update.",
        vi: "Báo cho PM một tin tốt và một tin xấu trong cùng một lần cập nhật.",
        hint: "Kết hợp Ngày 38 và Ngày 39, dùng <b>...; however, ...</b> hoặc <b>The good news is that...</b>"
      },
      {
        cues: "as soon as / approved / release",
        question: "What will happen to your feature as soon as the code review is done?",
        vi: "Chuyện gì sẽ xảy ra với tính năng của bạn ngay khi review code xong?",
        hint: "Kết hợp Ngày 37 và Ngày 38, dùng <b>As soon as..., I'll...</b>"
      },
      {
        cues: "no matter how / estimate / risk",
        question: "How do you give an estimate when you know there are risks in the project?",
        vi: "Bạn đưa ra ước tính thế nào khi biết dự án có rủi ro?",
        hint: "Kết hợp Ngày 36 và Ngày 39, dùng <b>No matter how..., I always... in case...</b>"
      },
      {
        cues: "whereas / good news / bad news / when",
        question: "When should you share good news, and when should you share bad news?",
        vi: "Khi nào nên chia sẻ tin tốt, và khi nào nên chia sẻ tin xấu?",
        hint: "Kết hợp Ngày 38, 39 và 40, dùng <b>Whereas..., ...</b>"
      },
      {
        cues: "risk / carry over / sprint review",
        question: "If a risk delays your work, how do you explain it in the sprint review?",
        vi: "Nếu một rủi ro làm chậm công việc, bạn giải thích nó trong sprint review thế nào?",
        hint: "Kết hợp Ngày 39 và Ngày 40, dùng <b>Because of..., ... are carrying over... Next sprint, we're going to...</b>"
      },
      {
        cues: "in addition to / updates / trust",
        question: "Apart from Jira, how do you keep your team and PM informed, and why does it matter?",
        vi: "Ngoài Jira, bạn giữ cho nhóm và PM nắm thông tin bằng cách nào, và vì sao điều đó quan trọng?",
        hint: "Kết hợp Ngày 37 và Ngày 40, dùng <b>In addition to + V-ing...</b> và <b>... because clear updates build trust</b>"
      }
    ]
  },
  {
    date: "2027-01-11",
    topic: "Mô tả một lỗi (Describing a Bug)",
    sentences: [
      {
        en: "This morning, Mai reported a bug on the checkout page of our e-commerce app.",
        ipa: "/ðɪs ˈmɔːrnɪŋ, maɪ rɪˈpɔːrtɪd ə bʌɡ ɑːn ðə ˈtʃɛkaʊt peɪdʒ ʌv ˈaʊər ˌiːˈkɑːmərs æp/",
        vi: "Sáng nay, Mai báo một lỗi ở trang thanh toán của ứng dụng thương mại điện tử của chúng tôi."
      },
      {
        en: "When a customer clicks the 'Pay now' button, the page freezes and nothing happens.",
        ipa: "/wɛn ə ˈkʌstəmər klɪks ðə peɪ naʊ ˈbʌtən, ðə peɪdʒ ˈfriːzɪz ənd ˈnʌθɪŋ ˈhæpənz/",
        vi: "Khi khách hàng bấm nút 'Thanh toán ngay', trang bị đứng và không có gì xảy ra."
      },
      {
        en: "The expected behavior is that the user should see a confirmation screen within two seconds.",
        ipa: "/ði ɪkˈspɛktɪd bɪˈheɪvjər ɪz ðæt ðə ˈjuːzər ʃʊd siː ə ˌkɑːnfərˈmeɪʃən skriːn wɪˈðɪn tuː ˈsɛkəndz/",
        vi: "Hành vi mong đợi là người dùng sẽ thấy màn hình xác nhận trong vòng hai giây."
      },
      {
        en: "However, the actual behavior is a blank screen with a loading icon that never stops spinning.",
        ipa: "/haʊˈɛvər, ði ˈæktʃuəl bɪˈheɪvjər ɪz ə blæŋk skriːn wɪð ə ˈloʊdɪŋ ˈaɪkɑːn ðæt ˈnɛvər stɑːps ˈspɪnɪŋ/",
        vi: "Tuy nhiên, hành vi thực tế là một màn hình trắng với biểu tượng tải cứ quay mãi không dừng."
      },
      {
        en: "In the browser console, there is an error message that says '500 Internal Server Error'.",
        ipa: "/ɪn ðə ˈbraʊzər ˈkɑːnsoʊl, ðɛr ɪz ən ˈɛrər ˈmɛsɪdʒ ðæt sɛz faɪv ˈhʌndrəd ɪnˈtɜːrnəl ˈsɜːrvər ˈɛrər/",
        vi: "Trong console của trình duyệt có một thông báo lỗi ghi '500 Internal Server Error'."
      },
      {
        en: "The bug doesn't happen every time; it only occurs when the cart has more than ten items.",
        ipa: "/ðə bʌɡ ˈdʌzənt ˈhæpən ˈɛvri taɪm; ɪt ˈoʊnli əˈkɜːrz wɛn ðə kɑːrt hæz mɔːr ðæn tɛn ˈaɪtəmz/",
        vi: "Lỗi không phải lúc nào cũng xảy ra; nó chỉ xuất hiện khi giỏ hàng có hơn mười sản phẩm."
      },
      {
        en: "Mai attached a screenshot and a short screen recording so that I could see exactly what went wrong.",
        ipa: "/maɪ əˈtætʃt ə ˈskriːnʃɑːt ənd ə ʃɔːrt skriːn rɪˈkɔːrdɪŋ soʊ ðæt aɪ kʊd siː ɪɡˈzæktli wʌt wɛnt rɔːŋ/",
        vi: "Mai đính kèm một ảnh chụp màn hình và một đoạn quay màn hình ngắn để tôi thấy chính xác chỗ nào bị sai."
      },
      {
        en: "A good bug report describes what you did, what you expected, and what actually happened.",
        ipa: "/ə ɡʊd bʌɡ rɪˈpɔːrt dɪˈskraɪbz wʌt ju dɪd, wʌt ju ɪkˈspɛktɪd, ənd wʌt ˈæktʃuəli ˈhæpənd/",
        vi: "Một báo cáo lỗi tốt mô tả bạn đã làm gì, bạn mong đợi điều gì, và điều gì thực sự đã xảy ra."
      },
      {
        en: "Instead of writing 'It doesn't work', I always try to be as specific as possible.",
        ipa: "/ɪnˈstɛd ʌv ˈraɪtɪŋ ɪt ˈdʌzənt wɜːrk, aɪ ˈɔːlweɪz traɪ tu bi æz spəˈsɪfɪk æz ˈpɑːsəbəl/",
        vi: "Thay vì viết 'Nó không chạy', tôi luôn cố gắng mô tả càng cụ thể càng tốt."
      },
      {
        en: "I replied to Mai, 'Thanks for the detailed report. I'll take a look right away.'",
        ipa: "/aɪ rɪˈplaɪd tu maɪ, θæŋks fɔːr ðə dɪˈteɪld rɪˈpɔːrt. aɪl teɪk ə lʊk raɪt əˈweɪ/",
        vi: "Tôi trả lời Mai: 'Cảm ơn bạn vì báo cáo chi tiết. Mình sẽ xem ngay.'"
      }
    ],
    vocabulary: [
      { word: "report a bug", ipa: "/rɪˈpɔːrt ə bʌɡ/", type: "phrase", meaning: "báo lỗi" },
      { word: "checkout page", ipa: "/ˈtʃɛkaʊt peɪdʒ/", type: "n", meaning: "trang thanh toán" },
      { word: "freeze", ipa: "/friːz/", type: "v", meaning: "bị đứng, treo (màn hình, ứng dụng)" },
      { word: "expected behavior", ipa: "/ɪkˈspɛktɪd bɪˈheɪvjər/", type: "n", meaning: "hành vi mong đợi (kết quả đúng)" },
      { word: "actual behavior", ipa: "/ˈæktʃuəl bɪˈheɪvjər/", type: "n", meaning: "hành vi thực tế (kết quả đang xảy ra)" },
      { word: "confirmation screen", ipa: "/ˌkɑːnfərˈmeɪʃən skriːn/", type: "n", meaning: "màn hình xác nhận" },
      { word: "blank screen", ipa: "/blæŋk skriːn/", type: "n", meaning: "màn hình trắng, trống" },
      { word: "browser console", ipa: "/ˈbraʊzər ˈkɑːnsoʊl/", type: "n", meaning: "cửa sổ console của trình duyệt" },
      { word: "error message", ipa: "/ˈɛrər ˈmɛsɪdʒ/", type: "n", meaning: "thông báo lỗi" },
      { word: "occur", ipa: "/əˈkɜːr/", type: "v", meaning: "xảy ra, xuất hiện" },
      { word: "screenshot", ipa: "/ˈskriːnʃɑːt/", type: "n", meaning: "ảnh chụp màn hình" },
      { word: "screen recording", ipa: "/skriːn rɪˈkɔːrdɪŋ/", type: "n", meaning: "video quay màn hình" },
      { word: "go wrong", ipa: "/ɡoʊ rɔːŋ/", type: "phrase", meaning: "bị trục trặc, có sự cố" },
      { word: "specific", ipa: "/spəˈsɪfɪk/", type: "adj", meaning: "cụ thể, rõ ràng" },
      { word: "take a look", ipa: "/teɪk ə lʊk/", type: "phrase", meaning: "xem qua, kiểm tra" }
    ],
    grammar: [
      {
        sentence: "This morning, Mai reported a bug on the checkout page of our e-commerce app.",
        explain: "Thì <b>quá khứ đơn</b> (<b>reported</b>) với <b>this morning</b> khi buổi sáng đã qua. Cụm <b>report a bug</b> = báo lỗi; giới từ <b>on the ... page</b> cho trang web."
      },
      {
        sentence: "When a customer clicks the 'Pay now' button, the page freezes and nothing happens.",
        explain: "Cấu trúc <b>When + hiện tại đơn, hiện tại đơn</b> để mô tả lỗi: <b>khi làm X thì xảy ra Y</b>. Đây là mẫu câu chuẩn khi báo bug: <b>When I click..., it crashes/freezes</b>."
      },
      {
        sentence: "The expected behavior is that the user should see a confirmation screen within two seconds.",
        explain: "Mẫu <b>The expected behavior is that + mệnh đề</b> để nói kết quả đúng. <b>should + V</b> = lẽ ra phải. <b>within + thời gian</b> = trong vòng."
      },
      {
        sentence: "However, the actual behavior is a blank screen with a loading icon that never stops spinning.",
        explain: "Cặp đối lập <b>expected behavior</b> và <b>actual behavior</b>, nối bằng <b>However,</b>. Mệnh đề quan hệ <b>that never stops</b>; <b>stop + V-ing</b> = ngừng làm gì."
      },
      {
        sentence: "In the browser console, there is an error message that says '500 Internal Server Error'.",
        explain: "<b>There is + N</b> để nói có cái gì. Cách trích dẫn thông báo lỗi: <b>an error message that says '...'</b> (dùng động từ <b>say</b> cho chữ viết)."
      },
      {
        sentence: "The bug doesn't happen every time; it only occurs when the cart has more than ten items.",
        explain: "Phủ định hiện tại đơn <b>doesn't happen</b>. Mẫu nêu điều kiện xảy ra lỗi: <b>it only occurs when + mệnh đề</b>. <b>more than + số</b> = hơn."
      },
      {
        sentence: "Mai attached a screenshot and a short screen recording so that I could see exactly what went wrong.",
        explain: "<b>so that + S + could + V</b> chỉ mục đích trong quá khứ. Câu hỏi gián tiếp <b>what went wrong</b> (không đảo ngữ) làm tân ngữ của <b>see</b>."
      },
      {
        sentence: "A good bug report describes what you did, what you expected, and what actually happened.",
        explain: "Ba mệnh đề danh từ song song <b>what you did, what you expected, and what actually happened</b> — khung ba phần của một báo cáo lỗi."
      },
      {
        sentence: "Instead of writing 'It doesn't work', I always try to be as specific as possible.",
        explain: "<b>Instead of + V-ing</b> = thay vì. So sánh bằng <b>as + adj + as possible</b> = càng ... càng tốt. <b>try to + V</b> = cố gắng."
      },
      {
        sentence: "I replied to Mai, 'Thanks for the detailed report. I'll take a look right away.'",
        explain: "<b>reply to + người</b>. <b>Thanks for + N</b>. <b>I'll + V</b> (will) cho quyết định/hứa hẹn ngay lúc nói. Cụm hay dùng: <b>I'll take a look right away</b>."
      }
    ],
    speaking: [
      {
        cues: "bug / recently / app",
        question: "Can you describe a bug you found or fixed recently?",
        vi: "Bạn có thể mô tả một lỗi mà bạn đã phát hiện hoặc sửa gần đây không?",
        hint: "Dùng <b>When I + V..., the app + V(s)...</b> để mô tả lỗi."
      },
      {
        cues: "expected behavior / actual behavior / difference",
        question: "What was the expected behavior, and what actually happened instead?",
        vi: "Hành vi mong đợi là gì, và điều gì thực sự đã xảy ra?",
        hint: "Dùng <b>The expected behavior is that...</b> và <b>However, the actual behavior is...</b>"
      },
      {
        cues: "error message / console / say",
        question: "Did you see any error message? What did it say?",
        vi: "Bạn có thấy thông báo lỗi nào không? Nó ghi gì?",
        hint: "Dùng <b>There was an error message that said '...'</b>"
      },
      {
        cues: "every time / only when / happen",
        question: "Does the bug happen every time, or only in certain situations?",
        vi: "Lỗi xảy ra mọi lúc hay chỉ trong một số tình huống nhất định?",
        hint: "Dùng <b>It only occurs when + mệnh đề</b>."
      },
      {
        cues: "screenshot / recording / attach / why",
        question: "Why is it helpful to attach a screenshot or a screen recording to a bug report?",
        vi: "Tại sao đính kèm ảnh chụp hoặc video quay màn hình vào báo cáo lỗi lại hữu ích?",
        hint: "Dùng <b>so that + S + can + V</b>."
      },
      {
        cues: "good bug report / include / what",
        question: "In your opinion, what should a good bug report include?",
        vi: "Theo bạn, một báo cáo lỗi tốt nên có những gì?",
        hint: "Dùng ba mệnh đề song song <b>what you did, what you expected, and what happened</b>."
      },
      {
        cues: "vague report / 'it doesn't work' / react",
        question: "How do you react when someone just tells you, 'It doesn't work'?",
        vi: "Bạn phản ứng thế nào khi ai đó chỉ nói với bạn 'Nó không chạy'?",
        hint: "Dùng <b>Instead of + V-ing, I ask them to...</b> và <b>as specific as possible</b>."
      }
    ]
  },
  {
    date: "2027-01-12",
    topic: "Các bước tái hiện lỗi (Steps to Reproduce)",
    sentences: [
      {
        en: "Before David can fix a bug, he needs to reproduce it on his own machine.",
        ipa: "/bɪˈfɔːr ˈdeɪvɪd kæn fɪks ə bʌɡ, hi niːdz tu ˌriːprəˈduːs ɪt ɑːn hɪz oʊn məˈʃiːn/",
        vi: "Trước khi David có thể sửa một lỗi, anh ấy cần tái hiện được nó trên máy của mình."
      },
      {
        en: "That's why every ticket on our team must include clear steps to reproduce.",
        ipa: "/ðæts waɪ ˈɛvri ˈtɪkɪt ɑːn ˈaʊər tiːm mʌst ɪnˈkluːd klɪr stɛps tu ˌriːprəˈduːs/",
        vi: "Đó là lý do mỗi ticket trong nhóm chúng tôi đều phải có các bước tái hiện lỗi rõ ràng."
      },
      {
        en: "First, log in with a test account and add any product to the cart.",
        ipa: "/fɜːrst, lɔːɡ ɪn wɪð ə tɛst əˈkaʊnt ənd æd ˈɛni ˈprɑːdʌkt tu ðə kɑːrt/",
        vi: "Đầu tiên, đăng nhập bằng một tài khoản thử nghiệm và thêm một sản phẩm bất kỳ vào giỏ hàng."
      },
      {
        en: "Next, go to the checkout page and change the shipping address.",
        ipa: "/nɛkst, ɡoʊ tu ðə ˈtʃɛkaʊt peɪdʒ ənd tʃeɪndʒ ðə ˈʃɪpɪŋ ˈædrɛs/",
        vi: "Tiếp theo, vào trang thanh toán và đổi địa chỉ giao hàng."
      },
      {
        en: "Then apply a discount code and refresh the page before you click 'Place order'.",
        ipa: "/ðɛn əˈplaɪ ə ˈdɪskaʊnt koʊd ənd rɪˈfrɛʃ ðə peɪdʒ bɪˈfɔːr ju klɪk pleɪs ˈɔːrdər/",
        vi: "Sau đó, nhập mã giảm giá và tải lại trang trước khi bấm 'Đặt hàng'."
      },
      {
        en: "After that, you'll notice that the discount has disappeared from the total price.",
        ipa: "/ˈæftər ðæt, jul ˈnoʊtɪs ðæt ðə ˈdɪskaʊnt hæz ˌdɪsəˈpɪrd frʌm ðə ˈtoʊtəl praɪs/",
        vi: "Sau bước đó, bạn sẽ thấy khoản giảm giá đã biến mất khỏi tổng tiền."
      },
      {
        en: "Mai also writes down the environment, such as the browser version, the operating system, and the device.",
        ipa: "/maɪ ˈɔːlsoʊ raɪts daʊn ði ɪnˈvaɪrənmənt, sʌtʃ æz ðə ˈbraʊzər ˈvɜːrʒən, ði ˈɑːpəreɪtɪŋ ˈsɪstəm, ənd ðə dɪˈvaɪs/",
        vi: "Mai cũng ghi lại môi trường kiểm thử, chẳng hạn như phiên bản trình duyệt, hệ điều hành và thiết bị."
      },
      {
        en: "For example, this bug happens in Safari on an iPhone, but not in Chrome on a laptop.",
        ipa: "/fɔːr ɪɡˈzæmpəl, ðɪs bʌɡ ˈhæpənz ɪn səˈfɑːri ɑːn ən ˈaɪfoʊn, bʌt nɑːt ɪn kroʊm ɑːn ə ˈlæptɑːp/",
        vi: "Ví dụ, lỗi này xảy ra trên Safari ở iPhone, nhưng không xảy ra trên Chrome ở laptop."
      },
      {
        en: "I tried to reproduce it on the staging server, but I couldn't make it happen.",
        ipa: "/aɪ traɪd tu ˌriːprəˈduːs ɪt ɑːn ðə ˈsteɪdʒɪŋ ˈsɜːrvər, bʌt aɪ ˈkʊdənt meɪk ɪt ˈhæpən/",
        vi: "Tôi đã thử tái hiện lỗi trên máy chủ staging, nhưng không làm nó xảy ra được."
      },
      {
        en: "So I asked her, 'Could you check whether it still happens after you clear your cache?'",
        ipa: "/soʊ aɪ æskt hɜːr, kʊd ju tʃɛk ˈwɛðər ɪt stɪl ˈhæpənz ˈæftər ju klɪr jʊr kæʃ/",
        vi: "Vì vậy tôi hỏi cô ấy: 'Bạn kiểm tra giúp mình xem sau khi xóa bộ nhớ đệm thì lỗi có còn không nhé?'"
      }
    ],
    vocabulary: [
      { word: "reproduce", ipa: "/ˌriːprəˈduːs/", type: "v", meaning: "tái hiện (lỗi)" },
      { word: "steps to reproduce", ipa: "/stɛps tu ˌriːprəˈduːs/", type: "phrase", meaning: "các bước tái hiện lỗi" },
      { word: "ticket", ipa: "/ˈtɪkɪt/", type: "n", meaning: "phiếu công việc / phiếu báo lỗi (Jira...)" },
      { word: "log in", ipa: "/lɔːɡ ɪn/", type: "phrasal verb", meaning: "đăng nhập" },
      { word: "test account", ipa: "/tɛst əˈkaʊnt/", type: "n", meaning: "tài khoản thử nghiệm" },
      { word: "shipping address", ipa: "/ˈʃɪpɪŋ ˈædrɛs/", type: "n", meaning: "địa chỉ giao hàng" },
      { word: "apply a discount code", ipa: "/əˈplaɪ ə ˈdɪskaʊnt koʊd/", type: "phrase", meaning: "áp dụng mã giảm giá" },
      { word: "refresh", ipa: "/rɪˈfrɛʃ/", type: "v", meaning: "tải lại (trang)" },
      { word: "disappear", ipa: "/ˌdɪsəˈpɪr/", type: "v", meaning: "biến mất" },
      { word: "environment", ipa: "/ɪnˈvaɪrənmənt/", type: "n", meaning: "môi trường (chạy/kiểm thử phần mềm)" },
      { word: "operating system", ipa: "/ˈɑːpəreɪtɪŋ ˈsɪstəm/", type: "n", meaning: "hệ điều hành" },
      { word: "device", ipa: "/dɪˈvaɪs/", type: "n", meaning: "thiết bị" },
      { word: "staging server", ipa: "/ˈsteɪdʒɪŋ ˈsɜːrvər/", type: "n", meaning: "máy chủ staging (môi trường thử trước khi lên production)" },
      { word: "clear the cache", ipa: "/klɪr ðə kæʃ/", type: "phrase", meaning: "xóa bộ nhớ đệm" }
    ],
    grammar: [
      {
        sentence: "Before David can fix a bug, he needs to reproduce it on his own machine.",
        explain: "<b>Before + S + can + V</b> = trước khi ai có thể làm gì. <b>need to + V</b> = cần. <b>on + one's own machine</b> = trên máy của chính mình."
      },
      {
        sentence: "That's why every ticket on our team must include clear steps to reproduce.",
        explain: "<b>That's why + mệnh đề</b> = đó là lý do. <b>must + V</b> chỉ quy định bắt buộc. <b>every + danh từ số ít</b> (<b>every ticket</b>)."
      },
      {
        sentence: "First, log in with a test account and add any product to the cart.",
        explain: "Từ chỉ trình tự <b>First,</b> + <b>câu mệnh lệnh</b> (động từ nguyên mẫu đứng đầu: <b>log in, add</b>) — cách viết chuẩn cho các bước tái hiện lỗi."
      },
      {
        sentence: "Next, go to the checkout page and change the shipping address.",
        explain: "Từ chỉ trình tự <b>Next,</b> + câu mệnh lệnh. Hai động từ song song <b>go ... and change ...</b>."
      },
      {
        sentence: "Then apply a discount code and refresh the page before you click 'Place order'.",
        explain: "<b>Then</b> (thường không cần dấu phẩy) + câu mệnh lệnh. <b>before + S + V</b> nêu thứ tự hai hành động. Cụm <b>apply a code</b> = áp dụng mã."
      },
      {
        sentence: "After that, you'll notice that the discount has disappeared from the total price.",
        explain: "<b>After that,</b> cho bước cuối. <b>you'll notice that...</b> mô tả kết quả sẽ thấy. Hiện tại hoàn thành <b>has disappeared</b> nhấn mạnh kết quả hiện tại."
      },
      {
        sentence: "Mai also writes down the environment, such as the browser version, the operating system, and the device.",
        explain: "Phrasal verb <b>write down</b> = ghi lại. <b>such as + A, B, and C</b> để liệt kê ví dụ. Ba thông tin môi trường cần có trong báo cáo lỗi."
      },
      {
        sentence: "For example, this bug happens in Safari on an iPhone, but not in Chrome on a laptop.",
        explain: "Giới từ: <b>in + trình duyệt</b> (in Safari/Chrome), <b>on + thiết bị</b> (on an iPhone). <b>but not + cụm</b> để đối lập ngắn gọn."
      },
      {
        sentence: "I tried to reproduce it on the staging server, but I couldn't make it happen.",
        explain: "<b>try to + V</b> = cố làm gì. <b>couldn't</b> = không thể (quá khứ). <b>make + O + V nguyên mẫu</b> (<b>make it happen</b>) = khiến điều gì xảy ra."
      },
      {
        sentence: "So I asked her, 'Could you check whether it still happens after you clear your cache?'",
        explain: "Lời nhờ lịch sự <b>Could you + V?</b>. <b>check whether + mệnh đề</b> = kiểm tra xem có... hay không. <b>after + S + V</b> nêu điều kiện thời gian."
      }
    ],
    speaking: [
      {
        cues: "reproduce / bug / important",
        question: "Why is it important to reproduce a bug before trying to fix it?",
        vi: "Tại sao tái hiện được lỗi trước khi sửa lại quan trọng?",
        hint: "Dùng <b>Before I can + V, I need to + V</b> và <b>That's why...</b>"
      },
      {
        cues: "steps to reproduce / bug / explain",
        question: "Can you explain the steps to reproduce a bug you have seen?",
        vi: "Bạn có thể trình bày các bước để tái hiện một lỗi bạn từng gặp không?",
        hint: "Dùng từ chỉ trình tự <b>First, ... Next, ... Then ... After that, ...</b> với câu mệnh lệnh."
      },
      {
        cues: "environment / information / include",
        question: "What information about the environment do you include in a bug report?",
        vi: "Bạn ghi những thông tin gì về môi trường trong báo cáo lỗi?",
        hint: "Dùng <b>such as the browser, the operating system, and the device</b>."
      },
      {
        cues: "one browser / not another / ever",
        question: "Have you ever seen a bug that happened in one browser or device but not in another?",
        vi: "Bạn đã bao giờ gặp lỗi chỉ xảy ra trên một trình duyệt hoặc thiết bị mà không xảy ra trên cái khác chưa?",
        hint: "Dùng <b>It happened in + trình duyệt / on + thiết bị, but not in/on...</b>"
      },
      {
        cues: "can't reproduce / what / do",
        question: "What do you do when you can't reproduce a bug on your machine?",
        vi: "Bạn làm gì khi không thể tái hiện lỗi trên máy của mình?",
        hint: "Dùng <b>I tried to + V, but I couldn't...</b> và <b>Could you check whether...?</b>"
      },
      {
        cues: "ask tester / more details / politely",
        question: "How would you politely ask a tester for more details about a bug?",
        vi: "Bạn sẽ hỏi người kiểm thử thêm thông tin về một lỗi một cách lịch sự như thế nào?",
        hint: "Dùng <b>Could you check whether...?</b> hoặc <b>Could you let me know which...?</b>"
      }
    ]
  },
  {
    date: "2027-01-13",
    topic: "Lỗi trên production & mức độ ưu tiên (Production Bugs: Severity & Priority)",
    sentences: [
      {
        en: "At 9 p.m. last night, I was having dinner when I got an alert from our monitoring system.",
        ipa: "/æt naɪn ˌpiːˈɛm læst naɪt, aɪ wəz ˈhævɪŋ ˈdɪnər wɛn aɪ ɡɑːt ən əˈlɜːrt frʌm ˈaʊər ˈmɑːnɪtərɪŋ ˈsɪstəm/",
        vi: "Lúc 9 giờ tối qua, tôi đang ăn tối thì nhận được cảnh báo từ hệ thống giám sát."
      },
      {
        en: "Customers couldn't complete their payments, so it was clearly a critical bug on production.",
        ipa: "/ˈkʌstəmərz ˈkʊdənt kəmˈpliːt ðɛr ˈpeɪmənts, soʊ ɪt wəz ˈklɪrli ə ˈkrɪtɪkəl bʌɡ ɑːn prəˈdʌkʃən/",
        vi: "Khách hàng không thể hoàn tất thanh toán, nên rõ ràng đây là một lỗi nghiêm trọng trên production."
      },
      {
        en: "Severity describes how serious the impact is, while priority tells us how soon we need to fix it.",
        ipa: "/səˈvɛrəti dɪˈskraɪbz haʊ ˈsɪriəs ði ˈɪmpækt ɪz, waɪl praɪˈɔːrəti tɛlz ʌs haʊ suːn wi niːd tu fɪks ɪt/",
        vi: "Mức độ nghiêm trọng mô tả ảnh hưởng lớn đến đâu, còn mức độ ưu tiên cho biết chúng ta cần sửa sớm đến mức nào."
      },
      {
        en: "A typo on the About page has low severity, but a broken payment flow affects every user.",
        ipa: "/ə ˈtaɪpoʊ ɑːn ði əˈbaʊt peɪdʒ hæz loʊ səˈvɛrəti, bʌt ə ˈbroʊkən ˈpeɪmənt floʊ əˈfɛkts ˈɛvri ˈjuːzər/",
        vi: "Một lỗi chính tả ở trang Giới thiệu có mức độ nghiêm trọng thấp, nhưng luồng thanh toán bị hỏng thì ảnh hưởng đến mọi người dùng."
      },
      {
        en: "I posted in the team channel, 'Heads up: checkout is down for some users, and I'm looking into it.'",
        ipa: "/aɪ ˈpoʊstɪd ɪn ðə tiːm ˈtʃænəl, hɛdz ʌp: ˈtʃɛkaʊt ɪz daʊn fɔːr sʌm ˈjuːzərz, ənd aɪm ˈlʊkɪŋ ˈɪntu ɪt/",
        vi: "Tôi đăng lên kênh của nhóm: 'Mọi người lưu ý: chức năng thanh toán đang lỗi với một số người dùng, mình đang kiểm tra.'"
      },
      {
        en: "David decided that we should roll back the latest release while we worked on a hotfix.",
        ipa: "/ˈdeɪvɪd dɪˈsaɪdɪd ðæt wi ʃʊd roʊl bæk ðə ˈleɪtɪst rɪˈliːs waɪl wi wɜːrkt ɑːn ə ˈhɑːtfɪks/",
        vi: "David quyết định chúng tôi nên quay lui bản phát hành mới nhất trong lúc làm bản sửa nóng."
      },
      {
        en: "Sarah asked how many users had been affected, because she needed to update the customer support team.",
        ipa: "/ˈsɛrə æskt haʊ ˈmɛni ˈjuːzərz hæd bɪn əˈfɛktɪd, bɪˈkɔːz ʃi ˈniːdɪd tu ʌpˈdeɪt ðə ˈkʌstəmər səˈpɔːrt tiːm/",
        vi: "Sarah hỏi có bao nhiêu người dùng đã bị ảnh hưởng, vì chị ấy cần cập nhật cho đội chăm sóc khách hàng."
      },
      {
        en: "We estimated that around five percent of orders failed during the forty minutes of downtime.",
        ipa: "/wi ˈɛstɪmeɪtɪd ðæt əˈraʊnd faɪv pərˈsɛnt ʌv ˈɔːrdərz feɪld ˈdʊrɪŋ ðə ˈfɔːrti ˈmɪnɪts ʌv ˈdaʊntaɪm/",
        vi: "Chúng tôi ước tính khoảng năm phần trăm đơn hàng bị lỗi trong bốn mươi phút hệ thống ngừng hoạt động."
      },
      {
        en: "Less urgent bugs go into the backlog, and we fix them in the next sprint.",
        ipa: "/lɛs ˈɜːrdʒənt bʌɡz ɡoʊ ˈɪntu ðə ˈbæklɔːɡ, ənd wi fɪks ðɛm ɪn ðə nɛkst sprɪnt/",
        vi: "Những lỗi ít khẩn cấp hơn được đưa vào backlog, và chúng tôi sửa chúng trong sprint tiếp theo."
      },
      {
        en: "By midnight, the hotfix had been deployed and everything was back to normal.",
        ipa: "/baɪ ˈmɪdnaɪt, ðə ˈhɑːtfɪks hæd bɪn dɪˈplɔɪd ənd ˈɛvriθɪŋ wəz bæk tu ˈnɔːrməl/",
        vi: "Đến nửa đêm, bản sửa nóng đã được triển khai và mọi thứ trở lại bình thường."
      }
    ],
    vocabulary: [
      { word: "alert", ipa: "/əˈlɜːrt/", type: "n", meaning: "cảnh báo (tự động)" },
      { word: "monitoring system", ipa: "/ˈmɑːnɪtərɪŋ ˈsɪstəm/", type: "n", meaning: "hệ thống giám sát" },
      { word: "critical", ipa: "/ˈkrɪtɪkəl/", type: "adj", meaning: "nghiêm trọng, cực kỳ quan trọng" },
      { word: "on production", ipa: "/ɑːn prəˈdʌkʃən/", type: "phrase", meaning: "trên môi trường thật (người dùng đang dùng)" },
      { word: "severity", ipa: "/səˈvɛrəti/", type: "n", meaning: "mức độ nghiêm trọng" },
      { word: "priority", ipa: "/praɪˈɔːrəti/", type: "n", meaning: "mức độ ưu tiên" },
      { word: "impact", ipa: "/ˈɪmpækt/", type: "n", meaning: "tác động, ảnh hưởng" },
      { word: "affect", ipa: "/əˈfɛkt/", type: "v", meaning: "ảnh hưởng đến" },
      { word: "heads up", ipa: "/hɛdz ʌp/", type: "phrase", meaning: "lưu ý trước, báo trước" },
      { word: "look into", ipa: "/lʊk ˈɪntu/", type: "phrasal verb", meaning: "điều tra, xem xét" },
      { word: "roll back", ipa: "/roʊl bæk/", type: "phrasal verb", meaning: "quay lui về phiên bản trước" },
      { word: "release", ipa: "/rɪˈliːs/", type: "n", meaning: "bản phát hành" },
      { word: "hotfix", ipa: "/ˈhɑːtfɪks/", type: "n", meaning: "bản sửa lỗi khẩn cấp" },
      { word: "downtime", ipa: "/ˈdaʊntaɪm/", type: "n", meaning: "thời gian hệ thống ngừng hoạt động" },
      { word: "backlog", ipa: "/ˈbæklɔːɡ/", type: "n", meaning: "danh sách việc tồn đọng / chờ làm" }
    ],
    grammar: [
      {
        sentence: "At 9 p.m. last night, I was having dinner when I got an alert from our monitoring system.",
        explain: "<b>Quá khứ tiếp diễn + when + quá khứ đơn</b>: hành động đang diễn ra (<b>was having</b>) thì bị một hành động ngắn chen vào (<b>got</b>). Mẫu kể sự cố: <b>I was V-ing when...</b>"
      },
      {
        sentence: "Customers couldn't complete their payments, so it was clearly a critical bug on production.",
        explain: "<b>couldn't + V</b> = không thể (quá khứ). <b>so</b> chỉ kết quả. Trạng từ <b>clearly</b> đứng giữa <b>was</b> và cụm danh từ để nhấn mạnh."
      },
      {
        sentence: "Severity describes how serious the impact is, while priority tells us how soon we need to fix it.",
        explain: "Câu hỏi gián tiếp <b>how + adj/adv + S + V</b> (<b>how serious the impact is</b>, không đảo ngữ). <b>while</b> ở đây = trong khi đó (đối chiếu hai khái niệm)."
      },
      {
        sentence: "A typo on the About page has low severity, but a broken payment flow affects every user.",
        explain: "<b>but</b> nối hai mệnh đề tương phản. <b>affect</b> là động từ (ảnh hưởng), khác <b>effect</b> (danh từ). <b>every user</b> + danh từ số ít."
      },
      {
        sentence: "I posted in the team channel, 'Heads up: checkout is down for some users, and I'm looking into it.'",
        explain: "Cụm thông báo nhanh <b>Heads up:</b>. <b>be down</b> = ngừng hoạt động. Hiện tại tiếp diễn <b>I'm looking into it</b> = tôi đang điều tra (câu hay dùng khi báo sự cố)."
      },
      {
        sentence: "David decided that we should roll back the latest release while we worked on a hotfix.",
        explain: "<b>decide that + S + should + V</b>. Phrasal verb <b>roll back</b>. <b>while + S + V</b> = trong lúc (hai việc diễn ra song song)."
      },
      {
        sentence: "Sarah asked how many users had been affected, because she needed to update the customer support team.",
        explain: "Câu hỏi tường thuật <b>asked how many + N + had been + V3</b> (bị động quá khứ hoàn thành, lùi thì). <b>because</b> nêu lý do."
      },
      {
        sentence: "We estimated that around five percent of orders failed during the forty minutes of downtime.",
        explain: "<b>estimate that + mệnh đề</b> = ước tính rằng. <b>around + số</b> = khoảng. <b>during + N</b> = trong suốt (khoảng thời gian)."
      },
      {
        sentence: "Less urgent bugs go into the backlog, and we fix them in the next sprint.",
        explain: "So sánh kém <b>less + adj</b> (<b>less urgent</b> = ít khẩn cấp hơn). Hiện tại đơn mô tả quy trình làm việc thường lệ."
      },
      {
        sentence: "By midnight, the hotfix had been deployed and everything was back to normal.",
        explain: "<b>By + mốc thời gian</b> + <b>quá khứ hoàn thành bị động</b> (<b>had been deployed</b>) = đã xong trước mốc đó. <b>be back to normal</b> = trở lại bình thường."
      }
    ],
    speaking: [
      {
        cues: "production bug / what / doing",
        question: "What were you doing when you first heard about a serious production bug?",
        vi: "Bạn đang làm gì khi lần đầu nghe tin về một lỗi nghiêm trọng trên production?",
        hint: "Dùng quá khứ tiếp diễn <b>I was + V-ing when + quá khứ đơn</b>."
      },
      {
        cues: "severity / priority / difference",
        question: "How would you explain the difference between severity and priority?",
        vi: "Bạn sẽ giải thích sự khác nhau giữa mức độ nghiêm trọng và mức độ ưu tiên như thế nào?",
        hint: "Dùng <b>A describes how..., while B tells us how...</b>"
      },
      {
        cues: "critical bug / example / affect",
        question: "Can you give an example of a critical bug and a low-priority bug?",
        vi: "Bạn có thể cho ví dụ về một lỗi nghiêm trọng và một lỗi ưu tiên thấp không?",
        hint: "Dùng <b>... has low severity, but ... affects every user</b>."
      },
      {
        cues: "team / inform / production down",
        question: "How do you inform your team when something is down on production?",
        vi: "Bạn thông báo cho nhóm thế nào khi có gì đó bị sập trên production?",
        hint: "Dùng <b>Heads up: ... is down..., and I'm looking into it</b>."
      },
      {
        cues: "roll back / hotfix / choose",
        question: "When would you roll back a release instead of deploying a hotfix?",
        vi: "Khi nào bạn sẽ quay lui bản phát hành thay vì triển khai bản sửa nóng?",
        hint: "Dùng <b>If + hiện tại đơn, we should + V</b> và <b>while + S + V</b>."
      },
      {
        cues: "manager / how many users / answer",
        question: "If your manager asks how many users were affected, how do you answer?",
        vi: "Nếu quản lý hỏi bao nhiêu người dùng bị ảnh hưởng, bạn trả lời thế nào?",
        hint: "Dùng <b>We estimate that around ... percent of ... + V</b>."
      },
      {
        cues: "less urgent bugs / backlog / handle",
        question: "How does your team handle less urgent bugs?",
        vi: "Nhóm bạn xử lý những lỗi ít khẩn cấp như thế nào?",
        hint: "Dùng so sánh kém <b>less + adj</b> và hiện tại đơn cho quy trình."
      }
    ]
  },
  {
    date: "2027-01-14",
    topic: "Debug & điều tra log (Debugging and Checking Logs)",
    sentences: [
      {
        en: "This afternoon, I was going through the server logs when I noticed a strange pattern.",
        ipa: "/ðɪs ˌæftərˈnuːn, aɪ wəz ˈɡoʊɪŋ θruː ðə ˈsɜːrvər lɔːɡz wɛn aɪ ˈnoʊtɪst ə streɪndʒ ˈpætərn/",
        vi: "Chiều nay, tôi đang xem lại log của máy chủ thì nhận ra một quy luật lạ."
      },
      {
        en: "The same timeout error kept appearing whenever two requests hit the database at the same time.",
        ipa: "/ðə seɪm ˈtaɪmaʊt ˈɛrər kɛpt əˈpɪrɪŋ wɛnˈɛvər tuː rɪˈkwɛsts hɪt ðə ˈdeɪtəbeɪs æt ðə seɪm taɪm/",
        vi: "Cùng một lỗi timeout cứ xuất hiện mỗi khi có hai request truy vấn cơ sở dữ liệu cùng lúc."
      },
      {
        en: "My first hypothesis was that the problem might be in the payment service.",
        ipa: "/maɪ fɜːrst haɪˈpɑːθəsɪs wəz ðæt ðə ˈprɑːbləm maɪt bi ɪn ðə ˈpeɪmənt ˈsɜːrvɪs/",
        vi: "Giả thuyết đầu tiên của tôi là vấn đề có thể nằm ở dịch vụ thanh toán."
      },
      {
        en: "However, the payment service logs looked fine, so I ruled that out.",
        ipa: "/haʊˈɛvər, ðə ˈpeɪmənt ˈsɜːrvɪs lɔːɡz lʊkt faɪn, soʊ aɪ ruːld ðæt aʊt/",
        vi: "Tuy nhiên, log của dịch vụ thanh toán trông bình thường, nên tôi loại trừ khả năng đó."
      },
      {
        en: "On a call with David, I was thinking out loud: 'Okay, if the logs are clean here, it could be a database lock.'",
        ipa: "/ɑːn ə kɔːl wɪð ˈdeɪvɪd, aɪ wəz ˈθɪŋkɪŋ aʊt laʊd: ˌoʊˈkeɪ, ɪf ðə lɔːɡz ɑːr kliːn hɪr, ɪt kʊd bi ə ˈdeɪtəbeɪs lɑːk/",
        vi: "Trong cuộc gọi với David, tôi vừa nghĩ vừa nói thành lời: 'Được rồi, nếu log ở đây sạch thì có thể là do khóa cơ sở dữ liệu.'"
      },
      {
        en: "He suggested adding more logging around the query so that we could narrow down the cause.",
        ipa: "/hi səɡˈdʒɛstɪd ˈædɪŋ mɔːr ˈlɔːɡɪŋ əˈraʊnd ðə ˈkwɪri soʊ ðæt wi kʊd ˈnæroʊ daʊn ðə kɔːz/",
        vi: "Anh ấy gợi ý thêm log quanh câu truy vấn để chúng tôi có thể thu hẹp nguyên nhân."
      },
      {
        en: "I also set a breakpoint and stepped through the code line by line.",
        ipa: "/aɪ ˈɔːlsoʊ sɛt ə ˈbreɪkpɔɪnt ənd stɛpt θruː ðə koʊd laɪn baɪ laɪn/",
        vi: "Tôi cũng đặt một breakpoint và chạy từng bước qua đoạn mã, từng dòng một."
      },
      {
        en: "It turned out that two transactions were trying to update the same row in PostgreSQL.",
        ipa: "/ɪt tɜːrnd aʊt ðæt tuː trænˈzækʃənz wɜːr ˈtraɪɪŋ tu ʌpˈdeɪt ðə seɪm roʊ ɪn ˈpoʊstɡrɛs ˌkjuː ˈɛl/",
        vi: "Hóa ra có hai transaction đang cố cập nhật cùng một dòng trong PostgreSQL."
      },
      {
        en: "If I had checked the database logs first, I might have found the issue much sooner.",
        ipa: "/ɪf aɪ hæd tʃɛkt ðə ˈdeɪtəbeɪs lɔːɡz fɜːrst, aɪ maɪt həv faʊnd ðɪ ˈɪʃuː mʌtʃ ˈsuːnər/",
        vi: "Nếu tôi kiểm tra log cơ sở dữ liệu trước, có lẽ tôi đã tìm ra vấn đề sớm hơn nhiều."
      },
      {
        en: "When I'm stuck, I ask a teammate to take a look, because a fresh pair of eyes often spots what I've missed.",
        ipa: "/wɛn aɪm stʌk, aɪ æsk ə ˈtiːmmeɪt tu teɪk ə lʊk, bɪˈkɔːz ə frɛʃ pɛr ʌv aɪz ˈɔːfən spɑːts wʌt aɪv mɪst/",
        vi: "Khi bị bí, tôi nhờ một đồng đội xem giúp, vì một người nhìn với góc mới thường phát hiện ra điều tôi bỏ sót."
      }
    ],
    vocabulary: [
      { word: "go through", ipa: "/ɡoʊ θruː/", type: "phrasal verb", meaning: "xem xét kỹ, rà soát" },
      { word: "server logs", ipa: "/ˈsɜːrvər lɔːɡz/", type: "n", meaning: "nhật ký (log) của máy chủ" },
      { word: "pattern", ipa: "/ˈpætərn/", type: "n", meaning: "quy luật, kiểu lặp lại" },
      { word: "timeout", ipa: "/ˈtaɪmaʊt/", type: "n", meaning: "hết thời gian chờ" },
      { word: "hypothesis", ipa: "/haɪˈpɑːθəsɪs/", type: "n", meaning: "giả thuyết" },
      { word: "rule out", ipa: "/ruːl aʊt/", type: "phrasal verb", meaning: "loại trừ (khả năng)" },
      { word: "think out loud", ipa: "/θɪŋk aʊt laʊd/", type: "phrase", meaning: "vừa nghĩ vừa nói thành lời" },
      { word: "database lock", ipa: "/ˈdeɪtəbeɪs lɑːk/", type: "n", meaning: "khóa trong cơ sở dữ liệu" },
      { word: "narrow down", ipa: "/ˈnæroʊ daʊn/", type: "phrasal verb", meaning: "thu hẹp (phạm vi)" },
      { word: "breakpoint", ipa: "/ˈbreɪkpɔɪnt/", type: "n", meaning: "điểm dừng (khi debug)" },
      { word: "step through", ipa: "/stɛp θruː/", type: "phrasal verb", meaning: "chạy từng bước (qua mã)" },
      { word: "transaction", ipa: "/trænˈzækʃən/", type: "n", meaning: "giao dịch (trong cơ sở dữ liệu)" },
      { word: "turn out", ipa: "/tɜːrn aʊt/", type: "phrasal verb", meaning: "hóa ra là" },
      { word: "stuck", ipa: "/stʌk/", type: "adj", meaning: "bị bí, bế tắc" },
      { word: "a fresh pair of eyes", ipa: "/ə frɛʃ pɛr ʌv aɪz/", type: "phrase", meaning: "người nhìn với góc nhìn mới" }
    ],
    grammar: [
      {
        sentence: "This afternoon, I was going through the server logs when I noticed a strange pattern.",
        explain: "<b>Quá khứ tiếp diễn + when + quá khứ đơn</b>: <b>was going through</b> (đang làm) bị cắt ngang bởi <b>noticed</b> (phát hiện). Mẫu kể lại quá trình debug."
      },
      {
        sentence: "The same timeout error kept appearing whenever two requests hit the database at the same time.",
        explain: "<b>keep + V-ing</b> = cứ liên tục. <b>whenever</b> = mỗi khi (điều kiện lặp lại). <b>hit</b> ở đây là quá khứ đơn (hit – hit – hit)."
      },
      {
        sentence: "My first hypothesis was that the problem might be in the payment service.",
        explain: "Đưa ra giả thuyết với <b>might + V</b> (có thể, chưa chắc). Mẫu <b>My first hypothesis was that + mệnh đề</b>."
      },
      {
        sentence: "However, the payment service logs looked fine, so I ruled that out.",
        explain: "<b>look + adj</b> (<b>looked fine</b>) = trông có vẻ. Phrasal verb tách được <b>rule that out</b> (đại từ đứng giữa). <b>so</b> chỉ kết quả."
      },
      {
        sentence: "On a call with David, I was thinking out loud: 'Okay, if the logs are clean here, it could be a database lock.'",
        explain: "<b>think out loud</b> = suy nghĩ thành lời. Giả thuyết với <b>If + hiện tại, it could be + N</b> (<b>could</b> = có thể là, mức chắc chắn thấp)."
      },
      {
        sentence: "He suggested adding more logging around the query so that we could narrow down the cause.",
        explain: "<b>suggest + V-ing</b> (không dùng <b>suggest to V</b>). <b>so that + S + could + V</b> chỉ mục đích. Phrasal verb <b>narrow down</b>."
      },
      {
        sentence: "I also set a breakpoint and stepped through the code line by line.",
        explain: "Quá khứ đơn <b>set</b> (bất quy tắc: set – set – set) và <b>stepped</b>. Cụm <b>line by line</b> = từng dòng một (tương tự <b>step by step</b>)."
      },
      {
        sentence: "It turned out that two transactions were trying to update the same row in PostgreSQL.",
        explain: "<b>It turned out that + mệnh đề</b> = hóa ra là. Quá khứ tiếp diễn <b>were trying to + V</b> diễn tả việc đang xảy ra tại thời điểm đó."
      },
      {
        sentence: "If I had checked the database logs first, I might have found the issue much sooner.",
        explain: "Câu điều kiện loại 3 <b>If + had + V3, S + might have + V3</b> — tiếc nuối về quá khứ. <b>much + so sánh hơn</b> (<b>much sooner</b>) để nhấn mạnh."
      },
      {
        sentence: "When I'm stuck, I ask a teammate to take a look, because a fresh pair of eyes often spots what I've missed.",
        explain: "<b>ask + O + to V</b> = nhờ ai làm gì. <b>because</b> nêu lý do. Mệnh đề danh từ <b>what I've missed</b> (hiện tại hoàn thành) làm tân ngữ."
      }
    ],
    speaking: [
      {
        cues: "debug / first step / usually",
        question: "What is the first thing you usually do when you start debugging a problem?",
        vi: "Việc đầu tiên bạn thường làm khi bắt đầu debug một vấn đề là gì?",
        hint: "Dùng <b>First, I go through...</b> và <b>to + V</b> chỉ mục đích."
      },
      {
        cues: "logs / notice / something strange",
        question: "Can you tell me about a time you noticed something strange in the logs?",
        vi: "Bạn có thể kể về một lần bạn nhận thấy điều gì đó lạ trong log không?",
        hint: "Dùng quá khứ tiếp diễn <b>I was going through... when I noticed...</b>"
      },
      {
        cues: "hypothesis / not sure / might / could",
        question: "How do you share a hypothesis with your team when you're not sure about the cause?",
        vi: "Bạn chia sẻ giả thuyết với nhóm thế nào khi chưa chắc chắn về nguyên nhân?",
        hint: "Dùng <b>It might be... / It could be...</b> và <b>If..., it could be...</b>"
      },
      {
        cues: "narrow down / rule out / cause",
        question: "How do you narrow down the cause of a bug?",
        vi: "Bạn thu hẹp nguyên nhân của một lỗi như thế nào?",
        hint: "Dùng <b>... looked fine, so I ruled ... out</b> và <b>add logging so that...</b>"
      },
      {
        cues: "think out loud / pair debugging / helpful",
        question: "Do you find it helpful to think out loud when you debug with a colleague? Why?",
        vi: "Bạn có thấy việc nói to suy nghĩ khi debug cùng đồng nghiệp là hữu ích không? Tại sao?",
        hint: "Dùng <b>I find it + adj + to V... because...</b>"
      },
      {
        cues: "turn out / cause / surprising",
        question: "What was the most surprising cause of a bug you have ever found?",
        vi: "Nguyên nhân bất ngờ nhất của một lỗi mà bạn từng tìm ra là gì?",
        hint: "Dùng <b>It turned out that + mệnh đề</b>."
      },
      {
        cues: "stuck / do / ask for help",
        question: "What do you do when you're stuck on a bug for a long time?",
        vi: "Bạn làm gì khi bị bí với một lỗi trong thời gian dài?",
        hint: "Dùng <b>When I'm stuck, I ask... to + V, because...</b>"
      }
    ]
  },
  {
    date: "2027-01-15",
    topic: "Báo cáo đã sửa & nguyên nhân gốc (Reporting the Fix & Root Cause)",
    sentences: [
      {
        en: "After two days of investigation, I finally fixed the checkout bug and opened a pull request.",
        ipa: "/ˈæftər tuː deɪz ʌv ɪnˌvɛstɪˈɡeɪʃən, aɪ ˈfaɪnəli fɪkst ðə ˈtʃɛkaʊt bʌɡ ənd ˈoʊpənd ə pʊl rɪˈkwɛst/",
        vi: "Sau hai ngày điều tra, cuối cùng tôi đã sửa được lỗi thanh toán và mở một pull request."
      },
      {
        en: "In the description, I explained the root cause in simple words so that non-technical people could understand it too.",
        ipa: "/ɪn ðə dɪˈskrɪpʃən, aɪ ɪkˈspleɪnd ðə ruːt kɔːz ɪn ˈsɪmpəl wɜːrdz soʊ ðæt nɑːn ˈtɛknɪkəl ˈpiːpəl kʊd ˌʌndərˈstænd ɪt tuː/",
        vi: "Trong phần mô tả, tôi giải thích nguyên nhân gốc bằng lời đơn giản để cả những người không làm kỹ thuật cũng hiểu được."
      },
      {
        en: "The bug was caused by a race condition: two requests were updating the same order at the same time.",
        ipa: "/ðə bʌɡ wəz kɔːzd baɪ ə reɪs kənˈdɪʃən: tuː rɪˈkwɛsts wɜːr ʌpˈdeɪtɪŋ ðə seɪm ˈɔːrdər æt ðə seɪm taɪm/",
        vi: "Lỗi do tình trạng tranh chấp (race condition) gây ra: hai request cùng lúc cập nhật một đơn hàng."
      },
      {
        en: "To fix it, I added a database lock, so now only one request can change an order at a time.",
        ipa: "/tu fɪks ɪt, aɪ ˈædɪd ə ˈdeɪtəbeɪs lɑːk, soʊ naʊ ˈoʊnli wʌn rɪˈkwɛst kæn tʃeɪndʒ ən ˈɔːrdər æt ə taɪm/",
        vi: "Để sửa, tôi thêm một khóa ở cơ sở dữ liệu, nên giờ mỗi lần chỉ một request được thay đổi đơn hàng."
      },
      {
        en: "I also wrote a unit test to make sure the same problem won't happen again.",
        ipa: "/aɪ ˈɔːlsoʊ roʊt ə ˈjuːnɪt tɛst tu meɪk ʃʊr ðə seɪm ˈprɑːbləm woʊnt ˈhæpən əˈɡɛn/",
        vi: "Tôi cũng viết một unit test để đảm bảo vấn đề tương tự sẽ không lặp lại."
      },
      {
        en: "Once David had approved the change, it was deployed to staging for Mai to verify.",
        ipa: "/wʌns ˈdeɪvɪd hæd əˈpruːvd ðə tʃeɪndʒ, ɪt wəz dɪˈplɔɪd tu ˈsteɪdʒɪŋ fɔːr maɪ tu ˈvɛrəfaɪ/",
        vi: "Khi David đã duyệt thay đổi, nó được triển khai lên staging để Mai kiểm chứng."
      },
      {
        en: "Mai retested all the steps and confirmed that the issue had been resolved.",
        ipa: "/maɪ ˌriːˈtɛstɪd ɔːl ðə stɛps ənd kənˈfɜːrmd ðæt ðɪ ˈɪʃuː hæd bɪn rɪˈzɑːlvd/",
        vi: "Mai kiểm thử lại tất cả các bước và xác nhận rằng vấn đề đã được giải quyết."
      },
      {
        en: "Then I updated the ticket: 'Fixed in version 2.3.1. The root cause and the fix are described in the PR.'",
        ipa: "/ðɛn aɪ ʌpˈdeɪtɪd ðə ˈtɪkɪt: fɪkst ɪn ˈvɜːrʒən tuː pɔɪnt θriː pɔɪnt wʌn. ðə ruːt kɔːz ənd ðə fɪks ɑːr dɪˈskraɪbd ɪn ðə ˌpiːˈɑːr/",
        vi: "Sau đó tôi cập nhật ticket: 'Đã sửa trong phiên bản 2.3.1. Nguyên nhân gốc và cách sửa được mô tả trong PR.'"
      },
      {
        en: "In our post-mortem meeting, we discussed what we could do differently next time.",
        ipa: "/ɪn ˈaʊər ˌpoʊstˈmɔːrtəm ˈmiːtɪŋ, wi dɪˈskʌst wʌt wi kʊd du ˈdɪfərəntli nɛkst taɪm/",
        vi: "Trong buổi họp rút kinh nghiệm sau sự cố, chúng tôi thảo luận xem lần sau có thể làm khác đi như thế nào."
      },
      {
        en: "Sarah thanked the team and told the customer support team that the issue had been fixed.",
        ipa: "/ˈsɛrə θæŋkt ðə tiːm ənd toʊld ðə ˈkʌstəmər səˈpɔːrt tiːm ðæt ðɪ ˈɪʃuː hæd bɪn fɪkst/",
        vi: "Sarah cảm ơn cả nhóm và báo với đội chăm sóc khách hàng rằng vấn đề đã được khắc phục."
      }
    ],
    vocabulary: [
      { word: "investigation", ipa: "/ɪnˌvɛstɪˈɡeɪʃən/", type: "n", meaning: "sự điều tra" },
      { word: "pull request (PR)", ipa: "/pʊl rɪˈkwɛst/", type: "n", meaning: "yêu cầu gộp mã (để review)" },
      { word: "root cause", ipa: "/ruːt kɔːz/", type: "n", meaning: "nguyên nhân gốc" },
      { word: "non-technical", ipa: "/nɑːn ˈtɛknɪkəl/", type: "adj", meaning: "không chuyên về kỹ thuật" },
      { word: "be caused by", ipa: "/bi kɔːzd baɪ/", type: "phrase", meaning: "bị gây ra bởi" },
      { word: "race condition", ipa: "/reɪs kənˈdɪʃən/", type: "n", meaning: "tình trạng tranh chấp (hai tiến trình chạy cùng lúc)" },
      { word: "at a time", ipa: "/æt ə taɪm/", type: "phrase", meaning: "mỗi lần, mỗi lượt" },
      { word: "unit test", ipa: "/ˈjuːnɪt tɛst/", type: "n", meaning: "kiểm thử đơn vị" },
      { word: "approve", ipa: "/əˈpruːv/", type: "v", meaning: "phê duyệt" },
      { word: "deploy", ipa: "/dɪˈplɔɪ/", type: "v", meaning: "triển khai (lên máy chủ)" },
      { word: "verify", ipa: "/ˈvɛrəfaɪ/", type: "v", meaning: "kiểm chứng, xác minh" },
      { word: "retest", ipa: "/ˌriːˈtɛst/", type: "v", meaning: "kiểm thử lại" },
      { word: "resolve", ipa: "/rɪˈzɑːlv/", type: "v", meaning: "giải quyết" },
      { word: "post-mortem", ipa: "/ˌpoʊstˈmɔːrtəm/", type: "n", meaning: "buổi rút kinh nghiệm sau sự cố" }
    ],
    grammar: [
      {
        sentence: "After two days of investigation, I finally fixed the checkout bug and opened a pull request.",
        explain: "<b>After + N</b> chỉ thời gian. Quá khứ đơn với hai động từ song song <b>fixed ... and opened</b>. <b>finally</b> = cuối cùng (sau nhiều cố gắng)."
      },
      {
        sentence: "In the description, I explained the root cause in simple words so that non-technical people could understand it too.",
        explain: "<b>explain + N</b> (không có <b>explain me</b>). <b>in simple words</b> = bằng lời đơn giản. <b>so that + S + could + V</b> chỉ mục đích."
      },
      {
        sentence: "The bug was caused by a race condition: two requests were updating the same order at the same time.",
        explain: "Bị động quá khứ <b>was caused by + N</b> — mẫu chuẩn khi nói nguyên nhân gốc. Dấu hai chấm giới thiệu giải thích; quá khứ tiếp diễn <b>were updating</b> cho hai việc cùng lúc."
      },
      {
        sentence: "To fix it, I added a database lock, so now only one request can change an order at a time.",
        explain: "<b>To + V</b> đầu câu chỉ mục đích. <b>so now + mệnh đề</b> nêu kết quả hiện tại sau khi sửa. <b>at a time</b> = mỗi lần."
      },
      {
        sentence: "I also wrote a unit test to make sure the same problem won't happen again.",
        explain: "<b>to make sure (that) + mệnh đề</b> = để đảm bảo. <b>won't + V</b> cho dự đoán tương lai. Quá khứ bất quy tắc <b>write – wrote – written</b>."
      },
      {
        sentence: "Once David had approved the change, it was deployed to staging for Mai to verify.",
        explain: "<b>Once + quá khứ hoàn thành</b> = ngay khi việc A đã xong thì việc B xảy ra. Bị động <b>was deployed</b>. <b>for + O + to V</b> = để ai làm gì."
      },
      {
        sentence: "Mai retested all the steps and confirmed that the issue had been resolved.",
        explain: "Tiền tố <b>re-</b> = làm lại (<b>retest</b>). <b>confirm that + mệnh đề</b>. Bị động quá khứ hoàn thành <b>had been resolved</b> (lùi thì trong câu tường thuật)."
      },
      {
        sentence: "Then I updated the ticket: 'Fixed in version 2.3.1. The root cause and the fix are described in the PR.'",
        explain: "Lối viết ngắn trong ticket: <b>Fixed in version...</b> (lược bỏ <b>It was</b>). Bị động hiện tại <b>are described in...</b>."
      },
      {
        sentence: "In our post-mortem meeting, we discussed what we could do differently next time.",
        explain: "<b>discuss + N/mệnh đề</b> (không có <b>discuss about</b>). Mệnh đề danh từ <b>what we could do</b>. Trạng từ <b>differently</b> bổ nghĩa cho <b>do</b>."
      },
      {
        sentence: "Sarah thanked the team and told the customer support team that the issue had been fixed.",
        explain: "<b>tell + người + that + mệnh đề</b> (câu tường thuật). Bị động quá khứ hoàn thành <b>had been fixed</b> vì động từ tường thuật ở quá khứ."
      }
    ],
    speaking: [
      {
        cues: "pull request / description / include",
        question: "What do you usually include in the description of a pull request for a bug fix?",
        vi: "Bạn thường viết những gì trong phần mô tả pull request cho một lần sửa lỗi?",
        hint: "Dùng <b>I explain the root cause..., and I describe how I fixed it</b>."
      },
      {
        cues: "root cause / non-technical / explain",
        question: "How would you explain the root cause of a bug to a non-technical person?",
        vi: "Bạn sẽ giải thích nguyên nhân gốc của một lỗi cho người không làm kỹ thuật như thế nào?",
        hint: "Dùng bị động <b>The bug was caused by...</b> và <b>in simple words so that...</b>"
      },
      {
        cues: "fix / what / did",
        question: "Can you describe how you fixed a bug recently?",
        vi: "Bạn có thể mô tả cách bạn đã sửa một lỗi gần đây không?",
        hint: "Dùng <b>To fix it, I + V-ed..., so now...</b>"
      },
      {
        cues: "test / happen again / prevent",
        question: "What do you do to make sure the same bug doesn't happen again?",
        vi: "Bạn làm gì để đảm bảo lỗi đó không xảy ra lần nữa?",
        hint: "Dùng <b>I write a unit test to make sure (that)...</b>"
      },
      {
        cues: "fix / verified / process",
        question: "What happens in your team after a fix is approved?",
        vi: "Trong nhóm bạn, điều gì diễn ra sau khi bản sửa được duyệt?",
        hint: "Dùng <b>Once + S + has/had + V3, it is/was deployed...</b>"
      },
      {
        cues: "post-mortem / useful / learn",
        question: "Do you think post-mortem meetings are useful? What can a team learn from them?",
        vi: "Bạn có nghĩ họp rút kinh nghiệm sau sự cố là hữu ích không? Nhóm có thể học được gì từ đó?",
        hint: "Dùng <b>We discuss what we could do differently...</b>"
      },
      {
        cues: "ticket / update / write",
        question: "How do you update a ticket after a bug has been fixed?",
        vi: "Bạn cập nhật ticket thế nào sau khi lỗi đã được sửa?",
        hint: "Dùng lối viết ngắn <b>Fixed in version...</b> và bị động <b>... is described in...</b>"
      }
    ]
  },
  {
    date: "2027-01-16",
    topic: "Ôn tập tuần Dev 4: Từ vựng & Ngữ pháp (Dev Week 4 Review 1)",
    sentences: [
      {
        en: "This week, I learned how to report, reproduce, investigate, and fix bugs in English.",
        ipa: "/ðɪs wiːk, aɪ lɜːrnd haʊ tu rɪˈpɔːrt, ˌriːprəˈduːs, ɪnˈvɛstɪɡeɪt, ənd fɪks bʌɡz ɪn ˈɪŋɡlɪʃ/",
        vi: "Tuần này, tôi đã học cách báo lỗi, tái hiện, điều tra và sửa lỗi bằng tiếng Anh."
      },
      {
        en: "A clear bug report always compares the expected behavior with the actual behavior.",
        ipa: "/ə klɪr bʌɡ rɪˈpɔːrt ˈɔːlweɪz kəmˈpɛrz ði ɪkˈspɛktɪd bɪˈheɪvjər wɪð ði ˈæktʃuəl bɪˈheɪvjər/",
        vi: "Một báo cáo lỗi rõ ràng luôn so sánh hành vi mong đợi với hành vi thực tế."
      },
      {
        en: "When I click 'Save' on the profile page, the app freezes and shows an error message.",
        ipa: "/wɛn aɪ klɪk seɪv ɑːn ðə ˈproʊfaɪl peɪdʒ, ði æp ˈfriːzɪz ənd ʃoʊz ən ˈɛrər ˈmɛsɪdʒ/",
        vi: "Khi tôi bấm 'Lưu' ở trang hồ sơ, ứng dụng bị đứng và hiện thông báo lỗi."
      },
      {
        en: "I use sequence words like 'first', 'next', 'then', and 'after that' to list the steps to reproduce.",
        ipa: "/aɪ juːz ˈsiːkwəns wɜːrdz laɪk fɜːrst, nɛkst, ðɛn, ənd ˈæftər ðæt tu lɪst ðə stɛps tu ˌriːprəˈduːs/",
        vi: "Tôi dùng các từ chỉ trình tự như 'first', 'next', 'then' và 'after that' để liệt kê các bước tái hiện lỗi."
      },
      {
        en: "I also mention the environment, for example the browser, the device, and the operating system.",
        ipa: "/aɪ ˈɔːlsoʊ ˈmɛnʃən ði ɪnˈvaɪrənmənt, fɔːr ɪɡˈzæmpəl ðə ˈbraʊzər, ðə dɪˈvaɪs, ənd ði ˈɑːpəreɪtɪŋ ˈsɪstəm/",
        vi: "Tôi cũng nêu môi trường, ví dụ như trình duyệt, thiết bị và hệ điều hành."
      },
      {
        en: "I was testing the new search feature when the staging server suddenly went down.",
        ipa: "/aɪ wəz ˈtɛstɪŋ ðə nuː sɜːrtʃ ˈfiːtʃər wɛn ðə ˈsteɪdʒɪŋ ˈsɜːrvər ˈsʌdənli wɛnt daʊn/",
        vi: "Tôi đang kiểm thử tính năng tìm kiếm mới thì máy chủ staging đột nhiên bị sập."
      },
      {
        en: "A critical bug that affects many users on production needs a hotfix as soon as possible.",
        ipa: "/ə ˈkrɪtɪkəl bʌɡ ðæt əˈfɛkts ˈmɛni ˈjuːzərz ɑːn prəˈdʌkʃən niːdz ə ˈhɑːtfɪks æz suːn æz ˈpɑːsəbəl/",
        vi: "Một lỗi nghiêm trọng ảnh hưởng đến nhiều người dùng trên production cần được sửa nóng càng sớm càng tốt."
      },
      {
        en: "When I'm not sure about the cause, I say, 'It might be a cache issue, or it could be a database lock.'",
        ipa: "/wɛn aɪm nɑːt ʃʊr əˈbaʊt ðə kɔːz, aɪ seɪ, ɪt maɪt bi ə kæʃ ˈɪʃuː, ɔːr ɪt kʊd bi ə ˈdeɪtəbeɪs lɑːk/",
        vi: "Khi chưa chắc về nguyên nhân, tôi nói: 'Có thể là do bộ nhớ đệm, hoặc cũng có thể là do khóa cơ sở dữ liệu.'"
      },
      {
        en: "By checking the logs step by step, I can rule out possible causes and narrow down the problem.",
        ipa: "/baɪ ˈtʃɛkɪŋ ðə lɔːɡz stɛp baɪ stɛp, aɪ kæn ruːl aʊt ˈpɑːsəbəl ˈkɔːzɪz ənd ˈnæroʊ daʊn ðə ˈprɑːbləm/",
        vi: "Bằng cách kiểm tra log từng bước, tôi có thể loại trừ các nguyên nhân khả dĩ và thu hẹp vấn đề."
      },
      {
        en: "Finally, I explain that the bug was caused by a race condition and that it has been resolved.",
        ipa: "/ˈfaɪnəli, aɪ ɪkˈspleɪn ðæt ðə bʌɡ wəz kɔːzd baɪ ə reɪs kənˈdɪʃən ənd ðæt ɪt hæz bɪn rɪˈzɑːlvd/",
        vi: "Cuối cùng, tôi giải thích rằng lỗi do race condition gây ra và nó đã được giải quyết."
      }
    ],
    vocabulary: [
      { word: "expected behavior", ipa: "/ɪkˈspɛktɪd bɪˈheɪvjər/", type: "n", meaning: "hành vi mong đợi (Ngày 43)" },
      { word: "actual behavior", ipa: "/ˈæktʃuəl bɪˈheɪvjər/", type: "n", meaning: "hành vi thực tế (Ngày 43)" },
      { word: "freeze", ipa: "/friːz/", type: "v", meaning: "bị đứng, treo (Ngày 43)" },
      { word: "error message", ipa: "/ˈɛrər ˈmɛsɪdʒ/", type: "n", meaning: "thông báo lỗi (Ngày 43)" },
      { word: "reproduce", ipa: "/ˌriːprəˈduːs/", type: "v", meaning: "tái hiện lỗi (Ngày 44)" },
      { word: "environment", ipa: "/ɪnˈvaɪrənmənt/", type: "n", meaning: "môi trường chạy phần mềm (Ngày 44)" },
      { word: "staging server", ipa: "/ˈsteɪdʒɪŋ ˈsɜːrvər/", type: "n", meaning: "máy chủ staging (Ngày 44)" },
      { word: "severity", ipa: "/səˈvɛrəti/", type: "n", meaning: "mức độ nghiêm trọng (Ngày 45)" },
      { word: "priority", ipa: "/praɪˈɔːrəti/", type: "n", meaning: "mức độ ưu tiên (Ngày 45)" },
      { word: "hotfix", ipa: "/ˈhɑːtfɪks/", type: "n", meaning: "bản sửa lỗi khẩn cấp (Ngày 45)" },
      { word: "roll back", ipa: "/roʊl bæk/", type: "phrasal verb", meaning: "quay lui phiên bản trước (Ngày 45)" },
      { word: "rule out", ipa: "/ruːl aʊt/", type: "phrasal verb", meaning: "loại trừ khả năng (Ngày 46)" },
      { word: "narrow down", ipa: "/ˈnæroʊ daʊn/", type: "phrasal verb", meaning: "thu hẹp phạm vi (Ngày 46)" },
      { word: "root cause", ipa: "/ruːt kɔːz/", type: "n", meaning: "nguyên nhân gốc (Ngày 47)" },
      { word: "resolve", ipa: "/rɪˈzɑːlv/", type: "v", meaning: "giải quyết (Ngày 47)" }
    ],
    grammar: [
      {
        sentence: "This week, I learned how to report, reproduce, investigate, and fix bugs in English.",
        explain: "<b>learn how to + V</b> với bốn động từ song song — tóm tắt cả quy trình xử lý lỗi của tuần (Ngày 43–47)."
      },
      {
        sentence: "A clear bug report always compares the expected behavior with the actual behavior.",
        explain: "<b>compare A with B</b> = so sánh A với B. Ôn cặp <b>expected behavior / actual behavior</b> (Ngày 43 – Mô tả lỗi)."
      },
      {
        sentence: "When I click 'Save' on the profile page, the app freezes and shows an error message.",
        explain: "Ôn mẫu báo lỗi <b>When + S + V (hiện tại), S + V (hiện tại)</b> (Ngày 43). Động từ <b>freeze</b>, chủ ngữ số ít nên thêm <b>-s/-es</b>."
      },
      {
        sentence: "I use sequence words like 'first', 'next', 'then', and 'after that' to list the steps to reproduce.",
        explain: "Ôn từ chỉ trình tự <b>First, Next, Then, After that</b> (Ngày 44 – Các bước tái hiện). <b>to + V</b> chỉ mục đích."
      },
      {
        sentence: "I also mention the environment, for example the browser, the device, and the operating system.",
        explain: "<b>mention + N</b> (không có <b>mention about</b>). <b>for example</b> để liệt kê. Ôn từ vựng môi trường (Ngày 44)."
      },
      {
        sentence: "I was testing the new search feature when the staging server suddenly went down.",
        explain: "Ôn <b>quá khứ tiếp diễn + when + quá khứ đơn</b> (Ngày 45, 46). <b>go down</b> (quá khứ <b>went down</b>) = bị sập."
      },
      {
        sentence: "A critical bug that affects many users on production needs a hotfix as soon as possible.",
        explain: "Mệnh đề quan hệ <b>that affects...</b> bổ nghĩa cho <b>bug</b>; động từ chính <b>needs</b> chia theo <b>A critical bug</b>. Ôn từ vựng Ngày 45 – Lỗi trên production."
      },
      {
        sentence: "When I'm not sure about the cause, I say, 'It might be a cache issue, or it could be a database lock.'",
        explain: "Ôn cách đưa giả thuyết với <b>might / could + be</b> (Ngày 46 – Debug). <b>be not sure about + N</b> = chưa chắc về."
      },
      {
        sentence: "By checking the logs step by step, I can rule out possible causes and narrow down the problem.",
        explain: "<b>By + V-ing</b> = bằng cách. Ôn phrasal verb <b>rule out</b>, <b>narrow down</b> (Ngày 46). <b>step by step</b> = từng bước."
      },
      {
        sentence: "Finally, I explain that the bug was caused by a race condition and that it has been resolved.",
        explain: "Ôn bị động <b>was caused by</b> và <b>has been resolved</b> (Ngày 47 – Báo cáo đã sửa). Hai mệnh đề <b>that</b> song song sau <b>explain</b>."
      }
    ],
    speaking: [
      {
        cues: "bug report / expected / actual",
        question: "Can you describe a bug using both the expected and the actual behavior?",
        vi: "Bạn có thể mô tả một lỗi bằng cả hành vi mong đợi và hành vi thực tế không?",
        hint: "Ôn Ngày 43: <b>The expected behavior is that...; however, the actual behavior is...</b>"
      },
      {
        cues: "When I click / crash / describe",
        question: "What happens when you click a button that has a bug in your app?",
        vi: "Điều gì xảy ra khi bạn bấm vào một nút bị lỗi trong ứng dụng của bạn?",
        hint: "Ôn Ngày 43: <b>When I click..., the app + V(s)...</b>"
      },
      {
        cues: "steps to reproduce / first / then",
        question: "Can you give me the steps to reproduce a simple bug?",
        vi: "Bạn có thể đưa ra các bước tái hiện một lỗi đơn giản không?",
        hint: "Ôn Ngày 44: <b>First, ... Next, ... Then ... After that, ...</b> + câu mệnh lệnh."
      },
      {
        cues: "was doing / when / went down",
        question: "What were you doing the last time a system or app went down?",
        vi: "Lần gần nhất hệ thống hoặc ứng dụng bị sập, bạn đang làm gì?",
        hint: "Ôn Ngày 45: <b>I was + V-ing when + quá khứ đơn</b>."
      },
      {
        cues: "critical / low priority / decide",
        question: "How do you decide whether a bug is critical or low priority?",
        vi: "Bạn quyết định một lỗi là nghiêm trọng hay ưu tiên thấp như thế nào?",
        hint: "Ôn Ngày 45: <b>If it affects..., it needs a hotfix; if not, it goes into the backlog</b>."
      },
      {
        cues: "might / could / cause",
        question: "What might be the cause if a page loads very slowly?",
        vi: "Nguyên nhân có thể là gì nếu một trang tải rất chậm?",
        hint: "Ôn Ngày 46: <b>It might be... / It could be...</b> và <b>rule out</b>."
      },
      {
        cues: "root cause / fix / report",
        question: "How do you report a fix and its root cause to your team?",
        vi: "Bạn báo cáo bản sửa và nguyên nhân gốc với nhóm như thế nào?",
        hint: "Ôn Ngày 47: <b>The bug was caused by...</b> và <b>It has been resolved</b>."
      }
    ]
  },
  {
    date: "2027-01-17",
    topic: "Ôn tập tuần Dev 4: Luyện nói tổng hợp (Dev Week 4 Review 2)",
    sentences: [
      {
        en: "Although Mai's bug report was detailed, I couldn't reproduce the issue because she had forgotten to mention the browser.",
        ipa: "/ɔːlˈðoʊ maɪz bʌɡ rɪˈpɔːrt wəz dɪˈteɪld, aɪ ˈkʊdənt ˌriːprəˈduːs ðɪ ˈɪʃuː bɪˈkɔːz ʃi hæd fərˈɡɑːtən tu ˈmɛnʃən ðə ˈbraʊzər/",
        vi: "Mặc dù báo cáo lỗi của Mai rất chi tiết, tôi vẫn không tái hiện được vì cô ấy quên ghi trình duyệt."
      },
      {
        en: "As soon as we received the alert, David asked me to look into the logs, so I dropped everything else.",
        ipa: "/æz suːn æz wi rɪˈsiːvd ði əˈlɜːrt, ˈdeɪvɪd æskt mi tu lʊk ˈɪntu ðə lɔːɡz, soʊ aɪ drɑːpt ˈɛvriθɪŋ ɛls/",
        vi: "Ngay khi nhận được cảnh báo, David bảo tôi kiểm tra log, nên tôi gác lại mọi việc khác."
      },
      {
        en: "The typo on the homepage is annoying; however, the payment bug is far more critical, so we'll fix it first.",
        ipa: "/ðə ˈtaɪpoʊ ɑːn ðə ˈhoʊmpeɪdʒ ɪz əˈnɔɪɪŋ; haʊˈɛvər, ðə ˈpeɪmənt bʌɡ ɪz fɑːr mɔːr ˈkrɪtɪkəl, soʊ wil fɪks ɪt fɜːrst/",
        vi: "Lỗi chính tả trên trang chủ thật khó chịu; tuy nhiên, lỗi thanh toán nghiêm trọng hơn nhiều, nên chúng tôi sẽ sửa nó trước."
      },
      {
        en: "I was checking the database logs when I realized that the error only happened after a customer applied a discount code.",
        ipa: "/aɪ wəz ˈtʃɛkɪŋ ðə ˈdeɪtəbeɪs lɔːɡz wɛn aɪ ˈriːəlaɪzd ðæt ði ˈɛrər ˈoʊnli ˈhæpənd ˈæftər ə ˈkʌstəmər əˈplaɪd ə ˈdɪskaʊnt koʊd/",
        vi: "Tôi đang kiểm tra log cơ sở dữ liệu thì nhận ra lỗi chỉ xảy ra sau khi khách hàng nhập mã giảm giá."
      },
      {
        en: "No matter how urgent the bug is, I always write down the steps to reproduce before I start debugging.",
        ipa: "/noʊ ˈmætər haʊ ˈɜːrdʒənt ðə bʌɡ ɪz, aɪ ˈɔːlweɪz raɪt daʊn ðə stɛps tu ˌriːprəˈduːs bɪˈfɔːr aɪ stɑːrt diːˈbʌɡɪŋ/",
        vi: "Dù lỗi khẩn cấp đến đâu, tôi luôn ghi lại các bước tái hiện trước khi bắt đầu debug."
      },
      {
        en: "I thought it might be a frontend issue, whereas Tom believed it could be a problem with our API.",
        ipa: "/aɪ θɔːt ɪt maɪt bi ə ˈfrʌntɛnd ˈɪʃuː, wɛrˈæz tɑːm bɪˈliːvd ɪt kʊd bi ə ˈprɑːbləm wɪð ˈaʊər ˌeɪpiːˈaɪ/",
        vi: "Tôi nghĩ có thể là lỗi frontend, trong khi Tom lại cho rằng có thể là vấn đề ở API của chúng tôi."
      },
      {
        en: "In addition to rolling back the release, we prepared a hotfix so that customers could pay again within an hour.",
        ipa: "/ɪn əˈdɪʃən tu ˈroʊlɪŋ bæk ðə rɪˈliːs, wi prɪˈpɛrd ə ˈhɑːtfɪks soʊ ðæt ˈkʌstəmərz kʊd peɪ əˈɡɛn wɪˈðɪn ən ˈaʊər/",
        vi: "Ngoài việc quay lui bản phát hành, chúng tôi còn chuẩn bị bản sửa nóng để khách hàng có thể thanh toán lại trong vòng một giờ."
      },
      {
        en: "Because I had added more logging around the query, I was able to find the race condition quickly.",
        ipa: "/bɪˈkɔːz aɪ hæd ˈædɪd mɔːr ˈlɔːɡɪŋ əˈraʊnd ðə ˈkwɪri, aɪ wəz ˈeɪbəl tu faɪnd ðə reɪs kənˈdɪʃən ˈkwɪkli/",
        vi: "Vì tôi đã thêm log quanh câu truy vấn, tôi tìm ra race condition rất nhanh."
      },
      {
        en: "Once Mai had verified the fix, I updated the ticket and explained the root cause to Sarah in plain English.",
        ipa: "/wʌns maɪ hæd ˈvɛrəfaɪd ðə fɪks, aɪ ʌpˈdeɪtɪd ðə ˈtɪkɪt ənd ɪkˈspleɪnd ðə ruːt kɔːz tu ˈsɛrə ɪn pleɪn ˈɪŋɡlɪʃ/",
        vi: "Khi Mai đã kiểm chứng bản sửa, tôi cập nhật ticket và giải thích nguyên nhân gốc cho Sarah bằng tiếng Anh dễ hiểu."
      },
      {
        en: "Overall, whether I'm reporting, debugging, or fixing a bug, clear communication saves the whole team a lot of time.",
        ipa: "/ˌoʊvərˈɔːl, ˈwɛðər aɪm rɪˈpɔːrtɪŋ, diːˈbʌɡɪŋ, ɔːr ˈfɪksɪŋ ə bʌɡ, klɪr kəˌmjuːnɪˈkeɪʃən seɪvz ðə hoʊl tiːm ə lɑːt ʌv taɪm/",
        vi: "Nhìn chung, dù tôi đang báo lỗi, debug hay sửa lỗi, giao tiếp rõ ràng giúp cả nhóm tiết kiệm rất nhiều thời gian."
      }
    ],
    vocabulary: [
      { word: "although", ipa: "/ɔːlˈðoʊ/", type: "conj", meaning: "mặc dù" },
      { word: "as soon as", ipa: "/æz suːn æz/", type: "conj", meaning: "ngay khi" },
      { word: "drop everything", ipa: "/drɑːp ˈɛvriθɪŋ/", type: "phrase", meaning: "gác lại mọi việc khác" },
      { word: "however", ipa: "/haʊˈɛvər/", type: "adv", meaning: "tuy nhiên" },
      { word: "far more + adj", ipa: "/fɑːr mɔːr/", type: "phrase", meaning: "... hơn nhiều" },
      { word: "realize", ipa: "/ˈriːəlaɪz/", type: "v", meaning: "nhận ra" },
      { word: "no matter how", ipa: "/noʊ ˈmætər haʊ/", type: "phrase", meaning: "dù ... đến đâu" },
      { word: "whereas", ipa: "/wɛrˈæz/", type: "conj", meaning: "trong khi (đối lập)" },
      { word: "in addition to", ipa: "/ɪn əˈdɪʃən tu/", type: "phrase", meaning: "ngoài ... ra, bên cạnh" },
      { word: "be able to", ipa: "/bi ˈeɪbəl tu/", type: "phrase", meaning: "có thể, làm được" },
      { word: "once", ipa: "/wʌns/", type: "conj", meaning: "một khi, ngay khi" },
      { word: "in plain English", ipa: "/ɪn pleɪn ˈɪŋɡlɪʃ/", type: "phrase", meaning: "bằng tiếng Anh đơn giản, dễ hiểu" },
      { word: "whether... or...", ipa: "/ˈwɛðər ɔːr/", type: "conj", meaning: "dù là ... hay ..." },
      { word: "overall", ipa: "/ˌoʊvərˈɔːl/", type: "adv", meaning: "nhìn chung, tổng thể" }
    ],
    grammar: [
      {
        sentence: "Although Mai's bug report was detailed, I couldn't reproduce the issue because she had forgotten to mention the browser.",
        explain: "<b>Although + mệnh đề</b> (nhượng bộ) + <b>because + quá khứ hoàn thành</b> (<b>had forgotten</b>, xảy ra trước). Nối Ngày 43 (mô tả lỗi) và Ngày 44 (môi trường, tái hiện)."
      },
      {
        sentence: "As soon as we received the alert, David asked me to look into the logs, so I dropped everything else.",
        explain: "<b>As soon as + quá khứ đơn</b> = ngay khi. <b>ask + O + to V</b>. <b>so</b> chỉ kết quả. Nối Ngày 45 (cảnh báo production) và Ngày 46 (điều tra log)."
      },
      {
        sentence: "The typo on the homepage is annoying; however, the payment bug is far more critical, so we'll fix it first.",
        explain: "<b>; however,</b> nối hai mệnh đề tương phản. <b>far more + adj</b> nhấn mạnh so sánh hơn. Ôn severity/priority (Ngày 45) với mô tả lỗi (Ngày 43)."
      },
      {
        sentence: "I was checking the database logs when I realized that the error only happened after a customer applied a discount code.",
        explain: "<b>Quá khứ tiếp diễn + when + quá khứ đơn</b>. <b>only happened after...</b> nêu điều kiện xảy ra lỗi. Nối Ngày 46 (log) và Ngày 44 (các bước)."
      },
      {
        sentence: "No matter how urgent the bug is, I always write down the steps to reproduce before I start debugging.",
        explain: "<b>No matter how + adj + S + V</b> = dù ... đến đâu. <b>before + S + V</b>. <b>start + V-ing</b>. Nối Ngày 45 (mức khẩn cấp), Ngày 44 và Ngày 46."
      },
      {
        sentence: "I thought it might be a frontend issue, whereas Tom believed it could be a problem with our API.",
        explain: "<b>whereas</b> = trong khi (đối lập hai ý kiến). Giả thuyết <b>might be / could be</b> lùi về quá khứ sau <b>thought / believed</b> (Ngày 46)."
      },
      {
        sentence: "In addition to rolling back the release, we prepared a hotfix so that customers could pay again within an hour.",
        explain: "<b>In addition to + V-ing</b> (<b>to</b> là giới từ). <b>so that + S + could + V</b> chỉ mục đích. Ôn <b>roll back</b>, <b>hotfix</b> (Ngày 45)."
      },
      {
        sentence: "Because I had added more logging around the query, I was able to find the race condition quickly.",
        explain: "<b>Because</b> đứng đầu câu + <b>quá khứ hoàn thành</b> (việc xảy ra trước). <b>was able to + V</b> = đã làm được (một lần cụ thể). Nối Ngày 46 và Ngày 47."
      },
      {
        sentence: "Once Mai had verified the fix, I updated the ticket and explained the root cause to Sarah in plain English.",
        explain: "<b>Once + quá khứ hoàn thành, quá khứ đơn</b> = ngay khi việc A xong thì B. <b>explain + N + to + người</b> (không có <b>explain someone</b>). Ôn Ngày 47."
      },
      {
        sentence: "Overall, whether I'm reporting, debugging, or fixing a bug, clear communication saves the whole team a lot of time.",
        explain: "<b>whether A, B, or C</b> với ba <b>V-ing</b> song song. <b>save + người + thời gian</b> = giúp ai tiết kiệm. Tổng kết cả tuần (Ngày 43–47)."
      }
    ],
    speaking: [
      {
        cues: "although / bug report / reproduce",
        question: "Have you ever received a bug report that looked detailed but still wasn't enough to reproduce the bug?",
        vi: "Bạn đã bao giờ nhận một báo cáo lỗi trông có vẻ chi tiết nhưng vẫn không đủ để tái hiện lỗi chưa?",
        hint: "Kết hợp Ngày 43 và Ngày 44, dùng <b>Although..., I couldn't... because...</b>"
      },
      {
        cues: "as soon as / alert / first steps",
        question: "What do you do as soon as you get an alert about a production bug?",
        vi: "Bạn làm gì ngay khi nhận được cảnh báo về một lỗi trên production?",
        hint: "Kết hợp Ngày 45 và Ngày 46, dùng <b>As soon as..., I + V..., so...</b>"
      },
      {
        cues: "however / two bugs / which first",
        question: "If you had two bugs at the same time, how would you decide which one to fix first?",
        vi: "Nếu có hai lỗi cùng lúc, bạn sẽ quyết định sửa lỗi nào trước như thế nào?",
        hint: "Kết hợp Ngày 43 và Ngày 45, dùng <b>...; however, ... is far more critical, so...</b>"
      },
      {
        cues: "no matter how urgent / steps / debug",
        question: "No matter how urgent a bug is, what do you always do before you start debugging?",
        vi: "Dù lỗi khẩn cấp đến đâu, bạn luôn làm gì trước khi bắt đầu debug?",
        hint: "Kết hợp Ngày 44, 45 và 46, dùng <b>No matter how + adj + S + V, I always...</b>"
      },
      {
        cues: "whereas / teammate / different hypothesis",
        question: "Tell me about a time you and a teammate had different ideas about the cause of a bug.",
        vi: "Hãy kể về một lần bạn và đồng đội có ý kiến khác nhau về nguyên nhân một lỗi.",
        hint: "Kết hợp Ngày 46 và Ngày 47, dùng <b>I thought it might be..., whereas ... believed it could be...</b>"
      },
      {
        cues: "because / logging / found the cause",
        question: "What helped you find the root cause of a difficult bug, and how did you explain it afterward?",
        vi: "Điều gì đã giúp bạn tìm ra nguyên nhân gốc của một lỗi khó, và sau đó bạn giải thích nó thế nào?",
        hint: "Kết hợp Ngày 46 và Ngày 47, dùng <b>Because I had + V3, I was able to...</b> và <b>Once..., I explained...</b>"
      },
      {
        cues: "whether / communication / whole process",
        question: "Why is clear communication important at every stage of handling a bug, from reporting to fixing?",
        vi: "Tại sao giao tiếp rõ ràng lại quan trọng ở mọi giai đoạn xử lý lỗi, từ báo cáo đến sửa?",
        hint: "Dùng <b>whether A, B, or C</b> và <b>because/so</b> để nối ít nhất hai chủ đề trong tuần (Ngày 43–47)."
      }
    ]
  },
  {
    date: "2027-01-18",
    topic: "Nhờ đồng nghiệp giúp đỡ (Asking a Teammate for Help)",
    sentences: [
      {
        en: "I've been stuck on a bug in the payment service since this morning, so I decided to ask David for help.",
        ipa: "/aɪv bɪn stʌk ɑːn ə bʌɡ ɪn ðə ˈpeɪmənt ˈsɜːrvɪs sɪns ðɪs ˈmɔːrnɪŋ, soʊ aɪ dɪˈsaɪdɪd tu æsk ˈdeɪvɪd fɔːr hɛlp/",
        vi: "Tôi bị kẹt với một lỗi trong dịch vụ thanh toán từ sáng tới giờ, nên tôi quyết định nhờ David giúp."
      },
      {
        en: "Before reaching out, I always spend at least thirty minutes trying to solve the problem on my own.",
        ipa: "/bɪˈfɔːr ˈriːtʃɪŋ aʊt, aɪ ˈɔːlweɪz spɛnd æt liːst ˈθɜːrti ˈmɪnɪts ˈtraɪɪŋ tu sɑːlv ðə ˈprɑːbləm ɑːn maɪ oʊn/",
        vi: "Trước khi nhờ ai đó, tôi luôn dành ít nhất ba mươi phút tự mình tìm cách giải quyết vấn đề."
      },
      {
        en: "I sent him a message: 'Hey David, do you have a few minutes to look at something with me?'",
        ipa: "/aɪ sɛnt hɪm ə ˈmɛsɪdʒ: heɪ ˈdeɪvɪd, du ju hæv ə fju ˈmɪnɪts tu lʊk æt ˈsʌmθɪŋ wɪð mi/",
        vi: "Tôi nhắn cho anh ấy: 'Chào David, anh có vài phút xem giúp em một chuyện không?'"
      },
      {
        en: "I explained that the API returns a 500 error whenever a customer applies two discount codes.",
        ipa: "/aɪ ɪkˈspleɪnd ðæt ði ˌeɪ piː ˈaɪ rɪˈtɜːrnz ə faɪv ˈhʌndrəd ˈɛrər wɛnˈɛvər ə ˈkʌstəmər əˈplaɪz tu ˈdɪskaʊnt koʊdz/",
        vi: "Tôi giải thích rằng API trả về lỗi 500 mỗi khi khách hàng áp dụng hai mã giảm giá."
      },
      {
        en: "So far, I've checked the logs, rolled back my last change, and tested the query directly in PostgreSQL.",
        ipa: "/soʊ fɑːr, aɪv tʃɛkt ðə lɑːɡz, roʊld bæk maɪ læst tʃeɪndʒ, ənd ˈtɛstɪd ðə ˈkwɪri dəˈrɛktli ɪn ˈpoʊstɡrɛs ˌkjuː ˈɛl/",
        vi: "Cho đến giờ, tôi đã kiểm tra log, hoàn tác thay đổi gần nhất, và chạy thử câu truy vấn trực tiếp trên PostgreSQL."
      },
      {
        en: "Do you know whether anyone else has run into this issue before?",
        ipa: "/du ju noʊ ˈwɛðər ˈɛniwʌn ɛls hæz rʌn ˈɪntu ðɪs ˈɪʃuː bɪˈfɔːr/",
        vi: "Anh có biết trước đây đã có ai gặp phải lỗi này chưa không?"
      },
      {
        en: "Would you mind taking a quick look at my pull request when you're free?",
        ipa: "/wʊd ju maɪnd ˈteɪkɪŋ ə kwɪk lʊk æt maɪ pʊl rɪˈkwɛst wɛn jʊr friː/",
        vi: "Khi nào rảnh, anh xem qua giúp em pull request được không ạ?"
      },
      {
        en: "David pointed out that the discount was being calculated twice, which I hadn't noticed.",
        ipa: "/ˈdeɪvɪd ˈpɔɪntɪd aʊt ðæt ðə ˈdɪskaʊnt wəz ˈbiːɪŋ ˈkælkjəleɪtɪd twaɪs, wɪtʃ aɪ ˈhædənt ˈnoʊtɪst/",
        vi: "David chỉ ra rằng khoản giảm giá đang bị tính hai lần, điều mà tôi đã không để ý."
      },
      {
        en: "Thanks to his help, I fixed the bug in less than an hour instead of wasting the whole afternoon.",
        ipa: "/θæŋks tu hɪz hɛlp, aɪ fɪkst ðə bʌɡ ɪn lɛs ðæn ən ˈaʊər ɪnˈstɛd ʌv ˈweɪstɪŋ ðə hoʊl ˌæftərˈnuːn/",
        vi: "Nhờ anh ấy giúp, tôi sửa xong lỗi trong chưa đầy một tiếng thay vì mất trắng cả buổi chiều."
      },
      {
        en: "I've learned that asking for help early is not a weakness, as long as I show what I've already tried.",
        ipa: "/aɪv lɜːrnd ðæt ˈæskɪŋ fɔːr hɛlp ˈɜːrli ɪz nɑːt ə ˈwiːknəs, æz lɔːŋ æz aɪ ʃoʊ wʌt aɪv ɔːlˈrɛdi traɪd/",
        vi: "Tôi nhận ra rằng nhờ giúp đỡ sớm không phải là điểm yếu, miễn là tôi cho thấy mình đã thử những gì."
      }
    ],
    vocabulary: [
      { word: "be stuck on", ipa: "/bi stʌk ɑːn/", type: "phrase", meaning: "bị kẹt, bế tắc với (việc gì)" },
      { word: "reach out (to)", ipa: "/riːtʃ aʊt/", type: "phrasal verb", meaning: "liên hệ, chủ động nhờ (ai)" },
      { word: "on my own", ipa: "/ɑːn maɪ oʊn/", type: "phrase", meaning: "tự mình, một mình" },
      { word: "return an error", ipa: "/rɪˈtɜːrn ən ˈɛrər/", type: "phrase", meaning: "trả về lỗi" },
      { word: "apply a discount code", ipa: "/əˈplaɪ ə ˈdɪskaʊnt koʊd/", type: "phrase", meaning: "áp dụng mã giảm giá" },
      { word: "so far", ipa: "/soʊ fɑːr/", type: "phrase", meaning: "cho đến giờ" },
      { word: "roll back", ipa: "/roʊl bæk/", type: "phrasal verb", meaning: "hoàn tác, quay lại phiên bản trước" },
      { word: "whether", ipa: "/ˈwɛðər/", type: "conj", meaning: "liệu ... có ... hay không" },
      { word: "run into", ipa: "/rʌn ˈɪntu/", type: "phrasal verb", meaning: "gặp phải (vấn đề)" },
      { word: "Would you mind + V-ing?", ipa: "/wʊd ju maɪnd/", type: "phrase", meaning: "phiền bạn ... được không?" },
      { word: "pull request", ipa: "/pʊl rɪˈkwɛst/", type: "n", meaning: "yêu cầu gộp code (PR)" },
      { word: "point out", ipa: "/pɔɪnt aʊt/", type: "phrasal verb", meaning: "chỉ ra" },
      { word: "weakness", ipa: "/ˈwiːknəs/", type: "n", meaning: "điểm yếu" },
      { word: "as long as", ipa: "/æz lɔːŋ æz/", type: "conj", meaning: "miễn là" }
    ],
    grammar: [
      {
        sentence: "I've been stuck on a bug in the payment service since this morning, so I decided to ask David for help.",
        explain: "Hiện tại hoàn thành <b>have been + adj</b> với <b>since + mốc thời gian</b> cho trạng thái kéo dài đến hiện tại. <b>ask + someone + for help</b> = nhờ ai giúp. <b>decide to + V</b>."
      },
      {
        sentence: "Before reaching out, I always spend at least thirty minutes trying to solve the problem on my own.",
        explain: "<b>Before + V-ing</b> (giới từ + danh động từ). Cấu trúc <b>spend + thời gian + V-ing</b> = dành thời gian làm gì. <b>try to + V</b> = cố gắng làm gì."
      },
      {
        sentence: "I sent him a message: 'Hey David, do you have a few minutes to look at something with me?'",
        explain: "Mở lời nhờ giúp lịch sự bằng câu hỏi <b>Do you have a few minutes to + V?</b> — hỏi thời gian trước khi nói vấn đề. <b>send + someone + something</b> (hai tân ngữ)."
      },
      {
        sentence: "I explained that the API returns a 500 error whenever a customer applies two discount codes.",
        explain: "<b>explain that + mệnh đề</b>. Giữ <b>hiện tại đơn</b> (<b>returns</b>) vì lỗi vẫn còn đúng ở hiện tại. <b>whenever</b> = bất cứ khi nào."
      },
      {
        sentence: "So far, I've checked the logs, rolled back my last change, and tested the query directly in PostgreSQL.",
        explain: "<b>So far</b> + <b>hiện tại hoàn thành</b> để liệt kê những gì đã thử — rất quan trọng khi nhờ giúp. Một <b>I've</b> dùng chung cho ba động từ <b>checked / rolled back / tested</b>."
      },
      {
        sentence: "Do you know whether anyone else has run into this issue before?",
        explain: "<b>Câu hỏi gián tiếp</b>: <b>Do you know whether + S + V?</b> — sau <b>whether</b> dùng trật tự câu khẳng định (<b>anyone else has run</b>), không đảo ngữ. Lịch sự hơn <i>Has anyone run into...?</i>"
      },
      {
        sentence: "Would you mind taking a quick look at my pull request when you're free?",
        explain: "<b>Would you mind + V-ing?</b> = phiền anh/chị ... được không? Lưu ý động từ theo sau ở dạng <b>V-ing</b>. Muốn đồng ý thì trả lời <b>No, not at all</b>."
      },
      {
        sentence: "David pointed out that the discount was being calculated twice, which I hadn't noticed.",
        explain: "<b>Bị động quá khứ tiếp diễn</b> <b>was being + V3</b>. Mệnh đề quan hệ <b>, which...</b> bổ sung cho cả mệnh đề trước. <b>Quá khứ hoàn thành</b> <b>hadn't noticed</b> = trước đó chưa để ý."
      },
      {
        sentence: "Thanks to his help, I fixed the bug in less than an hour instead of wasting the whole afternoon.",
        explain: "<b>Thanks to + N</b> = nhờ có. <b>instead of + V-ing</b> = thay vì. <b>in less than + thời gian</b> = trong chưa đầy..."
      },
      {
        sentence: "I've learned that asking for help early is not a weakness, as long as I show what I've already tried.",
        explain: "Danh động từ <b>asking for help</b> làm chủ ngữ (động từ số ít <b>is</b>). <b>as long as</b> = miễn là. Mệnh đề danh từ <b>what I've already tried</b>."
      }
    ],
    speaking: [
      {
        cues: "stuck on / recently / what happened",
        question: "When was the last time you were stuck on a problem at work, and what happened?",
        vi: "Lần gần nhất bạn bị bế tắc với một vấn đề trong công việc là khi nào, và chuyện gì đã xảy ra?",
        hint: "Dùng <b>I was stuck on... for...</b> rồi <b>so I decided to...</b>."
      },
      {
        cues: "how long / on your own / before reaching out",
        question: "How long do you usually try on your own before reaching out to a teammate?",
        vi: "Bạn thường tự xoay xở bao lâu trước khi nhờ đồng nghiệp?",
        hint: "Dùng <b>I usually spend + thời gian + V-ing... before + V-ing</b>."
      },
      {
        cues: "start the conversation / ask for help",
        question: "How do you usually start a conversation when you need help from a colleague?",
        vi: "Bạn thường mở lời thế nào khi cần đồng nghiệp giúp đỡ?",
        hint: "Dùng <b>Do you have a few minutes to...?</b> hoặc <b>Would you mind + V-ing...?</b>."
      },
      {
        cues: "explain / already tried / important",
        question: "Why is it important to explain what you have already tried when you ask for help?",
        vi: "Vì sao cần nói rõ những gì bạn đã thử khi nhờ giúp đỡ?",
        hint: "Dùng <b>So far, I've + V3...</b> và <b>so that + S + can + V</b>."
      },
      {
        cues: "do you know whether / indirect question",
        question: "Can you turn the question 'Has anyone fixed this bug before?' into a polite indirect question?",
        vi: "Bạn có thể đổi câu 'Đã có ai sửa lỗi này chưa?' thành câu hỏi gián tiếp lịch sự không?",
        hint: "Dùng <b>Do you know whether + S + V?</b> — nhớ không đảo ngữ sau <b>whether</b>."
      },
      {
        cues: "colleague / point out / didn't notice",
        question: "Has a colleague ever pointed out something that you hadn't noticed?",
        vi: "Đã bao giờ đồng nghiệp chỉ ra điều gì đó mà bạn không để ý chưa?",
        hint: "Dùng <b>He/She pointed out that...</b> + <b>which I hadn't noticed</b>."
      },
      {
        cues: "asking for help / weakness / opinion",
        question: "Do you think asking for help early is a weakness? Why or why not?",
        vi: "Bạn có nghĩ việc nhờ giúp sớm là điểm yếu không? Vì sao?",
        hint: "Dùng <b>I don't think... is a weakness, as long as...</b>."
      }
    ]
  },
  {
    date: "2027-01-19",
    topic: "Làm rõ yêu cầu với PM (Clarifying Requirements with the PM)",
    sentences: [
      {
        en: "This morning, Sarah shared a new user story about letting customers save items to a wishlist.",
        ipa: "/ðɪs ˈmɔːrnɪŋ, ˈsɛrə ʃɛrd ə nuː ˈjuːzər ˈstɔːri əˈbaʊt ˈlɛtɪŋ ˈkʌstəmərz seɪv ˈaɪtəmz tu ə ˈwɪʃlɪst/",
        vi: "Sáng nay, Sarah chia sẻ một user story mới về việc cho phép khách hàng lưu sản phẩm vào danh sách yêu thích."
      },
      {
        en: "The description was quite short, so I booked a fifteen-minute call to clarify a few points before I started coding.",
        ipa: "/ðə dɪˈskrɪpʃən wəz kwaɪt ʃɔːrt, soʊ aɪ bʊkt ə ˌfɪfˈtiːn ˈmɪnɪt kɔːl tu ˈklɛrəfaɪ ə fju pɔɪnts bɪˈfɔːr aɪ ˈstɑːrtɪd ˈkoʊdɪŋ/",
        vi: "Phần mô tả khá ngắn, nên tôi đặt một cuộc gọi mười lăm phút để làm rõ vài điểm trước khi bắt tay vào code."
      },
      {
        en: "Could you clarify who this feature is for — logged-in users only, or guests as well?",
        ipa: "/kʊd ju ˈklɛrəfaɪ huː ðɪs ˈfiːtʃər ɪz fɔːr — ˌlɔːɡd ˈɪn ˈjuːzərz ˈoʊnli, ɔːr ɡɛsts æz wɛl/",
        vi: "Chị có thể nói rõ tính năng này dành cho ai không — chỉ người dùng đã đăng nhập, hay cả khách vãng lai nữa?"
      },
      {
        en: "I also asked her whether there should be a limit on how many items a wishlist can hold.",
        ipa: "/aɪ ˈɔːlsoʊ æskt hɜːr ˈwɛðər ðɛr ʃʊd bi ə ˈlɪmɪt ɑːn haʊ ˈmɛni ˈaɪtəmz ə ˈwɪʃlɪst kæn hoʊld/",
        vi: "Tôi cũng hỏi chị ấy liệu có nên giới hạn số sản phẩm trong một danh sách yêu thích hay không."
      },
      {
        en: "Sarah admitted that she hadn't thought about that and promised to check with the business team.",
        ipa: "/ˈsɛrə ədˈmɪtɪd ðæt ʃi ˈhædənt θɔːt əˈbaʊt ðæt ənd ˈprɑːmɪst tu tʃɛk wɪð ðə ˈbɪznəs tiːm/",
        vi: "Sarah thừa nhận chị chưa nghĩ đến điều đó và hứa sẽ hỏi lại bên kinh doanh."
      },
      {
        en: "I'd like to understand the goal behind the feature, not just what the screen should look like.",
        ipa: "/aɪd laɪk tu ˌʌndərˈstænd ðə ɡoʊl bɪˈhaɪnd ðə ˈfiːtʃər, nɑːt dʒʌst wʌt ðə skriːn ʃʊd lʊk laɪk/",
        vi: "Tôi muốn hiểu mục tiêu đằng sau tính năng, chứ không chỉ là màn hình trông như thế nào."
      },
      {
        en: "Is this a must-have for the next release, or is it something we could add later?",
        ipa: "/ɪz ðɪs ə ˈmʌst hæv fɔːr ðə nɛkst rɪˈliːs, ɔːr ɪz ɪt ˈsʌmθɪŋ wi kʊd æd ˈleɪtər/",
        vi: "Đây là tính năng bắt buộc cho bản phát hành tới, hay là thứ chúng ta có thể bổ sung sau?"
      },
      {
        en: "When a requirement is vague, I prefer asking a 'silly' question to building the wrong thing.",
        ipa: "/wɛn ə rɪˈkwaɪərmənt ɪz veɪɡ, aɪ prɪˈfɜːr ˈæskɪŋ ə ˈsɪli ˈkwɛstʃən tu ˈbɪldɪŋ ðə rɔːŋ θɪŋ/",
        vi: "Khi yêu cầu còn mơ hồ, tôi thà hỏi một câu 'ngớ ngẩn' còn hơn làm ra một thứ sai."
      },
      {
        en: "Could you tell me where I can find the latest mockups for this page?",
        ipa: "/kʊd ju tɛl mi wɛr aɪ kæn faɪnd ðə ˈleɪtɪst ˈmɑːkʌps fɔːr ðɪs peɪdʒ/",
        vi: "Chị có thể cho em biết em tìm bản thiết kế mới nhất của trang này ở đâu không?"
      },
      {
        en: "After the call, I updated the ticket with her answers so that Tom and Mai would have the same information.",
        ipa: "/ˈæftər ðə kɔːl, aɪ ˈʌpdeɪtɪd ðə ˈtɪkɪt wɪð hɜːr ˈænsərz soʊ ðæt tɑːm ənd maɪ wʊd hæv ðə seɪm ˌɪnfərˈmeɪʃən/",
        vi: "Sau cuộc gọi, tôi cập nhật câu trả lời của chị ấy vào ticket để Tom và Mai cũng nắm cùng thông tin."
      }
    ],
    vocabulary: [
      { word: "user story", ipa: "/ˈjuːzər ˈstɔːri/", type: "n", meaning: "mô tả tính năng từ góc nhìn người dùng" },
      { word: "wishlist", ipa: "/ˈwɪʃlɪst/", type: "n", meaning: "danh sách yêu thích" },
      { word: "book a call", ipa: "/bʊk ə kɔːl/", type: "phrase", meaning: "đặt lịch một cuộc gọi" },
      { word: "clarify", ipa: "/ˈklɛrəfaɪ/", type: "v", meaning: "làm rõ" },
      { word: "logged-in user", ipa: "/ˌlɔːɡd ˈɪn ˈjuːzər/", type: "n", meaning: "người dùng đã đăng nhập" },
      { word: "guest", ipa: "/ɡɛst/", type: "n", meaning: "khách (chưa đăng nhập)" },
      { word: "admit", ipa: "/ədˈmɪt/", type: "v", meaning: "thừa nhận" },
      { word: "check with", ipa: "/tʃɛk wɪð/", type: "phrasal verb", meaning: "hỏi lại, xác nhận với (ai)" },
      { word: "goal behind", ipa: "/ɡoʊl bɪˈhaɪnd/", type: "phrase", meaning: "mục tiêu đằng sau (điều gì)" },
      { word: "must-have", ipa: "/ˈmʌst hæv/", type: "n", meaning: "thứ bắt buộc phải có" },
      { word: "release", ipa: "/rɪˈliːs/", type: "n", meaning: "bản phát hành" },
      { word: "requirement", ipa: "/rɪˈkwaɪərmənt/", type: "n", meaning: "yêu cầu (nghiệp vụ)" },
      { word: "vague", ipa: "/veɪɡ/", type: "adj", meaning: "mơ hồ, không rõ ràng" },
      { word: "mockup", ipa: "/ˈmɑːkʌp/", type: "n", meaning: "bản thiết kế mẫu giao diện" },
      { word: "ticket", ipa: "/ˈtɪkɪt/", type: "n", meaning: "phiếu công việc (Jira...)" }
    ],
    grammar: [
      {
        sentence: "This morning, Sarah shared a new user story about letting customers save items to a wishlist.",
        explain: "<b>about + V-ing</b> (giới từ + danh động từ). <b>let + someone + V nguyên mẫu</b> = cho phép ai làm gì (<b>letting customers save</b>)."
      },
      {
        sentence: "The description was quite short, so I booked a fifteen-minute call to clarify a few points before I started coding.",
        explain: "Tính từ ghép <b>fifteen-minute</b> (số + danh từ số ít, có gạch nối) đứng trước danh từ. <b>to clarify</b> chỉ mục đích. <b>start + V-ing</b>."
      },
      {
        sentence: "Could you clarify who this feature is for — logged-in users only, or guests as well?",
        explain: "<b>Could you clarify + từ để hỏi + S + V?</b> — câu hỏi gián tiếp nên dùng trật tự khẳng định <b>who this feature is for</b> (không phải <i>who is this feature for</i>). Giới từ <b>for</b> đứng cuối."
      },
      {
        sentence: "I also asked her whether there should be a limit on how many items a wishlist can hold.",
        explain: "Câu hỏi tường thuật <b>ask + someone + whether + S + V</b>. Mệnh đề <b>how many items a wishlist can hold</b> cũng giữ trật tự khẳng định."
      },
      {
        sentence: "Sarah admitted that she hadn't thought about that and promised to check with the business team.",
        explain: "<b>admit that + mệnh đề</b>; <b>quá khứ hoàn thành</b> <b>hadn't thought</b> chỉ việc xảy ra (hoặc không xảy ra) trước thời điểm nói chuyện. <b>promise to + V</b>."
      },
      {
        sentence: "I'd like to understand the goal behind the feature, not just what the screen should look like.",
        explain: "<b>I'd like to + V</b> = tôi muốn (lịch sự). <b>not just</b> = không chỉ. Mệnh đề danh từ <b>what the screen should look like</b> (look like = trông như thế nào)."
      },
      {
        sentence: "Is this a must-have for the next release, or is it something we could add later?",
        explain: "Câu hỏi lựa chọn <b>Is it A, or is it B?</b> giúp PM trả lời nhanh. <b>something (that) we could add</b> — mệnh đề quan hệ lược bỏ <b>that</b>."
      },
      {
        sentence: "When a requirement is vague, I prefer asking a 'silly' question to building the wrong thing.",
        explain: "<b>prefer + V-ing + to + V-ing</b> = thích làm A hơn làm B (<b>to</b> là giới từ nên theo sau là V-ing)."
      },
      {
        sentence: "Could you tell me where I can find the latest mockups for this page?",
        explain: "Câu hỏi gián tiếp <b>Could you tell me + where + S + V?</b> — không đảo ngữ: <b>where I can find</b> (không phải <i>where can I find</i>)."
      },
      {
        sentence: "After the call, I updated the ticket with her answers so that Tom and Mai would have the same information.",
        explain: "<b>so that + S + would + V</b> chỉ mục đích trong câu quá khứ (<b>can</b> → <b>could/would</b>). <b>update + something + with + N</b>."
      }
    ],
    speaking: [
      {
        cues: "user story / unclear / what do you do",
        question: "What do you usually do when a user story is unclear?",
        vi: "Bạn thường làm gì khi một user story chưa rõ ràng?",
        hint: "Dùng <b>I book a short call to clarify...</b> hoặc <b>I ask whether...</b>."
      },
      {
        cues: "could you clarify / who / for",
        question: "How would you ask your PM who a new feature is for?",
        vi: "Bạn sẽ hỏi PM như thế nào để biết tính năng mới dành cho ai?",
        hint: "Dùng <b>Could you clarify who + S + V...?</b> — trật tự khẳng định."
      },
      {
        cues: "limit / whether / ask",
        question: "What questions would you ask about limits or rules before building a feature?",
        vi: "Bạn sẽ hỏi gì về giới hạn hoặc quy tắc trước khi làm một tính năng?",
        hint: "Dùng <b>I'd ask whether there should be...</b>."
      },
      {
        cues: "goal behind / why important",
        question: "Why is it important to understand the goal behind a feature?",
        vi: "Vì sao cần hiểu mục tiêu đằng sau một tính năng?",
        hint: "Dùng <b>not just... but also...</b> và <b>so that + S + can + V</b>."
      },
      {
        cues: "must-have / nice-to-have / priority",
        question: "How do you find out whether a feature is a must-have or something that can wait?",
        vi: "Bạn làm thế nào để biết một tính năng là bắt buộc hay có thể để sau?",
        hint: "Dùng câu hỏi lựa chọn <b>Is this..., or is it something we could...?</b>."
      },
      {
        cues: "prefer / silly question / wrong thing",
        question: "Do you prefer asking a 'silly' question or guessing? Why?",
        vi: "Bạn thích hỏi một câu 'ngớ ngẩn' hay tự đoán hơn? Vì sao?",
        hint: "Dùng <b>I prefer + V-ing + to + V-ing</b>."
      },
      {
        cues: "after the call / share / team",
        question: "After clarifying a requirement, how do you share the answers with the rest of the team?",
        vi: "Sau khi làm rõ yêu cầu, bạn chia sẻ câu trả lời với cả nhóm như thế nào?",
        hint: "Dùng <b>I update... so that everyone would/can...</b>."
      }
    ]
  },
  {
    date: "2027-01-20",
    topic: "Xác nhận lại để hiểu đúng (Confirming and Paraphrasing)",
    sentences: [
      {
        en: "Misunderstandings are expensive in software, so I always confirm what I've heard before I start working.",
        ipa: "/ˌmɪsʌndərˈstændɪŋz ɑːr ɪkˈspɛnsɪv ɪn ˈsɔːftwɛr, soʊ aɪ ˈɔːlweɪz kənˈfɜːrm wʌt aɪv hɜːrd bɪˈfɔːr aɪ stɑːrt ˈwɜːrkɪŋ/",
        vi: "Hiểu lầm trong phần mềm rất tốn kém, nên tôi luôn xác nhận lại những gì mình nghe được trước khi bắt tay vào làm."
      },
      {
        en: "In today's call, David explained how he wanted me to restructure the order API.",
        ipa: "/ɪn təˈdeɪz kɔːl, ˈdeɪvɪd ɪkˈspleɪnd haʊ hi ˈwɑːntɪd mi tu riːˈstrʌktʃər ði ˈɔːrdər ˌeɪ piː ˈaɪ/",
        vi: "Trong cuộc gọi hôm nay, David giải thích anh ấy muốn tôi tái cấu trúc API đơn hàng như thế nào."
      },
      {
        en: "Let me make sure I got this right: you want me to split the endpoint into two smaller ones?",
        ipa: "/lɛt mi meɪk ʃʊr aɪ ɡɑːt ðɪs raɪt: ju wɑːnt mi tu splɪt ði ˈɛndpɔɪnt ˈɪntu tu ˈsmɔːlər wʌnz/",
        vi: "Để em chắc là mình hiểu đúng nhé: anh muốn em tách endpoint này thành hai cái nhỏ hơn, phải không?"
      },
      {
        en: "So what you're saying is that the old endpoint should still work until the mobile app is updated.",
        ipa: "/soʊ wʌt jʊr ˈseɪɪŋ ɪz ðæt ði oʊld ˈɛndpɔɪnt ʃʊd stɪl wɜːrk ənˈtɪl ðə ˈmoʊbəl æp ɪz ˌʌpˈdeɪtɪd/",
        vi: "Vậy ý anh là endpoint cũ vẫn phải hoạt động cho đến khi ứng dụng di động được cập nhật."
      },
      {
        en: "Just to confirm, you mean we'll remove it in the next sprint, not this one?",
        ipa: "/dʒʌst tu kənˈfɜːrm, ju miːn wil rɪˈmuːv ɪt ɪn ðə nɛkst sprɪnt, nɑːt ðɪs wʌn/",
        vi: "Em xác nhận lại chút, ý anh là mình sẽ gỡ nó ở sprint sau, không phải sprint này, đúng không?"
      },
      {
        en: "Paraphrasing in my own words helps me notice gaps that I would otherwise miss.",
        ipa: "/ˈpɛrəfreɪzɪŋ ɪn maɪ oʊn wɜːrdz hɛlps mi ˈnoʊtɪs ɡæps ðæt aɪ wʊd ˈʌðərwaɪz mɪs/",
        vi: "Diễn đạt lại bằng lời của mình giúp tôi nhận ra những chỗ còn thiếu mà nếu không thì tôi đã bỏ sót."
      },
      {
        en: "David corrected one detail: the response format had to stay exactly the same.",
        ipa: "/ˈdeɪvɪd kəˈrɛktɪd wʌn ˈdiːteɪl: ðə rɪˈspɑːns ˈfɔːrmæt hæd tu steɪ ɪɡˈzæktli ðə seɪm/",
        vi: "David chỉnh lại một chi tiết: định dạng phản hồi phải giữ nguyên y hệt."
      },
      {
        en: "If I hadn't checked, I would have changed the format and broken Tom's frontend.",
        ipa: "/ɪf aɪ ˈhædənt tʃɛkt, aɪ wʊd əv tʃeɪndʒd ðə ˈfɔːrmæt ənd ˈbroʊkən tɑːmz ˈfrʌntɛnd/",
        vi: "Nếu tôi không hỏi lại, tôi đã đổi định dạng và làm hỏng phần frontend của Tom rồi."
      },
      {
        en: "To avoid sounding rude, I start with phrases like 'Just so I'm on the same page...'",
        ipa: "/tu əˈvɔɪd ˈsaʊndɪŋ ruːd, aɪ stɑːrt wɪð ˈfreɪzɪz laɪk dʒʌst soʊ aɪm ɑːn ðə seɪm peɪdʒ/",
        vi: "Để không nghe có vẻ thiếu lịch sự, tôi mở đầu bằng những câu như 'Để chắc là mình hiểu giống nhau...'"
      },
      {
        en: "At the end of the call, I repeated the main points, and David replied, 'Yes, that's exactly it.'",
        ipa: "/æt ði ɛnd ʌv ðə kɔːl, aɪ rɪˈpiːtɪd ðə meɪn pɔɪnts, ənd ˈdeɪvɪd rɪˈplaɪd, jɛs, ðæts ɪɡˈzæktli ɪt/",
        vi: "Cuối cuộc gọi, tôi nhắc lại các ý chính, và David đáp: 'Đúng, chính xác là vậy.'"
      }
    ],
    vocabulary: [
      { word: "misunderstanding", ipa: "/ˌmɪsʌndərˈstændɪŋ/", type: "n", meaning: "sự hiểu lầm" },
      { word: "confirm", ipa: "/kənˈfɜːrm/", type: "v", meaning: "xác nhận" },
      { word: "restructure", ipa: "/riːˈstrʌktʃər/", type: "v", meaning: "tái cấu trúc" },
      { word: "get something right", ipa: "/ɡɛt ˈsʌmθɪŋ raɪt/", type: "phrase", meaning: "hiểu/làm đúng điều gì" },
      { word: "split into", ipa: "/splɪt ˈɪntu/", type: "phrasal verb", meaning: "tách thành" },
      { word: "endpoint", ipa: "/ˈɛndpɔɪnt/", type: "n", meaning: "điểm cuối API (đường dẫn gọi API)" },
      { word: "What you're saying is...", ipa: "/wʌt jʊr ˈseɪɪŋ ɪz/", type: "phrase", meaning: "Ý anh/chị là..." },
      { word: "Just to confirm", ipa: "/dʒʌst tu kənˈfɜːrm/", type: "phrase", meaning: "xác nhận lại chút" },
      { word: "sprint", ipa: "/sprɪnt/", type: "n", meaning: "chu kỳ phát triển (1–2 tuần)" },
      { word: "paraphrase", ipa: "/ˈpɛrəfreɪz/", type: "v", meaning: "diễn đạt lại bằng lời khác" },
      { word: "gap", ipa: "/ɡæp/", type: "n", meaning: "chỗ thiếu, lỗ hổng" },
      { word: "otherwise", ipa: "/ˈʌðərwaɪz/", type: "adv", meaning: "nếu không thì" },
      { word: "response format", ipa: "/rɪˈspɑːns ˈfɔːrmæt/", type: "n", meaning: "định dạng dữ liệu trả về" },
      { word: "be on the same page", ipa: "/bi ɑːn ðə seɪm peɪdʒ/", type: "phrase", meaning: "hiểu giống nhau, thống nhất" }
    ],
    grammar: [
      {
        sentence: "Misunderstandings are expensive in software, so I always confirm what I've heard before I start working.",
        explain: "Mệnh đề danh từ <b>what I've heard</b> làm tân ngữ của <b>confirm</b>. <b>before + S + V</b> (hiện tại đơn cho thói quen)."
      },
      {
        sentence: "In today's call, David explained how he wanted me to restructure the order API.",
        explain: "Câu hỏi gián tiếp <b>explain how + S + V</b> (không đảo ngữ). <b>want + someone + to V</b> = muốn ai làm gì. Sở hữu cách với thời gian: <b>today's call</b>."
      },
      {
        sentence: "Let me make sure I got this right: you want me to split the endpoint into two smaller ones?",
        explain: "Cụm mở đầu <b>Let me make sure I got this right</b> + câu khẳng định lên giọng ở cuối để xác nhận. <b>split A into B</b>. <b>ones</b> thay cho danh từ số nhiều đã nhắc."
      },
      {
        sentence: "So what you're saying is that the old endpoint should still work until the mobile app is updated.",
        explain: "Câu chẻ <b>What you're saying is that + mệnh đề</b> để diễn đạt lại ý người khác. <b>until</b> + hiện tại đơn (bị động <b>is updated</b>) cho mốc tương lai."
      },
      {
        sentence: "Just to confirm, you mean we'll remove it in the next sprint, not this one?",
        explain: "<b>Just to confirm, you mean...?</b> — câu khẳng định dùng như câu hỏi xác nhận. <b>not this one</b> để đối chiếu, loại trừ khả năng còn lại."
      },
      {
        sentence: "Paraphrasing in my own words helps me notice gaps that I would otherwise miss.",
        explain: "Danh động từ <b>Paraphrasing</b> làm chủ ngữ (động từ số ít <b>helps</b>). <b>help + someone + V nguyên mẫu</b>. <b>would otherwise + V</b> = nếu không thì đã..."
      },
      {
        sentence: "David corrected one detail: the response format had to stay exactly the same.",
        explain: "<b>had to + V</b> = quá khứ của <b>have to</b> (bắt buộc). <b>stay + adj/the same</b> = giữ nguyên. Dấu hai chấm để giải thích chi tiết."
      },
      {
        sentence: "If I hadn't checked, I would have changed the format and broken Tom's frontend.",
        explain: "<b>Câu điều kiện loại 3</b>: <b>If + had (not) + V3, would have + V3</b> — giả định trái với quá khứ. <b>would have</b> dùng chung cho <b>changed</b> và <b>broken</b>."
      },
      {
        sentence: "To avoid sounding rude, I start with phrases like 'Just so I'm on the same page...'",
        explain: "<b>To + V</b> đứng đầu câu chỉ mục đích. <b>avoid + V-ing</b>. <b>sound + adj</b> = nghe có vẻ. <b>Just so I'm on the same page</b> = để chắc là ta hiểu giống nhau."
      },
      {
        sentence: "At the end of the call, I repeated the main points, and David replied, 'Yes, that's exactly it.'",
        explain: "Hai mệnh đề quá khứ đơn nối bằng <b>, and</b>. Câu trích dẫn trực tiếp sau <b>replied</b>. <b>That's exactly it</b> = chính xác là vậy."
      }
    ],
    speaking: [
      {
        cues: "misunderstanding / cost / example",
        question: "Can you describe a misunderstanding at work that cost you time?",
        vi: "Bạn có thể kể về một lần hiểu lầm trong công việc làm bạn mất thời gian không?",
        hint: "Dùng quá khứ đơn và <b>If I had..., I wouldn't have...</b>."
      },
      {
        cues: "make sure / got this right / phrase",
        question: "What phrase do you use to check that you understood a task correctly?",
        vi: "Bạn dùng câu nào để kiểm tra xem mình đã hiểu đúng nhiệm vụ chưa?",
        hint: "Dùng <b>Let me make sure I got this right: you want me to...?</b>."
      },
      {
        cues: "paraphrase / what you're saying",
        question: "How would you paraphrase a request from your tech lead to confirm it?",
        vi: "Bạn sẽ diễn đạt lại yêu cầu của tech lead như thế nào để xác nhận?",
        hint: "Dùng <b>So what you're saying is that...</b>."
      },
      {
        cues: "just to confirm / deadline",
        question: "How would you confirm a deadline that someone mentioned quickly on a call?",
        vi: "Bạn sẽ xác nhận lại một hạn chót mà ai đó nói nhanh trong cuộc gọi như thế nào?",
        hint: "Dùng <b>Just to confirm, you mean... , not...?</b>."
      },
      {
        cues: "paraphrasing / helps / notice gaps",
        question: "Why does paraphrasing help you notice gaps in a requirement?",
        vi: "Vì sao diễn đạt lại giúp bạn nhận ra chỗ thiếu trong yêu cầu?",
        hint: "Dùng <b>V-ing + helps me + V</b> và <b>would otherwise + V</b>."
      },
      {
        cues: "if you hadn't checked / what would have happened",
        question: "Think of a time you double-checked something. What would have happened if you hadn't?",
        vi: "Hãy nghĩ về một lần bạn kiểm tra lại. Điều gì sẽ xảy ra nếu bạn không làm vậy?",
        hint: "Dùng điều kiện loại 3 <b>If I hadn't + V3, I would have + V3</b>."
      },
      {
        cues: "avoid sounding rude / confirming",
        question: "How can you confirm something without sounding rude or unsure?",
        vi: "Làm sao để xác nhận lại mà không nghe có vẻ thiếu lịch sự hay thiếu tự tin?",
        hint: "Dùng <b>To avoid + V-ing, I...</b> và <b>Just so I'm on the same page...</b>."
      }
    ]
  },
  {
    date: "2027-01-21",
    topic: "Hỏi về edge case & tiêu chí nghiệm thu (Edge Cases & Acceptance Criteria)",
    sentences: [
      {
        en: "Before I estimate a task, I go through the acceptance criteria with Mai and Sarah.",
        ipa: "/bɪˈfɔːr aɪ ˈɛstɪmeɪt ə tæsk, aɪ ɡoʊ θruː ði əkˈsɛptəns kraɪˈtɪriə wɪð maɪ ənd ˈsɛrə/",
        vi: "Trước khi ước lượng một đầu việc, tôi rà lại tiêu chí nghiệm thu cùng Mai và Sarah."
      },
      {
        en: "Acceptance criteria describe the conditions a feature must meet before it can be marked as done.",
        ipa: "/əkˈsɛptəns kraɪˈtɪriə dɪˈskraɪb ðə kənˈdɪʃənz ə ˈfiːtʃər mʌst miːt bɪˈfɔːr ɪt kæn bi mɑːrkt æz dʌn/",
        vi: "Tiêu chí nghiệm thu mô tả các điều kiện mà một tính năng phải đáp ứng trước khi được đánh dấu là hoàn thành."
      },
      {
        en: "This week, we discussed the refund feature, which lets customers return damaged products.",
        ipa: "/ðɪs wiːk, wi dɪˈskʌst ðə ˈriːfʌnd ˈfiːtʃər, wɪtʃ lɛts ˈkʌstəmərz rɪˈtɜːrn ˈdæmɪdʒd ˈprɑːdʌkts/",
        vi: "Tuần này, chúng tôi bàn về tính năng hoàn tiền, cho phép khách hàng trả lại sản phẩm bị hư hỏng."
      },
      {
        en: "What should happen if a customer requests a refund after the thirty-day period has ended?",
        ipa: "/wʌt ʃʊd ˈhæpən ɪf ə ˈkʌstəmər rɪˈkwɛsts ə ˈriːfʌnd ˈæftər ðə ˈθɜːrti deɪ ˈpɪriəd hæz ˈɛndɪd/",
        vi: "Chuyện gì nên xảy ra nếu khách hàng yêu cầu hoàn tiền sau khi hết thời hạn ba mươi ngày?"
      },
      {
        en: "Mai, who always thinks like a tester, asked whether a partial refund was allowed.",
        ipa: "/maɪ, huː ˈɔːlweɪz θɪŋks laɪk ə ˈtɛstər, æskt ˈwɛðər ə ˈpɑːrʃəl ˈriːfʌnd wəz əˈlaʊd/",
        vi: "Mai, người luôn suy nghĩ như một tester, hỏi liệu có cho phép hoàn tiền một phần hay không."
      },
      {
        en: "I wondered what would happen if the payment gateway timed out in the middle of a refund.",
        ipa: "/aɪ ˈwʌndərd wʌt wʊd ˈhæpən ɪf ðə ˈpeɪmənt ˈɡeɪtweɪ taɪmd aʊt ɪn ðə ˈmɪdəl ʌv ə ˈriːfʌnd/",
        vi: "Tôi băn khoăn không biết chuyện gì sẽ xảy ra nếu cổng thanh toán bị quá thời gian chờ giữa lúc đang hoàn tiền."
      },
      {
        en: "Do we need to handle orders that were paid with a gift card, or is that out of scope?",
        ipa: "/du wi niːd tu ˈhændəl ˈɔːrdərz ðæt wɜːr peɪd wɪð ə ɡɪft kɑːrd, ɔːr ɪz ðæt aʊt ʌv skoʊp/",
        vi: "Mình có cần xử lý các đơn hàng thanh toán bằng thẻ quà tặng không, hay việc đó nằm ngoài phạm vi?"
      },
      {
        en: "Sarah said that gift cards would be handled in a later phase, so we wrote that down explicitly.",
        ipa: "/ˈsɛrə sɛd ðæt ɡɪft kɑːrdz wʊd bi ˈhændəld ɪn ə ˈleɪtər feɪz, soʊ wi roʊt ðæt daʊn ɪkˈsplɪsɪtli/",
        vi: "Sarah nói thẻ quà tặng sẽ được xử lý ở giai đoạn sau, nên chúng tôi ghi rõ điều đó ra."
      },
      {
        en: "Clear criteria make it much easier for Mai to write test cases and for me to know when I'm finished.",
        ipa: "/klɪr kraɪˈtɪriə meɪk ɪt mʌtʃ ˈiːziər fɔːr maɪ tu raɪt tɛst ˈkeɪsɪz ənd fɔːr mi tu noʊ wɛn aɪm ˈfɪnɪʃt/",
        vi: "Tiêu chí rõ ràng giúp Mai viết test case dễ hơn nhiều, và giúp tôi biết khi nào mình đã làm xong."
      },
      {
        en: "Asking about edge cases early takes a little time, but it saves us from nasty surprises in production.",
        ipa: "/ˈæskɪŋ əˈbaʊt ɛdʒ ˈkeɪsɪz ˈɜːrli teɪks ə ˈlɪtəl taɪm, bʌt ɪt seɪvz ʌs frʌm ˈnæsti sərˈpraɪzɪz ɪn prəˈdʌkʃən/",
        vi: "Hỏi về các trường hợp biên từ sớm tốn chút thời gian, nhưng nó giúp chúng tôi tránh những bất ngờ khó chịu trên môi trường production."
      }
    ],
    vocabulary: [
      { word: "estimate", ipa: "/ˈɛstɪmeɪt/", type: "v", meaning: "ước lượng (thời gian, công sức)" },
      { word: "go through", ipa: "/ɡoʊ θruː/", type: "phrasal verb", meaning: "rà soát, xem kỹ từng mục" },
      { word: "acceptance criteria", ipa: "/əkˈsɛptəns kraɪˈtɪriə/", type: "n", meaning: "tiêu chí nghiệm thu" },
      { word: "meet a condition", ipa: "/miːt ə kənˈdɪʃən/", type: "phrase", meaning: "đáp ứng điều kiện" },
      { word: "mark as done", ipa: "/mɑːrk æz dʌn/", type: "phrase", meaning: "đánh dấu là hoàn thành" },
      { word: "refund", ipa: "/ˈriːfʌnd/", type: "n", meaning: "sự hoàn tiền" },
      { word: "partial", ipa: "/ˈpɑːrʃəl/", type: "adj", meaning: "một phần" },
      { word: "wonder", ipa: "/ˈwʌndər/", type: "v", meaning: "băn khoăn, tự hỏi" },
      { word: "payment gateway", ipa: "/ˈpeɪmənt ˈɡeɪtweɪ/", type: "n", meaning: "cổng thanh toán" },
      { word: "time out", ipa: "/taɪm aʊt/", type: "phrasal verb", meaning: "quá thời gian chờ (hệ thống)" },
      { word: "out of scope", ipa: "/aʊt ʌv skoʊp/", type: "phrase", meaning: "ngoài phạm vi (công việc)" },
      { word: "phase", ipa: "/feɪz/", type: "n", meaning: "giai đoạn" },
      { word: "explicitly", ipa: "/ɪkˈsplɪsɪtli/", type: "adv", meaning: "một cách rõ ràng, tường minh" },
      { word: "test case", ipa: "/tɛst keɪs/", type: "n", meaning: "kịch bản kiểm thử" },
      { word: "edge case", ipa: "/ɛdʒ keɪs/", type: "n", meaning: "trường hợp biên, tình huống hiếm" }
    ],
    grammar: [
      {
        sentence: "Before I estimate a task, I go through the acceptance criteria with Mai and Sarah.",
        explain: "<b>Before + S + V</b> (hiện tại đơn cho quy trình lặp lại). Phrasal verb <b>go through</b> = rà soát kỹ. <b>criteria</b> là số nhiều của <b>criterion</b>."
      },
      {
        sentence: "Acceptance criteria describe the conditions a feature must meet before it can be marked as done.",
        explain: "Mệnh đề quan hệ lược <b>that</b>: <b>the conditions (that) a feature must meet</b>. Bị động với động từ khuyết thiếu <b>can be + V3</b> (<b>can be marked</b>)."
      },
      {
        sentence: "This week, we discussed the refund feature, which lets customers return damaged products.",
        explain: "<b>discuss + N</b> (không có <i>about</i>). Mệnh đề quan hệ không xác định <b>, which...</b>. <b>let + someone + V nguyên mẫu</b>."
      },
      {
        sentence: "What should happen if a customer requests a refund after the thirty-day period has ended?",
        explain: "Mẫu hỏi edge case <b>What should happen if...?</b>. <b>after + hiện tại hoàn thành</b> nhấn mạnh việc đã kết thúc. Tính từ ghép <b>thirty-day</b> (danh từ số ít)."
      },
      {
        sentence: "Mai, who always thinks like a tester, asked whether a partial refund was allowed.",
        explain: "Mệnh đề quan hệ không xác định <b>, who...,</b> chen giữa chủ ngữ và động từ. Câu hỏi tường thuật <b>asked whether + S + V</b> với lùi thì (<b>is</b> → <b>was</b>)."
      },
      {
        sentence: "I wondered what would happen if the payment gateway timed out in the middle of a refund.",
        explain: "Câu hỏi gián tiếp sau <b>wonder</b>: <b>I wondered what would happen if...</b> — kết hợp điều kiện loại 2 (<b>would + V</b> / <b>if + quá khứ đơn</b>) để nêu giả định."
      },
      {
        sentence: "Do we need to handle orders that were paid with a gift card, or is that out of scope?",
        explain: "Câu hỏi lựa chọn <b>Do we need to..., or is that...?</b>. Mệnh đề quan hệ với bị động <b>that were paid</b>. <b>out of scope</b> = ngoài phạm vi."
      },
      {
        sentence: "Sarah said that gift cards would be handled in a later phase, so we wrote that down explicitly.",
        explain: "Câu tường thuật lùi thì <b>will be handled</b> → <b>would be handled</b> (bị động). Phrasal verb tách được <b>write that down</b>."
      },
      {
        sentence: "Clear criteria make it much easier for Mai to write test cases and for me to know when I'm finished.",
        explain: "Cấu trúc <b>make it + adj + for someone + to V</b>. <b>much + so sánh hơn</b> (<b>much easier</b>) để nhấn mạnh. Lặp <b>for... to...</b> cho hai đối tượng."
      },
      {
        sentence: "Asking about edge cases early takes a little time, but it saves us from nasty surprises in production.",
        explain: "Danh động từ làm chủ ngữ <b>Asking about...</b> + động từ số ít <b>takes</b>. <b>save + someone + from + N</b> = giúp ai tránh khỏi điều gì."
      }
    ],
    speaking: [
      {
        cues: "acceptance criteria / what / why useful",
        question: "What are acceptance criteria, and why are they useful for your team?",
        vi: "Tiêu chí nghiệm thu là gì, và vì sao chúng hữu ích cho nhóm của bạn?",
        hint: "Dùng <b>They describe the conditions (that) a feature must meet...</b> và <b>make it easier for... to...</b>."
      },
      {
        cues: "before estimating / go through",
        question: "What do you check before you estimate a task?",
        vi: "Bạn kiểm tra những gì trước khi ước lượng một đầu việc?",
        hint: "Dùng <b>Before I estimate..., I go through...</b>."
      },
      {
        cues: "edge case / what should happen if",
        question: "Can you think of an edge case for a login or checkout feature?",
        vi: "Bạn có thể nghĩ ra một trường hợp biên cho tính năng đăng nhập hoặc thanh toán không?",
        hint: "Dùng <b>What should happen if + S + V?</b>."
      },
      {
        cues: "wonder / timed out / payment",
        question: "What would you wonder about if an external service you depend on failed?",
        vi: "Bạn sẽ băn khoăn điều gì nếu một dịch vụ bên ngoài mà bạn phụ thuộc bị lỗi?",
        hint: "Dùng <b>I'd wonder what would happen if...</b> / <b>whether...</b>."
      },
      {
        cues: "out of scope / handle / ask",
        question: "How would you politely ask whether something is out of scope?",
        vi: "Bạn sẽ hỏi lịch sự thế nào để biết một việc có nằm ngoài phạm vi không?",
        hint: "Dùng câu hỏi lựa chọn <b>Do we need to..., or is that out of scope?</b>."
      },
      {
        cues: "tester / think like / questions",
        question: "How does a tester like Mai think differently from a developer?",
        vi: "Một tester như Mai suy nghĩ khác lập trình viên như thế nào?",
        hint: "Dùng mệnh đề quan hệ <b>, who...,</b> và <b>asks whether...</b>."
      },
      {
        cues: "edge cases early / worth it",
        question: "Is it worth spending time on edge cases early in a project? Why?",
        vi: "Có đáng bỏ thời gian cho các trường hợp biên ngay từ đầu dự án không? Vì sao?",
        hint: "Dùng <b>V-ing + takes..., but it saves us from...</b>."
      }
    ]
  },
  {
    date: "2027-01-22",
    topic: "Khi nghe không rõ & follow-up (When You Didn't Catch It & Following Up)",
    sentences: [
      {
        en: "Video calls with Tom can be tricky because his connection sometimes breaks up.",
        ipa: "/ˈvɪdioʊ kɔːlz wɪð tɑːm kæn bi ˈtrɪki bɪˈkɔːz hɪz kəˈnɛkʃən ˈsʌmtaɪmz breɪks ʌp/",
        vi: "Gọi video với Tom đôi khi khá khó vì đường truyền của anh ấy thỉnh thoảng bị chập chờn."
      },
      {
        en: "Sorry, you cut out for a second — could you say that again?",
        ipa: "/ˈsɑːri, ju kʌt aʊt fɔːr ə ˈsɛkənd — kʊd ju seɪ ðæt əˈɡɛn/",
        vi: "Xin lỗi, tiếng anh bị mất một chút — anh nói lại được không?"
      },
      {
        en: "When people talk fast, I ask, 'Would you mind slowing down a little? I want to make sure I catch everything.'",
        ipa: "/wɛn ˈpiːpəl tɔːk fæst, aɪ æsk, wʊd ju maɪnd ˈsloʊɪŋ daʊn ə ˈlɪtəl? aɪ wɑːnt tu meɪk ʃʊr aɪ kætʃ ˈɛvriθɪŋ/",
        vi: "Khi người khác nói nhanh, tôi hỏi: 'Phiền anh nói chậm lại một chút được không? Em muốn chắc là mình nghe kịp hết.'"
      },
      {
        en: "If I don't recognize a term, I simply ask what it stands for instead of pretending to understand.",
        ipa: "/ɪf aɪ doʊnt ˈrɛkəɡnaɪz ə tɜːrm, aɪ ˈsɪmpli æsk wʌt ɪt stændz fɔːr ɪnˈstɛd ʌv prɪˈtɛndɪŋ tu ˌʌndərˈstænd/",
        vi: "Nếu không nhận ra một thuật ngữ, tôi cứ hỏi nó là viết tắt của gì thay vì giả vờ hiểu."
      },
      {
        en: "Yesterday, I didn't catch the name of the library Tom mentioned, so I asked him to spell it.",
        ipa: "/ˈjɛstərdeɪ, aɪ ˈdɪdənt kætʃ ðə neɪm ʌv ðə ˈlaɪbrɛri tɑːm ˈmɛnʃənd, soʊ aɪ æskt hɪm tu spɛl ɪt/",
        vi: "Hôm qua, tôi không nghe rõ tên thư viện mà Tom nhắc đến, nên tôi nhờ anh ấy đánh vần."
      },
      {
        en: "Could you drop the link in the chat so I don't get it wrong?",
        ipa: "/kʊd ju drɑːp ðə lɪŋk ɪn ðə tʃæt soʊ aɪ doʊnt ɡɛt ɪt rɔːŋ/",
        vi: "Anh gửi đường link vào khung chat giúp em để em khỏi ghi nhầm nhé?"
      },
      {
        en: "After the call, I posted a quick recap in our Slack channel to make sure nothing was lost.",
        ipa: "/ˈæftər ðə kɔːl, aɪ ˈpoʊstɪd ə kwɪk ˈriːkæp ɪn ˈaʊər slæk ˈtʃænəl tu meɪk ʃʊr ˈnʌθɪŋ wəz lɔːst/",
        vi: "Sau cuộc gọi, tôi đăng một bản tóm tắt nhanh lên kênh Slack của nhóm để chắc chắn không bỏ sót gì."
      },
      {
        en: "In my message, I wrote, 'Following up on our call, could you confirm whether you need the new field by Friday?'",
        ipa: "/ɪn maɪ ˈmɛsɪdʒ, aɪ roʊt, ˈfɑːloʊɪŋ ʌp ɑːn ˈaʊər kɔːl, kʊd ju kənˈfɜːrm ˈwɛðər ju niːd ðə nuː fiːld baɪ ˈfraɪdeɪ/",
        vi: "Trong tin nhắn, tôi viết: 'Tiếp nối cuộc gọi vừa rồi, anh xác nhận giúp em là anh có cần trường dữ liệu mới trước thứ Sáu không nhé?'"
      },
      {
        en: "If I haven't heard back within a day, I send a gentle reminder rather than waiting forever.",
        ipa: "/ɪf aɪ ˈhævənt hɜːrd bæk wɪˈðɪn ə deɪ, aɪ sɛnd ə ˈdʒɛntəl rɪˈmaɪndər ˈræðər ðæn ˈweɪtɪŋ fərˈɛvər/",
        vi: "Nếu trong vòng một ngày chưa nhận được phản hồi, tôi gửi một lời nhắc nhẹ nhàng thay vì chờ mãi."
      },
      {
        en: "Nobody minds repeating something once, but everyone minds fixing a mistake caused by a guess.",
        ipa: "/ˈnoʊbɑːdi maɪndz rɪˈpiːtɪŋ ˈsʌmθɪŋ wʌns, bʌt ˈɛvriwʌn maɪndz ˈfɪksɪŋ ə mɪˈsteɪk kɔːzd baɪ ə ɡɛs/",
        vi: "Chẳng ai ngại nhắc lại một lần, nhưng ai cũng ngại phải sửa một lỗi do đoán mò gây ra."
      }
    ],
    vocabulary: [
      { word: "tricky", ipa: "/ˈtrɪki/", type: "adj", meaning: "khó xử lý, rắc rối" },
      { word: "break up", ipa: "/breɪk ʌp/", type: "phrasal verb", meaning: "(tiếng/đường truyền) bị chập chờn, rè" },
      { word: "cut out", ipa: "/kʌt aʊt/", type: "phrasal verb", meaning: "(tiếng) bị mất, bị ngắt" },
      { word: "slow down", ipa: "/sloʊ daʊn/", type: "phrasal verb", meaning: "chậm lại" },
      { word: "catch", ipa: "/kætʃ/", type: "v", meaning: "nghe kịp, nghe rõ" },
      { word: "recognize", ipa: "/ˈrɛkəɡnaɪz/", type: "v", meaning: "nhận ra" },
      { word: "stand for", ipa: "/stænd fɔːr/", type: "phrasal verb", meaning: "là viết tắt của" },
      { word: "pretend", ipa: "/prɪˈtɛnd/", type: "v", meaning: "giả vờ" },
      { word: "spell", ipa: "/spɛl/", type: "v", meaning: "đánh vần" },
      { word: "drop a link", ipa: "/drɑːp ə lɪŋk/", type: "phrase", meaning: "gửi đường link (vào chat)" },
      { word: "recap", ipa: "/ˈriːkæp/", type: "n", meaning: "bản tóm tắt lại" },
      { word: "follow up on", ipa: "/ˈfɑːloʊ ʌp ɑːn/", type: "phrasal verb", meaning: "tiếp tục theo dõi, hỏi tiếp về" },
      { word: "hear back", ipa: "/hɪr bæk/", type: "phrasal verb", meaning: "nhận được phản hồi" },
      { word: "gentle reminder", ipa: "/ˈdʒɛntəl rɪˈmaɪndər/", type: "n", meaning: "lời nhắc nhẹ nhàng" }
    ],
    grammar: [
      {
        sentence: "Video calls with Tom can be tricky because his connection sometimes breaks up.",
        explain: "<b>can be + adj</b> diễn tả điều đôi khi xảy ra. <b>because + mệnh đề</b>. Phrasal verb <b>break up</b> = (đường truyền) chập chờn."
      },
      {
        sentence: "Sorry, you cut out for a second — could you say that again?",
        explain: "Mẫu xin nhắc lại khi mạng kém: <b>Sorry, you cut out... — could you say that again?</b>. <b>Could you + V?</b> lịch sự hơn <i>Repeat, please</i>."
      },
      {
        sentence: "When people talk fast, I ask, 'Would you mind slowing down a little? I want to make sure I catch everything.'",
        explain: "<b>Would you mind + V-ing?</b> (<b>slowing down</b>). Thêm lý do <b>I want to make sure + S + V</b> để lời đề nghị mềm mại hơn."
      },
      {
        sentence: "If I don't recognize a term, I simply ask what it stands for instead of pretending to understand.",
        explain: "Câu hỏi gián tiếp <b>ask what it stands for</b> (không đảo ngữ, giới từ <b>for</b> ở cuối). <b>instead of + V-ing</b>. <b>pretend to + V</b>."
      },
      {
        sentence: "Yesterday, I didn't catch the name of the library Tom mentioned, so I asked him to spell it.",
        explain: "<b>didn't catch</b> = không nghe rõ. Mệnh đề quan hệ lược <b>that</b>: <b>the library (that) Tom mentioned</b>. <b>ask + someone + to V</b>."
      },
      {
        sentence: "Could you drop the link in the chat so I don't get it wrong?",
        explain: "<b>Could you + V...?</b> + <b>so (that) + S + don't + V</b> chỉ mục đích tránh điều gì. <b>get something wrong</b> = hiểu/ghi sai."
      },
      {
        sentence: "After the call, I posted a quick recap in our Slack channel to make sure nothing was lost.",
        explain: "<b>to make sure + mệnh đề</b> chỉ mục đích. Bị động quá khứ <b>was lost</b>. <b>nothing</b> đã mang nghĩa phủ định nên động từ ở dạng khẳng định."
      },
      {
        sentence: "In my message, I wrote, 'Following up on our call, could you confirm whether you need the new field by Friday?'",
        explain: "Mở đầu tin nhắn follow-up bằng <b>Following up on + N</b>. Câu hỏi gián tiếp <b>could you confirm whether + S + V?</b>. <b>by + thời điểm</b> = trước/chậm nhất là."
      },
      {
        sentence: "If I haven't heard back within a day, I send a gentle reminder rather than waiting forever.",
        explain: "<b>If + hiện tại hoàn thành</b> nhấn mạnh việc chưa xảy ra tính đến lúc đó. <b>within + thời gian</b> = trong vòng. <b>rather than + V-ing</b> = thay vì."
      },
      {
        sentence: "Nobody minds repeating something once, but everyone minds fixing a mistake caused by a guess.",
        explain: "<b>mind + V-ing</b> = ngại/phiền làm gì. <b>Nobody / everyone</b> đi với động từ số ít (<b>minds</b>). Rút gọn mệnh đề quan hệ bị động <b>a mistake (which was) caused by...</b>."
      }
    ],
    speaking: [
      {
        cues: "bad connection / video call / what do you say",
        question: "What do you say when someone's voice cuts out during a video call?",
        vi: "Bạn nói gì khi tiếng của ai đó bị mất trong cuộc gọi video?",
        hint: "Dùng <b>Sorry, you cut out — could you say that again?</b>."
      },
      {
        cues: "talk too fast / would you mind",
        question: "How would you politely ask a colleague to speak more slowly?",
        vi: "Bạn sẽ lịch sự nhờ đồng nghiệp nói chậm lại như thế nào?",
        hint: "Dùng <b>Would you mind + V-ing...?</b> + lý do <b>I want to make sure...</b>."
      },
      {
        cues: "unfamiliar term / stand for / pretend",
        question: "What do you do when you hear a term or acronym you don't know?",
        vi: "Bạn làm gì khi nghe một thuật ngữ hoặc từ viết tắt mà bạn không biết?",
        hint: "Dùng <b>I ask what it stands for instead of + V-ing</b>."
      },
      {
        cues: "didn't catch / name / ask",
        question: "Tell me about a time you didn't catch an important detail. How did you handle it?",
        vi: "Kể về một lần bạn không nghe rõ một chi tiết quan trọng. Bạn đã xử lý thế nào?",
        hint: "Dùng <b>I didn't catch..., so I asked him/her to...</b>."
      },
      {
        cues: "recap / after a call / why",
        question: "Why is it a good idea to post a recap after an important call?",
        vi: "Vì sao nên đăng bản tóm tắt sau một cuộc gọi quan trọng?",
        hint: "Dùng <b>to make sure + mệnh đề</b> và <b>so that everyone...</b>."
      },
      {
        cues: "follow-up message / confirm whether",
        question: "How would you write a short follow-up message to confirm a detail after a meeting?",
        vi: "Bạn sẽ viết tin nhắn follow-up ngắn thế nào để xác nhận một chi tiết sau cuộc họp?",
        hint: "Dùng <b>Following up on..., could you confirm whether...?</b>."
      },
      {
        cues: "no reply / how long / reminder",
        question: "How long do you wait before sending a reminder if nobody replies?",
        vi: "Bạn chờ bao lâu trước khi gửi lời nhắc nếu không ai trả lời?",
        hint: "Dùng <b>If I haven't heard back within..., I...</b> và <b>rather than + V-ing</b>."
      }
    ]
  },
  {
    date: "2027-01-23",
    topic: "Ôn tập tuần Dev 5: Từ vựng & Ngữ pháp (Dev Week 5 Review 1)",
    sentences: [
      {
        en: "This week was all about asking good questions at work, from getting help from a teammate to following up after a call.",
        ipa: "/ðɪs wiːk wəz ɔːl əˈbaʊt ˈæskɪŋ ɡʊd ˈkwɛstʃənz æt wɜːrk, frʌm ˈɡɛtɪŋ hɛlp frʌm ə ˈtiːmmeɪt tu ˈfɑːloʊɪŋ ʌp ˈæftər ə kɔːl/",
        vi: "Tuần này xoay quanh việc đặt câu hỏi hay trong công việc, từ nhờ đồng nghiệp giúp đến follow-up sau cuộc gọi."
      },
      {
        en: "When I'm stuck on a bug, I try on my own first and then reach out with a short summary of what I've tried.",
        ipa: "/wɛn aɪm stʌk ɑːn ə bʌɡ, aɪ traɪ ɑːn maɪ oʊn fɜːrst ənd ðɛn riːtʃ aʊt wɪð ə ʃɔːrt ˈsʌməri ʌv wʌt aɪv traɪd/",
        vi: "Khi bị kẹt với một lỗi, tôi tự thử trước rồi mới nhờ người khác kèm một bản tóm tắt ngắn những gì đã thử."
      },
      {
        en: "'Would you mind + V-ing?' is a soft way to ask for a favor, like reviewing my pull request.",
        ipa: "/wʊd ju maɪnd viː ˈɪŋ ɪz ə sɔːft weɪ tu æsk fɔːr ə ˈfeɪvər, laɪk rɪˈvjuːɪŋ maɪ pʊl rɪˈkwɛst/",
        vi: "'Would you mind + V-ing?' là cách nhẹ nhàng để nhờ vả, ví dụ như nhờ review pull request."
      },
      {
        en: "With Sarah, I learned to ask 'Could you clarify...?' whenever a user story is vague.",
        ipa: "/wɪð ˈsɛrə, aɪ lɜːrnd tu æsk kʊd ju ˈklɛrəfaɪ ˈwɛnˈɛvər ə ˈjuːzər ˈstɔːri ɪz veɪɡ/",
        vi: "Với Sarah, tôi học cách hỏi 'Could you clarify...?' mỗi khi một user story còn mơ hồ."
      },
      {
        en: "A must-have goes into the next release, while a nice-to-have can wait for a later phase.",
        ipa: "/ə ˈmʌst hæv ɡoʊz ˈɪntu ðə nɛkst rɪˈliːs, waɪl ə ˈnaɪs tu hæv kæn weɪt fɔːr ə ˈleɪtər feɪz/",
        vi: "Tính năng bắt buộc sẽ vào bản phát hành tới, còn tính năng 'có thì tốt' có thể chờ giai đoạn sau."
      },
      {
        en: "To check my understanding, I say 'Let me make sure I got this right' and then paraphrase what I heard.",
        ipa: "/tu tʃɛk maɪ ˌʌndərˈstændɪŋ, aɪ seɪ lɛt mi meɪk ʃʊr aɪ ɡɑːt ðɪs raɪt ənd ðɛn ˈpɛrəfreɪz wʌt aɪ hɜːrd/",
        vi: "Để kiểm tra mình hiểu đúng chưa, tôi nói 'Let me make sure I got this right' rồi diễn đạt lại điều mình nghe."
      },
      {
        en: "In indirect questions, the subject comes before the verb, so I say 'Do you know where it is?', not 'where is it'.",
        ipa: "/ɪn ˌɪndəˈrɛkt ˈkwɛstʃənz, ðə ˈsʌbdʒɪkt kʌmz bɪˈfɔːr ðə vɜːrb, soʊ aɪ seɪ du ju noʊ wɛr ɪt ɪz, nɑːt wɛr ɪz ɪt/",
        vi: "Trong câu hỏi gián tiếp, chủ ngữ đứng trước động từ, nên tôi nói 'Do you know where it is?', chứ không nói 'where is it'."
      },
      {
        en: "Clear acceptance criteria and a list of edge cases help the whole team agree on what 'done' means.",
        ipa: "/klɪr əkˈsɛptəns kraɪˈtɪriə ənd ə lɪst ʌv ɛdʒ ˈkeɪsɪz hɛlp ðə hoʊl tiːm əˈɡriː ɑːn wʌt dʌn miːnz/",
        vi: "Tiêu chí nghiệm thu rõ ràng và danh sách trường hợp biên giúp cả nhóm thống nhất 'xong' nghĩa là gì."
      },
      {
        en: "If something is out of scope, we write it down explicitly so that nobody builds it by mistake.",
        ipa: "/ɪf ˈsʌmθɪŋ ɪz aʊt ʌv skoʊp, wi raɪt ɪt daʊn ɪkˈsplɪsɪtli soʊ ðæt ˈnoʊbɑːdi bɪldz ɪt baɪ mɪˈsteɪk/",
        vi: "Nếu một việc nằm ngoài phạm vi, chúng tôi ghi rõ ra để không ai làm nhầm nó."
      },
      {
        en: "Finally, when I don't catch something, I ask people to repeat it, and I always follow up with a recap.",
        ipa: "/ˈfaɪnəli, wɛn aɪ doʊnt kætʃ ˈsʌmθɪŋ, aɪ æsk ˈpiːpəl tu rɪˈpiːt ɪt, ənd aɪ ˈɔːlweɪz ˈfɑːloʊ ʌp wɪð ə ˈriːkæp/",
        vi: "Cuối cùng, khi không nghe rõ điều gì, tôi nhờ người ta nhắc lại, và luôn gửi bản tóm tắt để follow-up."
      }
    ],
    vocabulary: [
      { word: "be stuck on", ipa: "/bi stʌk ɑːn/", type: "phrase", meaning: "bị kẹt, bế tắc với (Ngày 50)" },
      { word: "reach out (to)", ipa: "/riːtʃ aʊt/", type: "phrasal verb", meaning: "liên hệ, chủ động nhờ (Ngày 50)" },
      { word: "run into", ipa: "/rʌn ˈɪntu/", type: "phrasal verb", meaning: "gặp phải (vấn đề) (Ngày 50)" },
      { word: "point out", ipa: "/pɔɪnt aʊt/", type: "phrasal verb", meaning: "chỉ ra (Ngày 50)" },
      { word: "clarify", ipa: "/ˈklɛrəfaɪ/", type: "v", meaning: "làm rõ (Ngày 51)" },
      { word: "vague", ipa: "/veɪɡ/", type: "adj", meaning: "mơ hồ (Ngày 51)" },
      { word: "must-have", ipa: "/ˈmʌst hæv/", type: "n", meaning: "thứ bắt buộc phải có (Ngày 51)" },
      { word: "check with", ipa: "/tʃɛk wɪð/", type: "phrasal verb", meaning: "hỏi lại, xác nhận với (Ngày 51)" },
      { word: "paraphrase", ipa: "/ˈpɛrəfreɪz/", type: "v", meaning: "diễn đạt lại (Ngày 52)" },
      { word: "be on the same page", ipa: "/bi ɑːn ðə seɪm peɪdʒ/", type: "phrase", meaning: "hiểu giống nhau (Ngày 52)" },
      { word: "acceptance criteria", ipa: "/əkˈsɛptəns kraɪˈtɪriə/", type: "n", meaning: "tiêu chí nghiệm thu (Ngày 53)" },
      { word: "edge case", ipa: "/ɛdʒ keɪs/", type: "n", meaning: "trường hợp biên (Ngày 53)" },
      { word: "out of scope", ipa: "/aʊt ʌv skoʊp/", type: "phrase", meaning: "ngoài phạm vi (Ngày 53)" },
      { word: "cut out", ipa: "/kʌt aʊt/", type: "phrasal verb", meaning: "(tiếng) bị mất, bị ngắt (Ngày 54)" },
      { word: "hear back", ipa: "/hɪr bæk/", type: "phrasal verb", meaning: "nhận được phản hồi (Ngày 54)" }
    ],
    grammar: [
      {
        sentence: "This week was all about asking good questions at work, from getting help from a teammate to following up after a call.",
        explain: "<b>be all about + V-ing/N</b> = xoay quanh. <b>from + V-ing + to + V-ing</b> để nêu phạm vi. Tổng quan cả tuần (Ngày 50–54)."
      },
      {
        sentence: "When I'm stuck on a bug, I try on my own first and then reach out with a short summary of what I've tried.",
        explain: "Ôn <b>be stuck on</b>, <b>on my own</b>, <b>reach out</b> và mệnh đề <b>what I've tried</b> (Ngày 50 – Nhờ đồng nghiệp giúp đỡ). <b>first... and then...</b> để nêu trình tự."
      },
      {
        sentence: "'Would you mind + V-ing?' is a soft way to ask for a favor, like reviewing my pull request.",
        explain: "Ôn <b>Would you mind + V-ing?</b> (Ngày 50, Ngày 54). <b>a way to + V</b> = cách để làm gì. <b>like + V-ing</b> để đưa ví dụ."
      },
      {
        sentence: "With Sarah, I learned to ask 'Could you clarify...?' whenever a user story is vague.",
        explain: "Ôn <b>Could you clarify + từ để hỏi + S + V?</b> (Ngày 51 – Làm rõ yêu cầu với PM). <b>learn to + V</b>; <b>whenever</b> = mỗi khi."
      },
      {
        sentence: "A must-have goes into the next release, while a nice-to-have can wait for a later phase.",
        explain: "<b>while</b> dùng để đối lập hai ý. Ôn <b>must-have</b>, <b>release</b> (Ngày 51) và <b>phase</b> (Ngày 53). <b>nice-to-have</b> = thứ có thì tốt, không bắt buộc."
      },
      {
        sentence: "To check my understanding, I say 'Let me make sure I got this right' and then paraphrase what I heard.",
        explain: "Ôn mẫu xác nhận <b>Let me make sure I got this right</b> và động từ <b>paraphrase</b> (Ngày 52 – Xác nhận lại để hiểu đúng). <b>To + V</b> đầu câu chỉ mục đích."
      },
      {
        sentence: "In indirect questions, the subject comes before the verb, so I say 'Do you know where it is?', not 'where is it'.",
        explain: "Quy tắc trọng tâm của tuần: <b>câu hỏi gián tiếp</b> (<b>Do you know / Could you tell me / I wonder + wh-/whether + S + V</b>) không đảo ngữ (Ngày 50, 51, 53, 54)."
      },
      {
        sentence: "Clear acceptance criteria and a list of edge cases help the whole team agree on what 'done' means.",
        explain: "Chủ ngữ ghép <b>A and B</b> → động từ số nhiều <b>help</b>. <b>help + someone + V</b>; <b>agree on + N/mệnh đề</b>. Ôn từ vựng Ngày 53 – Edge case & tiêu chí nghiệm thu."
      },
      {
        sentence: "If something is out of scope, we write it down explicitly so that nobody builds it by mistake.",
        explain: "Câu điều kiện loại 0/1 mô tả quy trình. <b>so that + S + V</b> chỉ mục đích. Ôn <b>out of scope</b>, <b>explicitly</b> (Ngày 53). <b>by mistake</b> = do nhầm lẫn."
      },
      {
        sentence: "Finally, when I don't catch something, I ask people to repeat it, and I always follow up with a recap.",
        explain: "Ôn <b>catch</b> (= nghe kịp), <b>ask + someone + to V</b>, <b>follow up with + N</b> và <b>recap</b> (Ngày 54 – Khi nghe không rõ & follow-up)."
      }
    ],
    speaking: [
      {
        cues: "stuck / reach out / what you tried",
        question: "Describe how you would ask a teammate for help after being stuck for an hour.",
        vi: "Hãy mô tả cách bạn nhờ đồng nghiệp giúp sau khi bị kẹt một tiếng đồng hồ.",
        hint: "Dùng <b>I've been stuck on... since...</b> và <b>So far, I've...</b> (Ngày 50)."
      },
      {
        cues: "indirect question / turn / polite",
        question: "Can you turn 'When is the deadline?' into a polite indirect question?",
        vi: "Bạn có thể đổi câu 'Hạn chót là khi nào?' thành câu hỏi gián tiếp lịch sự không?",
        hint: "Dùng <b>Could you tell me when + S + V?</b> hoặc <b>Do you know when...?</b> (Ngày 51)."
      },
      {
        cues: "clarify / requirement / PM",
        question: "What would you ask your PM if a requirement were vague?",
        vi: "Bạn sẽ hỏi PM điều gì nếu một yêu cầu còn mơ hồ?",
        hint: "Dùng <b>Could you clarify...?</b> và câu hỏi lựa chọn <b>Is this..., or...?</b> (Ngày 51)."
      },
      {
        cues: "paraphrase / just to confirm",
        question: "How do you confirm that you understood a task correctly?",
        vi: "Bạn xác nhận mình đã hiểu đúng nhiệm vụ như thế nào?",
        hint: "Dùng <b>So what you're saying is...</b> / <b>Just to confirm, you mean...?</b> (Ngày 52)."
      },
      {
        cues: "edge case / out of scope / example",
        question: "Give an example of an edge case and say whether it should be in scope.",
        vi: "Hãy nêu một ví dụ về trường hợp biên và cho biết nó có nên nằm trong phạm vi không.",
        hint: "Dùng <b>What should happen if...?</b> và <b>..., or is that out of scope?</b> (Ngày 53)."
      },
      {
        cues: "didn't catch / repeat / follow up",
        question: "What do you do when you miss something on a call, both during and after it?",
        vi: "Bạn làm gì khi bỏ lỡ thông tin trong cuộc gọi, cả trong lúc gọi lẫn sau đó?",
        hint: "Dùng <b>Sorry, I didn't catch...</b> và <b>Following up on..., could you confirm...?</b> (Ngày 54)."
      }
    ]
  },
  {
    date: "2027-01-24",
    topic: "Ôn tập tuần Dev 5: Luyện nói tổng hợp (Dev Week 5 Review 2)",
    sentences: [
      {
        en: "Although I try to solve problems on my own first, I reach out to David as soon as I've been stuck for more than an hour.",
        ipa: "/ɔːlˈðoʊ aɪ traɪ tu sɑːlv ˈprɑːbləmz ɑːn maɪ oʊn fɜːrst, aɪ riːtʃ aʊt tu ˈdeɪvɪd æz suːn æz aɪv bɪn stʌk fɔːr mɔːr ðæn ən ˈaʊər/",
        vi: "Mặc dù tôi cố tự giải quyết vấn đề trước, tôi sẽ nhờ David ngay khi đã bị kẹt quá một tiếng."
      },
      {
        en: "Because Sarah's user stories are sometimes vague, I ask clarifying questions and then paraphrase her answers to confirm them.",
        ipa: "/bɪˈkɔːz ˈsɛrəz ˈjuːzər ˈstɔːriz ɑːr ˈsʌmtaɪmz veɪɡ, aɪ æsk ˈklɛrəfaɪɪŋ ˈkwɛstʃənz ənd ðɛn ˈpɛrəfreɪz hɜːr ˈænsərz tu kənˈfɜːrm ðɛm/",
        vi: "Vì user story của Sarah đôi khi còn mơ hồ, tôi đặt câu hỏi làm rõ rồi diễn đạt lại câu trả lời của chị ấy để xác nhận."
      },
      {
        en: "Whereas Tom often talks fast on calls, Sarah writes very detailed tickets, so I adapt the way I ask questions.",
        ipa: "/wɛrˈæz tɑːm ˈɔːfən tɔːks fæst ɑːn kɔːlz, ˈsɛrə raɪts ˈvɛri dɪˈteɪld ˈtɪkɪts, soʊ aɪ əˈdæpt ðə weɪ aɪ æsk ˈkwɛstʃənz/",
        vi: "Trong khi Tom thường nói nhanh trong các cuộc gọi, Sarah lại viết ticket rất chi tiết, nên tôi điều chỉnh cách đặt câu hỏi cho phù hợp."
      },
      {
        en: "In addition to clarifying the main requirement, I always ask about edge cases, such as what happens when a payment times out.",
        ipa: "/ɪn əˈdɪʃən tu ˈklɛrəfaɪɪŋ ðə meɪn rɪˈkwaɪərmənt, aɪ ˈɔːlweɪz æsk əˈbaʊt ɛdʒ ˈkeɪsɪz, sʌtʃ æz wʌt ˈhæpənz wɛn ə ˈpeɪmənt taɪmz aʊt/",
        vi: "Ngoài việc làm rõ yêu cầu chính, tôi luôn hỏi về các trường hợp biên, chẳng hạn chuyện gì xảy ra khi thanh toán bị quá thời gian chờ."
      },
      {
        en: "However busy my teammates are, they never mind helping me, as long as I explain what I've already tried.",
        ipa: "/haʊˈɛvər ˈbɪzi maɪ ˈtiːmmeɪts ɑːr, ðeɪ ˈnɛvər maɪnd ˈhɛlpɪŋ mi, æz lɔːŋ æz aɪ ɪkˈspleɪn wʌt aɪv ɔːlˈrɛdi traɪd/",
        vi: "Dù đồng nghiệp bận đến đâu, họ cũng không ngại giúp tôi, miễn là tôi giải thích những gì mình đã thử."
      },
      {
        en: "As soon as a call ends, I post a recap in Slack, so everyone stays on the same page.",
        ipa: "/æz suːn æz ə kɔːl ɛndz, aɪ poʊst ə ˈriːkæp ɪn slæk, soʊ ˈɛvriwʌn steɪz ɑːn ðə seɪm peɪdʒ/",
        vi: "Ngay khi cuộc gọi kết thúc, tôi đăng bản tóm tắt lên Slack, nhờ vậy mọi người luôn hiểu giống nhau."
      },
      {
        en: "No matter how confident I feel, I say 'Just to confirm...' before I estimate a task, because a wrong assumption can cost days.",
        ipa: "/noʊ ˈmætər haʊ ˈkɑːnfɪdənt aɪ fiːl, aɪ seɪ dʒʌst tu kənˈfɜːrm bɪˈfɔːr aɪ ˈɛstɪmeɪt ə tæsk, bɪˈkɔːz ə rɔːŋ əˈsʌmpʃən kæn kɔːst deɪz/",
        vi: "Dù tự tin đến đâu, tôi vẫn nói 'Just to confirm...' trước khi ước lượng một đầu việc, vì một giả định sai có thể tốn mất vài ngày."
      },
      {
        en: "Mai asked whether the refund rules were final, but Sarah hadn't decided yet, so we marked them as out of scope for now.",
        ipa: "/maɪ æskt ˈwɛðər ðə ˈriːfʌnd ruːlz wɜːr ˈfaɪnəl, bʌt ˈsɛrə ˈhædənt dɪˈsaɪdɪd jɛt, soʊ wi mɑːrkt ðɛm æz aʊt ʌv skoʊp fɔːr naʊ/",
        vi: "Mai hỏi liệu quy tắc hoàn tiền đã chốt chưa, nhưng Sarah vẫn chưa quyết định, nên chúng tôi tạm đánh dấu chúng là ngoài phạm vi."
      },
      {
        en: "If I hadn't asked Tom to repeat the field name, I would have built the wrong API, and Mai's test cases would have failed.",
        ipa: "/ɪf aɪ ˈhædənt æskt tɑːm tu rɪˈpiːt ðə fiːld neɪm, aɪ wʊd əv bɪlt ðə rɔːŋ ˌeɪ piː ˈaɪ, ənd maɪz tɛst ˈkeɪsɪz wʊd əv feɪld/",
        vi: "Nếu tôi không nhờ Tom nhắc lại tên trường dữ liệu, tôi đã làm sai API, và các test case của Mai đã thất bại."
      },
      {
        en: "Asking good questions may feel slow at first; however, it is much faster than fixing the wrong feature later.",
        ipa: "/ˈæskɪŋ ɡʊd ˈkwɛstʃənz meɪ fiːl sloʊ æt fɜːrst; haʊˈɛvər, ɪt ɪz mʌtʃ ˈfæstər ðæn ˈfɪksɪŋ ðə rɔːŋ ˈfiːtʃər ˈleɪtər/",
        vi: "Đặt câu hỏi kỹ lúc đầu có vẻ chậm; tuy nhiên, nó nhanh hơn nhiều so với việc sửa một tính năng làm sai về sau."
      }
    ],
    vocabulary: [
      { word: "as soon as", ipa: "/æz suːn æz/", type: "conj", meaning: "ngay khi" },
      { word: "whereas", ipa: "/wɛrˈæz/", type: "conj", meaning: "trong khi (đối lập)" },
      { word: "adapt", ipa: "/əˈdæpt/", type: "v", meaning: "điều chỉnh cho phù hợp" },
      { word: "in addition to + V-ing", ipa: "/ɪn əˈdɪʃən tu/", type: "phrase", meaning: "ngoài việc..." },
      { word: "however + adj", ipa: "/haʊˈɛvər/", type: "adv", meaning: "dù ... đến đâu" },
      { word: "no matter how", ipa: "/noʊ ˈmætər haʊ/", type: "phrase", meaning: "bất kể ... thế nào" },
      { word: "assumption", ipa: "/əˈsʌmpʃən/", type: "n", meaning: "giả định" },
      { word: "clarifying question", ipa: "/ˈklɛrəfaɪɪŋ ˈkwɛstʃən/", type: "n", meaning: "câu hỏi làm rõ (Ngày 51)" },
      { word: "reach out (to)", ipa: "/riːtʃ aʊt/", type: "phrasal verb", meaning: "chủ động nhờ, liên hệ (Ngày 50)" },
      { word: "be on the same page", ipa: "/bi ɑːn ðə seɪm peɪdʒ/", type: "phrase", meaning: "hiểu giống nhau (Ngày 52)" },
      { word: "time out", ipa: "/taɪm aʊt/", type: "phrasal verb", meaning: "quá thời gian chờ (Ngày 53)" },
      { word: "recap", ipa: "/ˈriːkæp/", type: "n", meaning: "bản tóm tắt lại (Ngày 54)" },
      { word: "for now", ipa: "/fɔːr naʊ/", type: "phrase", meaning: "tạm thời, trước mắt" }
    ],
    grammar: [
      {
        sentence: "Although I try to solve problems on my own first, I reach out to David as soon as I've been stuck for more than an hour.",
        explain: "<b>Although + mệnh đề</b> (nhượng bộ) + <b>as soon as + hiện tại hoàn thành</b> (= ngay khi đã...). Nối Ngày 50 – Nhờ đồng nghiệp giúp đỡ."
      },
      {
        sentence: "Because Sarah's user stories are sometimes vague, I ask clarifying questions and then paraphrase her answers to confirm them.",
        explain: "<b>Because</b> đứng đầu câu nêu lý do; <b>to confirm</b> chỉ mục đích. Hiện tại phân từ <b>clarifying</b> làm tính từ. Nối Ngày 51 và Ngày 52."
      },
      {
        sentence: "Whereas Tom often talks fast on calls, Sarah writes very detailed tickets, so I adapt the way I ask questions.",
        explain: "<b>Whereas + mệnh đề</b> = trong khi (đối lập hai người/hai việc). <b>so</b> chỉ kết quả. <b>the way (that) + S + V</b> = cách mà. Nối Ngày 54 và Ngày 51."
      },
      {
        sentence: "In addition to clarifying the main requirement, I always ask about edge cases, such as what happens when a payment times out.",
        explain: "<b>In addition to + V-ing</b> (<b>to</b> là giới từ). <b>such as + mệnh đề danh từ</b> để đưa ví dụ. Nối Ngày 51 và Ngày 53."
      },
      {
        sentence: "However busy my teammates are, they never mind helping me, as long as I explain what I've already tried.",
        explain: "<b>However + adj + S + be</b> = dù ... đến đâu. <b>mind + V-ing</b>. <b>as long as</b> = miễn là. Ôn Ngày 50 (nhờ giúp) và cấu trúc <b>mind</b> (Ngày 54)."
      },
      {
        sentence: "As soon as a call ends, I post a recap in Slack, so everyone stays on the same page.",
        explain: "<b>As soon as + hiện tại đơn</b> cho thói quen. <b>so</b> chỉ kết quả; <b>everyone + V số ít</b> (<b>stays</b>). Nối Ngày 54 (recap) và Ngày 52 (on the same page)."
      },
      {
        sentence: "No matter how confident I feel, I say 'Just to confirm...' before I estimate a task, because a wrong assumption can cost days.",
        explain: "<b>No matter how + adj + S + V</b> = dù ... thế nào. <b>because</b> nêu lý do. Nối Ngày 52 (Just to confirm) và Ngày 53 (estimate)."
      },
      {
        sentence: "Mai asked whether the refund rules were final, but Sarah hadn't decided yet, so we marked them as out of scope for now.",
        explain: "Câu hỏi tường thuật <b>asked whether + S + V</b> (lùi thì). <b>but</b> + <b>quá khứ hoàn thành</b> <b>hadn't decided yet</b>; <b>so</b> chỉ kết quả. Ôn Ngày 53."
      },
      {
        sentence: "If I hadn't asked Tom to repeat the field name, I would have built the wrong API, and Mai's test cases would have failed.",
        explain: "<b>Câu điều kiện loại 3</b> <b>If + hadn't + V3, would have + V3</b> với hai hệ quả nối bằng <b>and</b>. Nối Ngày 54, Ngày 52 và Ngày 53."
      },
      {
        sentence: "Asking good questions may feel slow at first; however, it is much faster than fixing the wrong feature later.",
        explain: "<b>; however,</b> nối hai mệnh đề độc lập đối lập. <b>much + so sánh hơn + than + V-ing</b>. Danh động từ làm chủ ngữ. Tổng kết cả tuần (Ngày 50–54)."
      }
    ],
    speaking: [
      {
        cues: "try on your own / although / reach out",
        question: "How do you balance solving problems on your own with asking for help early?",
        vi: "Bạn cân bằng giữa việc tự giải quyết vấn đề và nhờ giúp sớm như thế nào?",
        hint: "Kết hợp Ngày 50 và 52: <b>Although I..., I reach out as soon as...</b>."
      },
      {
        cues: "vague requirement / clarify / paraphrase",
        question: "Walk me through what you do from receiving a vague user story to confirming you understood it.",
        vi: "Hãy kể từng bước bạn làm từ lúc nhận một user story mơ hồ đến lúc xác nhận đã hiểu đúng.",
        hint: "Kết hợp Ngày 51 và 52: <b>Because..., I first ask... and then paraphrase...</b>."
      },
      {
        cues: "whereas / colleagues / communication styles",
        question: "How do the communication styles of two of your colleagues differ, and how do you adapt?",
        vi: "Phong cách giao tiếp của hai đồng nghiệp của bạn khác nhau thế nào, và bạn điều chỉnh ra sao?",
        hint: "Dùng <b>Whereas A..., B..., so I...</b> (Ngày 51, 54)."
      },
      {
        cues: "in addition to / edge cases / requirement",
        question: "Besides the main requirement, what else do you ask about before you start a feature?",
        vi: "Ngoài yêu cầu chính, bạn còn hỏi gì trước khi bắt đầu làm một tính năng?",
        hint: "Kết hợp Ngày 51 và 53: <b>In addition to + V-ing, I also ask about...</b>."
      },
      {
        cues: "no matter how / just to confirm / estimate",
        question: "Why do you still confirm details even when you feel confident about a task?",
        vi: "Vì sao bạn vẫn xác nhận lại chi tiết ngay cả khi thấy tự tin về một đầu việc?",
        hint: "Kết hợp Ngày 52 và 53: <b>No matter how..., I..., because...</b>."
      },
      {
        cues: "didn't catch / if I hadn't / consequence",
        question: "Imagine you hadn't asked someone to repeat an important detail. What could have gone wrong?",
        vi: "Hãy tưởng tượng bạn đã không nhờ ai nhắc lại một chi tiết quan trọng. Điều gì có thể đã sai?",
        hint: "Kết hợp Ngày 54 và 53: <b>If I hadn't..., I would have... and...</b>."
      },
      {
        cues: "good questions / slow / however",
        question: "Do you think asking a lot of questions slows a project down? Explain using what you learned this week.",
        vi: "Bạn có nghĩ việc hỏi nhiều làm chậm dự án không? Giải thích dựa trên những gì đã học tuần này.",
        hint: "Kết nối ≥2 chủ đề: <b>... may seem..., however, ...</b> / <b>as soon as</b> / <b>because</b>."
      }
    ]
  },
  {
    date: "2027-01-25",
    topic: "Ước lượng thời gian & story point (Giving Estimates and Story Points)",
    sentences: [
      {
        en: "Before sprint planning, I break the feature into smaller tasks so that I can estimate each one more accurately.",
        ipa: "/bɪˈfɔːr sprɪnt ˈplænɪŋ, aɪ breɪk ðə ˈfiːtʃər ˈɪntu ˈsmɔːlər tæsks soʊ ðæt aɪ kæn ˈɛstəmeɪt iːtʃ wʌn mɔːr ˈækjərətli/",
        vi: "Trước buổi lên kế hoạch sprint, tôi chia tính năng thành các task nhỏ hơn để có thể ước lượng từng phần chính xác hơn."
      },
      {
        en: "In planning poker, everyone reveals their card at the same time, so nobody is influenced by the tech lead.",
        ipa: "/ɪn ˈplænɪŋ ˈpoʊkər, ˈɛvriwʌn rɪˈviːlz ðɛr kɑːrd æt ðə seɪm taɪm, soʊ ˈnoʊbɑːdi ɪz ˈɪnfluənst baɪ ðə tɛk liːd/",
        vi: "Khi chơi planning poker, mọi người lật bài cùng lúc, nên không ai bị ảnh hưởng bởi trưởng nhóm kỹ thuật."
      },
      {
        en: "I'd give this ticket five story points, because the logic is simple but the testing might take a while.",
        ipa: "/aɪd ɡɪv ðɪs ˈtɪkɪt faɪv ˈstɔːri pɔɪnts, bɪˈkɔːz ðə ˈlɑːdʒɪk ɪz ˈsɪmpəl bʌt ðə ˈtɛstɪŋ maɪt teɪk ə waɪl/",
        vi: "Tôi sẽ cho ticket này năm story point, vì logic thì đơn giản nhưng phần kiểm thử có thể mất kha khá thời gian."
      },
      {
        en: "Story points measure complexity and effort, not the exact number of hours a task will take.",
        ipa: "/ˈstɔːri pɔɪnts ˈmɛʒər kəmˈplɛksəti ənd ˈɛfərt, nɑːt ði ɪɡˈzækt ˈnʌmbər ʌv ˈaʊərz ə tæsk wɪl teɪk/",
        vi: "Story point đo độ phức tạp và công sức, chứ không phải số giờ chính xác mà một task sẽ tốn."
      },
      {
        en: "If David estimates three and I estimate thirteen, we'll talk it through until we understand the gap.",
        ipa: "/ɪf ˈdeɪvɪd ˈɛstəmeɪts θriː ənd aɪ ˈɛstəmeɪt θɜːrˈtiːn, wil tɔːk ɪt θruː ənˈtɪl wi ˌʌndərˈstænd ðə ɡæp/",
        vi: "Nếu David ước lượng ba điểm còn tôi ước lượng mười ba, chúng tôi sẽ trao đổi kỹ cho đến khi hiểu vì sao chênh lệch."
      },
      {
        en: "Instead of giving a single number, I usually say, 'It'll probably take two to three days.'",
        ipa: "/ɪnˈstɛd ʌv ˈɡɪvɪŋ ə ˈsɪŋɡəl ˈnʌmbər, aɪ ˈjuʒuəli seɪ, ˈɪtəl ˈprɑːbəbli teɪk tu tə θriː deɪz/",
        vi: "Thay vì đưa ra một con số duy nhất, tôi thường nói: 'Chắc sẽ mất khoảng hai đến ba ngày.'"
      },
      {
        en: "The refund API could take longer than expected, since I've never worked with that payment provider before.",
        ipa: "/ðə ˈriːfʌnd ˌeɪ piː ˈaɪ kʊd teɪk ˈlɔːŋɡər ðæn ɪkˈspɛktɪd, sɪns aɪv ˈnɛvər wɜːrkt wɪð ðæt ˈpeɪmənt prəˈvaɪdər bɪˈfɔːr/",
        vi: "API hoàn tiền có thể mất nhiều thời gian hơn dự kiến, vì tôi chưa từng làm việc với nhà cung cấp thanh toán đó."
      },
      {
        en: "When Sarah asks for a rough estimate, I give her a ballpark figure and add a little buffer for code review.",
        ipa: "/wɛn ˈsɛrə æsks fɔːr ə rʌf ˈɛstəmət, aɪ ɡɪv hər ə ˈbɔːlpɑːrk ˈfɪɡjər ənd æd ə ˈlɪtəl ˈbʌfər fɔːr koʊd rɪˈvjuː/",
        vi: "Khi Sarah hỏi ước lượng sơ bộ, tôi đưa cho chị ấy một con số áng chừng và cộng thêm chút thời gian dự phòng cho review code."
      },
      {
        en: "Last sprint, we overcommitted, so this time we're only taking on as many points as our velocity allows.",
        ipa: "/læst sprɪnt, wi ˌoʊvərkəˈmɪtɪd, soʊ ðɪs taɪm wɪr ˈoʊnli ˈteɪkɪŋ ɑːn æz ˈmɛni pɔɪnts æz ˈaʊər vəˈlɑːsəti əˈlaʊz/",
        vi: "Sprint trước chúng tôi nhận quá nhiều việc, nên lần này chỉ nhận số điểm vừa với tốc độ làm việc của nhóm."
      },
      {
        en: "I'd rather give a realistic estimate now than promise a date I can't keep.",
        ipa: "/aɪd ˈræðər ɡɪv ə ˌriːəˈlɪstɪk ˈɛstəmət naʊ ðæn ˈprɑːmɪs ə deɪt aɪ kænt kiːp/",
        vi: "Tôi thà đưa ra ước lượng thực tế ngay bây giờ còn hơn hứa một ngày mà mình không giữ được."
      }
    ],
    vocabulary: [
      { word: "estimate", ipa: "/ˈɛstəmeɪt/", type: "v", meaning: "ước lượng, ước tính" },
      { word: "rough estimate", ipa: "/rʌf ˈɛstəmət/", type: "phrase", meaning: "ước lượng sơ bộ" },
      { word: "story point", ipa: "/ˈstɔːri pɔɪnt/", type: "n", meaning: "điểm đo độ phức tạp của task (Agile)" },
      { word: "planning poker", ipa: "/ˈplænɪŋ ˈpoʊkər/", type: "n", meaning: "cách cả nhóm cùng ước lượng bằng lá bài" },
      { word: "break into", ipa: "/breɪk ˈɪntu/", type: "phrasal verb", meaning: "chia nhỏ thành" },
      { word: "reveal", ipa: "/rɪˈviːl/", type: "v", meaning: "để lộ, lật ra" },
      { word: "complexity", ipa: "/kəmˈplɛksəti/", type: "n", meaning: "độ phức tạp" },
      { word: "effort", ipa: "/ˈɛfərt/", type: "n", meaning: "công sức" },
      { word: "talk through", ipa: "/tɔːk θruː/", type: "phrasal verb", meaning: "trao đổi kỹ, bàn từng bước" },
      { word: "ballpark figure", ipa: "/ˈbɔːlpɑːrk ˈfɪɡjər/", type: "n", meaning: "con số áng chừng" },
      { word: "buffer", ipa: "/ˈbʌfər/", type: "n", meaning: "thời gian dự phòng" },
      { word: "overcommit", ipa: "/ˌoʊvərkəˈmɪt/", type: "v", meaning: "nhận quá nhiều việc so với khả năng" },
      { word: "take on", ipa: "/teɪk ɑːn/", type: "phrasal verb", meaning: "nhận (việc, trách nhiệm)" },
      { word: "velocity", ipa: "/vəˈlɑːsəti/", type: "n", meaning: "tốc độ hoàn thành việc của nhóm mỗi sprint" },
      { word: "realistic", ipa: "/ˌriːəˈlɪstɪk/", type: "adj", meaning: "thực tế, sát thực tế" }
    ],
    grammar: [
      {
        sentence: "Before sprint planning, I break the feature into smaller tasks so that I can estimate each one more accurately.",
        explain: "<b>break A into B</b> = chia A thành B. <b>so that + S + can + V</b> chỉ mục đích. So sánh hơn của trạng từ dài: <b>more accurately</b>."
      },
      {
        sentence: "In planning poker, everyone reveals their card at the same time, so nobody is influenced by the tech lead.",
        explain: "<b>everyone</b> đi với động từ số ít (<b>reveals</b>) nhưng có thể dùng <b>their</b>. Bị động hiện tại <b>is influenced by</b>. <b>so</b> chỉ kết quả."
      },
      {
        sentence: "I'd give this ticket five story points, because the logic is simple but the testing might take a while.",
        explain: "<b>I'd (would) give...</b> là cách đưa ý kiến/ước lượng mềm mỏng. <b>might + V</b> chỉ khả năng không chắc chắn. <b>take a while</b> = mất kha khá thời gian."
      },
      {
        sentence: "Story points measure complexity and effort, not the exact number of hours a task will take.",
        explain: "Cấu trúc <b>A, not B</b> để nhấn mạnh sự đối lập. Mệnh đề quan hệ lược <b>that</b>: <b>the hours (that) a task will take</b>."
      },
      {
        sentence: "If David estimates three and I estimate thirteen, we'll talk it through until we understand the gap.",
        explain: "Câu điều kiện loại 1 <b>If + hiện tại đơn, will + V</b>. Sau <b>until</b> dùng hiện tại đơn dù nói về tương lai. Phrasal verb tách được <b>talk it through</b>."
      },
      {
        sentence: "Instead of giving a single number, I usually say, 'It'll probably take two to three days.'",
        explain: "<b>Instead of + V-ing</b> = thay vì. <b>will probably + V</b> diễn tả dự đoán khá chắc. Cho khoảng thời gian bằng <b>from... to... / two to three days</b>."
      },
      {
        sentence: "The refund API could take longer than expected, since I've never worked with that payment provider before.",
        explain: "<b>could + V</b> chỉ khả năng có thể xảy ra. <b>longer than expected</b> = lâu hơn dự kiến. <b>since</b> = vì. Hiện tại hoàn thành với <b>never... before</b>."
      },
      {
        sentence: "When Sarah asks for a rough estimate, I give her a ballpark figure and add a little buffer for code review.",
        explain: "<b>When + hiện tại đơn</b> cho tình huống lặp lại. <b>give + người + vật</b> (<b>give her a ballpark figure</b>). <b>a little + danh từ không đếm được</b>."
      },
      {
        sentence: "Last sprint, we overcommitted, so this time we're only taking on as many points as our velocity allows.",
        explain: "Quá khứ đơn <b>overcommitted</b> đối lập với hiện tại tiếp diễn <b>we're taking on</b> (kế hoạch hiện tại). So sánh bằng <b>as many + N đếm được + as</b>."
      },
      {
        sentence: "I'd rather give a realistic estimate now than promise a date I can't keep.",
        explain: "<b>would rather + V + than + V</b> = thà... còn hơn... <b>keep a promise/date</b> = giữ lời hứa/đúng hẹn. Mệnh đề quan hệ lược <b>that</b>: <b>a date (that) I can't keep</b>."
      }
    ],
    speaking: [
      {
        cues: "how / estimate / new task",
        question: "How do you estimate a new task before you start working on it?",
        vi: "Bạn ước lượng một task mới như thế nào trước khi bắt đầu làm?",
        hint: "Dùng <b>I break... into... so that I can + V</b>"
      },
      {
        cues: "story points / hours / prefer",
        question: "Does your team estimate in story points or in hours? Which do you prefer?",
        vi: "Nhóm bạn ước lượng bằng story point hay bằng giờ? Bạn thích cách nào hơn?",
        hint: "Dùng <b>Story points measure..., not...</b> và <b>I'd rather + V + than + V</b>"
      },
      {
        cues: "your estimate / very different / teammate",
        question: "What happens when your estimate is very different from a teammate's?",
        vi: "Chuyện gì xảy ra khi ước lượng của bạn khác hẳn so với một đồng đội?",
        hint: "Dùng điều kiện loại 1 <b>If..., we'll talk it through until...</b>"
      },
      {
        cues: "manager / rough estimate / range",
        question: "Your manager asks for a rough estimate right now. What do you say?",
        vi: "Quản lý hỏi bạn ước lượng sơ bộ ngay bây giờ. Bạn sẽ nói gì?",
        hint: "Dùng khoảng thời gian <b>It'll probably take... to...</b> và <b>might/could + V</b>"
      },
      {
        cues: "task / take longer / why",
        question: "Which kinds of tasks usually take longer than you expect?",
        vi: "Loại task nào thường mất nhiều thời gian hơn bạn nghĩ?",
        hint: "Dùng <b>... could take longer than expected, since...</b>"
      },
      {
        cues: "overcommit / sprint / lesson learned",
        question: "Has your team ever overcommitted in a sprint? What did you learn?",
        vi: "Nhóm bạn đã bao giờ nhận quá nhiều việc trong một sprint chưa? Bạn rút ra bài học gì?",
        hint: "Dùng quá khứ đơn <b>we overcommitted, so this time we're...</b>"
      },
      {
        cues: "buffer / add / how much",
        question: "Do you add a buffer to your estimates? How much, and why?",
        vi: "Bạn có cộng thời gian dự phòng vào ước lượng không? Bao nhiêu và tại sao?",
        hint: "Dùng <b>I add a little buffer for... because...</b>"
      }
    ]
  },
  {
    date: "2027-01-26",
    topic: "Giải thích sự không chắc chắn & giả định (Explaining Uncertainty and Assumptions)",
    sentences: [
      {
        en: "My estimate assumes that the design team will hand over the final mockups by Wednesday.",
        ipa: "/maɪ ˈɛstəmət əˈsuːmz ðæt ðə dɪˈzaɪn tiːm wɪl hænd ˈoʊvər ðə ˈfaɪnəl ˈmɑːkʌps baɪ ˈwɛnzdeɪ/",
        vi: "Ước lượng của tôi dựa trên giả định rằng nhóm thiết kế sẽ bàn giao bản mockup cuối cùng trước thứ Tư."
      },
      {
        en: "I'm fairly confident about the backend part, but the third-party integration is still a big unknown.",
        ipa: "/aɪm ˈfɛrli ˈkɑːnfɪdənt əˈbaʊt ðə ˈbækɛnd pɑːrt, bʌt ðə ˌθɜːrd ˈpɑːrti ˌɪntəˈɡreɪʃən ɪz stɪl ə bɪɡ ʌnˈnoʊn/",
        vi: "Tôi khá tự tin về phần backend, nhưng việc tích hợp với bên thứ ba vẫn là một ẩn số lớn."
      },
      {
        en: "It might take longer if the old database schema turns out to be messier than it looks.",
        ipa: "/ɪt maɪt teɪk ˈlɔːŋɡər ɪf ði oʊld ˈdeɪtəbeɪs ˈskiːmə tɜːrnz aʊt tu bi ˈmɛsiər ðæn ɪt lʊks/",
        vi: "Có thể sẽ lâu hơn nếu schema cơ sở dữ liệu cũ hóa ra lộn xộn hơn vẻ bề ngoài."
      },
      {
        en: "To be honest, I can't give you a firm date until I've looked at the existing code.",
        ipa: "/tu bi ˈɑːnɪst, aɪ kænt ɡɪv ju ə fɜːrm deɪt ənˈtɪl aɪv lʊkt æt ði ɪɡˈzɪstɪŋ koʊd/",
        vi: "Thật lòng mà nói, tôi chưa thể đưa ra ngày chắc chắn cho đến khi xem qua code hiện tại."
      },
      {
        en: "If the shipping provider's sandbox works as documented, I'll finish the integration by Friday.",
        ipa: "/ɪf ðə ˈʃɪpɪŋ prəˈvaɪdərz ˈsændbɑːks wɜːrks æz ˈdɑːkjəmɛntɪd, aɪl ˈfɪnɪʃ ði ˌɪntəˈɡreɪʃən baɪ ˈfraɪdeɪ/",
        vi: "Nếu môi trường sandbox của bên vận chuyển chạy đúng như tài liệu mô tả, tôi sẽ hoàn thành việc tích hợp trước thứ Sáu."
      },
      {
        en: "Could I spend half a day on a quick spike first, so that my estimate is based on facts rather than guesses?",
        ipa: "/kʊd aɪ spɛnd hæf ə deɪ ɑːn ə kwɪk spaɪk fɜːrst, soʊ ðæt maɪ ˈɛstəmət ɪz beɪst ɑːn fækts ˈræðər ðæn ˈɡɛsɪz/",
        vi: "Tôi có thể dành nửa ngày tìm hiểu nhanh trước được không, để ước lượng dựa trên thực tế thay vì phỏng đoán?"
      },
      {
        en: "Just to be clear, this number doesn't include the time Mai needs for regression testing.",
        ipa: "/dʒʌst tu bi klɪr, ðɪs ˈnʌmbər ˈdʌzənt ɪnˈkluːd ðə taɪm maɪ niːdz fɔːr rɪˈɡrɛʃən ˈtɛstɪŋ/",
        vi: "Nói cho rõ, con số này chưa bao gồm thời gian Mai cần để kiểm thử hồi quy."
      },
      {
        en: "There's a risk that the requirements will change, so I've written my assumptions down in the ticket.",
        ipa: "/ðɛrz ə rɪsk ðæt ðə rɪˈkwaɪərmənts wɪl tʃeɪndʒ, soʊ aɪv ˈrɪtən maɪ əˈsʌmpʃənz daʊn ɪn ðə ˈtɪkɪt/",
        vi: "Có rủi ro là yêu cầu sẽ thay đổi, nên tôi đã ghi lại các giả định của mình trong ticket."
      },
      {
        en: "The migration should be straightforward, unless we find data that doesn't match the new format.",
        ipa: "/ðə maɪˈɡreɪʃən ʃʊd bi ˌstreɪtˈfɔːrwərd, ənˈlɛs wi faɪnd ˈdeɪtə ðæt ˈdʌzənt mætʃ ðə nuː ˈfɔːrmæt/",
        vi: "Việc chuyển đổi dữ liệu chắc sẽ đơn giản, trừ khi chúng tôi gặp dữ liệu không khớp với định dạng mới."
      },
      {
        en: "I'll update everyone as soon as I know more, even if the news isn't what we hoped for.",
        ipa: "/aɪl ˌʌpˈdeɪt ˈɛvriwʌn æz suːn æz aɪ noʊ mɔːr, ˈiːvən ɪf ðə nuːz ˈɪzənt wʌt wi hoʊpt fɔːr/",
        vi: "Tôi sẽ cập nhật cho mọi người ngay khi biết thêm, kể cả khi tin tức không như chúng ta mong đợi."
      }
    ],
    vocabulary: [
      { word: "assume", ipa: "/əˈsuːm/", type: "v", meaning: "giả định, cho rằng" },
      { word: "assumption", ipa: "/əˈsʌmpʃən/", type: "n", meaning: "giả định" },
      { word: "mockup", ipa: "/ˈmɑːkʌp/", type: "n", meaning: "bản thiết kế mẫu giao diện" },
      { word: "fairly confident", ipa: "/ˈfɛrli ˈkɑːnfɪdənt/", type: "phrase", meaning: "khá tự tin" },
      { word: "third-party", ipa: "/ˌθɜːrd ˈpɑːrti/", type: "adj", meaning: "(thuộc) bên thứ ba" },
      { word: "unknown", ipa: "/ʌnˈnoʊn/", type: "n", meaning: "ẩn số, điều chưa biết" },
      { word: "turn out", ipa: "/tɜːrn aʊt/", type: "phrasal verb", meaning: "hóa ra là" },
      { word: "firm date", ipa: "/fɜːrm deɪt/", type: "phrase", meaning: "ngày chắc chắn, ngày chốt" },
      { word: "sandbox", ipa: "/ˈsændbɑːks/", type: "n", meaning: "môi trường thử nghiệm" },
      { word: "spike", ipa: "/spaɪk/", type: "n", meaning: "đợt tìm hiểu kỹ thuật ngắn để giảm rủi ro" },
      { word: "rather than", ipa: "/ˈræðər ðæn/", type: "phrase", meaning: "thay vì" },
      { word: "regression testing", ipa: "/rɪˈɡrɛʃən ˈtɛstɪŋ/", type: "n", meaning: "kiểm thử hồi quy" },
      { word: "requirement", ipa: "/rɪˈkwaɪərmənt/", type: "n", meaning: "yêu cầu" },
      { word: "straightforward", ipa: "/ˌstreɪtˈfɔːrwərd/", type: "adj", meaning: "đơn giản, dễ hiểu" },
      { word: "unless", ipa: "/ənˈlɛs/", type: "conj", meaning: "trừ khi, nếu không" }
    ],
    grammar: [
      {
        sentence: "My estimate assumes that the design team will hand over the final mockups by Wednesday.",
        explain: "<b>assume that + mệnh đề</b> = giả định rằng. <b>by + thời điểm</b> = trước/chậm nhất là. Phrasal verb <b>hand over</b> = bàn giao."
      },
      {
        sentence: "I'm fairly confident about the backend part, but the third-party integration is still a big unknown.",
        explain: "<b>be confident about + N</b>. Trạng từ mức độ <b>fairly</b> (khá) làm nhẹ mức chắc chắn. <b>unknown</b> dùng như danh từ (<b>a big unknown</b>)."
      },
      {
        sentence: "It might take longer if the old database schema turns out to be messier than it looks.",
        explain: "<b>might + V</b> + mệnh đề <b>if</b> để nói về khả năng không chắc chắn. <b>turn out to be + adj</b> = hóa ra. So sánh hơn <b>messier than</b>."
      },
      {
        sentence: "To be honest, I can't give you a firm date until I've looked at the existing code.",
        explain: "<b>not... until</b> = chưa... cho đến khi. Sau <b>until</b> dùng <b>hiện tại hoàn thành</b> (<b>I've looked</b>) để nhấn mạnh việc phải xong trước."
      },
      {
        sentence: "If the shipping provider's sandbox works as documented, I'll finish the integration by Friday.",
        explain: "Câu điều kiện loại 1 <b>If + hiện tại đơn, will + V</b> để nêu điều kiện của ước lượng. <b>as documented</b> = như tài liệu mô tả."
      },
      {
        sentence: "Could I spend half a day on a quick spike first, so that my estimate is based on facts rather than guesses?",
        explain: "<b>Could I + V...?</b> xin phép lịch sự. <b>spend + thời gian + on + N</b>. Bị động <b>be based on</b>. <b>rather than</b> = thay vì."
      },
      {
        sentence: "Just to be clear, this number doesn't include the time Mai needs for regression testing.",
        explain: "Cụm mở đầu <b>Just to be clear,</b> dùng để làm rõ phạm vi. Mệnh đề quan hệ lược <b>that</b>: <b>the time (that) Mai needs</b>."
      },
      {
        sentence: "There's a risk that the requirements will change, so I've written my assumptions down in the ticket.",
        explain: "<b>There's a risk that + mệnh đề</b> = có rủi ro là. Hiện tại hoàn thành <b>I've written... down</b> cho việc vừa làm, kết quả còn đó."
      },
      {
        sentence: "The migration should be straightforward, unless we find data that doesn't match the new format.",
        explain: "<b>should + V</b> = chắc là (dự đoán có cơ sở). <b>unless + hiện tại đơn</b> = <b>if... not</b> (trừ khi). Mệnh đề quan hệ <b>data that...</b>."
      },
      {
        sentence: "I'll update everyone as soon as I know more, even if the news isn't what we hoped for.",
        explain: "<b>as soon as + hiện tại đơn</b> cho tương lai. <b>even if</b> = kể cả khi. Mệnh đề danh từ <b>what we hoped for</b>."
      }
    ],
    speaking: [
      {
        cues: "estimate / assumptions / example",
        question: "What assumptions do you usually make when you give an estimate?",
        vi: "Bạn thường đưa ra những giả định nào khi ước lượng công việc?",
        hint: "Dùng <b>My estimate assumes that + S + will + V</b>"
      },
      {
        cues: "confident / unknown / project",
        question: "Which part of your current project are you confident about, and which part is still unknown?",
        vi: "Phần nào trong dự án hiện tại bạn tự tin, và phần nào vẫn còn là ẩn số?",
        hint: "Dùng <b>I'm fairly confident about..., but... is still a big unknown</b>"
      },
      {
        cues: "firm date / not yet / explain",
        question: "How do you tell your manager that you can't give a firm date yet?",
        vi: "Bạn nói với quản lý thế nào khi chưa thể đưa ra ngày chắc chắn?",
        hint: "Dùng <b>I can't... until I've + V3</b>"
      },
      {
        cues: "if / everything goes well / finish",
        question: "If everything goes as planned, when will you finish your current task?",
        vi: "Nếu mọi việc diễn ra như kế hoạch, khi nào bạn sẽ xong task hiện tại?",
        hint: "Dùng điều kiện loại 1 <b>If + hiện tại đơn, I'll + V by...</b>"
      },
      {
        cues: "unless / risk / deadline",
        question: "What could stop you from finishing on time? Use 'unless' in your answer.",
        vi: "Điều gì có thể khiến bạn không xong đúng hạn? Hãy dùng 'unless' trong câu trả lời.",
        hint: "Dùng <b>... should be..., unless + S + V (hiện tại đơn)</b>"
      },
      {
        cues: "spike / research / before estimating",
        question: "Do you ever ask for time to research before you estimate? How do you ask?",
        vi: "Bạn có bao giờ xin thời gian tìm hiểu trước khi ước lượng không? Bạn xin như thế nào?",
        hint: "Dùng <b>Could I spend... on..., so that...?</b>"
      },
      {
        cues: "requirements change / what you do",
        question: "What do you do when you think the requirements might change?",
        vi: "Bạn làm gì khi nghĩ rằng yêu cầu có thể sẽ thay đổi?",
        hint: "Dùng <b>There's a risk that..., so I've + V3...</b>"
      }
    ]
  },
  {
    date: "2027-01-27",
    topic: "Cảnh báo sớm về trễ hạn (Flagging a Delay Early)",
    sentences: [
      {
        en: "I wanted to give you a heads-up that the checkout API might not be ready by Thursday.",
        ipa: "/aɪ ˈwɑːntɪd tu ɡɪv ju ə ˈhɛdz ʌp ðæt ðə ˈtʃɛkaʊt ˌeɪ piː ˈaɪ maɪt nɑːt bi ˈrɛdi baɪ ˈθɜːrzdeɪ/",
        vi: "Tôi muốn báo trước để anh/chị biết là API thanh toán có thể sẽ chưa xong trước thứ Năm."
      },
      {
        en: "It's better to raise a red flag on Monday than to surprise everyone on Friday afternoon.",
        ipa: "/ɪts ˈbɛtər tu reɪz ə rɛd flæɡ ɑːn ˈmʌndeɪ ðæn tu sərˈpraɪz ˈɛvriwʌn ɑːn ˈfraɪdeɪ ˌæftərˈnuːn/",
        vi: "Thà cảnh báo từ thứ Hai còn hơn để mọi người bất ngờ vào chiều thứ Sáu."
      },
      {
        en: "At the moment, I'm about a day behind schedule because the payment gateway keeps timing out.",
        ipa: "/æt ðə ˈmoʊmənt, aɪm əˈbaʊt ə deɪ bɪˈhaɪnd ˈskɛdʒuːl bɪˈkɔːz ðə ˈpeɪmənt ˈɡeɪtweɪ kiːps ˈtaɪmɪŋ aʊt/",
        vi: "Hiện giờ tôi đang chậm tiến độ khoảng một ngày vì cổng thanh toán cứ liên tục bị timeout."
      },
      {
        en: "If the vendor doesn't reply by tomorrow, the release could slip by two or three days.",
        ipa: "/ɪf ðə ˈvɛndər ˈdʌzənt rɪˈplaɪ baɪ təˈmɑːroʊ, ðə rɪˈliːs kʊd slɪp baɪ tu ɔːr θriː deɪz/",
        vi: "Nếu nhà cung cấp không trả lời trước ngày mai, bản phát hành có thể bị lùi hai hoặc ba ngày."
      },
      {
        en: "I posted a quick update in the team channel so that Tom can plan his frontend work around it.",
        ipa: "/aɪ ˈpoʊstɪd ə kwɪk ˈʌpdeɪt ɪn ðə tiːm ˈtʃænəl soʊ ðæt tɑːm kæn plæn hɪz ˈfrʌntɛnd wɜːrk əˈraʊnd ɪt/",
        vi: "Tôi đã đăng một cập nhật ngắn trong kênh chung của nhóm để Tom có thể sắp xếp phần việc frontend cho phù hợp."
      },
      {
        en: "I'm still aiming for Thursday, but I'd like to be transparent about the risk.",
        ipa: "/aɪm stɪl ˈeɪmɪŋ fɔːr ˈθɜːrzdeɪ, bʌt aɪd laɪk tu bi trænsˈpɛrənt əˈbaʊt ðə rɪsk/",
        vi: "Tôi vẫn đang cố gắng cho kịp thứ Năm, nhưng tôi muốn minh bạch về rủi ro."
      },
      {
        en: "Sarah, there's a chance we won't hit the deadline unless we get access to the production logs today.",
        ipa: "/ˈsɛrə, ðɛrz ə tʃæns wi woʊnt hɪt ðə ˈdɛdlaɪn ənˈlɛs wi ɡɛt ˈæksɛs tu ðə prəˈdʌkʃən lɔːɡz təˈdeɪ/",
        vi: "Sarah ơi, có khả năng chúng ta sẽ không kịp hạn trừ khi hôm nay mình được cấp quyền xem log môi trường production."
      },
      {
        en: "I'll know for sure after I finish testing tonight, and I'll confirm the new date first thing tomorrow.",
        ipa: "/aɪl noʊ fɔːr ʃʊr ˈæftər aɪ ˈfɪnɪʃ ˈtɛstɪŋ təˈnaɪt, ənd aɪl kənˈfɜːrm ðə nuː deɪt fɜːrst θɪŋ təˈmɑːroʊ/",
        vi: "Tôi sẽ biết chắc sau khi test xong tối nay, và sẽ xác nhận ngày mới ngay đầu giờ sáng mai."
      },
      {
        en: "Mai needs at least two days for testing, so any delay on my side will push her work back too.",
        ipa: "/maɪ niːdz æt liːst tu deɪz fɔːr ˈtɛstɪŋ, soʊ ˈɛni dɪˈleɪ ɑːn maɪ saɪd wɪl pʊʃ hər wɜːrk bæk tuː/",
        vi: "Mai cần ít nhất hai ngày để test, nên bất kỳ sự chậm trễ nào từ phía tôi cũng sẽ đẩy lùi việc của chị ấy."
      },
      {
        en: "Flagging a delay early isn't a sign of weakness; it gives the team time to adjust the plan.",
        ipa: "/ˈflæɡɪŋ ə dɪˈleɪ ˈɜːrli ˈɪzənt ə saɪn ʌv ˈwiːknəs; ɪt ɡɪvz ðə tiːm taɪm tu əˈdʒʌst ðə plæn/",
        vi: "Báo sớm về việc trễ hạn không phải là dấu hiệu yếu kém; nó cho cả nhóm thời gian để điều chỉnh kế hoạch."
      }
    ],
    vocabulary: [
      { word: "heads-up", ipa: "/ˈhɛdz ʌp/", type: "n", meaning: "lời báo trước, lời nhắc trước" },
      { word: "raise a red flag", ipa: "/reɪz ə rɛd flæɡ/", type: "phrase", meaning: "lên tiếng cảnh báo vấn đề" },
      { word: "flag", ipa: "/flæɡ/", type: "v", meaning: "nêu lên, báo cho mọi người chú ý" },
      { word: "behind schedule", ipa: "/bɪˈhaɪnd ˈskɛdʒuːl/", type: "phrase", meaning: "chậm tiến độ" },
      { word: "time out", ipa: "/taɪm aʊt/", type: "phrasal verb", meaning: "hết thời gian chờ (timeout)" },
      { word: "vendor", ipa: "/ˈvɛndər/", type: "n", meaning: "nhà cung cấp (dịch vụ, phần mềm)" },
      { word: "slip", ipa: "/slɪp/", type: "v", meaning: "bị trễ, bị lùi (lịch)" },
      { word: "aim for", ipa: "/eɪm fɔːr/", type: "phrasal verb", meaning: "nhắm tới, cố đạt" },
      { word: "transparent", ipa: "/trænsˈpɛrənt/", type: "adj", meaning: "minh bạch" },
      { word: "hit the deadline", ipa: "/hɪt ðə ˈdɛdlaɪn/", type: "phrase", meaning: "kịp hạn chót" },
      { word: "for sure", ipa: "/fɔːr ʃʊr/", type: "phrase", meaning: "chắc chắn" },
      { word: "first thing tomorrow", ipa: "/fɜːrst θɪŋ təˈmɑːroʊ/", type: "phrase", meaning: "ngay đầu giờ sáng mai" },
      { word: "push back", ipa: "/pʊʃ bæk/", type: "phrasal verb", meaning: "đẩy lùi, dời lại" },
      { word: "adjust", ipa: "/əˈdʒʌst/", type: "v", meaning: "điều chỉnh" }
    ],
    grammar: [
      {
        sentence: "I wanted to give you a heads-up that the checkout API might not be ready by Thursday.",
        explain: "<b>I wanted to...</b> (quá khứ) làm câu mở đầu mềm, lịch sự hơn <b>I want</b>. <b>give sb a heads-up that...</b>. <b>might not + V</b> = có thể không."
      },
      {
        sentence: "It's better to raise a red flag on Monday than to surprise everyone on Friday afternoon.",
        explain: "Cấu trúc so sánh <b>It's better to + V... than to + V...</b> = thà... còn hơn... Thành ngữ <b>raise a red flag</b>."
      },
      {
        sentence: "At the moment, I'm about a day behind schedule because the payment gateway keeps timing out.",
        explain: "<b>be + khoảng thời gian + behind schedule</b> = chậm bao lâu. <b>keep + V-ing</b> = cứ liên tục (thường mang ý phiền toái)."
      },
      {
        sentence: "If the vendor doesn't reply by tomorrow, the release could slip by two or three days.",
        explain: "Điều kiện loại 1 biến thể: <b>If + hiện tại đơn, could + V</b> (khả năng, kém chắc hơn <b>will</b>). <b>slip by + thời gian</b> = trễ bao lâu."
      },
      {
        sentence: "I posted a quick update in the team channel so that Tom can plan his frontend work around it.",
        explain: "<b>so that + S + can + V</b> chỉ mục đích. <b>plan (sth) around it</b> = sắp xếp công việc xoay quanh, cho phù hợp với điều đó."
      },
      {
        sentence: "I'm still aiming for Thursday, but I'd like to be transparent about the risk.",
        explain: "Hiện tại tiếp diễn <b>I'm still aiming for</b> cho mục tiêu đang theo đuổi. <b>I'd like to + V</b> lịch sự. <b>be transparent about + N</b>."
      },
      {
        sentence: "Sarah, there's a chance we won't hit the deadline unless we get access to the production logs today.",
        explain: "<b>there's a chance (that) + mệnh đề</b> = có khả năng. <b>unless + hiện tại đơn</b> = trừ khi. <b>get access to + N</b> = được quyền truy cập."
      },
      {
        sentence: "I'll know for sure after I finish testing tonight, and I'll confirm the new date first thing tomorrow.",
        explain: "Sau <b>after</b> dùng hiện tại đơn (<b>finish</b>) dù nói tương lai. <b>finish + V-ing</b>. <b>first thing tomorrow</b> = việc đầu tiên sáng mai."
      },
      {
        sentence: "Mai needs at least two days for testing, so any delay on my side will push her work back too.",
        explain: "<b>at least</b> = ít nhất. <b>any + N số ít</b> = bất kỳ. Phrasal verb tách được <b>push her work back</b>. <b>so</b> chỉ kết quả."
      },
      {
        sentence: "Flagging a delay early isn't a sign of weakness; it gives the team time to adjust the plan.",
        explain: "Danh động từ <b>Flagging...</b> làm chủ ngữ (động từ số ít <b>isn't</b>). Dấu chấm phẩy nối hai mệnh đề liên quan. <b>give + O + time to V</b>."
      }
    ],
    speaking: [
      {
        cues: "heads-up / delay / start",
        question: "How would you start a message to warn your manager about a possible delay?",
        vi: "Bạn sẽ mở đầu tin nhắn cảnh báo quản lý về khả năng trễ hạn như thế nào?",
        hint: "Dùng <b>I wanted to give you a heads-up that... might not...</b>"
      },
      {
        cues: "early / late / better",
        question: "Why is it better to flag a problem early rather than at the last minute?",
        vi: "Tại sao báo vấn đề sớm lại tốt hơn là đợi đến phút chót?",
        hint: "Dùng <b>It's better to + V... than to + V...</b>"
      },
      {
        cues: "behind schedule / reason",
        question: "Describe a time you were behind schedule. What was causing it?",
        vi: "Kể về một lần bạn bị chậm tiến độ. Nguyên nhân là gì?",
        hint: "Dùng <b>I was about... behind schedule because... kept + V-ing</b>"
      },
      {
        cues: "if / dependency / slip",
        question: "If another team doesn't deliver on time, how could that affect your work?",
        vi: "Nếu một nhóm khác không giao việc đúng hạn, điều đó có thể ảnh hưởng thế nào tới công việc của bạn?",
        hint: "Dùng điều kiện loại 1 <b>If... doesn't..., ... could slip by...</b>"
      },
      {
        cues: "unless / need / to finish",
        question: "What do you need from others to finish on time? Use 'unless'.",
        vi: "Bạn cần gì từ người khác để xong đúng hạn? Hãy dùng 'unless'.",
        hint: "Dùng <b>there's a chance we won't... unless we...</b>"
      },
      {
        cues: "teammates / affected / inform",
        question: "Who else is affected when you are late, and how do you keep them informed?",
        vi: "Ai khác bị ảnh hưởng khi bạn bị trễ, và bạn giữ họ nắm thông tin như thế nào?",
        hint: "Dùng <b>... so any delay will push... back</b> và <b>so that + S + can...</b>"
      },
      {
        cues: "weakness / transparent / opinion",
        question: "Some people think admitting a delay looks weak. What do you think?",
        vi: "Một số người nghĩ thừa nhận trễ hạn trông có vẻ yếu kém. Bạn nghĩ sao?",
        hint: "Dùng danh động từ làm chủ ngữ <b>Flagging... isn't...; it...</b>"
      }
    ]
  },
  {
    date: "2027-01-28",
    topic: "Giải thích vì sao task bị trễ (Explaining Why a Task Slipped)",
    sentences: [
      {
        en: "The search feature slipped by three days, and I'd like to explain what happened.",
        ipa: "/ðə sɜːrtʃ ˈfiːtʃər slɪpt baɪ θriː deɪz, ənd aɪd laɪk tu ɪkˈspleɪn wʌt ˈhæpənd/",
        vi: "Tính năng tìm kiếm đã bị trễ ba ngày, và tôi muốn giải thích chuyện gì đã xảy ra."
      },
      {
        en: "Looking back, I underestimated how much work the filtering logic would need.",
        ipa: "/ˈlʊkɪŋ bæk, aɪ ˌʌndərˈɛstəmeɪtɪd haʊ mʌtʃ wɜːrk ðə ˈfɪltərɪŋ ˈlɑːdʒɪk wʊd niːd/",
        vi: "Nhìn lại, tôi đã đánh giá thấp khối lượng công việc mà phần logic lọc cần đến."
      },
      {
        en: "Halfway through the sprint, two new requirements were added, which caused some scope creep.",
        ipa: "/ˌhæfˈweɪ θruː ðə sprɪnt, tu nuː rɪˈkwaɪərmənts wɜːr ˈædɪd, wɪtʃ kɔːzd sʌm skoʊp kriːp/",
        vi: "Giữa sprint, có thêm hai yêu cầu mới, khiến phạm vi công việc bị phình ra."
      },
      {
        en: "While I was testing on staging, I ran into a performance issue that nobody had expected.",
        ipa: "/waɪl aɪ wəz ˈtɛstɪŋ ɑːn ˈsteɪdʒɪŋ, aɪ ræn ˈɪntu ə pərˈfɔːrməns ˈɪʃuː ðæt ˈnoʊbɑːdi həd ɪkˈspɛktɪd/",
        vi: "Trong lúc test trên môi trường staging, tôi gặp phải một vấn đề hiệu năng mà không ai lường trước."
      },
      {
        en: "The query was taking over ten seconds, so I had to add an index and rewrite part of it.",
        ipa: "/ðə ˈkwɪri wəz ˈteɪkɪŋ ˈoʊvər tɛn ˈsɛkəndz, soʊ aɪ hæd tu æd ən ˈɪndɛks ənd ˌriːˈraɪt pɑːrt ʌv ɪt/",
        vi: "Câu truy vấn mất hơn mười giây, nên tôi phải thêm index và viết lại một phần."
      },
      {
        en: "That's on me; I should have flagged the risk earlier instead of trying to fix everything alone.",
        ipa: "/ðæts ɑːn mi; aɪ ʃʊd həv flæɡd ðə rɪsk ˈɜːrliər ɪnˈstɛd ʌv ˈtraɪɪŋ tu fɪks ˈɛvriθɪŋ əˈloʊn/",
        vi: "Lỗi đó là ở tôi; lẽ ra tôi nên báo rủi ro sớm hơn thay vì cố tự mình sửa mọi thứ."
      },
      {
        en: "I won't make excuses, but I do want to be clear about what was in my control and what wasn't.",
        ipa: "/aɪ woʊnt meɪk ɪkˈskjuːsɪz, bʌt aɪ du wɑːnt tu bi klɪr əˈbaʊt wʌt wəz ɪn maɪ kənˈtroʊl ənd wʌt ˈwʌzənt/",
        vi: "Tôi sẽ không bao biện, nhưng tôi thực sự muốn nói rõ điều gì nằm trong tầm kiểm soát của mình và điều gì thì không."
      },
      {
        en: "The good news is that the fix also made the product list page load twice as fast.",
        ipa: "/ðə ɡʊd nuːz ɪz ðæt ðə fɪks ˈɔːlsoʊ meɪd ðə ˈprɑːdʌkt lɪst peɪdʒ loʊd twaɪs æz fæst/",
        vi: "Tin tốt là bản sửa lỗi cũng giúp trang danh sách sản phẩm tải nhanh gấp đôi."
      },
      {
        en: "Next time, I'll add a buffer for unknowns and check in with David as soon as something looks off.",
        ipa: "/nɛkst taɪm, aɪl æd ə ˈbʌfər fɔːr ʌnˈnoʊnz ənd tʃɛk ɪn wɪð ˈdeɪvɪd æz suːn æz ˈsʌmθɪŋ lʊks ɔːf/",
        vi: "Lần sau, tôi sẽ cộng thêm thời gian dự phòng cho những điều chưa biết và trao đổi với David ngay khi thấy có gì bất thường."
      },
      {
        en: "Everything is merged now, and if Mai's tests pass today, the feature will go live tomorrow.",
        ipa: "/ˈɛvriθɪŋ ɪz mɜːrdʒd naʊ, ənd ɪf maɪz tɛsts pæs təˈdeɪ, ðə ˈfiːtʃər wɪl ɡoʊ laɪv təˈmɑːroʊ/",
        vi: "Giờ mọi thứ đã được merge, và nếu hôm nay các bài test của Mai đều qua, tính năng sẽ chạy thật vào ngày mai."
      }
    ],
    vocabulary: [
      { word: "underestimate", ipa: "/ˌʌndərˈɛstəmeɪt/", type: "v", meaning: "đánh giá thấp, ước lượng thiếu" },
      { word: "looking back", ipa: "/ˈlʊkɪŋ bæk/", type: "phrase", meaning: "nhìn lại" },
      { word: "halfway through", ipa: "/ˌhæfˈweɪ θruː/", type: "phrase", meaning: "giữa chừng" },
      { word: "scope creep", ipa: "/skoʊp kriːp/", type: "n", meaning: "phạm vi công việc bị phình ra dần" },
      { word: "run into", ipa: "/rʌn ˈɪntu/", type: "phrasal verb", meaning: "gặp phải (vấn đề)" },
      { word: "staging", ipa: "/ˈsteɪdʒɪŋ/", type: "n", meaning: "môi trường staging (thử trước khi lên production)" },
      { word: "performance issue", ipa: "/pərˈfɔːrməns ˈɪʃuː/", type: "n", meaning: "vấn đề hiệu năng" },
      { word: "index", ipa: "/ˈɪndɛks/", type: "n", meaning: "chỉ mục (cơ sở dữ liệu)" },
      { word: "that's on me", ipa: "/ðæts ɑːn mi/", type: "phrase", meaning: "đó là lỗi của tôi" },
      { word: "make excuses", ipa: "/meɪk ɪkˈskjuːsɪz/", type: "phrase", meaning: "bao biện, viện cớ" },
      { word: "in my control", ipa: "/ɪn maɪ kənˈtroʊl/", type: "phrase", meaning: "trong tầm kiểm soát của tôi" },
      { word: "check in with", ipa: "/tʃɛk ɪn wɪð/", type: "phrasal verb", meaning: "trao đổi nhanh, hỏi ý kiến" },
      { word: "look off", ipa: "/lʊk ɔːf/", type: "phrase", meaning: "trông có vẻ không ổn" },
      { word: "go live", ipa: "/ɡoʊ laɪv/", type: "phrase", meaning: "chạy chính thức, lên production" }
    ],
    grammar: [
      {
        sentence: "The search feature slipped by three days, and I'd like to explain what happened.",
        explain: "Quá khứ đơn <b>slipped by + thời gian</b> để nêu thẳng sự việc. Mệnh đề danh từ <b>what happened</b> làm tân ngữ của <b>explain</b>."
      },
      {
        sentence: "Looking back, I underestimated how much work the filtering logic would need.",
        explain: "Cụm phân từ <b>Looking back,</b> mở đầu câu. Câu hỏi gián tiếp <b>how much work + S + would need</b> (không đảo trợ động từ). <b>would</b> = tương lai trong quá khứ."
      },
      {
        sentence: "Halfway through the sprint, two new requirements were added, which caused some scope creep.",
        explain: "Bị động quá khứ <b>were added</b> (không cần nói ai thêm). <b>, which...</b> thay cho cả mệnh đề phía trước."
      },
      {
        sentence: "While I was testing on staging, I ran into a performance issue that nobody had expected.",
        explain: "<b>While + quá khứ tiếp diễn, quá khứ đơn</b>: việc đang diễn ra thì việc khác xen vào. Quá khứ hoàn thành <b>had expected</b> cho việc trước đó."
      },
      {
        sentence: "The query was taking over ten seconds, so I had to add an index and rewrite part of it.",
        explain: "Quá khứ tiếp diễn <b>was taking</b> mô tả tình trạng lúc đó. <b>had to + V</b> = đã phải. <b>over + số</b> = hơn."
      },
      {
        sentence: "That's on me; I should have flagged the risk earlier instead of trying to fix everything alone.",
        explain: "<b>should have + V3</b> = lẽ ra nên (tiếc nuối việc đã không làm). <b>That's on me</b> nhận trách nhiệm ngắn gọn, không xin lỗi rối rít. <b>instead of + V-ing</b>."
      },
      {
        sentence: "I won't make excuses, but I do want to be clear about what was in my control and what wasn't.",
        explain: "Trợ động từ nhấn mạnh <b>I do want</b>. Hai mệnh đề danh từ song song <b>what was... and what wasn't</b>."
      },
      {
        sentence: "The good news is that the fix also made the product list page load twice as fast.",
        explain: "<b>The good news is that...</b> để chuyển sang ý tích cực. <b>make + O + V nguyên mẫu</b>. So sánh bội số <b>twice as fast</b>."
      },
      {
        sentence: "Next time, I'll add a buffer for unknowns and check in with David as soon as something looks off.",
        explain: "<b>will + V</b> cho cam kết cải thiện. <b>as soon as + hiện tại đơn</b> cho tương lai. <b>look + adj/adv</b> (<b>looks off</b>)."
      },
      {
        sentence: "Everything is merged now, and if Mai's tests pass today, the feature will go live tomorrow.",
        explain: "Bị động hiện tại <b>is merged</b> chỉ trạng thái. Câu điều kiện loại 1 <b>if + hiện tại đơn, will + V</b> để nêu bước tiếp theo."
      }
    ],
    speaking: [
      {
        cues: "task / slipped / what happened",
        question: "Tell me about a task that slipped. What happened?",
        vi: "Kể về một task từng bị trễ. Chuyện gì đã xảy ra?",
        hint: "Dùng <b>... slipped by..., and I'd like to explain what happened</b> và <b>While I was + V-ing, I...</b>"
      },
      {
        cues: "underestimate / why",
        question: "Why do developers often underestimate their tasks?",
        vi: "Vì sao lập trình viên hay ước lượng thiếu thời gian cho task?",
        hint: "Dùng câu hỏi gián tiếp <b>we underestimate how much/how long...</b>"
      },
      {
        cues: "scope creep / new requirements / handle",
        question: "How do you handle new requirements that come in halfway through a sprint?",
        vi: "Bạn xử lý thế nào khi có yêu cầu mới xuất hiện giữa sprint?",
        hint: "Dùng bị động <b>... were added, which caused...</b>"
      },
      {
        cues: "responsibility / without over-apologizing",
        question: "How do you take responsibility for a delay without apologizing too much?",
        vi: "Bạn nhận trách nhiệm về việc trễ hạn mà không xin lỗi quá nhiều như thế nào?",
        hint: "Dùng <b>That's on me; I should have + V3...</b>"
      },
      {
        cues: "in your control / not in your control",
        question: "When you explain a delay, how do you separate what was in your control from what wasn't?",
        vi: "Khi giải thích việc trễ, bạn phân biệt điều trong và ngoài tầm kiểm soát của mình thế nào?",
        hint: "Dùng <b>I won't make excuses, but I do want to...</b>"
      },
      {
        cues: "good news / positive side",
        question: "Was there anything positive that came out of a delay you experienced?",
        vi: "Có điều gì tích cực đến từ một lần trễ hạn mà bạn từng trải qua không?",
        hint: "Dùng <b>The good news is that...</b>"
      },
      {
        cues: "next time / do differently",
        question: "What will you do differently next time to avoid the same delay?",
        vi: "Lần sau bạn sẽ làm gì khác đi để tránh bị trễ tương tự?",
        hint: "Dùng <b>Next time, I'll... as soon as...</b>"
      }
    ]
  },
  {
    date: "2027-01-29",
    topic: "Đề xuất phương án để kịp deadline (Proposing Options to Meet a Deadline)",
    sentences: [
      {
        en: "We have two weeks left, so I'd like to propose a few options to keep the launch on track.",
        ipa: "/wi hæv tu wiːks lɛft, soʊ aɪd laɪk tu prəˈpoʊz ə fjuː ˈɑːpʃənz tu kiːp ðə lɔːntʃ ɑːn træk/",
        vi: "Chúng ta còn hai tuần, nên tôi muốn đề xuất vài phương án để buổi ra mắt giữ đúng tiến độ."
      },
      {
        en: "Option one is to cut scope: if we drop the wishlist feature, we'll definitely make the deadline.",
        ipa: "/ˈɑːpʃən wʌn ɪz tu kʌt skoʊp: ɪf wi drɑːp ðə ˈwɪʃlɪst ˈfiːtʃər, wil ˈdɛfɪnətli meɪk ðə ˈdɛdlaɪn/",
        vi: "Phương án một là cắt bớt phạm vi: nếu bỏ tính năng danh sách yêu thích, chắc chắn chúng ta sẽ kịp hạn."
      },
      {
        en: "Option two is to deliver in phases, with basic checkout first and discount codes in the next release.",
        ipa: "/ˈɑːpʃən tu ɪz tu dɪˈlɪvər ɪn ˈfeɪzɪz, wɪð ˈbeɪsɪk ˈtʃɛkaʊt fɜːrst ənd ˈdɪskaʊnt koʊdz ɪn ðə nɛkst rɪˈliːs/",
        vi: "Phương án hai là giao theo từng giai đoạn: làm thanh toán cơ bản trước, còn mã giảm giá để bản phát hành sau."
      },
      {
        en: "We could also bring in another developer, but onboarding them might slow us down at first.",
        ipa: "/wi kʊd ˈɔːlsoʊ brɪŋ ɪn əˈnʌðər dɪˈvɛləpər, bʌt ˈɑːnbɔːrdɪŋ ðɛm maɪt sloʊ ʌs daʊn æt fɜːrst/",
        vi: "Chúng ta cũng có thể bổ sung thêm một lập trình viên, nhưng việc hướng dẫn người mới có thể làm chậm nhóm lúc đầu."
      },
      {
        en: "The trade-off is that we'll launch on time, but some users won't get every feature on day one.",
        ipa: "/ðə ˈtreɪdɔːf ɪz ðæt wil lɔːntʃ ɑːn taɪm, bʌt sʌm ˈjuːzərz woʊnt ɡɛt ˈɛvri ˈfiːtʃər ɑːn deɪ wʌn/",
        vi: "Cái giá phải đánh đổi là chúng ta ra mắt đúng hạn, nhưng một số người dùng sẽ không có đủ mọi tính năng ngay ngày đầu."
      },
      {
        en: "I wouldn't recommend skipping code review, because rushing could create bugs that cost us more later.",
        ipa: "/aɪ ˈwʊdənt ˌrɛkəˈmɛnd ˈskɪpɪŋ koʊd rɪˈvjuː, bɪˈkɔːz ˈrʌʃɪŋ kʊd kriˈeɪt bʌɡz ðæt kɔːst ʌs mɔːr ˈleɪtər/",
        vi: "Tôi không khuyên bỏ qua bước review code, vì làm vội có thể sinh ra lỗi khiến chúng ta tốn kém hơn về sau."
      },
      {
        en: "If the API is ready by Monday, Tom will connect the frontend on Tuesday and Mai can start testing midweek.",
        ipa: "/ɪf ði ˌeɪ piː ˈaɪ ɪz ˈrɛdi baɪ ˈmʌndeɪ, tɑːm wɪl kəˈnɛkt ðə ˈfrʌntɛnd ɑːn ˈtuːzdeɪ ənd maɪ kæn stɑːrt ˈtɛstɪŋ ˌmɪdˈwiːk/",
        vi: "Nếu API sẵn sàng trước thứ Hai, Tom sẽ nối phần frontend vào thứ Ba và Mai có thể bắt đầu test giữa tuần."
      },
      {
        en: "Personally, I'd go with the phased approach, since it protects quality and still meets the business goal.",
        ipa: "/ˈpɜːrsənəli, aɪd ɡoʊ wɪð ðə feɪzd əˈproʊtʃ, sɪns ɪt prəˈtɛkts ˈkwɑːləti ənd stɪl miːts ðə ˈbɪznəs ɡoʊl/",
        vi: "Cá nhân tôi sẽ chọn cách làm theo giai đoạn, vì nó giữ được chất lượng mà vẫn đạt mục tiêu kinh doanh."
      },
      {
        en: "Unless Sarah needs discount codes for the marketing campaign, they can safely wait until phase two.",
        ipa: "/ənˈlɛs ˈsɛrə niːdz ˈdɪskaʊnt koʊdz fɔːr ðə ˈmɑːrkɪtɪŋ kæmˈpeɪn, ðeɪ kæn ˈseɪfli weɪt ənˈtɪl feɪz tuː/",
        vi: "Trừ khi Sarah cần mã giảm giá cho chiến dịch marketing, chúng hoàn toàn có thể đợi đến giai đoạn hai."
      },
      {
        en: "It's your call in the end, but whichever option we choose, I'll make sure everyone knows the new plan.",
        ipa: "/ɪts jʊr kɔːl ɪn ði ɛnd, bʌt wɪtʃˈɛvər ˈɑːpʃən wi tʃuːz, aɪl meɪk ʃʊr ˈɛvriwʌn noʊz ðə nuː plæn/",
        vi: "Cuối cùng thì anh/chị quyết định, nhưng dù chọn phương án nào, tôi sẽ đảm bảo mọi người đều nắm kế hoạch mới."
      }
    ],
    vocabulary: [
      { word: "propose", ipa: "/prəˈpoʊz/", type: "v", meaning: "đề xuất" },
      { word: "option", ipa: "/ˈɑːpʃən/", type: "n", meaning: "phương án, lựa chọn" },
      { word: "cut scope", ipa: "/kʌt skoʊp/", type: "phrase", meaning: "cắt bớt phạm vi công việc" },
      { word: "make the deadline", ipa: "/meɪk ðə ˈdɛdlaɪn/", type: "phrase", meaning: "kịp hạn chót" },
      { word: "deliver in phases", ipa: "/dɪˈlɪvər ɪn ˈfeɪzɪz/", type: "phrase", meaning: "giao theo từng giai đoạn" },
      { word: "release", ipa: "/rɪˈliːs/", type: "n", meaning: "bản phát hành" },
      { word: "bring in", ipa: "/brɪŋ ɪn/", type: "phrasal verb", meaning: "đưa thêm (người) vào" },
      { word: "onboard", ipa: "/ˈɑːnbɔːrd/", type: "v", meaning: "hướng dẫn, giúp người mới hòa nhập" },
      { word: "slow down", ipa: "/sloʊ daʊn/", type: "phrasal verb", meaning: "làm chậm lại" },
      { word: "trade-off", ipa: "/ˈtreɪdɔːf/", type: "n", meaning: "sự đánh đổi" },
      { word: "rush", ipa: "/rʌʃ/", type: "v", meaning: "làm vội vàng" },
      { word: "go with", ipa: "/ɡoʊ wɪð/", type: "phrasal verb", meaning: "chọn (phương án)" },
      { word: "approach", ipa: "/əˈproʊtʃ/", type: "n", meaning: "cách tiếp cận" },
      { word: "it's your call", ipa: "/ɪts jʊr kɔːl/", type: "phrase", meaning: "anh/chị quyết định" },
      { word: "whichever", ipa: "/wɪtʃˈɛvər/", type: "det", meaning: "bất kể cái nào" }
    ],
    grammar: [
      {
        sentence: "We have two weeks left, so I'd like to propose a few options to keep the launch on track.",
        explain: "<b>have + thời gian + left</b> = còn lại. <b>I'd like to propose...</b> mở đầu lịch sự. <b>keep + O + on track</b> = giữ đúng tiến độ."
      },
      {
        sentence: "Option one is to cut scope: if we drop the wishlist feature, we'll definitely make the deadline.",
        explain: "<b>Option one is to + V</b> để liệt kê phương án. Câu điều kiện loại 1 <b>if + hiện tại đơn, will + V</b> với <b>definitely</b> nhấn mạnh chắc chắn."
      },
      {
        sentence: "Option two is to deliver in phases, with basic checkout first and discount codes in the next release.",
        explain: "<b>with + N + first and N + later/in...</b> để mô tả thứ tự triển khai. <b>deliver in phases</b> = giao theo đợt."
      },
      {
        sentence: "We could also bring in another developer, but onboarding them might slow us down at first.",
        explain: "<b>could + V</b> để gợi ý phương án. Danh động từ <b>onboarding them</b> làm chủ ngữ. <b>might + V</b> nêu rủi ro có thể xảy ra."
      },
      {
        sentence: "The trade-off is that we'll launch on time, but some users won't get every feature on day one.",
        explain: "<b>The trade-off is that + mệnh đề</b> để nói rõ cái được và cái mất. <b>every + N số ít</b>. <b>on time</b> = đúng giờ/đúng hạn."
      },
      {
        sentence: "I wouldn't recommend skipping code review, because rushing could create bugs that cost us more later.",
        explain: "<b>recommend + V-ing</b>. <b>I wouldn't recommend...</b> là cách phản đối nhẹ nhàng. <b>could + V</b> nêu hậu quả có thể xảy ra."
      },
      {
        sentence: "If the API is ready by Monday, Tom will connect the frontend on Tuesday and Mai can start testing midweek.",
        explain: "Câu điều kiện loại 1 với hai kết quả: <b>will + V</b> và <b>can + V</b>. <b>by Monday</b> (hạn chót) khác <b>on Tuesday</b> (đúng ngày)."
      },
      {
        sentence: "Personally, I'd go with the phased approach, since it protects quality and still meets the business goal.",
        explain: "<b>I'd go with + N</b> = tôi sẽ chọn (đưa ý kiến cá nhân). <b>since</b> = vì. <b>meet a goal/deadline</b> = đạt mục tiêu/kịp hạn."
      },
      {
        sentence: "Unless Sarah needs discount codes for the marketing campaign, they can safely wait until phase two.",
        explain: "<b>Unless + hiện tại đơn</b> đứng đầu câu (= <b>If Sarah doesn't need...</b>). <b>can safely + V</b> = có thể yên tâm làm gì."
      },
      {
        sentence: "It's your call in the end, but whichever option we choose, I'll make sure everyone knows the new plan.",
        explain: "<b>It's your call</b> = bạn quyết định. <b>whichever + N + S + V</b> = dù chọn cái nào. <b>make sure (that) + mệnh đề</b>."
      }
    ],
    speaking: [
      {
        cues: "tight deadline / options / propose",
        question: "Your project is running late. What options would you propose to your manager?",
        vi: "Dự án của bạn đang bị chậm. Bạn sẽ đề xuất những phương án nào với quản lý?",
        hint: "Dùng <b>Option one is to + V... Option two is to + V...</b>"
      },
      {
        cues: "cut scope / which feature / why",
        question: "If you had to cut scope, which feature would you drop first?",
        vi: "Nếu phải cắt bớt phạm vi, bạn sẽ bỏ tính năng nào trước?",
        hint: "Dùng điều kiện loại 1 <b>If we drop..., we'll...</b>"
      },
      {
        cues: "phased delivery / pros / cons",
        question: "What are the pros and cons of delivering a feature in phases?",
        vi: "Ưu và nhược điểm của việc giao tính năng theo từng giai đoạn là gì?",
        hint: "Dùng <b>The trade-off is that..., but...</b>"
      },
      {
        cues: "more developers / help / not",
        question: "Does adding more people to a late project always help? Why or why not?",
        vi: "Thêm người vào một dự án đang trễ có luôn giúp ích không? Tại sao?",
        hint: "Dùng <b>We could..., but... might slow us down</b>"
      },
      {
        cues: "never cut / quality / recommend",
        question: "What would you never cut, even under deadline pressure?",
        vi: "Bạn sẽ không bao giờ cắt bỏ điều gì, kể cả khi bị áp lực deadline?",
        hint: "Dùng <b>I wouldn't recommend + V-ing, because... could...</b>"
      },
      {
        cues: "dependency / if ready / next steps",
        question: "Describe a plan where one team's work depends on another's being ready.",
        vi: "Mô tả một kế hoạch mà việc của nhóm này phụ thuộc vào việc nhóm khác đã xong.",
        hint: "Dùng <b>If... is ready by..., ... will... and... can...</b>"
      },
      {
        cues: "your recommendation / final decision",
        question: "How do you give your recommendation while leaving the final decision to your manager?",
        vi: "Bạn đưa ra đề xuất thế nào mà vẫn để quản lý quyết định cuối cùng?",
        hint: "Dùng <b>Personally, I'd go with... It's your call, but whichever...</b>"
      }
    ]
  },
  {
    date: "2027-01-30",
    topic: "Ôn tập tuần Dev 6: Từ vựng & Ngữ pháp (Dev Week 6 Review 1)",
    sentences: [
      {
        en: "When I estimate a ticket, I break it into smaller tasks and add a buffer for unknowns.",
        ipa: "/wɛn aɪ ˈɛstəmeɪt ə ˈtɪkɪt, aɪ breɪk ɪt ˈɪntu ˈsmɔːlər tæsks ənd æd ə ˈbʌfər fɔːr ʌnˈnoʊnz/",
        vi: "Khi ước lượng một ticket, tôi chia nó thành các task nhỏ hơn và cộng thêm thời gian dự phòng cho những điều chưa biết."
      },
      {
        en: "In our last planning poker session, my estimate was much higher than David's, so we talked it through.",
        ipa: "/ɪn ˈaʊər læst ˈplænɪŋ ˈpoʊkər ˈsɛʃən, maɪ ˈɛstəmət wəz mʌtʃ ˈhaɪər ðæn ˈdeɪvɪdz, soʊ wi tɔːkt ɪt θruː/",
        vi: "Trong buổi planning poker gần nhất, ước lượng của tôi cao hơn hẳn của David, nên chúng tôi đã trao đổi kỹ với nhau."
      },
      {
        en: "The modal 'might' sounds less certain than 'will', so I use it when a task could take longer.",
        ipa: "/ðə ˈmoʊdəl maɪt saʊndz lɛs ˈsɜːrtən ðæn wɪl, soʊ aɪ juːz ɪt wɛn ə tæsk kʊd teɪk ˈlɔːŋɡər/",
        vi: "Động từ khuyết thiếu 'might' nghe kém chắc chắn hơn 'will', nên tôi dùng nó khi một task có thể mất nhiều thời gian hơn."
      },
      {
        en: "My estimate assumes the vendor's sandbox is stable, and I've written that assumption in the ticket.",
        ipa: "/maɪ ˈɛstəmət əˈsuːmz ðə ˈvɛndərz ˈsændbɑːks ɪz ˈsteɪbəl, ənd aɪv ˈrɪtən ðæt əˈsʌmpʃən ɪn ðə ˈtɪkɪt/",
        vi: "Ước lượng của tôi giả định rằng sandbox của nhà cung cấp chạy ổn định, và tôi đã ghi giả định đó vào ticket."
      },
      {
        en: "If I'm behind schedule, I'll give Sarah a heads-up the same day instead of waiting until Friday.",
        ipa: "/ɪf aɪm bɪˈhaɪnd ˈskɛdʒuːl, aɪl ɡɪv ˈsɛrə ə ˈhɛdz ʌp ðə seɪm deɪ ɪnˈstɛd ʌv ˈweɪtɪŋ ənˈtɪl ˈfraɪdeɪ/",
        vi: "Nếu bị chậm tiến độ, tôi sẽ báo trước cho Sarah ngay trong ngày thay vì đợi đến thứ Sáu."
      },
      {
        en: "The release won't slip unless the payment provider changes its API again.",
        ipa: "/ðə rɪˈliːs woʊnt slɪp ənˈlɛs ðə ˈpeɪmənt prəˈvaɪdər ˈtʃeɪndʒɪz ɪts ˌeɪ piː ˈaɪ əˈɡɛn/",
        vi: "Bản phát hành sẽ không bị lùi, trừ khi nhà cung cấp thanh toán lại thay đổi API."
      },
      {
        en: "I've learned that 'unless' already means 'if not', so I don't add another negative after it.",
        ipa: "/aɪv lɜːrnd ðæt ənˈlɛs ɔːlˈrɛdi miːnz ɪf nɑːt, soʊ aɪ doʊnt æd əˈnʌðər ˈnɛɡətɪv ˈæftər ɪt/",
        vi: "Tôi đã học được rằng 'unless' vốn đã mang nghĩa 'if not', nên tôi không thêm một từ phủ định nữa sau nó."
      },
      {
        en: "When a task slips, I explain whether I underestimated it or scope creep happened, without making excuses.",
        ipa: "/wɛn ə tæsk slɪps, aɪ ɪkˈspleɪn ˈwɛðər aɪ ˌʌndərˈɛstəmeɪtɪd ɪt ɔːr skoʊp kriːp ˈhæpənd, wɪˈðaʊt ˈmeɪkɪŋ ɪkˈskjuːsɪz/",
        vi: "Khi một task bị trễ, tôi giải thích là do mình ước lượng thiếu hay do phạm vi bị phình ra, mà không bao biện."
      },
      {
        en: "Saying 'That's on me, I should have flagged it earlier' shows responsibility without over-apologizing.",
        ipa: "/ˈseɪɪŋ ðæts ɑːn mi, aɪ ʃʊd həv flæɡd ɪt ˈɜːrliər ʃoʊz rɪˌspɑːnsəˈbɪləti wɪˈðaʊt ˌoʊvərəˈpɑːlədʒaɪzɪŋ/",
        vi: "Nói 'Lỗi ở tôi, lẽ ra tôi nên báo sớm hơn' thể hiện tinh thần trách nhiệm mà không xin lỗi thái quá."
      },
      {
        en: "To make the deadline, we could cut scope or deliver in phases, and each option has its own trade-off.",
        ipa: "/tu meɪk ðə ˈdɛdlaɪn, wi kʊd kʌt skoʊp ɔːr dɪˈlɪvər ɪn ˈfeɪzɪz, ənd iːtʃ ˈɑːpʃən hæz ɪts oʊn ˈtreɪdɔːf/",
        vi: "Để kịp hạn, chúng ta có thể cắt bớt phạm vi hoặc giao theo giai đoạn, và mỗi phương án đều có sự đánh đổi riêng."
      }
    ],
    vocabulary: [
      { word: "story point", ipa: "/ˈstɔːri pɔɪnt/", type: "n", meaning: "điểm đo độ phức tạp của task (Ngày 57)" },
      { word: "planning poker", ipa: "/ˈplænɪŋ ˈpoʊkər/", type: "n", meaning: "cách cả nhóm cùng ước lượng bằng lá bài (Ngày 57)" },
      { word: "buffer", ipa: "/ˈbʌfər/", type: "n", meaning: "thời gian dự phòng (Ngày 57)" },
      { word: "talk through", ipa: "/tɔːk θruː/", type: "phrasal verb", meaning: "trao đổi kỹ, bàn từng bước (Ngày 57)" },
      { word: "assumption", ipa: "/əˈsʌmpʃən/", type: "n", meaning: "giả định (Ngày 58)" },
      { word: "unknown", ipa: "/ʌnˈnoʊn/", type: "n", meaning: "ẩn số, điều chưa biết (Ngày 58)" },
      { word: "unless", ipa: "/ənˈlɛs/", type: "conj", meaning: "trừ khi, nếu không (Ngày 58, 59)" },
      { word: "heads-up", ipa: "/ˈhɛdz ʌp/", type: "n", meaning: "lời báo trước (Ngày 59)" },
      { word: "behind schedule", ipa: "/bɪˈhaɪnd ˈskɛdʒuːl/", type: "phrase", meaning: "chậm tiến độ (Ngày 59)" },
      { word: "slip", ipa: "/slɪp/", type: "v", meaning: "bị trễ, bị lùi lịch (Ngày 59)" },
      { word: "underestimate", ipa: "/ˌʌndərˈɛstəmeɪt/", type: "v", meaning: "đánh giá thấp, ước lượng thiếu (Ngày 60)" },
      { word: "scope creep", ipa: "/skoʊp kriːp/", type: "n", meaning: "phạm vi công việc bị phình ra dần (Ngày 60)" },
      { word: "that's on me", ipa: "/ðæts ɑːn mi/", type: "phrase", meaning: "đó là lỗi của tôi (Ngày 60)" },
      { word: "cut scope", ipa: "/kʌt skoʊp/", type: "phrase", meaning: "cắt bớt phạm vi công việc (Ngày 61)" },
      { word: "trade-off", ipa: "/ˈtreɪdɔːf/", type: "n", meaning: "sự đánh đổi (Ngày 61)" }
    ],
    grammar: [
      {
        sentence: "When I estimate a ticket, I break it into smaller tasks and add a buffer for unknowns.",
        explain: "Ôn <b>break A into B</b> và <b>buffer</b> (Ngày 57), <b>unknowns</b> (Ngày 58, 60). <b>When + hiện tại đơn</b> cho thói quen."
      },
      {
        sentence: "In our last planning poker session, my estimate was much higher than David's, so we talked it through.",
        explain: "Ôn <b>talk it through</b> (Ngày 57). <b>much + so sánh hơn</b> (<b>much higher</b>) để nhấn mạnh. Sở hữu cách <b>David's</b> = <b>David's estimate</b>."
      },
      {
        sentence: "The modal 'might' sounds less certain than 'will', so I use it when a task could take longer.",
        explain: "Ôn mức độ chắc chắn: <b>will</b> > <b>should</b> > <b>might/could</b> (Ngày 57, 58). So sánh kém <b>less + adj + than</b>."
      },
      {
        sentence: "My estimate assumes the vendor's sandbox is stable, and I've written that assumption in the ticket.",
        explain: "Ôn <b>assume (that) + mệnh đề</b> và <b>assumption</b> (Ngày 58). Hiện tại hoàn thành <b>I've written</b> cho việc đã làm, kết quả còn đó."
      },
      {
        sentence: "If I'm behind schedule, I'll give Sarah a heads-up the same day instead of waiting until Friday.",
        explain: "Ôn điều kiện loại 1 <b>If + hiện tại đơn, will + V</b> và <b>give sb a heads-up</b>, <b>behind schedule</b> (Ngày 59). <b>instead of + V-ing</b>."
      },
      {
        sentence: "The release won't slip unless the payment provider changes its API again.",
        explain: "Ôn <b>will not + V + unless + hiện tại đơn</b> (Ngày 58, 59). Sau <b>unless</b> không dùng <b>will</b>."
      },
      {
        sentence: "I've learned that 'unless' already means 'if not', so I don't add another negative after it.",
        explain: "Ghi nhớ: <b>unless = if... not</b> (Ngày 58). Tránh nói <b>unless we don't...</b> khi muốn nói <b>if we don't...</b>."
      },
      {
        sentence: "When a task slips, I explain whether I underestimated it or scope creep happened, without making excuses.",
        explain: "Ôn <b>underestimate</b>, <b>scope creep</b>, <b>make excuses</b> (Ngày 60). <b>whether A or B</b> = liệu A hay B. <b>without + V-ing</b>."
      },
      {
        sentence: "Saying 'That's on me, I should have flagged it earlier' shows responsibility without over-apologizing.",
        explain: "Ôn <b>should have + V3</b> và <b>That's on me</b> (Ngày 60). Danh động từ <b>Saying...</b> làm chủ ngữ, động từ số ít <b>shows</b>."
      },
      {
        sentence: "To make the deadline, we could cut scope or deliver in phases, and each option has its own trade-off.",
        explain: "Ôn <b>make the deadline</b>, <b>cut scope</b>, <b>deliver in phases</b>, <b>trade-off</b> (Ngày 61). <b>To + V</b> đầu câu chỉ mục đích. <b>could + V</b> để gợi ý."
      }
    ],
    speaking: [
      {
        cues: "estimate / story points / buffer",
        question: "Walk me through how you estimate a new feature from start to finish.",
        vi: "Hãy mô tả từng bước cách bạn ước lượng một tính năng mới.",
        hint: "Ôn Ngày 57: <b>I break... into..., then I add a buffer for...</b>"
      },
      {
        cues: "might / could / will",
        question: "How certain are you about your current task? Use 'will', 'should', or 'might'.",
        vi: "Bạn chắc chắn đến mức nào về task hiện tại? Hãy dùng 'will', 'should' hoặc 'might'.",
        hint: "Ôn Ngày 57, 58: <b>It should be... / It might take... if...</b>"
      },
      {
        cues: "assumption / write down / why",
        question: "Why is it a good idea to write down the assumptions behind your estimate?",
        vi: "Tại sao nên ghi lại các giả định đằng sau ước lượng của bạn?",
        hint: "Ôn Ngày 58: <b>My estimate assumes that... There's a risk that...</b>"
      },
      {
        cues: "heads-up / unless / deadline",
        question: "Give your manager a heads-up about a task that might be late.",
        vi: "Hãy báo trước cho quản lý về một task có thể bị trễ.",
        hint: "Ôn Ngày 59: <b>I wanted to give you a heads-up that... unless...</b>"
      },
      {
        cues: "task slipped / reason / that's on me",
        question: "Explain why a recent task slipped and take responsibility for it.",
        vi: "Giải thích vì sao một task gần đây bị trễ và nhận trách nhiệm về nó.",
        hint: "Ôn Ngày 60: <b>I underestimated... That's on me; I should have + V3</b>"
      },
      {
        cues: "cut scope / phases / trade-off",
        question: "Which would you choose to meet a deadline: cutting scope or delivering in phases?",
        vi: "Để kịp hạn, bạn sẽ chọn cắt phạm vi hay giao theo giai đoạn?",
        hint: "Ôn Ngày 61: <b>I'd go with..., since... The trade-off is that...</b>"
      },
      {
        cues: "this week / most useful phrase",
        question: "Which phrase from this week will you use most at work, and in what situation?",
        vi: "Cụm từ nào trong tuần này bạn sẽ dùng nhiều nhất ở công ty, và trong tình huống nào?",
        hint: "Dùng <b>I think... will be the most useful when...</b>"
      }
    ]
  },
  {
    date: "2027-01-31",
    topic: "Ôn tập tuần Dev 6: Luyện nói tổng hợp (Dev Week 6 Review 2)",
    sentences: [
      {
        en: "Although planning poker takes time, it helps us catch hidden complexity before we commit to a date.",
        ipa: "/ɔːlˈðoʊ ˈplænɪŋ ˈpoʊkər teɪks taɪm, ɪt hɛlps ʌs kætʃ ˈhɪdən kəmˈplɛksəti bɪˈfɔːr wi kəˈmɪt tu ə deɪt/",
        vi: "Mặc dù planning poker tốn thời gian, nó giúp chúng tôi phát hiện độ phức tạp ẩn trước khi cam kết một ngày cụ thể."
      },
      {
        en: "Because my estimate depended on the vendor, I listed that assumption clearly, so nobody was surprised when the task slipped.",
        ipa: "/bɪˈkɔːz maɪ ˈɛstəmət dɪˈpɛndɪd ɑːn ðə ˈvɛndər, aɪ ˈlɪstɪd ðæt əˈsʌmpʃən ˈklɪrli, soʊ ˈnoʊbɑːdi wəz sərˈpraɪzd wɛn ðə tæsk slɪpt/",
        vi: "Vì ước lượng của tôi phụ thuộc vào nhà cung cấp, tôi đã ghi rõ giả định đó, nên không ai bất ngờ khi task bị trễ."
      },
      {
        en: "As soon as I realized the integration might take longer, I gave Sarah a heads-up instead of hoping for the best.",
        ipa: "/æz suːn æz aɪ ˈriːəlaɪzd ði ˌɪntəˈɡreɪʃən maɪt teɪk ˈlɔːŋɡər, aɪ ɡeɪv ˈsɛrə ə ˈhɛdz ʌp ɪnˈstɛd ʌv ˈhoʊpɪŋ fɔːr ðə bɛst/",
        vi: "Ngay khi nhận ra việc tích hợp có thể mất nhiều thời gian hơn, tôi đã báo trước cho Sarah thay vì chỉ mong mọi chuyện suôn sẻ."
      },
      {
        en: "I gave a range of three to five days; however, the unexpected performance issue pushed it to seven.",
        ipa: "/aɪ ɡeɪv ə reɪndʒ ʌv θriː tu faɪv deɪz; haʊˈɛvər, ði ˌʌnɪkˈspɛktɪd pərˈfɔːrməns ˈɪʃuː pʊʃt ɪt tu ˈsɛvən/",
        vi: "Tôi đã đưa ra khoảng từ ba đến năm ngày; tuy nhiên, vấn đề hiệu năng bất ngờ đã đẩy nó lên bảy ngày."
      },
      {
        en: "In addition to explaining why the task slipped, I always come with a plan for how we can still deliver.",
        ipa: "/ɪn əˈdɪʃən tu ɪkˈspleɪnɪŋ waɪ ðə tæsk slɪpt, aɪ ˈɔːlweɪz kʌm wɪð ə plæn fɔːr haʊ wi kæn stɪl dɪˈlɪvər/",
        vi: "Ngoài việc giải thích vì sao task bị trễ, tôi luôn mang theo một kế hoạch để chúng ta vẫn có thể giao được."
      },
      {
        en: "No matter how carefully we estimate, scope creep can happen, so we keep a small buffer in every sprint.",
        ipa: "/noʊ ˈmætər haʊ ˈkɛrfəli wi ˈɛstəmeɪt, skoʊp kriːp kæn ˈhæpən, soʊ wi kiːp ə smɔːl ˈbʌfər ɪn ˈɛvri sprɪnt/",
        vi: "Dù ước lượng cẩn thận đến đâu, phạm vi vẫn có thể bị phình ra, nên chúng tôi luôn chừa một chút dự phòng trong mỗi sprint."
      },
      {
        en: "If I flag a delay early, Sarah will have time to choose between cutting scope and moving the date.",
        ipa: "/ɪf aɪ flæɡ ə dɪˈleɪ ˈɜːrli, ˈsɛrə wɪl hæv taɪm tu tʃuːz bɪˈtwiːn ˈkʌtɪŋ skoʊp ənd ˈmuːvɪŋ ðə deɪt/",
        vi: "Nếu tôi báo trễ hạn sớm, Sarah sẽ có thời gian để chọn giữa việc cắt bớt phạm vi và dời ngày."
      },
      {
        en: "Whereas a single number sounds like a promise, a range shows the uncertainty honestly.",
        ipa: "/wɛrˈæz ə ˈsɪŋɡəl ˈnʌmbər saʊndz laɪk ə ˈprɑːmɪs, ə reɪndʒ ʃoʊz ði ʌnˈsɜːrtənti ˈɑːnɪstli/",
        vi: "Trong khi một con số duy nhất nghe như một lời hứa, thì một khoảng thời gian thể hiện sự không chắc chắn một cách trung thực."
      },
      {
        en: "We won't miss the launch unless the vendor's API is delayed again, but just in case, I've prepared a phased plan.",
        ipa: "/wi woʊnt mɪs ðə lɔːntʃ ənˈlɛs ðə ˈvɛndərz ˌeɪ piː ˈaɪ ɪz dɪˈleɪd əˈɡɛn, bʌt dʒʌst ɪn keɪs, aɪv prɪˈpɛrd ə feɪzd plæn/",
        vi: "Chúng ta sẽ không lỡ buổi ra mắt trừ khi API của nhà cung cấp lại bị trễ, nhưng để phòng hờ, tôi đã chuẩn bị kế hoạch theo giai đoạn."
      },
      {
        en: "Even though I took responsibility for the delay, I didn't over-apologize; instead, I focused on the trade-offs and the next steps.",
        ipa: "/ˈiːvən ðoʊ aɪ tʊk rɪˌspɑːnsəˈbɪləti fɔːr ðə dɪˈleɪ, aɪ ˈdɪdənt ˌoʊvərəˈpɑːlədʒaɪz; ɪnˈstɛd, aɪ ˈfoʊkəst ɑːn ðə ˈtreɪdɔːfs ənd ðə nɛkst stɛps/",
        vi: "Dù đã nhận trách nhiệm về việc trễ hạn, tôi không xin lỗi thái quá; thay vào đó, tôi tập trung vào các sự đánh đổi và bước tiếp theo."
      }
    ],
    vocabulary: [
      { word: "although", ipa: "/ɔːlˈðoʊ/", type: "conj", meaning: "mặc dù" },
      { word: "even though", ipa: "/ˈiːvən ðoʊ/", type: "conj", meaning: "mặc dù (nhấn mạnh hơn although)" },
      { word: "whereas", ipa: "/wɛrˈæz/", type: "conj", meaning: "trong khi (đối lập)" },
      { word: "however", ipa: "/haʊˈɛvər/", type: "adv", meaning: "tuy nhiên" },
      { word: "in addition to", ipa: "/ɪn əˈdɪʃən tu/", type: "phrase", meaning: "ngoài ra, bên cạnh (+ V-ing/N)" },
      { word: "no matter how", ipa: "/noʊ ˈmætər haʊ/", type: "phrase", meaning: "dù... đến đâu" },
      { word: "as soon as", ipa: "/æz suːn æz/", type: "conj", meaning: "ngay khi" },
      { word: "just in case", ipa: "/dʒʌst ɪn keɪs/", type: "phrase", meaning: "để phòng hờ" },
      { word: "hidden complexity", ipa: "/ˈhɪdən kəmˈplɛksəti/", type: "phrase", meaning: "độ phức tạp ẩn" },
      { word: "commit to", ipa: "/kəˈmɪt tu/", type: "phrasal verb", meaning: "cam kết (với)" },
      { word: "range", ipa: "/reɪndʒ/", type: "n", meaning: "khoảng (giá trị, thời gian)" },
      { word: "uncertainty", ipa: "/ʌnˈsɜːrtənti/", type: "n", meaning: "sự không chắc chắn" },
      { word: "take responsibility for", ipa: "/teɪk rɪˌspɑːnsəˈbɪləti fɔːr/", type: "phrase", meaning: "nhận trách nhiệm về" },
      { word: "hope for the best", ipa: "/hoʊp fɔːr ðə bɛst/", type: "phrase", meaning: "hy vọng mọi chuyện suôn sẻ" }
    ],
    grammar: [
      {
        sentence: "Although planning poker takes time, it helps us catch hidden complexity before we commit to a date.",
        explain: "<b>Although + mệnh đề</b> nêu nhượng bộ. <b>help + O + V nguyên mẫu</b>. <b>commit to + N</b>. Nối ước lượng (Ngày 57) với sự không chắc chắn (Ngày 58)."
      },
      {
        sentence: "Because my estimate depended on the vendor, I listed that assumption clearly, so nobody was surprised when the task slipped.",
        explain: "Chuỗi nguyên nhân – kết quả <b>Because..., ... so...</b>. <b>depend on + N</b>. Nối giả định (Ngày 58) với việc trễ hạn (Ngày 60)."
      },
      {
        sentence: "As soon as I realized the integration might take longer, I gave Sarah a heads-up instead of hoping for the best.",
        explain: "<b>As soon as + quá khứ đơn</b> kể chuyện đã xảy ra. <b>might</b> trong lời kể quá khứ. <b>instead of + V-ing</b>. Nối Ngày 58 và Ngày 59."
      },
      {
        sentence: "I gave a range of three to five days; however, the unexpected performance issue pushed it to seven.",
        explain: "<b>; however,</b> nối hai mệnh đề độc lập tương phản. <b>a range of A to B</b>. Nối ước lượng theo khoảng (Ngày 57) với lý do trễ (Ngày 60)."
      },
      {
        sentence: "In addition to explaining why the task slipped, I always come with a plan for how we can still deliver.",
        explain: "<b>In addition to + V-ing</b> (<b>to</b> là giới từ). Câu hỏi gián tiếp <b>why the task slipped</b>, <b>how we can...</b>. Nối Ngày 60 và Ngày 61."
      },
      {
        sentence: "No matter how carefully we estimate, scope creep can happen, so we keep a small buffer in every sprint.",
        explain: "<b>No matter how + adv + S + V</b> = dù... đến đâu. <b>so</b> chỉ kết quả. Nối Ngày 57 (buffer) và Ngày 60 (scope creep)."
      },
      {
        sentence: "If I flag a delay early, Sarah will have time to choose between cutting scope and moving the date.",
        explain: "Câu điều kiện loại 1 <b>If + hiện tại đơn, will + V</b>. <b>choose between + V-ing and V-ing</b>. Nối cảnh báo sớm (Ngày 59) với đề xuất phương án (Ngày 61)."
      },
      {
        sentence: "Whereas a single number sounds like a promise, a range shows the uncertainty honestly.",
        explain: "<b>Whereas</b> = trong khi (so sánh đối lập hai vế). <b>sound like + N</b> = nghe như. Nối Ngày 57 và Ngày 58."
      },
      {
        sentence: "We won't miss the launch unless the vendor's API is delayed again, but just in case, I've prepared a phased plan.",
        explain: "<b>won't + V + unless + hiện tại đơn</b> (bị động <b>is delayed</b>). <b>just in case</b> = để phòng hờ. Nối Ngày 59 và Ngày 61."
      },
      {
        sentence: "Even though I took responsibility for the delay, I didn't over-apologize; instead, I focused on the trade-offs and the next steps.",
        explain: "<b>Even though</b> nhấn mạnh hơn <b>although</b>. <b>; instead,</b> = thay vào đó. <b>focus on + N</b>. Nối Ngày 60 và Ngày 61."
      }
    ],
    speaking: [
      {
        cues: "although / estimate / uncertainty",
        question: "Although nobody can predict the future, how do you give useful estimates?",
        vi: "Dù không ai đoán trước được tương lai, bạn đưa ra ước lượng hữu ích bằng cách nào?",
        hint: "Kết hợp Ngày 57 và Ngày 58, dùng <b>Although..., I give a range... and list my assumptions</b>"
      },
      {
        cues: "as soon as / realize / heads-up",
        question: "What did you do as soon as you realized a task might be late?",
        vi: "Bạn đã làm gì ngay khi nhận ra một task có thể bị trễ?",
        hint: "Kết hợp Ngày 58 và Ngày 59, dùng <b>As soon as I realized... might..., I...</b>"
      },
      {
        cues: "range / however / slipped",
        question: "Tell me about an estimate that turned out to be wrong. What happened?",
        vi: "Kể về một lần ước lượng hóa ra sai. Chuyện gì đã xảy ra?",
        hint: "Kết hợp Ngày 57 và Ngày 60, dùng <b>I estimated...; however, ...</b>"
      },
      {
        cues: "in addition to / explain delay / plan",
        question: "When you report a delay, what should you bring besides the reason?",
        vi: "Khi báo cáo việc trễ hạn, ngoài lý do ra bạn nên mang theo điều gì?",
        hint: "Kết hợp Ngày 60 và Ngày 61, dùng <b>In addition to + V-ing, I...</b>"
      },
      {
        cues: "if / flag early / options",
        question: "How does flagging a delay early give your manager more options?",
        vi: "Việc báo trễ sớm giúp quản lý có thêm lựa chọn như thế nào?",
        hint: "Kết hợp Ngày 59 và Ngày 61, dùng điều kiện loại 1 <b>If I..., she will have time to...</b>"
      },
      {
        cues: "no matter how / scope creep / buffer",
        question: "No matter how well you plan, things change. How does your team prepare for that?",
        vi: "Dù lên kế hoạch tốt đến đâu, mọi thứ vẫn thay đổi. Nhóm bạn chuẩn bị cho điều đó thế nào?",
        hint: "Kết hợp Ngày 57 và Ngày 60, dùng <b>No matter how..., ... so we...</b>"
      },
      {
        cues: "even though / responsibility / next steps",
        question: "How do you stay professional when a delay is partly your fault?",
        vi: "Bạn giữ sự chuyên nghiệp thế nào khi việc trễ hạn một phần là lỗi của bạn?",
        hint: "Kết hợp Ngày 60 và Ngày 61, dùng <b>Even though I..., I didn't...; instead, I...</b>"
      }
    ]
  },
  {
    date: "2027-02-01",
    topic: "Tổng quan kiến trúc dự án (Explaining the System Architecture)",
    sentences: [
      {
        en: "Last week, a new developer joined our team, so David asked me to explain how our e-commerce system is put together.",
        ipa: "/læst wiːk, ə nu dɪˈvɛləpər dʒɔɪnd ˈaʊər tiːm, soʊ ˈdeɪvɪd æskt mi tu ɪkˈspleɪn haʊ ˈaʊər ˈiːˌkɑːmɜːrs ˈsɪstəm ɪz pʊt təˈɡɛðər/",
        vi: "Tuần trước, một lập trình viên mới vào nhóm, nên David nhờ tôi giải thích hệ thống thương mại điện tử của chúng tôi được xây dựng như thế nào."
      },
      {
        en: "I started with the big picture: the app is split into a frontend, a backend, and a database.",
        ipa: "/aɪ ˈstɑːrtɪd wɪð ðə bɪɡ ˈpɪktʃər: ði æp ɪz splɪt ˈɪntu ə ˈfrʌntɛnd, ə ˈbækɛnd, ənd ə ˈdeɪtəbeɪs/",
        vi: "Tôi bắt đầu với bức tranh tổng thể: ứng dụng được chia thành frontend, backend và cơ sở dữ liệu."
      },
      {
        en: "The frontend is built in React by Tom's team, and it is what customers see in their browser.",
        ipa: "/ðə ˈfrʌntɛnd ɪz bɪlt ɪn riˈækt baɪ tɑːmz tiːm, ənd ɪt ɪz wʌt ˈkʌstəmərz siː ɪn ðɛr ˈbraʊzər/",
        vi: "Frontend do nhóm của Tom xây dựng bằng React, và đó là phần khách hàng nhìn thấy trên trình duyệt."
      },
      {
        en: "Behind it, our backend is made up of several small services written in Node.js.",
        ipa: "/bɪˈhaɪnd ɪt, ˈaʊər ˈbækɛnd ɪz meɪd ʌp ʌv ˈsɛvərəl smɔːl ˈsɜːrvɪsɪz ˈrɪtən ɪn noʊd ˌdʒeɪˈɛs/",
        vi: "Phía sau nó, backend của chúng tôi gồm nhiều service nhỏ được viết bằng Node.js."
      },
      {
        en: "Each service is responsible for one area, such as orders, payments, or user accounts.",
        ipa: "/iːtʃ ˈsɜːrvɪs ɪz rɪˈspɑːnsəbəl fɔːr wʌn ˈɛriə, sʌtʃ æz ˈɔːrdərz, ˈpeɪmənts, ɔːr ˈjuzər əˈkaʊnts/",
        vi: "Mỗi service phụ trách một mảng, chẳng hạn như đơn hàng, thanh toán hay tài khoản người dùng."
      },
      {
        en: "The services talk to each other through REST APIs, and slow tasks like sending emails are handled by a message queue.",
        ipa: "/ðə ˈsɜːrvɪsɪz tɔːk tu iːtʃ ˈʌðər θru rɛst ˌeɪpiˈaɪz, ənd sloʊ tæsks laɪk ˈsɛndɪŋ ˈiːmeɪlz ɑːr ˈhændəld baɪ ə ˈmɛsɪdʒ kjuː/",
        vi: "Các service giao tiếp với nhau qua REST API, còn những tác vụ chậm như gửi email thì được một hàng đợi tin nhắn xử lý."
      },
      {
        en: "All the important data is stored in PostgreSQL, and a Redis cache sits in front of it to speed things up.",
        ipa: "/ɔːl ði ɪmˈpɔːrtənt ˈdeɪtə ɪz stɔːrd ɪn ˈpoʊstɡrɛs ˌkjuːˈɛl, ənd ə ˈrɛdɪs kæʃ sɪts ɪn frʌnt ʌv ɪt tu spiːd θɪŋz ʌp/",
        vi: "Toàn bộ dữ liệu quan trọng được lưu trong PostgreSQL, và một lớp cache Redis nằm phía trước để tăng tốc."
      },
      {
        en: "Everything is deployed on the cloud, and a load balancer spreads the traffic across several servers.",
        ipa: "/ˈɛvriθɪŋ ɪz dɪˈplɔɪd ɑːn ðə klaʊd, ənd ə loʊd ˈbælənsər sprɛdz ðə ˈtræfɪk əˈkrɔːs ˈsɛvərəl ˈsɜːrvərz/",
        vi: "Mọi thứ được triển khai trên cloud, và một bộ cân bằng tải chia lưu lượng truy cập ra nhiều máy chủ."
      },
      {
        en: "To make it easier to follow, I shared a simple diagram with boxes and arrows on my screen.",
        ipa: "/tu meɪk ɪt ˈiːziər tu ˈfɑːloʊ, aɪ ʃɛrd ə ˈsɪmpəl ˈdaɪəɡræm wɪð ˈbɑːksɪz ənd ˈæroʊz ɑːn maɪ skriːn/",
        vi: "Để dễ theo dõi hơn, tôi chia sẻ lên màn hình một sơ đồ đơn giản gồm các hộp và mũi tên."
      },
      {
        en: "At the end, I said, 'Feel free to ping me if any part of the system isn't clear yet.'",
        ipa: "/æt ði ɛnd, aɪ sɛd, fiːl friː tu pɪŋ mi ɪf ˈɛni pɑːrt ʌv ðə ˈsɪstəm ˈɪzənt klɪr jɛt/",
        vi: "Cuối buổi, tôi nói: 'Cứ thoải mái nhắn tôi nếu phần nào của hệ thống vẫn chưa rõ nhé.'"
      }
    ],
    vocabulary: [
      { word: "put together", ipa: "/pʊt təˈɡɛðər/", type: "phrasal verb", meaning: "lắp ghép, xây dựng (thành một tổng thể)" },
      { word: "the big picture", ipa: "/ðə bɪɡ ˈpɪktʃər/", type: "phrase", meaning: "bức tranh tổng thể" },
      { word: "be split into", ipa: "/bi splɪt ˈɪntu/", type: "phrase", meaning: "được chia thành" },
      { word: "be made up of", ipa: "/bi meɪd ʌp ʌv/", type: "phrase", meaning: "được tạo thành từ, gồm có" },
      { word: "service", ipa: "/ˈsɜːrvɪs/", type: "n", meaning: "dịch vụ, service (một phần độc lập của backend)" },
      { word: "be responsible for", ipa: "/bi rɪˈspɑːnsəbəl fɔːr/", type: "phrase", meaning: "chịu trách nhiệm, phụ trách" },
      { word: "handle", ipa: "/ˈhændəl/", type: "v", meaning: "xử lý" },
      { word: "message queue", ipa: "/ˈmɛsɪdʒ kjuː/", type: "n", meaning: "hàng đợi tin nhắn" },
      { word: "store", ipa: "/stɔːr/", type: "v", meaning: "lưu trữ" },
      { word: "cache", ipa: "/kæʃ/", type: "n", meaning: "bộ nhớ đệm" },
      { word: "speed up", ipa: "/spiːd ʌp/", type: "phrasal verb", meaning: "tăng tốc" },
      { word: "deploy", ipa: "/dɪˈplɔɪ/", type: "v", meaning: "triển khai (lên máy chủ)" },
      { word: "load balancer", ipa: "/loʊd ˈbælənsər/", type: "n", meaning: "bộ cân bằng tải" },
      { word: "diagram", ipa: "/ˈdaɪəɡræm/", type: "n", meaning: "sơ đồ" },
      { word: "ping someone", ipa: "/pɪŋ ˈsʌmwʌn/", type: "phrase", meaning: "nhắn nhanh cho ai (qua chat)" }
    ],
    grammar: [
      {
        sentence: "Last week, a new developer joined our team, so David asked me to explain how our e-commerce system is put together.",
        explain: "<b>ask + O + to V</b> (nhờ ai làm gì). Câu hỏi gián tiếp <b>how + S + V</b> (không đảo ngữ) dùng <b>bị động hiện tại đơn</b>: <b>is put together</b> = được xây dựng/lắp ghép."
      },
      {
        sentence: "I started with the big picture: the app is split into a frontend, a backend, and a database.",
        explain: "Bị động <b>is split into + danh từ</b> = được chia thành. Dấu hai chấm (<b>:</b>) dùng để giới thiệu phần giải thích chi tiết. <b>start with</b> = bắt đầu bằng."
      },
      {
        sentence: "The frontend is built in React by Tom's team, and it is what customers see in their browser.",
        explain: "Bị động có tác nhân: <b>is built in [công nghệ] by [người làm]</b>. Mệnh đề danh từ <b>what + S + V</b> = cái mà ai đó..."
      },
      {
        sentence: "Behind it, our backend is made up of several small services written in Node.js.",
        explain: "<b>be made up of</b> = gồm có, được tạo thành từ. <b>written in Node.js</b> là mệnh đề quan hệ rút gọn bị động (= <b>which are written in</b>)."
      },
      {
        sentence: "Each service is responsible for one area, such as orders, payments, or user accounts.",
        explain: "<b>Each + danh từ số ít</b> đi với động từ số ít (<b>is</b>). <b>be responsible for + N</b> = phụ trách. <b>such as</b> dùng để liệt kê ví dụ."
      },
      {
        sentence: "The services talk to each other through REST APIs, and slow tasks like sending emails are handled by a message queue.",
        explain: "Bị động <b>are handled by</b> – mẫu câu rất hay dùng khi mô tả hệ thống: <b>X is handled by Y</b>. <b>like + V-ing</b> nêu ví dụ. <b>each other</b> = lẫn nhau."
      },
      {
        sentence: "All the important data is stored in PostgreSQL, and a Redis cache sits in front of it to speed things up.",
        explain: "Bị động <b>is stored in</b> (lưu ở đâu). <b>data</b> thường dùng như danh từ không đếm được nên đi với <b>is</b>. <b>to + V</b> chỉ mục đích; <b>speed something up</b>."
      },
      {
        sentence: "Everything is deployed on the cloud, and a load balancer spreads the traffic across several servers.",
        explain: "Bị động <b>is deployed on</b>. <b>Everything</b> đi với động từ số ít. <b>spread A across B</b> = phân bổ A ra khắp B."
      },
      {
        sentence: "To make it easier to follow, I shared a simple diagram with boxes and arrows on my screen.",
        explain: "<b>To + V</b> đứng đầu câu chỉ mục đích. Cấu trúc <b>make + it + adj (so sánh hơn) + to V</b>: làm cho việc gì dễ hơn."
      },
      {
        sentence: "At the end, I said, 'Feel free to ping me if any part of the system isn't clear yet.'",
        explain: "<b>Feel free to + V</b> = cứ thoải mái làm gì (lời mời thân thiện). <b>not ... yet</b> = vẫn chưa. Câu điều kiện với <b>if</b>."
      }
    ],
    speaking: [
      {
        cues: "project / main parts / split into",
        question: "What are the main parts of the system you are working on?",
        vi: "Hệ thống bạn đang làm gồm những phần chính nào?",
        hint: "Dùng <b>I'd start with the big picture: the app is split into...</b>"
      },
      {
        cues: "frontend / built with / who",
        question: "What is the frontend of your app built with, and who works on it?",
        vi: "Frontend của ứng dụng bạn được xây dựng bằng gì, và ai làm phần đó?",
        hint: "Dùng bị động <b>The frontend is built in... by...</b>"
      },
      {
        cues: "backend / organized / responsible for",
        question: "How is your backend organized, and what is each part responsible for?",
        vi: "Backend của bạn được tổ chức như thế nào, và mỗi phần phụ trách việc gì?",
        hint: "Dùng <b>Our backend is made up of...</b> và <b>Each service is responsible for...</b>"
      },
      {
        cues: "slow tasks / handled / how",
        question: "How are slow tasks, like sending emails or creating reports, handled in your system?",
        vi: "Các tác vụ chậm như gửi email hay tạo báo cáo được xử lý thế nào trong hệ thống của bạn?",
        hint: "Dùng <b>... are handled by...</b>"
      },
      {
        cues: "data / stored / caching",
        question: "Where is your data stored, and do you use any caching?",
        vi: "Dữ liệu của bạn được lưu ở đâu, và bạn có dùng cache không?",
        hint: "Dùng <b>... is stored in..., and ... sits in front of it to + V</b>"
      },
      {
        cues: "deployed / where / traffic",
        question: "Where is your system deployed, and how is the traffic managed?",
        vi: "Hệ thống của bạn được triển khai ở đâu, và lưu lượng truy cập được quản lý thế nào?",
        hint: "Dùng <b>Everything is deployed on..., and ... spreads the traffic across...</b>"
      },
      {
        cues: "new teammate / explain / first day",
        question: "How would you explain your system to a new teammate on their first day?",
        vi: "Bạn sẽ giải thích hệ thống của mình cho một đồng đội mới trong ngày đầu tiên của họ như thế nào?",
        hint: "Dùng <b>To make it easier to follow, I would...</b> và kết bằng <b>Feel free to + V</b>"
      }
    ]
  },
  {
    date: "2027-02-02",
    topic: "Luồng xử lý một API request (Walking Through an API Request)",
    sentences: [
      {
        en: "This morning, Mai asked me what exactly happens when a customer clicks the 'Place Order' button.",
        ipa: "/ðɪs ˈmɔːrnɪŋ, maɪ æskt mi wʌt ɪɡˈzæktli ˈhæpənz wɛn ə ˈkʌstəmər klɪks ðə pleɪs ˈɔːrdər ˈbʌtən/",
        vi: "Sáng nay, Mai hỏi tôi chính xác điều gì xảy ra khi khách hàng bấm nút 'Đặt hàng'."
      },
      {
        en: "First, a POST request is sent from the browser to our API gateway, together with the order details in JSON.",
        ipa: "/fɜːrst, ə poʊst rɪˈkwɛst ɪz sɛnt frʌm ðə ˈbraʊzər tu ˈaʊər ˌeɪpiˈaɪ ˈɡeɪtweɪ, təˈɡɛðər wɪð ði ˈɔːrdər ˈdiːteɪlz ɪn ˈdʒeɪsɑːn/",
        vi: "Đầu tiên, một request POST được gửi từ trình duyệt tới API gateway của chúng tôi, kèm theo thông tin đơn hàng dạng JSON."
      },
      {
        en: "Then the user's token is checked by the auth middleware to make sure they are logged in.",
        ipa: "/ðɛn ðə ˈjuzərz ˈtoʊkən ɪz tʃɛkt baɪ ði ɔːθ ˈmɪdəlwɛr tu meɪk ʃʊr ðeɪ ɑːr lɔːɡd ɪn/",
        vi: "Sau đó, token của người dùng được middleware xác thực kiểm tra để đảm bảo họ đã đăng nhập."
      },
      {
        en: "If the token is missing or has expired, the request is rejected right away with a 401 error.",
        ipa: "/ɪf ðə ˈtoʊkən ɪz ˈmɪsɪŋ ɔːr hæz ɪkˈspaɪərd, ðə rɪˈkwɛst ɪz rɪˈdʒɛktɪd raɪt əˈweɪ wɪð ə ˈfɔːr oʊ wʌn ˈɛrər/",
        vi: "Nếu token bị thiếu hoặc đã hết hạn, request sẽ bị từ chối ngay với lỗi 401."
      },
      {
        en: "Once the user is authenticated, the request body is validated, so wrong data never reaches the database.",
        ipa: "/wʌns ðə ˈjuzər ɪz ɔːˈθɛntɪkeɪtɪd, ðə rɪˈkwɛst ˈbɑːdi ɪz ˈvælɪdeɪtɪd, soʊ rɔːŋ ˈdeɪtə ˈnɛvər ˈriːtʃɪz ðə ˈdeɪtəbeɪs/",
        vi: "Một khi người dùng đã được xác thực, phần body của request sẽ được kiểm tra tính hợp lệ, nên dữ liệu sai không bao giờ tới được cơ sở dữ liệu."
      },
      {
        en: "After that, the order service checks the stock and saves the new order inside a transaction.",
        ipa: "/ˈæftər ðæt, ði ˈɔːrdər ˈsɜːrvɪs tʃɛks ðə stɑːk ənd seɪvz ðə nu ˈɔːrdər ɪnˈsaɪd ə trænˈzækʃən/",
        vi: "Sau đó, service đơn hàng kiểm tra tồn kho và lưu đơn hàng mới trong một transaction."
      },
      {
        en: "If any step fails, the whole transaction is rolled back, so we never end up with half an order.",
        ipa: "/ɪf ˈɛni stɛp feɪlz, ðə hoʊl trænˈzækʃən ɪz roʊld bæk, soʊ wi ˈnɛvər ɛnd ʌp wɪð hæf ən ˈɔːrdər/",
        vi: "Nếu bất kỳ bước nào thất bại, cả transaction sẽ được hoàn tác, nên chúng tôi không bao giờ bị dính một đơn hàng dở dang."
      },
      {
        en: "Finally, a response with status 201 and the order ID is returned to the frontend.",
        ipa: "/ˈfaɪnəli, ə rɪˈspɑːns wɪð ˈsteɪtəs tu oʊ wʌn ənd ði ˈɔːrdər ˌaɪˈdiː ɪz rɪˈtɜːrnd tu ðə ˈfrʌntɛnd/",
        vi: "Cuối cùng, một response với mã trạng thái 201 và mã đơn hàng được trả về cho frontend."
      },
      {
        en: "At the same time, a confirmation email is put in the queue and sent a few seconds later.",
        ipa: "/æt ðə seɪm taɪm, ə ˌkɑːnfərˈmeɪʃən ˈiːmeɪl ɪz pʊt ɪn ðə kjuː ənd sɛnt ə fju ˈsɛkəndz ˈleɪtər/",
        vi: "Cùng lúc đó, một email xác nhận được đưa vào hàng đợi và được gửi đi vài giây sau."
      },
      {
        en: "The whole round trip usually takes less than 300 milliseconds, which Mai found surprisingly fast.",
        ipa: "/ðə hoʊl raʊnd trɪp ˈjuʒuəli teɪks lɛs ðæn θri ˈhʌndrəd ˈmɪlɪˌsɛkəndz, wɪtʃ maɪ faʊnd sərˈpraɪzɪŋli fæst/",
        vi: "Cả vòng xử lý thường mất chưa tới 300 mili giây, điều mà Mai thấy nhanh đến bất ngờ."
      }
    ],
    vocabulary: [
      { word: "request", ipa: "/rɪˈkwɛst/", type: "n", meaning: "yêu cầu (gửi tới máy chủ)" },
      { word: "API gateway", ipa: "/ˌeɪpiˈaɪ ˈɡeɪtweɪ/", type: "n", meaning: "cổng API (điểm vào chung của các request)" },
      { word: "token", ipa: "/ˈtoʊkən/", type: "n", meaning: "mã xác thực, token" },
      { word: "middleware", ipa: "/ˈmɪdəlwɛr/", type: "n", meaning: "lớp xử lý trung gian" },
      { word: "expire", ipa: "/ɪkˈspaɪər/", type: "v", meaning: "hết hạn" },
      { word: "reject", ipa: "/rɪˈdʒɛkt/", type: "v", meaning: "từ chối" },
      { word: "right away", ipa: "/raɪt əˈweɪ/", type: "adv", meaning: "ngay lập tức" },
      { word: "authenticate", ipa: "/ɔːˈθɛntɪkeɪt/", type: "v", meaning: "xác thực (danh tính)" },
      { word: "validate", ipa: "/ˈvælɪdeɪt/", type: "v", meaning: "kiểm tra tính hợp lệ" },
      { word: "stock", ipa: "/stɑːk/", type: "n", meaning: "hàng tồn kho" },
      { word: "transaction", ipa: "/trænˈzækʃən/", type: "n", meaning: "giao dịch (trong cơ sở dữ liệu)" },
      { word: "roll back", ipa: "/roʊl bæk/", type: "phrasal verb", meaning: "hoàn tác, quay lui" },
      { word: "end up with", ipa: "/ɛnd ʌp wɪð/", type: "phrasal verb", meaning: "rốt cuộc lại có (điều không mong muốn)" },
      { word: "response", ipa: "/rɪˈspɑːns/", type: "n", meaning: "phản hồi (từ máy chủ)" },
      { word: "round trip", ipa: "/raʊnd trɪp/", type: "n", meaning: "một vòng đi và về (của request)" }
    ],
    grammar: [
      {
        sentence: "This morning, Mai asked me what exactly happens when a customer clicks the 'Place Order' button.",
        explain: "Câu hỏi gián tiếp <b>ask + O + what + V</b>: khi <b>what</b> làm chủ ngữ thì giữ nguyên trật tự (<b>what happens</b>). Mệnh đề thời gian <b>when + hiện tại đơn</b>."
      },
      {
        sentence: "First, a POST request is sent from the browser to our API gateway, together with the order details in JSON.",
        explain: "Từ chỉ trình tự <b>First</b> mở đầu chuỗi bước. Bị động <b>is sent from A to B</b> = được gửi từ A tới B. <b>together with</b> = kèm theo."
      },
      {
        sentence: "Then the user's token is checked by the auth middleware to make sure they are logged in.",
        explain: "Từ nối trình tự <b>Then</b>. Bị động có tác nhân <b>is checked by</b>. <b>to make sure (that) + mệnh đề</b> chỉ mục đích. <b>be logged in</b> = đã đăng nhập."
      },
      {
        sentence: "If the token is missing or has expired, the request is rejected right away with a 401 error.",
        explain: "Câu điều kiện loại 0 (<b>If + hiện tại, hiện tại</b>) mô tả quy tắc luôn đúng. <b>has expired</b> (hiện tại hoàn thành) = đã hết hạn. Bị động <b>is rejected</b>."
      },
      {
        sentence: "Once the user is authenticated, the request body is validated, so wrong data never reaches the database.",
        explain: "<b>Once + mệnh đề</b> = một khi/ngay khi (bước trước xong thì bước sau mới diễn ra). Hai câu bị động <b>is authenticated</b>, <b>is validated</b>. <b>so</b> chỉ kết quả."
      },
      {
        sentence: "After that, the order service checks the stock and saves the new order inside a transaction.",
        explain: "Từ nối trình tự <b>After that</b>. Ở đây dùng <b>chủ động</b> vì muốn nhấn mạnh service nào làm việc đó. Hai động từ song song <b>checks ... and saves</b>."
      },
      {
        sentence: "If any step fails, the whole transaction is rolled back, so we never end up with half an order.",
        explain: "Bị động với phrasal verb: <b>is rolled back</b>. <b>end up with + N</b> = rốt cuộc lại có. Lưu ý trật tự <b>half an order</b> (không nói <b>a half order</b>)."
      },
      {
        sentence: "Finally, a response with status 201 and the order ID is returned to the frontend.",
        explain: "<b>Finally</b> kết thúc chuỗi trình tự. Chủ ngữ chính là <b>a response</b> (số ít) nên dùng <b>is returned</b>. <b>be returned to</b> = được trả về cho."
      },
      {
        sentence: "At the same time, a confirmation email is put in the queue and sent a few seconds later.",
        explain: "<b>At the same time</b> = đồng thời. Bị động rút gọn: <b>is put ... and (is) sent</b> – không cần lặp lại <b>is</b>. <b>put</b> có V3 giống nguyên mẫu."
      },
      {
        sentence: "The whole round trip usually takes less than 300 milliseconds, which Mai found surprisingly fast.",
        explain: "<b>take + thời gian</b> = mất bao lâu. Mệnh đề quan hệ <b>, which...</b> bổ sung ý cho cả mệnh đề trước. <b>find + O + adj</b> = thấy cái gì thế nào."
      }
    ],
    speaking: [
      {
        cues: "click / button / what happens",
        question: "What happens in your app when a user clicks an important button, like 'Buy' or 'Submit'?",
        vi: "Điều gì xảy ra trong ứng dụng của bạn khi người dùng bấm một nút quan trọng như 'Mua' hay 'Gửi'?",
        hint: "Dùng chuỗi <b>First, ... is sent to...; then ... is checked by...; finally, ... is returned to...</b>"
      },
      {
        cues: "users / authenticated / how",
        question: "How are users authenticated in the systems you have worked on?",
        vi: "Người dùng được xác thực như thế nào trong các hệ thống bạn từng làm?",
        hint: "Dùng <b>... is checked by ... to make sure...</b>"
      },
      {
        cues: "request / rejected / when",
        question: "In what situations is a request rejected by your API?",
        vi: "Trong những trường hợp nào một request bị API của bạn từ chối?",
        hint: "Dùng điều kiện loại 0 <b>If ..., the request is rejected with...</b>"
      },
      {
        cues: "validate / data / why",
        question: "Why is it important to validate data before it reaches the database?",
        vi: "Tại sao cần kiểm tra tính hợp lệ của dữ liệu trước khi nó tới cơ sở dữ liệu?",
        hint: "Dùng <b>Once ... is validated, ...</b> và <b>so + kết quả</b>"
      },
      {
        cues: "step fails / middle / what happens",
        question: "What happens in your system if something fails in the middle of a process?",
        vi: "Điều gì xảy ra trong hệ thống của bạn nếu có lỗi giữa chừng một quy trình?",
        hint: "Dùng <b>If any step fails, ... is rolled back, so we never end up with...</b>"
      },
      {
        cues: "response / returned / contain",
        question: "What information is usually returned to the client after a successful request?",
        vi: "Thông tin gì thường được trả về cho client sau một request thành công?",
        hint: "Dùng <b>Finally, a response with ... is returned to...</b>"
      },
      {
        cues: "how fast / API / round trip",
        question: "How fast are your API responses, and how do you keep them fast?",
        vi: "API của bạn phản hồi nhanh cỡ nào, và bạn giữ cho chúng nhanh bằng cách nào?",
        hint: "Dùng <b>The whole round trip usually takes...</b> và <b>... is handled by ...</b>"
      }
    ]
  },
  {
    date: "2027-02-03",
    topic: "Cơ sở dữ liệu & luồng dữ liệu (Explaining the Database and Data Flow)",
    sentences: [
      {
        en: "Sarah wanted to add a wishlist feature, so I walked her through how our data is organized.",
        ipa: "/ˈsɛrə ˈwɑːntɪd tu æd ə ˈwɪʃlɪst ˈfiːtʃər, soʊ aɪ wɔːkt hɜːr θru haʊ ˈaʊər ˈdeɪtə ɪz ˈɔːrɡənaɪzd/",
        vi: "Sarah muốn thêm tính năng danh sách yêu thích, nên tôi hướng dẫn chị ấy từng bước xem dữ liệu của chúng tôi được tổ chức thế nào."
      },
      {
        en: "Our main tables are users, products, and orders, and they are linked to each other by foreign keys.",
        ipa: "/ˈaʊər meɪn ˈteɪbəlz ɑːr ˈjuzərz, ˈprɑːdʌkts, ənd ˈɔːrdərz, ənd ðeɪ ɑːr lɪŋkt tu iːtʃ ˈʌðər baɪ ˈfɔːrən kiːz/",
        vi: "Các bảng chính của chúng tôi là users, products và orders, và chúng được liên kết với nhau bằng khóa ngoại."
      },
      {
        en: "One user can have many orders, but each order belongs to exactly one user.",
        ipa: "/wʌn ˈjuzər kæn hæv ˈmɛni ˈɔːrdərz, bʌt iːtʃ ˈɔːrdər bɪˈlɔːŋz tu ɪɡˈzæktli wʌn ˈjuzər/",
        vi: "Một người dùng có thể có nhiều đơn hàng, nhưng mỗi đơn hàng chỉ thuộc về đúng một người dùng."
      },
      {
        en: "Because an order can contain many products, the items are kept in a separate table called order_items.",
        ipa: "/bɪˈkɔːz ən ˈɔːrdər kæn kənˈteɪn ˈmɛni ˈprɑːdʌkts, ði ˈaɪtəmz ɑːr kɛpt ɪn ə ˈsɛpərət ˈteɪbəl kɔːld ˈɔːrdər ˈaɪtəmz/",
        vi: "Vì một đơn hàng có thể chứa nhiều sản phẩm, các món hàng được lưu trong một bảng riêng tên là order_items."
      },
      {
        en: "For the wishlist, a new table would be created to connect users with the products they like.",
        ipa: "/fɔːr ðə ˈwɪʃlɪst, ə nu ˈteɪbəl wʊd bi kriˈeɪtɪd tu kəˈnɛkt ˈjuzərz wɪð ðə ˈprɑːdʌkts ðeɪ laɪk/",
        vi: "Với danh sách yêu thích, chúng tôi sẽ tạo một bảng mới để nối người dùng với những sản phẩm họ thích."
      },
      {
        en: "When a product page is opened, the data is first looked up in the Redis cache.",
        ipa: "/wɛn ə ˈprɑːdʌkt peɪdʒ ɪz ˈoʊpənd, ðə ˈdeɪtə ɪz fɜːrst lʊkt ʌp ɪn ðə ˈrɛdɪs kæʃ/",
        vi: "Khi một trang sản phẩm được mở, dữ liệu trước tiên sẽ được tìm trong cache Redis."
      },
      {
        en: "If it isn't there, a query is run against PostgreSQL, and the result is cached for ten minutes.",
        ipa: "/ɪf ɪt ˈɪzənt ðɛr, ə ˈkwɪri ɪz rʌn əˈɡɛnst ˈpoʊstɡrɛs ˌkjuːˈɛl, ənd ðə rɪˈzʌlt ɪz kæʃt fɔːr tɛn ˈmɪnɪts/",
        vi: "Nếu không có ở đó, một câu truy vấn sẽ được chạy trên PostgreSQL, và kết quả được lưu vào cache trong mười phút."
      },
      {
        en: "Whenever a price is updated, the old cache entry is cleared so that customers never see outdated prices.",
        ipa: "/wɛnˈɛvər ə praɪs ɪz ˌʌpˈdeɪtɪd, ði oʊld kæʃ ˈɛntri ɪz klɪrd soʊ ðæt ˈkʌstəmərz ˈnɛvər siː ˌaʊtˈdeɪtɪd ˈpraɪsɪz/",
        vi: "Mỗi khi giá được cập nhật, mục cache cũ sẽ bị xóa để khách hàng không bao giờ thấy giá đã cũ."
      },
      {
        en: "Last month, the search page was slow because a column hadn't been indexed, but adding an index fixed it.",
        ipa: "/læst mʌnθ, ðə sɜːrtʃ peɪdʒ wəz sloʊ bɪˈkɔːz ə ˈkɑːləm ˈhædənt bɪn ˈɪndɛkst, bʌt ˈædɪŋ ən ˈɪndɛks fɪkst ɪt/",
        vi: "Tháng trước, trang tìm kiếm bị chậm vì một cột chưa được đánh index, nhưng thêm index vào là khắc phục được."
      },
      {
        en: "The database is backed up every night, so we can restore the data if something goes wrong.",
        ipa: "/ðə ˈdeɪtəbeɪs ɪz bækt ʌp ˈɛvri naɪt, soʊ wi kæn rɪˈstɔːr ðə ˈdeɪtə ɪf ˈsʌmθɪŋ ɡoʊz rɔːŋ/",
        vi: "Cơ sở dữ liệu được sao lưu mỗi đêm, nên chúng tôi có thể khôi phục dữ liệu nếu có sự cố."
      }
    ],
    vocabulary: [
      { word: "walk someone through", ipa: "/wɔːk ˈsʌmwʌn θru/", type: "phrasal verb", meaning: "hướng dẫn/giải thích cho ai từng bước" },
      { word: "table", ipa: "/ˈteɪbəl/", type: "n", meaning: "bảng (trong cơ sở dữ liệu)" },
      { word: "be linked to", ipa: "/bi lɪŋkt tu/", type: "phrase", meaning: "được liên kết với" },
      { word: "foreign key", ipa: "/ˈfɔːrən kiː/", type: "n", meaning: "khóa ngoại" },
      { word: "belong to", ipa: "/bɪˈlɔːŋ tu/", type: "phrasal verb", meaning: "thuộc về" },
      { word: "separate", ipa: "/ˈsɛpərət/", type: "adj", meaning: "riêng, tách biệt" },
      { word: "look up", ipa: "/lʊk ʌp/", type: "phrasal verb", meaning: "tra cứu, tìm kiếm" },
      { word: "query", ipa: "/ˈkwɪri/", type: "n", meaning: "câu truy vấn" },
      { word: "run a query against", ipa: "/rʌn ə ˈkwɪri əˈɡɛnst/", type: "phrase", meaning: "chạy truy vấn trên (cơ sở dữ liệu nào)" },
      { word: "cache", ipa: "/kæʃ/", type: "v", meaning: "lưu vào bộ nhớ đệm" },
      { word: "outdated", ipa: "/ˌaʊtˈdeɪtɪd/", type: "adj", meaning: "lỗi thời, đã cũ" },
      { word: "column", ipa: "/ˈkɑːləm/", type: "n", meaning: "cột" },
      { word: "index", ipa: "/ˈɪndɛks/", type: "n/v", meaning: "chỉ mục; đánh chỉ mục" },
      { word: "back up", ipa: "/bæk ʌp/", type: "phrasal verb", meaning: "sao lưu" },
      { word: "restore", ipa: "/rɪˈstɔːr/", type: "v", meaning: "khôi phục" }
    ],
    grammar: [
      {
        sentence: "Sarah wanted to add a wishlist feature, so I walked her through how our data is organized.",
        explain: "<b>walk + O + through + N</b> = giải thích cho ai từng bước. Mệnh đề <b>how + S + bị động</b> (<b>how our data is organized</b>) làm tân ngữ. <b>so</b> chỉ kết quả."
      },
      {
        sentence: "Our main tables are users, products, and orders, and they are linked to each other by foreign keys.",
        explain: "Bị động <b>are linked to ... by ...</b>: <b>to</b> chỉ đối tượng được nối, <b>by</b> chỉ phương tiện. Liệt kê ba danh từ với dấu phẩy và <b>and</b>."
      },
      {
        sentence: "One user can have many orders, but each order belongs to exactly one user.",
        explain: "Mẫu câu mô tả quan hệ một-nhiều: <b>One A can have many B, but each B belongs to one A</b>. <b>belong to</b> không dùng ở dạng tiếp diễn."
      },
      {
        sentence: "Because an order can contain many products, the items are kept in a separate table called order_items.",
        explain: "<b>Because + mệnh đề</b> đứng đầu câu chỉ lý do. Bị động <b>are kept in</b>. <b>called + tên</b> là mệnh đề quan hệ rút gọn bị động (= <b>which is called</b>)."
      },
      {
        sentence: "For the wishlist, a new table would be created to connect users with the products they like.",
        explain: "Bị động với động từ khuyết thiếu: <b>would be + V3</b> – nói về thiết kế dự kiến (chưa làm). <b>connect A with B</b>. <b>the products (that) they like</b> lược bỏ đại từ quan hệ."
      },
      {
        sentence: "When a product page is opened, the data is first looked up in the Redis cache.",
        explain: "Hai mệnh đề bị động: <b>is opened</b>, <b>is looked up</b>. Trạng từ trình tự <b>first</b> đặt giữa <b>is</b> và V3."
      },
      {
        sentence: "If it isn't there, a query is run against PostgreSQL, and the result is cached for ten minutes.",
        explain: "Điều kiện loại 0 mô tả luồng xử lý. Bị động <b>is run</b> (V3 của <b>run</b> là <b>run</b>) và <b>is cached</b>. <b>for + khoảng thời gian</b>."
      },
      {
        sentence: "Whenever a price is updated, the old cache entry is cleared so that customers never see outdated prices.",
        explain: "<b>Whenever</b> = bất cứ khi nào. Bị động <b>is updated</b>, <b>is cleared</b>. <b>so that + S + V</b> chỉ mục đích."
      },
      {
        sentence: "Last month, the search page was slow because a column hadn't been indexed, but adding an index fixed it.",
        explain: "<b>Quá khứ hoàn thành bị động</b> <b>hadn't been + V3</b>: việc chưa được làm trước một thời điểm trong quá khứ. <b>V-ing</b> làm chủ ngữ (<b>adding an index</b>)."
      },
      {
        sentence: "The database is backed up every night, so we can restore the data if something goes wrong.",
        explain: "Bị động hiện tại đơn <b>is backed up</b> cho việc lặp lại định kỳ (<b>every night</b>). <b>go wrong</b> = gặp sự cố, trục trặc."
      }
    ],
    speaking: [
      {
        cues: "main tables / your project / linked",
        question: "What are the main tables in your project's database, and how are they linked?",
        vi: "Cơ sở dữ liệu trong dự án của bạn có những bảng chính nào, và chúng liên kết với nhau ra sao?",
        hint: "Dùng <b>Our main tables are..., and they are linked to each other by...</b>"
      },
      {
        cues: "one-to-many / relationship / example",
        question: "Can you give an example of a one-to-many relationship in a database you know?",
        vi: "Bạn có thể cho ví dụ về một quan hệ một-nhiều trong cơ sở dữ liệu bạn biết không?",
        hint: "Dùng <b>One ... can have many ..., but each ... belongs to...</b>"
      },
      {
        cues: "new feature / database / change",
        question: "If you had to add a new feature, how would you change the database?",
        vi: "Nếu phải thêm một tính năng mới, bạn sẽ thay đổi cơ sở dữ liệu thế nào?",
        hint: "Dùng bị động với khuyết thiếu <b>a new table/column would be created to + V</b>"
      },
      {
        cues: "cache / data / looked up",
        question: "Do you use caching in your project? How does it work?",
        vi: "Dự án của bạn có dùng cache không? Nó hoạt động thế nào?",
        hint: "Dùng <b>The data is first looked up in...; if it isn't there, ... is run against...</b>"
      },
      {
        cues: "outdated data / avoid / cache",
        question: "How do you make sure users don't see outdated data from the cache?",
        vi: "Bạn làm thế nào để người dùng không thấy dữ liệu cũ từ cache?",
        hint: "Dùng <b>Whenever ... is updated, ... is cleared so that...</b>"
      },
      {
        cues: "slow query / cause / fix",
        question: "Have you ever had to fix a slow page or a slow query? What was the cause?",
        vi: "Bạn đã bao giờ phải sửa một trang hay một câu truy vấn chậm chưa? Nguyên nhân là gì?",
        hint: "Dùng quá khứ hoàn thành bị động <b>... was slow because ... hadn't been + V3</b>"
      },
      {
        cues: "backup / how often / restore",
        question: "How often is your data backed up, and have you ever had to restore it?",
        vi: "Dữ liệu của bạn được sao lưu bao lâu một lần, và bạn đã bao giờ phải khôi phục nó chưa?",
        hint: "Dùng <b>... is backed up every..., so we can...</b>"
      }
    ]
  },
  {
    date: "2027-02-04",
    topic: "Giải thích code khi pair programming (Code Walkthrough and Pair Programming)",
    sentences: [
      {
        en: "This afternoon, I paired with Tom on a bug in the checkout flow over a video call.",
        ipa: "/ðɪs ˌæftərˈnuːn, aɪ pɛrd wɪð tɑːm ɑːn ə bʌɡ ɪn ðə ˈtʃɛkaʊt floʊ ˈoʊvər ə ˈvɪdioʊ kɔːl/",
        vi: "Chiều nay, tôi ngồi code cặp với Tom qua cuộc gọi video để xử lý một lỗi trong luồng thanh toán."
      },
      {
        en: "I shared my screen and said, 'Let me walk you through what this function does.'",
        ipa: "/aɪ ʃɛrd maɪ skriːn ənd sɛd, lɛt mi wɔːk ju θru wʌt ðɪs ˈfʌŋkʃən dʌz/",
        vi: "Tôi chia sẻ màn hình và nói: 'Để tôi giải thích từng bước xem hàm này làm gì nhé.'"
      },
      {
        en: "The function takes a cart object, calculates the total price, and returns it as a number.",
        ipa: "/ðə ˈfʌŋkʃən teɪks ə kɑːrt ˈɑːbdʒɛkt, ˈkælkjəleɪts ðə ˈtoʊtəl praɪs, ənd rɪˈtɜːrnz ɪt æz ə ˈnʌmbər/",
        vi: "Hàm này nhận vào một object giỏ hàng, tính tổng tiền, rồi trả kết quả về dưới dạng số."
      },
      {
        en: "It is called every time an item is added or removed, so it has to be fast.",
        ipa: "/ɪt ɪz kɔːld ˈɛvri taɪm ən ˈaɪtəm ɪz ˈædɪd ɔːr rɪˈmuːvd, soʊ ɪt hæz tu bi fæst/",
        vi: "Nó được gọi mỗi khi có món hàng được thêm vào hoặc bỏ ra, nên nó phải chạy nhanh."
      },
      {
        en: "Tom noticed that the discount was applied twice when a coupon code was entered.",
        ipa: "/tɑːm ˈnoʊtɪst ðæt ðə ˈdɪskaʊnt wəz əˈplaɪd twaɪs wɛn ə ˈkuːpɑːn koʊd wəz ˈɛntərd/",
        vi: "Tom phát hiện ra rằng khoản giảm giá bị áp dụng hai lần khi nhập mã giảm giá."
      },
      {
        en: "We added a few console logs to see which values were being passed into the function.",
        ipa: "/wi ˈædɪd ə fju ˈkɑːnsoʊl lɔːɡz tu siː wɪtʃ ˈvæljuz wɜːr ˈbiːɪŋ pæst ˈɪntu ðə ˈfʌŋkʃən/",
        vi: "Chúng tôi thêm vài dòng console log để xem những giá trị nào đang được truyền vào hàm."
      },
      {
        en: "Once the bug was found, Tom suggested renaming the variable 'x' to 'discountRate' to make the code easier to read.",
        ipa: "/wʌns ðə bʌɡ wəz faʊnd, tɑːm səɡˈdʒɛstɪd riˈneɪmɪŋ ðə ˈvɛriəbəl ɛks tu ˈdɪskaʊnt reɪt tu meɪk ðə koʊd ˈiːziər tu riːd/",
        vi: "Khi đã tìm ra lỗi, Tom gợi ý đổi tên biến 'x' thành 'discountRate' cho code dễ đọc hơn."
      },
      {
        en: "I also proposed moving the discount logic into a separate function, which can be tested on its own.",
        ipa: "/aɪ ˈɔːlsoʊ prəˈpoʊzd ˈmuːvɪŋ ðə ˈdɪskaʊnt ˈlɑːdʒɪk ˈɪntu ə ˈsɛpərət ˈfʌŋkʃən, wɪtʃ kæn bi ˈtɛstɪd ɑːn ɪts oʊn/",
        vi: "Tôi cũng đề xuất tách phần logic giảm giá ra một hàm riêng, để có thể kiểm thử nó một cách độc lập."
      },
      {
        en: "Whenever I wasn't sure about his idea, I asked, 'What happens if the cart is empty?' instead of just saying no.",
        ipa: "/wɛnˈɛvər aɪ ˈwʌzənt ʃʊr əˈbaʊt hɪz aɪˈdiə, aɪ æskt, wʌt ˈhæpənz ɪf ðə kɑːrt ɪz ˈɛmpti, ɪnˈstɛd ʌv dʒʌst ˈseɪɪŋ noʊ/",
        vi: "Mỗi khi không chắc về ý tưởng của anh ấy, tôi hỏi 'Nếu giỏ hàng trống thì sao?' thay vì chỉ nói không."
      },
      {
        en: "By the end of the session, the fix had been reviewed, and a unit test had been written for the edge case.",
        ipa: "/baɪ ði ɛnd ʌv ðə ˈsɛʃən, ðə fɪks hæd bɪn rɪˈvjuːd, ənd ə ˈjuːnɪt tɛst hæd bɪn ˈrɪtən fɔːr ði ɛdʒ keɪs/",
        vi: "Đến cuối buổi, bản sửa lỗi đã được review, và một unit test đã được viết cho trường hợp biên đó."
      }
    ],
    vocabulary: [
      { word: "pair with someone", ipa: "/pɛr wɪð ˈsʌmwʌn/", type: "phrase", meaning: "lập trình cặp với ai" },
      { word: "checkout flow", ipa: "/ˈtʃɛkaʊt floʊ/", type: "n", meaning: "luồng thanh toán" },
      { word: "share my screen", ipa: "/ʃɛr maɪ skriːn/", type: "phrase", meaning: "chia sẻ màn hình" },
      { word: "function", ipa: "/ˈfʌŋkʃən/", type: "n", meaning: "hàm" },
      { word: "take (an argument)", ipa: "/teɪk ən ˈɑːrɡjəmənt/", type: "v", meaning: "nhận vào (tham số)" },
      { word: "return", ipa: "/rɪˈtɜːrn/", type: "v", meaning: "trả về" },
      { word: "call (a function)", ipa: "/kɔːl ə ˈfʌŋkʃən/", type: "v", meaning: "gọi (hàm)" },
      { word: "apply", ipa: "/əˈplaɪ/", type: "v", meaning: "áp dụng" },
      { word: "coupon code", ipa: "/ˈkuːpɑːn koʊd/", type: "n", meaning: "mã giảm giá" },
      { word: "pass into", ipa: "/pæs ˈɪntu/", type: "phrasal verb", meaning: "truyền vào (hàm)" },
      { word: "variable", ipa: "/ˈvɛriəbəl/", type: "n", meaning: "biến" },
      { word: "rename", ipa: "/riˈneɪm/", type: "v", meaning: "đổi tên" },
      { word: "on its own", ipa: "/ɑːn ɪts oʊn/", type: "phrase", meaning: "một cách độc lập, riêng lẻ" },
      { word: "unit test", ipa: "/ˈjuːnɪt tɛst/", type: "n", meaning: "kiểm thử đơn vị" },
      { word: "edge case", ipa: "/ɛdʒ keɪs/", type: "n", meaning: "trường hợp biên, trường hợp đặc biệt" }
    ],
    grammar: [
      {
        sentence: "This afternoon, I paired with Tom on a bug in the checkout flow over a video call.",
        explain: "<b>pair with + người + on + việc</b> = làm cặp với ai về việc gì. Giới từ <b>over</b> + phương tiện liên lạc (<b>over a video call / over the phone</b>)."
      },
      {
        sentence: "I shared my screen and said, 'Let me walk you through what this function does.'",
        explain: "<b>Let me + V</b> = để tôi làm gì (đề nghị chủ động). <b>walk + O + through + mệnh đề what</b>. Mệnh đề <b>what this function does</b> giữ trật tự câu khẳng định."
      },
      {
        sentence: "The function takes a cart object, calculates the total price, and returns it as a number.",
        explain: "Mẫu câu kinh điển khi giải thích code: <b>This function takes..., does..., and returns...</b> với ba động từ song song ở hiện tại đơn. <b>as + N</b> = dưới dạng."
      },
      {
        sentence: "It is called every time an item is added or removed, so it has to be fast.",
        explain: "Bị động <b>is called</b> (hàm được gọi). <b>every time + mệnh đề</b> = mỗi khi. <b>is added or removed</b> – hai V3 dùng chung <b>is</b>. <b>has to</b> = phải."
      },
      {
        sentence: "Tom noticed that the discount was applied twice when a coupon code was entered.",
        explain: "<b>Bị động quá khứ đơn</b> <b>was + V3</b> (<b>was applied</b>, <b>was entered</b>) để mô tả lỗi đã xảy ra. <b>notice that + mệnh đề</b>."
      },
      {
        sentence: "We added a few console logs to see which values were being passed into the function.",
        explain: "<b>Bị động quá khứ tiếp diễn</b> <b>were being + V3</b>: việc đang được thực hiện lúc đó. Câu hỏi gián tiếp <b>which + N + V</b> sau <b>see</b>."
      },
      {
        sentence: "Once the bug was found, Tom suggested renaming the variable 'x' to 'discountRate' to make the code easier to read.",
        explain: "<b>Once + bị động quá khứ</b>. <b>suggest + V-ing</b> (không dùng <b>suggest to V</b>). <b>rename A to B</b>. <b>make + O + adj + to V</b>."
      },
      {
        sentence: "I also proposed moving the discount logic into a separate function, which can be tested on its own.",
        explain: "<b>propose + V-ing</b> = đề xuất làm gì. Mệnh đề quan hệ với bị động khuyết thiếu <b>which can be + V3</b>. <b>on its own</b> = độc lập."
      },
      {
        sentence: "Whenever I wasn't sure about his idea, I asked, 'What happens if the cart is empty?' instead of just saying no.",
        explain: "<b>instead of + V-ing</b> = thay vì. Hỏi <b>What happens if...?</b> là cách phản biện nhẹ nhàng khi pair programming, thay vì phủ nhận thẳng."
      },
      {
        sentence: "By the end of the session, the fix had been reviewed, and a unit test had been written for the edge case.",
        explain: "<b>By + mốc thời gian quá khứ</b> đi với <b>quá khứ hoàn thành bị động</b> <b>had been + V3</b>: việc đã được hoàn tất trước mốc đó."
      }
    ],
    speaking: [
      {
        cues: "pair programming / experience / like",
        question: "Have you ever done pair programming? What did you like or dislike about it?",
        vi: "Bạn đã từng lập trình cặp chưa? Bạn thích hay không thích điều gì ở nó?",
        hint: "Dùng <b>I paired with ... on ... over...</b>"
      },
      {
        cues: "function / takes / returns",
        question: "Can you describe a function you wrote recently: what does it take and what does it return?",
        vi: "Bạn có thể mô tả một hàm bạn viết gần đây không: nó nhận vào gì và trả về gì?",
        hint: "Dùng <b>The function takes..., ..., and returns...</b>"
      },
      {
        cues: "when / function / called",
        question: "When is that function called, and why does that matter?",
        vi: "Hàm đó được gọi khi nào, và tại sao điều đó quan trọng?",
        hint: "Dùng <b>It is called every time ... is + V3, so...</b>"
      },
      {
        cues: "find a bug / together / steps",
        question: "How do you usually find a bug when you work on it together with someone?",
        vi: "Bạn thường tìm lỗi như thế nào khi cùng làm với người khác?",
        hint: "Dùng <b>We added ... to see which ... were being + V3</b>"
      },
      {
        cues: "naming / variables / readable",
        question: "Why is good naming important, and what naming rules does your team follow?",
        vi: "Tại sao đặt tên tốt lại quan trọng, và nhóm bạn tuân theo quy tắc đặt tên nào?",
        hint: "Dùng <b>suggest + V-ing ... to make the code easier to read</b>"
      },
      {
        cues: "refactor / separate function / test",
        question: "When do you decide to move some code into a separate function?",
        vi: "Khi nào bạn quyết định tách một đoạn code ra thành hàm riêng?",
        hint: "Dùng <b>I propose + V-ing ... into..., which can be + V3</b>"
      },
      {
        cues: "disagree / partner's idea / politely",
        question: "How do you respond when you don't agree with your partner's idea during pair programming?",
        vi: "Bạn phản hồi thế nào khi không đồng ý với ý tưởng của bạn cặp trong lúc pair programming?",
        hint: "Dùng <b>Instead of + V-ing, I ask, 'What happens if...?'</b>"
      }
    ]
  },
  {
    date: "2027-02-05",
    topic: "Giải thích kỹ thuật cho người không chuyên (Explaining Tech to Non-Technical People)",
    sentences: [
      {
        en: "On Friday, someone from the marketing team asked me why the website had gone down for twenty minutes the night before.",
        ipa: "/ɑːn ˈfraɪdeɪ, ˈsʌmwʌn frʌm ðə ˈmɑːrkɪtɪŋ tiːm æskt mi waɪ ðə ˈwɛbsaɪt hæd ɡɔːn daʊn fɔːr ˈtwɛnti ˈmɪnɪts ðə naɪt bɪˈfɔːr/",
        vi: "Hôm thứ Sáu, một chị bên nhóm marketing hỏi tôi tại sao tối hôm trước website bị sập hai mươi phút."
      },
      {
        en: "I knew that words like 'database connection pool' would only confuse her, so I avoided jargon.",
        ipa: "/aɪ nuː ðæt wɜːrdz laɪk ˈdeɪtəbeɪs kəˈnɛkʃən puːl wʊd ˈoʊnli kənˈfjuːz hɜːr, soʊ aɪ əˈvɔɪdɪd ˈdʒɑːrɡən/",
        vi: "Tôi biết những từ như 'database connection pool' chỉ khiến chị ấy rối thêm, nên tôi tránh dùng thuật ngữ chuyên môn."
      },
      {
        en: "Instead, I used an analogy: our server is like a restaurant kitchen, and every request is an order from a customer.",
        ipa: "/ɪnˈstɛd, aɪ juzd ən əˈnælədʒi: ˈaʊər ˈsɜːrvər ɪz laɪk ə ˈrɛstərɑːnt ˈkɪtʃən, ənd ˈɛvri rɪˈkwɛst ɪz ən ˈɔːrdər frʌm ə ˈkʌstəmər/",
        vi: "Thay vào đó, tôi dùng một phép so sánh: máy chủ của chúng tôi giống như bếp nhà hàng, và mỗi request là một món khách gọi."
      },
      {
        en: "That evening, a big promotion was launched, and the kitchen was flooded with far more orders than usual.",
        ipa: "/ðæt ˈiːvnɪŋ, ə bɪɡ prəˈmoʊʃən wəz lɔːntʃt, ənd ðə ˈkɪtʃən wəz ˈflʌdɪd wɪð fɑːr mɔːr ˈɔːrdərz ðæn ˈjuʒuəl/",
        vi: "Tối hôm đó, một chương trình khuyến mãi lớn được tung ra, và căn bếp bị ngập trong lượng món gọi nhiều hơn hẳn bình thường."
      },
      {
        en: "Because there weren't enough cooks, many orders were left waiting, and some customers simply gave up.",
        ipa: "/bɪˈkɔːz ðɛr ˈwɜːrənt ɪˈnʌf kʊks, ˈmɛni ˈɔːrdərz wɜːr lɛft ˈweɪtɪŋ, ənd sʌm ˈkʌstəmərz ˈsɪmpli ɡeɪv ʌp/",
        vi: "Vì không đủ đầu bếp, nhiều món bị bỏ chờ, và một số khách đành bỏ đi."
      },
      {
        en: "In plain English, the system was overloaded, so it couldn't respond to new visitors.",
        ipa: "/ɪn pleɪn ˈɪŋɡlɪʃ, ðə ˈsɪstəm wəz ˌoʊvərˈloʊdɪd, soʊ ɪt ˈkʊdənt rɪˈspɑːnd tu nu ˈvɪzɪtərz/",
        vi: "Nói một cách đơn giản, hệ thống bị quá tải, nên không thể phản hồi những người truy cập mới."
      },
      {
        en: "To fix it, more servers were added, which is like calling in extra cooks during the dinner rush.",
        ipa: "/tu fɪks ɪt, mɔːr ˈsɜːrvərz wɜːr ˈædɪd, wɪtʃ ɪz laɪk ˈkɔːlɪŋ ɪn ˈɛkstrə kʊks ˈdʊrɪŋ ðə ˈdɪnər rʌʃ/",
        vi: "Để khắc phục, chúng tôi đã thêm máy chủ, cũng giống như gọi thêm đầu bếp vào giờ cao điểm bữa tối."
      },
      {
        en: "I focused on the impact on customers rather than the technical details, because that is what she really cared about.",
        ipa: "/aɪ ˈfoʊkəst ɑːn ði ˈɪmpækt ɑːn ˈkʌstəmərz ˈræðər ðæn ðə ˈtɛknɪkəl ˈdiːteɪlz, bɪˈkɔːz ðæt ɪz wʌt ʃi ˈrɪli kɛrd əˈbaʊt/",
        vi: "Tôi tập trung vào ảnh hưởng tới khách hàng thay vì chi tiết kỹ thuật, vì đó mới là điều chị ấy thực sự quan tâm."
      },
      {
        en: "Every few minutes, I checked her understanding by asking, 'Does that make sense so far?'",
        ipa: "/ˈɛvri fju ˈmɪnɪts, aɪ tʃɛkt hɜːr ˌʌndərˈstændɪŋ baɪ ˈæskɪŋ, dʌz ðæt meɪk sɛns soʊ fɑːr/",
        vi: "Cứ vài phút, tôi lại kiểm tra xem chị ấy có theo kịp không bằng cách hỏi: 'Đến đây chị thấy có dễ hiểu không?'"
      },
      {
        en: "She said it was the first time a technical problem had been explained to her so clearly.",
        ipa: "/ʃi sɛd ɪt wəz ðə fɜːrst taɪm ə ˈtɛknɪkəl ˈprɑːbləm hæd bɪn ɪkˈspleɪnd tu hɜːr soʊ ˈklɪrli/",
        vi: "Chị ấy nói đây là lần đầu tiên có người giải thích một sự cố kỹ thuật cho chị rõ ràng đến vậy."
      }
    ],
    vocabulary: [
      { word: "go down", ipa: "/ɡoʊ daʊn/", type: "phrasal verb", meaning: "bị sập, ngừng hoạt động (hệ thống)" },
      { word: "confuse", ipa: "/kənˈfjuːz/", type: "v", meaning: "làm bối rối, gây khó hiểu" },
      { word: "jargon", ipa: "/ˈdʒɑːrɡən/", type: "n", meaning: "thuật ngữ chuyên môn (khó hiểu với người ngoài ngành)" },
      { word: "analogy", ipa: "/əˈnælədʒi/", type: "n", meaning: "phép so sánh, ví von" },
      { word: "promotion", ipa: "/prəˈmoʊʃən/", type: "n", meaning: "chương trình khuyến mãi" },
      { word: "launch", ipa: "/lɔːntʃ/", type: "v", meaning: "tung ra, ra mắt" },
      { word: "be flooded with", ipa: "/bi ˈflʌdɪd wɪð/", type: "phrase", meaning: "bị ngập trong, quá nhiều" },
      { word: "give up", ipa: "/ɡɪv ʌp/", type: "phrasal verb", meaning: "bỏ cuộc" },
      { word: "in plain English", ipa: "/ɪn pleɪn ˈɪŋɡlɪʃ/", type: "phrase", meaning: "nói một cách đơn giản, dễ hiểu" },
      { word: "overloaded", ipa: "/ˌoʊvərˈloʊdɪd/", type: "adj", meaning: "quá tải" },
      { word: "call in", ipa: "/kɔːl ɪn/", type: "phrasal verb", meaning: "gọi (ai) đến hỗ trợ" },
      { word: "rush", ipa: "/rʌʃ/", type: "n", meaning: "giờ cao điểm, lúc đông đúc" },
      { word: "impact", ipa: "/ˈɪmpækt/", type: "n", meaning: "ảnh hưởng, tác động" },
      { word: "rather than", ipa: "/ˈræðər ðæn/", type: "phrase", meaning: "thay vì, hơn là" },
      { word: "make sense", ipa: "/meɪk sɛns/", type: "phrase", meaning: "dễ hiểu, hợp lý" }
    ],
    grammar: [
      {
        sentence: "On Friday, someone from the marketing team asked me why the website had gone down for twenty minutes the night before.",
        explain: "Câu hỏi gián tiếp <b>ask + O + why + S + V</b> (không đảo ngữ). Lùi thì sang <b>quá khứ hoàn thành</b> <b>had gone down</b>; <b>the night before</b> thay cho <b>last night</b> trong câu tường thuật."
      },
      {
        sentence: "I knew that words like 'database connection pool' would only confuse her, so I avoided jargon.",
        explain: "<b>would</b> là dạng quá khứ của <b>will</b> trong mệnh đề sau <b>knew that</b>. <b>avoid + N/V-ing</b> = tránh. <b>jargon</b> là danh từ không đếm được."
      },
      {
        sentence: "Instead, I used an analogy: our server is like a restaurant kitchen, and every request is an order from a customer.",
        explain: "<b>Instead</b> đứng đầu câu = thay vào đó. Mẫu câu so sánh ví von <b>A is like B</b> – rất hữu ích khi giải thích cho người không chuyên."
      },
      {
        sentence: "That evening, a big promotion was launched, and the kitchen was flooded with far more orders than usual.",
        explain: "Bị động quá khứ <b>was launched</b>, <b>was flooded with</b>. <b>far more + N + than usual</b>: <b>far</b> nhấn mạnh so sánh hơn (nhiều hơn hẳn)."
      },
      {
        sentence: "Because there weren't enough cooks, many orders were left waiting, and some customers simply gave up.",
        explain: "<b>there weren't enough + N</b> = không có đủ. Bị động <b>be left + V-ing</b> = bị bỏ mặc trong trạng thái... <b>give up</b> (quá khứ <b>gave up</b>)."
      },
      {
        sentence: "In plain English, the system was overloaded, so it couldn't respond to new visitors.",
        explain: "<b>In plain English</b> = nói đơn giản thì – cụm chuyển từ ví von sang ý chính. <b>couldn't</b> = quá khứ của <b>can't</b>. <b>respond to + N</b>."
      },
      {
        sentence: "To fix it, more servers were added, which is like calling in extra cooks during the dinner rush.",
        explain: "Bị động <b>were added</b>. Mệnh đề quan hệ <b>, which is like + V-ing</b> nối lại phép so sánh với ý trước. <b>during + N</b>."
      },
      {
        sentence: "I focused on the impact on customers rather than the technical details, because that is what she really cared about.",
        explain: "<b>focus on A rather than B</b> = tập trung vào A thay vì B. Mệnh đề danh từ <b>what + S + V + giới từ</b> (<b>what she cared about</b>) – giới từ đứng cuối."
      },
      {
        sentence: "Every few minutes, I checked her understanding by asking, 'Does that make sense so far?'",
        explain: "<b>by + V-ing</b> = bằng cách. <b>Does that make sense so far?</b> là câu kiểm tra người nghe có theo kịp không, tự nhiên hơn <b>Do you understand?</b>"
      },
      {
        sentence: "She said it was the first time a technical problem had been explained to her so clearly.",
        explain: "<b>It was the first time + quá khứ hoàn thành</b>. Ở đây dùng bị động <b>had been explained to her</b>. <b>so + adv</b> = đến vậy."
      }
    ],
    speaking: [
      {
        cues: "non-technical person / explain / problem",
        question: "Have you ever had to explain a technical problem to someone who isn't technical? How did it go?",
        vi: "Bạn đã bao giờ phải giải thích một vấn đề kỹ thuật cho người không chuyên chưa? Mọi chuyện thế nào?",
        hint: "Dùng <b>... asked me why ... had + V3</b> và <b>so I avoided jargon</b>"
      },
      {
        cues: "jargon / avoid / why",
        question: "Why should developers avoid jargon when they talk to non-technical colleagues?",
        vi: "Tại sao lập trình viên nên tránh thuật ngữ chuyên môn khi nói chuyện với đồng nghiệp không chuyên?",
        hint: "Dùng <b>Words like ... would only confuse..., so...</b>"
      },
      {
        cues: "analogy / server or database / like",
        question: "What analogy would you use to explain what a server or a database does?",
        vi: "Bạn sẽ dùng phép so sánh nào để giải thích máy chủ hoặc cơ sở dữ liệu làm gì?",
        hint: "Dùng <b>A ... is like ..., and every ... is ...</b>"
      },
      {
        cues: "outage / plain English / describe",
        question: "How would you describe a website outage in plain English?",
        vi: "Bạn sẽ mô tả sự cố website bị sập bằng ngôn ngữ đơn giản như thế nào?",
        hint: "Dùng <b>In plain English, the system was..., so it couldn't...</b>"
      },
      {
        cues: "fix / added / which is like",
        question: "How was the problem fixed, and how would you explain the fix with an analogy?",
        vi: "Sự cố đã được khắc phục thế nào, và bạn sẽ giải thích cách khắc phục bằng phép so sánh ra sao?",
        hint: "Dùng bị động <b>... were added, which is like + V-ing...</b>"
      },
      {
        cues: "manager / incident / focus on",
        question: "When you report an incident to a non-technical manager, what do you focus on?",
        vi: "Khi báo cáo sự cố cho một quản lý không chuyên kỹ thuật, bạn tập trung vào điều gì?",
        hint: "Dùng <b>I focus on ... rather than ..., because...</b>"
      },
      {
        cues: "check / listener / following",
        question: "How do you check that your listener is following your explanation?",
        vi: "Bạn kiểm tra xem người nghe có theo kịp lời giải thích của mình bằng cách nào?",
        hint: "Dùng <b>I check their understanding by asking, '...?'</b>"
      },
      {
        cues: "explained clearly / remember / time",
        question: "Can you remember a time when something difficult was explained to you very clearly? What made it clear?",
        vi: "Bạn có nhớ lần nào một điều khó được giải thích cho bạn rất rõ ràng không? Điều gì làm nó dễ hiểu?",
        hint: "Dùng <b>It was the first time ... had been explained to me so clearly</b>"
      }
    ]
  },
  {
    date: "2027-02-06",
    topic: "Ôn tập tuần Dev 7: Từ vựng & Ngữ pháp (Dev Week 7 Review 1)",
    sentences: [
      {
        en: "This week, I practiced explaining our system at every level, from the overall architecture down to a single function.",
        ipa: "/ðɪs wiːk, aɪ ˈpræktɪst ɪkˈspleɪnɪŋ ˈaʊər ˈsɪstəm æt ˈɛvri ˈlɛvəl, frʌm ði ˌoʊvərˈɔːl ˈɑːrkɪtɛktʃər daʊn tu ə ˈsɪŋɡəl ˈfʌŋkʃən/",
        vi: "Tuần này, tôi luyện giải thích hệ thống của mình ở mọi cấp độ, từ kiến trúc tổng thể xuống tới một hàm đơn lẻ."
      },
      {
        en: "The most useful grammar point was the passive voice, because in tech the action often matters more than the person.",
        ipa: "/ðə moʊst ˈjusfəl ˈɡræmər pɔɪnt wəz ðə ˈpæsɪv vɔɪs, bɪˈkɔːz ɪn tɛk ði ˈækʃən ˈɔːfən ˈmætərz mɔːr ðæn ðə ˈpɜːrsən/",
        vi: "Điểm ngữ pháp hữu ích nhất là câu bị động, vì trong ngành công nghệ, hành động thường quan trọng hơn người thực hiện."
      },
      {
        en: "For example, I can now say, 'Our data is stored in PostgreSQL, and emails are handled by a message queue.'",
        ipa: "/fɔːr ɪɡˈzæmpəl, aɪ kæn naʊ seɪ, ˈaʊər ˈdeɪtə ɪz stɔːrd ɪn ˈpoʊstɡrɛs ˌkjuːˈɛl, ənd ˈiːmeɪlz ɑːr ˈhændəld baɪ ə ˈmɛsɪdʒ kjuː/",
        vi: "Ví dụ, giờ tôi có thể nói: 'Dữ liệu của chúng tôi được lưu trong PostgreSQL, còn email thì do một hàng đợi tin nhắn xử lý.'"
      },
      {
        en: "I also learned to describe how a system is split into parts and which part is responsible for what.",
        ipa: "/aɪ ˈɔːlsoʊ lɜːrnd tu dɪˈskraɪb haʊ ə ˈsɪstəm ɪz splɪt ˈɪntu pɑːrts ənd wɪtʃ pɑːrt ɪz rɪˈspɑːnsəbəl fɔːr wʌt/",
        vi: "Tôi cũng học cách mô tả một hệ thống được chia thành những phần nào và phần nào phụ trách việc gì."
      },
      {
        en: "When I walk someone through an API request, I use sequence words like 'first', 'then', 'once', and 'finally'.",
        ipa: "/wɛn aɪ wɔːk ˈsʌmwʌn θru ən ˌeɪpiˈaɪ rɪˈkwɛst, aɪ juz ˈsiːkwəns wɜːrdz laɪk fɜːrst, ðɛn, wʌns, ənd ˈfaɪnəli/",
        vi: "Khi giải thích từng bước một API request cho ai đó, tôi dùng các từ chỉ trình tự như 'first', 'then', 'once' và 'finally'."
      },
      {
        en: "I must remember that 'once' here means 'as soon as', as in 'Once the data is validated, it is saved.'",
        ipa: "/aɪ mʌst rɪˈmɛmbər ðæt wʌns hɪr minz æz suːn æz, æz ɪn wʌns ðə ˈdeɪtə ɪz ˈvælɪdeɪtɪd, ɪt ɪz seɪvd/",
        vi: "Tôi phải nhớ rằng 'once' ở đây nghĩa là 'ngay khi', như trong câu 'Một khi dữ liệu được kiểm tra hợp lệ, nó sẽ được lưu lại.'"
      },
      {
        en: "In the database lesson, I picked up terms such as 'foreign key', 'query', 'index', and 'back up'.",
        ipa: "/ɪn ðə ˈdeɪtəbeɪs ˈlɛsən, aɪ pɪkt ʌp tɜːrmz sʌtʃ æz ˈfɔːrən kiː, ˈkwɪri, ˈɪndɛks, ənd bæk ʌp/",
        vi: "Trong bài về cơ sở dữ liệu, tôi học được các thuật ngữ như 'foreign key', 'query', 'index' và 'back up'."
      },
      {
        en: "During pair programming, the pattern 'This function takes..., and returns...' helped me explain code step by step.",
        ipa: "/ˈdʊrɪŋ pɛr ˈproʊɡræmɪŋ, ðə ˈpætərn ðɪs ˈfʌŋkʃən teɪks, ənd rɪˈtɜːrnz, hɛlpt mi ɪkˈspleɪn koʊd stɛp baɪ stɛp/",
        vi: "Khi lập trình cặp, mẫu câu 'This function takes..., and returns...' giúp tôi giải thích code từng bước một."
      },
      {
        en: "The past perfect passive, as in 'the fix had been reviewed', is useful for saying what was done before a certain point.",
        ipa: "/ðə pæst ˈpɜːrfɪkt ˈpæsɪv, æz ɪn ðə fɪks hæd bɪn rɪˈvjuːd, ɪz ˈjusfəl fɔːr ˈseɪɪŋ wʌt wəz dʌn bɪˈfɔːr ə ˈsɜːrtən pɔɪnt/",
        vi: "Bị động quá khứ hoàn thành, như trong 'the fix had been reviewed', rất hữu ích để nói việc gì đã được làm xong trước một thời điểm nhất định."
      },
      {
        en: "Finally, I learned that a good analogy in plain English works much better than jargon with non-technical people.",
        ipa: "/ˈfaɪnəli, aɪ lɜːrnd ðæt ə ɡʊd əˈnælədʒi ɪn pleɪn ˈɪŋɡlɪʃ wɜːrks mʌtʃ ˈbɛtər ðæn ˈdʒɑːrɡən wɪð nɑːn ˈtɛknɪkəl ˈpiːpəl/",
        vi: "Cuối cùng, tôi nhận ra rằng một phép so sánh hay bằng ngôn ngữ đơn giản hiệu quả hơn nhiều so với thuật ngữ chuyên môn khi nói với người không chuyên."
      }
    ],
    vocabulary: [
      { word: "the big picture", ipa: "/ðə bɪɡ ˈpɪktʃər/", type: "phrase", meaning: "bức tranh tổng thể (Ngày 64)" },
      { word: "be split into", ipa: "/bi splɪt ˈɪntu/", type: "phrase", meaning: "được chia thành (Ngày 64)" },
      { word: "be responsible for", ipa: "/bi rɪˈspɑːnsəbəl fɔːr/", type: "phrase", meaning: "phụ trách (Ngày 64)" },
      { word: "handle", ipa: "/ˈhændəl/", type: "v", meaning: "xử lý (Ngày 64)" },
      { word: "deploy", ipa: "/dɪˈplɔɪ/", type: "v", meaning: "triển khai (Ngày 64)" },
      { word: "authenticate", ipa: "/ɔːˈθɛntɪkeɪt/", type: "v", meaning: "xác thực (Ngày 65)" },
      { word: "validate", ipa: "/ˈvælɪdeɪt/", type: "v", meaning: "kiểm tra tính hợp lệ (Ngày 65)" },
      { word: "roll back", ipa: "/roʊl bæk/", type: "phrasal verb", meaning: "hoàn tác (Ngày 65)" },
      { word: "foreign key", ipa: "/ˈfɔːrən kiː/", type: "n", meaning: "khóa ngoại (Ngày 66)" },
      { word: "query", ipa: "/ˈkwɪri/", type: "n", meaning: "câu truy vấn (Ngày 66)" },
      { word: "walk someone through", ipa: "/wɔːk ˈsʌmwʌn θru/", type: "phrasal verb", meaning: "giải thích cho ai từng bước (Ngày 66)" },
      { word: "pass into", ipa: "/pæs ˈɪntu/", type: "phrasal verb", meaning: "truyền vào (hàm) (Ngày 67)" },
      { word: "edge case", ipa: "/ɛdʒ keɪs/", type: "n", meaning: "trường hợp biên (Ngày 67)" },
      { word: "analogy", ipa: "/əˈnælədʒi/", type: "n", meaning: "phép so sánh, ví von (Ngày 68)" },
      { word: "in plain English", ipa: "/ɪn pleɪn ˈɪŋɡlɪʃ/", type: "phrase", meaning: "nói một cách đơn giản (Ngày 68)" }
    ],
    grammar: [
      {
        sentence: "This week, I practiced explaining our system at every level, from the overall architecture down to a single function.",
        explain: "<b>practice + V-ing</b> = luyện làm gì. Cụm <b>from A down to B</b> = từ A (lớn) xuống tới B (nhỏ). Ôn chủ đề Ngày 64 và Ngày 67."
      },
      {
        sentence: "The most useful grammar point was the passive voice, because in tech the action often matters more than the person.",
        explain: "So sánh nhất <b>the most + adj</b>. Ôn lý do dùng <b>bị động</b> cả tuần (Ngày 64–68): nhấn mạnh hành động/hệ thống thay vì người làm. <b>matter more than</b> = quan trọng hơn."
      },
      {
        sentence: "For example, I can now say, 'Our data is stored in PostgreSQL, and emails are handled by a message queue.'",
        explain: "Ôn hai mẫu bị động then chốt của Ngày 64: <b>X is stored in Y</b> và <b>X is handled by Y</b>. Chú ý <b>emails are</b> (số nhiều) – <b>data is</b> (không đếm được)."
      },
      {
        sentence: "I also learned to describe how a system is split into parts and which part is responsible for what.",
        explain: "Hai mệnh đề danh từ làm tân ngữ: <b>how + S + bị động</b> và <b>which + N + V</b>. Ôn <b>be split into</b>, <b>be responsible for</b> (Ngày 64)."
      },
      {
        sentence: "When I walk someone through an API request, I use sequence words like 'first', 'then', 'once', and 'finally'.",
        explain: "Ôn từ nối trình tự <b>First → Then → Once → Finally</b> (Ngày 65) và cụm <b>walk someone through</b> (Ngày 66)."
      },
      {
        sentence: "I must remember that 'once' here means 'as soon as', as in 'Once the data is validated, it is saved.'",
        explain: "<b>Once + mệnh đề</b> = một khi/ngay khi (Ngày 65), khác với <b>once</b> = một lần. Mệnh đề sau <b>once</b> dùng hiện tại, không dùng <b>will</b>."
      },
      {
        sentence: "In the database lesson, I picked up terms such as 'foreign key', 'query', 'index', and 'back up'.",
        explain: "<b>pick up</b> = học lỏm, học được. Ôn từ vựng Ngày 66; nhớ bị động <b>is backed up</b> và <b>hadn't been indexed</b>."
      },
      {
        sentence: "During pair programming, the pattern 'This function takes..., and returns...' helped me explain code step by step.",
        explain: "<b>help + O + V nguyên mẫu</b>. Ôn mẫu giải thích hàm <b>takes ... and returns ...</b> và bị động <b>is called every time...</b> (Ngày 67)."
      },
      {
        sentence: "The past perfect passive, as in 'the fix had been reviewed', is useful for saying what was done before a certain point.",
        explain: "Ôn <b>had been + V3</b> (Ngày 67, Ngày 68): việc đã được làm xong trước một mốc trong quá khứ. <b>be useful for + V-ing</b>."
      },
      {
        sentence: "Finally, I learned that a good analogy in plain English works much better than jargon with non-technical people.",
        explain: "<b>much + so sánh hơn</b> (<b>much better than</b>) để nhấn mạnh. Ôn <b>analogy</b>, <b>in plain English</b>, <b>jargon</b> (Ngày 68)."
      }
    ],
    speaking: [
      {
        cues: "architecture / split into / responsible for",
        question: "Can you describe the architecture of an app you know in three or four sentences?",
        vi: "Bạn có thể mô tả kiến trúc của một ứng dụng bạn biết trong ba bốn câu không?",
        hint: "Ôn Ngày 64: <b>The app is split into...; each part is responsible for...</b>"
      },
      {
        cues: "data / stored / handled by",
        question: "Where is the data stored in your project, and what is handled by background jobs?",
        vi: "Trong dự án của bạn, dữ liệu được lưu ở đâu, và việc gì được xử lý bởi các tác vụ nền?",
        hint: "Ôn Ngày 64: <b>... is stored in...</b> và <b>... is handled by...</b>"
      },
      {
        cues: "login request / steps / sequence words",
        question: "What happens, step by step, when a user logs in to your app?",
        vi: "Từng bước một, điều gì xảy ra khi người dùng đăng nhập vào ứng dụng của bạn?",
        hint: "Ôn Ngày 65: <b>First, ... is sent...; then...; once ... is + V3, ...; finally...</b>"
      },
      {
        cues: "cache / outdated / cleared",
        question: "How does caching work in a system you know, and when is the cache cleared?",
        vi: "Cache hoạt động thế nào trong một hệ thống bạn biết, và khi nào cache bị xóa?",
        hint: "Ôn Ngày 66: <b>Whenever ... is updated, ... is cleared so that...</b>"
      },
      {
        cues: "function / takes / returns / called",
        question: "Pick a function from your code and explain what it takes, what it returns, and when it is called.",
        vi: "Chọn một hàm trong code của bạn và giải thích nó nhận vào gì, trả về gì và được gọi khi nào.",
        hint: "Ôn Ngày 67: <b>It takes..., returns..., and is called every time...</b>"
      },
      {
        cues: "bug / found / had been",
        question: "Tell me about a bug you fixed recently. What had been done by the end of the day?",
        vi: "Kể về một lỗi bạn mới sửa gần đây. Đến cuối ngày, những việc gì đã được hoàn tất?",
        hint: "Ôn Ngày 67: <b>Once the bug was found, ...; by the end of ..., ... had been + V3</b>"
      },
      {
        cues: "non-technical / analogy / plain English",
        question: "How would you explain what an API is to a friend who doesn't work in tech?",
        vi: "Bạn sẽ giải thích API là gì cho một người bạn không làm trong ngành công nghệ như thế nào?",
        hint: "Ôn Ngày 68: <b>An API is like...</b> và <b>In plain English, ...</b>"
      }
    ]
  },
  {
    date: "2027-02-07",
    topic: "Ôn tập tuần Dev 7: Luyện nói tổng hợp (Dev Week 7 Review 2)",
    sentences: [
      {
        en: "Although our system is split into many services, I can explain it in five minutes because I always start with the big picture.",
        ipa: "/ɔːlˈðoʊ ˈaʊər ˈsɪstəm ɪz splɪt ˈɪntu ˈmɛni ˈsɜːrvɪsɪz, aɪ kæn ɪkˈspleɪn ɪt ɪn faɪv ˈmɪnɪts bɪˈkɔːz aɪ ˈɔːlweɪz stɑːrt wɪð ðə bɪɡ ˈpɪktʃər/",
        vi: "Mặc dù hệ thống của chúng tôi được chia thành nhiều service, tôi có thể giải thích nó trong năm phút vì tôi luôn bắt đầu từ bức tranh tổng thể."
      },
      {
        en: "As soon as a request reaches our API, the token is checked, whereas the confirmation email is handled later by the queue.",
        ipa: "/æz suːn æz ə rɪˈkwɛst ˈriːtʃɪz ˈaʊər ˌeɪpiˈaɪ, ðə ˈtoʊkən ɪz tʃɛkt, wɛrˈæz ðə ˌkɑːnfərˈmeɪʃən ˈiːmeɪl ɪz ˈhændəld ˈleɪtər baɪ ðə kjuː/",
        vi: "Ngay khi một request tới API, token sẽ được kiểm tra, trong khi email xác nhận thì được hàng đợi xử lý sau."
      },
      {
        en: "Data is validated before it is stored in PostgreSQL; in addition, popular queries are cached to reduce the load on the database.",
        ipa: "/ˈdeɪtə ɪz ˈvælɪdeɪtɪd bɪˈfɔːr ɪt ɪz stɔːrd ɪn ˈpoʊstɡrɛs ˌkjuːˈɛl; ɪn əˈdɪʃən, ˈpɑːpjələr ˈkwɪriz ɑːr kæʃt tu rɪˈdus ðə loʊd ɑːn ðə ˈdeɪtəbeɪs/",
        vi: "Dữ liệu được kiểm tra hợp lệ trước khi lưu vào PostgreSQL; ngoài ra, các truy vấn phổ biến được cache lại để giảm tải cho cơ sở dữ liệu."
      },
      {
        en: "If a payment fails halfway, the transaction is rolled back, so no broken orders are left in the orders table.",
        ipa: "/ɪf ə ˈpeɪmənt feɪlz ˌhæfˈweɪ, ðə trænˈzækʃən ɪz roʊld bæk, soʊ noʊ ˈbroʊkən ˈɔːrdərz ɑːr lɛft ɪn ði ˈɔːrdərz ˈteɪbəl/",
        vi: "Nếu thanh toán thất bại giữa chừng, transaction sẽ được hoàn tác, nên không có đơn hàng lỗi nào bị sót lại trong bảng orders."
      },
      {
        en: "When Tom and I paired on the slow search page, we found that a column hadn't been indexed, so the fix took only one line.",
        ipa: "/wɛn tɑːm ənd aɪ pɛrd ɑːn ðə sloʊ sɜːrtʃ peɪdʒ, wi faʊnd ðæt ə ˈkɑːləm ˈhædənt bɪn ˈɪndɛkst, soʊ ðə fɪks tʊk ˈoʊnli wʌn laɪn/",
        vi: "Khi Tom và tôi cùng pair để xử lý trang tìm kiếm bị chậm, chúng tôi phát hiện một cột chưa được đánh index, nên bản sửa chỉ mất đúng một dòng code."
      },
      {
        en: "No matter how clean the code looks, I still walk my partner through the data flow, because bugs often hide between the API and the database.",
        ipa: "/noʊ ˈmætər haʊ kliːn ðə koʊd lʊks, aɪ stɪl wɔːk maɪ ˈpɑːrtnər θru ðə ˈdeɪtə floʊ, bɪˈkɔːz bʌɡz ˈɔːfən haɪd bɪˈtwiːn ði ˌeɪpiˈaɪ ənd ðə ˈdeɪtəbeɪs/",
        vi: "Dù code trông gọn gàng đến đâu, tôi vẫn giải thích luồng dữ liệu cho bạn cặp từng bước, vì lỗi thường ẩn ở giữa API và cơ sở dữ liệu."
      },
      {
        en: "With developers I talk about services and caches, whereas with Sarah I describe the same architecture using a shopping mall analogy.",
        ipa: "/wɪð dɪˈvɛləpərz aɪ tɔːk əˈbaʊt ˈsɜːrvɪsɪz ənd ˈkæʃɪz, wɛrˈæz wɪð ˈsɛrə aɪ dɪˈskraɪb ðə seɪm ˈɑːrkɪtɛktʃər ˈjuzɪŋ ə ˈʃɑːpɪŋ mɔːl əˈnælədʒi/",
        vi: "Với lập trình viên, tôi nói về service và cache, trong khi với Sarah, tôi mô tả cùng kiến trúc đó bằng cách ví nó như một trung tâm mua sắm."
      },
      {
        en: "A cache is like a small fridge next to the stove: it is faster to reach, but the food has to be replaced when it gets old.",
        ipa: "/ə kæʃ ɪz laɪk ə smɔːl frɪdʒ nɛkst tu ðə stoʊv: ɪt ɪz ˈfæstər tu riːtʃ, bʌt ðə fuːd hæz tu bi rɪˈpleɪst wɛn ɪt ɡɛts oʊld/",
        vi: "Cache giống như một chiếc tủ lạnh nhỏ cạnh bếp: lấy đồ nhanh hơn, nhưng thức ăn phải được thay khi đã cũ."
      },
      {
        en: "When the site went down, I explained the impact in plain English first; however, I wrote a detailed technical report for David afterward.",
        ipa: "/wɛn ðə saɪt wɛnt daʊn, aɪ ɪkˈspleɪnd ði ˈɪmpækt ɪn pleɪn ˈɪŋɡlɪʃ fɜːrst; haʊˈɛvər, aɪ roʊt ə dɪˈteɪld ˈtɛknɪkəl rɪˈpɔːrt fɔːr ˈdeɪvɪd ˈæftərwərd/",
        vi: "Khi website bị sập, trước tiên tôi giải thích ảnh hưởng bằng ngôn ngữ đơn giản; tuy nhiên, sau đó tôi viết một báo cáo kỹ thuật chi tiết cho David."
      },
      {
        en: "Whether I'm talking to Tom, David, or a non-technical colleague, I keep checking that they're following me, because an explanation is only useful if it is understood.",
        ipa: "/ˈwɛðər aɪm ˈtɔːkɪŋ tu tɑːm, ˈdeɪvɪd, ɔːr ə nɑːn ˈtɛknɪkəl ˈkɑːliːɡ, aɪ kiːp ˈtʃɛkɪŋ ðæt ðɛr ˈfɑːloʊɪŋ mi, bɪˈkɔːz ən ˌɛkspləˈneɪʃən ɪz ˈoʊnli ˈjusfəl ɪf ɪt ɪz ˌʌndərˈstʊd/",
        vi: "Dù đang nói chuyện với Tom, David hay một đồng nghiệp không chuyên, tôi luôn kiểm tra xem họ có theo kịp không, vì lời giải thích chỉ có ích khi người nghe hiểu được."
      }
    ],
    vocabulary: [
      { word: "although", ipa: "/ɔːlˈðoʊ/", type: "conj", meaning: "mặc dù" },
      { word: "as soon as", ipa: "/æz suːn æz/", type: "conj", meaning: "ngay khi" },
      { word: "whereas", ipa: "/wɛrˈæz/", type: "conj", meaning: "trong khi (đối lập)" },
      { word: "in addition", ipa: "/ɪn əˈdɪʃən/", type: "phrase", meaning: "ngoài ra, thêm vào đó" },
      { word: "no matter how + adj", ipa: "/noʊ ˈmætər haʊ/", type: "phrase", meaning: "dù ... đến đâu" },
      { word: "however", ipa: "/haʊˈɛvər/", type: "adv", meaning: "tuy nhiên" },
      { word: "whether... or...", ipa: "/ˈwɛðər ɔːr/", type: "conj", meaning: "dù là ... hay ..." },
      { word: "halfway", ipa: "/ˌhæfˈweɪ/", type: "adv", meaning: "giữa chừng" },
      { word: "reduce the load", ipa: "/rɪˈdus ðə loʊd/", type: "phrase", meaning: "giảm tải" },
      { word: "data flow", ipa: "/ˈdeɪtə floʊ/", type: "n", meaning: "luồng dữ liệu (Ngày 66)" },
      { word: "replace", ipa: "/rɪˈpleɪs/", type: "v", meaning: "thay thế" },
      { word: "detailed", ipa: "/dɪˈteɪld/", type: "adj", meaning: "chi tiết" },
      { word: "follow someone", ipa: "/ˈfɑːloʊ ˈsʌmwʌn/", type: "phrase", meaning: "theo kịp (lời giải thích của) ai" }
    ],
    grammar: [
      {
        sentence: "Although our system is split into many services, I can explain it in five minutes because I always start with the big picture.",
        explain: "<b>Although + mệnh đề</b> (nhượng bộ) kết hợp <b>because + mệnh đề</b> (lý do). Ôn bị động <b>is split into</b> và cụm <b>the big picture</b> (Ngày 64)."
      },
      {
        sentence: "As soon as a request reaches our API, the token is checked, whereas the confirmation email is handled later by the queue.",
        explain: "<b>As soon as</b> = ngay khi (gần nghĩa <b>once</b>). <b>whereas</b> nối hai ý đối lập (ngay lập tức ↔ xử lý sau). Nối Ngày 65 (luồng request) với Ngày 64 (message queue)."
      },
      {
        sentence: "Data is validated before it is stored in PostgreSQL; in addition, popular queries are cached to reduce the load on the database.",
        explain: "<b>before + mệnh đề bị động</b>. <b>; in addition,</b> bổ sung thêm ý. Nối <b>validate</b> (Ngày 65) với <b>cache</b>, <b>query</b> (Ngày 66). <b>to + V</b> chỉ mục đích."
      },
      {
        sentence: "If a payment fails halfway, the transaction is rolled back, so no broken orders are left in the orders table.",
        explain: "Điều kiện loại 0 + <b>so</b> (kết quả). Bị động <b>is rolled back</b> (Ngày 65) và <b>are left</b>. <b>no + N</b> = không có ... nào. Nối với bảng dữ liệu (Ngày 66)."
      },
      {
        sentence: "When Tom and I paired on the slow search page, we found that a column hadn't been indexed, so the fix took only one line.",
        explain: "Quá khứ hoàn thành bị động <b>hadn't been + V3</b> xảy ra trước <b>found</b>. Nối pair programming (Ngày 67) với index (Ngày 66). <b>so</b> chỉ kết quả."
      },
      {
        sentence: "No matter how clean the code looks, I still walk my partner through the data flow, because bugs often hide between the API and the database.",
        explain: "<b>No matter how + adj + S + V</b> = dù ... đến đâu, thường đi với <b>still</b>. Nối Ngày 67 (pair programming) với Ngày 65–66 (API, database)."
      },
      {
        sentence: "With developers I talk about services and caches, whereas with Sarah I describe the same architecture using a shopping mall analogy.",
        explain: "<b>whereas</b> so sánh hai cách nói chuyện với hai đối tượng. <b>using + N</b> = bằng cách dùng. Nối kiến trúc (Ngày 64) với giải thích cho người không chuyên (Ngày 68)."
      },
      {
        sentence: "A cache is like a small fridge next to the stove: it is faster to reach, but the food has to be replaced when it gets old.",
        explain: "Mẫu ví von <b>A is like B</b> (Ngày 68) áp vào khái niệm cache (Ngày 66). Bị động với <b>have to</b>: <b>has to be + V3</b>. <b>but</b> nối ý tương phản."
      },
      {
        sentence: "When the site went down, I explained the impact in plain English first; however, I wrote a detailed technical report for David afterward.",
        explain: "<b>; however,</b> nối hai mệnh đề độc lập mang ý tương phản (lưu ý dấu chấm phẩy và dấu phẩy). <b>first ... afterward</b> chỉ trình tự. Nối Ngày 68 với Ngày 64."
      },
      {
        sentence: "Whether I'm talking to Tom, David, or a non-technical colleague, I keep checking that they're following me, because an explanation is only useful if it is understood.",
        explain: "<b>Whether A or B</b> = dù là A hay B. <b>keep + V-ing</b> = liên tục làm gì. Bị động <b>is understood</b>. Tổng hợp Ngày 67 và Ngày 68."
      }
    ],
    speaking: [
      {
        cues: "although / architecture / explain quickly",
        question: "Although your system may be complex, how would you explain its architecture to a new colleague in just a few minutes?",
        vi: "Dù hệ thống của bạn có thể phức tạp, bạn sẽ giải thích kiến trúc của nó cho đồng nghiệp mới chỉ trong vài phút như thế nào?",
        hint: "Kết hợp Ngày 64 và Ngày 68, dùng <b>Although ..., I always start with... because...</b>"
      },
      {
        cues: "as soon as / request / database",
        question: "What happens as soon as a request reaches your API, and how does the data finally get into the database?",
        vi: "Điều gì xảy ra ngay khi một request tới API của bạn, và cuối cùng dữ liệu được đưa vào cơ sở dữ liệu ra sao?",
        hint: "Kết hợp Ngày 65 và Ngày 66, dùng <b>As soon as ..., ... is checked; once ... is validated, it is stored in...</b>"
      },
      {
        cues: "whereas / developers / non-technical people",
        question: "How does the way you explain your work to developers differ from the way you explain it to non-technical people?",
        vi: "Cách bạn giải thích công việc cho lập trình viên khác thế nào so với cách giải thích cho người không chuyên?",
        hint: "Kết hợp Ngày 64 và Ngày 68, dùng <b>With developers I..., whereas with ... I...</b>"
      },
      {
        cues: "analogy / cache or database / non-technical",
        question: "What analogy could you use to explain caching or a database to someone outside tech?",
        vi: "Bạn có thể dùng phép so sánh nào để giải thích cache hoặc cơ sở dữ liệu cho người ngoài ngành?",
        hint: "Kết hợp Ngày 66 và Ngày 68, dùng <b>A ... is like ...: it is ..., but ... has to be + V3</b>"
      },
      {
        cues: "pair programming / slow query / had been",
        question: "Have you ever found a database problem while pair programming? What had or hadn't been done?",
        vi: "Bạn đã bao giờ phát hiện vấn đề về cơ sở dữ liệu khi đang lập trình cặp chưa? Việc gì đã hoặc chưa được làm?",
        hint: "Kết hợp Ngày 66 và Ngày 67, dùng <b>we found that ... hadn't been + V3, so...</b>"
      },
      {
        cues: "no matter how / code review / walk through",
        question: "No matter how simple a change is, why is it still worth walking a teammate through it?",
        vi: "Dù một thay đổi có đơn giản đến đâu, tại sao vẫn nên giải thích từng bước cho đồng đội?",
        hint: "Kết hợp Ngày 65 và Ngày 67, dùng <b>No matter how ..., I still walk ... through..., because...</b>"
      },
      {
        cues: "outage / plain English / however / report",
        question: "If the site went down, how would you inform both a non-technical manager and your tech lead?",
        vi: "Nếu website bị sập, bạn sẽ thông báo cho cả quản lý không chuyên và trưởng nhóm kỹ thuật như thế nào?",
        hint: "Kết hợp Ngày 68 và Ngày 64, dùng <b>First, I would explain ... in plain English; however, I would also...</b>"
      },
      {
        cues: "whether / explanation / understood",
        question: "Whether you are pairing, presenting the architecture, or talking to a client, how do you make sure your explanation is understood?",
        vi: "Dù đang lập trình cặp, trình bày kiến trúc hay nói chuyện với khách hàng, bạn làm thế nào để đảm bảo lời giải thích của mình được hiểu?",
        hint: "Kết hợp ít nhất hai chủ đề trong tuần, dùng <b>Whether ... or ..., I keep + V-ing..., because ... is only useful if it is understood</b>"
      }
    ]
  },
  {
    date: "2027-02-08",
    topic: "Ôn tuần 1–2: Giới thiệu & Standup (Review: Team Intro & Standups)",
    sentences: [
      {
        en: "Today I'm joining a new project team, so David asked me to introduce myself at the start of the standup.",
        ipa: "/təˈdeɪ aɪm ˈdʒɔɪnɪŋ ə nuː ˈprɑːdʒɛkt tiːm, soʊ ˈdeɪvɪd æskt mi tu ˌɪntrəˈduːs maɪˈsɛlf æt ðə stɑːrt ʌv ðə ˈstændʌp/",
        vi: "Hôm nay tôi chuyển sang một nhóm dự án mới, nên David nhờ tôi giới thiệu bản thân ở đầu buổi standup."
      },
      {
        en: "Hi everyone, I'm Linh, and I've been a backend developer for about four years, mostly working with Node.js and PostgreSQL.",
        ipa: "/haɪ ˈɛvriwʌn, aɪm lɪŋ, ənd aɪv bɪn ə ˈbækˌɛnd dɪˈvɛləpər fɔːr əˈbaʊt fɔːr jɪrz, ˈmoʊstli ˈwɜːrkɪŋ wɪð noʊd ˌdʒeɪˈɛs ənd ˈpoʊstɡrɛs ˌkjuːˈɛl/",
        vi: "Chào mọi người, mình là Linh, mình làm backend developer được khoảng bốn năm, chủ yếu làm việc với Node.js và PostgreSQL."
      },
      {
        en: "On this project, I'm taking care of the payment service, while Tom is building the new checkout screens.",
        ipa: "/ɑːn ðɪs ˈprɑːdʒɛkt, aɪm ˈteɪkɪŋ kɛr ʌv ðə ˈpeɪmənt ˈsɜːrvɪs, waɪl tɑːm ɪz ˈbɪldɪŋ ðə nuː ˈtʃɛkaʊt skriːnz/",
        vi: "Trong dự án này, mình phụ trách payment service, còn Tom đang làm các màn hình thanh toán mới."
      },
      {
        en: "Yesterday I set up my local environment and read through the project documentation.",
        ipa: "/ˈjɛstərdeɪ aɪ sɛt ʌp maɪ ˈloʊkəl ɪnˈvaɪrənmənt ənd rɛd θruː ðə ˈprɑːdʒɛkt ˌdɑːkjəmɛnˈteɪʃən/",
        vi: "Hôm qua mình đã cài đặt môi trường local và đọc qua tài liệu của dự án."
      },
      {
        en: "So far, I've fixed two small bugs and opened my first pull request, which Mai is testing right now.",
        ipa: "/soʊ fɑːr, aɪv fɪkst tuː smɔːl bʌɡz ənd ˈoʊpənd maɪ fɜːrst pʊl rɪˈkwɛst, wɪtʃ maɪ ɪz ˈtɛstɪŋ raɪt naʊ/",
        vi: "Đến giờ, mình đã sửa hai bug nhỏ và mở pull request đầu tiên, Mai đang test nó ngay lúc này."
      },
      {
        en: "Today I'm focusing on the refund API, and I usually start by checking the open tickets.",
        ipa: "/təˈdeɪ aɪm ˈfoʊkəsɪŋ ɑːn ðə ˈriːfʌnd ˌeɪpiːˈaɪ, ənd aɪ ˈjuːʒuəli stɑːrt baɪ ˈtʃɛkɪŋ ði ˈoʊpən ˈtɪkɪts/",
        vi: "Hôm nay mình tập trung vào API hoàn tiền, và mình thường bắt đầu bằng việc xem các ticket đang mở."
      },
      {
        en: "Right now I'm blocked by a missing access key, so I've already messaged the DevOps team about it.",
        ipa: "/raɪt naʊ aɪm blɑːkt baɪ ə ˈmɪsɪŋ ˈæksɛs kiː, soʊ aɪv ɔːlˈrɛdi ˈmɛsɪdʒd ðə dɛvˈɑːps tiːm əˈbaʊt ɪt/",
        vi: "Hiện mình đang bị chặn vì thiếu access key, nên mình đã nhắn cho team DevOps về việc này rồi."
      },
      {
        en: "Because Tom lives in Australia, he usually posts his update in our Slack channel instead of joining the call.",
        ipa: "/bɪˈkɔːz tɑːm lɪvz ɪn ɔːˈstreɪljə, hi ˈjuːʒuəli poʊsts hɪz ˈʌpdeɪt ɪn ˈaʊər slæk ˈtʃænəl ɪnˈstɛd ʌv ˈdʒɔɪnɪŋ ðə kɔːl/",
        vi: "Vì Tom sống ở Úc, cậu ấy thường đăng cập nhật trong kênh Slack của nhóm thay vì vào cuộc gọi."
      },
      {
        en: "After the standup, Mai invited me to grab a coffee and asked how my first week was going.",
        ipa: "/ˈæftər ðə ˈstændʌp, maɪ ɪnˈvaɪtɪd mi tu ɡræb ə ˈkɔːfi ənd æskt haʊ maɪ fɜːrst wiːk wəz ˈɡoʊɪŋ/",
        vi: "Sau buổi standup, Mai rủ tôi đi uống cà phê và hỏi tuần đầu tiên của tôi thế nào."
      },
      {
        en: "I told her that everyone has been really welcoming and I'm getting used to the new workflow.",
        ipa: "/aɪ toʊld hɜːr ðæt ˈɛvriwʌn hæz bɪn ˈrɪli ˈwɛlkəmɪŋ ənd aɪm ˈɡɛtɪŋ juːst tu ðə nuː ˈwɜːrkfloʊ/",
        vi: "Tôi nói với cô ấy rằng mọi người đều rất thân thiện và tôi đang dần quen với quy trình làm việc mới."
      }
    ],
    vocabulary: [
      { word: "introduce myself", ipa: "/ˌɪntrəˈduːs maɪˈsɛlf/", type: "phrase", meaning: "giới thiệu bản thân" },
      { word: "backend developer", ipa: "/ˈbækˌɛnd dɪˈvɛləpər/", type: "n", meaning: "lập trình viên backend (phía máy chủ)" },
      { word: "take care of", ipa: "/teɪk kɛr ʌv/", type: "phrase", meaning: "phụ trách, lo phần việc" },
      { word: "set up", ipa: "/sɛt ʌp/", type: "phrasal verb", meaning: "cài đặt, thiết lập" },
      { word: "read through", ipa: "/riːd θruː/", type: "phrasal verb", meaning: "đọc qua (từ đầu đến cuối)" },
      { word: "so far", ipa: "/soʊ fɑːr/", type: "phrase", meaning: "cho đến nay, đến giờ" },
      { word: "pull request", ipa: "/pʊl rɪˈkwɛst/", type: "n", meaning: "yêu cầu gộp code (PR)" },
      { word: "focus on", ipa: "/ˈfoʊkəs ɑːn/", type: "phrasal verb", meaning: "tập trung vào" },
      { word: "be blocked by", ipa: "/bi blɑːkt baɪ/", type: "phrase", meaning: "bị chặn, bị kẹt vì" },
      { word: "post an update", ipa: "/poʊst ən ˈʌpdeɪt/", type: "phrase", meaning: "đăng cập nhật tiến độ" },
      { word: "instead of", ipa: "/ɪnˈstɛd ʌv/", type: "phrase", meaning: "thay vì" },
      { word: "grab a coffee", ipa: "/ɡræb ə ˈkɔːfi/", type: "phrase", meaning: "đi uống cà phê (thân mật)" },
      { word: "welcoming", ipa: "/ˈwɛlkəmɪŋ/", type: "adj", meaning: "thân thiện, niềm nở với người mới" },
      { word: "get used to", ipa: "/ɡɛt juːst tu/", type: "phrase", meaning: "dần quen với" },
      { word: "workflow", ipa: "/ˈwɜːrkfloʊ/", type: "n", meaning: "quy trình làm việc" }
    ],
    grammar: [
      {
        sentence: "Today I'm joining a new project team, so David asked me to introduce myself at the start of the standup.",
        explain: "<b>Hiện tại tiếp diễn</b> (<b>I'm joining</b>) cho việc đang diễn ra quanh thời điểm nói (ôn Dev tuần 1). <b>ask + O + to V</b>; đại từ phản thân <b>introduce myself</b>."
      },
      {
        sentence: "Hi everyone, I'm Linh, and I've been a backend developer for about four years, mostly working with Node.js and PostgreSQL.",
        explain: "<b>Hiện tại hoàn thành + for + khoảng thời gian</b> (<b>I've been... for four years</b>) nói về kinh nghiệm kéo dài đến nay. Cụm phân từ <b>mostly working with...</b> bổ sung thông tin."
      },
      {
        sentence: "On this project, I'm taking care of the payment service, while Tom is building the new checkout screens.",
        explain: "Hai vế <b>hiện tại tiếp diễn</b> nối bằng <b>while</b> (trong khi) để so sánh phần việc hiện tại của hai người. <b>take care of</b> = phụ trách."
      },
      {
        sentence: "Yesterday I set up my local environment and read through the project documentation.",
        explain: "<b>Quá khứ đơn</b> đi với mốc thời gian xác định <b>yesterday</b> (ôn Dev tuần 2). Lưu ý <b>set</b> và <b>read</b> giữ nguyên dạng viết ở quá khứ, nhưng <b>read</b> đọc là /rɛd/."
      },
      {
        sentence: "So far, I've fixed two small bugs and opened my first pull request, which Mai is testing right now.",
        explain: "<b>So far + hiện tại hoàn thành</b> cho kết quả tính đến hiện tại, không nêu thời điểm. Mệnh đề quan hệ <b>, which...</b> + <b>hiện tại tiếp diễn</b> với <b>right now</b>."
      },
      {
        sentence: "Today I'm focusing on the refund API, and I usually start by checking the open tickets.",
        explain: "Phân biệt <b>hiện tại tiếp diễn</b> (<b>I'm focusing</b> – việc hôm nay) và <b>hiện tại đơn</b> (<b>I usually start</b> – thói quen). <b>start by + V-ing</b> = bắt đầu bằng việc..."
      },
      {
        sentence: "Right now I'm blocked by a missing access key, so I've already messaged the DevOps team about it.",
        explain: "Cụm báo blocker <b>I'm blocked by + danh từ</b> (ôn Ngày 31). <b>already</b> + <b>hiện tại hoàn thành</b> nhấn mạnh việc đã làm xong rồi."
      },
      {
        sentence: "Because Tom lives in Australia, he usually posts his update in our Slack channel instead of joining the call.",
        explain: "<b>Because + mệnh đề</b> chỉ lý do; <b>hiện tại đơn</b> (<b>lives, posts</b>) cho sự thật và thói quen. <b>instead of + V-ing</b> = thay vì (ôn standup async, Ngày 33)."
      },
      {
        sentence: "After the standup, Mai invited me to grab a coffee and asked how my first week was going.",
        explain: "<b>invite + O + to V</b>. Câu hỏi gián tiếp <b>asked how + S + was going</b>: không đảo trợ động từ, lùi thì về quá khứ tiếp diễn."
      },
      {
        sentence: "I told her that everyone has been really welcoming and I'm getting used to the new workflow.",
        explain: "<b>tell + O + that...</b>. <b>everyone</b> đi với động từ số ít <b>has been</b>. <b>get used to + danh từ/V-ing</b> = dần quen với (khác <b>used to + V</b> = đã từng)."
      }
    ],
    speaking: [
      {
        cues: "introduce yourself / new team / experience",
        question: "How would you introduce yourself at your first standup with a new team?",
        vi: "Bạn sẽ giới thiệu bản thân thế nào trong buổi standup đầu tiên với một nhóm mới?",
        hint: "Dùng <b>I'm..., and I've been a... for + thời gian</b> (Ngày 22–23)"
      },
      {
        cues: "current project / responsible for",
        question: "What part of your current project are you responsible for?",
        vi: "Bạn đang phụ trách phần nào trong dự án hiện tại?",
        hint: "Dùng <b>I'm taking care of..., while... is + V-ing</b>"
      },
      {
        cues: "yesterday / so far / done",
        question: "What did you do yesterday, and what have you finished so far this week?",
        vi: "Hôm qua bạn đã làm gì, và tính đến giờ tuần này bạn đã hoàn thành những gì?",
        hint: "Phân biệt <b>Yesterday I + V2</b> và <b>So far, I've + V3</b> (Ngày 29–30)"
      },
      {
        cues: "blocked / what / do",
        question: "What do you do when you're blocked by something at work?",
        vi: "Bạn làm gì khi bị kẹt vì một vấn đề nào đó trong công việc?",
        hint: "Dùng <b>I'm blocked by..., so I've already...</b> (Ngày 31)"
      },
      {
        cues: "remote teammate / time zone / update",
        question: "How do teammates in other time zones share their updates in your team?",
        vi: "Trong nhóm bạn, các đồng đội ở múi giờ khác chia sẻ cập nhật như thế nào?",
        hint: "Dùng <b>Because..., he/she usually... instead of + V-ing</b> (Ngày 32–33)"
      },
      {
        cues: "small talk / coffee / colleague",
        question: "What do you usually talk about when you grab a coffee with a colleague?",
        vi: "Bạn thường nói chuyện gì khi đi uống cà phê với đồng nghiệp?",
        hint: "Dùng <b>hiện tại đơn</b> cho thói quen: <b>We usually talk about...</b> (Ngày 24)"
      },
      {
        cues: "new workflow / getting used to",
        question: "What has been the hardest thing to get used to in a new team or job?",
        vi: "Điều gì khó làm quen nhất khi bạn vào một nhóm hoặc công việc mới?",
        hint: "Dùng <b>I'm getting used to...</b> và <b>... has been + adj</b>"
      }
    ]
  },
  {
    date: "2027-02-09",
    topic: "Ôn tuần 3–4: Tiến độ & Báo bug (Review: Progress Updates & Bug Reports)",
    sentences: [
      {
        en: "We're planning to release version 2.3 on Thursday, but this morning Mai found a serious bug in the checkout flow.",
        ipa: "/wɪr ˈplænɪŋ tu rɪˈliːs ˈvɜːrʒən tuː pɔɪnt θriː ɑːn ˈθɜːrzdeɪ, bʌt ðɪs ˈmɔːrnɪŋ maɪ faʊnd ə ˈsɪriəs bʌɡ ɪn ðə ˈtʃɛkaʊt floʊ/",
        vi: "Chúng tôi dự định phát hành bản 2.3 vào thứ Năm, nhưng sáng nay Mai phát hiện một bug nghiêm trọng trong luồng thanh toán."
      },
      {
        en: "While she was testing discount codes, the order total suddenly showed a negative number.",
        ipa: "/waɪl ʃi wəz ˈtɛstɪŋ ˈdɪskaʊnt koʊdz, ði ˈɔːrdər ˈtoʊtəl ˈsʌdənli ʃoʊd ə ˈnɛɡətɪv ˈnʌmbər/",
        vi: "Khi cô ấy đang test các mã giảm giá, tổng tiền đơn hàng bỗng hiện ra một số âm."
      },
      {
        en: "To reproduce it, you first add two items to the cart, then apply the code twice, and finally refresh the page.",
        ipa: "/tu ˌriːprəˈduːs ɪt, ju fɜːrst æd tuː ˈaɪtəmz tu ðə kɑːrt, ðɛn əˈplaɪ ðə koʊd twaɪs, ənd ˈfaɪnəli rɪˈfrɛʃ ðə peɪdʒ/",
        vi: "Để tái hiện lỗi, đầu tiên bạn thêm hai sản phẩm vào giỏ, sau đó áp mã hai lần, và cuối cùng tải lại trang."
      },
      {
        en: "Since customers could get products for free, we marked it as a high-severity issue in Jira.",
        ipa: "/sɪns ˈkʌstəmərz kʊd ɡɛt ˈprɑːdʌkts fɔːr friː, wi mɑːrkt ɪt æz ə haɪ sɪˈvɛrəti ˈɪʃuː ɪn ˈdʒɪrə/",
        vi: "Vì khách hàng có thể lấy sản phẩm miễn phí, chúng tôi đánh dấu nó là lỗi mức độ nghiêm trọng cao trên Jira."
      },
      {
        en: "I checked the logs and noticed that the service was applying the discount before updating the cart.",
        ipa: "/aɪ tʃɛkt ðə lɔːɡz ənd ˈnoʊtɪst ðæt ðə ˈsɜːrvɪs wəz əˈplaɪɪŋ ðə ˈdɪskaʊnt bɪˈfɔːr ˌʌpˈdeɪtɪŋ ðə kɑːrt/",
        vi: "Tôi kiểm tra log và nhận ra service đang áp giảm giá trước khi cập nhật giỏ hàng."
      },
      {
        en: "The root cause turned out to be a race condition between two requests.",
        ipa: "/ðə ruːt kɔːz tɜːrnd aʊt tu bi ə reɪs kənˈdɪʃən bɪˈtwiːn tuː rɪˈkwɛsts/",
        vi: "Hóa ra nguyên nhân gốc là một race condition (tranh chấp) giữa hai request."
      },
      {
        en: "I sent Sarah a quick update: 'I've found the cause, and I'll have a fix ready by tomorrow noon.'",
        ipa: "/aɪ sɛnt ˈsɛrə ə kwɪk ˈʌpdeɪt: aɪv faʊnd ðə kɔːz, ənd aɪl hæv ə fɪks ˈrɛdi baɪ təˈmɑːroʊ nuːn/",
        vi: "Tôi gửi Sarah một cập nhật nhanh: 'Em đã tìm ra nguyên nhân, và sẽ có bản sửa trước trưa mai.'"
      },
      {
        en: "The ticket is in progress now, and Mai is going to retest it as soon as I push the fix.",
        ipa: "/ðə ˈtɪkɪt ɪz ɪn ˈprɑːɡrɛs naʊ, ənd maɪ ɪz ˈɡoʊɪŋ tu riːˈtɛst ɪt æz suːn æz aɪ pʊʃ ðə fɪks/",
        vi: "Ticket hiện đang ở trạng thái đang xử lý, và Mai sẽ test lại ngay khi tôi đẩy bản sửa lên."
      },
      {
        en: "There's still a small risk that we'll find related issues, so I raised it with David before lunch.",
        ipa: "/ðɛrz stɪl ə smɔːl rɪsk ðæt wil faɪnd rɪˈleɪtɪd ˈɪʃuːz, soʊ aɪ reɪzd ɪt wɪð ˈdeɪvɪd bɪˈfɔːr lʌntʃ/",
        vi: "Vẫn có một rủi ro nhỏ là chúng tôi sẽ gặp thêm lỗi liên quan, nên tôi đã nêu vấn đề này với David trước giờ ăn trưa."
      },
      {
        en: "We're still aiming to ship on Thursday, and I'll share the final status at tomorrow's standup.",
        ipa: "/wɪr stɪl ˈeɪmɪŋ tu ʃɪp ɑːn ˈθɜːrzdeɪ, ənd aɪl ʃɛr ðə ˈfaɪnəl ˈstætəs æt təˈmɑːroʊz ˈstændʌp/",
        vi: "Chúng tôi vẫn đặt mục tiêu phát hành vào thứ Năm, và tôi sẽ báo trạng thái cuối cùng ở buổi standup ngày mai."
      }
    ],
    vocabulary: [
      { word: "release", ipa: "/rɪˈliːs/", type: "v/n", meaning: "phát hành; bản phát hành" },
      { word: "checkout flow", ipa: "/ˈtʃɛkaʊt floʊ/", type: "n", meaning: "luồng thanh toán" },
      { word: "reproduce", ipa: "/ˌriːprəˈduːs/", type: "v", meaning: "tái hiện (lỗi)" },
      { word: "apply a code", ipa: "/əˈplaɪ ə koʊd/", type: "phrase", meaning: "áp mã (giảm giá)" },
      { word: "high-severity", ipa: "/haɪ sɪˈvɛrəti/", type: "adj", meaning: "mức độ nghiêm trọng cao" },
      { word: "logs", ipa: "/lɔːɡz/", type: "n", meaning: "nhật ký hệ thống" },
      { word: "root cause", ipa: "/ruːt kɔːz/", type: "n", meaning: "nguyên nhân gốc" },
      { word: "turn out to be", ipa: "/tɜːrn aʊt tu bi/", type: "phrase", meaning: "hóa ra là" },
      { word: "race condition", ipa: "/reɪs kənˈdɪʃən/", type: "n", meaning: "lỗi tranh chấp (khi nhiều tiến trình chạy đồng thời)" },
      { word: "have something ready by", ipa: "/hæv ˈsʌmθɪŋ ˈrɛdi baɪ/", type: "phrase", meaning: "có cái gì sẵn sàng trước (thời điểm)" },
      { word: "in progress", ipa: "/ɪn ˈprɑːɡrɛs/", type: "phrase", meaning: "đang thực hiện" },
      { word: "retest", ipa: "/riːˈtɛst/", type: "v", meaning: "kiểm thử lại" },
      { word: "raise a risk", ipa: "/reɪz ə rɪsk/", type: "phrase", meaning: "nêu ra rủi ro" },
      { word: "aim to", ipa: "/eɪm tu/", type: "phrase", meaning: "đặt mục tiêu, nhắm tới" },
      { word: "ship", ipa: "/ʃɪp/", type: "v", meaning: "phát hành, đưa tính năng lên production" }
    ],
    grammar: [
      {
        sentence: "We're planning to release version 2.3 on Thursday, but this morning Mai found a serious bug in the checkout flow.",
        explain: "<b>be planning to + V</b> cho kế hoạch đã định (ôn tương lai, Dev tuần 3). <b>but</b> nối với <b>quá khứ đơn</b> <b>found</b> – sự việc bất ngờ."
      },
      {
        sentence: "While she was testing discount codes, the order total suddenly showed a negative number.",
        explain: "<b>While + quá khứ tiếp diễn, quá khứ đơn</b>: hành động đang diễn ra thì bị một sự việc khác xen vào (ôn Dev tuần 4)."
      },
      {
        sentence: "To reproduce it, you first add two items to the cart, then apply the code twice, and finally refresh the page.",
        explain: "<b>To + V</b> chỉ mục đích. Liệt kê bước theo thứ tự <b>first → then → finally</b> với <b>hiện tại đơn</b> (ôn steps to reproduce, Ngày 44)."
      },
      {
        sentence: "Since customers could get products for free, we marked it as a high-severity issue in Jira.",
        explain: "<b>Since</b> = vì (đứng đầu câu, chỉ lý do). <b>mark + O + as + danh từ</b> = đánh dấu là. <b>high-severity</b> là tính từ ghép có gạch nối (Ngày 45)."
      },
      {
        sentence: "I checked the logs and noticed that the service was applying the discount before updating the cart.",
        explain: "<b>notice that + mệnh đề</b>. <b>Quá khứ tiếp diễn</b> (<b>was applying</b>) mô tả việc hệ thống đang làm lúc đó. <b>before + V-ing</b> nói thứ tự."
      },
      {
        sentence: "The root cause turned out to be a race condition between two requests.",
        explain: "<b>turn out to be + danh từ</b> = hóa ra là – rất hay dùng khi giải thích root cause (Ngày 47). <b>between A and B / between two...</b>."
      },
      {
        sentence: "I sent Sarah a quick update: 'I've found the cause, and I'll have a fix ready by tomorrow noon.'",
        explain: "<b>send + người + vật</b>. <b>I've found</b> (hiện tại hoàn thành – kết quả mới) + <b>I'll have + O + ready by + thời điểm</b> = lời hứa về hạn chót (Ngày 36)."
      },
      {
        sentence: "The ticket is in progress now, and Mai is going to retest it as soon as I push the fix.",
        explain: "<b>be going to + V</b> cho kế hoạch đã sắp xếp. <b>as soon as + hiện tại đơn</b> nói về tương lai (không dùng <b>will</b> sau <b>as soon as</b>). Trạng thái ticket <b>in progress</b> (Ngày 37)."
      },
      {
        sentence: "There's still a small risk that we'll find related issues, so I raised it with David before lunch.",
        explain: "<b>There's a risk that + mệnh đề</b> để nêu rủi ro; <b>will</b> cho dự đoán. <b>raise something with someone</b> = nêu vấn đề với ai (Ngày 39)."
      },
      {
        sentence: "We're still aiming to ship on Thursday, and I'll share the final status at tomorrow's standup.",
        explain: "<b>be aiming to + V</b> = đặt mục tiêu (mềm hơn <b>will</b>). <b>I'll + V</b> cho lời hứa. Sở hữu cách với thời gian <b>tomorrow's standup</b>."
      }
    ],
    speaking: [
      {
        cues: "next release / plan / date",
        question: "When is your team planning to release the next version, and what's in it?",
        vi: "Khi nào nhóm bạn dự định phát hành phiên bản tiếp theo, và nó có những gì?",
        hint: "Dùng <b>We're planning to + V...</b> và <b>It's going to include...</b> (Dev tuần 3)"
      },
      {
        cues: "serious bug / found / while",
        question: "Can you describe a serious bug you or your tester found recently?",
        vi: "Bạn có thể mô tả một bug nghiêm trọng mà bạn hoặc tester gặp gần đây không?",
        hint: "Dùng <b>While + S + was + V-ing, + quá khứ đơn</b> (Ngày 43)"
      },
      {
        cues: "steps / reproduce / bug",
        question: "How would you explain the steps to reproduce that bug?",
        vi: "Bạn sẽ giải thích các bước tái hiện lỗi đó như thế nào?",
        hint: "Dùng <b>First..., then..., and finally...</b> (Ngày 44)"
      },
      {
        cues: "severity / decide / how",
        question: "How does your team decide how severe a production issue is?",
        vi: "Nhóm bạn quyết định mức độ nghiêm trọng của một lỗi production như thế nào?",
        hint: "Dùng <b>Since/Because..., we mark it as...</b> (Ngày 45)"
      },
      {
        cues: "root cause / turned out",
        question: "What did the root cause of a difficult bug turn out to be?",
        vi: "Nguyên nhân gốc của một bug khó mà bạn từng gặp hóa ra là gì?",
        hint: "Dùng <b>It turned out to be...</b> và <b>I noticed that...</b> (Ngày 46–47)"
      },
      {
        cues: "update PM / fix / deadline",
        question: "What would you tell your PM if a bug might affect the release date?",
        vi: "Bạn sẽ nói gì với PM nếu một bug có thể ảnh hưởng đến ngày phát hành?",
        hint: "Dùng <b>I've found..., and I'll have... ready by...</b> và <b>There's a risk that...</b>"
      },
      {
        cues: "ticket status / as soon as",
        question: "What happens to a ticket in your team as soon as a developer pushes a fix?",
        vi: "Trong nhóm bạn, chuyện gì xảy ra với một ticket ngay khi developer đẩy bản sửa lên?",
        hint: "Dùng <b>As soon as + hiện tại đơn, ... is going to + V</b> (Ngày 37)"
      }
    ]
  },
  {
    date: "2027-02-10",
    topic: "Ôn tuần 5–6: Làm rõ yêu cầu & Estimate (Review: Clarifying & Estimating)",
    sentences: [
      {
        en: "This morning Sarah sent us a new feature request: customers want to save items to a wishlist.",
        ipa: "/ðɪs ˈmɔːrnɪŋ ˈsɛrə sɛnt ʌs ə nuː ˈfiːtʃər rɪˈkwɛst: ˈkʌstəmərz wɑːnt tu seɪv ˈaɪtəmz tu ə ˈwɪʃlɪst/",
        vi: "Sáng nay Sarah gửi cho chúng tôi một yêu cầu tính năng mới: khách hàng muốn lưu sản phẩm vào danh sách yêu thích."
      },
      {
        en: "Before I started, I asked her if she had a few minutes to go through the requirements with me.",
        ipa: "/bɪˈfɔːr aɪ ˈstɑːrtɪd, aɪ æskt hɜːr ɪf ʃi hæd ə fjuː ˈmɪnɪts tu ɡoʊ θruː ðə rɪˈkwaɪərmənts wɪð mi/",
        vi: "Trước khi bắt tay vào làm, tôi hỏi chị ấy có vài phút để cùng tôi xem qua các yêu cầu không."
      },
      {
        en: "Could you tell me whether guest users should be able to use the wishlist too?",
        ipa: "/kʊd ju tɛl mi ˈwɛðər ɡɛst ˈjuːzərz ʃʊd bi ˈeɪbəl tu juːz ðə ˈwɪʃlɪst tuː/",
        vi: "Chị có thể cho em biết người dùng khách (chưa đăng nhập) có được dùng danh sách yêu thích không?"
      },
      {
        en: "Just to confirm, you mean the list should stay saved even after the user logs out, right?",
        ipa: "/dʒʌst tu kənˈfɜːrm, ju miːn ðə lɪst ʃʊd steɪ seɪvd ˈiːvən ˈæftər ðə ˈjuːzər lɔːɡz aʊt, raɪt/",
        vi: "Em xác nhận lại chút, ý chị là danh sách vẫn được lưu kể cả sau khi người dùng đăng xuất, đúng không?"
      },
      {
        en: "I also wanted to know what should happen when a saved product goes out of stock.",
        ipa: "/aɪ ˈɔːlsoʊ ˈwɑːntɪd tu noʊ wʌt ʃʊd ˈhæpən wɛn ə seɪvd ˈprɑːdʌkt ɡoʊz aʊt ʌv stɑːk/",
        vi: "Tôi cũng muốn biết điều gì sẽ xảy ra khi một sản phẩm đã lưu bị hết hàng."
      },
      {
        en: "Sorry, the connection dropped for a second. Could you repeat the last part about notifications?",
        ipa: "/ˈsɑːri, ðə kəˈnɛkʃən drɑːpt fɔːr ə ˈsɛkənd. kʊd ju rɪˈpiːt ðə læst pɑːrt əˈbaʊt ˌnoʊtɪfɪˈkeɪʃənz/",
        vi: "Xin lỗi, mạng vừa bị rớt một chút. Chị có thể nhắc lại phần cuối về thông báo được không?"
      },
      {
        en: "We agreed on three acceptance criteria, and Sarah added them to the ticket.",
        ipa: "/wi əˈɡriːd ɑːn θriː əkˈsɛptəns kraɪˈtɪriə, ənd ˈsɛrə ˈædɪd ðɛm tu ðə ˈtɪkɪt/",
        vi: "Chúng tôi thống nhất ba tiêu chí nghiệm thu, và Sarah đã thêm chúng vào ticket."
      },
      {
        en: "Then she asked how long it would take, and I said it might take about five days.",
        ipa: "/ðɛn ʃi æskt haʊ lɔːŋ ɪt wʊd teɪk, ənd aɪ sɛd ɪt maɪt teɪk əˈbaʊt faɪv deɪz/",
        vi: "Sau đó chị ấy hỏi việc này mất bao lâu, và tôi nói có thể mất khoảng năm ngày."
      },
      {
        en: "I can't promise an exact date yet, because the notification part depends on another team.",
        ipa: "/aɪ kænt ˈprɑːmɪs ən ɪɡˈzækt deɪt jɛt, bɪˈkɔːz ðə ˌnoʊtɪfɪˈkeɪʃən pɑːrt dɪˈpɛndz ɑːn əˈnʌðər tiːm/",
        vi: "Tôi chưa thể hứa một ngày chính xác, vì phần thông báo phụ thuộc vào một nhóm khác."
      },
      {
        en: "If we leave notifications for the next sprint, we'll be able to ship the basic version by Friday.",
        ipa: "/ɪf wi liːv ˌnoʊtɪfɪˈkeɪʃənz fɔːr ðə nɛkst sprɪnt, wil bi ˈeɪbəl tu ʃɪp ðə ˈbeɪsɪk ˈvɜːrʒən baɪ ˈfraɪdeɪ/",
        vi: "Nếu để phần thông báo sang sprint sau, chúng tôi sẽ có thể phát hành bản cơ bản trước thứ Sáu."
      }
    ],
    vocabulary: [
      { word: "feature request", ipa: "/ˈfiːtʃər rɪˈkwɛst/", type: "n", meaning: "yêu cầu tính năng" },
      { word: "wishlist", ipa: "/ˈwɪʃlɪst/", type: "n", meaning: "danh sách yêu thích" },
      { word: "go through", ipa: "/ɡoʊ θruː/", type: "phrasal verb", meaning: "xem qua, rà soát" },
      { word: "requirements", ipa: "/rɪˈkwaɪərmənts/", type: "n", meaning: "yêu cầu (nghiệp vụ)" },
      { word: "guest user", ipa: "/ɡɛst ˈjuːzər/", type: "n", meaning: "người dùng khách (chưa đăng nhập)" },
      { word: "just to confirm", ipa: "/dʒʌst tu kənˈfɜːrm/", type: "phrase", meaning: "cho tôi xác nhận lại" },
      { word: "out of stock", ipa: "/aʊt ʌv stɑːk/", type: "phrase", meaning: "hết hàng" },
      { word: "connection dropped", ipa: "/kəˈnɛkʃən drɑːpt/", type: "phrase", meaning: "mất kết nối, rớt mạng" },
      { word: "acceptance criteria", ipa: "/əkˈsɛptəns kraɪˈtɪriə/", type: "n", meaning: "tiêu chí nghiệm thu" },
      { word: "agree on", ipa: "/əˈɡriː ɑːn/", type: "phrasal verb", meaning: "thống nhất về" },
      { word: "how long it would take", ipa: "/haʊ lɔːŋ ɪt wʊd teɪk/", type: "phrase", meaning: "mất bao lâu (câu hỏi gián tiếp)" },
      { word: "exact date", ipa: "/ɪɡˈzækt deɪt/", type: "n", meaning: "ngày chính xác" },
      { word: "depend on", ipa: "/dɪˈpɛnd ɑːn/", type: "phrasal verb", meaning: "phụ thuộc vào" },
      { word: "basic version", ipa: "/ˈbeɪsɪk ˈvɜːrʒən/", type: "n", meaning: "phiên bản cơ bản" }
    ],
    grammar: [
      {
        sentence: "This morning Sarah sent us a new feature request: customers want to save items to a wishlist.",
        explain: "<b>send + người + vật</b> (<b>sent us a request</b>). Dấu hai chấm <b>:</b> dùng để giải thích nội dung yêu cầu. <b>want to + V</b>."
      },
      {
        sentence: "Before I started, I asked her if she had a few minutes to go through the requirements with me.",
        explain: "Câu hỏi gián tiếp dạng Yes/No: <b>ask + O + if + S + V</b> (lùi thì <b>had</b>), ôn Dev tuần 5 – Ngày 50. <b>a few + danh từ đếm được số nhiều</b>."
      },
      {
        sentence: "Could you tell me whether guest users should be able to use the wishlist too?",
        explain: "Câu hỏi gián tiếp <b>Could you tell me whether + S + V?</b> – lịch sự hơn hỏi trực tiếp, trật tự từ như câu khẳng định (Ngày 51). <b>should be able to + V</b>."
      },
      {
        sentence: "Just to confirm, you mean the list should stay saved even after the user logs out, right?",
        explain: "Cách diễn đạt lại để kiểm tra hiểu ý: <b>Just to confirm, you mean..., right?</b> (Ngày 52). <b>stay + adj/V3</b> (<b>stay saved</b>) = vẫn ở trạng thái."
      },
      {
        sentence: "I also wanted to know what should happen when a saved product goes out of stock.",
        explain: "Câu hỏi gián tiếp với từ để hỏi: <b>I wanted to know what + should + V</b> – hỏi về trường hợp biên (edge case, Ngày 53). <b>go out of stock</b> = hết hàng."
      },
      {
        sentence: "Sorry, the connection dropped for a second. Could you repeat the last part about notifications?",
        explain: "Mẫu xin nhắc lại lịch sự: <b>Sorry, ... Could you repeat...?</b> (Ngày 54). Quá khứ đơn <b>dropped</b> giải thích lý do."
      },
      {
        sentence: "We agreed on three acceptance criteria, and Sarah added them to the ticket.",
        explain: "<b>agree on + danh từ</b> = thống nhất về điều gì. <b>criteria</b> là số nhiều của <b>criterion</b>, nên dùng <b>them</b>."
      },
      {
        sentence: "Then she asked how long it would take, and I said it might take about five days.",
        explain: "Câu tường thuật: <b>asked how long it would take</b> (lùi <b>will → would</b>). Động từ khuyết thiếu <b>might</b> diễn tả estimate chưa chắc chắn (Ngày 57–58)."
      },
      {
        sentence: "I can't promise an exact date yet, because the notification part depends on another team.",
        explain: "<b>can't + V ... yet</b> = chưa thể. <b>because + mệnh đề</b> giải thích sự không chắc chắn (dependency) – ôn Ngày 58."
      },
      {
        sentence: "If we leave notifications for the next sprint, we'll be able to ship the basic version by Friday.",
        explain: "<b>Câu điều kiện loại 1</b>: <b>If + hiện tại đơn, will + V</b> để đưa ra phương án kịp deadline (Ngày 61). <b>will be able to</b> = sẽ có thể; <b>by + thời điểm</b> = trước/chậm nhất."
      }
    ],
    speaking: [
      {
        cues: "new feature request / first step",
        question: "What's the first thing you do when you get a new feature request?",
        vi: "Việc đầu tiên bạn làm khi nhận một yêu cầu tính năng mới là gì?",
        hint: "Dùng <b>Before I start, I ask + O + if...</b> (Ngày 50)"
      },
      {
        cues: "unclear requirement / ask politely",
        question: "How do you politely ask your PM about a requirement that isn't clear?",
        vi: "Bạn hỏi PM một cách lịch sự về một yêu cầu chưa rõ như thế nào?",
        hint: "Dùng câu hỏi gián tiếp <b>Could you tell me whether/what...?</b> (Ngày 51)"
      },
      {
        cues: "confirm / understood correctly",
        question: "How do you check that you've understood the requirements correctly?",
        vi: "Bạn kiểm tra xem mình đã hiểu đúng yêu cầu chưa bằng cách nào?",
        hint: "Dùng <b>Just to confirm, you mean..., right?</b> (Ngày 52)"
      },
      {
        cues: "edge case / out of stock / handle",
        question: "Which edge cases do you usually ask about before you start coding?",
        vi: "Bạn thường hỏi về những trường hợp biên nào trước khi bắt đầu code?",
        hint: "Dùng <b>I want to know what should happen when...</b> (Ngày 53)"
      },
      {
        cues: "didn't hear / video call / repeat",
        question: "What do you say when you don't hear something clearly on a video call?",
        vi: "Bạn nói gì khi không nghe rõ điều gì đó trong cuộc gọi video?",
        hint: "Dùng <b>Sorry, ... Could you repeat...?</b> (Ngày 54)"
      },
      {
        cues: "how long / estimate / not sure",
        question: "How do you answer when someone asks how long a task will take and you're not sure?",
        vi: "Bạn trả lời thế nào khi ai đó hỏi một việc mất bao lâu mà bạn không chắc?",
        hint: "Dùng <b>It might/could take..., because... depends on...</b> (Ngày 57–58)"
      },
      {
        cues: "tight deadline / option / if",
        question: "If a deadline is too tight, what options would you suggest to your PM?",
        vi: "Nếu deadline quá gấp, bạn sẽ đề xuất những phương án nào với PM?",
        hint: "Dùng điều kiện loại 1 <b>If we + V..., we'll be able to...</b> (Ngày 61)"
      }
    ]
  },
  {
    date: "2027-02-11",
    topic: "Ôn tuần 7: Giải thích kỹ thuật (Review: Explaining Technical Work)",
    sentences: [
      {
        en: "This week a new backend developer named Minh joined our team, and David asked me to walk him through the codebase.",
        ipa: "/ðɪs wiːk ə nuː ˈbækˌɛnd dɪˈvɛləpər neɪmd mɪn dʒɔɪnd ˈaʊər tiːm, ənd ˈdeɪvɪd æskt mi tu wɔːk hɪm θruː ðə ˈkoʊdbeɪs/",
        vi: "Tuần này một backend developer mới tên Minh vào nhóm, và David nhờ tôi hướng dẫn cậu ấy làm quen với codebase."
      },
      {
        en: "First, I showed him a diagram of our architecture, which is made up of several small services.",
        ipa: "/fɜːrst, aɪ ʃoʊd hɪm ə ˈdaɪəɡræm ʌv ˈaʊər ˈɑːrkɪtɛktʃər, wɪtʃ ɪz meɪd ʌp ʌv ˈsɛvərəl smɔːl ˈsɜːrvɪsɪz/",
        vi: "Đầu tiên, tôi cho cậu ấy xem sơ đồ kiến trúc hệ thống, gồm nhiều service nhỏ."
      },
      {
        en: "Each service is deployed separately, so a problem in one part doesn't bring down the whole app.",
        ipa: "/iːtʃ ˈsɜːrvɪs ɪz dɪˈplɔɪd ˈsɛpərətli, soʊ ə ˈprɑːbləm ɪn wʌn pɑːrt ˈdʌzənt brɪŋ daʊn ðə hoʊl æp/",
        vi: "Mỗi service được deploy riêng, nên lỗi ở một phần không làm sập cả ứng dụng."
      },
      {
        en: "When a customer places an order, the request is first sent to the API gateway and then passed to the order service.",
        ipa: "/wɛn ə ˈkʌstəmər ˈpleɪsɪz ən ˈɔːrdər, ðə rɪˈkwɛst ɪz fɜːrst sɛnt tu ði ˌeɪpiːˈaɪ ˈɡeɪtweɪ ənd ðɛn pæst tu ði ˈɔːrdər ˈsɜːrvɪs/",
        vi: "Khi khách hàng đặt hàng, request trước tiên được gửi đến API gateway rồi sau đó được chuyển sang order service."
      },
      {
        en: "After that, the order data is stored in PostgreSQL, and a message is published to the queue.",
        ipa: "/ˈæftər ðæt, ði ˈɔːrdər ˈdeɪtə ɪz stɔːrd ɪn ˈpoʊstɡrɛs ˌkjuːˈɛl, ənd ə ˈmɛsɪdʒ ɪz ˈpʌblɪʃt tu ðə kjuː/",
        vi: "Sau đó, dữ liệu đơn hàng được lưu vào PostgreSQL, và một message được đẩy vào hàng đợi."
      },
      {
        en: "Then we opened the code together, and I explained how the controllers, services, and repositories are organized.",
        ipa: "/ðɛn wi ˈoʊpənd ðə koʊd təˈɡɛðər, ənd aɪ ɪkˈspleɪnd haʊ ðə kənˈtroʊlərz, ˈsɜːrvɪsɪz, ənd rɪˈpɑːzətɔːriz ɑːr ˈɔːrɡənaɪzd/",
        vi: "Sau đó chúng tôi cùng mở code, và tôi giải thích cách các controller, service và repository được tổ chức."
      },
      {
        en: "This function is called every time a payment is confirmed; that's why it has to be fast.",
        ipa: "/ðɪs ˈfʌŋkʃən ɪz kɔːld ˈɛvri taɪm ə ˈpeɪmənt ɪz kənˈfɜːrmd; ðæts waɪ ɪt hæz tu bi fæst/",
        vi: "Hàm này được gọi mỗi khi một khoản thanh toán được xác nhận; đó là lý do nó phải chạy nhanh."
      },
      {
        en: "Minh asked a lot of good questions, so I suggested that he write them down in our team wiki.",
        ipa: "/mɪn æskt ə lɑːt ʌv ɡʊd ˈkwɛstʃənz, soʊ aɪ səɡˈdʒɛstɪd ðæt hi raɪt ðɛm daʊn ɪn ˈaʊər tiːm ˈwɪki/",
        vi: "Minh hỏi rất nhiều câu hay, nên tôi gợi ý cậu ấy ghi lại vào wiki của nhóm."
      },
      {
        en: "To keep it simple, I compared the message queue to a to-do list that several workers share.",
        ipa: "/tu kiːp ɪt ˈsɪmpəl, aɪ kəmˈpɛrd ðə ˈmɛsɪdʒ kjuː tu ə tə ˈduː lɪst ðæt ˈsɛvərəl ˈwɜːrkərz ʃɛr/",
        vi: "Để dễ hiểu, tôi so sánh hàng đợi message với một danh sách việc cần làm mà nhiều worker cùng dùng chung."
      },
      {
        en: "By the end of the day, his environment was fully set up, and he was given his first small ticket.",
        ipa: "/baɪ ði ɛnd ʌv ðə deɪ, hɪz ɪnˈvaɪrənmənt wəz ˈfʊli sɛt ʌp, ənd hi wəz ˈɡɪvən hɪz fɜːrst smɔːl ˈtɪkɪt/",
        vi: "Đến cuối ngày, môi trường của cậu ấy đã được cài đặt xong, và cậu ấy được giao ticket nhỏ đầu tiên."
      }
    ],
    vocabulary: [
      { word: "walk someone through", ipa: "/wɔːk ˈsʌmwʌn θruː/", type: "phrasal verb", meaning: "hướng dẫn ai từng bước" },
      { word: "codebase", ipa: "/ˈkoʊdbeɪs/", type: "n", meaning: "toàn bộ mã nguồn của dự án" },
      { word: "architecture", ipa: "/ˈɑːrkɪtɛktʃər/", type: "n", meaning: "kiến trúc (hệ thống)" },
      { word: "be made up of", ipa: "/bi meɪd ʌp ʌv/", type: "phrase", meaning: "được tạo thành từ, gồm" },
      { word: "deploy", ipa: "/dɪˈplɔɪ/", type: "v", meaning: "triển khai (lên server)" },
      { word: "bring down", ipa: "/brɪŋ daʊn/", type: "phrasal verb", meaning: "làm sập (hệ thống)" },
      { word: "place an order", ipa: "/pleɪs ən ˈɔːrdər/", type: "phrase", meaning: "đặt hàng" },
      { word: "API gateway", ipa: "/ˌeɪpiːˈaɪ ˈɡeɪtweɪ/", type: "n", meaning: "cổng API (điểm nhận request đầu tiên)" },
      { word: "queue", ipa: "/kjuː/", type: "n", meaning: "hàng đợi" },
      { word: "repository", ipa: "/rɪˈpɑːzətɔːri/", type: "n", meaning: "lớp truy cập dữ liệu; kho mã" },
      { word: "every time", ipa: "/ˈɛvri taɪm/", type: "conj", meaning: "mỗi khi" },
      { word: "that's why", ipa: "/ðæts waɪ/", type: "phrase", meaning: "đó là lý do tại sao" },
      { word: "keep it simple", ipa: "/kiːp ɪt ˈsɪmpəl/", type: "phrase", meaning: "giải thích cho đơn giản" },
      { word: "compare A to B", ipa: "/kəmˈpɛr eɪ tu biː/", type: "phrase", meaning: "ví A như B" }
    ],
    grammar: [
      {
        sentence: "This week a new backend developer named Minh joined our team, and David asked me to walk him through the codebase.",
        explain: "Phân từ II <b>named Minh</b> = mệnh đề quan hệ rút gọn (<b>who is named</b>). <b>walk + O + through + danh từ</b> = dẫn ai đi qua từng phần (Ngày 67)."
      },
      {
        sentence: "First, I showed him a diagram of our architecture, which is made up of several small services.",
        explain: "Mệnh đề quan hệ không xác định <b>, which...</b> bổ sung thông tin. <b>be made up of</b> = gồm có, dùng khi mô tả kiến trúc (Ngày 64)."
      },
      {
        sentence: "Each service is deployed separately, so a problem in one part doesn't bring down the whole app.",
        explain: "<b>Bị động hiện tại đơn</b> <b>is deployed</b> (ôn Dev tuần 7). <b>Each + danh từ số ít</b> + động từ số ít. <b>so</b> chỉ kết quả."
      },
      {
        sentence: "When a customer places an order, the request is first sent to the API gateway and then passed to the order service.",
        explain: "Chuỗi bị động <b>is first sent... and then passed</b> (không lặp <b>is</b>) mô tả luồng request (Ngày 65). Từ nối trình tự <b>first... then...</b>."
      },
      {
        sentence: "After that, the order data is stored in PostgreSQL, and a message is published to the queue.",
        explain: "Từ nối <b>After that</b> + hai mệnh đề bị động <b>is stored / is published</b> mô tả luồng dữ liệu (Ngày 66). Chú ý <b>data</b> thường đi với động từ số ít."
      },
      {
        sentence: "Then we opened the code together, and I explained how the controllers, services, and repositories are organized.",
        explain: "<b>explain how + S + V</b> (câu hỏi gián tiếp, không đảo ngữ). Mệnh đề phụ dùng bị động <b>are organized</b>."
      },
      {
        sentence: "This function is called every time a payment is confirmed; that's why it has to be fast.",
        explain: "<b>every time + mệnh đề</b> = mỗi khi. Hai động từ bị động <b>is called / is confirmed</b>. <b>that's why + mệnh đề</b> nối kết quả (Ngày 67)."
      },
      {
        sentence: "Minh asked a lot of good questions, so I suggested that he write them down in our team wiki.",
        explain: "<b>suggest that + S + V nguyên mẫu</b> (<b>he write</b>, không thêm -s). Phrasal verb <b>write down</b>, đại từ <b>them</b> đứng giữa."
      },
      {
        sentence: "To keep it simple, I compared the message queue to a to-do list that several workers share.",
        explain: "<b>To + V</b> chỉ mục đích. <b>compare A to B</b> = ví A như B – kỹ thuật giải thích cho người không chuyên (Ngày 68). Mệnh đề quan hệ <b>that several workers share</b>."
      },
      {
        sentence: "By the end of the day, his environment was fully set up, and he was given his first small ticket.",
        explain: "<b>Bị động quá khứ đơn</b> <b>was set up / was given</b>. <b>be given + vật</b> = được giao/được đưa cái gì. <b>By the end of...</b> = trước cuối..."
      }
    ],
    speaking: [
      {
        cues: "new teammate / codebase / where to start",
        question: "If a new teammate joined your project, where would you start when walking them through the codebase?",
        vi: "Nếu có đồng đội mới vào dự án, bạn sẽ bắt đầu từ đâu khi hướng dẫn họ làm quen với codebase?",
        hint: "Dùng <b>First, I would show them... , which is made up of...</b> (Ngày 64, 67)"
      },
      {
        cues: "architecture / your app / made up of",
        question: "Can you briefly describe the architecture of an app you work on?",
        vi: "Bạn có thể mô tả ngắn gọn kiến trúc của một ứng dụng bạn đang làm không?",
        hint: "Dùng <b>It is made up of...</b> và bị động <b>Each... is deployed/hosted...</b> (Ngày 64)"
      },
      {
        cues: "request / user clicks / what happens",
        question: "What happens to a request after a user clicks a button in your app?",
        vi: "Chuyện gì xảy ra với một request sau khi người dùng bấm nút trong ứng dụng của bạn?",
        hint: "Dùng bị động + từ nối <b>The request is first sent to..., then passed to...</b> (Ngày 65)"
      },
      {
        cues: "data / stored / where",
        question: "Where is the data stored in your system, and how does it move between services?",
        vi: "Dữ liệu trong hệ thống của bạn được lưu ở đâu, và nó di chuyển giữa các service như thế nào?",
        hint: "Dùng <b>After that, the data is stored in... and... is published to...</b> (Ngày 66)"
      },
      {
        cues: "important function / why / fast",
        question: "Which part of your code is the most critical, and why?",
        vi: "Phần nào trong code của bạn quan trọng nhất, và tại sao?",
        hint: "Dùng <b>This... is called every time...; that's why...</b> (Ngày 67)"
      },
      {
        cues: "non-technical / explain / compare",
        question: "How would you explain a technical idea, like a queue or a cache, to someone non-technical?",
        vi: "Bạn sẽ giải thích một khái niệm kỹ thuật, như hàng đợi hoặc cache, cho người không chuyên thế nào?",
        hint: "Dùng <b>To keep it simple, I'd compare A to B...</b> (Ngày 68)"
      },
      {
        cues: "first day / new job / given",
        question: "What were you given or shown on your first day in a new team?",
        vi: "Ngày đầu tiên vào một nhóm mới, bạn được giao hoặc được cho xem những gì?",
        hint: "Dùng bị động quá khứ <b>I was given/shown...</b> (Ngày 26 và Dev tuần 7)"
      }
    ]
  },
  {
    date: "2027-02-12",
    topic: "Một ngày làm việc trọn vẹn (A Full Workday in English)",
    sentences: [
      {
        en: "My day starts at nine with a fifteen-minute standup, where I share what I did yesterday and what I'm working on today.",
        ipa: "/maɪ deɪ stɑːrts æt naɪn wɪð ə ˌfɪfˈtiːn ˈmɪnɪt ˈstændʌp, wɛr aɪ ʃɛr wʌt aɪ dɪd ˈjɛstərdeɪ ənd wʌt aɪm ˈwɜːrkɪŋ ɑːn təˈdeɪ/",
        vi: "Ngày làm việc của tôi bắt đầu lúc chín giờ với buổi standup mười lăm phút, nơi tôi chia sẻ hôm qua đã làm gì và hôm nay đang làm gì."
      },
      {
        en: "Right after the standup, Mai reported that some users couldn't log in on the mobile app.",
        ipa: "/raɪt ˈæftər ðə ˈstændʌp, maɪ rɪˈpɔːrtɪd ðæt sʌm ˈjuːzərz ˈkʊdənt lɔːɡ ɪn ɑːn ðə ˈmoʊbəl æp/",
        vi: "Ngay sau standup, Mai báo rằng một số người dùng không đăng nhập được trên ứng dụng di động."
      },
      {
        en: "While I was going through the logs, I noticed that their login tokens had expired too early.",
        ipa: "/waɪl aɪ wəz ˈɡoʊɪŋ θruː ðə lɔːɡz, aɪ ˈnoʊtɪst ðæt ðɛr ˈlɔːɡɪn ˈtoʊkənz hæd ɪkˈspaɪərd tuː ˈɜːrli/",
        vi: "Trong lúc rà log, tôi nhận thấy token đăng nhập của họ đã hết hạn quá sớm."
      },
      {
        en: "It turned out that someone had changed a config value by mistake, so I fixed it within an hour.",
        ipa: "/ɪt tɜːrnd aʊt ðæt ˈsʌmwʌn hæd tʃeɪndʒd ə ˈkɑːnfɪɡ ˈvæljuː baɪ mɪˈsteɪk, soʊ aɪ fɪkst ɪt wɪˈðɪn ən ˈaʊər/",
        vi: "Hóa ra có người đã vô tình đổi một giá trị cấu hình, nên tôi sửa nó trong vòng một giờ."
      },
      {
        en: "In the afternoon, Sarah asked me to add a filter to the order history page, but some details weren't clear.",
        ipa: "/ɪn ði ˌæftərˈnuːn, ˈsɛrə æskt mi tu æd ə ˈfɪltər tu ði ˈɔːrdər ˈhɪstəri peɪdʒ, bʌt sʌm ˈdiːteɪlz wɜːrnt klɪr/",
        vi: "Buổi chiều, Sarah nhờ tôi thêm bộ lọc vào trang lịch sử đơn hàng, nhưng một số chi tiết chưa rõ."
      },
      {
        en: "I asked her which fields users would like to filter by and whether the filter should work on old orders too.",
        ipa: "/aɪ æskt hɜːr wɪtʃ fiːldz ˈjuːzərz wʊd laɪk tu ˈfɪltər baɪ ənd ˈwɛðər ðə ˈfɪltər ʃʊd wɜːrk ɑːn oʊld ˈɔːrdərz tuː/",
        vi: "Tôi hỏi chị ấy người dùng muốn lọc theo những trường nào và bộ lọc có cần áp dụng cho cả đơn hàng cũ không."
      },
      {
        en: "Based on her answers, I estimated three days, although it could take longer if the database query is slow.",
        ipa: "/beɪst ɑːn hɜːr ˈænsərz, aɪ ˈɛstɪmeɪtɪd θriː deɪz, ɔːlˈðoʊ ɪt kʊd teɪk ˈlɔːŋɡər ɪf ðə ˈdeɪtəbeɪs ˈkwɪri ɪz sloʊ/",
        vi: "Dựa trên câu trả lời của chị ấy, tôi ước tính ba ngày, dù có thể lâu hơn nếu câu truy vấn database chạy chậm."
      },
      {
        en: "Later, Tom wanted to know how the new endpoint works, so I explained that the data is cached for five minutes.",
        ipa: "/ˈleɪtər, tɑːm ˈwɑːntɪd tu noʊ haʊ ðə nuː ˈɛndpɔɪnt wɜːrks, soʊ aɪ ɪkˈspleɪnd ðæt ðə ˈdeɪtə ɪz kæʃt fɔːr faɪv ˈmɪnɪts/",
        vi: "Sau đó, Tom muốn biết endpoint mới hoạt động thế nào, nên tôi giải thích rằng dữ liệu được cache trong năm phút."
      },
      {
        en: "Before logging off, I posted an end-of-day update in Slack: 'Login bug fixed, filter ticket estimated, work starts on Monday.'",
        ipa: "/bɪˈfɔːr ˈlɔːɡɪŋ ɔːf, aɪ ˈpoʊstɪd ən ˌɛnd əv ˈdeɪ ˈʌpdeɪt ɪn slæk: ˈlɔːɡɪn bʌɡ fɪkst, ˈfɪltər ˈtɪkɪt ˈɛstɪmeɪtɪd, wɜːrk stɑːrts ɑːn ˈmʌndeɪ/",
        vi: "Trước khi nghỉ, tôi đăng cập nhật cuối ngày lên Slack: 'Đã sửa bug đăng nhập, đã ước tính ticket bộ lọc, thứ Hai bắt đầu làm.'"
      },
      {
        en: "It was a busy day, but I handled every conversation in English, and that made me feel really proud.",
        ipa: "/ɪt wəz ə ˈbɪzi deɪ, bʌt aɪ ˈhændəld ˈɛvri ˌkɑːnvərˈseɪʃən ɪn ˈɪŋɡlɪʃ, ənd ðæt meɪd mi fiːl ˈrɪli praʊd/",
        vi: "Đó là một ngày bận rộn, nhưng tôi đã xử lý mọi cuộc trò chuyện bằng tiếng Anh, và điều đó khiến tôi thật sự tự hào."
      }
    ],
    vocabulary: [
      { word: "right after", ipa: "/raɪt ˈæftər/", type: "phrase", meaning: "ngay sau khi" },
      { word: "log in", ipa: "/lɔːɡ ɪn/", type: "phrasal verb", meaning: "đăng nhập" },
      { word: "login token", ipa: "/ˈlɔːɡɪn ˈtoʊkən/", type: "n", meaning: "mã xác thực đăng nhập" },
      { word: "expire", ipa: "/ɪkˈspaɪər/", type: "v", meaning: "hết hạn" },
      { word: "config value", ipa: "/ˈkɑːnfɪɡ ˈvæljuː/", type: "n", meaning: "giá trị cấu hình" },
      { word: "by mistake", ipa: "/baɪ mɪˈsteɪk/", type: "phrase", meaning: "do nhầm lẫn, vô tình" },
      { word: "filter by", ipa: "/ˈfɪltər baɪ/", type: "phrasal verb", meaning: "lọc theo" },
      { word: "based on", ipa: "/beɪst ɑːn/", type: "phrase", meaning: "dựa trên" },
      { word: "estimate", ipa: "/ˈɛstɪmeɪt/", type: "v", meaning: "ước tính (thời gian, công sức)" },
      { word: "database query", ipa: "/ˈdeɪtəbeɪs ˈkwɪri/", type: "n", meaning: "câu truy vấn cơ sở dữ liệu" },
      { word: "endpoint", ipa: "/ˈɛndpɔɪnt/", type: "n", meaning: "điểm cuối API (một URL cụ thể)" },
      { word: "cache", ipa: "/kæʃ/", type: "v/n", meaning: "lưu tạm (bộ nhớ đệm)" },
      { word: "log off", ipa: "/lɔːɡ ɔːf/", type: "phrasal verb", meaning: "đăng xuất, nghỉ làm (kết thúc ngày)" },
      { word: "end-of-day update", ipa: "/ˌɛnd əv ˈdeɪ ˈʌpdeɪt/", type: "n", meaning: "cập nhật cuối ngày" },
      { word: "handle", ipa: "/ˈhændəl/", type: "v", meaning: "xử lý, đảm đương" }
    ],
    grammar: [
      {
        sentence: "My day starts at nine with a fifteen-minute standup, where I share what I did yesterday and what I'm working on today.",
        explain: "<b>Hiện tại đơn</b> cho lịch trình (<b>starts</b>). Tính từ ghép <b>fifteen-minute</b> (danh từ không thêm -s). Mệnh đề <b>what + S + V</b> kết hợp quá khứ đơn và hiện tại tiếp diễn (Dev tuần 1–2)."
      },
      {
        sentence: "Right after the standup, Mai reported that some users couldn't log in on the mobile app.",
        explain: "<b>report that + mệnh đề</b> – câu tường thuật lùi thì <b>can't → couldn't</b>. <b>Right after</b> nhấn mạnh là ngay sau."
      },
      {
        sentence: "While I was going through the logs, I noticed that their login tokens had expired too early.",
        explain: "<b>While + quá khứ tiếp diễn, quá khứ đơn</b> (Dev tuần 4). <b>Quá khứ hoàn thành</b> <b>had expired</b> cho việc xảy ra trước một mốc quá khứ khác."
      },
      {
        sentence: "It turned out that someone had changed a config value by mistake, so I fixed it within an hour.",
        explain: "<b>It turned out that + mệnh đề</b> = hóa ra là (Ngày 47). <b>within + khoảng thời gian</b> = trong vòng. <b>so</b> chỉ kết quả."
      },
      {
        sentence: "In the afternoon, Sarah asked me to add a filter to the order history page, but some details weren't clear.",
        explain: "<b>ask + O + to V</b>. <b>but</b> nối ý tương phản dẫn đến việc cần làm rõ yêu cầu (Dev tuần 5)."
      },
      {
        sentence: "I asked her which fields users would like to filter by and whether the filter should work on old orders too.",
        explain: "Hai câu hỏi gián tiếp nối bằng <b>and</b>: <b>which + N + S + V</b> và <b>whether + S + V</b> (Ngày 51). Giới từ <b>by</b> đứng cuối mệnh đề."
      },
      {
        sentence: "Based on her answers, I estimated three days, although it could take longer if the database query is slow.",
        explain: "<b>Based on...</b> mở đầu câu. <b>although</b> + modal <b>could</b> diễn tả sự không chắc chắn, kèm điều kiện <b>if + hiện tại đơn</b> (Dev tuần 6)."
      },
      {
        sentence: "Later, Tom wanted to know how the new endpoint works, so I explained that the data is cached for five minutes.",
        explain: "Câu hỏi gián tiếp <b>wanted to know how + S + V</b>. <b>Bị động</b> <b>is cached</b> để giải thích hệ thống (Dev tuần 7); giữ hiện tại vì đó vẫn là sự thật."
      },
      {
        sentence: "Before logging off, I posted an end-of-day update in Slack: 'Login bug fixed, filter ticket estimated, work starts on Monday.'",
        explain: "<b>Before + V-ing</b>. Văn phong cập nhật ngắn kiểu Slack: lược bỏ <b>is/has been</b> (<b>bug fixed</b> = the bug has been fixed) – ôn Ngày 33."
      },
      {
        sentence: "It was a busy day, but I handled every conversation in English, and that made me feel really proud.",
        explain: "<b>make + O + V nguyên mẫu + adj</b> (<b>made me feel proud</b>). <b>every + danh từ số ít</b>. <b>but</b> và <b>and</b> nối ba mệnh đề."
      }
    ],
    speaking: [
      {
        cues: "typical workday / start / standup",
        question: "How does a typical workday start for you?",
        vi: "Một ngày làm việc điển hình của bạn bắt đầu như thế nào?",
        hint: "Dùng <b>My day starts at... with..., where I share what I did... and what I'm...</b>"
      },
      {
        cues: "urgent bug / morning / react",
        question: "What do you do when an urgent bug is reported in the middle of your day?",
        vi: "Bạn làm gì khi có một bug khẩn được báo giữa ngày làm việc?",
        hint: "Dùng <b>While I was + V-ing, I noticed that...</b> và <b>It turned out that...</b> (Dev tuần 4)"
      },
      {
        cues: "unclear task / questions / PM",
        question: "What questions would you ask if your PM gave you a task with unclear details?",
        vi: "Bạn sẽ hỏi những câu gì nếu PM giao một việc có chi tiết chưa rõ?",
        hint: "Dùng câu hỏi gián tiếp <b>I'd ask which/whether...</b> (Dev tuần 5)"
      },
      {
        cues: "estimate / risk / longer",
        question: "How do you give an estimate when there's a risk the task could take longer?",
        vi: "Bạn đưa ra ước tính thế nào khi có rủi ro công việc kéo dài hơn?",
        hint: "Dùng <b>I'd estimate..., although it could... if...</b> (Dev tuần 6)"
      },
      {
        cues: "explain / endpoint / teammate",
        question: "How would you explain how one of your features works to a frontend teammate?",
        vi: "Bạn sẽ giải thích cách một tính năng của bạn hoạt động cho đồng đội frontend như thế nào?",
        hint: "Dùng bị động <b>The data is + V3...</b> (Dev tuần 7)"
      },
      {
        cues: "end-of-day update / Slack / write",
        question: "What would you write in a short end-of-day update for your team?",
        vi: "Bạn sẽ viết gì trong một cập nhật ngắn cuối ngày cho nhóm?",
        hint: "Dùng văn phong rút gọn <b>X fixed, Y in progress, Z starts...</b> (Ngày 33)"
      },
      {
        cues: "proud / workday / English",
        question: "Describe a workday when you felt proud of how you communicated in English.",
        vi: "Hãy kể về một ngày làm việc mà bạn thấy tự hào về cách mình giao tiếp bằng tiếng Anh.",
        hint: "Dùng <b>It was a... day, but I..., and that made me feel...</b>"
      }
    ]
  },
  {
    date: "2027-02-13",
    topic: "Tổng ôn giai đoạn 1: Từ vựng & Ngữ pháp (Phase 1 Review 1)",
    sentences: [
      {
        en: "In the first week, I practiced introducing myself with the present simple: 'I work on the backend, and I mainly use Node.js.'",
        ipa: "/ɪn ðə fɜːrst wiːk, aɪ ˈpræktɪst ˌɪntrəˈduːsɪŋ maɪˈsɛlf wɪð ðə ˈprɛzənt ˈsɪmpəl: aɪ wɜːrk ɑːn ðə ˈbækˌɛnd, ənd aɪ ˈmeɪnli juːz noʊd ˌdʒeɪˈɛs/",
        vi: "Ở tuần đầu, tôi luyện giới thiệu bản thân bằng thì hiện tại đơn: 'Tôi làm phần backend, và chủ yếu dùng Node.js.'"
      },
      {
        en: "I also learned to use the present continuous for current tasks, like 'I'm currently working on the search feature.'",
        ipa: "/aɪ ˈɔːlsoʊ lɜːrnd tu juːz ðə ˈprɛzənt kənˈtɪnjuəs fɔːr ˈkɜːrənt tæsks, laɪk aɪm ˈkɜːrəntli ˈwɜːrkɪŋ ɑːn ðə sɜːrtʃ ˈfiːtʃər/",
        vi: "Tôi cũng học cách dùng thì hiện tại tiếp diễn cho việc đang làm, ví dụ 'Hiện tôi đang làm tính năng tìm kiếm.'"
      },
      {
        en: "For standups, the key is choosing between 'I finished it yesterday' and 'I've already finished it.'",
        ipa: "/fɔːr ˈstændʌps, ðə kiː ɪz ˈtʃuːzɪŋ bɪˈtwiːn aɪ ˈfɪnɪʃt ɪt ˈjɛstərdeɪ ənd aɪv ɔːlˈrɛdi ˈfɪnɪʃt ɪt/",
        vi: "Với standup, điểm mấu chốt là chọn giữa 'Tôi đã làm xong hôm qua' và 'Tôi đã làm xong rồi.'"
      },
      {
        en: "When something stops me, I say 'I'm blocked by...' and ask for help early instead of waiting.",
        ipa: "/wɛn ˈsʌmθɪŋ stɑːps mi, aɪ seɪ aɪm blɑːkt baɪ ənd æsk fɔːr hɛlp ˈɜːrli ɪnˈstɛd ʌv ˈweɪtɪŋ/",
        vi: "Khi có gì đó cản trở, tôi nói 'Tôi đang bị chặn bởi...' và nhờ giúp đỡ sớm thay vì chờ đợi."
      },
      {
        en: "In progress updates, I use 'going to' for plans and 'will' for promises, such as 'It'll be ready by Friday.'",
        ipa: "/ɪn ˈprɑːɡrɛs ˈʌpdeɪts, aɪ juːz ˈɡoʊɪŋ tu fɔːr plænz ənd wɪl fɔːr ˈprɑːmɪsɪz, sʌtʃ æz ɪtəl bi ˈrɛdi baɪ ˈfraɪdeɪ/",
        vi: "Khi cập nhật tiến độ, tôi dùng 'going to' cho kế hoạch và 'will' cho lời hứa, ví dụ 'Nó sẽ xong trước thứ Sáu.'"
      },
      {
        en: "To describe a bug clearly, I list the steps in order and include both the expected and the actual results.",
        ipa: "/tu dɪˈskraɪb ə bʌɡ ˈklɪrli, aɪ lɪst ðə stɛps ɪn ˈɔːrdər ənd ɪnˈkluːd boʊθ ði ɪkˈspɛktɪd ənd ði ˈæktʃuəl rɪˈzʌlts/",
        vi: "Để mô tả bug rõ ràng, tôi liệt kê các bước theo thứ tự và ghi cả kết quả mong đợi lẫn kết quả thực tế."
      },
      {
        en: "The past continuous helps me tell the story of an incident: 'The server was restarting when the error appeared.'",
        ipa: "/ðə pæst kənˈtɪnjuəs hɛlps mi tɛl ðə ˈstɔːri ʌv ən ˈɪnsɪdənt: ðə ˈsɜːrvər wəz riːˈstɑːrtɪŋ wɛn ði ˈɛrər əˈpɪrd/",
        vi: "Thì quá khứ tiếp diễn giúp tôi kể lại một sự cố: 'Server đang khởi động lại thì lỗi xuất hiện.'"
      },
      {
        en: "Indirect questions like 'Do you know where the config file is?' sound much more polite than direct ones.",
        ipa: "/ˌɪndəˈrɛkt ˈkwɛstʃənz laɪk du ju noʊ wɛr ðə ˈkɑːnfɪɡ faɪl ɪz saʊnd mʌtʃ mɔːr pəˈlaɪt ðæn dəˈrɛkt wʌnz/",
        vi: "Câu hỏi gián tiếp như 'Bạn có biết file cấu hình ở đâu không?' nghe lịch sự hơn nhiều so với câu hỏi trực tiếp."
      },
      {
        en: "When I estimate, I use modals to show how sure I am, for example 'It might take two days if the API changes.'",
        ipa: "/wɛn aɪ ˈɛstɪmeɪt, aɪ juːz ˈmoʊdəlz tu ʃoʊ haʊ ʃʊr aɪ æm, fɔːr ɪɡˈzæmpəl ɪt maɪt teɪk tuː deɪz ɪf ði ˌeɪpiːˈaɪ ˈtʃeɪndʒɪz/",
        vi: "Khi ước tính, tôi dùng động từ khuyết thiếu để cho thấy mình chắc chắn đến đâu, ví dụ 'Có thể mất hai ngày nếu API thay đổi.'"
      },
      {
        en: "Finally, the passive voice is useful for explaining systems: 'The data is validated and then saved to the database.'",
        ipa: "/ˈfaɪnəli, ðə ˈpæsɪv vɔɪs ɪz ˈjuːsfəl fɔːr ɪkˈspleɪnɪŋ ˈsɪstəmz: ðə ˈdeɪtə ɪz ˈvælɪdeɪtɪd ənd ðɛn seɪvd tu ðə ˈdeɪtəbeɪs/",
        vi: "Cuối cùng, câu bị động rất hữu ích để giải thích hệ thống: 'Dữ liệu được kiểm tra hợp lệ rồi lưu vào database.'"
      }
    ],
    vocabulary: [
      { word: "onboarding", ipa: "/ˈɑːnbɔːrdɪŋ/", type: "n", meaning: "quá trình hội nhập nhân viên mới (Ngày 26)" },
      { word: "standup", ipa: "/ˈstændʌp/", type: "n", meaning: "buổi họp đứng ngắn hằng ngày (Ngày 29)" },
      { word: "be blocked by", ipa: "/bi blɑːkt baɪ/", type: "phrase", meaning: "bị chặn, bị kẹt vì (Ngày 31)" },
      { word: "progress update", ipa: "/ˈprɑːɡrɛs ˈʌpdeɪt/", type: "n", meaning: "cập nhật tiến độ (Ngày 36)" },
      { word: "ship", ipa: "/ʃɪp/", type: "v", meaning: "phát hành tính năng (Ngày 38)" },
      { word: "steps to reproduce", ipa: "/stɛps tu ˌriːprəˈduːs/", type: "n", meaning: "các bước tái hiện lỗi (Ngày 44)" },
      { word: "expected / actual result", ipa: "/ɪkˈspɛktɪd ˈæktʃuəl rɪˈzʌlt/", type: "n", meaning: "kết quả mong đợi / thực tế (Ngày 44)" },
      { word: "severity", ipa: "/sɪˈvɛrəti/", type: "n", meaning: "mức độ nghiêm trọng (Ngày 45)" },
      { word: "root cause", ipa: "/ruːt kɔːz/", type: "n", meaning: "nguyên nhân gốc (Ngày 47)" },
      { word: "clarify", ipa: "/ˈklɛrəfaɪ/", type: "v", meaning: "làm rõ (Ngày 51)" },
      { word: "acceptance criteria", ipa: "/əkˈsɛptəns kraɪˈtɪriə/", type: "n", meaning: "tiêu chí nghiệm thu (Ngày 53)" },
      { word: "rough estimate", ipa: "/rʌf ˈɛstɪmət/", type: "n", meaning: "ước tính sơ bộ (Ngày 57)" },
      { word: "flag a delay", ipa: "/flæɡ ə dɪˈleɪ/", type: "phrase", meaning: "báo trước việc bị trễ (Ngày 59)" },
      { word: "request flow", ipa: "/rɪˈkwɛst floʊ/", type: "n", meaning: "luồng xử lý request (Ngày 65)" },
      { word: "validate", ipa: "/ˈvælɪdeɪt/", type: "v", meaning: "kiểm tra tính hợp lệ (Ngày 66)" }
    ],
    grammar: [
      {
        sentence: "In the first week, I practiced introducing myself with the present simple: 'I work on the backend, and I mainly use Node.js.'",
        explain: "Ôn <b>hiện tại đơn</b> cho công việc thường xuyên và sự thật (Ngày 22–23). <b>practice + V-ing</b> (không dùng to V)."
      },
      {
        sentence: "I also learned to use the present continuous for current tasks, like 'I'm currently working on the search feature.'",
        explain: "Ôn <b>hiện tại tiếp diễn</b> với <b>currently</b> cho việc đang làm trong giai đoạn này (Ngày 22, 29). <b>learn to + V</b>."
      },
      {
        sentence: "For standups, the key is choosing between 'I finished it yesterday' and 'I've already finished it.'",
        explain: "Ôn <b>quá khứ đơn</b> (có mốc thời gian <b>yesterday</b>) vs <b>hiện tại hoàn thành</b> (<b>already</b>, nhấn mạnh kết quả) – trọng tâm Dev tuần 2 (Ngày 29–30). <b>The key is + V-ing</b>."
      },
      {
        sentence: "When something stops me, I say 'I'm blocked by...' and ask for help early instead of waiting.",
        explain: "Ôn cụm báo blocker <b>I'm blocked by + N</b> (Ngày 31). <b>instead of + V-ing</b>. <b>When + hiện tại đơn</b> cho thói quen."
      },
      {
        sentence: "In progress updates, I use 'going to' for plans and 'will' for promises, such as 'It'll be ready by Friday.'",
        explain: "Ôn các dạng tương lai (Dev tuần 3, Ngày 36–38): <b>be going to</b> = kế hoạch có sẵn, <b>will</b> = lời hứa/quyết định. <b>by + thời điểm</b> = chậm nhất vào."
      },
      {
        sentence: "To describe a bug clearly, I list the steps in order and include both the expected and the actual results.",
        explain: "<b>To + V</b> chỉ mục đích. <b>both A and B</b> = cả A lẫn B. Ôn cách viết bug report: steps, expected, actual (Ngày 43–44)."
      },
      {
        sentence: "The past continuous helps me tell the story of an incident: 'The server was restarting when the error appeared.'",
        explain: "Ôn <b>quá khứ tiếp diễn + when + quá khứ đơn</b> (Ngày 46). <b>help + O + V nguyên mẫu</b> (<b>helps me tell</b>)."
      },
      {
        sentence: "Indirect questions like 'Do you know where the config file is?' sound much more polite than direct ones.",
        explain: "Ôn <b>câu hỏi gián tiếp</b>: sau <b>Do you know where...</b> dùng trật tự <b>S + V</b> (<b>the config file is</b>), không đảo (Dev tuần 5, Ngày 50–51). So sánh hơn <b>much more + adj + than</b>."
      },
      {
        sentence: "When I estimate, I use modals to show how sure I am, for example 'It might take two days if the API changes.'",
        explain: "Ôn <b>modals</b> chỉ mức độ chắc chắn (<b>will > should > might/could</b>) và <b>điều kiện loại 1</b> <b>if + hiện tại đơn</b> (Dev tuần 6, Ngày 57–58). <b>how sure I am</b> là mệnh đề gián tiếp."
      },
      {
        sentence: "Finally, the passive voice is useful for explaining systems: 'The data is validated and then saved to the database.'",
        explain: "Ôn <b>bị động hiện tại đơn</b> + từ nối <b>and then</b> để mô tả luồng dữ liệu (Dev tuần 7, Ngày 65–66). <b>useful for + V-ing</b>."
      }
    ],
    speaking: [
      {
        cues: "introduce / role / tech stack",
        question: "Can you introduce yourself and your role as you would to a new team?",
        vi: "Bạn có thể giới thiệu bản thân và vai trò của mình như khi gặp một nhóm mới không?",
        hint: "Dùng <b>hiện tại đơn</b> (<b>I work on... I mainly use...</b>) và <b>hiện tại tiếp diễn</b> (<b>I'm currently...</b>) (Ngày 22–23)"
      },
      {
        cues: "yesterday / already / standup",
        question: "Give a short standup update: what did you do yesterday, and what have you already finished this week?",
        vi: "Hãy cập nhật standup ngắn: hôm qua bạn làm gì, và tuần này bạn đã xong những gì?",
        hint: "Phân biệt <b>Yesterday I + V2</b> và <b>I've already + V3</b> (Ngày 29–30)"
      },
      {
        cues: "progress / PM / ready by",
        question: "How would you tell your PM when your current task will be ready?",
        vi: "Bạn sẽ báo PM khi nào việc hiện tại của bạn xong như thế nào?",
        hint: "Dùng <b>I'm going to...</b> và <b>It'll be ready by...</b> (Ngày 36)"
      },
      {
        cues: "bug report / steps / expected",
        question: "What information do you put in a good bug report?",
        vi: "Bạn đưa những thông tin gì vào một bug report tốt?",
        hint: "Dùng <b>First..., then...</b> và <b>The expected result is..., but the actual result is...</b> (Ngày 43–44)"
      },
      {
        cues: "incident / was happening / when",
        question: "What was happening when the last production incident started?",
        vi: "Chuyện gì đang diễn ra khi sự cố production gần nhất bắt đầu?",
        hint: "Dùng <b>quá khứ tiếp diễn + when + quá khứ đơn</b> (Ngày 46)"
      },
      {
        cues: "polite question / colleague / don't know",
        question: "How would you politely ask a colleague where something is in the codebase?",
        vi: "Bạn sẽ hỏi đồng nghiệp một cách lịch sự xem thứ gì đó nằm ở đâu trong codebase như thế nào?",
        hint: "Dùng câu hỏi gián tiếp <b>Do you know where... is?</b> (Ngày 50)"
      },
      {
        cues: "estimate / might / if",
        question: "How do you show how confident you are when you give an estimate?",
        vi: "Bạn thể hiện mức độ chắc chắn của mình thế nào khi đưa ra ước tính?",
        hint: "Dùng <b>It should/might take... if...</b> (Ngày 57–58)"
      },
      {
        cues: "system / passive / explain",
        question: "Using the passive voice, how would you explain what happens when a user signs up in your app?",
        vi: "Dùng câu bị động, bạn sẽ giải thích chuyện gì xảy ra khi người dùng đăng ký trong ứng dụng của bạn như thế nào?",
        hint: "Dùng <b>The data is + V3... and then + V3...</b> (Ngày 65–66)"
      }
    ]
  },
  {
    date: "2027-02-14",
    topic: "Tổng ôn giai đoạn 1: Luyện nói tổng hợp (Phase 1 Review 2)",
    sentences: [
      {
        en: "Although I was nervous when I first introduced myself to the team, standups have become a normal part of my day.",
        ipa: "/ɔːlˈðoʊ aɪ wəz ˈnɜːrvəs wɛn aɪ fɜːrst ˌɪntrəˈduːst maɪˈsɛlf tu ðə tiːm, ˈstændʌps hæv bɪˈkʌm ə ˈnɔːrməl pɑːrt ʌv maɪ deɪ/",
        vi: "Mặc dù tôi đã hồi hộp khi lần đầu giới thiệu bản thân với nhóm, giờ standup đã trở thành một phần bình thường trong ngày của tôi."
      },
      {
        en: "As soon as I find a blocker, I mention it in the standup so that the team can help me before it turns into a delay.",
        ipa: "/æz suːn æz aɪ faɪnd ə ˈblɑːkər, aɪ ˈmɛnʃən ɪt ɪn ðə ˈstændʌp soʊ ðæt ðə tiːm kæn hɛlp mi bɪˈfɔːr ɪt tɜːrnz ˈɪntuː ə dɪˈleɪ/",
        vi: "Ngay khi gặp vướng mắc, tôi nêu ra trong standup để nhóm có thể giúp trước khi nó biến thành sự chậm trễ."
      },
      {
        en: "When I report a bug, I describe the steps to reproduce it; in addition, I tell Sarah whether it will affect the release date.",
        ipa: "/wɛn aɪ rɪˈpɔːrt ə bʌɡ, aɪ dɪˈskraɪb ðə stɛps tu ˌriːprəˈduːs ɪt; ɪn əˈdɪʃən, aɪ tɛl ˈsɛrə ˈwɛðər ɪt wɪl əˈfɛkt ðə rɪˈliːs deɪt/",
        vi: "Khi báo bug, tôi mô tả các bước tái hiện; ngoài ra, tôi cho Sarah biết nó có ảnh hưởng đến ngày phát hành hay không."
      },
      {
        en: "No matter how simple a feature looks, I always clarify the acceptance criteria before I give an estimate.",
        ipa: "/noʊ ˈmætər haʊ ˈsɪmpəl ə ˈfiːtʃər lʊks, aɪ ˈɔːlweɪz ˈklɛrəfaɪ ði əkˈsɛptəns kraɪˈtɪriə bɪˈfɔːr aɪ ɡɪv ən ˈɛstɪmət/",
        vi: "Dù một tính năng trông đơn giản đến đâu, tôi luôn làm rõ tiêu chí nghiệm thu trước khi đưa ra ước tính."
      },
      {
        en: "Because the requirements were unclear last sprint, my estimate was too optimistic, and the task slipped by two days.",
        ipa: "/bɪˈkɔːz ðə rɪˈkwaɪərmənts wɜːr ʌnˈklɪr læst sprɪnt, maɪ ˈɛstɪmət wəz tuː ˌɑːptɪˈmɪstɪk, ənd ðə tæsk slɪpt baɪ tuː deɪz/",
        vi: "Vì yêu cầu ở sprint trước không rõ ràng, ước tính của tôi quá lạc quan, và công việc bị trễ hai ngày."
      },
      {
        en: "However, I flagged the delay early and offered Sarah two options, so she didn't get any surprises at the sprint review.",
        ipa: "/haʊˈɛvər, aɪ flæɡd ðə dɪˈleɪ ˈɜːrli ənd ˈɔːfərd ˈsɛrə tuː ˈɑːpʃənz, soʊ ʃi ˈdɪdənt ɡɛt ˈɛni sərˈpraɪzɪz æt ðə sprɪnt rɪˈvjuː/",
        vi: "Tuy nhiên, tôi đã báo trước việc trễ từ sớm và đưa cho Sarah hai phương án, nên chị ấy không bị bất ngờ ở buổi sprint review."
      },
      {
        en: "Whereas David prefers detailed diagrams, Sarah needs simple explanations, so I adjust how I describe the system for each of them.",
        ipa: "/wɛrˈæz ˈdeɪvɪd prɪˈfɜːrz dɪˈteɪld ˈdaɪəɡræmz, ˈsɛrə niːdz ˈsɪmpəl ˌɛkspləˈneɪʃənz, soʊ aɪ əˈdʒʌst haʊ aɪ dɪˈskraɪb ðə ˈsɪstəm fɔːr iːtʃ ʌv ðɛm/",
        vi: "Trong khi David thích sơ đồ chi tiết, Sarah lại cần giải thích đơn giản, nên tôi điều chỉnh cách mô tả hệ thống cho từng người."
      },
      {
        en: "If I don't understand a question during a code walkthrough, I ask the person to repeat it instead of guessing.",
        ipa: "/ɪf aɪ doʊnt ˌʌndərˈstænd ə ˈkwɛstʃən ˈdʊrɪŋ ə koʊd ˈwɔːkθruː, aɪ æsk ðə ˈpɜːrsən tu rɪˈpiːt ɪt ɪnˈstɛd ʌv ˈɡɛsɪŋ/",
        vi: "Nếu tôi không hiểu một câu hỏi trong lúc giới thiệu code, tôi nhờ người đó nhắc lại thay vì đoán."
      },
      {
        en: "Since the root cause of the last incident was explained clearly in the report, the same bug hasn't happened again.",
        ipa: "/sɪns ðə ruːt kɔːz ʌv ðə læst ˈɪnsɪdənt wəz ɪkˈspleɪnd ˈklɪrli ɪn ðə rɪˈpɔːrt, ðə seɪm bʌɡ ˈhæzənt ˈhæpənd əˈɡɛn/",
        vi: "Vì nguyên nhân gốc của sự cố lần trước đã được giải thích rõ trong báo cáo, lỗi tương tự chưa xảy ra lại."
      },
      {
        en: "Looking back on these seven weeks, I can now handle most daily conversations at work in English, even though I still make some mistakes.",
        ipa: "/ˈlʊkɪŋ bæk ɑːn ðiːz ˈsɛvən wiːks, aɪ kæn naʊ ˈhændəl moʊst ˈdeɪli ˌkɑːnvərˈseɪʃənz æt wɜːrk ɪn ˈɪŋɡlɪʃ, ˈiːvən ðoʊ aɪ stɪl meɪk sʌm mɪˈsteɪks/",
        vi: "Nhìn lại bảy tuần qua, giờ tôi có thể xử lý hầu hết các cuộc trò chuyện hằng ngày ở công ty bằng tiếng Anh, dù vẫn còn mắc một số lỗi."
      }
    ],
    vocabulary: [
      { word: "although", ipa: "/ɔːlˈðoʊ/", type: "conj", meaning: "mặc dù" },
      { word: "as soon as", ipa: "/æz suːn æz/", type: "conj", meaning: "ngay khi" },
      { word: "so that", ipa: "/soʊ ðæt/", type: "conj", meaning: "để mà (chỉ mục đích)" },
      { word: "turn into", ipa: "/tɜːrn ˈɪntuː/", type: "phrasal verb", meaning: "biến thành" },
      { word: "in addition", ipa: "/ɪn əˈdɪʃən/", type: "phrase", meaning: "ngoài ra, thêm vào đó" },
      { word: "no matter how", ipa: "/noʊ ˈmætər haʊ/", type: "phrase", meaning: "dù ... đến đâu" },
      { word: "optimistic", ipa: "/ˌɑːptɪˈmɪstɪk/", type: "adj", meaning: "lạc quan" },
      { word: "slip", ipa: "/slɪp/", type: "v", meaning: "bị trễ (so với kế hoạch)" },
      { word: "however", ipa: "/haʊˈɛvər/", type: "adv", meaning: "tuy nhiên" },
      { word: "whereas", ipa: "/wɛrˈæz/", type: "conj", meaning: "trong khi (đối lập)" },
      { word: "adjust", ipa: "/əˈdʒʌst/", type: "v", meaning: "điều chỉnh" },
      { word: "code walkthrough", ipa: "/koʊd ˈwɔːkθruː/", type: "n", meaning: "buổi đi qua, giải thích code" },
      { word: "since", ipa: "/sɪns/", type: "conj", meaning: "vì (đã biết lý do)" },
      { word: "look back on", ipa: "/lʊk bæk ɑːn/", type: "phrasal verb", meaning: "nhìn lại (quãng thời gian đã qua)" },
      { word: "even though", ipa: "/ˈiːvən ðoʊ/", type: "conj", meaning: "mặc dù (nhấn mạnh hơn although)" }
    ],
    grammar: [
      {
        sentence: "Although I was nervous when I first introduced myself to the team, standups have become a normal part of my day.",
        explain: "<b>Although + mệnh đề</b> (nhượng bộ) nối giới thiệu bản thân (Dev tuần 1) với standup (Dev tuần 2). <b>Quá khứ đơn</b> cho lần đầu, <b>hiện tại hoàn thành</b> <b>have become</b> cho sự thay đổi đến nay."
      },
      {
        sentence: "As soon as I find a blocker, I mention it in the standup so that the team can help me before it turns into a delay.",
        explain: "<b>As soon as + hiện tại đơn</b> = ngay khi. <b>so that + S + can + V</b> chỉ mục đích. Nối blocker (Ngày 31) với delay (Ngày 59)."
      },
      {
        sentence: "When I report a bug, I describe the steps to reproduce it; in addition, I tell Sarah whether it will affect the release date.",
        explain: "<b>; in addition,</b> bổ sung ý thứ hai. Câu hỏi gián tiếp <b>tell + O + whether + S + will + V</b>. Nối bug report (Dev tuần 4) với cập nhật tiến độ (Dev tuần 3)."
      },
      {
        sentence: "No matter how simple a feature looks, I always clarify the acceptance criteria before I give an estimate.",
        explain: "<b>No matter how + adj + S + V</b> = dù... đến đâu. <b>before + mệnh đề</b>. Nối làm rõ yêu cầu (Dev tuần 5) với estimate (Dev tuần 6)."
      },
      {
        sentence: "Because the requirements were unclear last sprint, my estimate was too optimistic, and the task slipped by two days.",
        explain: "Chuỗi nguyên nhân – kết quả: <b>Because...</b>, <b>too + adj</b>, <b>and</b>. <b>slip by + khoảng thời gian</b> = bị trễ bao lâu (Ngày 60)."
      },
      {
        sentence: "However, I flagged the delay early and offered Sarah two options, so she didn't get any surprises at the sprint review.",
        explain: "<b>However,</b> đầu câu nối với câu trước để đối lập. <b>offer + người + vật</b>. <b>so</b> chỉ kết quả. Nối Ngày 59, 61 với sprint review (Ngày 40)."
      },
      {
        sentence: "Whereas David prefers detailed diagrams, Sarah needs simple explanations, so I adjust how I describe the system for each of them.",
        explain: "<b>Whereas</b> so sánh đối lập hai người. Mệnh đề gián tiếp <b>how I describe...</b> làm tân ngữ. Nối kiến trúc (Ngày 64) với giải thích cho người không chuyên (Ngày 68)."
      },
      {
        sentence: "If I don't understand a question during a code walkthrough, I ask the person to repeat it instead of guessing.",
        explain: "<b>Điều kiện loại 0</b> (<b>If + hiện tại, hiện tại</b>) cho thói quen. <b>ask + O + to V</b>, <b>instead of + V-ing</b>. Nối xin nhắc lại (Ngày 54) với code walkthrough (Ngày 67)."
      },
      {
        sentence: "Since the root cause of the last incident was explained clearly in the report, the same bug hasn't happened again.",
        explain: "<b>Since</b> = vì. <b>Bị động quá khứ</b> <b>was explained</b> (Dev tuần 7) + <b>hiện tại hoàn thành phủ định</b> <b>hasn't happened again</b>. Nối root cause (Ngày 47)."
      },
      {
        sentence: "Looking back on these seven weeks, I can now handle most daily conversations at work in English, even though I still make some mistakes.",
        explain: "Cụm phân từ <b>Looking back on...</b> mở đầu câu (cùng chủ ngữ <b>I</b>). <b>even though</b> = mặc dù (mạnh hơn <b>although</b>). <b>can now + V</b> nói khả năng hiện tại."
      }
    ],
    speaking: [
      {
        cues: "first day / now / standups",
        question: "How did you feel when you first introduced yourself to a new team, and how do you feel about standups now?",
        vi: "Bạn cảm thấy thế nào khi lần đầu giới thiệu bản thân với nhóm mới, và giờ bạn thấy standup ra sao?",
        hint: "Kết hợp Dev tuần 1 và 2, dùng <b>Although I was..., ... have become...</b>"
      },
      {
        cues: "blocker / delay / as soon as",
        question: "Tell me about a time a blocker almost caused a delay. What did you do, and what happened in the end?",
        vi: "Kể về một lần vướng mắc suýt gây trễ tiến độ. Bạn đã làm gì, và cuối cùng chuyện gì xảy ra?",
        hint: "Kết hợp Ngày 31 và Ngày 59, dùng <b>As soon as..., I... so that...</b>"
      },
      {
        cues: "bug / root cause / release",
        question: "Describe a bug you found close to a release: how did you find the root cause, and how did you update your PM?",
        vi: "Mô tả một bug bạn gặp sát ngày phát hành: bạn tìm nguyên nhân gốc thế nào, và cập nhật cho PM ra sao?",
        hint: "Kết hợp Dev tuần 3 và 4, dùng <b>While I was..., I noticed...; in addition, I told... whether...</b>"
      },
      {
        cues: "unclear requirement / estimate / slipped",
        question: "Have you ever given a wrong estimate because the requirements were unclear? What would you do differently now?",
        vi: "Bạn đã bao giờ ước tính sai vì yêu cầu không rõ chưa? Giờ bạn sẽ làm khác đi thế nào?",
        hint: "Kết hợp Dev tuần 5 và 6, dùng <b>Because..., my estimate was too...</b> và <b>No matter how..., I always...</b>"
      },
      {
        cues: "explain system / tech lead / PM",
        question: "How would you explain the same system differently to your tech lead and to your product manager?",
        vi: "Bạn sẽ giải thích cùng một hệ thống khác nhau thế nào cho tech lead và cho product manager?",
        hint: "Kết hợp Ngày 64 và Ngày 68, dùng <b>Whereas..., ...</b> và câu bị động"
      },
      {
        cues: "new teammate / codebase / questions",
        question: "If you were onboarding a new teammate, how would you explain the code and make sure they could ask questions comfortably?",
        vi: "Nếu bạn hướng dẫn một đồng đội mới, bạn sẽ giải thích code thế nào và đảm bảo họ thoải mái đặt câu hỏi ra sao?",
        hint: "Kết hợp onboarding (Ngày 26), câu hỏi gián tiếp (Dev tuần 5) và code walkthrough (Ngày 67), dùng <b>First..., then...; in addition,...</b>"
      },
      {
        cues: "full workday / standup / end-of-day",
        question: "Walk me through a full workday in English, from the morning standup to your end-of-day update.",
        vi: "Hãy kể lại một ngày làm việc trọn vẹn bằng tiếng Anh, từ standup buổi sáng đến cập nhật cuối ngày.",
        hint: "Kết hợp nhiều tuần, dùng từ nối trình tự <b>First... Right after that... Later... Before logging off...</b>"
      },
      {
        cues: "seven weeks / progress / next goal",
        question: "Looking back on the last seven weeks, what has improved most in your work English, and what do you still need to practice?",
        vi: "Nhìn lại bảy tuần qua, tiếng Anh công việc của bạn tiến bộ nhất ở điểm nào, và bạn còn cần luyện thêm gì?",
        hint: "Dùng <b>Looking back on..., I can now..., even though I still...</b>"
      }
    ]
  }
];

function escapeAttr(text){
  return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function speakBtn(text){
  return `<button class="speak-btn" data-speak="${escapeAttr(text)}" title="Nghe phát âm" aria-label="Nghe phát âm">🔊</button>`;
}

let currentSpeakBtn = null;

// Trên điện thoại (nhất là Android), chỉ đặt utter.lang là chưa đủ: trình duyệt
// vẫn dùng giọng mặc định của máy (tiếng Việt). Phải chọn hẳn 1 giọng tiếng Anh.
const SPEAK_LANG = "en-US";
const SPEAK_LANG_PREFIXES = ["en-us", "en-gb", "en-au", "en"];
// Giọng đọc tự nhiên hay gặp trên iPhone/Mac, Windows, Android -> ưu tiên.
const GOOD_VOICE_NAMES = ["samantha", "ava", "allison", "susan", "zoe", "evan", "nathan", "tom", "daniel", "karen", "serena", "jenny", "aria", "guy"];
// Giọng "vui" của iPhone/Mac (cùng lang en-US nhưng đọc rất khó nghe) -> loại bỏ.
const NOVELTY_VOICE_NAMES = ["albert", "bad news", "bahh", "bells", "boing", "bubbles", "cellos", "deranged", "good news", "hysterical", "jester", "junior", "kathy", "organ", "pipe organ", "princess", "ralph", "superstar", "trinoids", "whisper", "wobble", "zarvox", "fred"];
// Giọng Eloquence (iOS 17+): đọc được nhưng giọng máy móc -> chỉ dùng khi không còn giọng nào khác.
const ELOQUENCE_VOICE_NAMES = ["eddy", "flo", "grandma", "grandpa", "reed", "rocko", "sandy", "shelley"];
const VOICE_STORAGE_KEY = "speakVoice:" + SPEAK_LANG;
let speakVoice = null;

function normLang(v){
  return (v.lang || "").toLowerCase().replace(/_/g, "-");
}

function langRank(v){
  const l = normLang(v);
  const i = SPEAK_LANG_PREFIXES.findIndex(p => l === p || l.startsWith(p + "-"));
  return i;
}

function voiceScore(v){
  const name = v.name.toLowerCase();
  let score = 0;
  if(/premium|cao cấp/.test(name)) score += 50;
  if(/enhanced|nâng cao/.test(name)) score += 40;
  if(/natural|online|neural/.test(name)) score += 40;
  if(/siri/.test(name)) score += 30;
  if(/google/.test(name)) score += 30;
  if(GOOD_VOICE_NAMES.some(g => name.includes(g))) score += 20;
  if(ELOQUENCE_VOICE_NAMES.includes(name.replace(/\s*\(.*$/, "").trim())) score -= 30;
  score -= langRank(v) * 5;
  return score;
}

function candidateVoices(){
  return window.speechSynthesis.getVoices()
    .filter(v => langRank(v) >= 0)
    .filter(v => !NOVELTY_VOICE_NAMES.includes(v.name.toLowerCase().replace(/\s*\(.*$/, "").trim()))
    .sort((a, b) => voiceScore(b) - voiceScore(a));
}

function pickVoice(){
  const voices = candidateVoices();
  const saved = localStorage.getItem(VOICE_STORAGE_KEY);
  return voices.find(v => v.voiceURI === saved) || voices[0] || null;
}

// Ô chọn giọng đọc trong header: máy nào giọng tự chọn chưa hay thì chọn tay.
function renderVoiceSelect(){
  const header = document.querySelector(".header");
  if(!header) return;
  const voices = candidateVoices();
  let row = document.getElementById("voiceRow");
  if(voices.length < 2){
    if(row) row.remove();
    return;
  }
  if(!row){
    row = document.createElement("div");
    row.id = "voiceRow";
    row.className = "day-select-row";
    row.innerHTML = `<label for="voicePicker">Giọng đọc:</label><select id="voicePicker"></select>`;
    const dayRow = header.querySelector(".day-select-row");
    dayRow ? dayRow.after(row) : header.prepend(row);
    row.querySelector("select").addEventListener("change", (e) => {
      localStorage.setItem(VOICE_STORAGE_KEY, e.target.value);
      speakVoice = pickVoice();
    });
  }
  const select = row.querySelector("select");
  select.innerHTML = voices.map(v =>
    `<option value="${escapeAttr(v.voiceURI)}">${escapeAttr(v.name)} (${v.lang})</option>`
  ).join("");
  if(speakVoice) select.value = speakVoice.voiceURI;
}

function refreshVoices(){
  speakVoice = pickVoice();
  renderVoiceSelect();
}

if("speechSynthesis" in window){
  refreshVoices();
  window.speechSynthesis.onvoiceschanged = refreshVoices;
}

function speak(text, btn){
  if(!("speechSynthesis" in window)){
    alert("Trình duyệt này không hỗ trợ phát âm (Text-to-Speech).");
    return;
  }
  if(!speakVoice) speakVoice = pickVoice();
  // Máy có danh sách giọng nhưng không có giọng tiếng Anh -> báo cách cài thay vì đọc giọng Việt.
  if(!speakVoice && window.speechSynthesis.getVoices().length > 0){
    alert("Máy chưa có giọng đọc tiếng Anh.\n\n" +
      "• Android: Cài đặt > Quản lý chung / Trợ năng > Chuyển văn bản thành giọng nói > Công cụ của Google > Cài đặt dữ liệu giọng nói > tải Tiếng Anh.\n" +
      "• iPhone: Cài đặt > Trợ năng > Nội dung được đọc > Giọng nói > tải giọng Tiếng Anh.\n\n" +
      "Nếu đang mở trong Zalo/Facebook, hãy mở bằng Chrome hoặc Safari.");
    return;
  }
  window.speechSynthesis.cancel();
  if(currentSpeakBtn) currentSpeakBtn.classList.remove("playing");

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = speakVoice ? speakVoice.lang : SPEAK_LANG;
  if(speakVoice) utter.voice = speakVoice;
  utter.rate = 0.9;
  utter.onend = () => btn && btn.classList.remove("playing");
  utter.onerror = () => btn && btn.classList.remove("playing");

  if(btn){
    btn.classList.add("playing");
    currentSpeakBtn = btn;
  }
  window.speechSynthesis.speak(utter);
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".speak-btn");
  if(!btn) return;
  speak(btn.dataset.speak, btn);
});

function parseISODate(iso){
  return new Date(iso + "T00:00:00");
}

function toISODate(d){
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function formatDate(d){
  const days = ["Chủ nhật","Thứ hai","Thứ ba","Thứ tư","Thứ năm","Thứ sáu","Thứ bảy"];
  const dd = String(d.getDate()).padStart(2,'0');
  const mm = String(d.getMonth()+1).padStart(2,'0');
  const yyyy = d.getFullYear();
  return `${days[d.getDay()]}, ${dd}/${mm}/${yyyy}`;
}

// Chỉ lọc các bài học từ ngày bắt đầu (MIN_DATE) trở đi.
const availableDates = LESSONS.map(l => l.date).sort();
const MIN_DATE = availableDates[0];
const MAX_DATE = availableDates[availableDates.length - 1];

function defaultSelectedDate(){
  const todayISO = toISODate(new Date());
  if(todayISO < MIN_DATE) return MIN_DATE;
  if(todayISO > MAX_DATE) return MAX_DATE;
  return todayISO;
}

let selectedDate = defaultSelectedDate();

function render(){
  const lesson = LESSONS.find(l => l.date === selectedDate);

  const pParagraph = document.getElementById("panel-paragraph");
  const pVocab = document.getElementById("panel-vocab");
  const pGrammar = document.getElementById("panel-grammar");
  const pSpeaking = document.getElementById("panel-speaking");

  document.getElementById("dateLabel").textContent = formatDate(parseISODate(selectedDate));

  if(!lesson){
    document.getElementById("topicTitle").textContent = "Chưa có bài học cho ngày này";
    pParagraph.innerHTML = `<div class="card empty">Bài học cho ngày ${formatDate(parseISODate(selectedDate))} chưa được tạo. Hãy quay lại sau!</div>`;
    pVocab.innerHTML = "";
    pGrammar.innerHTML = "";
    pSpeaking.innerHTML = "";
    return;
  }

  document.getElementById("topicTitle").textContent = lesson.topic;

  pParagraph.innerHTML = `<div class="card">` +
    lesson.sentences.map(s => `
      <div class="sentence-block">
        <div class="en-row">
          <div class="en">${s.en}</div>
          ${speakBtn(s.en)}
        </div>
        <div class="phonetic">${s.ipa}</div>
        <div class="vi">${s.vi}</div>
      </div>
    `).join("") +
    `</div>`;

  pVocab.innerHTML = `<div class="card">
    <table>
      <thead>
        <tr><th>Từ / Cụm từ</th><th>Phiên âm</th><th>Loại</th><th>Nghĩa</th></tr>
      </thead>
      <tbody>
        ${lesson.vocabulary.map(v => `
          <tr>
            <td><div class="word-row"><span class="word">${v.word}</span>${speakBtn(v.word)}</div></td>
            <td class="word-phonetic">${v.ipa}</td>
            <td>${v.type}</td>
            <td>${v.meaning}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  </div>`;

  pGrammar.innerHTML = `<div class="card">` +
    lesson.grammar.map(g => `
      <div class="grammar-item">
        <div class="g-sentence">${g.sentence}</div>
        <div class="g-explain">${g.explain}</div>
      </div>
    `).join("") +
    `</div>`;

  pSpeaking.innerHTML = `<div class="card">
    <p class="speaking-tip">Dùng từ gợi ý để tự đặt câu hỏi hoàn chỉnh (nói to), rồi bấm "Xem đáp án" để đối chiếu và tự trả lời.</p>` +
    lesson.speaking.map(s => `
      <div class="speaking-item">
        <div class="s-cues">Từ gợi ý: <b>${s.cues}</b></div>
        <details class="s-answer">
          <summary>Xem đáp án</summary>
          <div class="s-answer-body">
            <div class="en-row">
              <div class="s-question">${s.question}</div>
              ${speakBtn(s.question)}
            </div>
            <div class="s-vi">${s.vi}</div>
            <div class="s-hint">${s.hint}</div>
          </div>
        </details>
      </div>
    `).join("") +
    `</div>`;
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("panel-" + btn.dataset.tab).classList.add("active");
  });
});

const dayPicker = document.getElementById("dayPicker");
dayPicker.min = MIN_DATE;
dayPicker.value = selectedDate;
dayPicker.addEventListener("change", () => {
  if(!dayPicker.value) return;
  selectedDate = dayPicker.value;
  render();
});

render();
