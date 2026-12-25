'use strict';
/* Original mock exams (clean items authored for this portal; NOT real
 * Eiken questions). Grade 2 available; other grades shown disabled.
 * Listening is production-locked: one play per question, custom button,
 * no controls / seek / replay. Speed 1 / 1.25 / 1.5, default 1.25,
 * persisted in localStorage 'mockSpeed', locked at exam start and
 * recorded on the result screen. 1.00x = true exam pace. */
(function () {
  var DICT = {
  ja: {
    title:'オリジナル模擬試験', subtitle:'この模擬試験の問題はすべてオリジナルです。実際の英検の問題ではありません。形式・問題数・時間は本番に合わせています。',
    foot:'※ オリジナル問題による練習です。実際の英検の合否はCSEスコアで決まるため、正解数だけで合否は判定できません。',
    backLessons:'← レッスンに戻る', language:'言語',
    gradeLabel:'級を選ぶ', comingSoon:'準備中', available:'受験できます',
    speedTitle:'リスニング音声の速度', speedDefault:'既定', speedTrue:'本番速度',
    speedNote:'1.00x が本番の速度です。1.25x / 1.50x は本番より速い練習速度です。本番に最も近い測定は 1.00x で行ってください。',
    speedCurrent:'選択中の速度：{speed}x',
    startNote:'リーディング・ライティング 85分 ／ リスニング約25分（各問題1回だけ再生）／ 選択61問＋ライティング2題',
    fixedExam:'模擬試験 {n}', randomExam:'ランダム模擬試験', randomNote:'問題プールから本番形式どおりにランダム出題',
    examMeta:'選択61問＋ライティング2題・85分＋約25分', startWithSpeed:'速度 {speed}x で開始',
    originalBadge:'オリジナル問題',
    sec1:'大問1　短文の語句空所補充（17問）', sec2:'大問2　長文の語句空所補充（6問）',
    sec2passage:'長文 {n}', sec3a:'大問3A　Eメール（3問）', sec3b:'大問3B　説明文（5問）',
    sec4:'大問4　英文要約（45〜55語）', sec5:'大問5　英作文（80〜100語）',
    secL1:'リスニング第1部　会話（15問・各1回再生）', secL2:'リスニング第2部　文（15問・各1回再生）',
    words:'{n} 語（{min}〜{max}語）', inRange:'範囲内です', outRange:'範囲外です', writeHere:'ここに英語で書こう…',
    timerWritten:'筆記 残り', timerListening:'リスニング 残り', answered:'{done} / 61 解答済み',
    goListening:'筆記を終えてリスニングへ ▶', submit:'提出して採点する',
    submitConfirm:'未解答の問題が {n} 問あります。このまま提出しますか？', timeUp:'時間です',
    playOnce:'▶ 音声を聞く（1回だけ）', playing:'再生中…', played:'✓ 再生済み（再再生できません）',
    listenNote:'音声は各問題1回だけ再生できます。再再生・早送りはできません。速度：{speed}x',
    resultTitle:'結果', score:'{score} / 61 問正解', breakdown:'分野別',
    speedUsed:'リスニング速度：{speed}x', speedNotTrue:'本番（1.00x）より速い練習速度での得点です。',
    speedTrueNote:'本番速度（1.00x）での得点です。',
    writingModels:'ライティング模範解答', summaryModel:'要約の模範解答', opinionModel:'英作文の模範解答',
    yourWriting:'あなたの解答', selfCheck:'ライティングは自動採点しません。模範解答と比べて、内容・構成・語数を自分でチェックしましょう。',
    explanation:'解説', script:'リスニング・スクリプト', correctAnswer:'正解', yourAnswer:'あなたの解答',
    noAnswer:'未解答', correct:'○ 正解', wrong:'× 不正解',
    backMockMenu:'模擬試験メニューに戻る', backLessonsBtn:'レッスンに戻る'
  },
  vi: {
    title:'Đề thi thử gốc (Mock Exam)', subtitle:'Tất cả câu hỏi trong đề thi thử này đều là đề gốc tự soạn, không phải đề Eiken thật. Hình thức, số câu và thời gian theo đúng kỳ thi thật.',
    foot:'※ Đây là bài luyện với đề gốc. Kết quả đỗ/trượt Eiken thật quyết định bằng điểm CSE, nên không thể phán đoán chỉ bằng số câu đúng.',
    backLessons:'← Về bài học', language:'Ngôn ngữ',
    gradeLabel:'Chọn cấp độ', comingSoon:'Sắp có', available:'Làm được ngay',
    speedTitle:'Tốc độ âm thanh nghe', speedDefault:'Mặc định', speedTrue:'Tốc độ thi thật',
    speedNote:'1.00x là tốc độ thi thật. 1.25x / 1.50x là tốc độ luyện nhanh hơn thi thật. Muốn đo sát thi thật nhất hãy dùng 1.00x.',
    speedCurrent:'Tốc độ đang chọn: {speed}x',
    startNote:'Đọc + Viết 85 phút ／ Nghe khoảng 25 phút (mỗi câu chỉ phát 1 lần) ／ 61 câu trắc nghiệm + 2 bài viết',
    fixedExam:'Đề thi thử {n}', randomExam:'Đề thi thử ngẫu nhiên', randomNote:'Ra đề ngẫu nhiên từ ngân hàng câu hỏi, đúng cấu trúc thi thật',
    examMeta:'61 câu trắc nghiệm + 2 bài viết · 85 phút + khoảng 25 phút', startWithSpeed:'Bắt đầu với tốc độ {speed}x',
    originalBadge:'Đề gốc',
    sec1:'Phần 1　Điền từ vào câu ngắn (17 câu)', sec2:'Phần 2　Điền từ vào đoạn văn (6 câu)',
    sec2passage:'Đoạn văn {n}', sec3a:'Phần 3A　Email (3 câu)', sec3b:'Phần 3B　Bài thuyết minh (5 câu)',
    sec4:'Phần 4　Tóm tắt tiếng Anh (45–55 từ)', sec5:'Phần 5　Viết luận (80–100 từ)',
    secL1:'Nghe phần 1　Hội thoại (15 câu · mỗi câu phát 1 lần)', secL2:'Nghe phần 2　Đoạn văn (15 câu · mỗi câu phát 1 lần)',
    words:'{n} từ ({min}–{max} từ)', inRange:'Trong khoảng yêu cầu', outRange:'Ngoài khoảng yêu cầu', writeHere:'Viết tiếng Anh vào đây…',
    timerWritten:'Phần viết còn', timerListening:'Phần nghe còn', answered:'Đã trả lời {done} / 61',
    goListening:'Xong phần viết, sang phần nghe ▶', submit:'Nộp bài và chấm điểm',
    submitConfirm:'Còn {n} câu chưa trả lời. Vẫn nộp bài chứ?', timeUp:'Hết giờ',
    playOnce:'▶ Nghe âm thanh (chỉ 1 lần)', playing:'Đang phát…', played:'✓ Đã phát (không phát lại được)',
    listenNote:'Mỗi câu chỉ phát âm thanh 1 lần. Không phát lại, không tua. Tốc độ: {speed}x',
    resultTitle:'Kết quả', score:'Đúng {score} / 61 câu', breakdown:'Theo từng phần',
    speedUsed:'Tốc độ nghe: {speed}x', speedNotTrue:'Đây là điểm ở tốc độ luyện nhanh hơn thi thật (1.00x).',
    speedTrueNote:'Đây là điểm ở tốc độ thi thật (1.00x).',
    writingModels:'Bài viết mẫu', summaryModel:'Bài tóm tắt mẫu', opinionModel:'Bài luận mẫu',
    yourWriting:'Bài của bạn', selfCheck:'Phần viết không chấm tự động. Hãy so với bài mẫu và tự kiểm tra nội dung, cấu trúc và số từ.',
    explanation:'Giải thích', script:'Kịch bản nghe', correctAnswer:'Đáp án đúng', yourAnswer:'Câu trả lời của bạn',
    noAnswer:'Chưa trả lời', correct:'○ Đúng', wrong:'× Sai',
    backMockMenu:'Về menu đề thi thử', backLessonsBtn:'Về bài học'
  },
  ne: {
    title:'मूल मक परीक्षा', subtitle:'यस मक परीक्षाका सबै प्रश्नहरू मूल हुन्, वास्तविक Eiken प्रश्न होइनन्। ढाँचा, प्रश्न संख्या र समय वास्तविक परीक्षा अनुसार छन्।',
    foot:'※ यो मूल प्रश्नहरूसँगको अभ्यास हो। वास्तविक Eiken को पास/फेल CSE स्कोरले निर्धारण गर्छ, सही संख्या मात्रले निर्णय गर्न सकिँदैन।',
    backLessons:'← पाठमा फर्कनुहोस्', language:'भाषा',
    gradeLabel:'तह छान्नुहोस्', comingSoon:'चाँडै आउँदैछ', available:'अहिले दिन सकिन्छ',
    speedTitle:'सुनाइ आवाजको गति', speedDefault:'पूर्वनिर्धारित', speedTrue:'वास्तविक परीक्षा गति',
    speedNote:'1.00x वास्तविक परीक्षाको गति हो। 1.25x / 1.50x वास्तविक भन्दा छिटो अभ्यास गति हुन्। सबैभन्दा नजिकको मापनका लागि 1.00x प्रयोग गर्नुहोस्।',
    speedCurrent:'छानिएको गति: {speed}x',
    startNote:'पढाइ + लेखाइ ८५ मिनेट ／ सुनाइ करिब २५ मिनेट (प्रत्येक प्रश्न १ पटक मात्र) ／ ६१ बहुविकल्प + २ लेखन',
    fixedExam:'मक परीक्षा {n}', randomExam:'यादृच्छिक मक परीक्षा', randomNote:'प्रश्न बैंकबाट वास्तविक ढाँचामा यादृच्छिक प्रश्न',
    examMeta:'६१ बहुविकल्प + २ लेखन · ८५ मिनेट + करिब २५ मिनेट', startWithSpeed:'{speed}x गतिमा सुरु गर्नुहोस्',
    originalBadge:'मूल प्रश्न',
    sec1:'भाग १　छोटो वाक्यमा शब्द भर्ने (१७ प्रश्न)', sec2:'भाग २　अनुच्छेदमा शब्द भर्ने (६ प्रश्न)',
    sec2passage:'अनुच्छेद {n}', sec3a:'भाग ३A　इमेल (३ प्रश्न)', sec3b:'भाग ३B　व्याख्यात्मक लेख (५ प्रश्न)',
    sec4:'भाग ४　अङ्ग्रेजी सारांश (४५–५५ शब्द)', sec5:'भाग ५　निबन्ध (८०–१०० शब्द)',
    secL1:'सुनाइ भाग १　वार्तालाप (१५ प्रश्न · प्रत्येक १ पटक)', secL2:'सुनाइ भाग २　अनुच्छेद (१५ प्रश्न · प्रत्येक १ पटक)',
    words:'{n} शब्द ({min}–{max} शब्द)', inRange:'दायराभित्र छ', outRange:'दायरा बाहिर छ', writeHere:'यहाँ अङ्ग्रेजीमा लेख्नुहोस्…',
    timerWritten:'लेखन बाँकी', timerListening:'सुनाइ बाँकी', answered:'{done} / 61 जवाफ दिइयो',
    goListening:'लेखन सकाएर सुनाइमा जानुहोस् ▶', submit:'बुझाएर अङ्क हेर्नुहोस्',
    submitConfirm:'{n} प्रश्न बाँकी छन्। त्यसै बुझाउने हो?', timeUp:'समय सकियो',
    playOnce:'▶ आवाज सुन्नुहोस् (१ पटक मात्र)', playing:'बजिरहेको छ…', played:'✓ बजिसक्यो (फेरि बज्दैन)',
    listenNote:'प्रत्येक प्रश्नको आवाज १ पटक मात्र बज्छ। फेरि बजाउने वा अगाडि सार्ने मिल्दैन। गति: {speed}x',
    resultTitle:'नतिजा', score:'{score} / 61 सही', breakdown:'भाग अनुसार',
    speedUsed:'सुनाइ गति: {speed}x', speedNotTrue:'यो वास्तविक (1.00x) भन्दा छिटो अभ्यास गतिमा पाएको अङ्क हो।',
    speedTrueNote:'यो वास्तविक परीक्षा गति (1.00x) मा पाएको अङ्क हो।',
    writingModels:'लेखन नमुना उत्तर', summaryModel:'सारांश नमुना', opinionModel:'निबन्ध नमुना',
    yourWriting:'तपाईंको उत्तर', selfCheck:'लेखन स्वतः जाँचिँदैन। नमुना उत्तरसँग तुलना गरेर विषयवस्तु, संरचना र शब्द संख्या आफैं जाँच्नुहोस्।',
    explanation:'व्याख्या', script:'सुनाइ स्क्रिप्ट', correctAnswer:'सही उत्तर', yourAnswer:'तपाईंको जवाफ',
    noAnswer:'जवाफ छैन', correct:'○ सही', wrong:'× गलत',
    backMockMenu:'मक परीक्षा मेनुमा फर्कनुहोस्', backLessonsBtn:'पाठमा फर्कनुहोस्'
  },
  id: {
    title:'Ujian Simulasi Original', subtitle:'Semua soal ujian simulasi ini original, bukan soal Eiken asli. Format, jumlah soal, dan waktu mengikuti ujian sebenarnya.',
    foot:'※ Ini latihan dengan soal original. Lulus/gagal Eiken sebenarnya ditentukan skor CSE, jadi tidak bisa dinilai hanya dari jumlah jawaban benar.',
    backLessons:'← Kembali ke pelajaran', language:'Bahasa',
    gradeLabel:'Pilih level', comingSoon:'Segera hadir', available:'Bisa dikerjakan',
    speedTitle:'Kecepatan audio listening', speedDefault:'Bawaan', speedTrue:'Kecepatan ujian asli',
    speedNote:'1.00x adalah kecepatan ujian asli. 1.25x / 1.50x adalah kecepatan latihan yang lebih cepat. Untuk pengukuran paling mirip ujian asli, gunakan 1.00x.',
    speedCurrent:'Kecepatan terpilih: {speed}x',
    startNote:'Membaca + Menulis 85 menit ／ Listening sekitar 25 menit (tiap soal diputar 1 kali) ／ 61 pilihan ganda + 2 tulisan',
    fixedExam:'Ujian simulasi {n}', randomExam:'Ujian simulasi acak', randomNote:'Soal acak dari bank soal dengan format ujian asli',
    examMeta:'61 pilihan ganda + 2 tulisan · 85 menit + sekitar 25 menit', startWithSpeed:'Mulai dengan kecepatan {speed}x',
    originalBadge:'Soal original',
    sec1:'Bagian 1　Mengisi kata pada kalimat pendek (17 soal)', sec2:'Bagian 2　Mengisi kata pada teks (6 soal)',
    sec2passage:'Teks {n}', sec3a:'Bagian 3A　Email (3 soal)', sec3b:'Bagian 3B　Teks penjelasan (5 soal)',
    sec4:'Bagian 4　Ringkasan bahasa Inggris (45–55 kata)', sec5:'Bagian 5　Esai (80–100 kata)',
    secL1:'Listening bagian 1　Percakapan (15 soal · diputar 1 kali)', secL2:'Listening bagian 2　Teks (15 soal · diputar 1 kali)',
    words:'{n} kata ({min}–{max} kata)', inRange:'Dalam rentang', outRange:'Di luar rentang', writeHere:'Tulis dalam bahasa Inggris di sini…',
    timerWritten:'Sisa bagian tulis', timerListening:'Sisa listening', answered:'Terjawab {done} / 61',
    goListening:'Selesai menulis, ke listening ▶', submit:'Kumpulkan dan nilai',
    submitConfirm:'Masih ada {n} soal belum dijawab. Tetap kumpulkan?', timeUp:'Waktu habis',
    playOnce:'▶ Putar audio (hanya 1 kali)', playing:'Sedang diputar…', played:'✓ Sudah diputar (tidak bisa diulang)',
    listenNote:'Audio tiap soal hanya diputar 1 kali. Tidak bisa diulang atau dipercepat manual. Kecepatan: {speed}x',
    resultTitle:'Hasil', score:'Benar {score} / 61 soal', breakdown:'Per bagian',
    speedUsed:'Kecepatan listening: {speed}x', speedNotTrue:'Ini skor pada kecepatan latihan yang lebih cepat dari ujian asli (1.00x).',
    speedTrueNote:'Ini skor pada kecepatan ujian asli (1.00x).',
    writingModels:'Contoh jawaban tulisan', summaryModel:'Contoh ringkasan', opinionModel:'Contoh esai',
    yourWriting:'Tulisanmu', selfCheck:'Tulisan tidak dinilai otomatis. Bandingkan dengan contoh dan periksa sendiri isi, struktur, dan jumlah kata.',
    explanation:'Penjelasan', script:'Naskah listening', correctAnswer:'Jawaban benar', yourAnswer:'Jawabanmu',
    noAnswer:'Belum dijawab', correct:'○ Benar', wrong:'× Salah',
    backMockMenu:'Kembali ke menu simulasi', backLessonsBtn:'Kembali ke pelajaran'
  },
  zh: {
    title:'原创模拟考试', subtitle:'本模拟考试的题目全部为原创，不是官方试题。形式、题量和时间与正式考试一致。',
    foot:'※ 这是使用原创题的练习。英检正式考试的合格与否由CSE分数决定，不能只凭答对题数判断。',
    backLessons:'← 返回课程', language:'语言',
    gradeLabel:'选择级别', comingSoon:'即将推出', available:'现在可以参加',
    speedTitle:'听力音频速度', speedDefault:'默认', speedTrue:'正式考试速度',
    speedNote:'1.00x 是正式考试速度。1.25x / 1.50x 是比正式考试更快的练习速度。想最接近正式考试，请用 1.00x。',
    speedCurrent:'当前选择的速度：{speed}x',
    startNote:'阅读+写作 85分钟 ／ 听力约25分钟（每题只播放1次）／ 选择题61道＋写作2篇',
    fixedExam:'模拟考试 {n}', randomExam:'随机模拟考试', randomNote:'从题库按正式考试形式随机出题',
    examMeta:'选择题61道＋写作2篇 · 85分钟＋约25分钟', startWithSpeed:'以 {speed}x 速度开始',
    originalBadge:'原创题',
    sec1:'大题1　短句填词（17题）', sec2:'大题2　长文填词（6题）',
    sec2passage:'长文 {n}', sec3a:'大题3A　邮件（3题）', sec3b:'大题3B　说明文（5题）',
    sec4:'大题4　英文摘要（45–55词）', sec5:'大题5　英文作文（80–100词）',
    secL1:'听力第1部分　对话（15题·每题播放1次）', secL2:'听力第2部分　短文（15题·每题播放1次）',
    words:'{n} 词（{min}–{max}词）', inRange:'在范围内', outRange:'超出范围', writeHere:'在这里用英语写…',
    timerWritten:'笔试剩余', timerListening:'听力剩余', answered:'已答 {done} / 61',
    goListening:'结束笔试，进入听力 ▶', submit:'提交并评分',
    submitConfirm:'还有 {n} 题未答。就这样提交吗？', timeUp:'时间到',
    playOnce:'▶ 播放音频（只播放1次）', playing:'播放中…', played:'✓ 已播放（不能重播）',
    listenNote:'每题音频只播放1次，不能重播或快进。速度：{speed}x',
    resultTitle:'结果', score:'答对 {score} / 61 题', breakdown:'各部分成绩',
    speedUsed:'听力速度：{speed}x', speedNotTrue:'这是比正式考试（1.00x）更快的练习速度下的成绩。',
    speedTrueNote:'这是正式考试速度（1.00x）下的成绩。',
    writingModels:'写作范文', summaryModel:'摘要范文', opinionModel:'作文范文',
    yourWriting:'你的答案', selfCheck:'写作不自动评分。请对照范文，自己检查内容、结构和词数。',
    explanation:'讲解', script:'听力原文', correctAnswer:'正确答案', yourAnswer:'你的答案',
    noAnswer:'未答', correct:'○ 正确', wrong:'× 错误',
    backMockMenu:'返回模拟考试菜单', backLessonsBtn:'返回课程'
  },
  ko: {
    title:'오리지널 모의시험', subtitle:'이 모의시험의 문제는 모두 오리지널이며 실제 에이켄 문제가 아닙니다. 형식, 문제 수, 시간은 실제 시험과 같습니다.',
    foot:'※ 오리지널 문제 연습입니다. 실제 에이켄 합격 여부는 CSE 점수로 결정되므로 맞힌 개수만으로 판단할 수 없습니다.',
    backLessons:'← 레슨으로 돌아가기', language:'언어',
    gradeLabel:'급수 선택', comingSoon:'준비 중', available:'응시 가능',
    speedTitle:'리스닝 음성 속도', speedDefault:'기본값', speedTrue:'실제 시험 속도',
    speedNote:'1.00x가 실제 시험 속도입니다. 1.25x / 1.50x는 실제보다 빠른 연습 속도입니다. 실제 시험에 가장 가깝게 측정하려면 1.00x를 사용하세요.',
    speedCurrent:'선택한 속도: {speed}x',
    startNote:'읽기+쓰기 85분 ／ 리스닝 약 25분(각 문제 1회만 재생) ／ 객관식 61문항＋쓰기 2과제',
    fixedExam:'모의시험 {n}', randomExam:'랜덤 모의시험', randomNote:'문제 은행에서 실제 시험 형식대로 무작위 출제',
    examMeta:'객관식 61문항＋쓰기 2과제 · 85분＋약 25분', startWithSpeed:'속도 {speed}x로 시작',
    originalBadge:'오리지널 문제',
    sec1:'대문제1　짧은 문장 빈칸 채우기(17문항)', sec2:'대문제2　긴 글 빈칸 채우기(6문항)',
    sec2passage:'긴 글 {n}', sec3a:'대문제3A　이메일(3문항)', sec3b:'대문제3B　설명문(5문항)',
    sec4:'대문제4　영문 요약(45–55단어)', sec5:'대문제5　영작문(80–100단어)',
    secL1:'리스닝 제1부　대화(15문항·각 1회 재생)', secL2:'리스닝 제2부　글(15문항·각 1회 재생)',
    words:'{n} 단어({min}–{max}단어)', inRange:'범위 안입니다', outRange:'범위 밖입니다', writeHere:'여기에 영어로 쓰세요…',
    timerWritten:'필기 남은 시간', timerListening:'리스닝 남은 시간', answered:'{done} / 61 답변 완료',
    goListening:'필기를 마치고 리스닝으로 ▶', submit:'제출하고 채점하기',
    submitConfirm:'아직 답하지 않은 문제가 {n}개 있습니다. 그대로 제출할까요?', timeUp:'시간 종료',
    playOnce:'▶ 음성 듣기(1회만)', playing:'재생 중…', played:'✓ 재생 완료(다시 재생 불가)',
    listenNote:'음성은 각 문제마다 1회만 재생됩니다. 다시 재생하거나 빨리 감을 수 없습니다. 속도: {speed}x',
    resultTitle:'결과', score:'{score} / 61문항 정답', breakdown:'분야별',
    speedUsed:'리스닝 속도: {speed}x', speedNotTrue:'실제 시험(1.00x)보다 빠른 연습 속도에서의 점수입니다.',
    speedTrueNote:'실제 시험 속도(1.00x)에서의 점수입니다.',
    writingModels:'쓰기 모범 답안', summaryModel:'요약 모범 답안', opinionModel:'영작문 모범 답안',
    yourWriting:'내 답안', selfCheck:'쓰기는 자동 채점하지 않습니다. 모범 답안과 비교하며 내용, 구성, 단어 수를 스스로 확인하세요.',
    explanation:'해설', script:'리스닝 스크립트', correctAnswer:'정답', yourAnswer:'내 답',
    noAnswer:'미답변', correct:'○ 정답', wrong:'× 오답',
    backMockMenu:'모의시험 메뉴로 돌아가기', backLessonsBtn:'레슨으로 돌아가기'
  },
  th: {
    title:'ข้อสอบจำลองต้นฉบับ', subtitle:'ข้อสอบจำลองนี้เป็นโจทย์ต้นฉบับทั้งหมด ไม่ใช่ข้อสอบ Eiken จริง รูปแบบ จำนวนข้อ และเวลาตรงกับสอบจริง',
    foot:'※ นี่คือการฝึกด้วยโจทย์ต้นฉบับ การสอบ Eiken จริงตัดสินผ่าน/ไม่ผ่านด้วยคะแนน CSE จึงตัดสินจากจำนวนข้อที่ถูกอย่างเดียวไม่ได้',
    backLessons:'← กลับไปบทเรียน', language:'ภาษา',
    gradeLabel:'เลือกระดับ', comingSoon:'เร็ว ๆ นี้', available:'ทำได้เลย',
    speedTitle:'ความเร็วเสียงฟัง', speedDefault:'ค่าเริ่มต้น', speedTrue:'ความเร็วสอบจริง',
    speedNote:'1.00x คือความเร็วสอบจริง 1.25x / 1.50x คือความเร็วฝึกที่เร็วกว่าสอบจริง หากต้องการวัดใกล้สอบจริงที่สุดให้ใช้ 1.00x',
    speedCurrent:'ความเร็วที่เลือก: {speed}x',
    startNote:'อ่าน+เขียน 85 นาที ／ ฟังประมาณ 25 นาที (แต่ละข้อเล่น 1 ครั้ง) ／ ปรนัย 61 ข้อ + เขียน 2 ชิ้น',
    fixedExam:'ข้อสอบจำลอง {n}', randomExam:'ข้อสอบจำลองสุ่ม', randomNote:'สุ่มโจทย์จากคลังตามรูปแบบสอบจริง',
    examMeta:'ปรนัย 61 ข้อ + เขียน 2 ชิ้น · 85 นาที + ประมาณ 25 นาที', startWithSpeed:'เริ่มที่ความเร็ว {speed}x',
    originalBadge:'โจทย์ต้นฉบับ',
    sec1:'ส่วนที่ 1　เติมคำในประโยคสั้น (17 ข้อ)', sec2:'ส่วนที่ 2　เติมคำในบทความ (6 ข้อ)',
    sec2passage:'บทความ {n}', sec3a:'ส่วนที่ 3A　อีเมล (3 ข้อ)', sec3b:'ส่วนที่ 3B　บทความอธิบาย (5 ข้อ)',
    sec4:'ส่วนที่ 4　สรุปภาษาอังกฤษ (45–55 คำ)', sec5:'ส่วนที่ 5　เรียงความ (80–100 คำ)',
    secL1:'ฟังส่วนที่ 1　บทสนทนา (15 ข้อ · เล่นข้อละ 1 ครั้ง)', secL2:'ฟังส่วนที่ 2　บทความ (15 ข้อ · เล่นข้อละ 1 ครั้ง)',
    words:'{n} คำ ({min}–{max} คำ)', inRange:'อยู่ในช่วงที่กำหนด', outRange:'อยู่นอกช่วงที่กำหนด', writeHere:'เขียนภาษาอังกฤษที่นี่…',
    timerWritten:'ส่วนเขียนเหลือ', timerListening:'ส่วนฟังเหลือ', answered:'ตอบแล้ว {done} / 61',
    goListening:'จบส่วนเขียน ไปส่วนฟัง ▶', submit:'ส่งและตรวจคะแนน',
    submitConfirm:'ยังมี {n} ข้อที่ยังไม่ตอบ ส่งเลยไหม?', timeUp:'หมดเวลา',
    playOnce:'▶ ฟังเสียง (เพียง 1 ครั้ง)', playing:'กำลังเล่น…', played:'✓ เล่นแล้ว (เล่นซ้ำไม่ได้)',
    listenNote:'เสียงแต่ละข้อเล่นได้เพียง 1 ครั้ง เล่นซ้ำหรือเลื่อนไปข้างหน้าไม่ได้ ความเร็ว: {speed}x',
    resultTitle:'ผลลัพธ์', score:'ถูก {score} / 61 ข้อ', breakdown:'แยกตามส่วน',
    speedUsed:'ความเร็วฟัง: {speed}x', speedNotTrue:'นี่คือคะแนนที่ความเร็วฝึกซึ่งเร็วกว่าสอบจริง (1.00x)',
    speedTrueNote:'นี่คือคะแนนที่ความเร็วสอบจริง (1.00x)',
    writingModels:'ตัวอย่างคำตอบงานเขียน', summaryModel:'ตัวอย่างบทสรุป', opinionModel:'ตัวอย่างเรียงความ',
    yourWriting:'คำตอบของคุณ', selfCheck:'งานเขียนไม่ตรวจอัตโนมัติ โปรดเทียบกับตัวอย่างและตรวจเนื้อหา โครงสร้าง และจำนวนคำด้วยตนเอง',
    explanation:'คำอธิบาย', script:'บทฟัง', correctAnswer:'คำตอบที่ถูก', yourAnswer:'คำตอบของคุณ',
    noAnswer:'ยังไม่ตอบ', correct:'○ ถูก', wrong:'× ผิด',
    backMockMenu:'กลับไปเมนูข้อสอบจำลอง', backLessonsBtn:'กลับไปบทเรียน'
  },
  'pt-BR': {
    title:'Simulado original', subtitle:'Todas as questões deste simulado são originais, não são questões reais do Eiken. Formato, número de questões e tempo seguem a prova real.',
    foot:'※ Isto é treino com questões originais. A aprovação no Eiken real é decidida pela nota CSE, por isso não dá para julgar só pelo número de acertos.',
    backLessons:'← Voltar às lições', language:'Idioma',
    gradeLabel:'Escolha o nível', comingSoon:'Em breve', available:'Disponível agora',
    speedTitle:'Velocidade do áudio de listening', speedDefault:'Padrão', speedTrue:'Velocidade da prova real',
    speedNote:'1.00x é a velocidade da prova real. 1.25x / 1.50x são velocidades de treino mais rápidas. Para medir o mais perto da prova real, use 1.00x.',
    speedCurrent:'Velocidade escolhida: {speed}x',
    startNote:'Leitura + Escrita 85 min ／ Listening cerca de 25 min (cada questão toca 1 vez) ／ 61 questões + 2 redações',
    fixedExam:'Simulado {n}', randomExam:'Simulado aleatório', randomNote:'Questões aleatórias do banco, no formato da prova real',
    examMeta:'61 questões + 2 redações · 85 min + cerca de 25 min', startWithSpeed:'Começar a {speed}x',
    originalBadge:'Questão original',
    sec1:'Parte 1　Completar frases curtas (17 questões)', sec2:'Parte 2　Completar textos (6 questões)',
    sec2passage:'Texto {n}', sec3a:'Parte 3A　E-mail (3 questões)', sec3b:'Parte 3B　Texto explicativo (5 questões)',
    sec4:'Parte 4　Resumo em inglês (45–55 palavras)', sec5:'Parte 5　Redação (80–100 palavras)',
    secL1:'Listening parte 1　Diálogos (15 questões · toca 1 vez)', secL2:'Listening parte 2　Textos (15 questões · toca 1 vez)',
    words:'{n} palavras ({min}–{max} palavras)', inRange:'Dentro do limite', outRange:'Fora do limite', writeHere:'Escreva em inglês aqui…',
    timerWritten:'Escrita restante', timerListening:'Listening restante', answered:'Respondidas {done} / 61',
    goListening:'Terminar a escrita e ir ao listening ▶', submit:'Enviar e corrigir',
    submitConfirm:'Ainda há {n} questões sem resposta. Enviar mesmo assim?', timeUp:'Tempo esgotado',
    playOnce:'▶ Ouvir o áudio (só 1 vez)', playing:'Tocando…', played:'✓ Já tocou (não repete)',
    listenNote:'O áudio de cada questão toca só 1 vez. Não dá para repetir nem avançar. Velocidade: {speed}x',
    resultTitle:'Resultado', score:'{score} / 61 questões certas', breakdown:'Por parte',
    speedUsed:'Velocidade do listening: {speed}x', speedNotTrue:'Esta é a nota numa velocidade de treino mais rápida que a prova real (1.00x).',
    speedTrueNote:'Esta é a nota na velocidade da prova real (1.00x).',
    writingModels:'Respostas modelo de escrita', summaryModel:'Resumo modelo', opinionModel:'Redação modelo',
    yourWriting:'Sua resposta', selfCheck:'A escrita não é corrigida automaticamente. Compare com o modelo e confira conteúdo, estrutura e número de palavras.',
    explanation:'Explicação', script:'Roteiro do listening', correctAnswer:'Resposta certa', yourAnswer:'Sua resposta',
    noAnswer:'Sem resposta', correct:'○ Certa', wrong:'× Errada',
    backMockMenu:'Voltar ao menu do simulado', backLessonsBtn:'Voltar às lições'
  }
  };

  var GRADES = [
    { code:'5', stage:1, available:false }, { code:'4', stage:2, available:false },
    { code:'3', stage:3, available:false }, { code:'pre2', stage:4, available:false },
    { code:'pre2plus', stage:5, available:false }, { code:'2', stage:6, available:true },
    { code:'pre1', stage:7, available:false }, { code:'1', stage:8, available:false }
  ];
  var SPEEDS = [1, 1.25, 1.5];

  function lang() {
    if (typeof window !== 'undefined' && window.EikenI18n) return window.EikenI18n.getLang();
    return 'ja';
  }
  function t(key, vars) {
    var s = (DICT[lang()] && DICT[lang()][key]) || DICT.ja[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(String(vars[k])); });
    return s;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c];
    });
  }
  function formatTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  }
  function wordCount(s) { return (String(s || '').trim().match(/\S+/g) || []).length; }
  function pick(a, n) {
    var l = a.slice();
    for (var i = l.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = l[i]; l[i] = l[j]; l[j] = tmp;
    }
    return l.slice(0, n);
  }
  function randomExam(pool) {
    var p = pool || window.MOCK_POOL;
    var idiom = p.short.filter(function (q) { return q.itemType === 'idiom'; });
    var other = p.short.filter(function (q) { return q.itemType !== 'idiom'; });
    var short = pick(other, 10).concat(pick(idiom, 7));
    return {
      id:'RANDOM', grade:'2級', title:'2級 ランダム模擬試験',
      timing:{ readingWritingMin:85, listeningMin:25 },
      short:short, cloze:pick(p.cloze, 2),
      email:pick(p.email, 1)[0], expository:pick(p.expository, 1)[0],
      writingSummary:pick(p.writingSummary, 1)[0], writingOpinion:pick(p.writingOpinion, 1)[0],
      listeningDialogue:pick(p.listeningDialogue, 15), listeningMonologue:pick(p.listeningMonologue, 15)
    };
  }
  /* Flat MCQ list with section keys: s1 17, s2 6, s3a 3, s3b 5, l1 15, l2 15 = 61 */
  function mcqList(e) {
    var out = [], n = 0;
    function add(q, section, extra) {
      var item = { key:'q' + (++n), num:n, q:q.q || q.question, options:q.options,
        answer:q.answer, explanation_ja:q.explanation_ja, section:section };
      if (extra) Object.keys(extra).forEach(function (k) { item[k] = extra[k]; });
      out.push(item);
    }
    e.short.forEach(function (q) { add(q, 's1'); });
    e.cloze.forEach(function (c) { c.questions.forEach(function (q) { add(q, 's2'); }); });
    e.email.questions.forEach(function (q) { add(q, 's3a'); });
    e.expository.questions.forEach(function (q) { add(q, 's3b'); });
    e.listeningDialogue.forEach(function (q) { add(q, 'l1', { audio:q.audio, script:q.script }); });
    e.listeningMonologue.forEach(function (q) { add(q, 'l2', { audio:q.audio, script:q.script }); });
    return out;
  }
  function sectionLabel(section) {
    return t({ s1:'sec1', s2:'sec2', s3a:'sec3a', s3b:'sec3b', l1:'secL1', l2:'secL2' }[section]);
  }
  /* Listening single-play lock (pure state, unit-testable). */
  function createPlayLock() {
    var played = {}, playing = {};
    return {
      canPlay: function (key) { return !played[key] && !playing[key]; },
      begin: function (key) {
        if (played[key] || playing[key]) return false;
        playing[key] = true; played[key] = true; return true;
      },
      finish: function (key) { delete playing[key]; },
      isPlayed: function (key) { return !!played[key]; },
      isPlaying: function (key) { return !!playing[key]; }
    };
  }

  var api = { DICT:DICT, GRADES:GRADES, SPEEDS:SPEEDS, t:t, formatTime:formatTime,
    wordCount:wordCount, randomExam:randomExam, mcqList:mcqList, createPlayLock:createPlayLock };
  if (typeof window !== 'undefined') window.MockExam = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document === 'undefined') return;

  var speed = 1.25;
  try {
    var saved = parseFloat(localStorage.getItem('mockSpeed') || '1.25');
    if (SPEEDS.indexOf(saved) >= 0) speed = saved;
  } catch (e) { /* default 1.25 */ }
  var phase = 'menu'; /* menu | exam | result */
  var exam = null, examName = '', answers = {}, writing = { summary:'', opinion:'' };
  var speedUsed = speed, lock = createPlayLock();
  var writtenDeadline = 0, listeningDeadline = 0, timerInt = null, timerMode = 'written';

  function gradeName(g) {
    if (window.EikenI18n && window.EikenI18n.gradeName) return window.EikenI18n.gradeName(g.stage);
    return g.code;
  }
  function speedText(v) { return v.toFixed(2); }
  function renderChrome() {
    document.title = t('title') + '（' + gradeName(GRADES[5]) + '）';
    document.getElementById('mock-title').textContent = t('title') + '（' + gradeName(GRADES[5]) + '）';
    document.getElementById('mock-subtitle').textContent = t('subtitle');
    document.getElementById('mock-foot').textContent = t('foot');
    document.getElementById('back-lessons').textContent = t('backLessons');
    document.getElementById('lang-btn').textContent = t('language');
  }
  function renderLangPicker() {
    var menu = document.getElementById('lang-menu');
    if (!menu || !window.EikenI18n) return;
    menu.innerHTML = '';
    window.EikenI18n.LANGS.forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'lang-opt' + (l.code === window.EikenI18n.getLang() ? ' active' : '');
      b.textContent = l.label;
      b.addEventListener('click', function () {
        window.EikenI18n.setLang(l.code);
        menu.style.display = 'none';
      });
      menu.appendChild(b);
    });
  }

  function renderMenu() {
    var h = '';
    h += '<h2 class="sec">' + esc(t('gradeLabel')) + '</h2><div class="grade-row">';
    GRADES.forEach(function (g) {
      if (g.available) {
        h += '<button type="button" class="grade-btn active" aria-pressed="true">' +
          esc(gradeName(g)) + ' · ' + esc(t('available')) + '</button>';
      } else {
        h += '<button type="button" class="grade-btn" disabled aria-disabled="true">' +
          esc(gradeName(g)) + ' · ' + esc(t('comingSoon')) + '</button>';
      }
    });
    h += '</div>';
    h += '<div class="card"><h3 class="sub" style="margin-top:0">' + esc(t('speedTitle')) + '</h3>';
    h += '<div class="speed-row">' + SPEEDS.map(function (v) {
      var tag = v === 1 ? '（' + t('speedTrue') + '）' : (v === 1.25 ? '（' + t('speedDefault') + '）' : '');
      return '<label><input type="radio" name="mock-speed" value="' + v + '"' +
        (speed === v ? ' checked' : '') + '> ' + speedText(v) + 'x' + esc(tag) + '</label>';
    }).join('') + '</div>';
    h += '<p class="note">' + esc(t('speedCurrent', { speed:speedText(speed) })) + ' ' + esc(t('speedNote')) + '</p></div>';
    h += '<p><span class="badge">' + esc(t('originalBadge')) + '</span> ' + esc(t('startNote')) + '</p>';
    h += '<div class="start-grid">';
    window.MOCK_FIXED.forEach(function (e, i) {
      h += '<button type="button" class="start-card" data-start="' + i + '">' +
        '<span class="sname">' + esc(gradeName(GRADES[5])) + ' ' + esc(t('fixedExam', { n:i + 1 })) + '</span>' +
        '<span class="smeta">' + esc(t('examMeta')) + '<br>' + esc(t('startWithSpeed', { speed:speedText(speed) })) + '</span></button>';
    });
    h += '<button type="button" class="start-card random" data-start="-1">' +
      '<span class="sname">🎲 ' + esc(gradeName(GRADES[5])) + ' ' + esc(t('randomExam')) + '</span>' +
      '<span class="smeta">' + esc(t('randomNote')) + '<br>' + esc(t('examMeta')) + '<br>' +
      esc(t('startWithSpeed', { speed:speedText(speed) })) + '</span></button>';
    h += '</div>';
    document.getElementById('app').innerHTML = h;
    document.querySelectorAll('input[name="mock-speed"]').forEach(function (r) {
      r.addEventListener('change', function () {
        speed = parseFloat(r.value);
        try { localStorage.setItem('mockSpeed', String(speed)); } catch (e) {}
        render();
      });
    });
    document.querySelectorAll('[data-start]').forEach(function (b) {
      b.addEventListener('click', function () { start(parseInt(b.getAttribute('data-start'), 10)); });
    });
  }

  function qCard(q) {
    var h = '<div class="card" id="card-' + q.key + '"><div class="qhead"><span class="qn">(' + q.num + ')</span></div>';
    if (q.audio) {
      var played = lock.isPlayed(q.key), playing = lock.isPlaying(q.key);
      h += '<button type="button" class="play-btn' + (played && !playing ? ' played' : '') +
        '" data-play="' + q.key + '" data-src="' + esc(q.audio) + '"' + (played ? ' disabled' : '') + '>' +
        esc(playing ? t('playing') : (played ? t('played') : t('playOnce'))) + '</button>';
    }
    h += '<p class="stem">' + esc(q.q) + '</p><div class="opts">';
    q.options.forEach(function (o, i) {
      h += '<label><input type="radio" name="' + q.key + '" value="' + i + '"' +
        (answers[q.key] === i ? ' checked' : '') + '> <span>' + (i + 1) + '. ' + esc(o) + '</span></label>';
    });
    h += '</div></div>';
    return h;
  }
  function wcHtml(id, text, min, max) {
    var n = wordCount(text), inRange = n >= min && n <= max;
    return '<p class="wc ' + (inRange ? 'in-range' : 'out-range') + '" id="' + id + '">' +
      esc(t('words', { n:n, min:min, max:max })) + ' · ' + esc(inRange ? t('inRange') : t('outRange')) + '</p>';
  }

  function renderExam() {
    var list = mcqList(exam);
    var done = list.filter(function (q) { return answers[q.key] !== undefined; }).length;
    var h = '<div class="controls" id="mock-controls">' +
      '<span class="timer-label" id="timer-label">' + esc(t(timerMode === 'listening' ? 'timerListening' : 'timerWritten')) + '</span>' +
      '<span class="timer" id="timer">' + formatTime(timerMode === 'listening' ? 25 * 60 : 85 * 60) + '</span>' +
      '<div class="progress"><div id="prog-bar" style="width:' + Math.round(done / 61 * 100) + '%"></div></div>' +
      '<span id="prog-text">' + esc(t('answered', { done:done })) + '</span>' +
      '<span class="note">' + esc(t('speedCurrent', { speed:speedText(speedUsed) })) + '</span>' +
      '<button type="button" class="sub" id="go-listening">' + esc(t('goListening')) + '</button></div>';
    h += '<p><span class="badge">' + esc(t('originalBadge')) + '</span> <b>' + esc(examName) + '</b> · ' + esc(t('startNote')) + '</p>';
    h += '<h2 class="sec">' + esc(t('sec1')) + '</h2>' + list.slice(0, 17).map(qCard).join('');
    h += '<h2 class="sec">' + esc(t('sec2')) + '</h2>';
    exam.cloze.forEach(function (c, ci) {
      h += '<h3 class="sub">' + esc(t('sec2passage', { n:ci + 1 })) + (c.title ? ' — ' + esc(c.title) : '') + '</h3>' +
        '<div class="passage">' + esc(c.text) + '</div>' +
        list.slice(17 + ci * 3, 20 + ci * 3).map(qCard).join('');
    });
    h += '<h2 class="sec">' + esc(t('sec3a')) + '</h2>' +
      '<div class="passage">' + esc(exam.email.text) + '</div>' + list.slice(23, 26).map(qCard).join('');
    h += '<h2 class="sec">' + esc(t('sec3b')) + '</h2>' +
      '<div class="passage">' + esc(exam.expository.text) + '</div>' + list.slice(26, 31).map(qCard).join('');
    h += '<h2 class="sec">' + esc(t('sec4')) + '</h2>' +
      '<p class="stem">' + esc(exam.writingSummary.instruction || '') + '</p>' +
      '<div class="passage">' + esc(exam.writingSummary.passage) + '</div>' +
      '<textarea id="write-summary" placeholder="' + esc(t('writeHere')) + '">' + esc(writing.summary) + '</textarea>' +
      wcHtml('wc-summary', writing.summary, 45, 55);
    h += '<h2 class="sec">' + esc(t('sec5')) + '</h2>' +
      '<p class="stem">' + esc(exam.writingOpinion.prompt || exam.writingOpinion.topic || '') + '</p>' +
      '<textarea id="write-opinion" placeholder="' + esc(t('writeHere')) + '">' + esc(writing.opinion) + '</textarea>' +
      wcHtml('wc-opinion', writing.opinion, 80, 100);
    h += '<div id="listening-start"></div>';
    h += '<h2 class="sec sec-listening">' + esc(t('secL1')) + '</h2>' +
      '<p class="note">' + esc(t('listenNote', { speed:speedText(speedUsed) })) + '</p>' +
      list.slice(31, 46).map(qCard).join('');
    h += '<h2 class="sec sec-listening">' + esc(t('secL2')) + '</h2>' +
      '<p class="note">' + esc(t('listenNote', { speed:speedText(speedUsed) })) + '</p>' +
      list.slice(46, 61).map(qCard).join('');
    h += '<div class="nav-row"><button type="button" class="bigbtn" id="submit-btn">' + esc(t('submit')) + '</button></div>';
    document.getElementById('app').innerHTML = h;

    list.forEach(function (q) {
      document.querySelectorAll('input[name="' + q.key + '"]').forEach(function (r) {
        r.addEventListener('change', function () {
          answers[q.key] = parseInt(r.value, 10);
          updateProgress();
        });
      });
    });
    document.querySelectorAll('[data-play]').forEach(function (b) {
      b.addEventListener('click', function () { playOnce(b); });
    });
    bindWriting('write-summary', 'summary', 'wc-summary', 45, 55);
    bindWriting('write-opinion', 'opinion', 'wc-opinion', 80, 100);
    document.getElementById('go-listening').addEventListener('click', function () {
      enterListening();
      var el = document.getElementById('listening-start');
      if (el) el.scrollIntoView({ behavior:'smooth', block:'start' });
    });
    document.getElementById('submit-btn').addEventListener('click', submit);
    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) enterListening(); });
      }, { threshold:0.1 });
      var target = document.getElementById('listening-start');
      if (target) obs.observe(target);
    }
    tickTimer();
  }
  function bindWriting(id, field, wcId, min, max) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', function () {
      writing[field] = el.value;
      var wc = document.getElementById(wcId);
      if (wc) wc.outerHTML = wcHtml(wcId, el.value, min, max);
    });
  }
  function updateProgress() {
    var list = mcqList(exam);
    var done = list.filter(function (q) { return answers[q.key] !== undefined; }).length;
    var bar = document.getElementById('prog-bar'), txt = document.getElementById('prog-text');
    if (bar) bar.style.width = Math.round(done / 61 * 100) + '%';
    if (txt) txt.textContent = t('answered', { done:done });
  }
  function playOnce(btn) {
    var key = btn.getAttribute('data-play');
    if (!lock.begin(key)) return false; /* second play blocked */
    btn.disabled = true;
    btn.textContent = t('playing');
    var audio = new Audio(btn.getAttribute('data-src'));
    audio.playbackRate = speedUsed;
    if ('preservesPitch' in audio) audio.preservesPitch = true;
    function done() {
      lock.finish(key);
      btn.disabled = true;
      btn.classList.add('played');
      btn.textContent = t('played');
    }
    audio.addEventListener('ended', done);
    audio.addEventListener('error', done);
    var p = audio.play();
    if (p && p.catch) p.catch(done);
    return true;
  }
  function enterListening() {
    if (phase !== 'exam' || timerMode === 'listening') return;
    timerMode = 'listening';
    if (!listeningDeadline) listeningDeadline = Date.now() + 25 * 60 * 1000;
    var label = document.getElementById('timer-label');
    if (label) label.textContent = t('timerListening');
    tickTimer();
  }
  function tickTimer() {
    var el = document.getElementById('timer');
    if (!el || phase !== 'exam') return;
    var deadline = timerMode === 'listening' ? listeningDeadline : writtenDeadline;
    var left = Math.max(0, Math.round((deadline - Date.now()) / 1000));
    el.textContent = formatTime(left) + (left === 0 ? ' · ' + t('timeUp') : '');
    el.classList.toggle('low', left <= 300);
  }

  function renderResult() {
    var list = mcqList(exam), score = 0, bySec = {};
    list.forEach(function (q) {
      var ok = answers[q.key] === q.answer;
      if (ok) score++;
      bySec[q.section] = bySec[q.section] || [0, 0];
      bySec[q.section][1]++;
      if (ok) bySec[q.section][0]++;
    });
    var h = '<div class="result"><div>' + esc(t('resultTitle')) + ' · ' + esc(examName) + '</div>' +
      '<div class="big">' + esc(t('score', { score:score })) + '</div>' +
      '<p>' + esc(t('speedUsed', { speed:speedText(speedUsed) })) + ' ' +
      esc(speedUsed === 1 ? t('speedTrueNote') : t('speedNotTrue')) + '</p>' +
      '<h3 class="sub">' + esc(t('breakdown')) + '</h3>';
    ['s1', 's2', 's3a', 's3b', 'l1', 'l2'].forEach(function (sec) {
      var v = bySec[sec];
      h += '<div class="rr-row"><div class="rr-lab"><span>' + esc(sectionLabel(sec)) + '</span>' +
        '<span>' + v[0] + ' / ' + v[1] + '</span></div>' +
        '<div class="rr-bar"><div style="width:' + Math.round(v[0] / v[1] * 100) + '%"></div></div></div>';
    });
    h += '</div>';
    h += '<h2 class="sec">' + esc(t('writingModels')) + '</h2>' +
      '<p class="note">' + esc(t('selfCheck')) + '</p>' +
      '<h3 class="sub">' + esc(t('summaryModel')) + '</h3>' +
      '<div class="own"><b>' + esc(t('yourWriting')) + '（' + wordCount(writing.summary) + '）</b>\n' + esc(writing.summary || t('noAnswer')) + '</div>' +
      '<div class="model">' + esc(exam.writingSummary.model) + '</div>' +
      '<h3 class="sub">' + esc(t('opinionModel')) + '</h3>' +
      '<div class="own"><b>' + esc(t('yourWriting')) + '（' + wordCount(writing.opinion) + '）</b>\n' + esc(writing.opinion || t('noAnswer')) + '</div>' +
      '<div class="model">' + esc(exam.writingOpinion.model) + '</div>';
    h += '<h2 class="sec">' + esc(t('explanation')) + '</h2>';
    list.forEach(function (q) {
      var ok = answers[q.key] === q.answer;
      h += '<div class="card ' + (ok ? 'ok' : 'ng') + '"><div class="qhead"><span class="qn">(' + q.num + ') ' +
        esc(sectionLabel(q.section)) + '</span><span class="mark">' + esc(ok ? t('correct') : t('wrong')) + '</span></div>' +
        '<p class="stem">' + esc(q.q) + '</p><div class="opts">';
      q.options.forEach(function (o, i) {
        var cls = i === q.answer ? 'correct' : (answers[q.key] === i ? 'wrongsel' : '');
        h += '<label class="' + cls + '"><input type="radio" disabled' +
          (answers[q.key] === i ? ' checked' : '') + '> <span>' + (i + 1) + '. ' + esc(o) + '</span></label>';
      });
      h += '</div><p class="note">' + esc(t('correctAnswer')) + ': ' + (q.answer + 1) + '. ' + esc(q.options[q.answer]) +
        ' ／ ' + esc(t('yourAnswer')) + ': ' +
        (answers[q.key] === undefined ? esc(t('noAnswer')) : (answers[q.key] + 1) + '. ' + esc(q.options[answers[q.key]])) + '</p>';
      if (q.explanation_ja) h += '<div class="expl">' + esc(q.explanation_ja) + '</div>';
      if (q.script) {
        h += '<details class="script"><summary>' + esc(t('script')) + '</summary>' +
          q.script.map(function (s) { return '<p><b>' + esc(s.speaker) + ':</b> ' + esc(s.text) + '</p>'; }).join('') +
          '</details>';
      }
      h += '</div>';
    });
    h += '<div class="nav-row"><button type="button" class="bigbtn" id="back-menu-btn">' + esc(t('backMockMenu')) + '</button>' +
      '<a class="portal-pill" href="index.html">' + esc(t('backLessonsBtn')) + '</a></div>';
    document.getElementById('app').innerHTML = h;
    document.getElementById('back-menu-btn').addEventListener('click', function () {
      phase = 'menu'; exam = null; render(); window.scrollTo(0, 0);
    });
  }

  function render() {
    renderChrome();
    if (phase === 'menu') renderMenu();
    else if (phase === 'exam') renderExam();
    else renderResult();
  }
  function start(i) {
    exam = i < 0 ? randomExam() : window.MOCK_FIXED[i];
    examName = gradeName(GRADES[5]) + ' ' + (i < 0 ? t('randomExam') : t('fixedExam', { n:i + 1 }));
    answers = {}; writing = { summary:'', opinion:'' };
    speedUsed = speed; lock = createPlayLock();
    timerMode = 'written';
    writtenDeadline = Date.now() + 85 * 60 * 1000;
    listeningDeadline = 0;
    phase = 'exam';
    render();
    window.scrollTo(0, 0);
    clearInterval(timerInt);
    timerInt = setInterval(tickTimer, 1000);
  }
  function submit() {
    var list = mcqList(exam);
    var missing = list.filter(function (q) { return answers[q.key] === undefined; }).length;
    if (missing > 0 && !window.confirm(t('submitConfirm', { n:missing }))) return;
    phase = 'result';
    clearInterval(timerInt);
    render();
    window.scrollTo(0, 0);
  }

  document.getElementById('lang-btn').addEventListener('click', function () {
    var menu = document.getElementById('lang-menu');
    renderLangPicker();
    menu.style.display = menu.style.display === 'none' ? '' : 'none';
  });
  document.addEventListener('eiken-lang-changed', function () { render(); });
  render();
})();
