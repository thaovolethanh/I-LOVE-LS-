import type { Chapter, StepItem, QuizQuestion } from '../types';

export const CHAPTERS: Chapter[] = [
  {
    "id": 1,
    "title": "Chương 1: Đảng Cộng sản Việt Nam ra đời và lãnh đạo đấu tranh giành chính quyền (1930 – 1945)"
  },
  {
    "id": 2,
    "title": "Chương 2: Đảng lãnh đạo hai cuộc kháng chiến, hoàn thành giải phóng dân tộc, thống nhất đất nước (1945 – 1975)"
  },
  {
    "id": 3,
    "title": "Chương 3: Đảng lãnh đạo cả nước quá độ lên CNXH và tiến hành công cuộc Đổi mới (1975 – nay)"
  }
];

export const STEPS: StepItem[] = [
  {
    "id": "1.1",
    "chapter": 1,
    "level": "Cơ bản",
    "title": "Bối cảnh lịch sử Việt Nam dưới ách thống trị của thực dân Pháp cuối thế kỷ XIX – đầu thế kỷ XX",
    "summary": [
      "<strong>Bối cảnh quốc tế:</strong> Chủ nghĩa tư bản chuyển sang giai đoạn đế quốc chủ nghĩa, đẩy mạnh xâm lược thuộc địa; thắng lợi của Cách mạng Tháng Mười Nga (1917) và sự ra đời của Quốc tế Cộng sản (3/1919) mở ra thời đại mới.",
      "<strong>Chính sách cai trị của Pháp:</strong> Tiến hành 2 cuộc khai thác thuộc địa (1897–1914 và 1919–1929); về chính trị thi hành chính sách <em>\"chia để trị\"</em> (chia thành Bắc Kỳ, Trung Kỳ, Nam Kỳ); về văn hóa thực hiện chính sách <em>\"ngu dân\"</em>, dùng rượu cồn, thuốc phiện.",
      "<strong>Chuyển biến xã hội:</strong> Việt Nam từ xã hội phong kiến độc lập trở thành xã hội <em>thuộc địa nửa phong kiến</em>. Xuất hiện các giai cấp mới: công nhân (ra đời trước tư sản dân tộc), tư sản (mại bản và dân tộc), tiểu tư sản; nông dân chiếm trên 90% dân số.",
      "<strong>Hai mâu thuẫn cơ bản:</strong> Mâu thuẫn giữa toàn thể dân tộc Việt Nam với thực dân Pháp (chủ yếu, hàng đầu) và mâu thuẫn giữa nông dân với địa chủ phong kiến."
    ],
    "practice": "Hiểu đúng hai mâu thuẫn cơ bản giúp sinh viên nhận diện rõ quy luật lịch sử: mọi đường lối đúng đắn ở Việt Nam đều phải xuất phát từ thực tiễn đất nước và đặt lợi ích tối thượng của dân tộc lên hàng đầu.",
    "thinking": {
      "question": "Vì sao giai cấp công nhân Việt Nam tuy số lượng còn ít vào đầu thế kỷ XX nhưng lại có đủ năng lực giữ vai trò lãnh đạo cách mạng Việt Nam?",
      "hints": [
        "Hãy xét nguồn gốc xuất thân, thời điểm ra đời và mức độ tập trung của công nhân Việt Nam so với tư sản dân tộc.",
        "Công nhân Việt Nam chịu 3 tầng áp bức, có quan hệ máu thịt với nông dân, ra đời trước tư sản dân tộc và sớm tiếp thu chủ nghĩa Mác-Lênin."
      ],
      "answer": "Giai cấp công nhân Việt Nam hội tụ đầy đủ phẩm chất của giai cấp công nhân quốc tế (đại diện phương thức sản xuất tiên tiến, kỷ luật cao) và đặc điểm riêng thuận lợi: ra đời trước tư sản dân tộc, chịu 3 tầng áp bức nên tinh thần cách mạng triệt để, gắn bó tự nhiên với nông dân và sớm tiếp thu chủ nghĩa Mác-Lênin."
    },
    "miniCheck": [
      {
        "q": "Mâu thuẫn cơ bản và chủ yếu nhất trong xã hội Việt Nam thuộc địa nửa phong kiến là gì?",
        "options": [
          "Mâu thuẫn giữa công nhân với tư sản dân tộc",
          "Mâu thuẫn giữa toàn thể dân tộc Việt Nam với thực dân Pháp xâm lược",
          "Mâu thuẫn giữa tiểu tư sản với địa chủ",
          "Mâu thuẫn giữa tư sản mại bản với nông dân"
        ],
        "answer": 1,
        "explain": "Mâu thuẫn dân tộc với thực dân Pháp là mâu thuẫn chủ yếu, đòi hỏi phải giải quyết nhiệm vụ giải phóng dân tộc trước tiên."
      },
      {
        "q": "Cuộc khai thác thuộc địa lần thứ hai của thực dân Pháp ở Việt Nam diễn ra trong giai đoạn nào?",
        "options": [
          "1858 – 1884",
          "1897 – 1914",
          "1919 – 1929",
          "1930 – 1939"
        ],
        "answer": 2,
        "explain": "Pháp khai thác thuộc địa lần 1 từ 1897–1914 và lần 2 từ 1919–1929."
      }
    ]
  },
  {
    "id": "1.2",
    "chapter": 1,
    "level": "Cơ bản",
    "title": "Các phong trào yêu nước trước năm 1930 và cuộc khủng hoảng về đường lối cứu nước",
    "summary": [
      "<strong>Khuynh hướng phong kiến:</strong> Tiêu biểu là phong trào <em>Cần Vương (1885–1896)</em> do vua Hàm Nghi, Tôn Thất Thuyết khởi xướng và khởi nghĩa nông dân <em>Yên Thế (1884–1913)</em> do Hoàng Hoa Thám lãnh đạo.",
      "<strong>Khuynh hướng dân chủ tư sản:</strong> Xu hướng bạo động cầu viện Nhật của <em>Phan Bội Châu</em> (phong trào Đông Du 1905–1908); xu hướng cải cách ôn hòa của <em>Phan Châu Trinh</em> (\"Khai dân trí, chấn dân khí, hậu dân sinh\"); và tổ chức <em>Việt Nam Quốc dân Đảng</em> (khởi nghĩa Yên Bái 2/1930).",
      "<strong>Nguyên nhân thất bại:</strong> Tất cả các phong trào tuy anh dũng nhưng đều thất bại do thiếu đường lối chính trị đúng đắn, thiếu một tổ chức lãnh đạo vững mạnh và thiếu giai cấp lãnh đạo tiên tiến.",
      "<strong>Yêu cầu lịch sử:</strong> Cách mạng Việt Nam lâm vào cuộc khủng hoảng sâu sắc về đường lối cứu nước và giai cấp lãnh đạo, đòi hỏi phải tìm ra con đường cứu nước mới."
    ],
    "practice": "Bài học từ thất bại của các bậc tiền bối cho thấy lòng nhiệt huyết thôi chưa đủ; trong học tập và khởi nghiệp, sinh viên cần phương pháp khoa học và tầm nhìn chiến lược đúng đắn.",
    "thinking": {
      "question": "Điểm hạn chế chung lớn nhất của cả hai xu hướng cứu nước do Phan Bội Châu và Phan Châu Trinh khởi xướng là gì?",
      "hints": [
        "Hãy nhớ lại nhận xét nổi tiếng của Nguyễn Ái Quốc về \"đưa hổ cửa trước, rước beo cửa sau\" và \"xin giặc rủ lòng thương\".",
        "Cả hai cụ đều chưa nhìn rõ bản chất của chủ nghĩa đế quốc và chưa xây dựng được lực lượng cách mạng vững chắc dựa vào sức mạnh khối đại đoàn kết công-nông."
      ],
      "answer": "Cả hai xu hướng đều mang hạn chế của hệ tư tưởng tư sản lỗi thời trước bản chất đế quốc: Phan Bội Châu dựa vào đế quốc Nhật đánh Pháp, còn Phan Châu Trinh kỳ vọng Pháp thực hiện cải cách — đều không thể đưa dân tộc đến độc lập thực sự."
    },
    "miniCheck": [
      {
        "q": "Sự kiện nào tháng 2/1930 đánh dấu sự thất bại hoàn toàn của khuynh hướng dân chủ tư sản ở Việt Nam?",
        "options": [
          "Phong trào Đông Du tan rã",
          "Khởi nghĩa Yên Thế thất bại",
          "Khởi nghĩa Yên Bái thất bại",
          "Phong trào Duy Tân bị đàn áp"
        ],
        "answer": 2,
        "explain": "Khởi nghĩa Yên Bái (2/1930) do Việt Nam Quốc dân Đảng lãnh đạo thất bại đã khép lại vai trò lịch sử của khuynh hướng tư sản."
      },
      {
        "q": "Khẩu hiệu \"Khai dân trí, chấn dân khí, hậu dân sinh\" gắn liền với nhà yêu nước nào?",
        "options": [
          "Phan Bội Châu",
          "Phan Châu Trinh",
          "Nguyễn Thái Học",
          "Hoàng Hoa Thám"
        ],
        "answer": 1,
        "explain": "Phan Châu Trinh chủ trương cải cách ôn hòa nâng cao dân trí, chấn hưng dân khí, cải thiện dân sinh."
      }
    ]
  },
  {
    "id": "1.3",
    "chapter": 1,
    "level": "Trung cấp",
    "title": "Vai trò của Nguyễn Ái Quốc trong quá trình chuẩn bị về tư tưởng, chính trị và tổ chức cho sự ra đời của Đảng",
    "summary": [
      "<strong>Tìm thấy con đường cứu nước (1911–1920):</strong> Ngày 5/6/1911 ra đi tìm đường cứu nước; tháng 7/1920 đọc <em>Sơ thảo Luận cương của Lênin</em> xác định con đường cách mạng vô sản; tháng 12/1920 tại Đại hội Tua tán thành Quốc tế III và tham gia sáng lập Đảng Cộng sản Pháp.",
      "<strong>Chuẩn bị về tư tưởng, chính trị:</strong> Viết báo <em>Người cùng khổ</em>, tác phẩm <em>Bản án chế độ thực dân Pháp (1925)</em>, đặc biệt là tác phẩm <em>Đường Kách mệnh (1927)</em> trình bày có hệ thống lý luận cách mạng giải phóng dân tộc.",
      "<strong>Chuẩn bị về tổ chức:</strong> Tháng 6/1925 thành lập <em>Hội Việt Nam Cách mạng Thanh niên</em> tại Quảng Châu, xuất bản báo <em>Thanh niên (21/6/1925)</em>, mở lớp huấn luyện cán bộ và phát động phong trào <em>\"Vô sản hóa\" (1928)</em>.",
      "<strong>Hợp nhất các tổ chức cộng sản:</strong> Trước sự ra đời của 3 tổ chức cộng sản năm 1929 (Đông Dương CSĐ, An Nam CSĐ, Đông Dương CS Liên đoàn), Nguyễn Ái Quốc chủ trì Hội nghị hợp nhất (6/1 – 7/2/1930) tại Cửu Long (Hương Cảng) lập ra Đảng Cộng sản Việt Nam."
    ],
    "practice": "Hành trình 30 năm tìm đường cứu nước là tấm gương tự học ngoại ngữ, tư duy phản biện, thực chứng qua lao động thực tế và khả năng tổ chức vượt trội cho thế hệ trẻ.",
    "thinking": {
      "question": "Vì sao việc hợp nhất 3 tổ chức cộng sản đầu năm 1930 là yêu cầu cấp bách sống còn của cách mạng Việt Nam?",
      "hints": [
        "Điều gì xảy ra khi 3 tổ chức cùng hoạt động riêng rẽ và công kích lẫn nhau?",
        "Sự chia rẽ tổ chức sẽ phân tán lực lượng, gây hoang mang quần chúng và tạo kẽ hở cho thực dân Pháp đàn áp."
      ],
      "answer": "Ba tổ chức hoạt động phân tán, tranh giành ảnh hưởng làm suy yếu phong trào. Chỉ có hợp nhất thành một Đảng cộng sản duy nhất với Cương lĩnh thống nhất mới bảo đảm sự lãnh đạo tập trung cho toàn dân tộc."
    },
    "miniCheck": [
      {
        "q": "Tác phẩm nào năm 1927 tập hợp các bài giảng của Nguyễn Ái Quốc tại Quảng Châu, trực tiếp chuẩn bị tư tưởng chính trị cho sự ra đời của Đảng?",
        "options": [
          "Bản án chế độ thực dân Pháp",
          "Đường Kách mệnh",
          "Sửa đổi lối làm việc",
          "Nhật ký trong tù"
        ],
        "answer": 1,
        "explain": "Đường Kách mệnh (1927) là tác phẩm lý luận cốt lõi chuẩn bị trực tiếp cho sự ra đời của Đảng."
      },
      {
        "q": "Hội Việt Nam Cách mạng Thanh niên do Nguyễn Ái Quốc thành lập vào tháng 6/1925 tại đâu?",
        "options": [
          "Pari (Pháp)",
          "Mátxcơva (Liên Xô)",
          "Quảng Châu (Trung Quốc)",
          "Hương Cảng (Trung Quốc)"
        ],
        "answer": 2,
        "explain": "Tháng 6/1925, Nguyễn Ái Quốc thành lập Hội Việt Nam Cách mạng Thanh niên tại Quảng Châu."
      }
    ]
  },
  {
    "id": "1.4",
    "chapter": 1,
    "level": "Trung cấp",
    "title": "Nội dung Cương lĩnh chính trị đầu tiên (2/1930) và ý nghĩa lịch sử sự ra đời của Đảng",
    "summary": [
      "<strong>Cấu thành Cương lĩnh (2/1930):</strong> Gồm <em>Chánh cương vắn tắt</em>, <em>Sách lược vắn tắt</em> (và <em>Chương trình tóm tắt</em>) do Nguyễn Ái Quốc soạn thảo, thông qua tại Hội nghị thành lập Đảng.",
      "<strong>Mục tiêu chiến lược:</strong> Làm \"tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản\".",
      "<strong>Nhiệm vụ & Lực lượng:</strong> Đánh đổ đế quốc Pháp và phong kiến, làm cho nước Nam hoàn toàn độc lập (đặt giải phóng dân tộc lên hàng đầu). Đoàn kết rộng rãi công-nông, lôi kéo tiểu tư sản, trí thức; lợi dụng hoặc trung lập phú nông, trung tiểu địa chủ, tư sản dân tộc chưa rõ mặt phản cách mạng.",
      "<strong>Quy luật ra đời & Ý nghĩa:</strong> Kết hợp 3 yếu tố: <em>Chủ nghĩa Mác-Lênin + Phong trào công nhân + Phong trào yêu nước</em>. Chấm dứt cuộc khủng hoảng về đường lối cứu nước và giai cấp lãnh đạo, đưa cách mạng Việt Nam thành bộ phận khăng khít của cách mạng vô sản thế giới."
    ],
    "practice": "Cương lĩnh 2/1930 là mẫu mực về tư duy sáng tạo: không rập khuôn máy móc mà biết vận dụng lý luận vào hoàn cảnh cụ thể, đoàn kết tối đa mọi nguồn lực vì mục tiêu chung.",
    "thinking": {
      "question": "Điểm sáng tạo nổi bật nhất của Nguyễn Ái Quốc trong quy luật ra đời Đảng Cộng sản Việt Nam so với các nước phương Tây là gì?",
      "hints": [
        "Ở phương Tây, Đảng Cộng sản là sản phẩm kết hợp của 2 yếu tố nào?",
        "Ở Việt Nam — một nước thuộc địa có truyền thống yêu nước hàng nghìn năm — còn có yếu tố thứ ba nào nữa?"
      ],
      "answer": "Ngoài chủ nghĩa Mác-Lênin và phong trào công nhân như quy luật chung, ở Việt Nam còn có sự kết hợp chặt chẽ với phong trào yêu nước sâu rộng, giúp Đảng ngay từ đầu mang bản chất giai cấp công nhân đồng thời đại diện lợi ích toàn dân tộc."
    },
    "miniCheck": [
      {
        "q": "Quy luật ra đời của Đảng Cộng sản Việt Nam là sự kết hợp của những yếu tố nào?",
        "options": [
          "Chủ nghĩa Mác-Lênin và phong trào công nhân",
          "Chủ nghĩa Mác-Lênin, phong trào công nhân và phong trào yêu nước",
          "Tư tưởng tư sản và phong trào nông dân",
          "Phong trào công nhân và phong trào Cần Vương"
        ],
        "answer": 1,
        "explain": "ĐCSVN là sản phẩm của sự kết hợp chủ nghĩa Mác-Lênin với phong trào công nhân và phong trào yêu nước Việt Nam."
      },
      {
        "q": "Phương hướng chiến lược của cách mạng Việt Nam trong Cương lĩnh chính trị đầu tiên (2/1930) là gì?",
        "options": [
          "Làm cách mạng tư sản dân quyền để xây dựng nước cộng hòa tư sản",
          "Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản",
          "Chỉ làm cách mạng ruộng đất trước rồi mới đánh Pháp",
          "Cải lương từng bước trong khuôn khổ thuộc địa Pháp"
        ],
        "answer": 1,
        "explain": "Chánh cương vắn tắt xác định rõ con đường độc lập dân tộc gắn liền với chủ nghĩa xã hội (đi tới xã hội cộng sản)."
      }
    ]
  },
  {
    "id": "1.5",
    "chapter": 1,
    "level": "Vận dụng cao",
    "title": "So sánh Cương lĩnh chính trị đầu tiên (2/1930) và Luận cương chính trị (10/1930)",
    "summary": [
      "<strong>Hội nghị Trung ương tháng 10/1930:</strong> Đổi tên Đảng thành <em>Đảng Cộng sản Đông Dương</em>, bầu đồng chí <em>Trần Phú</em> làm Tổng Bí thư đầu tiên và thông qua <em>Luận cương chính trị</em>.",
      "<strong>Điểm giống nhau:</strong> Cả hai văn kiện đều thống nhất phương hướng chiến lược (cách mạng tư sản dân quyền tiến lên CNXH bỏ qua giai đoạn TBCN), vai trò lãnh đạo của Đảng và đoàn kết quốc tế.",
      "<strong>Điểm khác biệt cốt lõi:</strong> Cương lĩnh 2/1930 đặt giải phóng dân tộc lên hàng đầu và chủ trương đại đoàn kết rộng rãi; trong khi Luận cương 10/1930 chịu ảnh hưởng tư tưởng \"tả khuynh\" của Quốc tế Cộng sản nên nhấn mạnh đấu tranh giai cấp, coi vấn đề thổ địa là \"cái cốt\" và chỉ coi công-nông là động lực cách mạng."
    ],
    "table": {
      "title": "Bảng so sánh Cương lĩnh chính trị đầu tiên (2/1930) và Luận cương chính trị (10/1930)",
      "headers": [
        "Tiêu chí",
        "Cương lĩnh chính trị (2/1930) – Nguyễn Ái Quốc",
        "Luận cương chính trị (10/1930) – Trần Phú"
      ],
      "rows": [
        [
          "Phạm vi giải quyết",
          "Trong phạm vi nước Việt Nam",
          "Trong phạm vi toàn Đông Dương"
        ],
        [
          "Nhiệm vụ hàng đầu",
          "Đặt nhiệm vụ chống đế quốc, giải phóng dân tộc lên hàng đầu",
          "Nặng về đấu tranh giai cấp, coi \"vấn đề thổ địa là cái cốt\""
        ],
        [
          "Lực lượng cách mạng",
          "Đoàn kết rộng rãi toàn dân tộc (công, nông, tiểu tư sản, trí thức; lôi kéo/trung lập trung tiểu địa chủ, tư sản dân tộc)",
          "Chỉ nhấn mạnh 2 động lực là vô sản và nông dân; đánh giá thấp tiểu tư sản, tư sản dân tộc, địa chủ yêu nước"
        ],
        [
          "Ý nghĩa đánh giá",
          "Đúng đắn, sáng tạo, phù hợp thực tiễn thuộc địa Việt Nam",
          "Xác định nhiều vấn đề cơ bản đúng nhưng còn hạn chế \"tả khuynh\", giáo điều"
        ]
      ]
    },
    "practice": "So sánh hai văn kiện giúp sinh viên rèn luyện tư duy phản biện khoa học: thấy rõ giá trị của việc bám sát thực tiễn thay vì áp dụng lý thuyết một cách giáo điều.",
    "thinking": {
      "question": "Vì sao hạn chế của Luận cương 10/1930 đã từng bước được Đảng khắc phục trong giai đoạn 1936–1945?",
      "hints": [
        "Thực tiễn phong trào 1930–1931 và đặc biệt là sự bùng nổ của Chiến tranh thế giới thứ II đã đặt ra yêu cầu gì?",
        "Khi nguy cơ mất nước trước phát xít Nhật – thực dân Pháp trở nên sống còn, Đảng đã trở lại tinh thần của văn kiện nào?"
      ],
      "answer": "Thực tiễn đấu tranh và bối cảnh Chiến tranh thế giới II (1939–1945) chứng minh mâu thuẫn dân tộc là gay gắt nhất. Qua các Hội nghị TW 6, 7, 8 (1939–1941), Đảng đã hoàn chỉnh chuyển hướng chiến lược, khẳng định trở lại tư tưởng đúng đắn của Cương lĩnh 2/1930."
    },
    "miniCheck": [
      {
        "q": "Ai là người khởi thảo Luận cương chính trị tháng 10/1930 và trở thành Tổng Bí thư đầu tiên của Đảng?",
        "options": [
          "Nguyễn Ái Quốc",
          "Trần Phú",
          "Lê Hồng Phong",
          "Trường Chinh"
        ],
        "answer": 1,
        "explain": "Đồng chí Trần Phú soạn thảo Luận cương chính trị tháng 10/1930 và được bầu làm Tổng Bí thư đầu tiên."
      },
      {
        "q": "Điểm khác biệt quan trọng nhất về lực lượng cách mạng giữa Cương lĩnh 2/1930 và Luận cương 10/1930 là gì?",
        "options": [
          "Cương lĩnh 2/1930 không coi trọng vai trò của giai cấp nông dân",
          "Cương lĩnh 2/1930 chủ trương đoàn kết rộng rãi mọi tầng lớp yêu nước, còn Luận cương 10/1930 chủ yếu chỉ dựa vào công - nông",
          "Luận cương 10/1930 chủ trương dựa hoàn toàn vào tư sản dân tộc",
          "Cả hai văn kiện hoàn toàn giống nhau về lực lượng cách mạng"
        ],
        "answer": 1,
        "explain": "Cương lĩnh 2/1930 đề cao khối đại đoàn kết toàn dân tộc, phân hóa kẻ thù; Luận cương 10/1930 chưa đánh giá đúng tinh thần yêu nước của các tầng lớp trung gian."
      }
    ]
  },
  {
    "id": "1.6",
    "chapter": 1,
    "level": "Vận dụng cao",
    "title": "Ba cao trào cách mạng (1930–1945) và sự chuyển hướng chỉ đạo chiến lược (1939–1941)",
    "summary": [
      "<strong>Cao trào 1930–1931:</strong> Đỉnh cao là Xô viết Nghệ - Tĩnh, khẳng định quyền lãnh đạo của Đảng và liên minh công-nông. Tháng 3/1935, Đại hội I tại Ma Cao khôi phục hệ thống tổ chức Đảng.",
      "<strong>Cao trào dân chủ 1936–1939:</strong> Tận dụng thời cơ Mặt trận Nhân dân Pháp cầm quyền, đấu tranh công khai, hợp pháp đòi <em>tự do, dân sinh, dân chủ, cơm áo, hòa bình</em>, chống phát xít và chiến tranh.",
      "<strong>Chuyển hướng chỉ đạo chiến lược (1939–1941):</strong> Mở đầu từ <em>HNTW 6 (11/1939)</em>, tiếp tục ở <em>HNTW 7 (11/1940)</em> và hoàn chỉnh tại <em>HNTW 8 (5/1941)</em> do Nguyễn Ái Quốc chủ trì tại Pác Bó (sau khi Người về nước ngày 28/1/1941).",
      "<strong>Nội dung cốt lõi HNTW 8 (5/1941):</strong> Đặt nhiệm vụ <em>giải phóng dân tộc</em> lên hàng đầu; tạm gác khẩu hiệu cách mạng ruộng đất; thành lập <em>Mặt trận Việt Minh</em>; giải quyết vấn đề dân tộc trong khuôn khổ từng nước Đông Dương; chuẩn bị khởi nghĩa vũ trang làm nhiệm vụ trung tâm."
    ],
    "table": {
      "title": "So sánh 3 cao trào cách mạng giai đoạn 1930 – 1945",
      "headers": [
        "Tiêu chí",
        "1930 – 1931",
        "1936 – 1939",
        "1939 – 1945"
      ],
      "rows": [
        [
          "Kẻ thù trực tiếp",
          "Đế quốc Pháp và phong kiến tay sai",
          "Phản động thuộc địa, phát xít và tay sai",
          "Đế quốc phát xít Nhật – Pháp và tay sai"
        ],
        [
          "Nhiệm vụ trước mắt",
          "Chống đế quốc, chống phong kiến",
          "Chống phát xít, đòi tự do, dân chủ, cơm áo, hòa bình",
          "Đặt giải phóng dân tộc lên hàng đầu"
        ],
        [
          "Hình thức đấu tranh",
          "Bí mật, bất hợp pháp, bãi công, biểu tình vũ trang",
          "Công khai, nửa công khai, hợp pháp kết hợp bí mật",
          "Đi từ khởi nghĩa từng phần tiến lên Tổng khởi nghĩa"
        ],
        [
          "Ý nghĩa tập dượt",
          "Cuộc tổng diễn tập lần thứ nhất",
          "Cuộc tổng diễn tập lần thứ hai",
          "Trực tiếp dẫn tới thắng lợi CMT8 1945"
        ]
      ]
    },
    "practice": "Sự chuyển hướng linh hoạt qua 3 cao trào là bài học về quản trị thay đổi: mục tiêu chiến lược bất biến nhưng sách lược phải nhạy bén theo bối cảnh.",
    "thinking": {
      "question": "Vì sao HNTW 8 (5/1941) được coi là mốc hoàn chỉnh sự chuyển hướng chỉ đạo chiến lược của Đảng?",
      "hints": [
        "So sánh nội dung HNTW 8 với HNTW 6 (1939) về mặt trận dân tộc thống nhất và vấn đề dân tộc từng nước.",
        "HNTW 8 giải quyết triệt để vấn đề dân tộc theo từng nước (lập Mặt trận Việt Minh), tạm gác khẩu hiệu ruộng đất và xác định chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm."
      ],
      "answer": "HNTW 8 (5/1941) đã khắc phục hoàn toàn hạn chế của Luận cương 10/1930, đưa ngọn cờ giải phóng dân tộc lên vị trí tối thượng, thành lập Mặt trận Việt Minh và vạch rõ lộ trình đi từ khởi nghĩa từng phần đến tổng khởi nghĩa."
    },
    "miniCheck": [
      {
        "q": "Hội nghị Trung ương nào đã hoàn chỉnh sự chuyển hướng chỉ đạo chiến lược của Đảng và quyết định thành lập Mặt trận Việt Minh?",
        "options": [
          "HNTW tháng 7/1936",
          "HNTW 6 (11/1939)",
          "HNTW 7 (11/1940)",
          "HNTW 8 (5/1941)"
        ],
        "answer": 3,
        "explain": "HNTW 8 (5/1941) do Nguyễn Ái Quốc chủ trì tại Pác Bó đã hoàn chỉnh chuyển hướng chiến lược và thành lập Mặt trận Việt Minh."
      },
      {
        "q": "Trong giai đoạn 1936–1939, hình thức đấu tranh chủ yếu được Đảng sử dụng là gì?",
        "options": [
          "Khởi nghĩa vũ trang toàn quốc",
          "Đấu tranh công khai, hợp pháp và nửa hợp pháp kết hợp với bí mật",
          "Chiến tranh du kích quy mô lớn",
          "Chỉ đấu tranh bí mật trong nhà tù"
        ],
        "answer": 1,
        "explain": "Tận dụng điều kiện thuận lợi mới, Đảng phát động đấu tranh công khai, hợp pháp đòi dân sinh, dân chủ."
      }
    ]
  },
  {
    "id": "1.7",
    "chapter": 1,
    "level": "Trung cấp",
    "title": "Cao trào kháng Nhật cứu nước và Tổng khởi nghĩa Cách mạng Tháng Tám năm 1945",
    "summary": [
      "<strong>Xây dựng lực lượng vũ trang:</strong> Ngày 22/12/1944 thành lập <em>Đội Việt Nam Tuyên truyền Giải phóng quân</em> tại Cao Bằng.",
      "<strong>Cao trào kháng Nhật (3/1945):</strong> Đêm 9/3/1945 Nhật đảo chính Pháp. Ngày 12/3/1945, Ban Thường vụ TW Đảng ra Chỉ thị <em>\"Nhật - Pháp bắn nhau và hành động của chúng ta\"</em>, xác định kẻ thù chính là phát xít Nhật và phát động khẩu hiệu <em>\"Phá kho thóc, giải quyết nạn đói\"</em>.",
      "<strong>Thời cơ \"ngàn năm có một\" (8/1945):</strong> Nhật đầu hàng Đồng minh (15/8/1945). Tại Tân Trào (Tuyên Quang), Hội nghị toàn quốc của Đảng (13–15/8) và Quốc dân Đại hội (16/8) phát lệnh Tổng khởi nghĩa giành chính quyền trước khi quân Đồng minh vào Đông Dương.",
      "<strong>Thắng lợi thần tốc & Ý nghĩa:</strong> Giành chính quyền tại Hà Nội (19/8), Huế (23/8), Sài Gòn (25/8); ngày 2/9/1945 Chủ tịch Hồ Chí Minh đọc <em>Tuyên ngôn Độc lập</em> khai sinh nước VNDCCH, mở ra kỷ nguyên độc lập dân tộc gắn liền với CNXH."
    ],
    "practice": "Nghệ thuật nắm bắt thời cơ \"ngàn năm có một\" trong CMT8 1945 dạy sinh viên rằng cơ hội chỉ mỉm cười với người đã chuẩn bị lực lượng kỹ lưỡng từ trước và dám hành động quyết đoán.",
    "thinking": {
      "question": "Vì sao thời cơ Tổng khởi nghĩa tháng Tám năm 1945 chỉ tồn tại trong khoảng thời gian rất ngắn (nửa cuối tháng 8/1945)?",
      "hints": [
        "Trước 15/8/1945 quân Nhật vẫn còn nguyên sức mạnh; còn sau đầu tháng 9/1945 lực lượng nào sẽ kéo vào Đông Dương?",
        "Theo thỏa thuận Potsdam, quân Tưởng vào miền Bắc và quân Anh vào miền Nam giải giáp quân Nhật — kéo theo âm mưu tái xâm lược của Pháp."
      ],
      "answer": "Thời cơ chỉ xuất hiện từ khi Nhật tuyên bố đầu hàng (15/8/1945) làm chính quyền tay sai rệu rã, đến trước khi quân Đồng minh kéo vào Đông Dương (đầu 9/1945). Đảng đã phát động Tổng khởi nghĩa cực kỳ kịp thời, giành chính quyền nhanh gọn trong vòng 15 ngày."
    },
    "miniCheck": [
      {
        "q": "Chỉ thị \"Nhật - Pháp bắn nhau và hành động của chúng ta\" (12/3/1945) xác định kẻ thù cụ thể, trước mắt duy nhất của nhân dân Đông Dương là ai?",
        "options": [
          "Thực dân Pháp",
          "Phát xít Nhật",
          "Quân đội Tưởng Giới Thạch",
          "Thực dân Anh"
        ],
        "answer": 1,
        "explain": "Sau cuộc đảo chính đêm 9/3/1945, phát xít Nhật độc chiếm Đông Dương trở thành kẻ thù trực tiếp duy nhất."
      },
      {
        "q": "Ngày 2/9/1945 tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đã thực hiện sự kiện lịch sử trọng đại nào?",
        "options": [
          "Phát lệnh Tổng khởi nghĩa",
          "Đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa",
          "Ký Hiệp định Sơ bộ với Pháp",
          "Chủ trì Đại hội II của Đảng"
        ],
        "answer": 1,
        "explain": "Ngày 2/9/1945, bản Tuyên ngôn Độc lập chính thức khai sinh nước Việt Nam Dân chủ Cộng hòa."
      }
    ]
  },
  {
    "id": "2.1",
    "chapter": 2,
    "level": "Cơ bản",
    "title": "Xây dựng và bảo vệ chính quyền cách mạng non trẻ trong tình thế \"ngàn cân treo sợi tóc\" (1945 – 1946)",
    "summary": [
      "<strong>Khó khăn chồng chất:</strong> Đối mặt đồng thời 3 thứ giặc: <em>giặc đói</em> (hơn 2 triệu người chết đói đầu 1945), <em>giặc dốt</em> (hơn 90% mù chữ), ngân khố trống rỗng, và <em>giặc ngoại xâm</em> (20 vạn quân Tưởng ở miền Bắc, quân Anh và Pháp nổ súng tái xâm lược ở Nam Bộ ngày 23/9/1945).",
      "<strong>Chỉ thị \"Kháng chiến kiến quốc\" (25/11/1945):</strong> Xác định 4 nhiệm vụ cấp bách: củng cố chính quyền, chống Pháp xâm lược, bài trừ nội phản, cải thiện đời sống nhân dân.",
      "<strong>Thành tựu nội trị:</strong> Hũ gạo cứu đói, Tuần lễ vàng, lập <em>Nha Bình dân học vụ (8/9/1945)</em>; tổ chức <em>Tổng tuyển cử bầu Quốc hội khóa I (6/1/1946)</em> và ban hành Hiến pháp 1946.",
      "<strong>Sách lược ngoại giao mềm dẻo \"thêm bạn, bớt thù\":</strong> Từ 9/1945–2/1946 hòa với Tưởng để đánh Pháp ở Nam Bộ; sau Hiệp ước Hoa-Pháp (28/2/1946), chuyển sang <em>hòa với Pháp để đuổi Tưởng</em> bằng <em>Hiệp định Sơ bộ (6/3/1946)</em> và <em>Tạm ước (14/9/1946)</em>."
    ],
    "practice": "Nguyên tắc \"dĩ bất biến, ứng vạn biến\" (giữ vững độc lập tự chủ nhưng linh hoạt trong phương pháp đàm phán) là kỹ năng ứng xử chiến lược cực kỳ giá trị cho sinh viên.",
    "thinking": {
      "question": "Vì sao Chủ tịch Hồ Chí Minh và Đảng ta lại chủ động ký Hiệp định Sơ bộ (6/3/1946) cho quân Pháp ra miền Bắc thay thế quân Tưởng?",
      "hints": [
        "Lúc đó ta có thể đánh đồng thời cả 20 vạn quân Tưởng ở miền Bắc lẫn quân Pháp ở miền Nam không?",
        "Hiệp định Sơ bộ giúp ta loại bỏ nhanh chóng 20 vạn quân Tưởng không tốn một viên đạn và tranh thủ thời gian hòa bình để xây dựng lực lượng."
      ],
      "answer": "Ký Hiệp định Sơ bộ (6/3/1946) là quyết định ngoại giao bậc thầy: buộc Pháp phải công nhận Việt Nam là quốc gia tự do, đuổi sạch 20 vạn quân Tưởng cùng tay sai về nước, tránh thế cùng lúc phải đối đầu nhiều kẻ thù và có thêm thời gian chuẩn bị kháng chiến."
    },
    "miniCheck": [
      {
        "q": "Cuộc Tổng tuyển cử bầu Quốc hội khóa I của nước Việt Nam Dân chủ Cộng hòa diễn ra vào ngày nào?",
        "options": [
          "2/9/1945",
          "25/11/1945",
          "6/1/1946",
          "6/3/1946"
        ],
        "answer": 2,
        "explain": "Ngày 6/1/1946, hơn 89% cử tri cả nước đi bầu Quốc hội khóa I, khẳng định tính chính danh của nhà nước mới."
      },
      {
        "q": "Mục đích chính của việc ký Hiệp định Sơ bộ ngày 6/3/1946 là gì?",
        "options": [
          "Đầu hàng thực dân Pháp",
          "Hòa với Pháp để nhanh chóng đuổi 20 vạn quân Tưởng về nước và kéo dài thời gian chuẩn bị kháng chiến",
          "Mời quân Tưởng ở lại bảo vệ miền Bắc",
          "Kết thúc vĩnh viễn chiến tranh với Pháp"
        ],
        "answer": 1,
        "explain": "Đây là sách lược \"hòa để tiến\", gạt bớt kẻ thù nguy hiểm và tranh thủ thời gian chuẩn bị lực lượng."
      }
    ]
  },
  {
    "id": "2.2",
    "chapter": 2,
    "level": "Cơ bản",
    "title": "Đường lối kháng chiến toàn quốc chống thực dân Pháp (1946 – 1950)",
    "summary": [
      "<strong>Bùng nổ Toàn quốc kháng chiến:</strong> Trước tối hậu thư khiêu khích ngày 18/12/1946 của Pháp, đêm <em>19/12/1946</em> ta phát động Toàn quốc kháng chiến.",
      "<strong>Ba văn kiện nền tảng:</strong> <em>Chỉ thị Toàn dân kháng chiến (12/12/1946)</em>, <em>Lời kêu gọi toàn quốc kháng chiến (19/12/1946)</em> của Hồ Chí Minh và tác phẩm <em>Kháng chiến nhất định thắng lợi (1947)</em> của Trường Chinh.",
      "<strong>Phương châm kháng chiến:</strong> <em>Toàn dân, toàn diện, lâu dài và dựa vào sức mình là chính</em> (vừa kháng chiến, vừa kiến quốc).",
      "<strong>Các mốc quân sự mở bước ngoặt:</strong> Chiến thắng <em>Việt Bắc Thu - Đông 1947</em> làm phá sản chiến lược \"đánh nhanh thắng nhanh\" của Pháp; Chiến thắng <em>Biên giới Thu - Đông 1950</em> khai thông biên giới Việt - Trung, đưa ta sang thế chủ động trên chiến trường chính Bắc Bộ."
    ],
    "practice": "Tinh thần \"tự lực cánh sinh, dựa vào sức mình là chính\" kết hợp với kiên trì bền bỉ (\"đánh lâu dài\") là chìa khóa để vượt qua mọi thử thách dài hơi.",
    "thinking": {
      "question": "Vì sao Đảng ta xác định cuộc kháng chiến chống thực dân Pháp phải tiến hành \"lâu dài\"?",
      "hints": [
        "Hãy so sánh tương quan lực lượng quân sự, vũ khí giữa ta và thực dân Pháp cuối năm 1946.",
        "Đánh lâu dài giúp ta có thời gian tiêu hao sinh lực địch, bồi dưỡng lực lượng ta và chuyển hóa tương quan lực lượng từ yếu thành mạnh."
      ],
      "answer": "Lúc đầu địch mạnh về vũ khí, kinh tế, quân sự còn ta mới giành chính quyền. Đánh lâu dài là quy luật tất yếu để khoét sâu chỗ yếu chí mạng của địch (phi nghĩa, hậu phương xa), đồng thời từng bước phát triển thực lực ta để giành thắng lợi quyết định."
    },
    "miniCheck": [
      {
        "q": "Phương châm cơ bản của đường lối kháng chiến chống thực dân Pháp (1946–1954) là gì?",
        "options": [
          "Đánh nhanh, thắng nhanh",
          "Toàn dân, toàn diện, lâu dài, dựa vào sức mình là chính",
          "Chỉ đánh bằng quân sự chủ lực ở đô thị",
          "Trông chờ hoàn toàn vào viện trợ quốc tế"
        ],
        "answer": 1,
        "explain": "Đường lối kháng chiến chống Pháp mang tính toàn dân, toàn diện, lâu dài và dựa vào sức mình là chính."
      },
      {
        "q": "Chiến thắng nào năm 1950 đã giúp ta khai thông đường liên lạc quốc tế và giành quyền chủ động trên chiến trường chính Bắc Bộ?",
        "options": [
          "Chiến thắng Việt Bắc 1947",
          "Chiến thắng Biên giới Thu - Đông 1950",
          "Chiến thắng Hòa Bình 1951",
          "Chiến thắng Điện Biên Phủ 1954"
        ],
        "answer": 1,
        "explain": "Chiến thắng Biên giới Thu - Đông 1950 đập tan vòng vây của Pháp, nối liền nước ta với các nước XHCN."
      }
    ]
  },
  {
    "id": "2.3",
    "chapter": 2,
    "level": "Trung cấp",
    "title": "Đại hội đại biểu toàn quốc lần thứ II (2/1951) và Chính cương Đảng Lao động Việt Nam",
    "summary": [
      "<strong>Bối cảnh & Quyết định tổ chức:</strong> Đại hội II họp tại Chiêm Hóa, Tuyên Quang (2/1951) — Đại hội đầu tiên tổ chức trong nước. Quyết định tách Đảng Cộng sản Đông Dương thành 3 Đảng riêng ở Việt Nam, Lào, Campuchia; ở Việt Nam Đảng ra hoạt động công khai với tên gọi <em>Đảng Lao động Việt Nam</em>.",
      "<strong>Nhân sự chủ chốt:</strong> Bầu <em>Hồ Chí Minh</em> làm Chủ tịch Đảng và <em>Trường Chinh</em> làm Tổng Bí thư.",
      "<strong>Nội dung Chính cương Đảng Lao động Việt Nam:</strong> Xác định 3 tính chất xã hội (dân chủ nhân dân, một phần thuộc địa và nửa phong kiến); đối tượng chính là chủ nghĩa đế quốc xâm lược (Pháp và can thiệp Mỹ); tên gọi cuộc cách mạng là <em>Cách mạng dân tộc dân chủ nhân dân</em> tiến lên CNXH.",
      "<strong>Bồi dưỡng sức dân (1951–1953):</strong> Đẩy mạnh giảm tô, giảm tức và ban hành Luật Cải cách ruộng đất (12/1953), tạo động lực to lớn cho hậu phương chi viện chiến trường."
    ],
    "table": {
      "title": "Sự phát triển tư duy lý luận qua Chính cương Đảng Lao động Việt Nam (2/1951)",
      "headers": [
        "Nội dung",
        "Điểm mới trong Chính cương (2/1951)"
      ],
      "rows": [
        [
          "Tính chất xã hội",
          "Dân chủ nhân dân, một phần thuộc địa và nửa phong kiến (đã phản ánh thành quả chính quyền mới sau CMT8 1945)"
        ],
        [
          "Đối tượng cách mạng",
          "Đối tượng chính: đế quốc xâm lược (Pháp & can thiệp Mỹ); đối tượng phụ: phong kiến phản động"
        ],
        [
          "Tính chất cách mạng",
          "Cách mạng dân tộc dân chủ nhân dân (hoàn thành giải phóng dân tộc, phát triển chế độ dân chủ nhân dân tiến lên CNXH)"
        ],
        [
          "Động lực cách mạng",
          "Gồm 4 giai cấp: công nhân, nông dân, tiểu tư sản và tư sản dân tộc (nền tảng là công - nông - trí thức)"
        ]
      ]
    },
    "practice": "Việc đưa Đảng ra hoạt động công khai và phát triển lý luận phù hợp thực tiễn kháng chiến cho thấy tư duy tự chủ và năng lực cập nhật chiến lược liên tục.",
    "thinking": {
      "question": "Điểm mới quan trọng khi Chính cương 1951 xác định \"3 tính chất của xã hội Việt Nam\" so với trước năm 1945 là gì?",
      "hints": [
        "Trước năm 1945, xã hội Việt Nam chỉ có 2 tính chất là thuộc địa và nửa phong kiến.",
        "Từ sau CMT8 1945, ở vùng tự do rộng lớn ta đã có chính quyền cách mạng của nhân dân."
      ],
      "answer": "Chính cương 1951 bổ sung tính chất \"dân chủ nhân dân\" lên đầu và thu hẹp thành \"một phần thuộc địa\", phản ánh chính xác thực tế ta đã làm chủ phần lớn lãnh thổ và đang xây dựng chế độ mới ngay trong kháng chiến."
    },
    "miniCheck": [
      {
        "q": "Tại Đại hội II (2/1951), Đảng ta ra hoạt động công khai ở Việt Nam với tên gọi mới là gì?",
        "options": [
          "Đảng Cộng sản Đông Dương",
          "Đảng Lao động Việt Nam",
          "Đảng Cộng sản Việt Nam",
          "Đảng Dân chủ Việt Nam"
        ],
        "answer": 1,
        "explain": "Đại hội II (2/1951) quyết định ở Việt Nam Đảng lấy tên là Đảng Lao động Việt Nam."
      },
      {
        "q": "Chính cương Đảng Lao động Việt Nam (2/1951) xác định nền tảng của khối đại đoàn kết nhân dân là liên minh nào?",
        "options": [
          "Công nhân – Nông dân – Lao động trí óc (trí thức)",
          "Tư sản dân tộc – Địa chủ",
          "Chỉ riêng giai cấp công nhân",
          "Tiểu tư sản – Tư sản mại bản"
        ],
        "answer": 0,
        "explain": "Chính cương khẳng định nền tảng là liên minh công - nông và lao động trí óc dưới sự lãnh đạo của giai cấp công nhân."
      }
    ]
  },
  {
    "id": "2.4",
    "chapter": 2,
    "level": "Trung cấp",
    "title": "Chiến thắng Điện Biên Phủ (1954), Hiệp định Giơnevơ và tình hình hai miền sau năm 1954",
    "summary": [
      "<strong>Đông - Xuân 1953–1954 & Điện Biên Phủ:</strong> Đập tan kế hoạch Nava. Trong Chiến dịch Điện Biên Phủ, Đại tướng Võ Nguyên Giáp quyết định chuyển phương châm từ <em>\"đánh nhanh, thắng nhanh\"</em> sang <em>\"đánh chắc, tiến chắc\"</em>. Sau 56 ngày đêm, ngày <em>7/5/1954</em> toàn thắng.",
      "<strong>Hiệp định Giơnevơ (21/7/1954):</strong> Các nước lớn công nhận độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ 3 nước Đông Dương; vĩ tuyến 17 là giới tuyến quân sự tạm thời; dự kiến tổng tuyển cử thống nhất vào <em>tháng 7/1956</em>.",
      "<strong>Đặc điểm lịch sử mới sau 1954:</strong> Đất nước tạm thời chia cắt làm hai miền với hai chế độ chính trị khác nhau. Miền Bắc hoàn toàn giải phóng (16/5/1955) bước vào khôi phục kinh tế (1954–1957), cải cách ruộng đất và quá độ lên CNXH.",
      "<strong>Âm mưu của Mỹ:</strong> Ngay từ HNTW 6 (7/1954), Đảng sớm nhận định <em>đế quốc Mỹ</em> trở thành kẻ thù chính, trực tiếp. Mỹ dựng chính quyền Ngô Đình Diệm, phá hoại Hiệp định Giơnevơ, biến miền Nam thành thuộc địa kiểu mới."
    ],
    "practice": "Quyết định chuyển phương châm sang \"đánh chắc, tiến chắc\" tại Điện Biên Phủ là bài học kinh điển về bản lĩnh dám điều chỉnh kế hoạch dựa trên phân tích rủi ro thực tế.",
    "thinking": {
      "question": "Vì sao chiến thắng Điện Biên Phủ (7/5/1954) không chỉ có ý nghĩa với Việt Nam mà còn \"chấn động địa cầu\"?",
      "hints": [
        "Trước năm 1954, đã có dân tộc thuộc địa nào đánh bại quân đội hiện đại của một cường quốc thực dân phương Tây trên chiến trường chưa?",
        "Chiến thắng này tác động như thế nào đến hệ thống thuộc địa kiểu cũ của chủ nghĩa thực dân trên thế giới?"
      ],
      "answer": "Lần đầu tiên trong lịch sử, một nước thuộc địa nhỏ yếu đánh bại quân đội viễn chinh nhà nghề của thực dân Pháp có Mỹ giúp sức, mở đầu sự sụp đổ hoàn toàn của chủ nghĩa thực dân cũ trên toàn thế giới."
    },
    "miniCheck": [
      {
        "q": "Quyết định chuyển phương châm tác chiến mang tính bước ngoặt của Đại tướng Võ Nguyên Giáp tại Chiến dịch Điện Biên Phủ (1954) là gì?",
        "options": [
          "Từ đánh chắc tiến chắc sang đánh nhanh thắng nhanh",
          "Từ đánh nhanh thắng nhanh sang đánh chắc tiến chắc",
          "Chuyển sang phòng ngự thụ động",
          "Rút quân về đồng bằng Bắc Bộ"
        ],
        "answer": 1,
        "explain": "Chuyển sang \"đánh chắc, tiến chắc\" giúp giảm thương vong và bảo đảm chắc thắng trước tập đoàn cứ điểm mạnh nhất Đông Dương."
      },
      {
        "q": "Hiệp định Giơnevơ (21/7/1954) quy định thời điểm tổ chức tổng tuyển cử tự do thống nhất hai miền Việt Nam là khi nào?",
        "options": [
          "Tháng 7/1955",
          "Tháng 7/1956",
          "Tháng 7/1958",
          "Tháng 7/1960"
        ],
        "answer": 1,
        "explain": "Hiệp định Giơnevơ quy định tổng tuyển cử vào tháng 7/1956 nhưng bị Mỹ - Diệm phá hoại."
      }
    ]
  },
  {
    "id": "2.5",
    "chapter": 2,
    "level": "Trung cấp",
    "title": "Nghị quyết Trung ương 15 (1/1959) và Phong trào Đồng Khởi (1959 – 1960)",
    "summary": [
      "<strong>Tình thế hiểm nghèo ở miền Nam (1954–1959):</strong> Mỹ - Diệm thi hành chính sách \"tố cộng, diệt cộng\", ban hành <em>Luật 10/59</em> lê máy chém khắp miền Nam, đẩy phong trào cách mạng miền Nam vào tổn thất nặng nề.",
      "<strong>Cơ sở lý luận:</strong> Tháng 8/1956, đồng chí <em>Lê Duẩn</em> soạn thảo <em>\"Đề cương cách mạng miền Nam\"</em>, khẳng định không thể chỉ đấu tranh hòa bình mà phải dùng con đường cách mạng để lật đổ ách thống trị Mỹ - Diệm.",
      "<strong>Bước ngoặt Nghị quyết TW 15 khóa II (1/1959):</strong> Khẳng định con đường phát triển cơ bản của cách mạng miền Nam là <em>khởi nghĩa giành chính quyền</em> bằng bạo lực cách mạng, kết hợp đấu tranh chính trị của quần chúng (chủ yếu) với đấu tranh vũ trang. Tháng 5/1959 mở đường Trường Sơn (Đoàn 559).",
      "<strong>Cao trào Đồng Khởi (1959–1960):</strong> Tiêu biểu tại Mỏ Cày (Bến Tre, 17/1/1960), lan rộng khắp miền Nam; làm lung lay tận gốc chính quyền Diệm, chuyển cách mạng miền Nam từ thế giữ gìn lực lượng sang <em>thế tiến công</em>; dẫn tới sự ra đời của <em>Mặt trận Dân tộc giải phóng miền Nam Việt Nam (20/12/1960)</em>."
    ],
    "practice": "Nghị quyết TW 15 là minh chứng cho sự nhạy bén lắng nghe thực tiễn từ cơ sở: khi phương thức cũ không còn phù hợp, cần mạnh dạn đổi mới phương thức hành động.",
    "thinking": {
      "question": "Vì sao Nghị quyết Trung ương 15 (1/1959) được ví như \"ngọn lửa châm ngòi\" đưa cách mạng miền Nam bước sang trang mới?",
      "hints": [
        "Trước NQ 15, nhân dân miền Nam bị khủng bố ác liệt bởi Luật 10/59 nhưng chủ trương trước đó chủ yếu là gì?",
        "NQ 15 đã tháo gỡ nút thắt lớn nhất nào cho cán bộ và nhân dân miền Nam?"
      ],
      "answer": "NQ 15 đáp ứng trúng nguyện vọng bức thiết của đồng bào miền Nam, kịp thời cho phép sử dụng bạo lực cách mạng (chính trị kết hợp vũ trang), giải phóng sức mạnh quần chúng bùng lên thành cao trào Đồng Khởi."
    },
    "miniCheck": [
      {
        "q": "Nội dung cốt lõi của Nghị quyết Hội nghị Trung ương 15 khóa II (1/1959) là gì?",
        "options": [
          "Chỉ tiếp tục đấu tranh hòa bình đòi thi hành Hiệp định Giơnevơ",
          "Khởi nghĩa giành chính quyền bằng bạo lực cách mạng, kết hợp đấu tranh chính trị với đấu tranh vũ trang",
          "Tạm ngừng hoạt động cách mạng ở miền Nam",
          "Đàm phán trực tiếp với chính quyền Ngô Đình Diệm"
        ],
        "answer": 1,
        "explain": "NQ TW 15 khẳng định sử dụng bạo lực cách mạng, mở đường cho cao trào Đồng Khởi 1959–1960."
      },
      {
        "q": "Tổ chức nào ra đời ngày 20/12/1960 từ thắng lợi của phong trào Đồng Khởi ở miền Nam?",
        "options": [
          "Mặt trận Việt Minh",
          "Mặt trận Dân tộc giải phóng miền Nam Việt Nam",
          "Mặt trận Liên Việt",
          "Mặt trận Tổ quốc Việt Nam"
        ],
        "answer": 1,
        "explain": "Ngày 20/12/1960, Mặt trận Dân tộc giải phóng miền Nam Việt Nam ra đời quy tụ các tầng lớp yêu nước miền Nam."
      }
    ]
  },
  {
    "id": "2.6",
    "chapter": 2,
    "level": "Trung cấp",
    "title": "Đại hội đại biểu toàn quốc lần thứ III (9/1960) và đường lối tiến hành đồng thời hai chiến lược cách mạng",
    "summary": [
      "<strong>Bối cảnh & Nhân sự:</strong> Đại hội III họp tại Hà Nội (9/1960), bầu <em>Hồ Chí Minh</em> làm Chủ tịch Đảng và <em>Lê Duẩn</em> làm Bí thư thứ nhất BCH Trung ương Đảng; chọn ngày <em>3/2</em> hằng năm làm Ngày thành lập Đảng.",
      "<strong>Đường lối chiến lược độc đáo:</strong> Tiến hành đồng thời hai chiến lược cách mạng khác nhau ở hai miền nhưng chung mục tiêu hòa bình, thống nhất Tổ quốc: <em>CM XHCN ở miền Bắc</em> và <em>CM dân tộc dân chủ nhân dân ở miền Nam</em>.",
      "<strong>Vị trí, vai trò từng miền:</strong> Miền Bắc giữ vai trò <em>quyết định nhất</em> đối với sự nghiệp cách mạng cả nước (hậu phương lớn); miền Nam giữ vai trò <em>quyết định trực tiếp</em> đối với sự nghiệp giải phóng miền Nam (tiền tuyến lớn).",
      "<strong>Thực tiễn 1961–1965:</strong> Miền Bắc thực hiện Kế hoạch 5 năm lần thứ nhất (1961–1965); miền Nam đánh bại chiến lược <em>\"Chiến tranh đặc biệt\"</em> (Ấp chiến lược) với chiến thắng tiêu biểu là <em>Ấp Bắc (2/1/1963)</em>."
    ],
    "practice": "Cách phân định rõ \"quyết định nhất\" (nền tảng hậu phương) và \"quyết định trực tiếp\" (mũi nhọn tiền tuyến) giúp sinh viên biết cách phân bổ nguồn lực hợp lý giữa xây nền tảng dài hạn và giải quyết mục tiêu trước mắt.",
    "thinking": {
      "question": "Phân biệt vai trò \"quyết định nhất\" của miền Bắc và \"quyết định trực tiếp\" của miền Nam theo Nghị quyết Đại hội III (9/1960).",
      "hints": [
        "Muốn thắng một cuộc chiến tranh lâu dài, hậu phương vững mạnh đảm nhận chức năng gì?",
        "Còn ai là người trực tiếp đánh đổ ách thống trị của Mỹ - ngụy trên chiến trường miền Nam?"
      ],
      "answer": "Miền Bắc là căn cứ địa chung, hậu phương lớn chi viện sức người sức của và bảo đảm tiền đề xây dựng CNXH lâu dài nên giữ vai trò \"quyết định nhất\". Miền Nam là nơi trực tiếp chiến đấu đánh đổ chính quyền tay sai và quân xâm lược Mỹ nên giữ vai trò \"quyết định trực tiếp\"."
    },
    "miniCheck": [
      {
        "q": "Theo Nghị quyết Đại hội III (9/1960), cách mạng XHCN ở miền Bắc giữ vai trò gì?",
        "options": [
          "Vai trò quyết định trực tiếp giải phóng miền Nam",
          "Vai trò quyết định nhất đối với sự phát triển của toàn bộ cách mạng Việt Nam và sự nghiệp thống nhất nước nhà",
          "Vai trò hỗ trợ ngoại giao là chủ yếu",
          "Vai trò tạm thời trong 5 năm"
        ],
        "answer": 1,
        "explain": "Đại hội III xác định miền Bắc giữ vai trò quyết định nhất; miền Nam giữ vai trò quyết định trực tiếp."
      },
      {
        "q": "Chiến thắng nào ngày 2/1/1963 mở đầu phong trào thi đua đánh bại chiến thuật \"trực thăng vận\", \"thiết xa vận\" của Mỹ - ngụy?",
        "options": [
          "Chiến thắng Vạn Tường",
          "Chiến thắng Ấp Bắc",
          "Chiến thắng Điện Biên Phủ",
          "Chiến thắng Khe Sanh"
        ],
        "answer": 1,
        "explain": "Chiến thắng Ấp Bắc (2/1/1963) báo hiệu sự phá sản của chiến lược \"Chiến tranh đặc biệt\"."
      }
    ]
  },
  {
    "id": "2.7",
    "chapter": 2,
    "level": "Vận dụng cao",
    "title": "Đảng lãnh đạo kháng chiến chống Mỹ trên cả nước (1965 – 1975) và Đại thắng mùa Xuân 1975",
    "summary": [
      "<strong>Quyết tâm đánh Mỹ (1965):</strong> Khi Mỹ đổ quân viễn chinh tiến hành <em>\"Chiến tranh cục bộ\"</em> ở miền Nam và chiến tranh phá hoại miền Bắc, <em>HNTW 11 (3/1965)</em> và <em>HNTW 12 (12/1965)</em> phát động kháng chiến chống Mỹ trên cả nước với tư tưởng giữ vững thế tiến công. Ngày 17/7/1966, Bác Hồ khẳng định chân lý <em>\"Không có gì quý hơn độc lập, tự do\"</em>.",
      "<strong>Các bước ngoặt lớn (1965–1973):</strong> Chiến thắng <em>Vạn Tường (8/1965)</em> mở đầu cao trào tìm Mỹ mà đánh; <em>Tổng tiến công và nổi dậy Tết Mậu Thân (1968)</em> làm phá sản Chiến tranh cục bộ, buộc Mỹ đàm phán Pari; chiến thắng <em>\"Hà Nội - Điện Biên Phủ trên không\" (12/1972)</em> buộc Mỹ ký <em>Hiệp định Pari (27/1/1973)</em> rút quân Mỹ về nước.",
      "<strong>Tiến tới toàn thắng (1973–1975):</strong> <em>NQ TW 21 (7/1973)</em> khẳng định tiếp tục con đường bạo lực cách mạng đánh bại âm mưu phá hoại Hiệp định Pari của Mỹ - Thiệu.",
      "<strong>Tổng tiến công mùa Xuân 1975:</strong> Qua 3 chiến dịch lớn — <em>Tây Nguyên</em>, <em>Huế - Đà Nẵng</em> và đỉnh cao là <em>Chiến dịch Hồ Chí Minh (toàn thắng 30/4/1975)</em> — giải phóng hoàn toàn miền Nam, thống nhất Tổ quốc."
    ],
    "practice": "Sự kết hợp nhuần nhuyễn giữa 3 mặt trận (quân sự – chính trị – ngoại giao) và tinh thần thần tốc, táo bạo mùa Xuân 1975 là nguồn cảm hứng lớn về bản lĩnh và trí tuệ Việt Nam.",
    "thinking": {
      "question": "Phân tích mối quan hệ mật thiết giữa chiến thắng quân sự \"Điện Biên Phủ trên không\" (12/1972) và thắng lợi ngoại giao tại Hiệp định Pari (27/1/1973).",
      "hints": [
        "Vì sao tháng 12/1972 Mỹ lại dùng pháo đài bay B-52 ném bom hủy diệt Hà Nội, Hải Phòng?",
        "Khi con bài quân sự cuối cùng bị đánh bại, Mỹ buộc phải chấp nhận điều gì trên bàn đàm phán?"
      ],
      "answer": "Mỹ ném bom B-52 nhằm ép ta ký Hiệp định theo điều kiện có lợi cho Mỹ. Chiến thắng 12 ngày đêm \"Điện Biên Phủ trên không\" đã đập tan ảo vọng quân sự đó, buộc Mỹ phải ký Hiệp định Pari (27/1/1973) với nội dung cơ bản như dự thảo ban đầu: rút hết quân Mỹ, tạo tiền đề \"đánh cho ngụy nhào\" năm 1975."
    },
    "miniCheck": [
      {
        "q": "Chiến thắng nào đã trực tiếp làm phá sản chiến lược \"Chiến tranh cục bộ\" của Mỹ, buộc Mỹ phải xuống thang và ngồi vào bàn đàm phán Pari?",
        "options": [
          "Phong trào Đồng Khởi 1960",
          "Cuộc Tổng tiến công và nổi dậy Tết Mậu Thân 1968",
          "Chiến dịch Tây Nguyên 1975",
          "Chiến dịch Hồ Chí Minh 1975"
        ],
        "answer": 1,
        "explain": "Tết Mậu Thân 1968 giáng đòn bất ngờ vào ý chí xâm lược của Mỹ, mở ra cục diện vừa đánh vừa đàm."
      },
      {
        "q": "Ba chiến dịch lớn liên tiếp làm nên Đại thắng mùa Xuân năm 1975 theo đúng trình tự thời gian là gì?",
        "options": [
          "Huế - Đà Nẵng → Tây Nguyên → Hồ Chí Minh",
          "Tây Nguyên → Huế - Đà Nẵng → Hồ Chí Minh",
          "Biên giới → Tây Nguyên → Hồ Chí Minh",
          "Tây Nguyên → Đường 9 Nam Lào → Hồ Chí Minh"
        ],
        "answer": 1,
        "explain": "Mở màn bằng chiến dịch Tây Nguyên (3/1975), tiếp theo là Huế - Đà Nẵng (3/1975) và kết thúc toàn thắng bằng Chiến dịch Hồ Chí Minh (30/4/1975)."
      }
    ]
  },
  {
    "id": "3.1",
    "chapter": 3,
    "level": "Cơ bản",
    "title": "Hoàn thành thống nhất đất nước về mặt nhà nước và bảo vệ Tổ quốc (1975 – 1979)",
    "summary": [
      "<strong>Chủ trương thống nhất nhà nước:</strong> <em>HNTW 24 khóa III (8/1975)</em> đề ra nhiệm vụ sớm hoàn thành thống nhất đất nước về mặt nhà nước; tháng 11/1975 tổ chức <em>Hội nghị Hiệp thương chính trị</em> tại Sài Gòn.",
      "<strong>Tổng tuyển cử & Quốc hội khóa VI (1976):</strong> Ngày <em>25/4/1976</em>, hơn 23 triệu cử tri cả nước đi bầu Quốc hội chung. Kỳ họp thứ nhất Quốc hội khóa VI (6–7/1976) quyết định tên nước là <em>Cộng hòa Xã hội Chủ nghĩa Việt Nam</em>, Thủ đô Hà Nội, Quốc kỳ cờ đỏ sao vàng, Quốc ca bài Tiến quân ca và đổi tên Sài Gòn - Gia Định thành <em>Thành phố Hồ Chí Minh (2/7/1976)</em>.",
      "<strong>Vị thế quốc tế:</strong> Ngày <em>20/9/1977</em>, Việt Nam chính thức gia nhập Liên Hợp Quốc (thành viên thứ 149).",
      "<strong>Bảo vệ vững chắc biên giới Tổ quốc:</strong> Quân dân ta anh dũng chiến đấu thắng lợi trong chiến tranh bảo vệ biên giới Tây Nam (1977–1979, giúp nhân dân Campuchia thoát họa diệt chủng Pol Pot) và chiến tranh bảo vệ biên giới phía Bắc (2/1979)."
    ],
    "practice": "Sự nghiệp thống nhất nhà nước và bảo vệ biên giới nhắc nhở sinh viên trân trọng giá trị hòa bình, toàn vẹn lãnh thổ và tinh thần cảnh giác trước mọi thông tin xuyên tạc chủ quyền.",
    "thinking": {
      "question": "Vì sao việc hoàn thành thống nhất đất nước về mặt nhà nước ngay trong năm 1975–1976 lại mang ý nghĩa cấp thiết?",
      "hints": [
        "Ngay sau 30/4/1975, ở hai miền vẫn tồn tại hai bộ máy chính quyền với tên gọi và hệ thống pháp luật khác nhau.",
        "Thống nhất về mặt nhà nước tạo cơ sở pháp lý và nguồn lực như thế nào cho xây dựng và bảo vệ Tổ quốc?"
      ],
      "answer": "Thống nhất về mặt nhà nước giúp hợp nhất ý chí và sức mạnh cả dân tộc, tạo điều kiện xây dựng pháp luật, kế hoạch phát triển kinh tế thống nhất, nâng cao vị thế quốc tế và tăng cường sức mạnh bảo vệ chủ quyền Tổ quốc."
    },
    "miniCheck": [
      {
        "q": "Ngày 25/4/1976 gắn liền với sự kiện trọng đại nào trong lịch sử Việt Nam sau giải phóng miền Nam?",
        "options": [
          "Khai mạc Đại hội IV của Đảng",
          "Tổng tuyển cử bầu Quốc hội chung của nước Việt Nam thống nhất (Quốc hội khóa VI)",
          "Việt Nam gia nhập Liên Hợp Quốc",
          "Đổi tên thành phố Sài Gòn - Gia Định thành TP.HCM"
        ],
        "answer": 1,
        "explain": "Ngày 25/4/1976 diễn ra cuộc Tổng tuyển cử bầu Quốc hội chung của cả nước với 98,77% cử tri tham gia."
      },
      {
        "q": "Việt Nam chính thức trở thành thành viên của tổ chức Liên Hợp Quốc vào ngày tháng năm nào?",
        "options": [
          "2/7/1976",
          "20/9/1977",
          "18/12/1986",
          "28/7/1995"
        ],
        "answer": 1,
        "explain": "Ngày 20/9/1977, Việt Nam chính thức trở thành thành viên thứ 149 của Liên Hợp Quốc."
      }
    ]
  },
  {
    "id": "3.2",
    "chapter": 3,
    "level": "Trung cấp",
    "title": "Quá trình tìm tòi đổi mới tư duy kinh tế (1979 – 1986) và Đại hội VI khởi xướng Đổi mới (12/1986)",
    "summary": [
      "<strong>Khủng hoảng trước Đổi mới (1976–1985):</strong> Đại hội IV (12/1976) đổi tên Đảng thành <em>Đảng Cộng sản Việt Nam</em>. Tuy nhiên, bệnh chủ quan duy ý chí, nóng vội trong cải tạo XHCN và cơ chế tập trung quan liêu bao cấp kéo dài khiến kinh tế rơi vào khủng hoảng trầm trọng (lạm phát lên tới 774,7% năm 1986).",
      "<strong>3 bước đột phá tư duy kinh tế:</strong> (1) <em>HNTW 6 khóa IV (8/1979)</em> chủ trương làm cho sản xuất \"bung ra\", tiếp theo là <em>Chỉ thị 100 (1/1981 - Khoán 100)</em> trong nông nghiệp; (2) <em>HNTW 8 khóa V (6/1985)</em> chủ trương xóa bỏ cơ chế bao cấp, lấy giá - lương - tiền làm khâu đột phá; (3) <em>Hội nghị Bộ Chính trị (8/1986)</em> kết luận 3 quan điểm lớn về cơ cấu sản xuất, cải tạo XHCN và cơ chế quản lý.",
      "<strong>Đại hội VI (12/1986) – Khởi xướng Đổi mới:</strong> Với tinh thần <em>\"nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật\"</em>, bầu đồng chí <em>Nguyễn Văn Linh</em> làm Tổng Bí thư. Đề ra đường lối Đổi mới toàn diện: phát triển kinh tế nhiều thành phần, xóa bỏ bao cấp, tập trung <em>3 chương trình kinh tế lớn</em> (Lương thực - thực phẩm, Hàng tiêu dùng, Hàng xuất khẩu).",
      "<strong>Thành quả bước đầu:</strong> <em>Nghị quyết 10 (4/1988 - Khoán 10)</em> giúp Việt Nam từ nước thiếu ăn trở thành nước xuất khẩu gạo từ năm 1989."
    ],
    "practice": "Tinh thần \"nhìn thẳng vào sự thật, nói rõ sự thật\" của Đại hội VI là chuẩn mực của tư duy trung thực khoa học: dám thừa nhận sai lầm để sửa sai và bứt phá.",
    "thinking": {
      "question": "Vì sao công cuộc Đổi mới ở Việt Nam (12/1986) là một tất yếu khách quan mang tính sống còn?",
      "hints": [
        "Xét cả tình hình khủng hoảng kinh tế - xã hội trong nước (1976–1985) và xu thế cải cách của thế giới cuối thập niên 1980.",
        "Cơ chế tập trung quan liêu bao cấp đã triệt tiêu yếu tố nào của người lao động?"
      ],
      "answer": "Cơ chế bao cấp triệt tiêu động lực sản xuất của người lao động, đẩy đời sống nhân dân vào khó khăn gay gắt giữa vòng vây cấm vận. Đổi mới là con đường duy nhất để giải phóng sức sản xuất, giữ vững định hướng XHCN và bắt nhịp xu thế thời đại."
    },
    "miniCheck": [
      {
        "q": "Chỉ thị 100-CT/TW (1/1981) và Nghị quyết 10-NQ/TW (4/1988) tạo ra bước đột phá mạnh mẽ trong lĩnh vực nào?",
        "options": [
          "Công nghiệp nặng",
          "Nông nghiệp (khoán sản phẩm và khoán hộ)",
          "Thị trường tài chính",
          "Xuất khẩu phần mềm"
        ],
        "answer": 1,
        "explain": "Khoán 100 (1981) và Khoán 10 (1988) đã cởi trói cho sản xuất nông nghiệp, giúp Việt Nam xuất khẩu gạo từ năm 1989."
      },
      {
        "q": "Đại hội VI (12/1986) đã xác định 3 chương trình kinh tế lớn làm trọng tâm gồm những gì?",
        "options": [
          "Lương thực - thực phẩm, hàng tiêu dùng và hàng xuất khẩu",
          "Luyện kim, hóa chất và cơ khí",
          "Du lịch, ngân hàng và viễn thông",
          "Năng lượng, giao thông và xây dựng"
        ],
        "answer": 0,
        "explain": "Ba chương trình kinh tế lớn của Đại hội VI tập trung trực tiếp giải quyết nhu cầu đời sống nhân dân và tạo tích lũy."
      }
    ]
  },
  {
    "id": "3.3",
    "chapter": 3,
    "level": "Trung cấp",
    "title": "Đường lối Công nghiệp hóa, Hiện đại hóa (CNH, HĐH) và tầm nhìn phát triển đến năm 2030, 2045",
    "summary": [
      "<strong>Bước chuyển thời kỳ tại Đại hội VIII (1996):</strong> Khẳng định sau 10 năm Đổi mới đất nước đã <em>ra khỏi khủng hoảng kinh tế - xã hội</em>, bước sang thời kỳ đẩy mạnh CNH, HĐH đất nước.",
      "<strong>Phát triển tư duy CNH, HĐH (ĐH X – ĐH XIII):</strong> Từ ĐH X (2006) và ĐH XI (2011) chủ trương CNH, HĐH gắn với <em>phát triển kinh tế tri thức</em> và bảo vệ tài nguyên môi trường; ĐH XIII (2021) nhấn mạnh CNH, HĐH trên nền tảng <em>khoa học - công nghệ, đổi mới sáng tạo và chuyển đổi số</em>.",
      "<strong>Ba đột phá chiến lược (ĐH XI – ĐH XIII):</strong> (1) Hoàn thiện đồng bộ thể chế KTTT định hướng XHCN; (2) Phát triển nguồn nhân lực chất lượng cao; (3) Xây dựng hệ thống kết cấu hạ tầng đồng bộ, hiện đại.",
      "<strong>Lộ trình 3 mốc mục tiêu của Đại hội XIII (2021):</strong> <em>Năm 2025</em> vượt qua mức thu nhập trung bình thấp; <em>năm 2030</em> (100 năm thành lập Đảng) trở thành nước đang phát triển có công nghiệp hiện đại, thu nhập trung bình cao; <em>năm 2045</em> (100 năm thành lập nước) trở thành nước phát triển, thu nhập cao."
    ],
    "table": {
      "title": "Tiến trình phát triển tư duy Công nghiệp hóa, Hiện đại hóa thời kỳ Đổi mới",
      "headers": [
        "Giai đoạn / Đại hội",
        "Trọng tâm & Bước phát triển mới"
      ],
      "rows": [
        [
          "ĐH VI (1986)",
          "Chuyển trọng tâm từ ưu tiên công nghiệp nặng sang 3 chương trình kinh tế lớn"
        ],
        [
          "ĐH VIII (1996)",
          "Đất nước ra khỏi khủng hoảng KTXH, chính thức bước sang thời kỳ đẩy mạnh CNH, HĐH"
        ],
        [
          "ĐH X (2006) & XI (2011)",
          "CNH, HĐH gắn với kinh tế tri thức, bảo vệ môi trường; đề ra 3 đột phá chiến lược"
        ],
        [
          "ĐH XIII (2021)",
          "CNH, HĐH dựa trên KH-CN, đổi mới sáng tạo, chuyển đổi số; xác định 3 mốc mục tiêu 2025 – 2030 – 2045"
        ]
      ]
    },
    "practice": "Mục tiêu 2030 và 2045 gắn trực tiếp với giai đoạn sung sức nhất trong sự nghiệp của sinh viên hiện nay — đòi hỏi làm chủ công nghệ, ngoại ngữ và năng lực chuyển đổi số.",
    "thinking": {
      "question": "Vì sao Đại hội XIII xác định phải chuyển mô hình CNH, HĐH từ dựa vào tài nguyên, lao động giá rẻ sang khoa học - công nghệ, đổi mới sáng tạo và chuyển đổi số?",
      "hints": [
        "Nguồn tài nguyên thiên nhiên và lợi thế nhân công giá rẻ có tồn tại mãi không?",
        "Trong Cách mạng công nghiệp 4.0, điều gì quyết định năng suất lao động và giúp Việt Nam tránh \"bẫy thu nhập trung bình\"?"
      ],
      "answer": "Dư địa tăng trưởng theo chiều rộng (tài nguyên, lao động giá rẻ) đã dần cạn kiệt. Chỉ có dựa vào khoa học - công nghệ, đổi mới sáng tạo và chuyển đổi số mới nâng cao năng suất lao động, giúp Việt Nam vượt qua bẫy thu nhập trung bình để đạt mục tiêu 2030 và 2045."
    },
    "miniCheck": [
      {
        "q": "Theo Đại hội XIII (2021), mục tiêu đến năm 2045 (kỷ niệm 100 năm thành lập nước) của Việt Nam là gì?",
        "options": [
          "Vượt qua mức thu nhập trung bình thấp",
          "Nước đang phát triển có thu nhập trung bình cao",
          "Trở thành nước phát triển, thu nhập cao",
          "Hoàn thành 3 chương trình kinh tế lớn"
        ],
        "answer": 2,
        "explain": "Lộ trình ĐH XIII: 2025 vượt thu nhập trung bình thấp; 2030 thu nhập trung bình cao; 2045 trở thành nước phát triển, thu nhập cao."
      },
      {
        "q": "Ba đột phá chiến lược xuyên suốt từ Đại hội XI đến Đại hội XIII tập trung vào 3 trụ cột nào?",
        "options": [
          "Thể chế – Nguồn nhân lực chất lượng cao – Kết cấu hạ tầng đồng bộ",
          "Nông nghiệp – Lâm nghiệp – Ngư nghiệp",
          "Xuất khẩu thô – Du lịch – Bất động sản",
          "Công nghiệp nặng – Thương nghiệp – Bao cấp"
        ],
        "answer": 0,
        "explain": "Ba đột phá chiến lược gồm: Hoàn thiện thể chế, phát triển nguồn nhân lực chất lượng cao và xây dựng kết cấu hạ tầng đồng bộ."
      }
    ]
  },
  {
    "id": "3.4",
    "chapter": 3,
    "level": "Vận dụng cao",
    "title": "Quá trình hình thành và hoàn thiện thể chế Kinh tế thị trường định hướng XHCN",
    "summary": [
      "<strong>Bước chuyển nhận thức qua các Đại hội:</strong> ĐH VI (1986) thừa nhận kinh tế hàng hóa nhiều thành phần; ĐH IX (2001) lần đầu tiên chính thức xác định mô hình tổng quát là <em>Kinh tế thị trường định hướng xã hội chủ nghĩa</em>; đầu nhiệm kỳ khóa X, Việt Nam gia nhập <em>WTO (11/2006, hiệu lực 1/2007)</em>.",
      "<strong>Vai trò các thành phần kinh tế:</strong> <em>Kinh tế nhà nước</em> giữ vai trò <strong>chủ đạo</strong>; kinh tế tập thể, hợp tác xã không ngừng củng cố; <em>kinh tế tư nhân</em> là <strong>một động lực quan trọng</strong> (khẳng định đậm nét tại HNTW 5 khóa XII – 5/2017 và ĐH XIII); kinh tế có vốn đầu tư nước ngoài là bộ phận quan trọng.",
      "<strong>Cơ chế vận hành:</strong> Thị trường đóng vai trò chủ yếu trong huy động và phân bổ hiệu quả các nguồn lực; Nhà nước pháp quyền XHCN giữ vai trò định hướng, xây dựng thể chế và điều tiết vĩ mô.",
      "<strong>Đặc trưng định hướng XHCN:</strong> Gắn tăng trưởng kinh tế với thực hiện <em>tiến bộ và công bằng xã hội</em> ngay trong từng bước và từng chính sách phát triển."
    ],
    "table": {
      "title": "So sánh Kinh tế kế hoạch hóa bao cấp và KTTT định hướng XHCN",
      "headers": [
        "Tiêu chí",
        "Kinh tế kế hoạch hóa tập trung bao cấp (trước 1986)",
        "KTTT định hướng XHCN (hiện nay)"
      ],
      "rows": [
        [
          "Sở hữu & Thành phần",
          "Chủ yếu sở hữu nhà nước và tập thể; xóa bỏ tư nhân",
          "Nhiều hình thức sở hữu, nhiều thành phần kinh tế bình đẳng cùng phát triển"
        ],
        [
          "Phân bổ nguồn lực",
          "Bằng mệnh lệnh hành chính, tem phiếu, hiện vật",
          "Thị trường đóng vai trò chủ yếu dưới sự quản lý, định hướng của Nhà nước"
        ],
        [
          "Vai trò kinh tế tư nhân",
          "Bị hạn chế, cải tạo xóa bỏ",
          "Được khuyến khích, khẳng định là một động lực quan trọng"
        ],
        [
          "Mục tiêu xã hội",
          "Bình quân chủ nghĩa, thiếu động lực",
          "Tăng trưởng gắn với tiến bộ và công bằng xã hội ngay trong từng chính sách"
        ]
      ]
    },
    "practice": "Hiểu đúng vai trò của kinh tế nhà nước và kinh tế tư nhân giúp sinh viên định hướng nghề nghiệp linh hoạt (cả khu vực công, doanh nghiệp tư nhân lẫn khởi nghiệp sáng tạo).",
    "thinking": {
      "question": "Phân biệt chính xác vai trò của \"kinh tế nhà nước\" và \"kinh tế tư nhân\" trong mô hình KTTT định hướng XHCN hiện nay.",
      "hints": [
        "Hai cụm từ khóa rất hay bị nhầm trong đề thi trắc nghiệm là \"vai trò chủ đạo\" và \"một động lực quan trọng\".",
        "Thành phần nào nắm giữ các ngành then chốt để Nhà nước điều tiết vĩ mô, còn thành phần nào tạo năng động, việc làm và tăng trưởng rộng khắp?"
      ],
      "answer": "Kinh tế nhà nước giữ vai trò CHỦ ĐẠO (là công cụ vật chất để Nhà nước định hướng và điều tiết vĩ mô nền kinh tế), còn kinh tế tư nhân là MỘT ĐỘNG LỰC QUAN TRỌNG thúc đẩy đổi mới, tạo việc làm và tăng trưởng kinh tế."
    },
    "miniCheck": [
      {
        "q": "Đại hội nào của Đảng lần đầu tiên chính thức đưa ra khái niệm mô hình tổng quát \"Kinh tế thị trường định hướng xã hội chủ nghĩa\"?",
        "options": [
          "Đại hội VI (1986)",
          "Đại hội VII (1991)",
          "Đại hội IX (2001)",
          "Đại hội XII (2016)"
        ],
        "answer": 2,
        "explain": "Đại hội IX (4/2001) chính thức xác lập mô hình kinh tế tổng quát là kinh tế thị trường định hướng XHCN."
      },
      {
        "q": "Trong nền kinh tế thị trường định hướng XHCN ở Việt Nam, vai trò của kinh tế tư nhân được xác định như thế nào?",
        "options": [
          "Giữ vai trò chủ đạo",
          "Là một động lực quan trọng của nền kinh tế",
          "Bị hạn chế quy mô tối đa",
          "Chỉ hoạt động trong lĩnh vực dịch vụ nhỏ lẻ"
        ],
        "answer": 1,
        "explain": "Kinh tế nhà nước giữ vai trò chủ đạo; kinh tế tư nhân là một động lực quan trọng của nền kinh tế."
      }
    ]
  },
  {
    "id": "3.5",
    "chapter": 3,
    "level": "Trung cấp",
    "title": "Đường lối đối ngoại độc lập, tự chủ, đa phương hóa, đa dạng hóa và hội nhập quốc tế",
    "summary": [
      "<strong>Bước ngoặt phá thế bao vây:</strong> <em>Nghị quyết 13 Bộ Chính trị (5/1988)</em> mở đầu đổi mới tư duy đối ngoại theo phương châm <em>\"thêm bạn, bớt thù\"</em>. Năm 1994 Mỹ bỏ cấm vận; tháng <em>7/1995</em> Việt Nam bình thường hóa quan hệ với Hoa Kỳ (11/7/1995) và gia nhập <em>ASEAN (28/7/1995)</em>; năm <em>1998</em> gia nhập APEC; năm <em>2006/2007</em> gia nhập WTO.",
      "<strong>Tiến trình phát triển phương châm đối ngoại:</strong> ĐH VII (1991): \"Việt Nam <em>muốn là bạn</em>\"; ĐH IX (2001): \"<em>sẵn sàng là bạn, là đối tác tin cậy</em>\"; ĐH XI–XIII (2011–2021): \"<em>là bạn, là đối tác tin cậy và là thành viên tích cực, có trách nhiệm</em> trong cộng đồng quốc tế\".",
      "<strong>Từ hội nhập kinh tế sang hội nhập toàn diện:</strong> ĐH XI (2011) và ĐH XIII (2021) chuyển mạnh từ hội nhập kinh tế quốc tế sang <em>chủ động và tích cực hội nhập quốc tế toàn diện, sâu rộng</em>.",
      "<strong>Nguyên tắc tối thượng:</strong> Bảo đảm cao nhất <em>lợi ích quốc gia - dân tộc</em> trên cơ sở các nguyên tắc cơ bản của Hiến chương Liên Hợp Quốc và luật pháp quốc tế, bình đẳng, hợp tác, cùng có lợi."
    ],
    "table": {
      "title": "Các mốc nâng tầm phương châm đối ngoại thời kỳ Đổi mới",
      "headers": [
        "Đại hội",
        "Phương châm đối ngoại",
        "Mức độ hội nhập"
      ],
      "rows": [
        [
          "ĐH VII (1991)",
          "Việt Nam \"muốn là bạn\" với tất cả các nước",
          "Phá thế bao vây cấm vận, mở rộng quan hệ"
        ],
        [
          "ĐH IX (2001)",
          "Việt Nam \"sẵn sàng là bạn, là đối tác tin cậy\"",
          "Chủ động hội nhập kinh tế quốc tế"
        ],
        [
          "ĐH XI (2011)",
          "Là bạn, đối tác tin cậy và thành viên có trách nhiệm",
          "Chuyển sang hội nhập quốc tế toàn diện"
        ],
        [
          "ĐH XIII (2021)",
          "Đối ngoại toàn diện, hiện đại (Đảng – Nhà nước – Nhân dân)",
          "Hội nhập sâu rộng, nâng cao vị thế và uy tín quốc tế"
        ]
      ]
    },
    "practice": "Trong môi trường hội nhập toàn cầu, sinh viên chính là \"đại sứ văn hóa và tri thức\", cần giữ vững bản sắc Việt Nam đồng thời tự tin hợp tác quốc tế bình đẳng.",
    "thinking": {
      "question": "Sự nâng cấp cụm từ từ \"muốn là bạn\" (ĐH VII) sang \"sẵn sàng là bạn, đối tác tin cậy\" (ĐH IX) và \"thành viên tích cực, có trách nhiệm\" (ĐH XI–XIII) phản ánh điều gì?",
      "hints": [
        "Hãy so sánh vị thế quốc tế của Việt Nam năm 1991 (vừa phá cấm vận) với năm 2001 và hiện nay.",
        "Vai trò của Việt Nam thay đổi như thế nào trong ASEAN, Liên Hợp Quốc và các cơ chế đa phương?"
      ],
      "answer": "Sự nâng cấp đó phản ánh thế và lực ngày càng lớn mạnh của Việt Nam: từ chỗ phá thế bị bao vây, xin tham gia các sân chơi quốc tế, Việt Nam đã trở thành đối tác tin cậy, chủ động đóng góp xây dựng luật chơi chung và gìn giữ hòa bình quốc tế."
    },
    "miniCheck": [
      {
        "q": "Hai sự kiện đối ngoại mang tính bước ngoặt cùng diễn ra trong tháng 7/1995 của Việt Nam là gì?",
        "options": [
          "Gia nhập Liên Hợp Quốc và gia nhập WTO",
          "Bình thường hóa quan hệ với Hoa Kỳ (11/7/1995) và chính thức gia nhập ASEAN (28/7/1995)",
          "Gia nhập APEC và ký CPTPP",
          "Ban hành Nghị quyết 13 và gia nhập ASEAN"
        ],
        "answer": 1,
        "explain": "Tháng 7/1995 đánh dấu hai cột mốc lớn: bình thường hóa quan hệ Việt - Mỹ (11/7) và gia nhập ASEAN (28/7)."
      },
      {
        "q": "Nguyên tắc cao nhất trong đường lối đối ngoại của Việt Nam hiện nay là gì?",
        "options": [
          "Liên minh quân sự với một cường quốc",
          "Bảo đảm cao nhất lợi ích quốc gia - dân tộc trên cơ sở Hiến chương LHQ và luật pháp quốc tế",
          "Chỉ quan hệ với các nước khu vực châu Á",
          "Đóng cửa bảo hộ thị trường nội địa"
        ],
        "answer": 1,
        "explain": "ĐH XII và ĐH XIII khẳng định bảo đảm cao nhất lợi ích quốc gia - dân tộc dựa trên Hiến chương LHQ và luật pháp quốc tế."
      }
    ]
  },
  {
    "id": "3.6",
    "chapter": 3,
    "level": "Vận dụng cao",
    "title": "So sánh Cương lĩnh xây dựng đất nước năm 1991 và Cương lĩnh bổ sung, phát triển năm 2011",
    "summary": [
      "<strong>Cương lĩnh năm 1991 (Đại hội VII):</strong> Ra đời trong bối cảnh CNXH ở Liên Xô, Đông Âu khủng hoảng; lần đầu tiên khẳng định nền tảng tư tưởng của Đảng là <em>chủ nghĩa Mác-Lênin và tư tưởng Hồ Chí Minh</em>; xác định mô hình CNXH ở Việt Nam gồm <em>6 đặc trưng</em> và 7 phương hướng cơ bản.",
      "<strong>Cương lĩnh bổ sung, phát triển năm 2011 (Đại hội XI):</strong> Nâng mô hình CNXH từ 6 lên <em>8 đặc trưng</em>, 8 phương hướng cơ bản và lần đầu khái quát <em>8 mối quan hệ lớn</em> (ĐH XII nâng lên 9, ĐH XIII nâng lên <em>10 mối quan hệ lớn</em>).",
      "<strong>Hai đặc trưng mới bổ sung năm 2011:</strong> (1) Đặc trưng mục tiêu tổng quát: <em>\"Dân giàu, nước mạnh, dân chủ, công bằng, văn minh\"</em>; (2) Đặc trưng về Nhà nước: <em>\"Có Nhà nước pháp quyền xã hội chủ nghĩa của nhân dân, do nhân dân, vì nhân dân do Đảng Cộng sản lãnh đạo\"</em>.",
      "<strong>Những điều chỉnh tinh tế:</strong> Từ \"do nhân dân lao động làm chủ\" (1991) mở rộng thành <em>\"do nhân dân làm chủ\"</em> (2011); từ \"chế độ công hữu về các tư liệu sản xuất chủ yếu\" điều chỉnh thành <em>\"quan hệ sản xuất tiến bộ phù hợp\"</em> (2011)."
    ],
    "table": {
      "title": "So sánh Cương lĩnh 1991 (ĐH VII) và Cương lĩnh bổ sung, phát triển 2011 (ĐH XI)",
      "headers": [
        "Nội dung",
        "Cương lĩnh 1991 (6 đặc trưng)",
        "Cương lĩnh 2011 (8 đặc trưng)"
      ],
      "rows": [
        [
          "Mục tiêu tổng quát",
          "Chưa tách thành đặc trưng riêng",
          "Bổ sung đặc trưng 1: \"Dân giàu, nước mạnh, dân chủ, công bằng, văn minh\""
        ],
        [
          "Chủ thể làm chủ",
          "Do nhân dân lao động làm chủ",
          "Do nhân dân làm chủ (mở rộng khối đại đoàn kết)"
        ],
        [
          "Đặc trưng kinh tế",
          "Lực lượng sản xuất cao và chế độ công hữu về TLSX chủ yếu",
          "Lực lượng sản xuất hiện đại và quan hệ sản xuất tiến bộ phù hợp"
        ],
        [
          "Nhà nước pháp quyền",
          "Chưa tách thành đặc trưng riêng",
          "Bổ sung đặc trưng riêng về Nhà nước pháp quyền XHCN của dân, do dân, vì dân"
        ],
        [
          "Các mối quan hệ lớn",
          "Chưa hệ thống hóa",
          "Nêu 8 mối quan hệ lớn (ĐH XII: 9; ĐH XIII: 10 mối quan hệ lớn)"
        ]
      ]
    },
    "practice": "Nắm chắc bảng so sánh Cương lĩnh 1991 – 2011 giúp sinh viên dễ dàng ăn trọn điểm các câu hỏi vận dụng cao trong đề thi SP1039.",
    "thinking": {
      "question": "Vì sao Cương lĩnh 2011 điều chỉnh cụm từ \"chế độ công hữu về các tư liệu sản xuất chủ yếu\" (1991) thành \"quan hệ sản xuất tiến bộ phù hợp\"?",
      "hints": [
        "Nhớ lại đặc điểm nền kinh tế thị trường định hướng XHCN ở Việt Nam có mấy hình thức sở hữu?",
        "Nếu chỉ nhấn mạnh thuần túy chế độ công hữu thì có phù hợp với thực tiễn phát triển đa dạng các thành phần kinh tế không?"
      ],
      "answer": "Cụm từ \"quan hệ sản xuất tiến bộ phù hợp\" phản ánh đúng quy luật khách quan của chủ nghĩa Mác-Lênin (QHSX phải phù hợp trình độ phát triển của LLSX) và phù hợp thực tiễn Việt Nam phát triển nền kinh tế nhiều thành phần trong thời kỳ quá độ."
    },
    "miniCheck": [
      {
        "q": "Nền tảng tư tưởng của Đảng là \"chủ nghĩa Mác-Lênin và tư tưởng Hồ Chí Minh\" được chính thức khẳng định lần đầu tại Đại hội nào?",
        "options": [
          "Đại hội VI (1986)",
          "Đại hội VII (1991)",
          "Đại hội IX (2001)",
          "Đại hội XI (2011)"
        ],
        "answer": 1,
        "explain": "Đại hội VII (6/1991) cùng Cương lĩnh 1991 lần đầu tiên khẳng định Đảng lấy chủ nghĩa Mác-Lênin và tư tưởng Hồ Chí Minh làm nền tảng tư tưởng."
      },
      {
        "q": "So với Cương lĩnh 1991, Cương lĩnh bổ sung, phát triển năm 2011 nâng số đặc trưng của xã hội XHCN ở Việt Nam từ mấy lên mấy?",
        "options": [
          "Từ 5 lên 7 đặc trưng",
          "Từ 6 lên 8 đặc trưng",
          "Từ 7 lên 9 đặc trưng",
          "Từ 8 lên 10 đặc trưng"
        ],
        "answer": 1,
        "explain": "Cương lĩnh 1991 nêu 6 đặc trưng; Cương lĩnh 2011 bổ sung thành 8 đặc trưng."
      }
    ]
  },
  {
    "id": "3.7",
    "chapter": 3,
    "level": "Trung cấp",
    "title": "Thành tựu công cuộc Đổi mới và 5 bài học kinh nghiệm lớn của Đảng Cộng sản Việt Nam",
    "summary": [
      "<strong>Đánh giá tổng quát của Đại hội XIII (1/2021):</strong> <em>\"Đất nước ta chưa bao giờ có được cơ đồ, tiềm lực, vị thế và uy tín quốc tế như ngày nay\"</em>. Khơi dậy mạnh mẽ ý chí, <em>khát vọng phát triển đất nước phồn vinh, hạnh phúc</em>.",
      "<strong>Quan điểm tổng thể xây dựng đất nước:</strong> Phát triển kinh tế - xã hội là <em>trung tâm</em>; xây dựng Đảng là <em>then chốt</em>; phát triển văn hóa là <em>nền tảng tinh thần</em>; bảo đảm quốc phòng, an ninh là <em>trọng yếu, thường xuyên</em>.",
      "<strong>5 bài học kinh nghiệm lớn xuyên suốt từ 1930 đến nay:</strong> (1) Nắm vững ngọn cờ độc lập dân tộc và CNXH; (2) Sự nghiệp cách mạng là của nhân dân, do nhân dân và vì nhân dân (\"lấy dân làm gốc\"); (3) Không ngừng củng cố, tăng cường đoàn kết (toàn Đảng, toàn dân, dân tộc, quốc tế); (4) Kết hợp sức mạnh dân tộc với sức mạnh thời đại; (5) Sự lãnh đạo đúng đắn của Đảng là nhân tố hàng đầu quyết định thắng lợi của cách mạng Việt Nam."
    ],
    "practice": "5 bài học lịch sử cũng chính là 5 giá trị sống cho sinh viên: có lý tưởng rõ ràng, gắn bó cộng đồng, biết đoàn kết hợp tác, hội nhập thời đại và rèn luyện năng lực dẫn dắt bản thân.",
    "thinking": {
      "question": "Trong 5 bài học kinh nghiệm lớn của Đảng, vì sao bài học thứ 2 (\"lấy dân làm gốc\") luôn có ý nghĩa sống còn trong cả thời chiến lẫn thời bình?",
      "hints": [
        "Lực lượng nào đã làm nên thắng lợi của CMT8, Điện Biên Phủ, Đại thắng mùa Xuân 1975 và công cuộc Đổi mới?",
        "Nếu một chủ trương, chính sách xa rời lòng dân thì điều gì sẽ xảy ra?"
      ],
      "answer": "Nhân dân là chủ thể sáng tạo ra lịch sử và là nguồn sức mạnh vô tận của cách mạng. Trong thời bình, mọi chính sách phát triển chỉ thành công bền vững khi xuất phát từ nguyện vọng chính đáng của nhân dân và lấy hạnh phúc của nhân dân làm thước đo."
    },
    "miniCheck": [
      {
        "q": "Trong quan điểm phát triển đất nước thời kỳ Đổi mới, Đảng xác định nhiệm vụ nào là \"then chốt\"?",
        "options": [
          "Phát triển du lịch là then chốt",
          "Xây dựng Đảng là nhiệm vụ then chốt (kinh tế là trung tâm)",
          "Xuất khẩu nông sản là then chốt",
          "Xây dựng hạ tầng là nhiệm vụ duy nhất"
        ],
        "answer": 1,
        "explain": "Kinh tế - xã hội là trung tâm, xây dựng Đảng là then chốt, văn hóa là nền tảng tinh thần, quốc phòng - an ninh là trọng yếu thường xuyên."
      },
      {
        "q": "Nhân tố hàng đầu quyết định thắng lợi của cách mạng Việt Nam được tổng kết trong bài học kinh nghiệm thứ 5 là gì?",
        "options": [
          "Sự lãnh đạo đúng đắn của Đảng",
          "Vị trí địa lý thuận lợi",
          "Tài nguyên thiên nhiên dồi dào",
          "Điều kiện khí hậu nhiệt đới"
        ],
        "answer": 0,
        "explain": "Bài học thứ 5 khẳng định sự lãnh đạo đúng đắn của Đảng là nhân tố hàng đầu quyết định mọi thắng lợi của cách mạng Việt Nam."
      }
    ]
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    "id": 1,
    "chapter": 1,
    "stepId": "1.1",
    "q": "Thực dân Pháp tiến hành cuộc khai thác thuộc địa lần thứ nhất ở Việt Nam trong khoảng thời gian nào?",
    "options": [
      "1858 – 1884",
      "1897 – 1914",
      "1919 – 1929",
      "1930 – 1939"
    ],
    "answer": 1,
    "hint": "Gắn với thời kỳ toàn quyền Paul Doumer trước Chiến tranh thế giới thứ nhất.",
    "explain": "Pháp thực hiện khai thác thuộc địa lần 1 từ 1897 đến 1914 và lần 2 từ 1919 đến 1929."
  },
  {
    "id": 2,
    "chapter": 1,
    "stepId": "1.1",
    "q": "Dưới chế độ cai trị của thực dân Pháp, giai cấp nào chiếm hơn 90% dân số Việt Nam và bị áp bức bóc lột nặng nề nhất?",
    "options": [
      "Giai cấp công nhân",
      "Giai cấp nông dân",
      "Tầng lớp tiểu tư sản",
      "Giai cấp tư sản dân tộc"
    ],
    "answer": 1,
    "hint": "Đây là lực lượng đông đảo nhất ở một nước nông nghiệp lạc hậu.",
    "explain": "Nông dân chiếm trên 90% dân số, chịu hai tầng áp bức của thực dân và phong kiến, là lực lượng to lớn của cách mạng."
  },
  {
    "id": 3,
    "chapter": 1,
    "stepId": "1.1",
    "q": "Đặc điểm nổi bật về sự ra đời của giai cấp công nhân Việt Nam so với giai cấp tư sản dân tộc là gì?",
    "options": [
      "Ra đời sau giai cấp tư sản dân tộc",
      "Ra đời cùng lúc với giai cấp địa chủ",
      "Ra đời trước giai cấp tư sản dân tộc",
      "Chỉ xuất hiện sau năm 1930"
    ],
    "answer": 2,
    "hint": "Công nhân xuất hiện ngay từ cuộc khai thác thuộc địa lần 1 của tư bản Pháp.",
    "explain": "Giai cấp công nhân Việt Nam ra đời trước giai cấp tư sản dân tộc Việt Nam, sớm tiếp thu chủ nghĩa Mác-Lênin."
  },
  {
    "id": 4,
    "chapter": 1,
    "stepId": "1.1",
    "q": "Về mặt chính trị, thực dân Pháp đã áp dụng chính sách cai trị nào để chia rẽ khối đại đoàn kết dân tộc Việt Nam?",
    "options": [
      "Chính sách liên bang tự trị bình đẳng",
      "Chính sách \"chia để trị\", chia nước ta thành 3 kỳ (Bắc Kỳ, Trung Kỳ, Nam Kỳ) với chế độ cai trị khác nhau",
      "Chính sách bầu cử phổ thông đầu phiếu toàn quốc",
      "Chính sách trao trả quyền tự quyết cho các địa phương"
    ],
    "answer": 1,
    "hint": "Nam Kỳ là xứ thuộc địa, Trung Kỳ là xứ bảo hộ, Bắc Kỳ là xứ nửa bảo hộ.",
    "explain": "Pháp thi hành chính sách chuyên chế, \"chia để trị\", lập Liên bang Đông Dương nhằm xóa tên nước Việt Nam trên bản đồ thế giới."
  },
  {
    "id": 5,
    "chapter": 1,
    "stepId": "1.1",
    "q": "Trong xã hội Việt Nam thuộc địa nửa phong kiến, hai mâu thuẫn cơ bản là gì?",
    "options": [
      "Mâu thuẫn giữa công nhân với tư sản và giữa tiểu tư sản với địa chủ",
      "Mâu thuẫn giữa toàn thể dân tộc Việt Nam với thực dân Pháp và giữa nhân dân (chủ yếu nông dân) với địa chủ phong kiến",
      "Mâu thuẫn giữa tư sản mại bản với tư sản dân tộc và giữa nông dân với công nhân",
      "Mâu thuẫn giữa Bắc Kỳ với Nam Kỳ và giữa triều đình với thực dân"
    ],
    "answer": 1,
    "hint": "Trong đó mâu thuẫn dân tộc với thực dân Pháp là mâu thuẫn chủ yếu, hàng đầu.",
    "explain": "Hai mâu thuẫn cơ bản là mâu thuẫn dân tộc (chủ yếu) và mâu thuẫn giai cấp giữa nông dân với địa chủ phong kiến."
  },
  {
    "id": 6,
    "chapter": 1,
    "stepId": "1.1",
    "q": "Giai cấp tư sản Việt Nam dưới ách thống trị của thực dân Pháp bị phân hóa thành hai bộ phận nào?",
    "options": [
      "Tư sản công nghiệp và tư sản nông nghiệp",
      "Tư sản mại bản và tư sản dân tộc",
      "Đại tư sản và tiểu tư sản",
      "Tư sản thành thị và tư sản nông thôn"
    ],
    "answer": 1,
    "hint": "Một bộ phận câu kết chặt chẽ với Pháp, bộ phận kia có tinh thần dân tộc nhưng thế lực kinh tế yếu.",
    "explain": "Tư sản mại bản gắn liền quyền lợi với đế quốc Pháp; tư sản dân tộc bị Pháp chèn ép nên có tinh thần yêu nước ở mức độ nhất định."
  },
  {
    "id": 7,
    "chapter": 1,
    "stepId": "1.1",
    "q": "Về văn hóa - xã hội, chính sách cai trị thâm độc của thực dân Pháp ở Việt Nam thể hiện rõ nhất qua việc nào?",
    "options": [
      "Mở rộng hệ thống đại học miễn phí cho nông dân",
      "Thi hành chính sách \"ngu dân\", lập nhà tù nhiều hơn trường học, khuyến khích rượu cồn và thuốc phiện",
      "Bảo tồn và phát huy tối đa truyền thống yêu nước Việt Nam",
      "Xóa mù chữ cho toàn bộ nhân dân thuộc địa"
    ],
    "answer": 1,
    "hint": "Hậu quả là đến năm 1945 hơn 90% dân số Việt Nam bị mù chữ.",
    "explain": "Pháp thực hiện chính sách ngu dân, đầu độc bằng rượu cồn, thuốc phiện để dễ bề cai trị."
  },
  {
    "id": 8,
    "chapter": 1,
    "stepId": "1.2",
    "q": "Phong trào Cần Vương (1885–1896) diễn ra theo khuynh hướng cứu nước nào?",
    "options": [
      "Khuynh hướng vô sản",
      "Khuynh hướng dân chủ tư sản",
      "Khuynh hướng phong kiến",
      "Khuynh hướng cải lương"
    ],
    "answer": 2,
    "hint": "Phong trào mang danh nghĩa \"giúp vua cứu nước\" do vua Hàm Nghi phát động.",
    "explain": "Phong trào Cần Vương do vua Hàm Nghi và Tôn Thất Thuyết khởi xướng, mang khuynh hướng phong kiến."
  },
  {
    "id": 9,
    "chapter": 1,
    "stepId": "1.2",
    "q": "Phong trào Đông Du (1905–1908) gắn liền với tên tuổi của nhà yêu nước nào?",
    "options": [
      "Phan Châu Trinh",
      "Phan Bội Châu",
      "Hoàng Hoa Thám",
      "Nguyễn Thái Học"
    ],
    "answer": 1,
    "hint": "Ông là đại diện tiêu biểu cho xu hướng bạo động cầu viện Nhật Bản.",
    "explain": "Phan Bội Châu tổ chức phong trào Đông Du đưa thanh niên Việt Nam sang Nhật học tập nhằm chuẩn bị lực lượng đánh Pháp."
  },
  {
    "id": 10,
    "chapter": 1,
    "stepId": "1.2",
    "q": "Nguyên nhân sâu xa dẫn đến sự thất bại của các phong trào yêu nước cuối thế kỷ XIX – đầu thế kỷ XX là gì?",
    "options": [
      "Nhân dân thiếu tinh thần yêu nước",
      "Thiếu đường lối chính trị đúng đắn và giai cấp lãnh đạo tiên tiến",
      "Không có sự tham gia của sĩ phu trí thức",
      "Thực dân Pháp không có mâu thuẫn nội bộ"
    ],
    "answer": 1,
    "hint": "Liên quan đến cuộc khủng hoảng kéo dài trước năm 1930.",
    "explain": "Các phong trào theo khuynh hướng phong kiến và tư sản đều thất bại do khủng hoảng về đường lối cứu nước và giai cấp lãnh đạo."
  },
  {
    "id": 11,
    "chapter": 1,
    "stepId": "1.2",
    "q": "Cuộc khởi nghĩa nông dân Yên Thế (1884–1913) kéo dài gần 30 năm do ai lãnh đạo?",
    "options": [
      "Phan Đình Phùng",
      "Nguyễn Thiện Thuật",
      "Hoàng Hoa Thám",
      "Trương Định"
    ],
    "answer": 2,
    "hint": "Ông được mệnh danh là \"Hùm xám Yên Thế\".",
    "explain": "Khởi nghĩa Yên Thế do Hoàng Hoa Thám lãnh đạo là phong trào nông dân lớn nhưng vẫn mang nặng cốt cách phong kiến và cuối cùng thất bại."
  },
  {
    "id": 12,
    "chapter": 1,
    "stepId": "1.2",
    "q": "Chủ trương cứu nước của Phan Châu Trinh đầu thế kỷ XX thể hiện qua xu hướng nào?",
    "options": [
      "Bạo động vũ trang cầu viện nước ngoài",
      "Cải cách ôn hòa, nâng cao dân trí, chấn hưng dân khí, cải thiện dân sinh",
      "Khởi nghĩa nông dân lập triều đại mới",
      "Đấu tranh nghị trường tại Quốc hội Pháp"
    ],
    "answer": 1,
    "hint": "Gắn với khẩu hiệu \"Khai dân trí, chấn dân khí, hậu dân sinh\".",
    "explain": "Phan Châu Trinh đại diện cho xu hướng cải cách dân chủ tư sản, chủ trương dựa vào Pháp đánh đổ phong kiến — một chủ trương không tưởng trước bản chất thực dân."
  },
  {
    "id": 13,
    "chapter": 1,
    "stepId": "1.2",
    "q": "Tổ chức chính trị nào đã lãnh đạo cuộc khởi nghĩa Yên Bái (2/1930) với khẩu hiệu \"Không thành công cũng thành nhân\"?",
    "options": [
      "Tân Việt Cách mạng Đảng",
      "Việt Nam Quốc dân Đảng",
      "Đông Dương Cộng sản Đảng",
      "Hội Việt Nam Cách mạng Thanh niên"
    ],
    "answer": 1,
    "hint": "Thành lập tháng 12/1927 do Nguyễn Thái Học đứng đầu.",
    "explain": "Việt Nam Quốc dân Đảng tiến hành khởi nghĩa Yên Bái (2/1930) trong thế bị động, thất bại nhanh chóng và khép lại vai trò của khuynh hướng tư sản."
  },
  {
    "id": 14,
    "chapter": 1,
    "stepId": "1.2",
    "q": "Nhận xét của Nguyễn Ái Quốc về chủ trương cứu nước của Phan Bội Châu (\"đưa hổ cửa trước, rước beo cửa sau\") nhằm phê phán hạn chế nào?",
    "options": [
      "Chủ trương dựa vào đế quốc Nhật Bản để đánh đuổi đế quốc Pháp",
      "Chủ trương dựa vào nông dân để khởi nghĩa",
      "Chủ trương mở trường học dạy chữ Quốc ngữ",
      "Chủ trương cải cách ruộng đất quá sớm"
    ],
    "answer": 0,
    "hint": "Nhật Bản lúc đó cũng là một nước đế quốc thực dân.",
    "explain": "Cầu viện đế quốc Nhật đánh đế quốc Pháp là không nhận rõ bản chất của chủ nghĩa đế quốc."
  },
  {
    "id": 15,
    "chapter": 1,
    "stepId": "1.3",
    "q": "Sự kiện nào tháng 7/1920 đánh dấu Nguyễn Ái Quốc tìm thấy con đường cứu nước đúng đắn cho dân tộc Việt Nam?",
    "options": [
      "Gửi Bản yêu sách của nhân dân An Nam tới Hội nghị Vécxây",
      "Đọc Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và thuộc địa của Lênin",
      "Thành lập Hội Việt Nam Cách mạng Thanh niên",
      "Xuất bản tác phẩm Đường Kách mệnh"
    ],
    "answer": 1,
    "hint": "Sự kiện diễn ra trên báo Nhân đạo (L’Humanité) của Pháp tháng 7/1920.",
    "explain": "Đọc Luận cương của Lênin tháng 7/1920 giúp Nguyễn Ái Quốc khẳng định con đường cách mạng vô sản."
  },
  {
    "id": 16,
    "chapter": 1,
    "stepId": "1.3",
    "q": "Tháng 12/1920, tại Đại hội Tua (Pháp), Nguyễn Ái Quốc đã có quyết định lịch sử nào?",
    "options": [
      "Bỏ phiếu tán thành gia nhập Quốc tế thứ ba và tham gia sáng lập Đảng Cộng sản Pháp",
      "Thành lập Đảng Cộng sản Việt Nam",
      "Về nước trực tiếp lãnh đạo khởi nghĩa",
      "Sang Liên Xô dự Đại hội V Quốc tế Cộng sản"
    ],
    "answer": 0,
    "hint": "Sự kiện đưa Người trở thành người cộng sản Việt Nam đầu tiên.",
    "explain": "Tại Đại hội Tua (12/1920), Nguyễn Ái Quốc tán thành Quốc tế Cộng sản và tham gia sáng lập Đảng Cộng sản Pháp."
  },
  {
    "id": 17,
    "chapter": 1,
    "stepId": "1.3",
    "q": "Cơ quan ngôn luận của Hội Việt Nam Cách mạng Thanh niên ra số đầu tiên ngày 21/6/1925 là tờ báo nào?",
    "options": [
      "Báo Người cùng khổ",
      "Báo Nhân đạo",
      "Báo Thanh niên",
      "Báo Búa liềm"
    ],
    "answer": 2,
    "hint": "Ngày 21/6 hằng năm ngày nay là Ngày Báo chí Cách mạng Việt Nam.",
    "explain": "Báo Thanh niên do Nguyễn Ái Quốc sáng lập (21/6/1925) là cơ quan ngôn luận của Hội Việt Nam Cách mạng Thanh niên."
  },
  {
    "id": 18,
    "chapter": 1,
    "stepId": "1.3",
    "q": "Hội nghị hợp nhất các tổ chức cộng sản thành lập Đảng Cộng sản Việt Nam (đầu năm 1930) diễn ra ở đâu?",
    "options": [
      "Quảng Châu (Trung Quốc)",
      "Cửu Long, Hương Cảng (Trung Quốc)",
      "Ma Cao (Trung Quốc)",
      "Pác Bó (Cao Bằng)"
    ],
    "answer": 1,
    "hint": "Hội nghị diễn ra từ ngày 6/1 đến 7/2/1930.",
    "explain": "Hội nghị hợp nhất do Nguyễn Ái Quốc chủ trì diễn ra tại Cửu Long (Hương Cảng, Trung Quốc)."
  },
  {
    "id": 19,
    "chapter": 1,
    "stepId": "1.3",
    "q": "Ngày 5/6/1911 gắn liền với sự kiện lịch sử trọng đại nào trong cuộc đời hoạt động của Nguyễn Tất Thành?",
    "options": [
      "Gửi Bản yêu sách 8 điểm tới Hội nghị Vécxây",
      "Rời bến Nhà Rồng ra đi tìm đường cứu nước",
      "Tham gia sáng lập Hội Liên hiệp thuộc địa",
      "Về nước trực tiếp lãnh đạo cách mạng tại Cao Bằng"
    ],
    "answer": 1,
    "hint": "Người lên tàu Đô đốc Latouche-Tréville với tên gọi Văn Ba.",
    "explain": "Ngày 5/6/1911, Nguyễn Tất Thành rời bến Nhà Rồng ra đi tìm đường cứu nước, mở đầu hành trình 30 năm tìm đường giải phóng dân tộc."
  },
  {
    "id": 20,
    "chapter": 1,
    "stepId": "1.3",
    "q": "Phong trào \"Vô sản hóa\" (1928) do Hội Việt Nam Cách mạng Thanh niên phát động có ý nghĩa quan trọng nhất là gì?",
    "options": [
      "Đưa cán bộ, hội viên vào nhà máy, hầm mỏ, đồn điền cùng lao động để truyền bá chủ nghĩa Mác-Lênin vào phong trào công nhân",
      "Kêu gọi tư sản dân tộc đầu tư vào nông nghiệp",
      "Tổ chức khởi nghĩa vũ trang ngay tại các đô thị",
      "Đưa thanh niên sang Pháp học kỹ thuật"
    ],
    "answer": 0,
    "hint": "Giúp phong trào công nhân chuyển mạnh từ tự phát sang tự giác.",
    "explain": "Phong trào \"Vô sản hóa\" (1928) đã rèn luyện cán bộ và thúc đẩy mạnh mẽ sự kết hợp giữa chủ nghĩa Mác-Lênin với phong trào công nhân."
  },
  {
    "id": 21,
    "chapter": 1,
    "stepId": "1.3",
    "q": "Ba tổ chức cộng sản lần lượt ra đời ở Việt Nam trong năm 1929 là những tổ chức nào?",
    "options": [
      "Đông Dương CSĐ, An Nam CSĐ, Đông Dương Cộng sản Liên đoàn",
      "ĐCSVN, Tân Việt CMĐ, Việt Nam Quốc dân Đảng",
      "Hội VNCM Thanh niên, An Nam CSĐ, Đảng Lao động VN",
      "Đông Dương CSĐ, Mặt trận Việt Minh, An Nam CSĐ"
    ],
    "answer": 0,
    "hint": "Ra đời vào tháng 6/1929, tháng 8/1929 và tháng 9/1929.",
    "explain": "Năm 1929 chứng kiến sự ra đời của 3 tổ chức cộng sản: Đông Dương Cộng sản Đảng, An Nam Cộng sản Đảng và Đông Dương Cộng sản Liên đoàn."
  },
  {
    "id": 22,
    "chapter": 1,
    "stepId": "1.3",
    "q": "Tác phẩm \"Bản án chế độ thực dân Pháp\" của Nguyễn Ái Quốc được xuất bản lần đầu tại Pari vào năm nào?",
    "options": [
      "1920",
      "1922",
      "1925",
      "1927"
    ],
    "answer": 2,
    "hint": "Cùng năm thành lập Hội Việt Nam Cách mạng Thanh niên.",
    "explain": "Tác phẩm \"Bản án chế độ thực dân Pháp\" xuất bản năm 1925 đã tố cáo đanh thép tội ác của chủ nghĩa thực dân."
  },
  {
    "id": 23,
    "chapter": 1,
    "stepId": "1.4",
    "q": "Văn kiện nào sau đây KHÔNG thuộc bộ phận cấu thành Cương lĩnh chính trị đầu tiên của Đảng (2/1930)?",
    "options": [
      "Chánh cương vắn tắt",
      "Sách lược vắn tắt",
      "Chương trình tóm tắt",
      "Luận cương chính trị"
    ],
    "answer": 3,
    "hint": "Luận cương chính trị được thông qua vào tháng 10/1930.",
    "explain": "Cương lĩnh chính trị đầu tiên (2/1930) gồm Chánh cương vắn tắt, Sách lược vắn tắt (và Chương trình tóm tắt); Luận cương chính trị ra đời tháng 10/1930."
  },
  {
    "id": 24,
    "chapter": 1,
    "stepId": "1.4",
    "q": "Ý nghĩa lịch sử quan trọng nhất của sự kiện thành lập Đảng Cộng sản Việt Nam (đầu năm 1930) là gì?",
    "options": [
      "Chấm dứt cuộc khủng hoảng về đường lối cứu nước và giai cấp lãnh đạo",
      "Giải phóng hoàn toàn đất nước ngay năm 1930",
      "Xóa bỏ hoàn toàn chế độ phong kiến ở Việt Nam",
      "Thiết lập ngay quan hệ ngoại giao với các nước phương Tây"
    ],
    "answer": 0,
    "hint": "Liên quan đến tình trạng bế tắc kéo dài từ cuối thế kỷ XIX.",
    "explain": "Đảng ra đời đã chấm dứt cuộc khủng hoảng sâu sắc về đường lối cứu nước và giai cấp lãnh đạo, mở ra bước ngoặt vĩ đại của cách mạng Việt Nam."
  },
  {
    "id": 25,
    "chapter": 1,
    "stepId": "1.4",
    "q": "Quy luật ra đời đặc thù của Đảng Cộng sản Việt Nam là sự kết hợp của những yếu tố nào?",
    "options": [
      "Chủ nghĩa Mác-Lênin và phong trào công nhân",
      "Chủ nghĩa Mác-Lênin, phong trào công nhân và phong trào yêu nước Việt Nam",
      "Phong trào yêu nước và tư tưởng dân chủ tư sản",
      "Chủ nghĩa Mác-Lênin và phong trào nông dân"
    ],
    "answer": 1,
    "hint": "Có thêm yếu tố thứ 3 mang bản sắc đặc thù của dân tộc Việt Nam.",
    "explain": "Chủ nghĩa Mác-Lênin kết hợp với phong trào công nhân và phong trào yêu nước đã dẫn tới sự ra đời của ĐCSVN đầu năm 1930."
  },
  {
    "id": 26,
    "chapter": 1,
    "stepId": "1.4",
    "q": "Cương lĩnh chính trị đầu tiên (2/1930) xác định nhiệm vụ chủ yếu trước mắt về mặt chính trị là gì?",
    "options": [
      "Đánh đổ đế quốc chủ nghĩa Pháp và bọn phong kiến, làm cho nước Nam được hoàn toàn độc lập",
      "Chỉ tập trung chia lại ruộng đất cho nông dân",
      "Đòi thực dân Pháp ban hành hiến pháp thuộc địa",
      "Hợp tác với tư sản mại bản để phát triển công nghiệp"
    ],
    "answer": 0,
    "hint": "Đặt nhiệm vụ chống đế quốc, giải phóng dân tộc lên hàng đầu.",
    "explain": "Chánh cương vắn tắt xác định rõ mục tiêu đánh đổ đế quốc Pháp và bọn phong kiến, làm cho nước Nam hoàn toàn độc lập."
  },
  {
    "id": 27,
    "chapter": 1,
    "stepId": "1.4",
    "q": "Về lực lượng cách mạng, Cương lĩnh chính trị đầu tiên (2/1930) chủ trương đối xử thế nào với phú nông, trung tiểu địa chủ và tư bản An Nam chưa rõ mặt phản cách mạng?",
    "options": [
      "Đánh đổ toàn bộ ngay lập tức",
      "Lợi dụng, ít lâu mới làm cho họ đứng trung lập",
      "Giao quyền lãnh đạo cách mạng cho họ",
      "Không đề cập đến các tầng lớp này"
    ],
    "answer": 1,
    "hint": "Thể hiện sách lược đại đoàn kết dân tộc mềm dẻo của Nguyễn Ái Quốc.",
    "explain": "Cương lĩnh 2/1930 chủ trương đoàn kết rộng rãi, phân hóa kẻ thù, lợi dụng hoặc trung lập những bộ phận chưa rõ mặt phản cách mạng."
  },
  {
    "id": 28,
    "chapter": 1,
    "stepId": "1.4",
    "q": "Đại hội đại biểu toàn quốc lần thứ III của Đảng (9/1960) đã quyết định lấy ngày nào hằng năm làm Ngày kỷ niệm thành lập Đảng?",
    "options": [
      "Ngày 6/1",
      "Ngày 3/2",
      "Ngày 7/2",
      "Ngày 19/5"
    ],
    "answer": 1,
    "hint": "Dựa trên mốc Hội nghị hợp nhất đầu năm 1930.",
    "explain": "Đại hội III (1960) quyết nghị lấy ngày 3/2 dương lịch hằng năm làm ngày kỷ niệm thành lập Đảng Cộng sản Việt Nam."
  },
  {
    "id": 29,
    "chapter": 1,
    "stepId": "1.4",
    "q": "Sự ra đời của Đảng Cộng sản Việt Nam đã đưa cách mạng Việt Nam trở thành một bộ phận khăng khít của phong trào nào?",
    "options": [
      "Cách mạng dân chủ tư sản phương Tây",
      "Cách mạng vô sản thế giới",
      "Phong trào cải lương châu Á",
      "Liên minh phong kiến phương Đông"
    ],
    "answer": 1,
    "hint": "Gắn liền với Quốc tế Cộng sản và phong trào giải phóng dân tộc tiến bộ.",
    "explain": "Từ năm 1930, cách mạng Việt Nam chính thức trở thành một bộ phận khăng khít của cách mạng vô sản thế giới."
  },
  {
    "id": 30,
    "chapter": 1,
    "stepId": "1.5",
    "q": "Hội nghị Ban Chấp hành Trung ương lần thứ nhất (10/1930) đã quyết định đổi tên Đảng Cộng sản Việt Nam thành gì?",
    "options": [
      "Đảng Lao động Việt Nam",
      "Đảng Cộng sản Đông Dương",
      "Đông Dương Cộng sản Đảng",
      "Hội Nghiên cứu Chủ nghĩa Mác"
    ],
    "answer": 1,
    "hint": "Theo chỉ thị của Quốc tế Cộng sản lúc bấy giờ.",
    "explain": "HNTW tháng 10/1930 đổi tên Đảng thành Đảng Cộng sản Đông Dương và thông qua Luận cương chính trị."
  },
  {
    "id": 31,
    "chapter": 1,
    "stepId": "1.5",
    "q": "Hạn chế cốt lõi của Luận cương chính trị tháng 10/1930 so với Cương lĩnh chính trị đầu tiên (2/1930) là gì?",
    "options": [
      "Không đề cập đến vai trò lãnh đạo của Đảng",
      "Chưa đặt nhiệm vụ giải phóng dân tộc lên hàng đầu và chưa tập hợp rộng rãi các giai cấp yêu nước khác ngoài công-nông",
      "Không chủ trương liên hệ với cách mạng thế giới",
      "Chủ trương đi theo con đường tư bản chủ nghĩa"
    ],
    "answer": 1,
    "hint": "Luận cương nặng về đấu tranh giai cấp và cách mạng ruộng đất.",
    "explain": "Luận cương 10/1930 chưa thấy rõ mâu thuẫn chủ yếu là mâu thuẫn dân tộc, đánh giá thấp khả năng cách mạng của tiểu tư sản, tư sản dân tộc và trung-tiểu địa chủ."
  },
  {
    "id": 32,
    "chapter": 1,
    "stepId": "1.5",
    "q": "Ai là Tổng Bí thư đầu tiên của Đảng được bầu tại Hội nghị Trung ương tháng 10/1930?",
    "options": [
      "Nguyễn Ái Quốc",
      "Trần Phú",
      "Lê Hồng Phong",
      "Hà Huy Tập"
    ],
    "answer": 1,
    "hint": "Đồng chí cũng là người soạn thảo Luận cương chính trị tháng 10/1930.",
    "explain": "HNTW lần thứ nhất (10/1930) bầu Trần Phú làm Tổng Bí thư đầu tiên của Đảng."
  },
  {
    "id": 33,
    "chapter": 1,
    "stepId": "1.5",
    "q": "Luận cương chính trị tháng 10/1930 xác định hai động lực chính của cách mạng tư sản dân quyền ở Đông Dương là những giai cấp nào?",
    "options": [
      "Công nhân và tiểu tư sản",
      "Vô sản (công nhân) và nông dân",
      "Nông dân và tư sản dân tộc",
      "Công nhân và trí thức"
    ],
    "answer": 1,
    "hint": "Luận cương chưa đánh giá đúng vai trò của tiểu tư sản, tư sản dân tộc.",
    "explain": "Luận cương 10/1930 chỉ nhấn mạnh động lực cách mạng là giai cấp vô sản và nông dân."
  },
  {
    "id": 34,
    "chapter": 1,
    "stepId": "1.5",
    "q": "Điểm giống nhau cơ bản giữa Cương lĩnh chính trị đầu tiên (2/1930) và Luận cương chính trị (10/1930) là gì?",
    "options": [
      "Đều xác định phạm vi giải quyết vấn đề dân tộc riêng ở Việt Nam",
      "Đều khẳng định con đường cách mạng vô sản, vai trò lãnh đạo của Đảng và đoàn kết quốc tế",
      "Đều đặt nhiệm vụ cách mạng ruộng đất lên trước giải phóng dân tộc",
      "Đều đánh giá cao vai trò của trung, tiểu địa chủ"
    ],
    "answer": 1,
    "hint": "Cả hai văn kiện đều thống nhất về phương hướng chiến lược cơ bản.",
    "explain": "Cả hai văn kiện đều thống nhất đi theo con đường cách mạng vô sản tiến lên CNXH, khẳng định vai trò lãnh đạo của Đảng và đoàn kết quốc tế."
  },
  {
    "id": 35,
    "chapter": 1,
    "stepId": "1.5",
    "q": "Nguyên nhân chủ yếu dẫn đến những hạn chế \"tả khuynh\" trong Luận cương chính trị tháng 10/1930 là gì?",
    "options": [
      "Chưa nắm vững đặc điểm xã hội thuộc địa nửa phong kiến và chịu ảnh hưởng tư tưởng \"tả khuynh\" của Quốc tế Cộng sản lúc bấy giờ",
      "Do thiếu sự tham gia của giai cấp công nhân",
      "Do thực dân Pháp đã nhượng bộ về chính trị",
      "Do ảnh hưởng của tư tưởng cải lương tư sản"
    ],
    "answer": 0,
    "hint": "Quốc tế Cộng sản giai đoạn 1928–1934 nhấn mạnh đấu tranh giai cấp.",
    "explain": "Hạn chế của Luận cương bắt nguồn từ việc chưa nhận thức sâu sắc đặc điểm xã hội thuộc địa và chịu ảnh hưởng nhận thức giáo điều từ Quốc tế Cộng sản."
  },
  {
    "id": 36,
    "chapter": 1,
    "stepId": "1.5",
    "q": "Luận cương chính trị tháng 10/1930 đã nhận định vấn đề nào là \"cái cốt của cách mạng tư sản dân quyền\"?",
    "options": [
      "Vấn đề dân tộc",
      "Vấn đề thổ địa (ruộng đất)",
      "Vấn đề công nghiệp hóa",
      "Vấn đề văn hóa giáo dục"
    ],
    "answer": 1,
    "hint": "Đây chính là biểu hiện của việc đặt nặng đấu tranh giai cấp.",
    "explain": "Luận cương 10/1930 coi \"vấn đề thổ địa là cái cốt của cách mạng tư sản dân quyền\", chưa đặt nhiệm vụ giải phóng dân tộc lên vị trí hàng đầu."
  },
  {
    "id": 37,
    "chapter": 1,
    "stepId": "1.6",
    "q": "Đại hội đại biểu toàn quốc lần thứ I của Đảng (3/1935) được tổ chức tại đâu?",
    "options": [
      "Hương Cảng",
      "Ma Cao (Trung Quốc)",
      "Tuyên Quang",
      "Cao Bằng"
    ],
    "answer": 1,
    "hint": "Đại hội đánh dấu sự khôi phục tổ chức Đảng sau cao trào 1930–1931.",
    "explain": "Đại hội I của Đảng họp tại Ma Cao (Trung Quốc) vào tháng 3/1935, bầu Lê Hồng Phong làm Tổng Bí thư."
  },
  {
    "id": 38,
    "chapter": 1,
    "stepId": "1.6",
    "q": "Hội nghị Trung ương nào mở đầu cho sự chuyển hướng chỉ đạo chiến lược của Đảng khi Chiến tranh thế giới thứ II bùng nổ?",
    "options": [
      "Hội nghị Trung ương 6 (11/1939)",
      "Hội nghị Trung ương 7 (11/1940)",
      "Hội nghị Trung ương 8 (5/1941)",
      "Hội nghị Trung ương tháng 7/1936"
    ],
    "answer": 0,
    "hint": "Diễn ra tại Bà Điểm (Hóc Môn, Gia Định) tháng 11/1939.",
    "explain": "HNTW 6 (11/1939) mở đầu chuyển hướng, HNTW 7 (11/1940) tiếp tục khẳng định và HNTW 8 (5/1941) hoàn chỉnh chuyển hướng."
  },
  {
    "id": 39,
    "chapter": 1,
    "stepId": "1.6",
    "q": "Tại Hội nghị Trung ương 8 (5/1941), Đảng quyết định thành lập mặt trận dân tộc thống nhất nào ở Việt Nam?",
    "options": [
      "Mặt trận Dân chủ Đông Dương",
      "Mặt trận Phản đế Đông Dương",
      "Mặt trận Việt Nam Độc lập Đồng minh (Việt Minh)",
      "Mặt trận Liên Việt"
    ],
    "answer": 2,
    "hint": "Tên gọi gắn liền với ngọn cờ giải phóng dân tộc trong CMT8 1945.",
    "explain": "HNTW 8 (5/1941) thành lập Mặt trận Việt Minh để đoàn kết mọi tầng lớp nhân dân yêu nước."
  },
  {
    "id": 40,
    "chapter": 1,
    "stepId": "1.6",
    "q": "Trong cao trào dân chủ 1936–1939, mục tiêu đấu tranh trước mắt của nhân dân Đông Dương là gì?",
    "options": [
      "Đánh đổ hoàn toàn thực dân Pháp lập chính quyền Xô viết",
      "Chống phát xít, chống chiến tranh đế quốc, chống phản động thuộc địa và tay sai, đòi tự do, dân chủ, cơm áo và hòa bình",
      "Tịch thu toàn bộ ruộng đất của địa chủ chia cho dân cày",
      "Tổng khởi nghĩa vũ trang giành chính quyền cả nước"
    ],
    "answer": 1,
    "hint": "Diễn ra khi Mặt trận Nhân dân Pháp lên cầm quyền năm 1936.",
    "explain": "HNTW tháng 7/1936 chủ trương chuyển sang đấu tranh công khai, hợp pháp đòi tự do, dân sinh, dân chủ, chống phát xít và chiến tranh."
  },
  {
    "id": 41,
    "chapter": 1,
    "stepId": "1.6",
    "q": "Tại Hội nghị Trung ương 8 (5/1941), Đảng đã xử lý khẩu hiệu cách mạng ruộng đất như thế nào để tập trung cho giải phóng dân tộc?",
    "options": [
      "Tiếp tục tịch thu toàn bộ ruộng đất của mọi địa chủ",
      "Tạm gác khẩu hiệu \"đánh đổ địa chủ, chia ruộng đất cho dân cày\", thay bằng tịch thu ruộng đất của đế quốc và Việt gian, giảm tô giảm tức",
      "Xóa bỏ vĩnh viễn quyền lợi của nông dân",
      "Giao toàn bộ ruộng đất cho tư sản dân tộc quản lý"
    ],
    "answer": 1,
    "hint": "Nhằm phân hóa giai cấp địa chủ và lôi kéo trung, tiểu địa chủ yêu nước.",
    "explain": "HNTW 8 tạm gác khẩu hiệu cách mạng ruộng đất để tập trung tối đa lực lượng toàn dân tộc vào nhiệm vụ giải phóng dân tộc."
  },
  {
    "id": 42,
    "chapter": 1,
    "stepId": "1.6",
    "q": "Hội nghị Trung ương 8 (5/1941) đã xác định nhiệm vụ trung tâm của toàn Đảng, toàn dân lúc này là gì?",
    "options": [
      "Đấu tranh nghị trường đòi cải cách",
      "Chuẩn bị khởi nghĩa vũ trang giành chính quyền",
      "Xây dựng công nghiệp nặng ở vùng giải phóng",
      "Chờ đợi quân Đồng minh đến giải phóng"
    ],
    "answer": 1,
    "hint": "Đi từ khởi nghĩa từng phần tiến lên tổng khởi nghĩa.",
    "explain": "HNTW 8 xác định chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm của toàn Đảng, toàn dân."
  },
  {
    "id": 43,
    "chapter": 1,
    "stepId": "1.6",
    "q": "Sau 30 năm bôn ba nước ngoài, Nguyễn Ái Quốc trở về Tổ quốc trực tiếp lãnh đạo cách mạng Việt Nam tại Pác Bó (Cao Bằng) vào ngày nào?",
    "options": [
      "28/1/1941",
      "19/5/1941",
      "22/12/1944",
      "9/3/1945"
    ],
    "answer": 0,
    "hint": "Đầu năm 1941, trước khi triệu tập HNTW 8 vào tháng 5/1941.",
    "explain": "Ngày 28/1/1941, Nguyễn Ái Quốc vượt mốc 108 biên giới Việt - Trung về Pác Bó (Cao Bằng) trực tiếp lãnh đạo cách mạng."
  },
  {
    "id": 44,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Sự kiện trực tiếp nào dẫn đến việc Ban Thường vụ Trung ương Đảng ra Chỉ thị \"Nhật - Pháp bắn nhau và hành động của chúng ta\" (12/3/1945)?",
    "options": [
      "Phát xít Đức đầu hàng Đồng minh",
      "Phát xít Nhật đảo chính lật đổ thực dân Pháp ở Đông Dương (9/3/1945)",
      "Nhật Bản đầu hàng Đồng minh không điều kiện",
      "Quân đội Tưởng Giới Thạch vào miền Bắc"
    ],
    "answer": 1,
    "hint": "Sự kiện xảy ra vào đêm 9/3/1945.",
    "explain": "Đêm 9/3/1945 Nhật đảo chính Pháp độc chiếm Đông Dương; ngày 12/3/1945 Đảng ra Chỉ thị kịp thời chuyển hướng khẩu hiệu sang \"Đánh đuổi phát xít Nhật\"."
  },
  {
    "id": 45,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Trong cao trào kháng Nhật cứu nước (từ 3/1945), khẩu hiệu nào đã đáp ứng trúng nguyện vọng cấp bách nhất của hàng triệu nông dân miền Bắc?",
    "options": [
      "Người cày có ruộng",
      "Phá kho thóc, giải quyết nạn đói",
      "Giảm tô, giảm tức",
      "Đòi tự do báo chí"
    ],
    "answer": 1,
    "hint": "Gắn với thảm họa nạn đói khủng khiếp đầu năm 1945.",
    "explain": "Khẩu hiệu \"Phá kho thóc, giải quyết nạn đói\" đã thổi bùng phong trào quần chúng rộng lớn làm tiền đề trực tiếp cho Tổng khởi nghĩa."
  },
  {
    "id": 46,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Hội nghị toàn quốc của Đảng (13–15/8/1945) và Quốc dân Đại hội (16/8/1945) quyết định Tổng khởi nghĩa diễn ra tại địa danh nào?",
    "options": [
      "Pác Bó (Cao Bằng)",
      "Tân Trào (Tuyên Quang)",
      "Đình Bảng (Bắc Ninh)",
      "Hà Nội"
    ],
    "answer": 1,
    "hint": "Thủ đô Khu giải phóng Việt Bắc năm 1945.",
    "explain": "Tại Tân Trào (Tuyên Quang), Đảng và Quốc dân Đại hội đã phát lệnh Tổng khởi nghĩa giành chính quyền trong cả nước."
  },
  {
    "id": 47,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Trong Tổng khởi nghĩa tháng Tám năm 1945, ba đô thị lớn Hà Nội, Huế, Sài Gòn lần lượt giành chính quyền vào những ngày nào?",
    "options": [
      "15/8, 19/8, 23/8/1945",
      "19/8, 23/8, 25/8/1945",
      "19/8, 25/8, 28/8/1945",
      "14/8, 19/8, 2/9/1945"
    ],
    "answer": 1,
    "hint": "Hà Nội ngày 19/8, sau đó 4 ngày là Huế và 2 ngày sau là Sài Gòn.",
    "explain": "Thắng lợi ở Hà Nội (19/8), Huế (23/8) và Sài Gòn (25/8) đã quyết định thắng lợi nhanh chóng của CMT8 trên phạm vi cả nước."
  },
  {
    "id": 48,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Vì sao Hội nghị toàn quốc của Đảng (8/1945) nhấn mạnh phải giành chính quyền \"trước khi quân Đồng minh vào Đông Dương\"?",
    "options": [
      "Để quân Nhật không kịp rút về nước",
      "Để nhân dân ta đón quân Đồng minh với tư cách người chủ của một nước độc lập, tránh bị biến lại thành thuộc địa",
      "Để kịp tổ chức lễ Quốc khánh vào đầu tháng 9",
      "Vì quân Đồng minh không cho phép thành lập mặt trận Việt Minh"
    ],
    "answer": 1,
    "hint": "Theo thỏa thuận Potsdam, quân Tưởng vào miền Bắc và quân Anh vào miền Nam giải giáp Nhật.",
    "explain": "Giành chính quyền trước khi quân Đồng minh vào giúp ta tạo lập vị thế hợp pháp của quốc gia độc lập, chủ động đối phó với âm mưu tái xâm lược."
  },
  {
    "id": 49,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Ngày 22/12/1944, đội vũ trang chủ lực đầu tiên do Hồ Chí Minh chỉ thị thành lập (tiền thân của Quân đội nhân dân Việt Nam) có tên là gì?",
    "options": [
      "Đội Du kích Bắc Sơn",
      "Đội Cứu quốc quân",
      "Đội Việt Nam Tuyên truyền Giải phóng quân",
      "Việt Nam Giải phóng quân"
    ],
    "answer": 2,
    "hint": "Do đồng chí Võ Nguyên Giáp trực tiếp tổ chức tại rừng Trần Hưng Đạo (Cao Bằng).",
    "explain": "Đội Việt Nam Tuyên truyền Giải phóng quân thành lập ngày 22/12/1944, đánh thắng ngay hai trận Phay Khắt và Nà Ngần."
  },
  {
    "id": 50,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Cách mạng tháng Tám năm 1945 thành công đã mở ra kỷ nguyên mới nào trong lịch sử dân tộc Việt Nam?",
    "options": [
      "Kỷ nguyên phong kiến tự chủ",
      "Kỷ nguyên độc lập dân tộc gắn liền với chủ nghĩa xã hội",
      "Kỷ nguyên cải cách dân chủ tư sản",
      "Kỷ nguyên hội nhập kinh tế toàn cầu"
    ],
    "answer": 1,
    "hint": "Chấm dứt hơn 80 năm đô hộ của thực dân Pháp và hàng nghìn năm chế độ quân chủ.",
    "explain": "CMT8 1945 lập nên nước VNDCCH — Nhà nước công nông đầu tiên ở Đông Nam Á, mở ra kỷ nguyên độc lập, tự do và tiến lên CNXH."
  },
  {
    "id": 51,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Ngay sau Cách mạng tháng Tám 1945, nước Việt Nam Dân chủ Cộng hòa phải đối mặt với 3 thứ giặc nào?",
    "options": [
      "Giặc đói, giặc dốt và giặc ngoại xâm",
      "Giặc lụt, giặc hạn và giặc ngoại xâm",
      "Giặc tham nhũng, giặc dốt và giặc đói",
      "Giặc ngoại xâm, nội phản và lạm phát"
    ],
    "answer": 0,
    "hint": "Cụm từ quen thuộc mô tả tình thế \"ngàn cân treo sợi tóc\" cuối năm 1945.",
    "explain": "Chính quyền non trẻ phải đồng thời diệt giặc đói, diệt giặc dốt và chống giặc ngoại xâm."
  },
  {
    "id": 52,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Thực dân Pháp nổ súng mở đầu cuộc chiến tranh xâm lược Việt Nam lần thứ hai tại Sài Gòn vào ngày nào?",
    "options": [
      "2/9/1945",
      "23/9/1945",
      "25/11/1945",
      "19/12/1946"
    ],
    "answer": 1,
    "hint": "Đây là Ngày Nam Bộ kháng chiến.",
    "explain": "Đêm 22 rạng sáng 23/9/1945, được quân Anh giúp sức, thực dân Pháp nổ súng đánh chiếm Sài Gòn, mở đầu xâm lược lần 2."
  },
  {
    "id": 53,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Sách lược ngoại giao của Đảng ta trong giai đoạn từ tháng 9/1945 đến tháng 2/1946 là gì?",
    "options": [
      "Hòa với Pháp để đuổi Tưởng",
      "Hòa với Tưởng ở miền Bắc để tập trung đánh Pháp ở Nam Bộ",
      "Đánh cả Pháp và Tưởng cùng một lúc",
      "Ký Tạm ước với Pháp"
    ],
    "answer": 1,
    "hint": "Trước khi Pháp và Tưởng ký Hiệp ước Hoa - Pháp (28/2/1946).",
    "explain": "Giai đoạn 9/1945–2/1946 ta thực hiện sách lược hòa hoãn với Tưởng ở miền Bắc để dồn sức chống Pháp ở miền Nam."
  },
  {
    "id": 54,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Văn kiện nào được Chủ tịch Hồ Chí Minh ký với đại diện Chính phủ Pháp ngày 14/9/1946 nhằm tiếp tục kéo dài thời gian hòa bình chuẩn bị kháng chiến?",
    "options": [
      "Hiệp định Sơ bộ",
      "Tạm ước Việt - Pháp",
      "Hiệp định Giơnevơ",
      "Hiệp ước Hoa - Pháp"
    ],
    "answer": 1,
    "hint": "Được ký sau khi Hội nghị Phôngtenơblô không đạt kết quả.",
    "explain": "Tạm ước 14/9/1946 thể hiện thiện chí hòa bình và giúp ta có thêm thời gian quý báu chuẩn bị lực lượng trước khi Toàn quốc kháng chiến bùng nổ."
  },
  {
    "id": 55,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Cuộc Tổng tuyển cử bầu Quốc hội khóa I — Quốc hội đầu tiên của nước Việt Nam Dân chủ Cộng hòa diễn ra vào ngày nào?",
    "options": [
      "2/9/1945",
      "6/1/1946",
      "6/3/1946",
      "9/11/1946"
    ],
    "answer": 1,
    "hint": "Diễn ra đầu năm 1946 với hơn 89% cử tri cả nước đi bỏ phiếu.",
    "explain": "Ngày 6/1/1946, Tổng tuyển cử bầu Quốc hội khóa I thành công rực rỡ, khẳng định tính hợp pháp của chính quyền nhân dân."
  },
  {
    "id": 56,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Chỉ thị \"Kháng chiến kiến quốc\" ngày 25/11/1945 của Ban Chấp hành Trung ương Đảng xác định nhiệm vụ bao trùm, cấp bách nhất là gì?",
    "options": [
      "Cải cách ruộng đất triệt để",
      "Củng cố chính quyền, chống thực dân Pháp xâm lược, bài trừ nội phản, cải thiện đời sống nhân dân",
      "Phát triển công nghiệp nặng",
      "Mở rộng quan hệ thương mại với châu Âu"
    ],
    "answer": 1,
    "hint": "Gồm 4 nhiệm vụ chủ yếu trong đó củng cố chính quyền là trung tâm.",
    "explain": "Chỉ thị Kháng chiến kiến quốc (25/11/1945) vạch ra 4 nhiệm vụ cấp bách nhằm bảo vệ vững chắc nền độc lập non trẻ."
  },
  {
    "id": 57,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Để giải quyết nạn mù chữ (diệt \"giặc dốt\") ngay sau CMT8 1945, Chính phủ đã thành lập cơ quan nào ngày 8/9/1945?",
    "options": [
      "Bộ Đại học",
      "Nha Bình dân học vụ",
      "Hội Truyền bá chữ Quốc ngữ",
      "Viện Hàn lâm Khoa học"
    ],
    "answer": 1,
    "hint": "Phong trào xóa mù chữ rộng khắp cho mọi tầng lớp nhân dân.",
    "explain": "Nha Bình dân học vụ được thành lập ngày 8/9/1945, chỉ sau 1 năm đã giúp hơn 2,5 triệu người thoát nạn mù chữ."
  },
  {
    "id": 58,
    "chapter": 2,
    "stepId": "2.2",
    "q": "Cuộc Kháng chiến toàn quốc chống thực dân Pháp chính thức bùng nổ vào thời gian nào?",
    "options": [
      "23/9/1945",
      "6/3/1946",
      "19/12/1946",
      "7/5/1954"
    ],
    "answer": 2,
    "hint": "Gắn liền với Lời kêu gọi toàn quốc kháng chiến của Chủ tịch Hồ Chí Minh.",
    "explain": "Đêm 19/12/1946, ta nổ súng mở đầu Toàn quốc kháng chiến chống thực dân Pháp xâm lược."
  },
  {
    "id": 59,
    "chapter": 2,
    "stepId": "2.2",
    "q": "Văn kiện nào sau đây KHÔNG nằm trong 3 văn kiện nền tảng hình thành đường lối kháng chiến chống thực dân Pháp (1946–1947)?",
    "options": [
      "Lời kêu gọi toàn quốc kháng chiến",
      "Chỉ thị Toàn dân kháng chiến",
      "Tác phẩm Kháng chiến nhất định thắng lợi",
      "Đề cương cách mạng miền Nam"
    ],
    "answer": 3,
    "hint": "Đề cương cách mạng miền Nam ra đời năm 1956 trong kháng chiến chống Mỹ.",
    "explain": "3 văn kiện nền tảng của đường lối kháng chiến chống Pháp là: Chỉ thị Toàn dân kháng chiến (12/12/1946), Lời kêu gọi toàn quốc kháng chiến (19/12/1946) và tác phẩm Kháng chiến nhất định thắng lợi (1947)."
  },
  {
    "id": 60,
    "chapter": 2,
    "stepId": "2.2",
    "q": "Trong đường lối kháng chiến chống Pháp, câu nói bất hủ \"Chúng ta thà hy sinh tất cả, chứ nhất định không chịu mất nước, nhất định không chịu làm nô lệ\" trích từ văn kiện nào?",
    "options": [
      "Tuyên ngôn Độc lập (2/9/1945)",
      "Lời kêu gọi toàn quốc kháng chiến (19/12/1946)",
      "Chỉ thị Kháng chiến kiến quốc (25/11/1945)",
      "Chính cương Đảng Lao động Việt Nam (2/1951)"
    ],
    "answer": 1,
    "hint": "Do Chủ tịch Hồ Chí Minh viết đêm 19/12/1946.",
    "explain": "Đây là câu nói nổi tiếng trong Lời kêu gọi toàn quốc kháng chiến của Chủ tịch Hồ Chí Minh (19/12/1946)."
  },
  {
    "id": 61,
    "chapter": 2,
    "stepId": "2.2",
    "q": "Nguyên nhân trực tiếp dẫn đến việc Đảng phát động Toàn quốc kháng chiến đêm 19/12/1946 là gì?",
    "options": [
      "Pháp gửi tối hậu thư (18/12/1946) đòi giải tán lực lượng tự vệ chiến đấu và trao quyền kiểm soát Hà Nội cho quân Pháp",
      "Pháp đồng ý rút quân khỏi miền Bắc",
      "Quân Tưởng quay trở lại miền Bắc",
      "Hiệp định Giơnevơ bị phá vỡ"
    ],
    "answer": 0,
    "hint": "Thực dân Pháp cố tình gây chiến, đẩy ta đến giới hạn không thể nhân nhượng thêm.",
    "explain": "Sau hàng loạt hành động khiêu khích, tối hậu thư ngày 18/12/1946 của Pháp đã buộc ta phải phát động Toàn quốc kháng chiến."
  },
  {
    "id": 62,
    "chapter": 2,
    "stepId": "2.2",
    "q": "Trong phương châm kháng chiến chống Pháp \"Toàn dân, toàn diện, lâu dài, dựa vào sức mình là chính\", kháng chiến toàn diện có nghĩa là gì?",
    "options": [
      "Chỉ đánh địch bằng quân sự ở mọi tỉnh thành",
      "Đánh địch trên tất cả các mặt trận: quân sự, chính trị, kinh tế, văn hóa, ngoại giao",
      "Chỉ tập trung sản xuất nông nghiệp ở hậu phương",
      "Chỉ đấu tranh ngoại giao tại Liên Hợp Quốc"
    ],
    "answer": 1,
    "hint": "Vừa kháng chiến vừa kiến quốc trên mọi lĩnh vực đời sống.",
    "explain": "Kháng chiến toàn diện là đánh địch trên mọi mặt trận quân sự, chính trị, kinh tế, văn hóa, ngoại giao để tạo sức mạnh tổng hợp."
  },
  {
    "id": 63,
    "chapter": 2,
    "stepId": "2.2",
    "q": "Chiến thắng nào trong Thu - Đông 1947 đã làm phá sản hoàn toàn chiến lược \"đánh nhanh thắng nhanh\" của thực dân Pháp?",
    "options": [
      "Chiến thắng Việt Bắc Thu - Đông 1947",
      "Chiến thắng Biên giới Thu - Đông 1950",
      "Chiến thắng Hòa Bình 1951",
      "Chiến thắng Điện Biên Phủ 1954"
    ],
    "answer": 0,
    "hint": "Bảo toàn cơ quan đầu não kháng chiến tại căn cứ địa Việt Bắc.",
    "explain": "Chiến thắng Việt Bắc Thu - Đông 1947 đập tan cuộc tiến công của Pháp, buộc Pháp chuyển sang đánh lâu dài với ta."
  },
  {
    "id": 64,
    "chapter": 2,
    "stepId": "2.2",
    "q": "Chiến thắng nào năm 1950 đã khai thông biên giới Việt - Trung, mở đường nối liền nước ta với các nước XHCN và đưa ta lên thế chủ động trên chiến trường chính Bắc Bộ?",
    "options": [
      "Chiến dịch Việt Bắc 1947",
      "Chiến dịch Biên giới Thu - Đông 1950",
      "Chiến dịch Tây Bắc 1952",
      "Chiến dịch Thượng Lào 1953"
    ],
    "answer": 1,
    "hint": "Chủ tịch Hồ Chí Minh trực tiếp ra mặt trận chỉ đạo chiến dịch này.",
    "explain": "Chiến thắng Biên giới Thu - Đông 1950 phá vỡ thế bao vây của địch và mở ra bước ngoặt đưa ta giành thế chủ động chiến lược."
  },
  {
    "id": 65,
    "chapter": 2,
    "stepId": "2.3",
    "q": "Đại hội đại biểu toàn quốc lần thứ II của Đảng (2/1951) diễn ra tại tỉnh nào?",
    "options": [
      "Cao Bằng",
      "Tuyên Quang",
      "Thái Nguyên",
      "Hà Nội"
    ],
    "answer": 1,
    "hint": "Cụ thể là xã Vinh Quang, huyện Chiêm Hóa.",
    "explain": "Đại hội II (2/1951) họp tại Chiêm Hóa, Tuyên Quang — là Đại hội đầu tiên tổ chức trong nước."
  },
  {
    "id": 66,
    "chapter": 2,
    "stepId": "2.3",
    "q": "Chính cương Đảng Lao động Việt Nam (2/1951) xác định xã hội Việt Nam lúc đó có 3 tính chất nào?",
    "options": [
      "Thuộc địa, nửa phong kiến và tư bản chủ nghĩa",
      "Dân chủ nhân dân, một phần thuộc địa và nửa phong kiến",
      "Xã hội chủ nghĩa, dân chủ nhân dân và phong kiến",
      "Thuộc địa kiểu mới, phong kiến và dân chủ"
    ],
    "answer": 1,
    "hint": "Đã có thêm yếu tố chế độ mới sau CMT8 1945.",
    "explain": "Chính cương 1951 xác định 3 tính chất: dân chủ nhân dân, một phần thuộc địa và nửa phong kiến."
  },
  {
    "id": 67,
    "chapter": 2,
    "stepId": "2.3",
    "q": "Đối tượng chính của cách mạng Việt Nam được Chính cương Đảng Lao động Việt Nam (2/1951) xác định là ai?",
    "options": [
      "Giai cấp địa chủ phong kiến",
      "Chủ nghĩa đế quốc xâm lược (Pháp và can thiệp Mỹ)",
      "Giai cấp tư sản dân tộc",
      "Phát xít Nhật"
    ],
    "answer": 1,
    "hint": "Đối tượng phụ là phong kiến phản động.",
    "explain": "Chính cương 1951 xác định đối tượng chính là chủ nghĩa đế quốc xâm lược (cụ thể là thực dân Pháp và can thiệp Mỹ)."
  },
  {
    "id": 68,
    "chapter": 2,
    "stepId": "2.3",
    "q": "Tại Đại hội II (2/1951), vì sao Đảng quyết định tách Đảng Cộng sản Đông Dương thành 3 Đảng riêng ở Việt Nam, Lào và Campuchia?",
    "options": [
      "Để phù hợp với đặc điểm phát triển riêng của từng dân tộc và phát huy cao nhất tinh thần tự chủ của mỗi nước",
      "Vì 3 nước không còn liên minh chiến đấu chống Pháp",
      "Theo yêu cầu của thực dân Pháp",
      "Vì tổ chức Đảng ở Lào và Campuchia đã giải thể"
    ],
    "answer": 0,
    "hint": "Mỗi nước có Đảng riêng để trực tiếp lãnh đạo cuộc kháng chiến của dân tộc mình.",
    "explain": "Quyết định thành lập ở mỗi nước Đông Dương một Đảng riêng thể hiện sự trưởng thành và phù hợp với yêu cầu thực tiễn của cách mạng 3 nước."
  },
  {
    "id": 69,
    "chapter": 2,
    "stepId": "2.3",
    "q": "Đại hội II (2/1951) đã bầu ai làm Chủ tịch Đảng và ai làm Tổng Bí thư?",
    "options": [
      "Hồ Chí Minh làm Chủ tịch Đảng, Trường Chinh làm Tổng Bí thư",
      "Trường Chinh làm Chủ tịch Đảng, Lê Duẩn làm Tổng Bí thư",
      "Hồ Chí Minh làm Chủ tịch Đảng, Phạm Văn Đồng làm Tổng Bí thư",
      "Hồ Chí Minh làm Chủ tịch Đảng, Võ Nguyên Giáp làm Tổng Bí thư"
    ],
    "answer": 0,
    "hint": "Hai vị lãnh tụ chủ chốt trong suốt cuộc kháng chiến chống Pháp.",
    "explain": "Đại hội II bầu Hồ Chí Minh làm Chủ tịch Đảng và đồng chí Trường Chinh làm Tổng Bí thư."
  },
  {
    "id": 70,
    "chapter": 2,
    "stepId": "2.3",
    "q": "Theo Chính cương Đảng Lao động Việt Nam (2/1951), cuộc cách mạng ở Việt Nam lúc này được gọi tên là gì?",
    "options": [
      "Cách mạng tư sản dân quyền",
      "Cách mạng dân tộc dân chủ nhân dân",
      "Cách mạng xã hội chủ nghĩa",
      "Cách mạng giải phóng giai cấp"
    ],
    "answer": 1,
    "hint": "Thể hiện đầy đủ cả nhiệm vụ dân tộc, dân chủ và vai trò của nhân dân.",
    "explain": "Chính cương 1951 gọi tên cuộc cách mạng là Cách mạng dân tộc dân chủ nhân dân tiến lên CNXH."
  },
  {
    "id": 71,
    "chapter": 2,
    "stepId": "2.3",
    "q": "Trong giai đoạn 1951–1953, để bồi dưỡng sức dân (nhất là nông dân) đẩy mạnh kháng chiến, Đảng và Chính phủ đã thực hiện chính sách lớn nào?",
    "options": [
      "Phát động quần chúng giảm tô, giảm tức và tiến tới cải cách ruộng đất",
      "Tăng thuế nông nghiệp gấp đôi",
      "Quốc hữu hóa toàn bộ ruộng đất của nông dân",
      "Tạm dừng sản xuất nông nghiệp để tập trung công nghiệp"
    ],
    "answer": 0,
    "hint": "Luật Cải cách ruộng đất được Quốc hội thông qua tháng 12/1953.",
    "explain": "Chính sách giảm tô, giảm tức và cải cách ruộng đất đã cổ vũ mạnh mẽ tinh thần nông dân hăng hái đi dân công, đóng góp cho chiến dịch Điện Biên Phủ."
  },
  {
    "id": 72,
    "chapter": 2,
    "stepId": "2.4",
    "q": "Chiến thắng lịch sử nào ngày 7/5/1954 đã trực tiếp buộc thực dân Pháp phải ký Hiệp định Giơnevơ về Đông Dương?",
    "options": [
      "Chiến thắng Việt Bắc Thu - Đông 1947",
      "Chiến thắng Biên giới 1950",
      "Chiến thắng Điện Biên Phủ",
      "Chiến thắng Ấp Bắc"
    ],
    "answer": 2,
    "hint": "\"Lừng lẫy năm châu, chấn động địa cầu\".",
    "explain": "Chiến thắng Điện Biên Phủ (7/5/1954) giáng đòn quyết định, buộc Pháp ký Hiệp định Giơnevơ (21/7/1954)."
  },
  {
    "id": 73,
    "chapter": 2,
    "stepId": "2.4",
    "q": "Theo Hiệp định Giơnevơ (7/1954), cuộc tổng tuyển cử tự do thống nhất hai miền Việt Nam dự kiến tổ chức vào thời gian nào?",
    "options": [
      "Tháng 7/1955",
      "Tháng 7/1956",
      "Tháng 7/1958",
      "Tháng 7/1960"
    ],
    "answer": 1,
    "hint": "Sau đúng 2 năm kể từ khi ký Hiệp định.",
    "explain": "Hiệp định Giơnevơ quy định tổng tuyển cử thống nhất đất nước vào tháng 7/1956, nhưng Mỹ và chính quyền Ngô Đình Diệm đã phá hoại."
  },
  {
    "id": 74,
    "chapter": 2,
    "stepId": "2.4",
    "q": "Trong Chiến dịch Điện Biên Phủ (1954), Đại tướng Võ Nguyên Giáp đã đưa ra quyết định chuyển phương châm tác chiến lịch sử nào?",
    "options": [
      "Từ \"đánh chắc, tiến chắc\" sang \"đánh nhanh, thắng nhanh\"",
      "Từ \"đánh nhanh, thắng nhanh\" sang \"đánh chắc, tiến chắc\"",
      "Từ \"phòng ngự\" sang \"rút lui bảo toàn lực lượng\"",
      "Từ \"đánh du kích\" sang \"đấu tranh chính trị\""
    ],
    "answer": 1,
    "hint": "Đại tướng gọi đây là \"quyết định khó khăn nhất trong cuộc đời cầm quân\".",
    "explain": "Chuyển sang phương châm \"đánh chắc, tiến chắc\" là nhân tố quân sự quyết định bảo đảm thắng lợi trọn vẹn của chiến dịch Điện Biên Phủ."
  },
  {
    "id": 75,
    "chapter": 2,
    "stepId": "2.4",
    "q": "Hội nghị Trung ương 6 khóa II (7/1954) đã sớm nhận định kẻ thù chính, trực tiếp của nhân dân Đông Dương lúc này đang trở thành ai?",
    "options": [
      "Thực dân Pháp",
      "Đế quốc Mỹ",
      "Phát xít Nhật",
      "Thực dân Anh"
    ],
    "answer": 1,
    "hint": "Mỹ ngày càng can thiệp sâu và tìm cách hất cẳng Pháp khỏi miền Nam.",
    "explain": "Ngay từ HNTW 6 (7/1954), Đảng đã sáng suốt nhận định đế quốc Mỹ đang trở thành kẻ thù chính và trực tiếp của nhân dân Đông Dương."
  },
  {
    "id": 76,
    "chapter": 2,
    "stepId": "2.4",
    "q": "Âm mưu cơ bản của đế quốc Mỹ khi dựng lên chính quyền Ngô Đình Diệm ở miền Nam Việt Nam sau năm 1954 là gì?",
    "options": [
      "Hỗ trợ tổ chức tổng tuyển cử thống nhất Việt Nam",
      "Chia cắt lâu dài Việt Nam, biến miền Nam thành thuộc địa kiểu mới và căn cứ quân sự của Mỹ",
      "Giúp Pháp quay trở lại cai trị Đông Dương",
      "Thiết lập khu vực trung lập hòa bình ở Đông Nam Á"
    ],
    "answer": 1,
    "hint": "Mỹ muốn ngăn chặn làn sóng CNXH lan xuống Đông Nam Á.",
    "explain": "Mỹ phá hoại Hiệp định Giơnevơ, biến miền Nam thành thuộc địa kiểu mới và căn cứ quân sự phục vụ chiến lược toàn cầu của Mỹ."
  },
  {
    "id": 77,
    "chapter": 2,
    "stepId": "2.4",
    "q": "Miền Bắc Việt Nam được hoàn toàn giải phóng khi tên lính Pháp cuối cùng rút khỏi Hải Phòng vào ngày nào?",
    "options": [
      "10/10/1954",
      "16/5/1955",
      "21/7/1954",
      "20/7/1956"
    ],
    "answer": 1,
    "hint": "Hà Nội giải phóng ngày 10/10/1954; Hải Phòng giải phóng tháng 5/1955.",
    "explain": "Ngày 16/5/1955, toán lính Pháp cuối cùng rút khỏi đảo Cát Bà (Hải Phòng), miền Bắc hoàn toàn giải phóng."
  },
  {
    "id": 78,
    "chapter": 2,
    "stepId": "2.4",
    "q": "Trong giai đoạn 1954–1957, nhiệm vụ trọng tâm của miền Bắc sau khi hoàn toàn giải phóng là gì?",
    "options": [
      "Khôi phục kinh tế, hàn gắn vết thương chiến tranh và hoàn thành cải cách ruộng đất",
      "Xây dựng ngay nền công nghiệp hiện đại",
      "Tiến hành công cuộc Đổi mới kinh tế thị trường",
      "Chống chiến tranh phá hoại bằng không quân của Mỹ"
    ],
    "answer": 0,
    "hint": "Bước đi đầu tiên để ổn định đời sống nhân dân sau 9 năm kháng chiến chống Pháp.",
    "explain": "Từ 1954–1957, miền Bắc tập trung khôi phục kinh tế, hàn gắn vết thương chiến tranh và hoàn thành cải cách ruộng đất (đồng thời kiên quyết sửa sai)."
  },
  {
    "id": 79,
    "chapter": 2,
    "stepId": "2.5",
    "q": "Ai là tác giả bản \"Đề cương cách mạng miền Nam\" (8/1956) khẳng định con đường giải phóng miền Nam là con đường cách mạng?",
    "options": [
      "Trường Chinh",
      "Lê Duẩn",
      "Phạm Văn Đồng",
      "Võ Nguyên Giáp"
    ],
    "answer": 1,
    "hint": "Đồng chí sau này giữ chức Bí thư thứ nhất / Tổng Bí thư BCH Trung ương Đảng.",
    "explain": "Đồng chí Lê Duẩn soạn thảo Đề cương cách mạng miền Nam (8/1956), đặt cơ sở quan trọng cho Nghị quyết TW 15 (1/1959)."
  },
  {
    "id": 80,
    "chapter": 2,
    "stepId": "2.5",
    "q": "Địa phương nào là nơi tiêu biểu nhất, mở đầu cao trào \"Đồng Khởi\" (1/1960) ở miền Nam?",
    "options": [
      "Củ Chi (Gia Định)",
      "Mỏ Cày (Bến Tre)",
      "Hòa Vang (Quảng Nam)",
      "Đức Hòa (Long An)"
    ],
    "answer": 1,
    "hint": "Gắn liền với \"Đội quân tóc dài\" của nữ tướng Nguyễn Thị Định.",
    "explain": "Phong trào Đồng Khởi bùng nổ mạnh mẽ ở Mỏ Cày (Bến Tre) từ 17/1/1960 rồi lan rộng khắp Nam Bộ và Tây Nguyên."
  },
  {
    "id": 81,
    "chapter": 2,
    "stepId": "2.5",
    "q": "Tổ chức mặt trận nào ra đời ngày 20/12/1960 từ thắng lợi của phong trào Đồng Khởi ở miền Nam?",
    "options": [
      "Mặt trận Tổ quốc Việt Nam",
      "Mặt trận Dân tộc giải phóng miền Nam Việt Nam",
      "Mặt trận Liên Việt",
      "Chính phủ Cách mạng lâm thời"
    ],
    "answer": 1,
    "hint": "Lá cờ nửa đỏ nửa xanh có ngôi sao vàng năm cánh.",
    "explain": "Ngày 20/12/1960, Mặt trận Dân tộc giải phóng miền Nam Việt Nam ra đời, quy tụ rộng rãi các tầng lớp nhân dân miền Nam chống Mỹ - Diệm."
  },
  {
    "id": 82,
    "chapter": 2,
    "stepId": "2.5",
    "q": "Đạo luật phát xít nào được chính quyền Ngô Đình Diệm ban hành tháng 5/1959 nhằm lê máy chém khắp miền Nam sát hại những người yêu nước?",
    "options": [
      "Luật 10/59",
      "Luật 01/56",
      "Luật Bảo vệ an ninh quốc gia",
      "Luật Tố cộng"
    ],
    "answer": 0,
    "hint": "Tên đạo luật gắn với con số ngày 10 tháng 5 năm 1959.",
    "explain": "Luật 10/59 đặt những người cộng sản và yêu nước ra ngoài vòng pháp luật, đẩy mâu thuẫn lên đỉnh điểm đòi hỏi bạo lực cách mạng."
  },
  {
    "id": 83,
    "chapter": 2,
    "stepId": "2.5",
    "q": "Nội dung cốt lõi mang tính bước ngoặt của Nghị quyết Hội nghị Trung ương 15 khóa II (1/1959) là gì?",
    "options": [
      "Tiếp tục chỉ đấu tranh chính trị hòa bình đòi thi hành Hiệp định Giơnevơ",
      "Sử dụng bạo lực cách mạng, kết hợp đấu tranh chính trị với đấu tranh vũ trang để khởi nghĩa giành chính quyền ở miền Nam",
      "Rút toàn bộ cán bộ miền Nam tập kết ra miền Bắc",
      "Mở cuộc tổng tiến công quân sự quy mô lớn ngay năm 1959"
    ],
    "answer": 1,
    "hint": "Lấy lực lượng chính trị của quần chúng là chủ yếu kết hợp với lực lượng vũ trang.",
    "explain": "NQ TW 15 (1/1959) mở đường cho phong trào Đồng Khởi, đưa cách mạng miền Nam thoát khỏi thế hiểm nghèo sang thế tiến công."
  },
  {
    "id": 84,
    "chapter": 2,
    "stepId": "2.5",
    "q": "Đường vận tải chiến lược Trường Sơn (Đường Hồ Chí Minh trên bộ - Đoàn 559) được quyết định mở vào thời gian nào?",
    "options": [
      "Tháng 5/1959",
      "Tháng 9/1960",
      "Tháng 3/1965",
      "Tháng 1/1968"
    ],
    "answer": 0,
    "hint": "Ngày 19/5/1959 — ngay sau Nghị quyết Trung ương 15.",
    "explain": "Ngày 19/5/1959, Đoàn 559 được thành lập để mở tuyến đường Trường Sơn chi viện sức người, sức của từ hậu phương miền Bắc cho miền Nam."
  },
  {
    "id": 85,
    "chapter": 2,
    "stepId": "2.5",
    "q": "Ý nghĩa chiến lược lớn nhất của phong trào Đồng Khởi (1959–1960) là gì?",
    "options": [
      "Buộc Mỹ phải ký Hiệp định Pari ngay lập tức",
      "Làm lung lay tận gốc chính quyền Ngô Đình Diệm, chuyển cách mạng miền Nam từ thế giữ gìn lực lượng sang thế tiến công",
      "Giải phóng hoàn toàn Sài Gòn",
      "Đánh bại hoàn toàn chiến lược Chiến tranh cục bộ"
    ],
    "answer": 1,
    "hint": "Mở ra bước ngoặt căn bản về thế chiến lược ở miền Nam.",
    "explain": "Đồng Khởi giáng đòn chí mạng vào chính sách thực dân mới của Mỹ-Diệm, chuyển cách mạng miền Nam sang thế tiến công."
  },
  {
    "id": 86,
    "chapter": 2,
    "stepId": "2.6",
    "q": "Đại hội đại biểu toàn quốc lần thứ III của Đảng (9/1960) họp tại đâu?",
    "options": [
      "Tuyên Quang",
      "Hà Nội",
      "Sài Gòn",
      "Thái Nguyên"
    ],
    "answer": 1,
    "hint": "Thủ đô của miền Bắc đã được giải phóng.",
    "explain": "Đại hội III họp tại Hà Nội từ ngày 5 đến 10/9/1960."
  },
  {
    "id": 87,
    "chapter": 2,
    "stepId": "2.6",
    "q": "Theo Nghị quyết Đại hội III (9/1960), cách mạng dân tộc dân chủ nhân dân ở miền Nam giữ vai trò gì?",
    "options": [
      "Vai trò quyết định nhất đối với cả nước",
      "Vai trò quyết định trực tiếp đối với sự nghiệp giải phóng miền Nam",
      "Vai trò hậu phương chiến lược",
      "Vai trò bổ trợ ngoại giao"
    ],
    "answer": 1,
    "hint": "Phân biệt với vai trò \"quyết định nhất\" của miền Bắc.",
    "explain": "Đại hội III xác định miền Bắc giữ vai trò quyết định nhất, còn miền Nam giữ vai trò quyết định trực tiếp đối với sự nghiệp giải phóng miền Nam."
  },
  {
    "id": 88,
    "chapter": 2,
    "stepId": "2.6",
    "q": "Đại hội III (9/1960) đã thông qua kế hoạch phát triển kinh tế - xã hội dài hạn đầu tiên ở miền Bắc là kế hoạch nào?",
    "options": [
      "Kế hoạch 3 năm (1958–1960)",
      "Kế hoạch 5 năm lần thứ nhất (1961–1965)",
      "Kế hoạch 5 năm lần thứ hai (1976–1980)",
      "Chiến lược 10 năm (1960–1970)"
    ],
    "answer": 1,
    "hint": "Bắt đầu ngay từ năm 1961 nhằm bước đầu xây dựng cơ sở vật chất - kỹ thuật của CNXH.",
    "explain": "Đại hội III đề ra Kế hoạch 5 năm lần thứ nhất (1961–1965) ở miền Bắc với nhiều phong trào thi đua sôi nổi (Duyên Hải, Đại Phong, Ba Nhất...)."
  },
  {
    "id": 89,
    "chapter": 2,
    "stepId": "2.6",
    "q": "Tại Đại hội III (9/1960), đồng chí nào được bầu làm Bí thư thứ nhất Ban Chấp hành Trung ương Đảng?",
    "options": [
      "Trường Chinh",
      "Lê Duẩn",
      "Phạm Văn Đồng",
      "Nguyễn Văn Linh"
    ],
    "answer": 1,
    "hint": "Chủ tịch Hồ Chí Minh tiếp tục là Chủ tịch Đảng.",
    "explain": "Đại hội III bầu Chủ tịch Hồ Chí Minh làm Chủ tịch Đảng và đồng chí Lê Duẩn làm Bí thư thứ nhất BCH Trung ương Đảng."
  },
  {
    "id": 90,
    "chapter": 2,
    "stepId": "2.6",
    "q": "Chiến thắng quân sự nào ngày 2/1/1963 ở miền Nam đã chứng minh quân dân ta hoàn toàn có khả năng đánh bại chiến thuật \"trực thăng vận\", \"thiết xa vận\" của Mỹ - ngụy trong \"Chiến tranh đặc biệt\"?",
    "options": [
      "Chiến thắng Vạn Tường",
      "Chiến thắng Ấp Bắc (Mỹ Tho)",
      "Chiến thắng Bình Giã",
      "Chiến thắng Ba Gia"
    ],
    "answer": 1,
    "hint": "Mở đầu phong trào \"Thi đua Ấp Bắc, giết giặc lập công\".",
    "explain": "Chiến thắng Ấp Bắc (2/1/1963) làm dấy lên phong trào thi đua đánh Mỹ - ngụy, báo hiệu sự phá sản của chiến lược \"Chiến tranh đặc biệt\"."
  },
  {
    "id": 91,
    "chapter": 2,
    "stepId": "2.6",
    "q": "Thành công lớn nhất về mặt đường lối của Đại hội III (9/1960) là đã giải quyết đúng đắn mối quan hệ nào?",
    "options": [
      "Mối quan hệ giữa công nghiệp nặng và công nghiệp nhẹ",
      "Mối quan hệ giữa hai nhiệm vụ chiến lược ở hai miền Nam - Bắc dưới ngọn cờ độc lập dân tộc và CNXH",
      "Mối quan hệ giữa kinh tế nhà nước và kinh tế tư nhân",
      "Mối quan hệ giữa Việt Nam và khối ASEAN"
    ],
    "answer": 1,
    "hint": "Một Đảng lãnh đạo đồng thời hai chiến lược cách mạng khác nhau ở hai miền.",
    "explain": "Đường lối tiến hành đồng thời hai chiến lược cách mạng của Đại hội III là biểu hiện sáng tạo đặc sắc của Đảng ta."
  },
  {
    "id": 92,
    "chapter": 2,
    "stepId": "2.6",
    "q": "Xương sống của chiến lược \"Chiến tranh đặc biệt\" (1961–1965) mà Mỹ - Diệm thực hiện ở miền Nam là gì?",
    "options": [
      "Quốc sách \"Ấp chiến lược\"",
      "Chiến tranh phá hoại bằng B-52",
      "Quân viễn chinh Mỹ trực tiếp tham chiến",
      "Đàm phán hòa bình tại Pari"
    ],
    "answer": 0,
    "hint": "Nhằm dồn dân, \"tát nước bắt cá\", tách nhân dân khỏi lực lượng cách mạng.",
    "explain": "Mỹ - Diệm coi \"Ấp chiến lược\" là xương sống của \"Chiến tranh đặc biệt\" nhưng đã bị nhân dân miền Nam phá rã từng mảng."
  },
  {
    "id": 93,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Năm 1965, sau khi chiến lược \"Chiến tranh đặc biệt\" phá sản, đế quốc Mỹ chuyển sang thực hiện chiến lược chiến tranh nào ở miền Nam?",
    "options": [
      "Chiến tranh đơn phương",
      "Chiến tranh cục bộ",
      "Việt Nam hóa chiến tranh",
      "Chiến tranh phá hoại lần thứ hai"
    ],
    "answer": 1,
    "hint": "Mỹ trực tiếp đưa quân viễn chinh Mỹ và quân đồng minh vào miền Nam.",
    "explain": "Từ giữa năm 1965, Mỹ chuyển sang chiến lược \"Chiến tranh cục bộ\" ở miền Nam và mở rộng chiến tranh phá hoại miền Bắc."
  },
  {
    "id": 94,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Nghị quyết HNTW 11 (3/1965) và HNTW 12 (12/1965) xác định tư tưởng chỉ đạo chiến lược trong cuộc kháng chiến chống Mỹ là gì?",
    "options": [
      "Phòng ngự bị động chờ thời cơ",
      "Giữ vững và phát triển thế tiến công, đánh lâu dài, dựa vào sức mình là chính",
      "Chỉ đấu tranh ngoại giao tại bàn đàm phán",
      "Rút toàn bộ lực lượng về miền Bắc"
    ],
    "answer": 1,
    "hint": "Đảng ta luôn chủ động nắm thế tiến công trước quân viễn chinh Mỹ.",
    "explain": "HNTW 11 và 12 (1965) khẳng định quyết tâm đánh Mỹ và thắng Mỹ, giữ vững thế tiến công, đánh lâu dài, dựa vào sức mình là chính."
  },
  {
    "id": 95,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Chiến dịch nào ngày 30/4/1975 đã kết thúc toàn thắng cuộc kháng chiến chống Mỹ, cứu nước, giải phóng hoàn toàn miền Nam?",
    "options": [
      "Chiến dịch Tây Nguyên",
      "Chiến dịch Huế - Đà Nẵng",
      "Chiến dịch Hồ Chí Minh",
      "Chiến dịch Đường 9 - Nam Lào"
    ],
    "answer": 2,
    "hint": "Chiến dịch lịch sử mang tên Bác.",
    "explain": "Chiến dịch Hồ Chí Minh toàn thắng ngày 30/4/1975 đã hoàn thành sự nghiệp giải phóng miền Nam, thống nhất đất nước."
  },
  {
    "id": 96,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Cuộc Tổng tiến công và nổi dậy nào đã giáng đòn bất ngờ làm lung lay ý chí xâm lược của Mỹ, buộc Mỹ phải xuống thang chiến tranh và ngồi vào bàn đàm phán Pari?",
    "options": [
      "Phong trào Đồng Khởi (1960)",
      "Cuộc Tổng tiến công và nổi dậy Tết Mậu Thân (1968)",
      "Chiến dịch Đường 9 - Khe Sanh (1968)",
      "Chiến dịch Tây Nguyên (1975)"
    ],
    "answer": 1,
    "hint": "Diễn ra vào đêm giao thừa Xuân 1968 đồng loạt khắp các đô thị miền Nam.",
    "explain": "Tết Mậu Thân 1968 làm phá sản chiến lược \"Chiến tranh cục bộ\", buộc Mỹ chấm dứt ném bom miền Bắc và đàm phán tại Pari."
  },
  {
    "id": 97,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Chiến thắng \"Hà Nội - Điện Biên Phủ trên không\" (12 ngày đêm cuối tháng 12/1972) đã trực tiếp buộc Mỹ phải làm gì?",
    "options": [
      "Ký Hiệp định Pari (27/1/1973) về chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam",
      "Rút quân ngay trong năm 1968",
      "Ký Hiệp định Giơnevơ",
      "Ngừng chiến lược Chiến tranh đặc biệt"
    ],
    "answer": 0,
    "hint": "Diễn ra từ ngày 18 đến 29/12/1972, bắn rơi 81 máy bay trong đó có 34 pháo đài bay B-52.",
    "explain": "Chiến thắng Điện Biên Phủ trên không (12/1972) đập tan cuộc tập kích chiến lược bằng B-52, buộc Mỹ ký Hiệp định Pari ngày 27/1/1973."
  },
  {
    "id": 98,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Trong kháng chiến chống Mỹ, chiến thắng mở đầu đánh bại cuộc hành quân quy mô lớn của quân viễn chinh Mỹ tại Quảng Ngãi (8/1965) là trận nào?",
    "options": [
      "Trận Ấp Bắc",
      "Trận Vạn Tường",
      "Trận Bình Giã",
      "Trận Pleime"
    ],
    "answer": 1,
    "hint": "Được ví như \"Ấp Bắc\" đối với quân viễn chinh Mỹ.",
    "explain": "Chiến thắng Vạn Tường (18/8/1965) mở đầu cao trào \"Tìm Mỹ mà đánh, lùng ngụy mà diệt\" khắp miền Nam."
  },
  {
    "id": 99,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Câu nói bất hủ \"Không có gì quý hơn độc lập, tự do\" được Chủ tịch Hồ Chí Minh khẳng định trong Lời kêu gọi ngày nào?",
    "options": [
      "19/12/1946",
      "17/7/1966",
      "2/9/1945",
      "1/1/1968"
    ],
    "answer": 1,
    "hint": "Khi đế quốc Mỹ leo thang ném bom Hà Nội, Hải Phòng giữa năm 1966.",
    "explain": "Ngày 17/7/1966, Chủ tịch Hồ Chí Minh ra Lời kêu gọi chống Mỹ cứu nước với chân lý thời đại: \"Không có gì quý hơn độc lập, tự do\"."
  },
  {
    "id": 100,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Nghị quyết Hội nghị Trung ương 21 khóa III (7/1973) sau Hiệp định Pari đã khẳng định con đường cách mạng miền Nam tiếp tục là gì?",
    "options": [
      "Chỉ đấu tranh ngoại giao chờ Mỹ tự rút",
      "Con đường bạo lực cách mạng, kiên quyết phản công và tiến công đánh bại âm mưu lấn chiếm của Mỹ - Thiệu",
      "Chấp nhận chia cắt lâu dài hai miền",
      "Tạm dừng đấu tranh vũ trang trong 5 năm"
    ],
    "answer": 1,
    "hint": "Khi chính quyền Nguyễn Văn Thiệu ngang nhiên phá hoại Hiệp định Pari.",
    "explain": "NQ TW 21 (7/1973) kịp thời uốn nắn tư tưởng, khẳng định tiếp tục con đường bạo lực cách mạng, tạo tiền đề cho Đại thắng mùa Xuân 1975."
  },
  {
    "id": 101,
    "chapter": 3,
    "stepId": "3.1",
    "q": "Hội nghị nào của Đảng (8/1975) đã đề ra chủ trương sớm hoàn thành thống nhất đất nước về mặt nhà nước?",
    "options": [
      "Hội nghị Trung ương 24 khóa III",
      "Hội nghị Trung ương 6 khóa IV",
      "Hội nghị Trung ương 8 khóa V",
      "Đại hội IV của Đảng"
    ],
    "answer": 0,
    "hint": "Hội nghị diễn ra tại Đà Lạt tháng 8/1975.",
    "explain": "HNTW 24 khóa III (8/1975) đề ra nhiệm vụ hoàn thành thống nhất đất nước về mặt nhà nước, dẫn tới Tổng tuyển cử 25/4/1976."
  },
  {
    "id": 102,
    "chapter": 3,
    "stepId": "3.1",
    "q": "Tại kỳ họp thứ nhất Quốc hội khóa VI (6–7/1976), thành phố Sài Gòn - Gia Định được chính thức đổi tên thành gì?",
    "options": [
      "Thành phố Giải Phóng",
      "Thành phố Hồ Chí Minh",
      "Thành phố Thống Nhất",
      "Thành phố Nam Bộ"
    ],
    "answer": 1,
    "hint": "Tên gọi hiện nay của trung tâm kinh tế lớn nhất cả nước.",
    "explain": "Ngày 2/7/1976, Quốc hội khóa VI quyết định đổi tên thành phố Sài Gòn - Gia Định thành Thành phố Hồ Chí Minh."
  },
  {
    "id": 103,
    "chapter": 3,
    "stepId": "3.1",
    "q": "Cuộc Tổng tuyển cử bầu Quốc hội chung của nước Việt Nam thống nhất (Quốc hội khóa VI) diễn ra vào ngày nào?",
    "options": [
      "30/4/1975",
      "25/4/1976",
      "2/7/1976",
      "14/12/1976"
    ],
    "answer": 1,
    "hint": "Gần đúng 1 năm sau ngày giải phóng miền Nam.",
    "explain": "Ngày 25/4/1976, hơn 23 triệu cử tri cả nước (98,77%) đi bầu Quốc hội chung của nước Việt Nam thống nhất."
  },
  {
    "id": 104,
    "chapter": 3,
    "stepId": "3.1",
    "q": "Hội nghị Hiệp thương chính trị thống nhất Tổ quốc giữa hai đoàn đại biểu miền Bắc và miền Nam diễn ra tại Sài Gòn vào thời gian nào?",
    "options": [
      "Tháng 8/1975",
      "Tháng 11/1975",
      "Tháng 4/1976",
      "Tháng 7/1976"
    ],
    "answer": 1,
    "hint": "Diễn ra từ ngày 15 đến 21/11/1975.",
    "explain": "Hội nghị Hiệp thương chính trị (11/1975) nhất trí hoàn toàn chủ trương tổ chức Tổng tuyển cử chung bầu Quốc hội thống nhất."
  },
  {
    "id": 105,
    "chapter": 3,
    "stepId": "3.1",
    "q": "Việt Nam chính thức trở thành thành viên thứ 149 của tổ chức Liên Hợp Quốc vào thời gian nào?",
    "options": [
      "Tháng 7/1976",
      "Ngày 20/9/1977",
      "Tháng 12/1986",
      "Tháng 7/1995"
    ],
    "answer": 1,
    "hint": "Diễn ra vào mùa thu năm 1977.",
    "explain": "Ngày 20/9/1977, Việt Nam chính thức gia nhập Liên Hợp Quốc, khẳng định vị thế quốc tế của nước Việt Nam thống nhất."
  },
  {
    "id": 106,
    "chapter": 3,
    "stepId": "3.1",
    "q": "Trong những năm 1977–1979, ngoài khó khăn về kinh tế và cấm vận, nhân dân ta còn phải tiến hành hai cuộc chiến tranh nào để bảo vệ chủ quyền?",
    "options": [
      "Chiến tranh bảo vệ biên giới Tây Nam và chiến tranh bảo vệ biên giới phía Bắc",
      "Kháng chiến chống Pháp và kháng chiến chống Mỹ",
      "Chiến tranh bảo vệ vùng trời và vùng biển Đông",
      "Chiến tranh giải phóng miền Nam và giải phóng miền Trung"
    ],
    "answer": 0,
    "hint": "Chống tập đoàn Pol Pot ở Tây Nam và bảo vệ biên giới phía Bắc tháng 2/1979.",
    "explain": "Đảng lãnh đạo quân dân ta chiến đấu anh dũng bảo vệ vững chắc biên giới Tây Nam (1977–1979) và biên giới phía Bắc (2/1979), đồng thời làm nghĩa vụ quốc tế giúp nhân dân Campuchia thoát họa diệt chủng."
  },
  {
    "id": 107,
    "chapter": 3,
    "stepId": "3.1",
    "q": "Kỳ họp thứ nhất Quốc hội khóa VI (6–7/1976) đã quyết định Quốc kỳ, Quốc ca và Thủ đô của nước CHXHCN Việt Nam là gì?",
    "options": [
      "Cờ đỏ sao vàng, bài Tiến quân ca, Thủ đô Hà Nội",
      "Cờ nửa đỏ nửa xanh, bài Giải phóng miền Nam, Thủ đô Huế",
      "Cờ đỏ sao vàng, bài Quốc tế ca, Thủ đô Hà Nội",
      "Cờ đỏ búa liềm, bài Tiến quân ca, Thủ đô TP.HCM"
    ],
    "answer": 0,
    "hint": "Kế thừa các biểu tượng thiêng liêng từ Cách mạng tháng Tám 1945.",
    "explain": "Quốc hội khóa VI quyết định tên nước là CHXHCN Việt Nam, Thủ đô là Hà Nội, Quốc kỳ là cờ đỏ sao vàng, Quốc ca là bài Tiến quân ca."
  },
  {
    "id": 108,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Đại hội đại biểu toàn quốc lần thứ IV của Đảng (12/1976) đã quyết định đổi tên Đảng Lao động Việt Nam thành gì?",
    "options": [
      "Đảng Cộng sản Đông Dương",
      "Đảng Cộng sản Việt Nam",
      "Đảng Xã hội chủ nghĩa Việt Nam",
      "Đảng Cách mạng Việt Nam"
    ],
    "answer": 1,
    "hint": "Trở lại tên gọi đầu tiên do Nguyễn Ái Quốc đặt năm 1930.",
    "explain": "Đại hội IV (12/1976) quyết định đổi tên Đảng thành Đảng Cộng sản Việt Nam."
  },
  {
    "id": 109,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Chỉ thị 100-CT/TW (1/1981) của Ban Bí thư tạo ra bước đột phá trong lĩnh vực nào?",
    "options": [
      "Khoán sản phẩm đến nhóm và người lao động trong hợp tác xã nông nghiệp",
      "Cổ phần hóa doanh nghiệp nhà nước",
      "Mở cửa thị trường chứng khoán",
      "Tự do hóa tỷ giá ngoại tệ"
    ],
    "answer": 0,
    "hint": "Thường gọi là \"Khoán 100\" trong nông nghiệp.",
    "explain": "Chỉ thị 100 (1/1981) thực hiện khoán sản phẩm trong nông nghiệp, tạo động lực mới cho nông dân sản xuất."
  },
  {
    "id": 110,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Hội nghị Trung ương 8 khóa V (6/1985) được coi là \"bước đột phá thứ hai\" vì đã chủ trương điều gì?",
    "options": [
      "Xóa bỏ cơ chế tập trung quan liêu bao cấp, lấy giá - lương - tiền làm khâu đột phá",
      "Gia nhập Tổ chức Thương mại Thế giới (WTO)",
      "Ban hành Cương lĩnh xây dựng đất nước 1991",
      "Thực hiện 3 chương trình kinh tế lớn"
    ],
    "answer": 0,
    "hint": "Đột phá trực tiếp vào cơ chế quản lý cũ năm 1985.",
    "explain": "HNTW 8 khóa V (6/1985) chủ trương dứt khoát xóa bỏ cơ chế tập trung quan liêu bao cấp, chuyển sang hạch toán kinh doanh XHCN."
  },
  {
    "id": 111,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Đại hội nào của Đảng (12/1986) được lịch sử ghi nhận là Đại hội khởi xướng công cuộc Đổi mới toàn diện đất nước?",
    "options": [
      "Đại hội IV",
      "Đại hội V",
      "Đại hội VI",
      "Đại hội VII"
    ],
    "answer": 2,
    "hint": "Diễn ra tháng 12/1986 tại Hà Nội, bầu Nguyễn Văn Linh làm Tổng Bí thư.",
    "explain": "Đại hội VI (12/1986) là dấu mốc lịch sử khởi xướng đường lối Đổi mới toàn diện đất nước."
  },
  {
    "id": 112,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Hội nghị Bộ Chính trị khóa V (8/1986) được coi là \"bước đột phá thứ ba\" về đổi mới tư duy kinh tế khi đưa ra kết luận về 3 vấn đề quan trọng nào?",
    "options": [
      "Cơ cấu sản xuất, cải tạo XHCN và cơ chế quản lý kinh tế",
      "Đối ngoại, quốc phòng và giáo dục",
      "Xây dựng Đảng, Nhà nước pháp quyền và văn hóa",
      "Công nghiệp nặng, giao thông và tài chính"
    ],
    "answer": 0,
    "hint": "Tạo cơ sở lý luận trực tiếp cho Văn kiện Đại hội VI (12/1986).",
    "explain": "Kết luận Bộ Chính trị (8/1986) giải quyết dứt khoát 3 quan điểm lớn: cơ cấu sản xuất, cải tạo XHCN và cơ chế quản lý."
  },
  {
    "id": 113,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Nguyên nhân chủ quan quan trọng dẫn đến cuộc khủng hoảng kinh tế - xã hội trầm trọng ở nước ta giai đoạn 1976–1985 là gì?",
    "options": [
      "Bệnh chủ quan, duy ý chí, nóng vội trong cải tạo XHCN và duy trì quá lâu cơ chế tập trung quan liêu bao cấp",
      "Mở cửa thị trường tự do quá sớm",
      "Thiếu tài nguyên thiên nhiên và lao động",
      "Không đầu tư cho giáo dục phổ thông"
    ],
    "answer": 0,
    "hint": "Đại hội VI đã dũng cảm \"nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật\".",
    "explain": "Sai lầm chủ quan duy ý chí và cơ chế tập trung quan liêu bao cấp kéo dài đã kìm hãm sản xuất, đẩy lạm phát lên đỉnh điểm 774,7% năm 1986."
  },
  {
    "id": 114,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Nghị quyết 10 của Bộ Chính trị (4/1988 - thường gọi là \"Khoán 10\") đã tạo ra kỳ tích kinh tế nào cho Việt Nam ngay từ năm 1989?",
    "options": [
      "Chấm dứt tình trạng thiếu ăn kéo dài, Việt Nam từ nước thiếu lương thực trở thành nước xuất khẩu gạo",
      "Trở thành nước công nghiệp phát triển",
      "Đạt GDP bình quân đầu người trên 10.000 USD",
      "Hoàn thành cổ phần hóa 100% doanh nghiệp nhà nước"
    ],
    "answer": 0,
    "hint": "Giao quyền sử dụng ruộng đất ổn định lâu dài cho hộ nông dân.",
    "explain": "Khoán 10 (4/1988) giải phóng sức sản xuất nông nghiệp; năm 1989 Việt Nam lần đầu tiên xuất khẩu trên 1,4 triệu tấn gạo."
  },
  {
    "id": 115,
    "chapter": 3,
    "stepId": "3.3",
    "q": "Đại hội VIII (6/1996) của Đảng đánh dấu đất nước ta đã vượt qua giai đoạn nào và bước sang thời kỳ mới nào?",
    "options": [
      "Ra khỏi khủng hoảng kinh tế - xã hội, bước sang thời kỳ đẩy mạnh CNH, HĐH đất nước",
      "Hoàn thành cơ bản công nghiệp hóa",
      "Trở thành nước phát triển thu nhập cao",
      "Bắt đầu thời kỳ bao cấp"
    ],
    "answer": 0,
    "hint": "Sau 10 năm thực hiện công cuộc Đổi mới (1986–1996).",
    "explain": "Đại hội VIII (1996) khẳng định nước ta đã ra khỏi khủng hoảng KTXH và chuyển sang thời kỳ đẩy mạnh CNH, HĐH."
  },
  {
    "id": 116,
    "chapter": 3,
    "stepId": "3.3",
    "q": "Từ Đại hội X (2006) và Đại hội XI (2011), Đảng chủ trương đẩy mạnh CNH, HĐH gắn với yếu tố mới nào?",
    "options": [
      "Gắn với phát triển kinh tế tri thức và bảo vệ tài nguyên, môi trường",
      "Chỉ tập trung ưu tiên công nghiệp nặng",
      "Tách rời hội nhập quốc tế",
      "Quay lại kinh tế hiện vật"
    ],
    "answer": 0,
    "hint": "Phản ánh xu thế phát triển bền vững của thế kỷ XXI.",
    "explain": "ĐH X và XI nhấn mạnh CNH, HĐH gắn với phát triển kinh tế tri thức và bảo vệ môi trường."
  },
  {
    "id": 117,
    "chapter": 3,
    "stepId": "3.3",
    "q": "Theo Đại hội XIII (1/2021), mục tiêu đến năm 2030 (kỷ niệm 100 năm thành lập Đảng), Việt Nam phấn đấu trở thành nước như thế nào?",
    "options": [
      "Nước phát triển, thu nhập cao",
      "Nước đang phát triển có công nghiệp hiện đại, thu nhập trung bình cao",
      "Nước nông nghiệp phát triển",
      "Nước vượt qua thu nhập trung bình thấp"
    ],
    "answer": 1,
    "hint": "Mốc 2030 là trung bình cao; mốc 2045 là phát triển, thu nhập cao.",
    "explain": "ĐH XIII xác định đến năm 2030 Việt Nam là nước đang phát triển có công nghiệp hiện đại, thu nhập trung bình cao."
  },
  {
    "id": 118,
    "chapter": 3,
    "stepId": "3.3",
    "q": "Theo Đại hội XIII (1/2021), Việt Nam đẩy mạnh CNH, HĐH trên nền tảng chủ yếu nào?",
    "options": [
      "Khai thác tài nguyên thô và lao động giá rẻ",
      "Tiến bộ khoa học - công nghệ, đổi mới sáng tạo và chuyển đổi số",
      "Chỉ phát triển sản xuất nông nghiệp truyền thống",
      "Viện trợ không hoàn lại từ nước ngoài"
    ],
    "answer": 1,
    "hint": "Gắn với cuộc Cách mạng công nghiệp lần thứ tư.",
    "explain": "ĐH XIII nhấn mạnh CNH, HĐH dựa trên khoa học - công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia."
  },
  {
    "id": 119,
    "chapter": 3,
    "stepId": "3.3",
    "q": "Đại hội XI (2011) đã xác định 3 đột phá chiến lược (tiếp tục được ĐH XII và ĐH XIII bổ sung, phát triển) bao gồm những nội dung nào?",
    "options": [
      "Hoàn thiện thể chế KTTT định hướng XHCN; phát triển nguồn nhân lực chất lượng cao; xây dựng hệ thống kết cấu hạ tầng đồng bộ",
      "Công nghiệp nặng; thương mại; du lịch",
      "Nông nghiệp; quốc phòng; đối ngoại",
      "Tăng dân số; mở rộng đô thị; khai thác khoáng sản"
    ],
    "answer": 0,
    "hint": "Gồm Thể chế - Nhân lực - Hạ tầng.",
    "explain": "3 đột phá chiến lược xuyên suốt từ ĐH XI đến ĐH XIII là: hoàn thiện đồng bộ thể chế, phát triển nguồn nhân lực chất lượng cao và xây dựng kết cấu hạ tầng đồng bộ, hiện đại."
  },
  {
    "id": 120,
    "chapter": 3,
    "stepId": "3.3",
    "q": "Đại hội VI (12/1986) xác định 3 chương trình kinh tế lớn là trọng tâm công nghiệp hóa trong chặng đường đầu tiên gồm những gì?",
    "options": [
      "Lương thực - thực phẩm, hàng tiêu dùng và hàng xuất khẩu",
      "Cơ khí, luyện kim và hóa chất",
      "Du lịch, tài chính và bất động sản",
      "Giao thông, năng lượng và viễn thông"
    ],
    "answer": 0,
    "hint": "Nhằm giải quyết ngay đời sống nhân dân và tạo tích lũy nội bộ.",
    "explain": "3 chương trình kinh tế lớn của ĐH VI là Lương thực - thực phẩm, Hàng tiêu dùng và Hàng xuất khẩu."
  },
  {
    "id": 121,
    "chapter": 3,
    "stepId": "3.3",
    "q": "Theo Đại hội XIII (2021), mục tiêu cụ thể đến năm 2025 (kỷ niệm 50 năm giải phóng hoàn toàn miền Nam) của Việt Nam là gì?",
    "options": [
      "Là nước đang phát triển, có công nghiệp theo hướng hiện đại, vượt qua mức thu nhập trung bình thấp",
      "Là nước phát triển, thu nhập cao",
      "Hoàn thành toàn bộ quá trình quá độ lên CNXH",
      "Là nước có công nghiệp hiện đại, thu nhập trung bình cao"
    ],
    "answer": 0,
    "hint": "Mốc đầu tiên trong lộ trình 3 mốc: 2025 - 2030 - 2045.",
    "explain": "ĐH XIII đặt mục tiêu năm 2025 là nước đang phát triển có công nghiệp theo hướng hiện đại, vượt qua mức thu nhập trung bình thấp."
  },
  {
    "id": 122,
    "chapter": 3,
    "stepId": "3.4",
    "q": "Trong nền kinh tế thị trường định hướng XHCN ở Việt Nam hiện nay, thành phần kinh tế nào giữ vai trò chủ đạo?",
    "options": [
      "Kinh tế tư nhân",
      "Kinh tế nhà nước",
      "Kinh tế có vốn đầu tư nước ngoài",
      "Kinh tế hộ gia đình"
    ],
    "answer": 1,
    "hint": "Phân biệt \"vai trò chủ đạo\" với \"một động lực quan trọng\".",
    "explain": "Kinh tế nhà nước giữ vai trò chủ đạo, kinh tế tư nhân là một động lực quan trọng của nền kinh tế."
  },
  {
    "id": 123,
    "chapter": 3,
    "stepId": "3.4",
    "q": "Nhận thức của Đảng về kinh tế hàng hóa nhiều thành phần bắt đầu được khẳng định chính thức từ Đại hội nào?",
    "options": [
      "Đại hội IV (1976)",
      "Đại hội V (1982)",
      "Đại hội VI (1986)",
      "Đại hội IX (2001)"
    ],
    "answer": 2,
    "hint": "Đại hội khởi xướng công cuộc Đổi mới.",
    "explain": "Đại hội VI (1986) thừa nhận sự tồn tại khách quan của nền kinh tế hàng hóa nhiều thành phần."
  },
  {
    "id": 124,
    "chapter": 3,
    "stepId": "3.4",
    "q": "Việt Nam chính thức gia nhập Tổ chức Thương mại Thế giới (WTO) vào thời gian nào (đầu nhiệm kỳ khóa X)?",
    "options": [
      "Tháng 7/1995",
      "Tháng 11/2006 (chính thức thành viên thứ 150 từ 1/2007)",
      "Tháng 1/2011",
      "Tháng 5/2016"
    ],
    "answer": 1,
    "hint": "Diễn ra cuối năm 2006 và có hiệu lực đầu năm 2007.",
    "explain": "Ngày 7/11/2006 Việt Nam ký nghị định thư gia nhập WTO và chính thức trở thành thành viên thứ 150 từ ngày 11/1/2007."
  },
  {
    "id": 125,
    "chapter": 3,
    "stepId": "3.4",
    "q": "Đại hội nào của Đảng (4/2001) lần đầu tiên chính thức xác định mô hình kinh tế tổng quát của nước ta là \"Kinh tế thị trường định hướng xã hội chủ nghĩa\"?",
    "options": [
      "Đại hội VI (1986)",
      "Đại hội VIII (1996)",
      "Đại hội IX (2001)",
      "Đại hội XI (2011)"
    ],
    "answer": 2,
    "hint": "Đánh dấu bước đột phá lớn về tư duy lý luận kinh tế đầu thế kỷ XXI.",
    "explain": "Đại hội IX (2001) chính thức đưa ra khái niệm và mô hình tổng quát: nền kinh tế thị trường định hướng XHCN."
  },
  {
    "id": 126,
    "chapter": 3,
    "stepId": "3.4",
    "q": "Hội nghị Trung ương 5 khóa XII (5/2017) đã ban hành Nghị quyết chuyên đề quan trọng khẳng định vai trò của kinh tế tư nhân là gì?",
    "options": [
      "Kinh tế tư nhân giữ vai trò chủ đạo",
      "Phát triển kinh tế tư nhân trở thành một động lực quan trọng của nền kinh tế thị trường định hướng XHCN",
      "Thu hẹp dần kinh tế tư nhân",
      "Chỉ cho phép kinh tế tư nhân hoạt động trong nông nghiệp"
    ],
    "answer": 1,
    "hint": "Cụ thể hóa tinh thần Đại hội XII và tiếp tục khẳng định ở Đại hội XIII.",
    "explain": "Nghị quyết TW 5 khóa XII khẳng định phát triển kinh tế tư nhân lành mạnh là một động lực quan trọng của nền kinh tế."
  },
  {
    "id": 127,
    "chapter": 3,
    "stepId": "3.4",
    "q": "Đặc trưng bản chất về mặt xã hội của nền kinh tế thị trường định hướng XHCN ở Việt Nam là gì?",
    "options": [
      "Chỉ chạy theo tăng trưởng GDP bằng mọi giá",
      "Thực hiện tiến bộ và công bằng xã hội ngay trong từng bước và từng chính sách phát triển",
      "Chờ kinh tế giàu lên mới giải quyết vấn đề xã hội",
      "Xóa bỏ hoàn toàn sự cạnh tranh trên thị trường"
    ],
    "answer": 1,
    "hint": "Kết hợp hài hòa giữa tăng trưởng kinh tế với phát triển văn hóa, tiến bộ và công bằng xã hội.",
    "explain": "Gắn tăng trưởng kinh tế với tiến bộ và công bằng xã hội ngay trong từng bước phát triển là điểm khác biệt căn bản của KTTT định hướng XHCN."
  },
  {
    "id": 128,
    "chapter": 3,
    "stepId": "3.4",
    "q": "Trong nền kinh tế thị trường định hướng XHCN, yếu tố nào đóng vai trò quyết định trong việc phân bổ các nguồn lực xã hội theo Đại hội XII và XIII?",
    "options": [
      "Cơ chế kế hoạch hóa tập trung bao cấp",
      "Thị trường đóng vai trò chủ yếu trong huy động và phân bổ hiệu quả các nguồn lực phát triển",
      "Chỉ dựa vào phân bổ hành chính của Nhà nước",
      "Chỉ dựa vào nguồn vốn vay nước ngoài"
    ],
    "answer": 1,
    "hint": "Vận hành đầy đủ, đồng bộ theo các quy luật của kinh tế thị trường dưới sự quản lý của Nhà nước pháp quyền XHCN.",
    "explain": "Thị trường đóng vai trò chủ yếu trong huy động và phân bổ nguồn lực; Nhà nước đóng vai trò định hướng, xây dựng thể chế và điều tiết vĩ mô."
  },
  {
    "id": 129,
    "chapter": 3,
    "stepId": "3.5",
    "q": "Phương châm đối ngoại \"Việt Nam sẵn sàng là bạn, là đối tác tin cậy của các nước trong cộng đồng quốc tế\" được nêu tại Đại hội nào?",
    "options": [
      "Đại hội VI (1986)",
      "Đại hội VII (1991)",
      "Đại hội IX (2001)",
      "Đại hội XIII (2021)"
    ],
    "answer": 2,
    "hint": "Nâng cấp từ \"muốn là bạn\" của Đại hội VII.",
    "explain": "ĐH VII: \"muốn là bạn\"; ĐH IX (2001): \"sẵn sàng là bạn, là đối tác tin cậy\"; ĐH XI–XIII: \"là bạn, đối tác tin cậy và thành viên có trách nhiệm\"."
  },
  {
    "id": 130,
    "chapter": 3,
    "stepId": "3.5",
    "q": "Sự kiện đối ngoại quan trọng nào diễn ra vào tháng 7/1995 đánh dấu bước ngoặt hội nhập khu vực của Việt Nam?",
    "options": [
      "Việt Nam gia nhập Liên Hợp Quốc",
      "Việt Nam chính thức gia nhập Hiệp hội các quốc gia Đông Nam Á (ASEAN)",
      "Việt Nam gia nhập APEC",
      "Việt Nam ký Hiệp định CPTPP"
    ],
    "answer": 1,
    "hint": "Tháng 7/1995 Việt Nam cũng bình thường hóa quan hệ với Hoa Kỳ.",
    "explain": "Ngày 28/7/1995, Việt Nam chính thức trở thành thành viên thứ 7 của ASEAN."
  },
  {
    "id": 131,
    "chapter": 3,
    "stepId": "3.5",
    "q": "Từ Đại hội XI (2011) đến Đại hội XIII (2021), chủ trương hội nhập của Đảng có bước phát triển mới nào?",
    "options": [
      "Chuyển từ hội nhập kinh tế quốc tế sang hội nhập quốc tế toàn diện, sâu rộng",
      "Thu hẹp hội nhập chỉ trong khu vực Đông Nam Á",
      "Chỉ tập trung hội nhập về văn hóa",
      "Chấm dứt đa phương hóa quan hệ đối ngoại"
    ],
    "answer": 0,
    "hint": "Mở rộng ra mọi lĩnh vực: chính trị, quốc phòng, an ninh, văn hóa, KHCN.",
    "explain": "ĐH XI và XIII xác định chủ động và tích cực hội nhập quốc tế toàn diện, sâu rộng."
  },
  {
    "id": 132,
    "chapter": 3,
    "stepId": "3.5",
    "q": "Việt Nam và Hoa Kỳ chính thức thiết lập quan hệ ngoại giao (bình thường hóa quan hệ) vào ngày tháng năm nào?",
    "options": [
      "Ngày 3/2/1994",
      "Ngày 11/7/1995",
      "Ngày 28/7/1995",
      "Ngày 11/1/2007"
    ],
    "answer": 1,
    "hint": "Tháng 2/1994 Mỹ bỏ cấm vận; tháng 7/1995 hai nước bình thường hóa quan hệ.",
    "explain": "Ngày 11/7/1995 (giờ Mỹ, tức 12/7/1995 giờ VN), Việt Nam và Hoa Kỳ chính thức bình thường hóa quan hệ ngoại giao."
  },
  {
    "id": 133,
    "chapter": 3,
    "stepId": "3.5",
    "q": "Nghị quyết số 13-NQ/TW của Bộ Chính trị (5/1988) có ý nghĩa lịch sử gì trong đổi mới tư duy đối ngoại của Đảng?",
    "options": [
      "Đánh dấu sự chuyển hướng sang đường lối đối ngoại \"thêm bạn, bớt thù\", đa dạng hóa quan hệ để phá thế bao vây cấm vận",
      "Quyết định gia nhập Tổ chức Thương mại Thế giới (WTO)",
      "Ký Hiệp định thương mại tự do với EU",
      "Thành lập Cộng đồng ASEAN"
    ],
    "answer": 0,
    "hint": "Ban hành trong nhiệm kỳ Đại hội VI ngay trước khi Liên Xô tan rã.",
    "explain": "Nghị quyết 13 (5/1988) là bước ngoặt mở đầu đổi mới tư duy đối ngoại: ưu tiên giữ vững hòa bình, phát triển kinh tế, \"thêm bạn, bớt thù\"."
  },
  {
    "id": 134,
    "chapter": 3,
    "stepId": "3.5",
    "q": "Đường lối đối ngoại của Việt Nam hiện nay đặt mục tiêu tối thượng nào lên trên hết?",
    "options": [
      "Bảo đảm cao nhất lợi ích quốc gia - dân tộc trên cơ sở các nguyên tắc cơ bản của Hiến chương LHQ và luật pháp quốc tế",
      "Tham gia liên minh quân sự với một cường quốc",
      "Chỉ mở rộng quan hệ với các nước cùng chế độ chính trị",
      "Đóng cửa thị trường để tự cung tự cấp"
    ],
    "answer": 0,
    "hint": "Bình đẳng, hợp tác, cùng có lợi.",
    "explain": "Đại hội XII và XIII khẳng định bảo đảm cao nhất lợi ích quốc gia - dân tộc trên cơ sở Hiến chương LHQ và luật pháp quốc tế."
  },
  {
    "id": 135,
    "chapter": 3,
    "stepId": "3.5",
    "q": "Việt Nam chính thức gia nhập Diễn đàn Hợp tác Kinh tế châu Á - Thái Bình Dương (APEC) vào năm nào?",
    "options": [
      "1995",
      "1998",
      "2001",
      "2007"
    ],
    "answer": 1,
    "hint": "Sau khi gia nhập ASEAN 3 năm.",
    "explain": "Tháng 11/1998, Việt Nam chính thức trở thành thành viên của APEC, mở rộng mạnh mẽ hợp tác kinh tế khu vực."
  },
  {
    "id": 136,
    "chapter": 3,
    "stepId": "3.6",
    "q": "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH lần đầu tiên được thông qua tại Đại hội nào?",
    "options": [
      "Đại hội VI (1986)",
      "Đại hội VII (1991)",
      "Đại hội VIII (1996)",
      "Đại hội XI (2011)"
    ],
    "answer": 1,
    "hint": "Thường gọi là Cương lĩnh năm 1991.",
    "explain": "Đại hội VII (6/1991) đã thông qua Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH."
  },
  {
    "id": 137,
    "chapter": 3,
    "stepId": "3.6",
    "q": "So với Cương lĩnh 1991 (6 đặc trưng), Cương lĩnh bổ sung, phát triển năm 2011 đã bổ sung thêm 2 đặc trưng mới nào?",
    "options": [
      "Đặc trưng tổng quát \"Dân giàu, nước mạnh, dân chủ, công bằng, văn minh\" và \"Có Nhà nước pháp quyền XHCN...\"",
      "Đặc trưng về văn hóa và đặc trưng về quốc phòng",
      "Đặc trưng về đối ngoại và đặc trưng về giáo dục",
      "Đặc trưng về công nghiệp hóa và đặc trưng về nông nghiệp"
    ],
    "answer": 0,
    "hint": "Một đặc trưng nêu mục tiêu tổng quát và một đặc trưng về Nhà nước pháp quyền.",
    "explain": "Cương lĩnh 2011 nâng lên 8 đặc trưng bằng cách bổ sung đặc trưng mục tiêu tổng quát và đặc trưng về Nhà nước pháp quyền XHCN."
  },
  {
    "id": 138,
    "chapter": 3,
    "stepId": "3.6",
    "q": "Cương lĩnh bổ sung, phát triển năm 2011 đã nêu ra bao nhiêu mối quan hệ lớn cần nắm vững và giải quyết tốt (và được ĐH XIII nâng lên bao nhiêu)?",
    "options": [
      "6 mối quan hệ lớn -> 8 mối quan hệ lớn",
      "8 mối quan hệ lớn -> 10 mối quan hệ lớn",
      "5 mối quan hệ lớn -> 7 mối quan hệ lớn",
      "7 mối quan hệ lớn -> 9 mối quan hệ lớn"
    ],
    "answer": 1,
    "hint": "Con số chẵn từ 8 lên 10.",
    "explain": "Cương lĩnh 2011 nêu 8 mối quan hệ lớn; Đại hội XII nêu 9 mối quan hệ lớn và Đại hội XIII phát triển thành 10 mối quan hệ lớn."
  },
  {
    "id": 139,
    "chapter": 3,
    "stepId": "3.6",
    "q": "Điểm mới quan trọng về nền tảng tư tưởng của Đảng được chính thức khẳng định từ Đại hội VII (1991) và Cương lĩnh 1991 là gì?",
    "options": [
      "Đảng lấy chủ nghĩa Mác-Lênin và tư tưởng Hồ Chí Minh làm nền tảng tư tưởng, kim chỉ nam cho hành động",
      "Chỉ lấy chủ nghĩa Mác-Lênin làm nền tảng tư tưởng",
      "Chỉ lấy truyền thống yêu nước làm nền tảng tư tưởng",
      "Áp dụng mô hình kinh tế kế hoạch hóa tập trung"
    ],
    "answer": 0,
    "hint": "Lần đầu tiên đặt tư tưởng Hồ Chí Minh ngang hàng cùng chủ nghĩa Mác-Lênin trong Văn kiện Đại hội.",
    "explain": "Đại hội VII (1991) lần đầu tiên chính thức khẳng định Đảng lấy chủ nghĩa Mác-Lênin và tư tưởng Hồ Chí Minh làm nền tảng tư tưởng, kim chỉ nam cho hành động."
  },
  {
    "id": 140,
    "chapter": 3,
    "stepId": "3.6",
    "q": "So với Cương lĩnh 1991 (\"Do nhân dân lao động làm chủ\"), Cương lĩnh bổ sung, phát triển năm 2011 đã điều chỉnh đặc trưng chủ thể thành gì?",
    "options": [
      "Do giai cấp công nhân làm chủ",
      "Do nhân dân làm chủ",
      "Do trí thức làm chủ",
      "Do Nhà nước làm chủ"
    ],
    "answer": 1,
    "hint": "Mở rộng phạm vi chủ thể để phát huy sức mạnh đại đoàn kết toàn dân tộc.",
    "explain": "Cương lĩnh 2011 khẳng định xã hội XHCN \"do nhân dân làm chủ\", thể hiện tư duy bao trùm, đoàn kết mọi tầng lớp nhân dân."
  },
  {
    "id": 141,
    "chapter": 3,
    "stepId": "3.6",
    "q": "Về đặc trưng văn hóa trong mô hình CNXH ở Việt Nam (Cương lĩnh 1991 và 2011), nền văn hóa Việt Nam được xác định như thế nào?",
    "options": [
      "Nền văn hóa tiên tiến, đậm đà bản sắc dân tộc",
      "Nền văn hóa hoàn toàn phương Tây hóa",
      "Nền văn hóa chỉ giữ lại phong tục cổ truyền",
      "Nền văn hóa thương mại thuần túy"
    ],
    "answer": 0,
    "hint": "Vừa tiếp thu tinh hoa văn hóa nhân loại vừa giữ gìn bản sắc Việt Nam.",
    "explain": "Xây dựng nền văn hóa tiên tiến, đậm đà bản sắc dân tộc là một trong những đặc trưng cốt lõi của CNXH ở Việt Nam."
  },
  {
    "id": 142,
    "chapter": 3,
    "stepId": "3.6",
    "q": "Trong Cương lĩnh bổ sung, phát triển năm 2011, đặc trưng về kinh tế của CNXH được diễn đạt là gì?",
    "options": [
      "Có nền kinh tế phát triển cao dựa trên lực lượng sản xuất hiện đại và quan hệ sản xuất tiến bộ phù hợp",
      "Có nền kinh tế kế hoạch hóa tập trung dựa trên sở hữu toàn dân duy nhất",
      "Có nền kinh tế nông nghiệp tự cung tự cấp",
      "Có nền kinh tế tư bản tư nhân hoàn toàn"
    ],
    "answer": 0,
    "hint": "Điều chỉnh từ \"chế độ công hữu về các tư liệu sản xuất chủ yếu\" (1991) sang \"quan hệ sản xuất tiến bộ phù hợp\" (2011).",
    "explain": "Diễn đạt \"quan hệ sản xuất tiến bộ phù hợp\" (2011) phản ánh chính xác thực tiễn phát triển nền kinh tế nhiều thành phần trong thời kỳ quá độ."
  },
  {
    "id": 143,
    "chapter": 3,
    "stepId": "3.7",
    "q": "Nhận định nổi tiếng \"Đất nước ta chưa bao giờ có được cơ đồ, tiềm lực, vị thế và uy tín quốc tế như ngày nay\" được khẳng định trong Văn kiện Đại hội nào?",
    "options": [
      "Đại hội IX (2001)",
      "Đại hội XI (2011)",
      "Đại hội XII (2016)",
      "Đại hội XIII (2021)"
    ],
    "answer": 3,
    "hint": "Đại hội tổng kết 35 năm Đổi mới.",
    "explain": "Văn kiện Đại hội XIII (1/2021) tổng kết 35 năm Đổi mới đã khẳng định đánh giá mang tầm vóc lịch sử này."
  },
  {
    "id": 144,
    "chapter": 3,
    "stepId": "3.7",
    "q": "Bài học kinh nghiệm nào nhấn mạnh quan điểm \"lấy dân làm gốc\" trong quá trình lãnh đạo của Đảng?",
    "options": [
      "Sự nghiệp cách mạng là của nhân dân, do nhân dân và vì nhân dân",
      "Kết hợp sức mạnh dân tộc với sức mạnh thời đại",
      "Nắm vững ngọn cờ độc lập dân tộc và CNXH",
      "Đa phương hóa, đa dạng hóa quan hệ quốc tế"
    ],
    "answer": 0,
    "hint": "Đây là bài học thứ 2 trong 5 bài học kinh nghiệm lớn.",
    "explain": "Bài học thứ 2 khẳng định: Sự nghiệp cách mạng là của nhân dân, do nhân dân và vì nhân dân; chính nhân dân là người làm nên những thắng lợi lịch sử."
  },
  {
    "id": 145,
    "chapter": 3,
    "stepId": "3.7",
    "q": "Trong 5 bài học kinh nghiệm lớn của Đảng Cộng sản Việt Nam, bài học số 1 có tính xuyên suốt toàn bộ tiến trình cách mạng là gì?",
    "options": [
      "Nắm vững ngọn cờ độc lập dân tộc và chủ nghĩa xã hội",
      "Phát triển mạnh kinh tế tư nhân",
      "Cải cách hành chính công",
      "Đẩy mạnh xuất khẩu nông sản"
    ],
    "answer": 0,
    "hint": "Ngọn cờ vinh quang mà Chủ tịch Hồ Chí Minh đã trao lại cho thế hệ hôm nay và mai sau.",
    "explain": "Độc lập dân tộc là điều kiện tiên quyết để thực hiện CNXH và CNXH là cơ sở bảo đảm vững chắc cho độc lập dân tộc."
  },
  {
    "id": 146,
    "chapter": 3,
    "stepId": "3.7",
    "q": "Trong bài học kinh nghiệm thứ 3 về \"Đoàn kết\", Đảng nhấn mạnh cần không ngừng củng cố những khối đoàn kết nào?",
    "options": [
      "Đoàn kết toàn Đảng, đoàn kết toàn dân, đoàn kết dân tộc và đoàn kết quốc tế",
      "Chỉ cần đoàn kết trong nội bộ cơ quan nhà nước",
      "Chỉ cần đoàn kết với các nước láng giềng",
      "Chỉ cần đoàn kết giữa công nhân và nông dân"
    ],
    "answer": 0,
    "hint": "Gồm 4 cấp độ đoàn kết từ trong Đảng ra toàn dân và quốc tế.",
    "explain": "Đoàn kết là truyền thống quý báu và nguồn sức mạnh vô địch: đoàn kết toàn Đảng, toàn dân, dân tộc và quốc tế."
  },
  {
    "id": 147,
    "chapter": 3,
    "stepId": "3.7",
    "q": "Bài học kinh nghiệm thứ 4 trong Cương lĩnh 2011 về việc kết hợp các nguồn lực phát triển là gì?",
    "options": [
      "Kết hợp sức mạnh dân tộc với sức mạnh thời đại, sức mạnh trong nước với sức mạnh quốc tế",
      "Chỉ dựa hoàn toàn vào nguồn lực bên ngoài",
      "Đóng cửa tách biệt khỏi xu thế thời đại",
      "Chỉ phát triển nội lực mà không cần hợp tác quốc tế"
    ],
    "answer": 0,
    "hint": "Nội lực là quyết định, ngoại lực là quan trọng.",
    "explain": "Kết hợp sức mạnh dân tộc với sức mạnh thời đại giúp Việt Nam vừa giữ vững độc lập tự chủ vừa tận dụng thành tựu khoa học - công nghệ và hợp tác quốc tế."
  },
  {
    "id": 148,
    "chapter": 3,
    "stepId": "3.7",
    "q": "Trong công tác xây dựng Đảng thời kỳ Đổi mới (nhất là từ ĐH XI đến ĐH XIII), Đảng xác định nhiệm vụ nào là \"then chốt\"?",
    "options": [
      "Phát triển kinh tế là nhiệm vụ trung tâm, xây dựng Đảng là nhiệm vụ then chốt",
      "Xây dựng Đảng là nhiệm vụ phụ trợ",
      "Phát triển văn hóa là nhiệm vụ duy nhất",
      "Đối ngoại là nhiệm vụ then chốt duy nhất"
    ],
    "answer": 0,
    "hint": "Kinh tế là trung tâm, xây dựng Đảng là then chốt, phát triển văn hóa là nền tảng tinh thần.",
    "explain": "Quan điểm nhất quán của Đảng là: phát triển kinh tế - xã hội là trung tâm; xây dựng Đảng là then chốt; phát triển văn hóa là nền tảng tinh thần; bảo đảm quốc phòng, an ninh là trọng yếu, thường xuyên."
  },
  {
    "id": 149,
    "chapter": 3,
    "stepId": "3.7",
    "q": "Trong 5 bài học kinh nghiệm lớn, nhân tố nào được khẳng định là \"nhân tố hàng đầu quyết định thắng lợi của cách mạng Việt Nam\"?",
    "options": [
      "Sự lãnh đạo đúng đắn của Đảng",
      "Vị trí địa lý thuận lợi",
      "Tài nguyên thiên nhiên phong phú",
      "Quy mô dân số đông"
    ],
    "answer": 0,
    "hint": "Bài học thứ 5 tổng kết từ thực tiễn gần 100 năm lãnh đạo của Đảng.",
    "explain": "Thực tiễn từ năm 1930 đến nay chứng minh sự lãnh đạo đúng đắn của Đảng là nhân tố hàng đầu quyết định mọi thắng lợi của cách mạng Việt Nam."
  },
  {
    "id": 150,
    "chapter": 3,
    "stepId": "3.7",
    "q": "Chủ đề Đại hội XIII (1/2021) đã khơi dậy mạnh mẽ tinh thần nào để hiện thực hóa khát vọng phát triển đất nước phồn vinh, hạnh phúc vào năm 2045?",
    "options": [
      "Ý chí, khát vọng phát triển đất nước phồn vinh, hạnh phúc, phát huy sức mạnh đại đoàn kết toàn dân tộc kết hợp với sức mạnh thời đại",
      "Tư duy bao cấp và tự cấp tự túc",
      "Chỉ tập trung tăng trưởng ngắn hạn",
      "Hạn chế đổi mới sáng tạo và chuyển đổi số"
    ],
    "answer": 0,
    "hint": "Khát vọng phát triển đất nước phồn vinh, hạnh phúc là điểm nhấn xuyên suốt của ĐH XIII.",
    "explain": "ĐH XIII nhấn mạnh khơi dậy khát vọng phát triển đất nước phồn vinh, hạnh phúc, phát huy giá trị văn hóa và sức mạnh con người Việt Nam."
  },
  {
    "id": 151,
    "chapter": 1,
    "stepId": "1.1",
    "q": "Hoàn cảnh quốc tế cuối thế kỷ XIX, đầu thế kỷ XX có những điểm nổi bật nào?",
    "options": [
      "Mâu thuẫn giữa các dân tộc thuộc địa với chủ nghĩa thực dân ngày càng gay gắt",
      "Phong trào đấu tranh chống xâm lược diễn ra mạnh mẽ ở các nước thuộc địa",
      "Các nước tư bản bên trong tăng cường bóc lột nhân dân lao động, bên ngoài xâm lược và áp bức thuộc địa",
      "Cả ba phương án kia đều đúng"
    ],
    "answer": 3,
    "hint": "Chủ nghĩa tư bản chuyển sang giai đoạn đế quốc chủ nghĩa làm gay gắt hàng loạt mâu thuẫn.",
    "explain": "Cả ba đặc điểm trên đều phản ánh bức tranh quốc tế cuối thế kỷ XIX, đầu thế kỷ XX tác động trực tiếp đến Việt Nam."
  },
  {
    "id": 152,
    "chapter": 1,
    "stepId": "1.1",
    "q": "Tính chất của xã hội Việt Nam ở cuối thế kỷ XIX, đầu thế kỷ XX dưới ách thống trị của thực dân Pháp là gì?",
    "options": [
      "Thuộc địa nửa phong kiến",
      "Phong kiến độc lập",
      "Tư bản chủ nghĩa",
      "Xã hội chủ nghĩa"
    ],
    "answer": 0,
    "hint": "Pháp vừa duy trì bộ máy phong kiến tay sai vừa áp đặt chế độ thuộc địa.",
    "explain": "Từ sau Hiệp ước Patơnốt (1884), Việt Nam từ nước phong kiến độc lập trở thành xã hội thuộc địa nửa phong kiến."
  },
  {
    "id": 153,
    "chapter": 1,
    "stepId": "1.1",
    "q": "Cuối thế kỷ XIX, đầu thế kỷ XX, nhiệm vụ hàng đầu cần phải được giải quyết cấp thiết của cách mạng Việt Nam là gì?",
    "options": [
      "Giải phóng dân tộc",
      "Đấu tranh giai cấp",
      "Canh tân đất nước theo mô hình tư bản",
      "Cải cách hành chính thuộc địa"
    ],
    "answer": 0,
    "hint": "Xuất phát từ mâu thuẫn chủ yếu nhất giữa toàn thể dân tộc Việt Nam với thực dân Pháp.",
    "explain": "Mâu thuẫn dân tộc bao trùm xã hội thuộc địa đặt ra nhiệm vụ hàng đầu, cấp thiết nhất là đánh đuổi thực dân Pháp, giải phóng dân tộc."
  },
  {
    "id": 154,
    "chapter": 1,
    "stepId": "1.1",
    "q": "Đặc điểm ra đời của giai cấp công nhân Việt Nam bao gồm những yếu tố nào?",
    "options": [
      "Phần lớn xuất thân từ nông dân",
      "Chịu ba tầng áp bức, bóc lột của đế quốc, phong kiến và tư sản",
      "Ra đời trước giai cấp tư sản dân tộc Việt Nam, sớm tiếp thu ánh sáng chủ nghĩa Mác – Lênin",
      "Cả ba phương án kia đều đúng"
    ],
    "answer": 3,
    "hint": "Những đặc điểm riêng này tạo nên ưu thế lãnh đạo cách mạng của công nhân Việt Nam.",
    "explain": "Cả ba đặc điểm trên giải thích vì sao giai cấp công nhân Việt Nam tuy số lượng còn nhỏ nhưng sớm trở thành lực lượng lãnh đạo cách mạng."
  },
  {
    "id": 155,
    "chapter": 1,
    "stepId": "1.1",
    "q": "Vì sao tầng lớp tiểu tư sản Việt Nam không thể là lực lượng lãnh đạo cách mạng chống thực dân Pháp?",
    "options": [
      "Vì địa vị kinh tế, chính trị của họ gắn chặt với thực dân Pháp",
      "Vì lực lượng này hoàn toàn không có mâu thuẫn về quyền lợi với thực dân Pháp",
      "Vì địa vị kinh tế của họ bấp bênh, thái độ hay dao động",
      "Vì lực lượng này nhận được nhiều đặc quyền từ thực dân Pháp"
    ],
    "answer": 2,
    "hint": "Tiểu tư sản rất nhạy bén với thời cuộc, yêu nước nhưng có nhược điểm lớn về lập trường.",
    "explain": "Do địa vị kinh tế bấp bênh nên tầng lớp tiểu tư sản dễ dao động, không đủ bản lĩnh lãnh đạo cách mạng mà là bạn đồng minh tin cậy của công-nông."
  },
  {
    "id": 156,
    "chapter": 1,
    "stepId": "1.1",
    "q": "Sự kiện nào đánh dấu giai cấp công nhân Việt Nam đã bước đầu đi vào đấu tranh tự giác?",
    "options": [
      "Cuộc bãi công của thợ máy xưởng Ba Son cảng Sài Gòn (8/1925)",
      "Cuộc tổng bãi công của công nhân Bắc Kỳ (1922)",
      "Cuộc bãi công của công nhân thợ nhuộm Sài Gòn - Chợ Lớn (1922)",
      "Cuộc bãi công của công nhân nhà máy sợi Nam Định (1925)"
    ],
    "answer": 0,
    "hint": "Công nhân không chỉ đòi tăng lương mà còn trì hoãn sửa chữa chiến hạm Pháp để ủng hộ cách mạng Trung Quốc.",
    "explain": "Cuộc bãi công Ba Son (8/1925) do Tôn Đức Thắng lãnh đạo kết hợp mục tiêu kinh tế với mục tiêu chính trị và tình đoàn kết quốc tế."
  },
  {
    "id": 157,
    "chapter": 1,
    "stepId": "1.2",
    "q": "Vì sao cuộc khởi nghĩa nông dân Yên Thế (1884–1913) do Hoàng Hoa Thám lãnh đạo tuy kéo dài gần 30 năm nhưng cuối cùng vẫn thất bại?",
    "options": [
      "Vì không được nông dân địa phương ủng hộ",
      "Vì còn nặng cốt cách phong kiến, bó hẹp trong địa phương và thiếu đường lối cách mạng khoa học",
      "Vì thực dân Pháp trao trả độc lập trước khi khởi nghĩa kết thúc",
      "Vì thiếu tinh thần chiến đấu dũng cảm"
    ],
    "answer": 1,
    "hint": "Khởi nghĩa Yên Thế mang tính tự phát của nông dân chống xâm lược.",
    "explain": "Khởi nghĩa Yên Thế anh dũng nhưng không vượt qua được hạn chế của hệ tư tưởng phong kiến và phạm vi địa phương."
  },
  {
    "id": 158,
    "chapter": 1,
    "stepId": "1.2",
    "q": "Điểm khác biệt cơ bản về phương pháp đấu tranh giữa Phan Bội Châu và Phan Châu Trinh đầu thế kỷ XX là gì?",
    "options": [
      "Phan Bội Châu chủ trương bạo động vũ trang cầu viện Nhật, còn Phan Châu Trinh chủ trương cải cách ôn hòa dựa vào Pháp đánh đổ phong kiến",
      "Phan Bội Châu theo khuynh hướng vô sản, còn Phan Châu Trinh theo khuynh hướng phong kiến",
      "Phan Bội Châu chỉ hoạt động hợp pháp trong nước, còn Phan Châu Trinh tổ chức khởi nghĩa Yên Bái",
      "Cả hai cụ đều hoàn toàn giống nhau về phương pháp đấu tranh"
    ],
    "answer": 0,
    "hint": "Một cụ đại diện xu hướng bạo động (Đông Du), một cụ đại diện xu hướng cải cách (Duy Tân).",
    "explain": "Tuy cùng mục tiêu cứu nước theo khuynh hướng dân chủ tư sản, Phan Bội Châu chọn bạo động cầu viện còn Phan Châu Trinh chọn cải cách ôn hòa."
  },
  {
    "id": 159,
    "chapter": 1,
    "stepId": "1.3",
    "q": "Tác phẩm nào của Nguyễn Ái Quốc (1927) đã đề cập đến những vấn đề cơ bản của một cương lĩnh chính trị, chuẩn bị về tư tưởng chính trị cho việc thành lập Đảng?",
    "options": [
      "Bản án chế độ thực dân Pháp",
      "Đường Kách mệnh",
      "Đông Dương",
      "Thư gửi Quốc tế Nông dân"
    ],
    "answer": 1,
    "hint": "Tập hợp các bài giảng huấn luyện cán bộ tại Quảng Châu (Trung Quốc).",
    "explain": "Đường Kách mệnh (1927) trình bày hệ thống lý luận cách mạng giải phóng dân tộc, khẳng định \"cách mệnh trước hết phải có đảng cách mệnh\"."
  },
  {
    "id": 160,
    "chapter": 1,
    "stepId": "1.3",
    "q": "Tính chất và nhiệm vụ của cách mạng Việt Nam được thể hiện trong tác phẩm \"Đường Kách mệnh\" (1927) của Nguyễn Ái Quốc là gì?",
    "options": [
      "Cách mạng giải phóng dân tộc mở đường tiến lên chủ nghĩa xã hội",
      "Cải lương từng bước trong khuôn khổ thuộc địa Pháp",
      "Canh tân đất nước theo xu hướng Minh Trị Duy tân ở Nhật",
      "Chỉ làm cách mạng ruộng đất đơn thuần"
    ],
    "answer": 0,
    "hint": "Gắn độc lập dân tộc với định hướng tiến lên CNXH.",
    "explain": "Đường Kách mệnh xác định cách mạng Việt Nam trước hết là cách mạng giải phóng dân tộc do công-nông làm gốc, mở đường tiến lên CNXH."
  },
  {
    "id": 161,
    "chapter": 1,
    "stepId": "1.3",
    "q": "Phong trào đình công, bãi công của công nhân Việt Nam trong những năm 1926–1929 phát triển mạnh mẽ theo khuynh hướng nào?",
    "options": [
      "Khuynh hướng vô sản",
      "Khuynh hướng dân chủ tư sản",
      "Khuynh hướng phong kiến",
      "Khuynh hướng cải lương"
    ],
    "answer": 0,
    "hint": "Dưới tác động trực tiếp của Hội Việt Nam Cách mạng Thanh niên và phong trào \"Vô sản hóa\" (1928).",
    "explain": "Giai đoạn 1926–1929, phong trào công nhân mang tính chính trị rõ nét, thống nhất dưới khuynh hướng vô sản."
  },
  {
    "id": 162,
    "chapter": 1,
    "stepId": "1.3",
    "q": "Chi bộ cộng sản đầu tiên ở Việt Nam (3/1929) được thành lập ở đâu và ai làm Bí thư chi bộ?",
    "options": [
      "Hà Nội (số 5D phố Hàm Long) – Bí thư Trần Văn Cung",
      "Sài Gòn – Bí thư Ngô Gia Tự",
      "Sài Gòn – Bí thư Trịnh Đình Cửu",
      "Hà Nội – Bí thư Trịnh Đình Cửu"
    ],
    "answer": 0,
    "hint": "Gồm 7 đảng viên tiên tiến của Kỳ bộ Bắc Kỳ Hội Việt Nam Cách mạng Thanh niên.",
    "explain": "Cuối tháng 3/1929, Chi bộ cộng sản đầu tiên ra đời tại số nhà 5D phố Hàm Long (Hà Nội) do đồng chí Trần Văn Cung làm Bí thư."
  },
  {
    "id": 163,
    "chapter": 1,
    "stepId": "1.3",
    "q": "Đâu là tổ chức cộng sản đầu tiên ra đời ở Việt Nam vào tháng 6/1929?",
    "options": [
      "Đông Dương Cộng sản Đảng",
      "Đảng Cộng sản Việt Nam",
      "An Nam Cộng sản Đảng",
      "Đông Dương Cộng sản Liên đoàn"
    ],
    "answer": 0,
    "hint": "Ra đời ngày 17/6/1929 tại số nhà 312 phố Khâm Thiên (Hà Nội).",
    "explain": "Đông Dương Cộng sản Đảng (6/1929) là tổ chức cộng sản đầu tiên ở Việt Nam, tiếp sau là An Nam CSĐ (8/1929) và Đông Dương CS Liên đoàn (9/1929)."
  },
  {
    "id": 164,
    "chapter": 1,
    "stepId": "1.3",
    "q": "Sự kiện nào đánh dấu bước ngoặt trong cuộc đời hoạt động cách mạng của Nguyễn Ái Quốc — từ người yêu nước trở thành người cộng sản?",
    "options": [
      "Gửi Bản yêu sách của nhân dân An Nam tới Hội nghị Vécxây (1919)",
      "Bỏ phiếu tán thành gia nhập Quốc tế III và tham gia sáng lập Đảng Cộng sản Pháp (12/1920)",
      "Viết tác phẩm Bản án chế độ thực dân Pháp (1925)",
      "Sáng lập Hội Việt Nam Cách mạng Thanh niên (1925)"
    ],
    "answer": 1,
    "hint": "Diễn ra tại Đại hội Tua của Đảng Xã hội Pháp tháng 12/1920.",
    "explain": "Tại Đại hội Tua (12/1920), Nguyễn Ái Quốc chính thức trở thành người cộng sản Việt Nam đầu tiên."
  },
  {
    "id": 165,
    "chapter": 1,
    "stepId": "1.4",
    "q": "Cương lĩnh chính trị đầu tiên của Đảng (2/1930) do ai trực tiếp soạn thảo?",
    "options": [
      "Trần Phú",
      "Lê Hồng Phong",
      "Nguyễn Ái Quốc",
      "Hà Huy Tập"
    ],
    "answer": 2,
    "hint": "Người chủ trì Hội nghị hợp nhất tại Cửu Long (Hương Cảng).",
    "explain": "Nguyễn Ái Quốc trực tiếp soạn thảo Chánh cương vắn tắt, Sách lược vắn tắt — tạo thành Cương lĩnh chính trị đầu tiên của Đảng."
  },
  {
    "id": 166,
    "chapter": 1,
    "stepId": "1.4",
    "q": "Cương lĩnh chính trị đầu tiên của Đảng (2/1930) đã xác định giai cấp nào là lực lượng lãnh đạo cách mạng Việt Nam?",
    "options": [
      "Giai cấp tư sản",
      "Giai cấp nông dân",
      "Giai cấp vô sản",
      "Giai cấp địa chủ"
    ],
    "answer": 2,
    "hint": "Đảng Cộng sản là đội tiên phong của giai cấp này.",
    "explain": "Cương lĩnh 2/1930 khẳng định giai cấp vô sản là lực lượng lãnh đạo cách mạng thông qua Đảng Cộng sản Việt Nam."
  },
  {
    "id": 167,
    "chapter": 1,
    "stepId": "1.4",
    "q": "Mục tiêu chiến lược của cách mạng Việt Nam được nêu trong Cương lĩnh chính trị đầu tiên của Đảng (2/1930) là gì?",
    "options": [
      "Làm cách mạng tư sản dân chủ rồi dừng lại ở chế độ cộng hòa tư sản",
      "Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản",
      "Hoàn thành cách mạng công nghiệp trước rồi mới đánh Pháp",
      "Chỉ làm cách mạng điền địa đơn thuần"
    ],
    "answer": 1,
    "hint": "Đây là nguyên văn trích từ Chánh cương vắn tắt tháng 2/1930.",
    "explain": "Chánh cương vắn tắt xác định rõ phương hướng chiến lược độc lập dân tộc gắn liền với chủ nghĩa xã hội (đi tới xã hội cộng sản)."
  },
  {
    "id": 168,
    "chapter": 1,
    "stepId": "1.4",
    "q": "Sự kiện nào được Nguyễn Ái Quốc đánh giá \"nó chứng tỏ rằng giai cấp vô sản ta đã trưởng thành và đủ sức lãnh đạo cách mạng\"?",
    "options": [
      "Thành lập Đảng Cộng sản Việt Nam (đầu năm 1930)",
      "Chi bộ cộng sản đầu tiên ra đời (3/1929)",
      "Thành lập Công hội đỏ Bắc Kỳ (1929)",
      "Sự ra đời riêng rẽ của ba tổ chức cộng sản (1929)"
    ],
    "answer": 0,
    "hint": "Bước ngoặt vĩ đại chấm dứt khủng hoảng đường lối cứu nước đầu năm 1930.",
    "explain": "Sự ra đời của Đảng Cộng sản Việt Nam khẳng định sự trưởng thành vượt bậc về chính trị, tư tưởng và tổ chức của giai cấp vô sản Việt Nam."
  },
  {
    "id": 169,
    "chapter": 1,
    "stepId": "1.5",
    "q": "So với Cương lĩnh chính trị đầu tiên (2/1930), Luận cương chính trị (10/1930) có điểm khác biệt nào về phạm vi giải quyết vấn đề dân tộc?",
    "options": [
      "Cả hai đều chỉ giải quyết trong phạm vi nước Việt Nam",
      "Cương lĩnh 2/1930 giải quyết trong phạm vi nước Việt Nam, còn Luận cương 10/1930 đặt trong phạm vi toàn Đông Dương",
      "Luận cương 10/1930 chỉ giải quyết trong phạm vi Bắc Kỳ",
      "Cương lĩnh 2/1930 đặt trong phạm vi toàn châu Á"
    ],
    "answer": 1,
    "hint": "Gắn với quyết định đổi tên Đảng thành Đảng Cộng sản Đông Dương tháng 10/1930.",
    "explain": "Cương lĩnh 2/1930 xác định phạm vi dân tộc Việt Nam, còn Luận cương 10/1930 đặt chung cho toàn Đông Dương."
  },
  {
    "id": 170,
    "chapter": 1,
    "stepId": "1.5",
    "q": "Điểm tiến bộ, đúng đắn cơ bản nào trong Luận cương chính trị (10/1930) thống nhất với Cương lĩnh chính trị đầu tiên (2/1930)?",
    "options": [
      "Đánh giá rất cao tinh thần yêu nước của địa chủ và tư sản dân tộc",
      "Đặt giải phóng dân tộc lên trước nhiệm vụ ruộng đất",
      "Khẳng định phương hướng chiến lược đi lên CNXH bỏ qua giai đoạn TBCN và vai trò lãnh đạo của Đảng",
      "Tạm gác khẩu hiệu cách mạng ruộng đất"
    ],
    "answer": 2,
    "hint": "Cả hai văn kiện đều đứng vững trên lập trường chủ nghĩa Mác-Lênin về con đường cách mạng.",
    "explain": "Tuy còn hạn chế \"tả khuynh\", Luận cương 10/1930 vẫn xác định đúng con đường tiến thẳng lên CNXH, vai trò lãnh đạo của Đảng và đoàn kết quốc tế."
  },
  {
    "id": 171,
    "chapter": 1,
    "stepId": "1.6",
    "q": "Trong lịch sử Đảng Cộng sản Việt Nam, giai đoạn 1932–1935 là giai đoạn có ý nghĩa chủ yếu là gì?",
    "options": [
      "Giai đoạn trực tiếp tổng khởi nghĩa giành chính quyền",
      "Giai đoạn phục hồi hệ thống tổ chức của Đảng và phong trào cách mạng",
      "Giai đoạn đấu tranh công khai trên nghị trường Pháp",
      "Giai đoạn mở rộng ngoại giao với các nước phương Tây"
    ],
    "answer": 1,
    "hint": "Sau cuộc khủng bố trắng khốc liệt của thực dân Pháp giai đoạn 1931–1932.",
    "explain": "Từ 1932–1935, Đảng kiên cường vượt qua khủng bố trắng, khôi phục tổ chức và tiến tới Đại hội I tại Ma Cao (3/1935)."
  },
  {
    "id": 172,
    "chapter": 1,
    "stepId": "1.6",
    "q": "Trong giai đoạn phục hồi tổ chức Đảng (1932–1935), Ban Chỉ huy ở ngoài của Đảng được thành lập vào năm nào?",
    "options": [
      "Năm 1932",
      "Năm 1934",
      "Năm 1933",
      "Năm 1935"
    ],
    "answer": 1,
    "hint": "Thành lập đầu năm 1934 tại Ma Cao do đồng chí Lê Hồng Phong đứng đầu, chuẩn bị cho Đại hội I (1935).",
    "explain": "Đầu năm 1934, Ban Chỉ huy ở ngoài của Đảng Cộng sản Đông Dương được thành lập để kết nối phong trào trong nước với Quốc tế Cộng sản."
  },
  {
    "id": 173,
    "chapter": 1,
    "stepId": "1.6",
    "q": "Đại hội VII của Quốc tế Cộng sản (7/1935) đã vạch ra nhiệm vụ trước mắt của giai cấp công nhân và nhân dân lao động thế giới là gì?",
    "options": [
      "Giành lại ruộng đất từ tay tư sản ở các nước thuộc địa",
      "Đấu tranh chống chủ nghĩa phát xít, chống chiến tranh đế quốc, bảo vệ dân chủ và hòa bình",
      "Chỉ đấu tranh đòi tăng lương trong nhà máy",
      "Tiến hành cách mạng vô sản đồng loạt ngay trong năm 1935"
    ],
    "answer": 1,
    "hint": "Chủ trương thành lập Mặt trận Nhân dân rộng rãi trước nguy cơ chủ nghĩa phát xít.",
    "explain": "Nghị quyết Đại hội VII Quốc tế Cộng sản (7/1935) tạo cơ sở quan trọng để Đảng ta phát động cao trào dân chủ 1936–1939."
  },
  {
    "id": 174,
    "chapter": 1,
    "stepId": "1.6",
    "q": "Điều kiện khách quan trực tiếp nào tạo ra khả năng đấu tranh công khai, hợp pháp cho phong trào cách mạng Đông Dương giai đoạn 1936–1939?",
    "options": [
      "Chiến tranh thế giới thứ nhất kết thúc",
      "Đảng Cộng sản Pháp trao trả độc lập cho Việt Nam",
      "Mặt trận Nhân dân Pháp lên cầm quyền và thi hành một số chính sách nới lỏng tự do dân chủ ở thuộc địa",
      "Phát xít Nhật đầu hàng quân Đồng minh"
    ],
    "answer": 2,
    "hint": "Diễn ra từ tháng 6/1936 khi Chính phủ Mặt trận Nhân dân Pháp thắng cử.",
    "explain": "Sự kiện Mặt trận Nhân dân Pháp cầm quyền tạo điều kiện thuận lợi để Đảng kết hợp đấu tranh công khai, hợp pháp đòi dân sinh, dân chủ."
  },
  {
    "id": 175,
    "chapter": 1,
    "stepId": "1.6",
    "q": "Một trong những ý nghĩa lịch sử quan trọng của phong trào vận động dân chủ 1936–1939 là gì?",
    "options": [
      "Buộc thực dân Pháp trao trả hoàn toàn độc lập cho Việt Nam",
      "Giúp cán bộ, đảng viên của Đảng được rèn luyện, trưởng thành và xây dựng đội quân chính trị quần chúng đông đảo",
      "Buộc thực dân Pháp ngồi vào bàn đàm phán rút quân về nước",
      "Chấm dứt vĩnh viễn ách cai trị của phong kiến"
    ],
    "answer": 1,
    "hint": "Đây là cuộc tổng diễn tập lần thứ hai chuẩn bị cho Cách mạng Tháng Tám 1945.",
    "explain": "Cao trào 1936–1939 giúp mở rộng uy tín Đảng, rèn luyện đội ngũ cán bộ trong đấu tranh công khai và tập hợp đông đảo quần chúng."
  },
  {
    "id": 176,
    "chapter": 1,
    "stepId": "1.6",
    "q": "\"Qua Ninh\" và \"Vân Đình\" — hai tác giả cuốn sách nổi tiếng \"Vấn đề dân cày\" (1938) là bút danh của hai nhà lãnh đạo nào?",
    "options": [
      "Trường Chinh và Võ Nguyên Giáp",
      "Trường Chinh và Hà Huy Tập",
      "Võ Nguyên Giáp và Nguyễn Văn Cừ",
      "Võ Nguyên Giáp và Nguyễn Thị Minh Khai"
    ],
    "answer": 0,
    "hint": "Hai nhà lãnh đạo xuất sắc trong cuộc kháng chiến chống thực dân Pháp sau này.",
    "explain": "Cuốn \"Vấn đề dân cày\" (1938) do Trường Chinh (Qua Ninh) và Võ Nguyên Giáp (Vân Đình) viết đã phân tích sâu sắc tình cảnh nông dân Việt Nam."
  },
  {
    "id": 177,
    "chapter": 1,
    "stepId": "1.6",
    "q": "Lá cờ đỏ sao vàng lần đầu tiên xuất hiện trong cuộc khởi nghĩa nào?",
    "options": [
      "Khởi nghĩa Yên Bái (1930)",
      "Khởi nghĩa Nam Kỳ (11/1940)",
      "Tổng khởi nghĩa Cách mạng Tháng Tám (1945)",
      "Binh biến Đô Lương (1941)"
    ],
    "answer": 1,
    "hint": "Một trong 3 tiếng súng báo hiệu thời kỳ khởi nghĩa mới (Bắc Sơn, Nam Kỳ, Đô Lương).",
    "explain": "Lá cờ đỏ sao vàng năm cánh lần đầu tiên tung bay trong cuộc Khởi nghĩa Nam Kỳ (23/11/1940) và sau đó trở thành Quốc kỳ Việt Nam."
  },
  {
    "id": 178,
    "chapter": 1,
    "stepId": "1.6",
    "q": "Việt Nam Độc lập Đồng minh (gọi tắt là Việt Minh, thành lập tháng 5/1941) là tổ chức có tính chất gì?",
    "options": [
      "Đảng chính trị lãnh đạo cách mạng",
      "Tổ chức chính trị làm nghĩa vụ quốc tế",
      "Mặt trận dân tộc thống nhất rộng rãi",
      "Tổ chức vũ trang chuyên nghiệp"
    ],
    "answer": 2,
    "hint": "Đoàn kết mọi tầng lớp yêu nước thông qua các Hội Cứu quốc.",
    "explain": "Mặt trận Việt Minh là Mặt trận dân tộc thống nhất tiêu biểu nhất, quy tụ sức mạnh toàn dân tộc dưới sự lãnh đạo của Đảng."
  },
  {
    "id": 179,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Chính sách tàn bạo nào của Nhật – Pháp đã trực tiếp gây ra nạn đói lớn làm hơn 2 triệu người chết ở Việt Nam cuối năm 1944 – đầu năm 1945?",
    "options": [
      "Khuyến khích nông dân mở rộng diện tích trồng lúa",
      "Bắt người dân nhổ lúa trồng đay lấy nguyên liệu phục vụ chiến tranh và cưỡng bức thu mua thóc",
      "Đầu tư phát triển thủy lợi nông nghiệp",
      "Mở rộng nhập khẩu lương thực từ nước ngoài"
    ],
    "answer": 1,
    "hint": "Chính sách vơ vét của cả thực dân Pháp và phát xít Nhật.",
    "explain": "Việc bắt nông dân nhổ lúa trồng đay, vơ vét lương thực phục vụ chiến tranh đã gây ra thảm họa nạn đói khủng khiếp đầu năm 1945."
  },
  {
    "id": 180,
    "chapter": 1,
    "stepId": "1.7",
    "q": "\"Phải thành thực hợp tác với nước Đại Nhật Bản trong sự kiến thiết nền Đại Đông Á\" là tuyên bố của chính quyền nào năm 1945?",
    "options": [
      "Chính phủ Bảo Đại – Trần Trọng Kim",
      "Chính phủ Việt Nam Dân chủ Cộng hòa",
      "Chính phủ Quốc gia Việt Nam",
      "Ủy ban Dân tộc giải phóng Việt Nam"
    ],
    "answer": 0,
    "hint": "Chính phủ bù nhìn do Nhật dựng lên sau cuộc đảo chính Pháp đêm 9/3/1945.",
    "explain": "Sau đảo chính 9/3/1945, phát xít Nhật dựng lên chính phủ bù nhìn Trần Trọng Kim với chiêu bài \"độc lập giả hiệu\"."
  },
  {
    "id": 181,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Chủ trương nào KHÔNG CÓ trong Chỉ thị \"Nhật – Pháp bắn nhau và hành động của chúng ta\" (12/3/1945) của Ban Thường vụ Trung ương Đảng?",
    "options": [
      "Thông qua 10 chính sách lớn của Việt Minh",
      "Thay khẩu hiệu \"đánh đuổi phát xít Nhật – Pháp\" bằng \"đánh đuổi phát xít Nhật\"",
      "Nêu khẩu hiệu \"thành lập chính quyền cách mạng của nhân dân\"",
      "Phát động một cao trào kháng Nhật cứu nước mạnh mẽ"
    ],
    "answer": 0,
    "hint": "10 chính sách lớn của Việt Minh được thông qua tại Quốc dân Đại hội Tân Trào (16/8/1945).",
    "explain": "Chỉ thị 12/3/1945 xác định kẻ thù chính là phát xít Nhật và phát động cao trào kháng Nhật; còn 10 chính sách của Việt Minh được thông qua tháng 8/1945."
  },
  {
    "id": 182,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Khẩu hiệu chính trị trung tâm được nêu ra trong cao trào Kháng Nhật cứu nước từ tháng 3/1945 là gì?",
    "options": [
      "Đánh đuổi phát xít Nhật",
      "Đánh đuổi Nhật, Pháp",
      "Đánh đuổi Pháp, Nhật",
      "Đánh đuổi đế quốc Pháp"
    ],
    "answer": 0,
    "hint": "Sau đêm 9/3/1945, thực dân Pháp đã bị Nhật hất cẳng khỏi Đông Dương.",
    "explain": "Chỉ thị 12/3/1945 kịp thời thay khẩu hiệu cũ bằng \"Đánh đuổi phát xít Nhật\" — kẻ thù trực tiếp, cụ thể duy nhất lúc đó."
  },
  {
    "id": 183,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Cao trào Kháng Nhật cứu nước ở vùng thượng du và trung du Bắc Kỳ chủ yếu diễn ra dưới hình thức nào?",
    "options": [
      "Tổng khởi nghĩa đồng loạt ngay tháng 3/1945",
      "Tổng công kích toàn bộ đô thị lớn",
      "Chiến tranh du kích cục bộ, khởi nghĩa từng phần",
      "Đấu tranh nghị trường hợp pháp"
    ],
    "answer": 2,
    "hint": "Gắn với việc thành lập Khu giải phóng Việt Bắc (6/1945).",
    "explain": "Ở vùng rừng núi và trung du Bắc Kỳ, ta phát động chiến tranh du kích cục bộ, giải phóng từng xã, châu, huyện."
  },
  {
    "id": 184,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Cao trào Kháng Nhật cứu nước ở các đô thị lớn từ tháng 3/1945 chủ yếu diễn ra dưới hình thức nào?",
    "options": [
      "Vũ trang tuyên truyền, diệt ác trừ gian",
      "Đánh du kích quy mô sư đoàn",
      "Tổng khởi nghĩa giành chính quyền ngay tháng 4/1945",
      "Tạm ngừng mọi hoạt động đấu tranh"
    ],
    "answer": 0,
    "hint": "Các đội danh dự Việt Minh hoạt động táo bạo gây tiếng vang lớn trong lòng địch.",
    "explain": "Tại các đô thị, các đội tự vệ và danh dự Việt Minh đẩy mạnh vũ trang tuyên truyền, trừ khử bọn Việt gian đầu sỏ."
  },
  {
    "id": 185,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Hội nghị toàn quốc của Đảng (14–15/8/1945) tại Tân Trào đã xác định nguyên tắc chỉ đạo Tổng khởi nghĩa là gì?",
    "options": [
      "Riêng lẻ, từng phần kéo dài",
      "Phân quyền tự phát cho từng địa phương",
      "Ẩn mình chờ quân Đồng minh đến",
      "Tập trung, thống nhất và kịp thời"
    ],
    "answer": 3,
    "hint": "Nhằm bảo đảm giành thắng lợi nhanh gọn trước khi quân Đồng minh vào Đông Dương.",
    "explain": "Hội nghị toàn quốc đề ra 3 nguyên tắc vàng: Tập trung, thống nhất và kịp thời — quyết định thắng lợi thần tốc trong 15 ngày."
  },
  {
    "id": 186,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Chủ trương thành lập \"Ủy ban Dân tộc giải phóng Việt Nam\" (tức Chính phủ lâm thời) do Hồ Chí Minh làm Chủ tịch được thông qua tại đâu?",
    "options": [
      "Hội nghị toàn quốc của Đảng (14–15/8/1945)",
      "Quốc dân Đại hội Tân Trào (16/8/1945)",
      "Hội nghị quân sự cách mạng Bắc Kỳ (4/1945)",
      "Hội nghị Ban Thường vụ Trung ương Đảng (9/3/1945)"
    ],
    "answer": 1,
    "hint": "Đại hội đại diện cho ý chí của toàn thể quốc dân đồng bào họp tại đình Tân Trào.",
    "explain": "Quốc dân Đại hội Tân Trào (16/8/1945) tán thành Tổng khởi nghĩa, thông qua 10 chính sách của Việt Minh và bầu Ủy ban Dân tộc giải phóng Việt Nam."
  },
  {
    "id": 187,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Quốc dân Đại hội Tân Trào (16/8/1945) KHÔNG quyết định nội dung nào sau đây?",
    "options": [
      "Lập Ủy ban Dân tộc giải phóng Việt Nam",
      "Ban hành Lệnh Tổng khởi nghĩa (Quân lệnh số 1)",
      "Thông qua 10 chính sách lớn của Việt Minh",
      "Quy định Quốc kỳ là cờ đỏ sao vàng năm cánh và Quốc ca là bài \"Tiến quân ca\""
    ],
    "answer": 1,
    "hint": "Quân lệnh số 1 được Ủy ban Khởi nghĩa toàn quốc phát đi từ 23 giờ đêm 13/8/1945.",
    "explain": "Quân lệnh số 1 do Ủy ban Khởi nghĩa toàn quốc ban hành đêm 13/8/1945, trước khi Quốc dân Đại hội Tân Trào họp ngày 16/8/1945."
  },
  {
    "id": 188,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Lời kêu gọi nổi tiếng tháng 8/1945: \"Giờ quyết định cho vận mệnh dân tộc ta đã đến. Toàn quốc đồng bào hãy đứng dậy đem sức ta mà tự giải phóng cho ta\" là của ai?",
    "options": [
      "Hồ Chí Minh",
      "Trường Chinh",
      "Võ Nguyên Giáp",
      "Phạm Văn Đồng"
    ],
    "answer": 0,
    "hint": "Trích trong Thư kêu gọi Tổng khởi nghĩa gửi đồng bào cả nước tháng 8/1945.",
    "explain": "Đây là lời hiệu triệu thiêng liêng của Chủ tịch Hồ Chí Minh cổ vũ toàn dân đứng lên làm nên Cách mạng Tháng Tám 1945."
  },
  {
    "id": 189,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Đáp án nào sau đây KHÔNG PHẢI là điều kiện trực tiếp tạo nên thời cơ cách mạng chín muồi của Tổng khởi nghĩa Tháng Tám năm 1945?",
    "options": [
      "Lực lượng trung gian đã ngả hẳn về phía cách mạng",
      "Phát xít Nhật đảo chính lật đổ Pháp ở Đông Dương (9/3/1945)",
      "Đảng và quần chúng nhân dân đã sẵn sàng hành động",
      "Phát xít Nhật đầu hàng quân Đồng minh không điều kiện (15/8/1945)"
    ],
    "answer": 1,
    "hint": "Sự kiện 9/3/1945 mới mở ra thời kỳ tiền khởi nghĩa (cao trào kháng Nhật), chưa phải thời cơ Tổng khởi nghĩa.",
    "explain": "Khi Nhật đảo chính Pháp (3/1945), quân Nhật vẫn còn rất mạnh nên chưa chín muồi; chỉ đến khi Nhật đầu hàng Đồng minh (8/1945) thời cơ mới chín muồi."
  },
  {
    "id": 190,
    "chapter": 1,
    "stepId": "1.7",
    "q": "Thời cơ \"ngàn năm có một\" của Cách mạng Tháng Tám năm 1945 được Đảng xác định chính xác trong khoảng thời gian nào?",
    "options": [
      "Từ trước khi Nhật đầu hàng Đồng minh đến sau khi quân Đồng minh vào Đông Dương",
      "Từ sau khi quân Đồng minh vào Đông Dương đến khi Nhật rút hết",
      "Từ sau khi phát xít Nhật đầu hàng quân Đồng minh đến trước khi quân Đồng minh vào Đông Dương",
      "Kéo dài suốt từ tháng 3/1945 đến cuối năm 1946"
    ],
    "answer": 2,
    "hint": "Khoảng thời gian vàng cực ngắn vào nửa cuối tháng 8/1945.",
    "explain": "Giành chính quyền sau khi Nhật đầu hàng (15/8) và trước khi quân Đồng minh vào (đầu 9/1945) là nghệ thuật chớp thời cơ mẫu mực của Đảng."
  },
  {
    "id": 191,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Sau Cách mạng Tháng Tám năm 1945, Chủ tịch Hồ Chí Minh đã đánh giá vận mệnh đất nước ta trong tình thế nào?",
    "options": [
      "Vận mệnh dân tộc \"như ngàn cân treo sợi tóc\"",
      "Vận mệnh dân tộc \"như đèn trước gió\"",
      "Vận mệnh dân tộc \"đã hoàn toàn ổn định\"",
      "Vận mệnh dân tộc \"như cá trên thớt\""
    ],
    "answer": 0,
    "hint": "Hình ảnh kinh điển miêu tả muôn vàn khó khăn thù trong giặc ngoài cuối năm 1945.",
    "explain": "Chính quyền cách mạng non trẻ phải đối diện đồng thời giặc đói, giặc dốt và giặc ngoại xâm — thực sự ở thế \"ngàn cân treo sợi tóc\"."
  },
  {
    "id": 192,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Khó khăn nào đe dọa trực tiếp và nguy hiểm nhất đến nền độc lập của Việt Nam ngay sau Cách mạng Tháng Tám năm 1945?",
    "options": [
      "Các thế lực đế quốc và phản động tay sai bao vây, chống phá",
      "Hơn 90% dân số chưa biết chữ",
      "Hệ thống giao thông bị xuống cấp",
      "Thiếu đội ngũ công chức hành chính"
    ],
    "answer": 0,
    "hint": "Quân Tưởng ở miền Bắc, quân Anh – Pháp ở miền Nam cùng bọn Việt gian phản động.",
    "explain": "Nguy cơ lớn nhất đe dọa trực tiếp sự sống còn của chính quyền non trẻ là sự bao vây, xâm lược và chống phá của đế quốc và tay sai."
  },
  {
    "id": 193,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Sau Cách mạng Tháng Tám năm 1945, Nhà nước Việt Nam Dân chủ Cộng hòa gặp khó khăn gì lớn nhất về mặt đối ngoại?",
    "options": [
      "Chưa có quốc gia nào ủng hộ lập trường độc lập và công nhận địa vị pháp lý về mặt nhà nước của Việt Nam",
      "Quan hệ giữa Việt Nam và Liên Xô bị cắt đứt hoàn toàn",
      "Liên Hợp Quốc ra nghị quyết chống lại Việt Nam",
      "Mỹ cắt viện trợ vũ khí đang cung cấp cho Việt Nam"
    ],
    "answer": 0,
    "hint": "Mãi đến tháng 1/1950 Trung Quốc và Liên Xô mới lần lượt công nhận nước ta.",
    "explain": "Ngay sau 2/9/1945, nước ta ở trong vòng vây chủ nghĩa đế quốc, chưa có quốc gia nào trên thế giới chính thức thiết lập quan hệ ngoại giao."
  },
  {
    "id": 194,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Âm mưu thực chất của quân đội Tưởng Giới Thạch và tay sai khi kéo 20 vạn quân vào miền Bắc Việt Nam năm 1945 là gì?",
    "options": [
      "\"Diệt Cộng, cầm Hồ\", lật đổ chính quyền cách mạng non trẻ",
      "Dùng Việt Nam làm bàn đạp xâm lược Campuchia",
      "Giúp Việt Nam xây dựng lại nền kinh tế sau nạn đói",
      "Ngăn chặn thực dân Pháp quay lại miền Bắc"
    ],
    "answer": 0,
    "hint": "Kéo theo bọn tay sai Việt Quốc, Việt Cách chống phá quyết liệt chính quyền ta.",
    "explain": "Dưới danh nghĩa quân Đồng minh giải giáp quân Nhật, quân Tưởng mang dã tâm \"Diệt Cộng, cầm Hồ\", dựng chính quyền tay sai."
  },
  {
    "id": 195,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Mục đích chính của quân đội Anh khi kéo vào miền Nam Việt Nam (từ vĩ tuyến 16 trở vào) cuối năm 1945 là gì?",
    "options": [
      "Giúp thực dân Pháp quay trở lại xâm lược nước ta",
      "Trực tiếp đánh đuổi quân Pháp ra khỏi Đông Dương",
      "Bảo vệ chính quyền cách mạng Việt Nam Dân chủ Cộng hòa",
      "Giải tán chính quyền thân Nhật rồi rút quân ngay"
    ],
    "answer": 0,
    "hint": "Quân Anh thả tù binh Pháp và trang bị vũ khí cho quân Pháp nổ súng đêm 23/9/1945.",
    "explain": "Thực dân Anh đồng lõa, trực tiếp dọn đường giúp thực dân Pháp nổ súng tái xâm lược Nam Bộ."
  },
  {
    "id": 196,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Để gạt mũi nhọn tấn công của kẻ thù, Đảng ta tuyên bố \"tự giải tán\" (rút vào hoạt động bí mật) vào ngày nào và lập tổ chức công khai nào?",
    "options": [
      "Ngày 11/11/1945 – Hội Nghiên cứu Chủ nghĩa Mác ở Đông Dương",
      "Ngày 25/11/1945 – Hội Nghiên cứu Chủ nghĩa Mác – Lênin",
      "Ngày 3/2/1946 – Hội Nghiên cứu Chủ nghĩa Mác ở Đông Dương",
      "Ngày 2/9/1945 – Hội Nghiên cứu Chủ nghĩa Mác"
    ],
    "answer": 0,
    "hint": "Một sách lược cực kỳ khôn khéo trong tình thế 20 vạn quân Tưởng đang ở Hà Nội.",
    "explain": "Ngày 11/11/1945, Đảng tuyên bố tự giải tán nhưng thực chất rút vào bí mật tiếp tục lãnh đạo, giữ một bộ phận công khai mang tên Hội Nghiên cứu Chủ nghĩa Mác ở Đông Dương."
  },
  {
    "id": 197,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Trong Chỉ thị \"Kháng chiến kiến quốc\" (25/11/1945), Đảng ta đề ra nguyên tắc đấu tranh ngoại giao nào với thực dân Pháp?",
    "options": [
      "Độc lập về chính trị, nhân nhượng về kinh tế",
      "Độc lập về kinh tế, nhân nhượng về chính trị",
      "Nhân nhượng toàn bộ về chính trị và quân sự",
      "Từ chối mọi cuộc tiếp xúc ngoại giao"
    ],
    "answer": 0,
    "hint": "Thể hiện tinh thần \"dĩ bất biến, ứng vạn biến\": chủ quyền độc lập là bất khả xâm phạm.",
    "explain": "Đảng kiên quyết giữ vững nguyên tắc \"độc lập về chính trị, nhân nhượng về kinh tế\" để vừa giữ chủ quyền vừa tranh thủ hòa bình."
  },
  {
    "id": 198,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Ngày 23/9/1945, quân dân Nam Bộ đứng lên kháng chiến chống thực dân Pháp tái xâm lược với tinh thần bất khuất nào?",
    "options": [
      "Vì miền Nam \"Thành đồng Tổ quốc\"",
      "\"Quyết tử cho Tổ quốc quyết sinh\"",
      "\"Thà chết tự do còn hơn sống nô lệ\"",
      "\"Tấc đất, tấc vàng\""
    ],
    "answer": 2,
    "hint": "Tinh thần quật khởi vang dội trong lời hiệu triệu của Ủy ban Kháng chiến Nam Bộ.",
    "explain": "Đồng bào Nam Bộ nêu cao khí phách \"Thà chết tự do còn hơn sống nô lệ\", đi đầu trong cuộc kháng chiến chống thực dân Pháp."
  },
  {
    "id": 199,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Để ghi nhận tinh thần chiến đấu quả cảm của nhân dân Nam Bộ sau ngày 23/9/1945, Chủ tịch Hồ Chí Minh đã thay mặt Chính phủ phong tặng đồng bào miền Nam danh hiệu gì?",
    "options": [
      "\"Miền Nam gian khổ anh hùng\"",
      "\"Chân đồng vai sắt, đánh giỏi, bắn trúng\"",
      "\"Thành đồng Tổ quốc\"",
      "\"Miền Nam đi trước về sau\""
    ],
    "answer": 2,
    "hint": "Danh hiệu thiêng liêng trao tặng tháng 2/1946.",
    "explain": "Tháng 2/1946, Chủ tịch Hồ Chí Minh thay mặt Chính phủ tặng đồng bào Nam Bộ danh hiệu cao quý \"Thành đồng Tổ quốc\"."
  },
  {
    "id": 200,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Đảng ta đã phát động phong trào và khẩu hiệu nào để chi viện nhân lực, vật lực cho Nam Bộ kháng chiến từ sau ngày 23/9/1945?",
    "options": [
      "\"Vì miền Nam anh dũng\"",
      "\"Nam tiến\" và \"Tất cả vì miền Nam ruột thịt\"",
      "\"Thóc không thiếu một cân, quân không thiếu một người\"",
      "\"Xẻ dọc Trường Sơn đi cứu nước\""
    ],
    "answer": 1,
    "hint": "Hàng vạn thanh niên miền Bắc, miền Trung hăng hái lên đường vào Nam chiến đấu.",
    "explain": "Các đoàn quân \"Nam tiến\" cùng phong trào \"Tất cả vì miền Nam ruột thịt\" thể hiện tình đoàn kết Bắc - Nam ruột thịt."
  },
  {
    "id": 201,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Lời kêu gọi nào dưới đây của Chủ tịch Hồ Chí Minh nhằm phát động nhân dân giải quyết nạn đói sau Cách mạng Tháng Tám 1945?",
    "options": [
      "\"Tấc đất, tấc vàng\"",
      "\"Tăng gia sản xuất!\"",
      "\"Không một tấc đất bỏ hoang\"",
      "Cả ba phương án kia đều đúng"
    ],
    "answer": 3,
    "hint": "Kết hợp biện pháp cứu đói trước mắt (Hũ gạo cứu đói) và lâu dài (tăng gia sản xuất).",
    "explain": "Cả ba lời kêu gọi đều nhằm đẩy mạnh sản xuất nông nghiệp, giúp miền Bắc cơ bản đẩy lùi nạn đói ngay trong năm 1946."
  },
  {
    "id": 202,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Ý nào dưới đây KHÔNG PHẢI là biện pháp giải quyết nạn đói do Chính phủ Việt Nam Dân chủ Cộng hòa đề ra giai đoạn 1945–1946?",
    "options": [
      "Bãi bỏ thuế thân và các thứ thuế vô lý khác",
      "Thu mua lương thực số lượng lớn từ nước ngoài",
      "Thực hiện chính sách giảm tô 25%",
      "Đẩy mạnh tăng gia sản xuất, lập Hũ gạo cứu đói"
    ],
    "answer": 1,
    "hint": "Ngân khố nhà nước lúc này gần như trống rỗng và bị đế quốc bao vây.",
    "explain": "Trong điều kiện ngân khố cạn kiệt và bị bao vây, Chính phủ dựa vào sức dân (tăng gia sản xuất, giảm tô, bãi thuế thân, sẻ cơm nhường áo) chứ không thể nhập khẩu lương thực ồ ạt."
  },
  {
    "id": 203,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Nhằm khắc phục khó khăn về tài chính sau Cách mạng Tháng Tám 1945, Chính phủ và Chủ tịch Hồ Chí Minh đã phát động nhân dân tham gia phong trào nào?",
    "options": [
      "\"Ngày đồng tâm\"",
      "\"Tuần lễ vàng\"",
      "\"Tấc đất, tấc vàng\"",
      "\"Bình dân học vụ\""
    ],
    "answer": 1,
    "hint": "Nhân dân cả nước tự nguyện quyên góp được 370 kg vàng và 20 triệu đồng cho Quỹ Độc lập.",
    "explain": "\"Tuần lễ vàng\" và \"Quỹ Độc lập\" là biểu tượng sinh động của lòng yêu nước, giúp Chính phủ vượt qua khủng hoảng tài chính."
  },
  {
    "id": 204,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Chính phủ Việt Nam Dân chủ Cộng hòa đã làm gì để khẳng định chủ quyền độc lập về mặt kinh tế – tài chính?",
    "options": [
      "Phát hành đồng giấy bạc Việt Nam",
      "Tiếp tục dùng đồng tiền Đông Dương của Pháp lâu dài",
      "Chỉ sử dụng đồng tiền Quan kim của Tưởng",
      "Thu thuế theo biểu thuế thời Pháp thuộc"
    ],
    "answer": 0,
    "hint": "Quốc hội khóa I thông qua quyết định phát hành giấy bạc Việt Nam (đồng tiền Cụ Hồ) năm 1946.",
    "explain": "Việc phát hành đồng giấy bạc Việt Nam năm 1946 khẳng định quyền tự chủ về tài chính - tiền tệ của quốc gia độc lập."
  },
  {
    "id": 205,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Nhân dân cả nước tham gia bầu cử Quốc hội khóa I vào ngày 6/1/1946 theo hình thức nào?",
    "options": [
      "Giơ tay bầu trực tiếp",
      "Phổ thông đầu phiếu",
      "Đại cử tri đoàn",
      "Chỉ định từ chính quyền cũ"
    ],
    "answer": 1,
    "hint": "Mọi công dân từ 18 tuổi trở lên không phân biệt nam nữ, giàu nghèo, dân tộc, tôn giáo đều có quyền bầu cử.",
    "explain": "Cuộc Tổng tuyển cử 6/1/1946 tiến hành theo nguyên tắc phổ thông đầu phiếu, trực tiếp và bỏ phiếu kín."
  },
  {
    "id": 206,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Những sự kiện nào trong năm 1946 khẳng định chính quyền dân chủ nhân dân được củng cố vững chắc, đặt nền móng cho chế độ mới?",
    "options": [
      "Bầu cử Hội đồng nhân dân các cấp",
      "Thành lập Ủy ban hành chính các cấp",
      "Tổng tuyển cử bầu Quốc hội khóa I trong cả nước (6/1/1946)",
      "Cả ba phương án kia đều đúng"
    ],
    "answer": 3,
    "hint": "Hệ thống chính quyền được xây dựng đồng bộ từ trung ương xuống địa phương.",
    "explain": "Cả ba sự kiện trên cùng việc ban hành Hiến pháp 1946 đã hoàn chỉnh tính pháp lý của Nhà nước Việt Nam Dân chủ Cộng hòa."
  },
  {
    "id": 207,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Sau ngày bầu cử Quốc hội khóa I (1/1946), nước ta đã làm gì để xây dựng và kiện toàn chính quyền địa phương?",
    "options": [
      "Giữ nguyên hệ thống quan lại phong kiến cũ",
      "Chỉ cử phái viên trung ương xuống quản lý trực tiếp",
      "Tổ chức bầu cử Hội đồng nhân dân các cấp",
      "Giải thể hoàn toàn chính quyền cấp xã"
    ],
    "answer": 2,
    "hint": "Tạo cơ sở dân chủ vững chắc ở cấp tỉnh, huyện, xã.",
    "explain": "Ở Bắc Bộ và Trung Bộ đã tiến hành bầu cử Hội đồng nhân dân các cấp để lập ra Ủy ban hành chính hợp pháp ở địa phương."
  },
  {
    "id": 208,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Phiên họp đầu tiên của Quốc hội khóa I nước Việt Nam Dân chủ Cộng hòa (2/3/1946) đã diễn ra tại địa điểm nào?",
    "options": [
      "Nhà hát Lớn Hà Nội",
      "Phủ Chủ tịch",
      "Đình Tân Trào (Tuyên Quang)",
      "Quảng trường Ba Đình"
    ],
    "answer": 0,
    "hint": "Công trình kiến trúc lịch sử tại trung tâm Thủ đô Hà Nội.",
    "explain": "Ngày 2/3/1946, Quốc hội khóa I họp phiên đầu tiên tại Nhà hát Lớn Hà Nội, lập ra Chính phủ liên hiệp kháng chiến do Hồ Chí Minh đứng đầu."
  },
  {
    "id": 209,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Chính phủ Việt Nam Dân chủ Cộng hòa đã thực hiện sách lược nhân nhượng có nguyên tắc nào với quân đội và tay sai của Tưởng (9/1945–2/1946)?",
    "options": [
      "Đồng ý bổ sung thêm 70 đại biểu Quốc hội không qua bầu cử cho các tổ chức tay sai của Tưởng",
      "Mở rộng Chính phủ liên hiệp, dành một số ghế Bộ trưởng cho lực lượng này",
      "Chấp nhận tiêu tiền Trung Quốc và cung cấp một phần lương thực cho 20 vạn quân Tưởng",
      "Cả ba phương án kia đều đúng"
    ],
    "answer": 3,
    "hint": "Nhằm vô hiệu hóa âm mưu khiêu khích của Tưởng để tập trung đánh Pháp ở miền Nam.",
    "explain": "Cả ba biện pháp trên thể hiện sự khôn khéo của Đảng: nhân nhượng cục bộ nhưng vẫn giữ vững quyền lãnh đạo cốt lõi của cách mạng."
  },
  {
    "id": 210,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Hiệp ước Hoa – Pháp (28/2/1946) thỏa thuận cho quân Pháp ra miền Bắc thay thế quân Tưởng được ký kết tại đâu?",
    "options": [
      "Paris",
      "Trùng Khánh",
      "Hương Cảng",
      "Ma Cao"
    ],
    "answer": 1,
    "hint": "Thủ đô thời chiến của Chính phủ Trung Hoa Dân quốc lúc bấy giờ.",
    "explain": "Hiệp ước Hoa – Pháp ký tại Trùng Khánh (Trung Quốc) đặt Việt Nam trước tình thế bắt buộc phải chuyển sang sách lược hòa với Pháp để đuổi Tưởng."
  },
  {
    "id": 211,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Sự kiện nào mở đầu cho giai đoạn hòa hoãn tạm thời giữa Chính phủ Việt Nam và thực dân Pháp năm 1946?",
    "options": [
      "Hồ Chí Minh dự Hội nghị Phông-ten-nơ-blô",
      "Chủ tịch Hồ Chí Minh sang thăm nước Pháp",
      "Việt Nam và Pháp ký kết Hiệp định Sơ bộ (6/3/1946)",
      "Thực dân Pháp rút hết quân khỏi Nam Bộ"
    ],
    "answer": 2,
    "hint": "Văn kiện ngoại giao đầu tiên buộc Pháp công nhận Việt Nam là một quốc gia tự do.",
    "explain": "Hiệp định Sơ bộ (6/3/1946) mở đầu giai đoạn hòa hoãn Việt – Pháp, giúp ta loại bỏ nhanh chóng 20 vạn quân Tưởng."
  },
  {
    "id": 212,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Nguyên nhân chủ yếu nào làm cho Hội nghị đàm phán Phông-ten-nơ-blô (Fontainebleau, Pháp) năm 1946 không đạt được kết quả?",
    "options": [
      "Do lập trường hiếu chiến và dã tâm xâm lược nước ta của thực dân Pháp",
      "Do thời gian đàm phán quá ngắn",
      "Do phái đoàn ta không chuẩn bị nội dung",
      "Do nhân dân Pháp không ủng hộ hòa bình"
    ],
    "answer": 0,
    "hint": "Thực dân Pháp ngoan cố muốn tách Nam Bộ ra khỏi nước Việt Nam.",
    "explain": "Hội nghị Phông-ten-nơ-blô thất bại do dã tâm tái chiếm thuộc địa của giới thực dân phản động Pháp."
  },
  {
    "id": 213,
    "chapter": 2,
    "stepId": "2.1",
    "q": "Khi ký bản Tạm ước Việt – Pháp (14/9/1946), Chính phủ Việt Nam Dân chủ Cộng hòa đồng ý nhân nhượng thêm cho Pháp quyền lợi trên lĩnh vực nào?",
    "options": [
      "Một số quyền lợi về chính trị và quân sự",
      "Một số quyền lợi về kinh tế và văn hóa",
      "Trao trả quyền kiểm soát Thủ đô Hà Nội cho Pháp",
      "Chấp nhận tách Nam Bộ thành nước riêng"
    ],
    "answer": 1,
    "hint": "Giữ nguyên nguyên tắc không nhân nhượng độc lập chính trị.",
    "explain": "Tạm ước 14/9/1946 chỉ nhân nhượng thêm một số quyền lợi về kinh tế và văn hóa để kéo dài thêm 3 tháng quý giá chuẩn bị kháng chiến."
  },
  {
    "id": 214,
    "chapter": 2,
    "stepId": "2.2",
    "q": "Điền từ còn thiếu trong \"Lời kêu gọi toàn quốc kháng chiến\" (19/12/1946): \"Chúng ta muốn hòa bình, chúng ta phải nhân nhượng. Nhưng chúng ta càng ..., thực dân Pháp càng ..., vì chúng quyết tâm ... một lần nữa!\"",
    "options": [
      "nhân nhượng / lấn tới / cướp nước ta",
      "nhân nhượng / sấn tới / chiếm nước ta",
      "nhẫn nhịn / lấn tới / chiếm nước ta",
      "nhẫn nhịn / sấn tới / cướp nước ta"
    ],
    "answer": 0,
    "hint": "Câu văn bất hủ vạch trần bộ mặt xâm lược của thực dân Pháp.",
    "explain": "Nguyên văn của Chủ tịch Hồ Chí Minh: \"Nhưng chúng ta càng nhân nhượng, thực dân Pháp càng lấn tới, vì chúng quyết tâm cướp nước ta một lần nữa!\"."
  },
  {
    "id": 215,
    "chapter": 2,
    "stepId": "2.2",
    "q": "\"Quyết tử cho Tổ quốc quyết sinh\" là lời khen ngợi bất hủ của Chủ tịch Hồ Chí Minh dành cho đơn vị nào trong cuộc chiến đấu bảo vệ Hà Nội (12/1946 – 2/1947)?",
    "options": [
      "Trung đoàn Thủ đô",
      "Đại đoàn 308",
      "Đội Cứu quốc quân",
      "Đội Du kích Bắc Sơn"
    ],
    "answer": 0,
    "hint": "Đơn vị đã kìm chân địch suốt 60 ngày đêm trong lòng Thủ đô rồi rút qua sông Hồng an toàn.",
    "explain": "Trung đoàn Thủ đô đã hoàn thành xuất sắc nhiệm vụ giam chân địch để cơ quan trung ương rút lên chiến khu Việt Bắc an toàn."
  },
  {
    "id": 216,
    "chapter": 2,
    "stepId": "2.2",
    "q": "Từ sau thất bại ở chiến dịch Việt Bắc Thu – Đông 1947, thực dân Pháp chuyển sang đánh lâu dài và tăng cường chính sách nào?",
    "options": [
      "Dùng người Việt đánh người Việt, lấy chiến tranh nuôi chiến tranh",
      "Rút toàn bộ quân viễn chinh về nước",
      "Tấn công lần thứ hai lên Việt Bắc ngay năm 1948",
      "Chấm dứt mọi hoạt động bình định ở đồng bằng"
    ],
    "answer": 0,
    "hint": "Nhằm khắc phục khó khăn về ngân sách và quân số viễn chinh Pháp.",
    "explain": "Sau khi \"đánh nhanh thắng nhanh\" phá sản năm 1947, Pháp đẩy mạnh lập chính quyền bù nhìn, \"dùng người Việt đánh người Việt, lấy chiến tranh nuôi chiến tranh\"."
  },
  {
    "id": 217,
    "chapter": 2,
    "stepId": "2.2",
    "q": "Điểm tương đồng cơ bản về mục tiêu quân sự khi quân dân ta mở các chiến dịch lớn trong kháng chiến chống thực dân Pháp (1945–1954) là gì?",
    "options": [
      "Đều nhằm mở rộng căn cứ địa Việt Bắc",
      "Đều nhằm giành quyền kiểm soát trực tiếp Sài Gòn",
      "Đều nhằm giải phóng đường biên giới Việt – Lào",
      "Tiêu diệt một bộ phận quan trọng sinh lực địch"
    ],
    "answer": 3,
    "hint": "Đây là mục tiêu xuyên suốt giúp làm thay đổi tương quan lực lượng có lợi cho ta.",
    "explain": "Mọi chiến dịch lớn (Biên giới 1950, Hòa Bình, Tây Bắc, Điện Biên Phủ 1954...) đều đặt mục tiêu hàng đầu là tiêu diệt một bộ phận quan trọng sinh lực địch."
  },
  {
    "id": 218,
    "chapter": 2,
    "stepId": "2.3",
    "q": "Đại hội đại biểu toàn quốc lần thứ II của Đảng (2/1951) quyết định đưa Đảng ra hoạt động công khai ở Việt Nam với tên gọi mới là gì?",
    "options": [
      "Đảng Cộng sản Việt Nam",
      "Đảng Cộng sản Đông Dương",
      "Đảng Lao động Việt Nam",
      "Đông Dương Cộng sản Đảng"
    ],
    "answer": 2,
    "hint": "Tên gọi gắn liền với hai cuộc kháng chiến chống Pháp (1951–1954) và chống Mỹ (1954–1975).",
    "explain": "Đại hội II (2/1951) tách Đảng thành 3 Đảng riêng ở 3 nước Đông Dương; ở Việt Nam lấy tên là Đảng Lao động Việt Nam (đến ĐH IV năm 1976 đổi lại thành ĐCSVN)."
  },
  {
    "id": 219,
    "chapter": 2,
    "stepId": "2.3",
    "q": "Từ cuối năm 1950, vì sao Đảng Cộng sản Đông Dương quyết định tạm thời ngừng phát triển Đảng để củng cố tổ chức?",
    "options": [
      "Vì ở nhiều nơi việc phát triển Đảng quá nhanh dẫn đến mắc sai lầm về tiêu chuẩn đảng viên",
      "Vì Đảng muốn giải thể các chi bộ cơ sở",
      "Vì không còn quần chúng ưu tú xin vào Đảng",
      "Vì chiến tranh đã hoàn toàn kết thúc"
    ],
    "answer": 0,
    "hint": "Nhằm bảo đảm chất lượng, sự trong sạch và vững mạnh của đội ngũ đảng viên.",
    "explain": "Cuối năm 1950, Đảng chủ trương tạm ngừng kết nạp để củng cố, giáo dục và nâng cao chất lượng đảng viên đáp ứng yêu cầu mới của kháng chiến."
  },
  {
    "id": 220,
    "chapter": 2,
    "stepId": "2.3",
    "q": "Chính cương Đảng Lao động Việt Nam (Đại hội II, 2/1951) xác định động lực của cách mạng Việt Nam gồm 4 giai tầng nào?",
    "options": [
      "Công nhân, nông dân, tiểu tư sản và tư sản mại bản",
      "Địa chủ, nông dân, công nhân và tư sản dân tộc",
      "Công nhân, nông dân, tiểu tư sản và tư sản dân tộc",
      "Địa chủ, nông dân, tư sản dân tộc và tư sản mại bản"
    ],
    "answer": 2,
    "hint": "Trong đó nền tảng là công nhân, nông dân và lao động trí óc.",
    "explain": "Chính cương 1951 xác định 4 giai tầng là động lực cách mạng gồm: công nhân, nông dân, tiểu tư sản và tư sản dân tộc."
  },
  {
    "id": 221,
    "chapter": 2,
    "stepId": "2.3",
    "q": "Mục tiêu chủ yếu của thực dân Pháp khi triển khai kế hoạch Đờ Lát đờ Tát-xi-nhi (từ cuối năm 1950) là gì?",
    "options": [
      "Rút quân dần khỏi miền Bắc Việt Nam",
      "Đàm phán hòa bình ngay với Chính phủ Hồ Chí Minh",
      "Nhanh chóng kết thúc chiến tranh ở Đông Dương",
      "Trao trả độc lập hoàn toàn cho 3 nước Đông Dương"
    ],
    "answer": 2,
    "hint": "Kế hoạch gồm 4 điểm: xây lực lượng cơ động, phòng tuyến boong-ke, tổng động viên quân ngụy và đánh phá hậu phương ta.",
    "explain": "Sau thất bại Biên giới 1950, Pháp dựa vào viện trợ Mỹ đề ra kế hoạch Đờ Lát đờ Tát-xi-nhi nhằm giành lại thế chủ động và nhanh chóng kết thúc chiến tranh."
  },
  {
    "id": 222,
    "chapter": 2,
    "stepId": "2.3",
    "q": "Kế hoạch Đờ Lát đờ Tát-xi-nhi (cuối 1950 – 1951) của thực dân Pháp đã làm cho cuộc kháng chiến của ta gặp nhiều khó khăn nhất ở khu vực nào?",
    "options": [
      "Vùng tự do",
      "Căn cứ địa Việt Bắc",
      "Vùng sau lưng địch",
      "Liên khu V và Nam Bộ"
    ],
    "answer": 2,
    "hint": "Pháp lập vành đai trắng, càn quét dữ dội nhằm bình định vùng tạm bị chiếm đồng bằng Bắc Bộ.",
    "explain": "Kế hoạch này gây nhiều khó khăn cho cơ sở cách mạng và chiến tranh du kích ở vùng sau lưng địch (vùng tạm bị chiếm)."
  },
  {
    "id": 223,
    "chapter": 2,
    "stepId": "2.4",
    "q": "Điểm mấu chốt của Kế hoạch quân sự Nava năm 1953 do Pháp – Mỹ vạch ra là gì?",
    "options": [
      "Tập trung binh lực lớn xây dựng đội quân cơ động chiến lược mạnh",
      "Dàn đều lực lượng khắp mọi tỉnh thành Việt Nam",
      "Chỉ phòng ngự bị động ở đồng bằng Nam Bộ",
      "Chỉ sử dụng không quân mà không dùng bộ binh"
    ],
    "answer": 0,
    "hint": "Nhưng quân ta đã chủ động tiến công trên nhiều hướng khiến Nava buộc phải phân tán lực lượng thành 5 nơi.",
    "explain": "Tập trung binh lực là điểm mấu chốt của kế hoạch Nava; ta đã đánh trúng tử huyệt này bằng các đòn tiến công chiến lược Đông – Xuân 1953–1954."
  },
  {
    "id": 224,
    "chapter": 2,
    "stepId": "2.4",
    "q": "Âm mưu quân sự cốt lõi của Pháp – Mỹ khi xây dựng tập đoàn cứ điểm Điện Biên Phủ (1953–1954) là gì?",
    "options": [
      "Chỉ để bảo vệ thị trấn Điện Biên Phủ",
      "Thu hút và tiêu diệt bộ đội chủ lực của Việt Nam",
      "Làm bàn đạp rút quân về nước",
      "Chặn hoàn toàn đường biển ở vịnh Bắc Bộ"
    ],
    "answer": 1,
    "hint": "Pháp – Mỹ gọi Điện Biên Phủ là \"cái bẫy khổng lồ\" hay \"con nhím bất khả xâm phạm\".",
    "explain": "Pháp – Mỹ xây dựng Điện Biên Phủ nhằm thách thức, thu hút và nghiền nát các đại đoàn chủ lực của ta nhưng kết cục lại bị ta tiêu diệt hoàn toàn."
  },
  {
    "id": 225,
    "chapter": 2,
    "stepId": "2.4",
    "q": "Chiến thắng nào trong cuộc kháng chiến chống thực dân Pháp (1945–1954) có ý nghĩa quyết định làm xoay chuyển hoàn toàn cục diện chiến tranh Đông Dương?",
    "options": [
      "Chiến dịch Điện Biên Phủ (1954)",
      "Chiến dịch Việt Bắc Thu – Đông (1947)",
      "Chiến dịch Hòa Bình (1951–1952)",
      "Chiến dịch Biên giới Thu – Đông (1950)"
    ],
    "answer": 0,
    "hint": "Trực tiếp đưa đến việc ký kết Hiệp định Giơnevơ chấm dứt chiến tranh.",
    "explain": "Chiến thắng Điện Biên Phủ (7/5/1954) giáng đòn quyết định làm sụp đổ ý chí xâm lược của thực dân Pháp, xoay chuyển cục diện Đông Dương."
  },
  {
    "id": 226,
    "chapter": 2,
    "stepId": "2.4",
    "q": "Điểm chung nổi bật về hoạt động quân sự của quân dân Việt Nam trong các chiến dịch Việt Bắc 1947, Biên giới 1950 và Điện Biên Phủ 1954 là có sự kết hợp giữa yếu tố nào?",
    "options": [
      "Chiến trường chính và vùng sau lưng địch",
      "Chỉ đánh công kiên quy mô lớn",
      "Chỉ đánh phòng ngự tại đô thị",
      "Chỉ chiến đấu bằng lực lượng không quân"
    ],
    "answer": 0,
    "hint": "Sự phối hợp chặt chẽ giữa bộ đội chủ lực ở mặt trận chính với chiến tranh du kích ở vùng địch hậu.",
    "explain": "Kết hợp chiến trường chính với vùng sau lưng địch giúp phân tán, căng mỏng và tiêu hao lực lượng thực dân Pháp."
  },
  {
    "id": 227,
    "chapter": 2,
    "stepId": "2.4",
    "q": "Theo Hiệp định Giơnevơ (21/7/1954) về Đông Dương, Việt Nam sẽ thống nhất đất nước bằng con đường nào?",
    "options": [
      "Thỏa thuận sáp nhập hành chính giữa hai miền mà không cần bầu cử",
      "Tổng tuyển cử tự do trong cả nước dưới sự giám sát của một Ủy ban quốc tế",
      "Trưng cầu ý kiến riêng ở vùng đồng bằng Bắc Bộ",
      "Giao quyền quyết định cho thực dân Pháp"
    ],
    "answer": 1,
    "hint": "Dự kiến tổ chức vào tháng 7/1956.",
    "explain": "Hiệp định Giơnevơ quy định thống nhất Việt Nam bằng cuộc tổng tuyển cử tự do trong cả nước vào tháng 7/1956 dưới giám sát quốc tế."
  },
  {
    "id": 228,
    "chapter": 2,
    "stepId": "2.4",
    "q": "Đặc điểm lớn nhất và bao trùm nhất của cách mạng Việt Nam ngay sau tháng 7/1954 là gì?",
    "options": [
      "Cả nước đã hoàn toàn thống nhất và hòa bình",
      "Đất nước bị chia cắt tạm thời thành hai miền với hai chế độ chính trị – xã hội khác nhau",
      "Thực dân Pháp tiếp tục cai trị cả hai miền Nam – Bắc",
      "Cả hai miền đều tiến thẳng lên chủ nghĩa xã hội"
    ],
    "answer": 1,
    "hint": "Đặc điểm này đòi hỏi Đảng phải đề ra đường lối tiến hành đồng thời hai chiến lược cách mạng.",
    "explain": "Sau Hiệp định Giơnevơ, nước ta tạm thời bị chia cắt ở vĩ tuyến 17 với hai chế độ chính trị khác nhau — đặc điểm chưa từng có tiền lệ."
  },
  {
    "id": 229,
    "chapter": 2,
    "stepId": "2.6",
    "q": "Ngày 15/2/1961, các lực lượng vũ trang cách mạng ở miền Nam được thống nhất với tên gọi mới là gì?",
    "options": [
      "Đội Giải phóng miền Nam Việt Nam",
      "Hội Giải phóng miền Nam Việt Nam",
      "Quân Giải phóng miền Nam Việt Nam",
      "Cục Giải phóng miền Nam Việt Nam"
    ],
    "answer": 2,
    "hint": "Lực lượng vũ trang trực thuộc Mặt trận Dân tộc giải phóng miền Nam Việt Nam.",
    "explain": "Ngày 15/2/1961, Quân Giải phóng miền Nam Việt Nam chính thức thành lập, đánh dấu bước trưởng thành vượt bậc về lực lượng vũ trang miền Nam."
  },
  {
    "id": 230,
    "chapter": 2,
    "stepId": "2.6",
    "q": "Một trong những kết quả chiến lược quan trọng nhất miền Bắc đạt được sau 10 năm xây dựng (1954–1964) là gì?",
    "options": [
      "Trở thành hậu phương vững chắc, đủ sức cung cấp nhân lực, tài lực, vật lực cho tiền tuyến miền Nam",
      "Trở thành nước xuất khẩu gạo lớn nhất thế giới",
      "Xây dựng hoàn chỉnh nền công nghiệp hiện đại hóa toàn phần",
      "Hoàn thành xong thời kỳ quá độ lên chủ nghĩa cộng sản"
    ],
    "answer": 0,
    "hint": "Minh chứng cho vai trò \"quyết định nhất\" của miền Bắc XHCN.",
    "explain": "Sau 10 năm khôi phục và phát triển kinh tế – xã hội, miền Bắc trở thành căn cứ địa, hậu phương lớn vững chắc của cả nước."
  },
  {
    "id": 231,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Khẩu hiệu \"Thóc không thiếu một cân, quân không thiếu một người\" trong kháng chiến chống Mỹ dùng để chỉ điều gì?",
    "options": [
      "Sự chi viện nhiệt tình, hết lòng của hậu phương miền Bắc cho tiền tuyến miền Nam",
      "Chính sách tự cung tự cấp khép kín của nông thôn miền Bắc",
      "Chương trình xuất khẩu nông sản sang châu Âu",
      "Kế hoạch phát triển công nghiệp nặng tại miền Bắc"
    ],
    "answer": 0,
    "hint": "Thể hiện tinh thần \"Tất cả vì miền Nam ruột thịt\" của quân dân miền Bắc.",
    "explain": "Hậu phương miền Bắc vượt qua bom đạn chiến tranh phá hoại, bảo đảm chi viện liên tục sức người, sức của cho miền Nam đánh thắng Mỹ."
  },
  {
    "id": 232,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Cuộc Tổng tiến công và nổi dậy Tết Mậu Thân năm 1968 có điểm khác biệt nổi bật nhất nào so với các cuộc tiến công trước đó của quân ta?",
    "options": [
      "Là cuộc tiến công có quy mô lớn đồng loạt trên toàn miền Nam mà hướng trọng tâm là các đô thị",
      "Chỉ diễn ra riêng lẻ tại một vài vùng rừng núi Tây Nguyên",
      "Chỉ sử dụng đấu tranh chính trị mà không có lực lượng vũ trang",
      "Chỉ nhằm đánh vào các căn cứ của thực dân Pháp"
    ],
    "answer": 0,
    "hint": "Đánh thẳng vào hầu hết các thành phố, thị xã kể cả Đại sứ quán Mỹ tại Sài Gòn.",
    "explain": "Tết Mậu Thân 1968 đưa chiến tranh vào tận hang ổ đô thị của Mỹ – ngụy, tạo cú sốc chiến lược làm lung lay tận gốc ý chí xâm lược của Mỹ."
  },
  {
    "id": 233,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Thắng lợi chiến lược to lớn mà Việt Nam đạt được từ Cuộc Tổng tiến công và nổi dậy Tết Mậu Thân năm 1968 là gì?",
    "options": [
      "Thúc đẩy phong trào phản đối chiến tranh Việt Nam bùng nổ mạnh mẽ ngay tại nước Mỹ",
      "Buộc Mỹ phải chấp nhận ngồi vào bàn đàm phán Pari để chấm dứt chiến tranh",
      "Buộc Mỹ phải tuyên bố ngừng ném bom đánh phá miền Bắc",
      "Cả ba phương án kia đều đúng"
    ],
    "answer": 3,
    "hint": "Tết Mậu Thân 1968 mở ra cục diện \"vừa đánh, vừa đàm\" có lợi cho ta.",
    "explain": "Cả ba kết quả trên đều là thắng lợi chiến lược có ý nghĩa bước ngoặt từ cuộc Tổng tiến công và nổi dậy Tết Mậu Thân 1968."
  },
  {
    "id": 234,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Điểm giống nhau căn bản giữa chiến lược \"Chiến tranh đặc biệt\" (1961–1965) với \"Việt Nam hóa chiến tranh\" (1969–1973) là gì?",
    "options": [
      "Đều sử dụng quân viễn chinh Mỹ làm lực lượng xung kích chủ yếu",
      "Quân đội Việt Nam Cộng hòa (quân đội Sài Gòn) giữ vai trò là lực lượng chủ lực",
      "Mỹ cắt bỏ hoàn toàn viện trợ quân sự và cố vấn cho chính quyền Sài Gòn",
      "Chỉ tiến hành chiến tranh ở vùng đồng bằng Bắc Bộ"
    ],
    "answer": 1,
    "hint": "Đều dựa vào công thức \"quân đội tay sai + vũ khí, đô la và cố vấn Mỹ\".",
    "explain": "Cả hai chiến lược đều dùng quân đội Sài Gòn làm lực lượng chủ lực trên chiến trường nhằm giảm thương vong cho lính Mỹ."
  },
  {
    "id": 235,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Tính chất thâm độc, xảo quyệt của chiến lược \"Việt Nam hóa chiến tranh\" (1969–1973) thể hiện rõ nhất ở điểm nào?",
    "options": [
      "Mỹ lợi dụng bất đồng trong phe XHCN để thực hiện ngoại giao chia rẽ, cô lập cách mạng Việt Nam",
      "Quân Mỹ rút dần nhưng quân đội Sài Gòn tăng mạnh nhờ viện trợ ồ ạt vũ khí hiện đại của Mỹ",
      "Thực hiện âm mưu \"dùng người Đông Dương đánh người Đông Dương\", mở rộng chiến tranh sang Lào, Campuchia",
      "Cả ba phương án kia đều đúng"
    ],
    "answer": 3,
    "hint": "Gắn liền với học thuyết Nixon thời kỳ 1969–1973.",
    "explain": "Cả ba thủ đoạn trên thể hiện bản chất cực kỳ thâm độc của chiến lược \"Việt Nam hóa chiến tranh\"."
  },
  {
    "id": 236,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Để đánh bại chiến lược \"Việt Nam hóa chiến tranh\" của Mỹ, Hội nghị Trung ương 18 khóa III (1/1970) đã chủ trương lấy địa bàn nào làm hướng tiến công chính?",
    "options": [
      "Lấy nông thôn làm hướng tiến công chính",
      "Lấy đô thị làm hướng tiến công chính duy nhất",
      "Chỉ phòng ngự ở vùng rừng núi biên giới",
      "Tạm ngừng tiến công quân sự để chờ kết quả ngoại giao"
    ],
    "answer": 0,
    "hint": "Nhằm đập tan kế hoạch \"bình định nông thôn\" của Mỹ – ngụy.",
    "explain": "HNTW 18 (1/1970) chủ trương lấy nông thôn làm hướng tiến công chính, kết hợp đánh bại chương trình \"bình định\" của địch."
  },
  {
    "id": 237,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Cuộc Tiến công chiến lược năm 1972 của quân dân ta trên chiến trường miền Nam có ý nghĩa lịch sử quan trọng nào?",
    "options": [
      "Đánh dấu sự sụp đổ căn bản của chiến lược \"Việt Nam hóa chiến tranh\", buộc Mỹ phải \"Mỹ hóa\" trở lại",
      "Giải phóng hoàn toàn Thủ đô Sài Gòn năm 1972",
      "Làm tan rã hoàn toàn chính quyền Sài Gòn ngay trong năm 1972",
      "Chấm dứt hoàn toàn mọi cuộc ném bom ở miền Bắc"
    ],
    "answer": 0,
    "hint": "Ta mở 3 hướng tiến công lớn tại Quảng Trị, Tây Nguyên và Đông Nam Bộ.",
    "explain": "Tiến công chiến lược 1972 giáng đòn chí mạng vào quân chủ lực Sài Gòn, làm phá sản căn bản \"Việt Nam hóa chiến tranh\"."
  },
  {
    "id": 238,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Đáp án nào sau đây KHÔNG PHẢI là ý nghĩa thắng lợi của Cuộc Tiến công chiến lược Xuân – Hè năm 1972?",
    "options": [
      "Buộc Mỹ ngừng ngay cuộc ném bom đánh phá miền Bắc 12 ngày đêm bằng B-52",
      "Mở ra bước ngoặt quan trọng cho cuộc kháng chiến chống Mỹ",
      "Giáng đòn mạnh mẽ vào quân ngụy và quốc sách \"bình định\"",
      "Buộc Mỹ phải \"Mỹ hóa\" trở lại chiến tranh xâm lược, thừa nhận sự thất bại của \"Việt Nam hóa chiến tranh\""
    ],
    "answer": 0,
    "hint": "Chiến thắng đánh bại cuộc ném bom 12 ngày đêm bằng B-52 là trận \"Hà Nội – Điện Biên Phủ trên không\" tháng 12/1972.",
    "explain": "Đánh bại B-52 trong 12 ngày đêm là chiến công của quân dân miền Bắc tháng 12/1972, diễn ra sau cuộc Tiến công chiến lược Xuân – Hè 1972."
  },
  {
    "id": 239,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Nội dung nào của Hiệp định Pari (27/1/1973) có ý nghĩa trực tiếp lớn nhất tạo thời cơ tiến lên giải phóng hoàn toàn miền Nam?",
    "options": [
      "Mỹ rút hết quân viễn chinh Mỹ và quân chư hầu về nước, tạo điều kiện để ta đánh cho \"ngụy nhào\"",
      "Thành lập ngay chính phủ liên hiệp ở miền Bắc",
      "Chấm dứt mọi viện trợ kinh tế từ các nước XHCN",
      "Giữ nguyên hiện trạng chia cắt hai miền vĩnh viễn"
    ],
    "answer": 0,
    "hint": "Hoàn thành xuất sắc mục tiêu chiến lược \"đánh cho Mỹ cút\".",
    "explain": "Việc Mỹ phải rút sạch quân viễn chinh về nước làm thay đổi hẳn so sánh lực lượng trên chiến trường, tạo thời cơ vàng giải phóng miền Nam năm 1975."
  },
  {
    "id": 240,
    "chapter": 2,
    "stepId": "2.7",
    "q": "Chiến thắng Tây Nguyên (3/1975) mở màn cuộc Tổng tiến công mùa Xuân 1975 có ý nghĩa chiến lược như thế nào?",
    "options": [
      "Giải phóng hoàn toàn thành phố Sài Gòn",
      "Chuyển cuộc kháng chiến chống Mỹ sang giai đoạn mới: Tiến hành Tổng tiến công chiến lược trên toàn miền Nam",
      "Buộc Mỹ ký Hiệp định Pari",
      "Làm tan rã hoàn toàn lực lượng hải quân Mỹ"
    ],
    "answer": 1,
    "hint": "Bắt đầu từ trận then chốt Buôn Ma Thuột (10/3/1975) làm địch rối loạn chiến lược.",
    "explain": "Chiến thắng Tây Nguyên (3/1975) tạo bước ngoặt quyết định, chuyển cuộc tiến công chiến lược thành Tổng tiến công chiến lược giải phóng toàn miền Nam."
  },
  {
    "id": 241,
    "chapter": 3,
    "stepId": "3.1",
    "q": "Hoàn cảnh lịch sử cơ bản, bao trùm nhất của nước Việt Nam ngay sau Đại thắng mùa Xuân năm 1975 là gì?",
    "options": [
      "Đất nước vẫn còn bị chia cắt làm hai miền",
      "Đất nước hoàn toàn độc lập, thống nhất, cả nước quá độ đi lên chủ nghĩa xã hội",
      "Đất nước đã trở thành nước công nghiệp phát triển",
      "Đất nước ngay lập tức gia nhập tổ chức ASEAN và WTO"
    ],
    "answer": 1,
    "hint": "Mở ra kỷ nguyên mới của dân tộc sau 30 năm chiến tranh giải phóng.",
    "explain": "Sau 30/4/1975, đất nước ta bước vào thời kỳ hoàn toàn độc lập, thống nhất, cả nước cùng đi lên CNXH với nhiều thuận lợi cơ bản nhưng cũng đầy khó khăn."
  },
  {
    "id": 242,
    "chapter": 3,
    "stepId": "3.1",
    "q": "Đại hội IV của Đảng (12/1976) đã khái quát những đặc điểm lớn nào của cách mạng Việt Nam trong giai đoạn mới?",
    "options": [
      "Từ một xã hội phổ biến là sản xuất nhỏ tiến thẳng lên CNXH, bỏ qua giai đoạn phát triển TBCN",
      "Tổ quốc hòa bình, độc lập, thống nhất tiến lên CNXH với nhiều thuận lợi rất lớn song cũng còn nhiều khó khăn",
      "Hoàn cảnh quốc tế thuận lợi song cuộc đấu tranh \"ai thắng ai\" trên thế giới còn gay go, quyết liệt",
      "Cả ba phương án kia đều đúng"
    ],
    "answer": 3,
    "hint": "Trong đó đặc điểm thứ nhất (từ sản xuất nhỏ tiến thẳng lên CNXH) là đặc điểm lớn nhất quy định nội dung, bước đi.",
    "explain": "Đại hội IV (1976) chỉ rõ cả 3 đặc điểm lớn nói trên làm cơ sở vạch ra đường lối cách mạng XHCN trên cả nước."
  },
  {
    "id": 243,
    "chapter": 3,
    "stepId": "3.1",
    "q": "Cuộc chiến tranh bảo vệ biên giới phía Bắc của quân dân Việt Nam bùng nổ trên toàn tuyến biên giới vào ngày nào?",
    "options": [
      "Ngày 17/2/1979",
      "Ngày 18/2/1978",
      "Ngày 19/2/1978",
      "Ngày 5/3/1979"
    ],
    "answer": 0,
    "hint": "Diễn ra vào tháng 2/1979 tại 6 tỉnh biên giới phía Bắc.",
    "explain": "Sáng ngày 17/2/1979, cuộc chiến tranh bảo vệ biên giới phía Bắc bùng nổ; quân dân ta đã anh dũng chiến đấu bảo vệ vững chắc chủ quyền Tổ quốc."
  },
  {
    "id": 244,
    "chapter": 3,
    "stepId": "3.1",
    "q": "Thắng lợi của quân dân ta trong chiến tranh bảo vệ biên giới Tây Nam (1977–1979) còn mang ý nghĩa quốc tế cao cả nào?",
    "options": [
      "Giúp nhân dân Campuchia lật đổ chế độ diệt chủng Pol Pot, hồi sinh đất nước (7/1/1979)",
      "Ký kết Hiệp định thương mại tự do đầu tiên với châu Âu",
      "Chấm dứt hoàn toàn lệnh cấm vận của Mỹ ngay năm 1979",
      "Mở rộng biên giới hành chính sang nước khác"
    ],
    "answer": 0,
    "hint": "Việt Nam vừa thực hiện quyền tự vệ chính đáng vừa làm nghĩa vụ quốc tế trong sáng.",
    "explain": "Quân tình nguyện Việt Nam sát cánh cùng lực lượng cách mạng Campuchia cứu nhân dân Campuchia thoát khỏi họa diệt chủng Pol Pot."
  },
  {
    "id": 245,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Chủ trương, nhận định nào sau đây là hạn chế mang tính chủ quan, nóng vội của Đại hội IV (12/1976)?",
    "options": [
      "Xác định quá độ lên CNXH là quá trình lâu dài, phức tạp",
      "Đổi tên Đảng thành Đảng Cộng sản Việt Nam",
      "Dự kiến hoàn thành về cơ bản đưa nền kinh tế nước ta từ sản xuất nhỏ lên sản xuất lớn XHCN trong khoảng 20 năm",
      "Chủ trương hoàn thành thống nhất đất nước về mặt nhà nước"
    ],
    "answer": 2,
    "hint": "Đặt ra chỉ tiêu tốc độ quá cao vượt xa điều kiện thực tế sau chiến tranh.",
    "explain": "Dự kiến hoàn thành quá trình lên sản xuất lớn XHCN trong khoảng 20 năm phản ánh tư tưởng chủ quan, nóng vội, chưa lường hết khó khăn."
  },
  {
    "id": 246,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Hội nghị Trung ương 6 khóa IV (8/1979) — được coi là \"bước đột phá đầu tiên\" về đổi mới tư duy kinh tế — nổi bật với tư tưởng chỉ đạo nào?",
    "options": [
      "\"Làm cho sản xuất phát triển công nghiệp nặng\"",
      "\"Làm cho sản xuất bung ra\"",
      "\"Thắt chặt cơ chế tem phiếu\"",
      "\"Xóa bỏ hoàn toàn kinh tế hộ gia đình\""
    ],
    "answer": 1,
    "hint": "Khắc phục những khuyết điểm, tháo gỡ trói buộc để giải phóng sức sản xuất.",
    "explain": "HNTW 6 khóa IV (8/1979) với tư tưởng \"làm cho sản xuất bung ra\" đã mở đầu quá trình tìm tòi đổi mới tư duy kinh tế của Đảng."
  },
  {
    "id": 247,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Chủ trương cho xã viên hợp tác xã nông nghiệp được hưởng và tự do mua bán phần sản phẩm thu hoạch vượt mức khoán được đề ra lần đầu ở văn kiện nào?",
    "options": [
      "Đại hội VI của Đảng (1986)",
      "Chỉ thị số 100-CT/TW (13/1/1981) của Ban Bí thư Trung ương Đảng",
      "Nghị quyết số 10-NQ/TW (5/4/1988) của Bộ Chính trị",
      "Cương lĩnh xây dựng đất nước năm 1991"
    ],
    "answer": 1,
    "hint": "Thường gọi tắt là \"Khoán 100\" đầu năm 1981.",
    "explain": "Chỉ thị 100 (1/1981) mở ra cơ chế khoán sản phẩm đến nhóm và người lao động, cho phép xã viên hưởng và bán phần vượt khoán."
  },
  {
    "id": 248,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Đại hội nào của Đảng lần đầu tiên đề ra hai nhiệm vụ chiến lược của cách mạng Việt Nam là \"xây dựng thành công CNXH và bảo vệ vững chắc Tổ quốc Việt Nam XHCN\"?",
    "options": [
      "Đại hội V của Đảng (3/1982)",
      "Đại hội VI của Đảng (12/1986)",
      "Đại hội VII của Đảng (6/1991)",
      "Đại hội X của Đảng (4/2006)"
    ],
    "answer": 0,
    "hint": "Diễn ra sau khi đất nước vừa trải qua hai cuộc chiến tranh bảo vệ biên giới Tây Nam và phía Bắc.",
    "explain": "Đại hội V (1982) lần đầu xác lập 2 nhiệm vụ chiến lược xuyên suốt: xây dựng thành công CNXH và bảo vệ vững chắc Tổ quốc XHCN."
  },
  {
    "id": 249,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Khi triển khai thực hiện Nghị quyết Đại hội V (1982), Đảng và Nhà nước vẫn mắc hạn chế là quá tập trung đầu tư vào lĩnh vực nào?",
    "options": [
      "Nông nghiệp",
      "Công nghiệp nặng",
      "Công nghiệp nhẹ",
      "Hàng tiêu dùng và thủ công nghiệp"
    ],
    "answer": 1,
    "hint": "Dù Đại hội V đã coi nông nghiệp là mặt trận hàng đầu nhưng khi thực hiện vẫn đầu tư dàn trải vào các công trình lớn.",
    "explain": "Trong thực tế triển khai 1982–1985, việc vẫn nặng về đầu tư công nghiệp nặng và xây dựng cơ bản quy mô lớn đã làm trầm trọng thêm mất cân đối kinh tế."
  },
  {
    "id": 250,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Sai lầm nghiêm trọng trong quá trình tổ chức thực hiện Nghị quyết Trung ương 8 khóa V (6/1985) về giá – lương – tiền là gì?",
    "options": [
      "Vội vàng đổi tiền và tổng điều chỉnh giá – lương trong tình hình chưa chuẩn bị đủ mọi mặt",
      "Vội vàng mở cửa thị trường chứng khoán",
      "Cắt giảm toàn bộ ngân sách cho nông nghiệp",
      "Từ chối hợp tác kinh tế với các nước XHCN"
    ],
    "answer": 0,
    "hint": "Cuộc tổng điều chỉnh giá – lương – tiền tháng 9/1985 làm lạm phát phi mã.",
    "explain": "Chủ trương xóa bao cấp của HNTW 8 là đúng nhưng khâu thực hiện vội vàng đổi tiền và điều chỉnh giá – lương khi chưa đủ điều kiện đã làm khủng hoảng thêm gay gắt."
  },
  {
    "id": 251,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Chủ trương nào thuộc \"bước đột phá thứ ba\" về đổi mới tư duy kinh tế của Đảng (Hội nghị Bộ Chính trị tháng 8/1986)?",
    "options": [
      "Tất cả các phương án kia đều đúng",
      "Xác định cơ cấu kinh tế nhiều thành phần là đặc trưng của thời kỳ quá độ lên CNXH",
      "Dứt khoát xóa bỏ cơ chế tập trung quan liêu bao cấp, vận dụng đúng quan hệ hàng hóa – tiền tệ và quy luật giá trị",
      "Lấy nông nghiệp làm mặt trận hàng đầu, phát triển công nghiệp nhẹ và phát triển có chọn lọc công nghiệp nặng"
    ],
    "answer": 0,
    "hint": "Kết luận tháng 8/1986 giải quyết đồng bộ cả 3 vấn đề: cơ cấu sản xuất, cải tạo XHCN và cơ chế quản lý.",
    "explain": "Cả ba quan điểm đột phá trên tại Hội nghị Bộ Chính trị (8/1986) đã trực tiếp định hình đường lối Đổi mới của Đại hội VI (12/1986)."
  },
  {
    "id": 252,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Đại hội VI của Đảng (12/1986) đánh dấu bước ngoặt căn bản về đổi mới tư duy của Đảng, trước hết là tư duy về lĩnh vực nào?",
    "options": [
      "Kinh tế",
      "Quân sự",
      "Kiến trúc đô thị",
      "Thể thao"
    ],
    "answer": 0,
    "hint": "Đổi mới toàn diện nhưng trọng tâm đột phá ban đầu là giải phóng sức sản xuất.",
    "explain": "Đại hội VI khởi xướng Đổi mới toàn diện, đồng bộ, trong đó đổi mới tư duy kinh tế là khâu đột phá mở đường."
  },
  {
    "id": 253,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Nghị quyết Đại hội VI (12/1986) đã thẳng thắn tự đánh giá những sai lầm, khuyết điểm giai đoạn 1975–1985 ở mức độ và trên những mặt nào?",
    "options": [
      "Sai lầm nghiêm trọng và kéo dài về chủ trương, chính sách lớn, về chỉ đạo chiến lược và tổ chức thực hiện",
      "Chỉ là sai lầm nhỏ trong khâu thống kê số liệu",
      "Chỉ có sai lầm ở cấp cơ sở địa phương",
      "Hoàn toàn do nguyên nhân khách quan từ bên ngoài"
    ],
    "answer": 0,
    "hint": "Thể hiện tinh thần \"nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật\".",
    "explain": "Đại hội VI dũng cảm thừa nhận sai lầm nghiêm trọng và kéo dài về chủ trương, chính sách lớn, chỉ đạo chiến lược và tổ chức thực hiện."
  },
  {
    "id": 254,
    "chapter": 3,
    "stepId": "3.2",
    "q": "Nghị quyết 10-NQ/TW của Bộ Chính trị khóa VI (4/1988 – Khoán 10) đã đưa ra chủ trương đột phá nào trong nông nghiệp?",
    "options": [
      "Khoán sản phẩm cuối cùng đến nhóm hộ và hộ xã viên, giao quyền sử dụng ruộng đất ổn định lâu dài",
      "Thu hồi toàn bộ ruộng đất về hợp tác xã quản lý tập trung",
      "Xóa bỏ hoàn toàn kinh tế hộ nông dân",
      "Chỉ áp dụng cơ chế tem phiếu đối với lương thực"
    ],
    "answer": 0,
    "hint": "Nâng cấp vượt bậc từ Khoán 100 (1981), thừa nhận hộ nông dân là đơn vị kinh tế tự chủ.",
    "explain": "Khoán 10 (4/1988) giao quyền tự chủ thực sự cho hộ xã viên, giúp sản lượng lúa gạo bứt phá và Việt Nam xuất khẩu gạo ngay từ năm 1989."
  },
  {
    "id": 255,
    "chapter": 3,
    "stepId": "3.3",
    "q": "Nghị quyết Trung ương 2 khóa VIII (12/1996) của Đảng đánh giá giáo dục – đào tạo cùng với khoa học – công nghệ giữ vai trò gì?",
    "options": [
      "Là lĩnh vực hỗ trợ phụ trợ",
      "Là quốc sách hàng đầu",
      "Là nhiệm vụ ngắn hạn trong 5 năm",
      "Là lĩnh vực xã hội hóa hoàn toàn"
    ],
    "answer": 1,
    "hint": "Quan điểm chiến lược xuyên suốt để đẩy mạnh CNH, HĐH đất nước.",
    "explain": "NQ TW 2 khóa VIII khẳng định: cùng với khoa học và công nghệ, giáo dục – đào tạo là quốc sách hàng đầu, đầu tư cho giáo dục là đầu tư phát triển."
  },
  {
    "id": 256,
    "chapter": 3,
    "stepId": "3.3",
    "q": "Nghị quyết số 29-NQ/TW \"Về đổi mới căn bản, toàn diện giáo dục và đào tạo\" được Hội nghị Trung ương 8 khóa XI thông qua vào năm nào?",
    "options": [
      "Năm 2011",
      "Năm 2013",
      "Năm 2015",
      "Năm 2018"
    ],
    "answer": 1,
    "hint": "Ban hành ngày 4/11/2013.",
    "explain": "Nghị quyết 29-NQ/TW (11/2013) đề ra chủ trương đổi mới căn bản, toàn diện giáo dục và đào tạo đáp ứng yêu cầu CNH, HĐH và hội nhập quốc tế."
  },
  {
    "id": 257,
    "chapter": 3,
    "stepId": "3.3",
    "q": "Quan điểm chỉ đạo trong Nghị quyết Trung ương 4 khóa X (2/2007 – Chiến lược Biển Việt Nam) xác định yếu tố nào là bộ phận cấu thành chủ quyền thiêng liêng, không gian sinh tồn và cửa ngõ giao lưu quốc tế?",
    "options": [
      "Bầu trời",
      "Biển",
      "Đồng bằng",
      "Cao nguyên"
    ],
    "answer": 1,
    "hint": "Hướng tới mục tiêu đưa Việt Nam trở thành quốc gia mạnh về biển, làm giàu từ biển.",
    "explain": "NQ TW 4 khóa X (và sau này là NQ 36 khóa XII) khẳng định biển là bộ phận cấu thành chủ quyền thiêng liêng, không gian sinh tồn và cửa ngõ giao lưu quốc tế."
  },
  {
    "id": 258,
    "chapter": 3,
    "stepId": "3.3",
    "q": "Cùng với Cương lĩnh 1991, Đại hội VII (6/1991) đã thông qua chiến lược phát triển dài hạn đầu tiên của thời kỳ Đổi mới là gì?",
    "options": [
      "Chiến lược ổn định và phát triển kinh tế – xã hội đến năm 2000",
      "Chiến lược chuyển đổi số quốc gia đến năm 2030",
      "Kế hoạch 5 năm lần thứ nhất",
      "Chiến lược công nghiệp hóa nặng đến năm 1995"
    ],
    "answer": 0,
    "hint": "Đặt mục tiêu đến năm 2000 tăng gấp đôi GDP so với năm 1990.",
    "explain": "Chiến lược ổn định và phát triển KTXH đến năm 2000 (ĐH VII) đã đưa đất nước thoát khỏi khủng hoảng và tăng trưởng ấn tượng."
  },
  {
    "id": 259,
    "chapter": 3,
    "stepId": "3.3",
    "q": "Nghị quyết Hội nghị Trung ương 5 khóa VIII (7/1998) là văn kiện nền tảng đặc biệt quan trọng của Đảng về lĩnh vực nào?",
    "options": [
      "Phát triển công nghiệp nặng",
      "Cải cách doanh nghiệp nhà nước",
      "Xây dựng và phát triển nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc",
      "Phát triển thị trường bất động sản"
    ],
    "answer": 2,
    "hint": "Khẳng định văn hóa là nền tảng tinh thần của xã hội, vừa là mục tiêu vừa là động lực phát triển.",
    "explain": "NQ TW 5 khóa VIII (1998) được xem như \"Tuyên ngôn văn hóa\" của Đảng trong thời kỳ đẩy mạnh CNH, HĐH."
  },
  {
    "id": 260,
    "chapter": 3,
    "stepId": "3.3",
    "q": "Theo tinh thần Đại hội XIII (2021), việc đổi mới mô hình tăng trưởng kinh tế Việt Nam phải chuyển mạnh sang phát triển theo chiều sâu dựa trên động lực nào?",
    "options": [
      "Tăng cường khai thác tài nguyên khoáng sản thô và nhân công giá rẻ",
      "Khoa học – công nghệ, đổi mới sáng tạo, chuyển đổi số và nguồn nhân lực chất lượng cao",
      "Mở rộng tối đa biên chế hành chính nhà nước",
      "Chỉ dựa vào sản xuất nông nghiệp truyền thống"
    ],
    "answer": 1,
    "hint": "Gắn với Cách mạng công nghiệp lần thứ tư và kinh tế số, kinh tế xanh.",
    "explain": "ĐH XIII nhấn mạnh nâng cao năng suất, chất lượng và sức cạnh tranh dựa trên KH-CN, đổi mới sáng tạo và chuyển đổi số."
  },
  {
    "id": 261,
    "chapter": 3,
    "stepId": "3.4",
    "q": "Văn kiện nào của Đảng đã tạo bước ngoặt và hành lang chính trị quan trọng cho phép đảng viên làm kinh tế tư nhân?",
    "options": [
      "Kết luận số 29-KL/TW của Bộ Chính trị khóa XII (1/2018)",
      "Quy định số 15-QĐ/TW của Ban Chấp hành Trung ương Đảng khóa X (8/2006)",
      "Quy định số 47-QĐ/TW của Ban Chấp hành Trung ương khóa XI (11/2011)",
      "Chỉ thị số 33-CT/TW của Ban Bí thư khóa XII (3/2019)"
    ],
    "answer": 1,
    "hint": "Cụ thể hóa chủ trương đột phá của Đại hội X (4/2006).",
    "explain": "Quy định số 15-QĐ/TW (8/2006) khóa X cho phép đảng viên làm kinh tế tư nhân không giới hạn quy mô nếu tuân thủ pháp luật và Điều lệ Đảng."
  },
  {
    "id": 262,
    "chapter": 3,
    "stepId": "3.4",
    "q": "Theo quan điểm Đại hội XII và Đại hội XIII, các thành phần kinh tế trong nền kinh tế thị trường định hướng XHCN ở Việt Nam hoạt động theo nguyên tắc nào?",
    "options": [
      "Bình đẳng trước pháp luật, cùng phát triển lâu dài, hợp tác và cạnh tranh lành mạnh",
      "Chỉ kinh tế nhà nước được hưởng quyền bảo hộ pháp lý",
      "Xóa bỏ cạnh tranh thị trường để giữ ổn định tuyệt đối",
      "Hạn chế tối đa quy mô của kinh tế tư nhân"
    ],
    "answer": 0,
    "hint": "Phát huy mọi nguồn lực xã hội vì mục tiêu dân giàu, nước mạnh.",
    "explain": "Đảng khẳng định mọi thành phần kinh tế đều là bộ phận cấu thành quan trọng, bình đẳng trước pháp luật, hợp tác và cạnh tranh lành mạnh."
  },
  {
    "id": 263,
    "chapter": 3,
    "stepId": "3.4",
    "q": "Trong nền kinh tế thị trường định hướng XHCN ở Việt Nam, vai trò của kinh tế tập thể, hợp tác xã được xác định như thế nào?",
    "options": [
      "Bị thay thế hoàn toàn bởi kinh tế có vốn đầu tư nước ngoài",
      "Giữ vai trò thống trị duy nhất trong công nghiệp",
      "Không ngừng được củng cố, phát triển; cùng với kinh tế nhà nước ngày càng trở thành nền tảng vững chắc của nền kinh tế quốc dân",
      "Chỉ tồn tại tạm thời trong giai đoạn đầu Đổi mới"
    ],
    "answer": 2,
    "hint": "Phát triển đa dạng các hình thức hợp tác xã kiểu mới gắn với chuỗi giá trị.",
    "explain": "Kinh tế nhà nước cùng với kinh tế tập thể ngày càng trở thành nền tảng vững chắc của nền kinh tế quốc dân."
  },
  {
    "id": 264,
    "chapter": 3,
    "stepId": "3.4",
    "q": "Trong nền kinh tế thị trường định hướng XHCN ở Việt Nam, vai trò của kinh tế có vốn đầu tư nước ngoài (FDI) được Đảng xác định là gì?",
    "options": [
      "Giữ vai trò chủ đạo quyết định định hướng XHCN",
      "Là bộ phận quan trọng của nền kinh tế, được khuyến khích phát triển có chọn lọc gắn với chuyển giao công nghệ và bảo vệ môi trường",
      "Chỉ cho phép đầu tư vào lĩnh vực khai thác tài nguyên thô",
      "Không được coi là một thành phần của nền kinh tế"
    ],
    "answer": 1,
    "hint": "Từ Đại hội IX chính thức xác lập kinh tế có vốn đầu tư nước ngoài là một thành phần kinh tế riêng.",
    "explain": "Kinh tế có vốn đầu tư nước ngoài là bộ phận quan trọng, cần thu hút có chọn lọc ưu tiên công nghệ cao và quản trị hiện đại."
  },
  {
    "id": 265,
    "chapter": 3,
    "stepId": "3.4",
    "q": "Hội nghị Trung ương 5 khóa XII (5/2017) ban hành đồng bộ 3 Nghị quyết chuyên đề về hoàn thiện thể chế KTTT định hướng XHCN, cơ cấu lại doanh nghiệp nhà nước và phát triển thành phần kinh tế nào?",
    "options": [
      "Kinh tế hiện vật",
      "Kinh tế bao cấp",
      "Kinh tế tự cấp tự túc",
      "Kinh tế tư nhân"
    ],
    "answer": 3,
    "hint": "Nghị quyết số 10-NQ/TW (3/6/2017) khẳng định thành phần này là một động lực quan trọng.",
    "explain": "Bộ ba Nghị quyết TW 5 khóa XII (NQ 10, 11, 12) tạo xung lực lớn hoàn thiện thể chế kinh tế và thúc đẩy kinh tế tư nhân phát triển."
  },
  {
    "id": 266,
    "chapter": 3,
    "stepId": "3.5",
    "q": "Quan điểm \"Người Việt Nam ở nước ngoài là một bộ phận không tách rời của cộng đồng dân tộc Việt Nam\" được khẳng định lần đầu tiên trong văn kiện nào?",
    "options": [
      "Nghị quyết số 08-NQ/TW của Bộ Chính trị khóa VII (11/1993)",
      "Nghị định số 74-CP của Chính phủ (7/1994)",
      "Nghị quyết số 36-NQ/TW của Bộ Chính trị khóa IX (3/2004)",
      "Chỉ thị số 45-CT/TW của Bộ Chính trị khóa XI (5/2015)"
    ],
    "answer": 0,
    "hint": "Sau này tiếp tục được phát triển toàn diện hơn trong Nghị quyết 36-NQ/TW (2004).",
    "explain": "NQ 08-NQ/TW (11/1993) khóa VII lần đầu khẳng định quan điểm đại đoàn kết sâu sắc này đối với kiều bào ở nước ngoài."
  },
  {
    "id": 267,
    "chapter": 3,
    "stepId": "3.5",
    "q": "Đại hội lần thứ mấy của Đảng đã lần đầu tiên khẳng định một bài học trong quá trình đổi mới là \"phải đặt lợi ích quốc gia – dân tộc lên trên hết\"?",
    "options": [
      "Đại hội XII của Đảng (2016)",
      "Đại hội XI của Đảng (2011)",
      "Đại hội X của Đảng (2006)",
      "Đại hội XIII của Đảng (2021)"
    ],
    "answer": 0,
    "hint": "Tổng kết 30 năm Đổi mới (1986–2016).",
    "explain": "Đại hội XII (1/2016) lần đầu tiên đúc kết rõ bài học phải đặt lợi ích quốc gia – dân tộc lên trên hết trong mọi hoạt động đối nội, đối ngoại."
  },
  {
    "id": 268,
    "chapter": 3,
    "stepId": "3.5",
    "q": "Tuyên bố chung mang tính nền tảng mà ASEAN và Trung Quốc ký kết (năm 2002 và tái khẳng định nhân kỷ niệm 10 năm năm 2012) là Tuyên bố về vấn đề gì?",
    "options": [
      "Phân định biên giới trên bộ toàn khu vực",
      "Ứng xử của các bên ở Biển Đông (DOC)",
      "Thành lập liên minh quân sự chung",
      "Sử dụng một đồng tiền chung châu Á"
    ],
    "answer": 1,
    "hint": "Cơ sở chính trị quan trọng hướng tới xây dựng Bộ Quy tắc ứng xử ở Biển Đông (COC) có tính ràng buộc pháp lý.",
    "explain": "Tuyên bố về ứng xử của các bên ở Biển Đông (DOC) cam kết giải quyết tranh chấp bằng biện pháp hòa bình trên cơ sở luật pháp quốc tế (UNCLOS 1982)."
  },
  {
    "id": 269,
    "chapter": 3,
    "stepId": "3.5",
    "q": "Đại hội VII (6/1991) đã nêu ra phương châm đối ngoại mở rộng quan hệ quốc tế nào nhằm phá thế bao vây, cấm vận?",
    "options": [
      "\"Việt Nam muốn là bạn với tất cả các nước trong cộng đồng thế giới, phấn đấu vì hòa bình, độc lập và phát triển\"",
      "\"Chỉ thiết lập quan hệ ngoại giao với các nước láng giềng\"",
      "\"Tham gia các liên minh quân sự khu vực\"",
      "\"Tạm dừng hội nhập kinh tế quốc tế trong 10 năm\""
    ],
    "answer": 0,
    "hint": "Khởi đầu cho chuỗi nâng tầm: \"muốn là bạn\" (ĐH VII) -> \"sẵn sàng là bạn, đối tác tin cậy\" (ĐH IX) -> \"thành viên có trách nhiệm\" (ĐH XI–XIII).",
    "explain": "Phương châm \"Việt Nam muốn là bạn...\" của ĐH VII đã mở cánh cửa đưa Việt Nam hội nhập mạnh mẽ vào khu vực và thế giới."
  },
  {
    "id": 270,
    "chapter": 3,
    "stepId": "3.5",
    "q": "Đại hội XIII (2021) xác định xây dựng nền ngoại giao Việt Nam toàn diện, hiện đại dựa trên 3 trụ cột nào?",
    "options": [
      "Thương mại, du lịch và đầu tư",
      "Kinh tế, văn hóa và thể thao",
      "Đối ngoại Đảng, ngoại giao Nhà nước và đối ngoại nhân dân",
      "Quân sự, tài chính và báo chí"
    ],
    "answer": 2,
    "hint": "Phát huy sức mạnh tổng hợp của cả hệ thống chính trị và toàn dân trên mặt trận đối ngoại.",
    "explain": "Ba trụ cột đối ngoại Đảng, ngoại giao Nhà nước và đối ngoại nhân dân tạo nên bản sắc độc đáo của nền ngoại giao Việt Nam hiện đại."
  },
  {
    "id": 271,
    "chapter": 3,
    "stepId": "3.6",
    "q": "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên CNXH (năm 1991) xác định xã hội XHCN mà nhân dân ta xây dựng có mấy đặc trưng cơ bản?",
    "options": [
      "3 đặc trưng",
      "4 đặc trưng",
      "5 đặc trưng",
      "6 đặc trưng"
    ],
    "answer": 3,
    "hint": "Đến Cương lĩnh bổ sung, phát triển năm 2011 được nâng lên 8 đặc trưng.",
    "explain": "Cương lĩnh 1991 (ĐH VII) nêu 6 đặc trưng cơ bản và 7 phương hướng cơ bản xây dựng CNXH ở Việt Nam."
  },
  {
    "id": 272,
    "chapter": 3,
    "stepId": "3.6",
    "q": "Cương lĩnh bổ sung, phát triển năm 2011 xác định đặc trưng thứ nhất (mục tiêu tổng quát) của xã hội XHCN ở Việt Nam là gì?",
    "options": [
      "Kinh tế phát triển cao dựa trên chế độ công hữu duy nhất",
      "Dân giàu, nước mạnh, dân chủ, công bằng, văn minh",
      "Xã hội hoàn toàn không còn sự phân công lao động",
      "Công nghiệp nặng phát triển tuyệt đối"
    ],
    "answer": 1,
    "hint": "5 cặp giá trị cốt lõi thể hiện mục tiêu cao đẹp của CNXH Việt Nam.",
    "explain": "Cương lĩnh 2011 đưa mục tiêu tổng quát \"Dân giàu, nước mạnh, dân chủ, công bằng, văn minh\" lên làm đặc trưng đầu tiên."
  },
  {
    "id": 273,
    "chapter": 3,
    "stepId": "3.6",
    "q": "So với công thức ở Đại hội IX–X (\"Dân giàu, nước mạnh, xã hội công bằng, dân chủ, văn minh\"), Cương lĩnh 2011 có sự điều chỉnh trật tự từ khóa nào rất sâu sắc?",
    "options": [
      "Đưa chữ \"dân chủ\" lên trước chữ \"công bằng\" (\"Dân giàu, nước mạnh, dân chủ, công bằng, văn minh\")",
      "Bỏ bớt chữ \"văn minh\"",
      "Đưa chữ \"văn minh\" lên đầu tiên",
      "Thay chữ \"dân giàu\" bằng \"tự cung tự cấp\""
    ],
    "answer": 0,
    "hint": "Khẳng định dân chủ XHCN vừa là mục tiêu vừa là động lực bảo đảm công bằng xã hội.",
    "explain": "Việc đặt \"dân chủ\" trước \"công bằng\" trong Cương lĩnh 2011 thể hiện bước tiến sâu sắc trong nhận thức về dân chủ XHCN."
  },
  {
    "id": 274,
    "chapter": 3,
    "stepId": "3.6",
    "q": "Từ 8 mối quan hệ lớn trong Cương lĩnh 2011 (ĐH XII lên 9), Đại hội XIII (2021) đã bổ sung mối quan hệ lớn thứ 10 là mối quan hệ nào?",
    "options": [
      "Giữa đổi mới, ổn định và phát triển",
      "Giữa kinh tế thị trường và định hướng XHCN",
      "Giữa thực hành dân chủ và tăng cường pháp chế, bảo đảm kỷ cương xã hội",
      "Giữa xây dựng CNXH và bảo vệ Tổ quốc XHCN"
    ],
    "answer": 2,
    "hint": "Gắn phát huy quyền làm chủ của nhân dân với thượng tôn pháp luật.",
    "explain": "Đại hội XIII phát triển thành 10 mối quan hệ lớn bằng việc bổ sung mối quan hệ giữa thực hành dân chủ và tăng cường pháp chế, bảo đảm kỷ cương xã hội."
  },
  {
    "id": 275,
    "chapter": 3,
    "stepId": "3.6",
    "q": "Đặc trưng thứ 7 trong Cương lĩnh bổ sung, phát triển năm 2011 khẳng định mô hình Nhà nước ta là gì?",
    "options": [
      "Có Nhà nước pháp quyền xã hội chủ nghĩa của nhân dân, do nhân dân, vì nhân dân do Đảng Cộng sản lãnh đạo",
      "Nhà nước quân chủ lập hiến",
      "Nhà nước tam quyền phân lập tư sản",
      "Nhà nước quản lý thuần túy bằng mệnh lệnh bao cấp"
    ],
    "answer": 0,
    "hint": "Một trong hai đặc trưng mới được bổ sung rõ nét vào Cương lĩnh 2011.",
    "explain": "Cương lĩnh 2011 chính thức đưa Nhà nước pháp quyền XHCN của nhân dân, do nhân dân, vì nhân dân thành một đặc trưng độc lập."
  },
  {
    "id": 276,
    "chapter": 3,
    "stepId": "3.7",
    "q": "Thành tựu xã hội nổi bật nào của Việt Nam trong thời kỳ Đổi mới được Liên Hợp Quốc và cộng đồng quốc tế công nhận, đánh giá rất cao?",
    "options": [
      "Đứng đầu thế giới về diện tích lãnh thổ",
      "Hoàn toàn không chịu tác động của biến đổi khí hậu",
      "Thành tựu xóa đói, giảm nghèo bền vững (hoàn thành sớm Mục tiêu Thiên niên kỷ)",
      "Xuất khẩu dầu mỏ lớn nhất toàn cầu"
    ],
    "answer": 2,
    "hint": "Tỷ lệ hộ nghèo giảm mạnh từ gần 60% đầu thập niên 1990 xuống mức rất thấp hiện nay.",
    "explain": "Việt Nam được Liên Hợp Quốc đánh giá là hình mẫu tiêu biểu toàn cầu về xóa đói giảm nghèo và nâng cao đời sống nhân dân."
  },
  {
    "id": 277,
    "chapter": 3,
    "stepId": "3.7",
    "q": "Những văn kiện nào tại khóa XI và khóa XII tạo dấu ấn đặc biệt mạnh mẽ trong công tác xây dựng, chỉnh đốn Đảng và phòng chống suy thoái, \"tự diễn biến\", \"tự chuyển hóa\"?",
    "options": [
      "Chỉ thị 100 và Nghị quyết 10",
      "Nghị quyết Trung ương 4 khóa XI (2012) và Nghị quyết Trung ương 4 khóa XII (2016)",
      "Chỉ thị Kháng chiến kiến quốc và Chính cương 1951",
      "Nghị quyết 13 Bộ Chính trị (1988)"
    ],
    "answer": 1,
    "hint": "Sau đó tiếp tục được mở rộng thành Kết luận số 21-KL/TW của HNTW 4 khóa XIII (10/2021).",
    "explain": "NQ TW 4 khóa XI, XII và KL 21 khóa XIII thể hiện quyết tâm chính trị rất cao trong xây dựng, chỉnh đốn Đảng và hệ thống chính trị trong sạch, vững mạnh."
  },
  {
    "id": 278,
    "chapter": 3,
    "stepId": "3.7",
    "q": "Hội nghị đại biểu toàn quốc giữa nhiệm kỳ khóa VII (1/1994) đã cảnh báo 4 nguy cơ lớn nào đối với cách mạng Việt Nam?",
    "options": [
      "Tụt hậu xa hơn về kinh tế; chệch hướng XHCN; nạn tham nhũng và quan liêu; \"diễn biến hòa bình\" của các thế lực thù địch",
      "Thiếu tài nguyên biển; thiếu lực lượng lao động trẻ; khí hậu lạnh; già hóa sớm",
      "Không có quan hệ ngoại giao; thiếu lương thực; chiến tranh thế giới; mất tiền tệ",
      "Quá nhiều doanh nghiệp tư nhân; mở cửa quá mạnh; tăng trưởng quá nhanh; hội nhập ASEAN"
    ],
    "answer": 0,
    "hint": "Đến Đại hội XIII, Đảng nhận định 4 nguy cơ này vẫn tồn tại, có mặt còn gay gắt hơn.",
    "explain": "4 nguy cơ được chỉ ra từ năm 1994 luôn là lời nhắc nhở chiến lược để Đảng giữ vững bản lĩnh, đẩy mạnh phòng chống tham nhũng và phát triển bền vững."
  },
  {
    "id": 279,
    "chapter": 3,
    "stepId": "3.7",
    "q": "Trong quan điểm tổng thể về xây dựng và bảo vệ Tổ quốc thời kỳ Đổi mới, Đảng xác định nhiệm vụ đảm bảo quốc phòng, an ninh giữ vị trí như thế nào?",
    "options": [
      "Là nhiệm vụ chỉ thực hiện khi có chiến tranh",
      "Là nhiệm vụ phụ trợ cho thương mại",
      "Là nhiệm vụ tạm thời trong từng nhiệm kỳ",
      "Là nhiệm vụ trọng yếu, thường xuyên"
    ],
    "answer": 3,
    "hint": "Kinh tế là trung tâm; xây dựng Đảng là then chốt; văn hóa là nền tảng tinh thần; quốc phòng – an ninh là trọng yếu, thường xuyên.",
    "explain": "Bảo vệ Tổ quốc từ sớm, từ xa và bảo đảm quốc phòng, an ninh luôn là nhiệm vụ trọng yếu, thường xuyên của toàn Đảng, toàn dân, toàn quân."
  },
  {
    "id": 280,
    "chapter": 3,
    "stepId": "3.7",
    "q": "Theo tinh thần Đại hội XIII (2021), nhân tố trung tâm, mục tiêu và là nguồn lực nội sinh quan trọng nhất quyết định sự phát triển nhanh, bền vững của đất nước là gì?",
    "options": [
      "Vốn vay nước ngoài",
      "Con người Việt Nam (phát huy giá trị văn hóa và sức mạnh con người Việt Nam)",
      "Khai thác tài nguyên không tái tạo",
      "Thị trường bất động sản"
    ],
    "answer": 1,
    "hint": "Khơi dậy khát vọng phát triển đất nước phồn vinh, hạnh phúc từ chính thế hệ người Việt Nam hôm nay.",
    "explain": "Đại hội XIII đặt con người ở vị trí trung tâm của chiến lược phát triển, phát huy tối đa nhân tố con người và sức mạnh văn hóa Việt Nam."
  }
];
