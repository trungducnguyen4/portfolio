export interface AssessmentOption {
  id: string;
  label: string;
  text: string;
  isCorrect: boolean;
  aiExplanation: string;
}

export interface AssessmentScenario {
  id: string;
  moduleName: string;
  level: string;
  approvedSource: string;
  bankStatus: 'approved' | 'draft';
  similarityScore: number;
  question: string;
  options: AssessmentOption[];
  revisionTopic: string;
  revisionAdvice: string;
}

export interface LessonPlanCriterion {
  key: string;
  label: string;
  question: string;
  status: 'good' | 'needs_improvement';
  feedback: string;
}

export interface LessonPlanScenario {
  id: string;
  title: string;
  topic: string;
  learnerProfile: string;
  objectives: string;
  methodology: string;
  stages: string[];
  assessment: string;
  strengths: string[];
  areasToImprove: string[];
  suggestions: string[];
  criteria: LessonPlanCriterion[];
  structuredJson: {
    learning_objectives: { status: string; feedback: string };
    learning_activities: { status: string; feedback: string };
    timing_and_pacing: { status: string; feedback: string };
    recommendations: string[];
    requires_trainer_review: boolean;
  };
}

export interface DemoTranscriptSegment {
  id: string;
  timeRange: string;
  stage: string;
  lessonPlanRef: string;
  speakerTurns: Array<{
    speaker: 'Trainee' | 'Students' | 'Note';
    text: string;
  }>;
  keyframeContext: string;
  aiEvidenceNote: string;
  reviewPromptForTrainer: string;
  needsAttention: boolean;
}

export interface ArchitectureNode {
  id: string;
  title: string;
  shortRole: string;
  layer: 'lms' | 'integration' | 'ai' | 'review' | 'ops';
  details: string;
  safeguards: string[];
}

export const SCOPE_ASSUMPTIONS = {
  badge: 'Concept Proposal & Interactive Prototype · Dành riêng cho phỏng vấn ETP TESOL',
  title: 'Phạm vi & Giả định Minh bạch',
  description:
    'Đây là đề xuất kiến trúc và bản mẫu tương tác (Interactive Prototype) được xây dựng từ thông tin công khai về đào tạo TESOL/TEFL của ETP và nội dung JD — không phải mô tả hệ thống nội bộ đã được ETP xác nhận. Trước khi triển khai thực tế, cần một giai đoạn Discovery ngắn để xác minh LMS hiện tại, bộ rubric, quy trình đánh giá của Trainer và nhu cầu ưu tiên.',
};

export const THREE_EVAL_STAGES = [
  {
    id: 'module-assessment',
    stageNumber: '01',
    title: 'Module Assessment',
    subtitle: 'Đánh giá trong quá trình học',
    automationLevel: 'Mức độ AI: Cao (Có kiểm duyệt)',
    badgeTone: 'blue' as const,
    summary:
      'Bài tập, câu hỏi lý thuyết và câu hỏi tình huống sư phạm theo từng module phương pháp giảng dạy.',
    aiCanDo: [
      'Tạo bản nháp câu hỏi (trắc nghiệm, tình huống, câu hỏi ngắn) từ tài liệu đã duyệt',
      'Giải thích lý do đáp án đúng / chưa phù hợp theo ngữ cảnh sư phạm',
      'Nhận diện lỗ hổng kiến thức và gợi ý học liệu ôn tập lại',
    ],
    humanRole: [
      'Đội ngũ học thuật kiểm duyệt câu hỏi, đáp án và mức độ phân hóa',
      'Không đưa câu hỏi AI tạo vào bài thi chính thức khi chưa phê duyệt',
    ],
  },
  {
    id: 'lesson-plan',
    stageNumber: '02',
    title: 'Lesson Plan Review',
    subtitle: 'Soạn giáo án thực hành',
    automationLevel: 'Mức độ AI: Cao (Draft chờ duyệt)',
    badgeTone: 'indigo' as const,
    summary:
      'Học viên thiết kế giáo án đầy đủ mục tiêu, đối tượng người học, phương pháp, hoạt động lớp và cách đánh giá.',
    aiCanDo: [
      'Kiểm tra tính đầy đủ cấu trúc giáo án theo template chuẩn của ETP',
      'Đối chiếu mục tiêu bài học (Objectives) với hoạt động thực tế',
      'Rà soát theo rubric đã duyệt và tạo nhận xét có cấu trúc (Strengths / Suggestions)',
    ],
    humanRole: [
      'Trainer xem lại bản nháp gợi ý, chỉnh sửa sắc thái sư phạm và xác nhận',
      'Chỉ hiển thị phản hồi chính thức cho học viên sau khi Trainer phê duyệt',
    ],
  },
  {
    id: 'teaching-demo',
    stageNumber: '03',
    title: 'Teaching Demo',
    subtitle: 'Thực hành đứng lớp',
    automationLevel: 'Giới hạn · Human-led Evaluation',
    badgeTone: 'amber' as const,
    summary:
      'Học viên thực hiện buổi dạy thử; Trainer trực tiếp quan sát, đánh giá tương tác lớp và năng lực nghề nghiệp.',
    aiCanDo: [
      'Chuyển bản ghi âm thành transcript kèm timestamp chính xác',
      'Tóm tắt bố cục buổi dạy và đối chiếu trình tự với Lesson Plan',
      'Gợi ý các mốc thời gian đáng chú ý để Trainer tiết kiệm thời gian tua video',
    ],
    humanRole: [
      'Trainer đánh giá ngôn ngữ cơ thể, bầu không khí lớp học và xử lý tình huống',
      'Không dùng LLM tự động chấm điểm; Trainer giữ toàn quyền kết luận chuyên môn',
    ],
  },
];

export const MODULE_ASSESSMENT_SCENARIOS: AssessmentScenario[] = [
  {
    id: 'grammar-present-perfect',
    moduleName: 'Module 3: Teaching Grammar (A2)',
    level: 'CEFR A2 · Pre-Intermediate',
    approvedSource: 'ETP TESOL Core Handbook · Unit 3.2 (Guided Discovery)',
    bankStatus: 'approved',
    similarityScore: 0.24,
    question:
      'A teacher wants to teach the Present Perfect tense to A2-level learners. Which activity would be the most appropriate to introduce the concept?',
    options: [
      {
        id: 'A',
        label: 'A',
        text: 'Write the formula "S + have/has + V3" on the board and ask students to copy and memorize 20 irregular verbs first.',
        isCorrect: false,
        aiExplanation:
          'Phương án A đi theo hướng deductive quá nặng tính lý thuyết ngay phần Lead-in. Với trình độ A2, việc ghi công thức và học thuộc bảng động từ bất quy tắc trước khi hiểu ngữ cảnh sử dụng dễ khiến học viên quá tải và không nắm được ý nghĩa kết nối quá khứ – hiện tại của thì Hiện tại hoàn thành.',
      },
      {
        id: 'B',
        label: 'B',
        text: 'Use a "Find Someone Who..." experience card with clear context photos (e.g., "Have you ever eaten pho?") before eliciting the form and meaning.',
        isCorrect: true,
        aiExplanation:
          'Chính xác! Theo tài liệu Unit 3.2 (Guided Discovery for A2), giới thiệu Present Perfect qua ngữ cảnh trải nghiệm thực tế ("Have you ever...?") giúp học viên hiểu ngay chức năng giao tiếp của thì (kinh nghiệm không rõ thời điểm cụ thể) trước khi rút ra cấu trúc và thực hành CCQs.',
      },
      {
        id: 'C',
        label: 'C',
        text: 'Give students a 400-word academic article containing multiple tenses and ask them to distinguish Past Simple vs. Present Perfect independently.',
        isCorrect: false,
        aiExplanation:
          'Văn bản học thuật 400 từ vượt quá ngưỡng tiếp thu (i+1) của học viên trình độ A2 và làm nhiễu mục tiêu trọng tâm ở giai đoạn giới thiệu kiến thức mới (Presentation stage).',
      },
      {
        id: 'D',
        label: 'D',
        text: 'Play a fast-paced native podcast without subtitles and test comprehension before explaining any target language.',
        isCorrect: false,
        aiExplanation:
          'Audio tốc độ tự nhiên không có scaffolding sẽ gây nản chí cho người học A2 và không giúp học viên quan sát rõ dạng thức "have/has + past participle" khi mới bắt đầu bài học.',
      },
    ],
    revisionTopic: 'Contextualization & Concept Checking Questions (CCQs)',
    revisionAdvice:
      'Gợi ý ôn tập: Xem lại mục 3.2.4 "Contextualizing Grammar before Form" & bộ 3 câu hỏi CCQ phân biệt Past Simple vs. Present Perfect.',
  },
  {
    id: 'classroom-stt',
    moduleName: 'Module 5: Classroom Management & STT',
    level: 'Mixed-Ability Teen Class',
    approvedSource: 'ETP TESOL Practice Guide · Unit 5.1 (Maximizing STT)',
    bankStatus: 'draft',
    similarityScore: 0.31,
    question:
      'During a 45-minute speaking lesson, you notice that two confident students dominate group discussions while quieter learners remain silent. What is the best immediate adjustment?',
    options: [
      {
        id: 'A',
        label: 'A',
        text: 'Stop the group activity and turn the class into a teacher-fronted lecture to ensure everyone hears correct English.',
        isCorrect: false,
        aiExplanation:
          'Chuyển sang giảng bài một chiều làm giảm nghiêm trọng Student Talking Time (STT) và không giải quyết được vấn đề học viên rụt rè cần môi trường an toàn để nói.',
      },
      {
        id: 'B',
        label: 'B',
        text: 'Assign structured roles inside smaller pairs/triads (e.g., Speaker, Prompt Keeper, Summarizer) and rotate roles every 3 minutes.',
        isCorrect: true,
        aiExplanation:
          'Chính xác! Theo Unit 5.1, việc chia nhóm nhỏ (pairs/triads) kèm phân vai rõ ràng tạo cơ chế tham gia công bằng (equal participation), giúp học viên rụt rè có nhiệm vụ cụ thể và thời lượng nói tăng lên rõ rệt.',
      },
      {
        id: 'C',
        label: 'C',
        text: 'Publicly point out the quiet students and require them to deliver a 2-minute solo speech in front of the whole class.',
        isCorrect: false,
        aiExplanation:
          'Yêu cầu nói đơn lẻ đột ngột trước cả lớp dễ làm tăng affective filter (rào cản tâm lý lo âu) cho học viên hướng nội.',
      },
      {
        id: 'D',
        label: 'D',
        text: 'Let the two strong students continue leading because it keeps the classroom energy lively.',
        isCorrect: false,
        aiExplanation:
          'Dù không khí lớp có vẻ sôi nổi, đa số học viên còn lại không đạt được mục tiêu thực hành giao tiếp (Lesson Objectives).',
      },
    ],
    revisionTopic: 'Scaffolding & Equal Participation Strategies',
    revisionAdvice:
      'Gợi ý ôn tập: Unit 5.1 – Kỹ thuật Think-Pair-Share và cân bằng Teacher Talking Time (TTT) vs. Student Talking Time (STT).',
  },
];

export const LESSON_PLAN_SCENARIOS: LessonPlanScenario[] = [
  {
    id: 'lp-present-perfect-draft',
    title: 'Giáo án A: Teaching Present Perfect (A2)',
    topic: 'Life Experiences — Present Perfect (Ever / Never)',
    learnerProfile: '14 học viên người lớn, trình độ A2, mục tiêu giao tiếp công sở & đời sống',
    objectives: 'Students will understand how to use the Present Perfect tense and complete grammar exercises.',
    methodology: 'PPP (Presentation - Practice - Production)',
    stages: [
      '00-08p: Warm-up (Teacher asks whole class about travel)',
      '08-25p: Presentation (Explain grammar rules + board examples)',
      '25-38p: Controlled Practice (Individual gap-fill worksheet)',
      '38-45p: Wrap-up & Homework check',
    ],
    assessment: 'Check answers on the gap-fill worksheet at minute 38.',
    strengths: [
      'Chủ đề Life Experiences gần gũi và phù hợp với nhóm học viên người lớn trình độ A2.',
      'Phân bổ bố cục khung PPP rõ ràng, đúng chuẩn trình tự sư phạm cơ bản.',
    ],
    areasToImprove: [
      'Mục tiêu ("understand how to use") chưa đo lường được (not measurable theo Bloom Taxonomy).',
      'Thiếu hoạt động Production / giao tiếp tương tác thực sự; học viên chủ yếu làm bài tập điền từ cá nhân.',
    ],
    suggestions: [
      'Viết lại Objective theo hướng đo lường: "By the end of the lesson, Ss will be able to ask and answer 3 experience questions using Have you ever...?"',
      'Chuyển 10 phút cuối thành hoạt động Pair-work phỏng vấn bạn cùng bàn để tăng Student Talking Time (STT).',
    ],
    criteria: [
      {
        key: 'objectives',
        label: 'Learning Objectives',
        question: 'Mục tiêu có rõ ràng, phù hợp và có thể quan sát/đánh giá không?',
        status: 'needs_improvement',
        feedback: 'Động từ "understand" quá chung chung, chưa chỉ rõ hành vi đầu ra học viên làm được sau buổi học.',
      },
      {
        key: 'profile',
        label: 'Learner Profile',
        question: 'Hoạt động có phù hợp độ tuổi, trình độ và nhu cầu người học?',
        status: 'good',
        feedback: 'Ngữ cảnh du lịch / trải nghiệm rất phù hợp người học trưởng thành trình độ A2.',
      },
      {
        key: 'methodology',
        label: 'Teaching Methodology',
        question: 'Phương pháp có phù hợp mục tiêu và nội dung bài học không?',
        status: 'good',
        feedback: 'Khung PPP phù hợp cho bài dạy ngữ pháp A2, tuy nhiên giai đoạn P3 (Production) đang bị bỏ trống.',
      },
      {
        key: 'activities',
        label: 'Learning Activities',
        question: 'Hoạt động có tạo cơ hội để học viên thực hành giao tiếp?',
        status: 'needs_improvement',
        feedback: 'Cần bổ sung hoạt động nói theo cặp (pair-work) thay vì chỉ làm worksheet cá nhân.',
      },
      {
        key: 'timing',
        label: 'Timing',
        question: 'Thời lượng các phần có hợp lý và khả thi?',
        status: 'good',
        feedback: 'Tổng 45 phút chia hợp lý, nhưng có thể rút Presentation xuống 12 phút để dành đất cho Production.',
      },
      {
        key: 'assessment',
        label: 'Assessment',
        question: 'Có cách kiểm tra xem học viên đạt mục tiêu hay chưa?',
        status: 'needs_improvement',
        feedback: 'Chấm gap-fill chỉ đo được độ chính xác mặt chữ (accuracy), chưa đánh giá được khả năng dùng thì trong hội thoại.',
      },
    ],
    structuredJson: {
      learning_objectives: {
        status: 'needs_improvement',
        feedback: 'The objectives ("understand how to use") are not sufficiently measurable.',
      },
      learning_activities: {
        status: 'needs_improvement',
        feedback: 'Activities are appropriate for A2 learners in topic, but lack communicative pair-work.',
      },
      timing_and_pacing: {
        status: 'good',
        feedback: '45-minute window is realistic; trim Presentation by 5 mins to create room for Production.',
      },
      recommendations: [
        'Rewrite objective using measurable action verbs (ask/answer in pair interview).',
        'Add a 10-minute pair-work speaking activity on personal life experiences.',
      ],
      requires_trainer_review: true,
    },
  },
  {
    id: 'lp-ordering-food-strong',
    title: 'Giáo án B: Ordering Food & Polite Requests (A2+)',
    topic: 'At a Restaurant — "Would you like... / Could I have..."',
    learnerProfile: '12 học viên thanh thiếu niên, trình độ A2+, thích hoạt động đóng vai (role-play)',
    objectives: 'By the end of the lesson, Ss will be able to order a 3-course meal using polite functional phrases in a 3-minute simulated café role-play.',
    methodology: 'Communicative Language Teaching (CLT) + Task-Based Scaffolding',
    stages: [
      '00-06p: Visual Menu Warm-up & Prediction in pairs',
      '06-16p: Model Dialogue Listening + Eliciting Functional Phrases',
      '16-28p: Controlled Drill (Substitution Menu Cards)',
      '28-40p: Café Role-play (Customer & Server rotation)',
      '40-45p: Delayed Error Correction & Quick Exit Ticket',
    ],
    assessment: 'Trainer/Peer observation checklist during Role-play + 2-question Exit Ticket.',
    strengths: [
      'Learning Objectives rất rõ ràng, đo lường được bằng sản phẩm đầu ra (3-minute simulated role-play).',
      'Chuỗi hoạt động có tính bắc cầu tốt (Scaffolding) từ nghe mẫu đến thực hành đóng vai.',
    ],
    areasToImprove: [
      'Cần ghi chú thêm phương án hỗ trợ (differentiation) nếu nhóm cặp nói xong sớm hơn dự kiến trong phần Role-play.',
    ],
    suggestions: [
      'Chuẩn bị thêm thẻ tình huống mở rộng (ví dụ: món ăn bị phục vụ nhầm / dị ứng thực phẩm) cho cặp hoàn thành nhanh.',
    ],
    criteria: [
      {
        key: 'objectives',
        label: 'Learning Objectives',
        question: 'Mục tiêu có rõ ràng, phù hợp và có thể quan sát/đánh giá không?',
        status: 'good',
        feedback: 'Mục tiêu cụ thể, đo lường được tiêu chí thành công trong ngữ cảnh giao tiếp thực tế.',
      },
      {
        key: 'profile',
        label: 'Learner Profile',
        question: 'Hoạt động có phù hợp độ tuổi, trình độ và nhu cầu người học?',
        status: 'good',
        feedback: 'Hình thức đóng vai (role-play) sát tâm lý học viên trẻ và trình độ A2+.',
      },
      {
        key: 'methodology',
        label: 'Teaching Methodology',
        question: 'Phương pháp có phù hợp mục tiêu và nội dung bài học không?',
        status: 'good',
        feedback: 'Áp dụng CLT nhất quán xuyên suốt các bước.',
      },
      {
        key: 'activities',
        label: 'Learning Activities',
        question: 'Hoạt động có tạo cơ hội để học viên thực hành?',
        status: 'good',
        feedback: 'Tối ưu được STT nhờ hoán đổi vai Customer / Server.',
      },
      {
        key: 'timing',
        label: 'Timing',
        question: 'Thời lượng các phần có hợp lý và khả thi?',
        status: 'needs_improvement',
        feedback: 'Nên dự phòng fast-finisher task trong khung 12 phút role-play để giữ nhịp lớp.',
      },
      {
        key: 'assessment',
        label: 'Assessment',
        question: 'Có cách kiểm tra xem học viên đạt mục tiêu hay chưa?',
        status: 'good',
        feedback: 'Kết hợp Observation Checklist + Delayed Error Correction hiệu quả.',
      },
    ],
    structuredJson: {
      learning_objectives: {
        status: 'good',
        feedback: 'Clear, observable performance objective aligned with A2+ functional language.',
      },
      learning_activities: {
        status: 'good',
        feedback: 'Role-play rotation effectively maximizes Student Talking Time.',
      },
      timing_and_pacing: {
        status: 'needs_improvement',
        feedback: 'Include a fast-finisher prompt for pairs completing the dialogue early.',
      },
      recommendations: [
        'Add optional complication cue cards (e.g., wrong order) for fast-finishing pairs.',
      ],
      requires_trainer_review: true,
    },
  },
];

export const TEACHING_DEMO_SEGMENTS: DemoTranscriptSegment[] = [
  {
    id: 'seg-opening',
    timeRange: '00:00 – 01:45',
    stage: 'Opening & Lead-in',
    lessonPlanRef: 'Khớp Stage 1 (Warm-up & Context Setting)',
    speakerTurns: [
      {
        speaker: 'Trainee',
        text: 'Good evening everyone! Look at these three photos on the slide — Ha Long Bay, sushi in Tokyo, and skydiving. Turn to your partner and guess: which one have I done before?',
      },
      {
        speaker: 'Students',
        text: '[Multiple voices discussing in pairs for ~40s] "Teacher went to Ha Long Bay!"',
      },
      {
        speaker: 'Note',
        text: 'Speaker diarization phát hiện tương tác 2 chiều ngắn ở 00:52; độ rõ âm thanh tốt.',
      },
    ],
    keyframeContext: 'Keyframe 00:25: Học viên nhìn slide hình ảnh trải nghiệm cá nhân; chỉ dùng minh họa bố cục, không suy diễn năng lực từ ảnh tĩnh.',
    aiEvidenceNote:
      'Transcript ghi nhận học viên giáo sinh đã giới thiệu chủ đề thông qua hình ảnh trực quan thay vì đọc thẳng tên thì ngữ pháp.',
    reviewPromptForTrainer:
      'Trainer quan sát trực tiếp: Ngữ điệu mở đầu có tự nhiên không? Giáo viên có giao tiếp bằng ánh mắt và bao quát hết cả lớp khi chia cặp?',
    needsAttention: false,
  },
  {
    id: 'seg-explanation',
    timeRange: '01:45 – 05:30',
    stage: 'Target Language & CCQs',
    lessonPlanRef: 'Khớp Stage 2 (Eliciting Form & Meaning)',
    speakerTurns: [
      {
        speaker: 'Trainee',
        text: 'Yes! I have visited Ha Long Bay. Notice I didn’t say "last year" or "in 2022" — did it happen in the past? Yes. Do we know the exact time? No! We focus on the life experience.',
      },
      {
        speaker: 'Trainee',
        text: 'So when we ask a friend about experience: "Have you ever visited...?" Let’s check — if I say "I visited Ha Long in 2024", is that Present Perfect?',
      },
      {
        speaker: 'Students',
        text: '"No, Past Simple!"',
      },
    ],
    keyframeContext: 'Keyframe 03:18: Slide timeline so sánh Past Simple vs Present Perfect đang hiển thị.',
    aiEvidenceNote:
      'Có sử dụng 2 câu hỏi Concept Checking Questions (CCQs) ở mốc 03:12 – 03:45 để kiểm tra mức độ hiểu nghĩa của người học.',
    reviewPromptForTrainer:
      'Trainer đánh giá chuyên môn: Tốc độ giảng giải ở phút 02:10–03:00 có phù hợp với trình độ A2 không? Có gọi học viên ít phát biểu trả lời CCQs hay không?',
    needsAttention: true,
  },
  {
    id: 'seg-transition',
    timeRange: '05:30 – 09:20',
    stage: 'Instruction Giving & Transition to Practice',
    lessonPlanRef: 'Khớp Stage 3 (Pair Activity Transition)',
    speakerTurns: [
      {
        speaker: 'Trainee',
        text: 'Okay now everyone take this handout, ask 3 classmates using Have you ever, write their names, and if they say yes ask one follow-up question in Past Simple, alright start now!',
      },
      {
        speaker: 'Note',
        text: 'Cảnh báo độ dài chỉ dẫn (05:35 – 06:05): 1 câu dồn nhiều mệnh đề liên tiếp, chưa ghi nhận Instruction Checking Questions (ICQs) trong transcript.',
      },
    ],
    keyframeContext: 'Keyframe 05:50: Học viên bắt đầu cầm phiếu bài tập nhưng có vài giây ngập ngừng nhìn nhau trước khi bắt đầu.',
    aiEvidenceNote:
      'Gợi ý Trainer xem lại đoạn 05:30 – 06:15: Đề bài được giao liên tục trong 1 lượt nói mà chưa có ICQs hoặc làm mẫu (Demoing) trước khi phát phiếu.',
    reviewPromptForTrainer:
      'Trainer kiểm chứng trên video: Thực tế học viên có hiểu nhầm yêu cầu ở giây 06:00 không? Phản ứng xử lý lớp của giáo sinh sau đó như thế nào?',
    needsAttention: true,
  },
];

export const LMS_COMPANION_NODES: ArchitectureNode[] = [
  {
    id: 'lms',
    title: 'Existing LMS',
    shortRole: 'Quản trị khóa học & Học viên',
    layer: 'lms',
    details: 'Giữ nguyên nền tảng LMS ETP đang vận hành (Moodle hoặc LMS nội bộ) cho quản lý tài khoản, khóa học, học liệu và tiến độ học viên. Không bắt buộc đập bỏ xây lại từ đầu.',
    safeguards: ['Tận dụng dữ liệu sẵn có', 'Giảm rủi ro gián đoạn vận hành'],
  },
  {
    id: 'connector',
    title: 'LMS Connector / Plugin',
    shortRole: 'Cầu nối giao diện & Sự kiện',
    layer: 'integration',
    details: 'Module tích hợp nhẹ (PHP plugin nếu dùng Moodle hoặc JS Widget/Webhook connector) truyền dữ liệu tối thiểu được cấp phép sang AI Service.',
    safeguards: ['Least-privilege token', 'Payload validation trước khi gửi'],
  },
  {
    id: 'api',
    title: 'AI Integration API',
    shortRole: 'Gateway Xác thực & Bảo vệ',
    layer: 'integration',
    details: 'Cổng API độc lập (Node.js / NestJS TypeScript) xử lý xác thực JWT/Session, kiểm tra quyền hạn theo vai trò (Student vs. Trainer), rate limit và validate file giáo án/bản ghi.',
    safeguards: ['Role-Based Access Control', 'File size & type guard', 'Rate Limiting'],
  },
  {
    id: 'orchestrator',
    title: 'AI Workflow Orchestrator',
    shortRole: 'Điều phối Model, RAG & Hàng đợi',
    layer: 'ai',
    details: 'Tách biệt logic AI khỏi LMS. Sử dụng Multi-provider LLM Gateway (Gemini / OpenAI) không khóa thiết kế vào 1 model, kết hợp Redis + BullMQ xử lý tác vụ dài và Speech-to-Text cho audio.',
    safeguards: ['Model-agnostic abstraction', 'Redis + BullMQ Async Queue', 'Bounded Retry'],
  },
  {
    id: 'kb',
    title: 'Approved Knowledge Base',
    shortRole: 'Tài liệu TESOL & Rubric chuẩn',
    layer: 'ai',
    details: 'Kho tri thức RAG chỉ index tài liệu khóa học và rubric đã được đội ngũ học thuật ETP phê duyệt và cho phép sử dụng, đảm bảo trích dẫn có căn cứ.',
    safeguards: ['Chỉ dùng tài liệu đã duyệt', 'Citation Grounding', 'Tránh hallucination'],
  },
  {
    id: 'validation',
    title: 'Schema Validation & Review Queue',
    shortRole: 'Kiểm soát chất lượng & Human Gate',
    layer: 'review',
    details: 'Kiểm tra JSON schema đầu ra (JSON repair / retry giới hạn). Lưu toàn bộ câu hỏi nháp và feedback AI vào hàng đợi Trainer Review Queue trước khi công bố.',
    safeguards: ['Strict JSON Schema Validation', 'Mandatory Trainer Approval'],
  },
];

export const LIFECYCLE_AUTOMATION_NODES: ArchitectureNode[] = [
  {
    id: 'crm',
    title: 'Marketing → CRM',
    shortRole: 'Ghi nhận Lead & Enrollment',
    layer: 'lms',
    details: 'Khi học viên đăng ký khóa TESOL và nhân viên tư vấn xác nhận hồ sơ, CRM phát sự kiện Enrollment Confirmed qua Webhook.',
    safeguards: ['Chuẩn hóa trạng thái Lead -> Enrolled', 'Đồng bộ tối thiểu trường PII'],
  },
  {
    id: 'int-svc',
    title: 'Integration Service',
    shortRole: 'Webhook Verify & Idempotency',
    layer: 'integration',
    details: 'Dịch vụ trung gian xác thực chữ ký HMAC/Webhook Secret, kiểm tra Idempotency Key để chống tạo trùng tài khoản khi CRM gửi lại sự kiện.',
    safeguards: ['HMAC Webhook Signature', 'Idempotency Key Lock', 'Correlation ID xuyên suốt'],
  },
  {
    id: 'payment',
    title: 'Payment Verification',
    shortRole: 'Đối soát Thanh toán An toàn',
    layer: 'ai',
    details: 'Kiểm tra trạng thái thanh toán thực tế với cổng thanh toán / kế toán trước khi kích hoạt quyền lợi học tập tự động.',
    safeguards: ['Out-of-order event handling', 'Automated discrepancy alert'],
  },
  {
    id: 'lms-enroll',
    title: 'LMS Auto-Enroll',
    shortRole: 'Tạo tài khoản & Gán khóa học',
    layer: 'review',
    details: 'Gọi API LMS để cấp tài khoản, gán đúng cohort/lớp học TESOL và mở khóa tài liệu Module 1 kèm timeout/retry an toàn.',
    safeguards: ['Bounded Retry & Dead-letter Queue', 'Partial-failure Reconciliation'],
  },
  {
    id: 'onboarding',
    title: 'Onboarding & Alumni Sync',
    shortRole: 'Gửi hướng dẫn & Đồng bộ CRM',
    layer: 'ops',
    details: 'Tự động gửi email/Zalo hướng dẫn nhập học và cập nhật trạng thái đồng bộ thành công về CRM, chuẩn bị dữ liệu hành trình học viên đến khi tốt nghiệp & Alumni.',
    safeguards: ['Delivery status logging', 'Audit trail minh bạch'],
  },
];

export const TECH_STACK_ITEMS = [
  { layer: 'LMS hiện tại', tech: 'Moodle hoặc LMS ETP đang dùng', note: 'Xác minh phiên bản & API sẵn có ở Phase 0' },
  { layer: 'LMS Connector', tech: 'PHP Plugin / Webhook Integration', note: 'Chỉ áp dụng module nhẹ khi LMS hỗ trợ' },
  { layer: 'Backend AI Service', tech: 'Node.js / NestJS (TypeScript)', note: 'Tách service riêng biệt, dễ bảo trì & mở rộng' },
  { layer: 'AI Models', tech: 'Gemini / OpenAI (Model-agnostic)', note: 'Chọn model theo độ phức tạp tác vụ để tối ưu chi phí' },
  { layer: 'Knowledge Retrieval', tech: 'Embeddings + Vector Search (Hybrid RAG)', note: 'Chỉ truy xuất đoạn tài liệu & rubric được phép dùng' },
  { layer: 'Async Processing', tech: 'Redis + Bull / BullMQ', note: 'Xử lý hàng đợi, retry có giới hạn & tách audio STT' },
  { layer: 'Data & Infra', tech: 'MySQL · REST/Webhooks · Docker · Nginx', note: 'Phù hợp hạ tầng Linux VPS hiện có của doanh nghiệp' },
];

export const ROADMAP_PHASES = [
  {
    phase: 'Phase 0',
    name: 'Discovery & Validation',
    duration: 'Tuần 1 – 2',
    focus: 'Khảo sát LMS hiện tại, bộ tài liệu TESOL, rubric, quy trình chấm của Trainer và yêu cầu bảo mật dữ liệu.',
    deliverable: 'Xác định pain point lớn nhất & chốt phạm vi MVP dựa trên thực tế (không giả định).',
  },
  {
    phase: 'Phase 1',
    name: 'Module Assessment MVP',
    duration: 'Tuần 3 – 5',
    focus: 'Xây dựng trợ lý tạo bản nháp câu hỏi & giải thích đáp án bám tài liệu cho 1 module thử nghiệm, kèm màn hình Trainer duyệt.',
    deliverable: 'Kiểm chứng độ chính xác học thuật và tỷ lệ câu hỏi được giảng viên chấp nhận.',
  },
  {
    phase: 'Phase 2',
    name: 'Lesson Plan Reviewer MVP',
    duration: 'Tuần 6 – 8',
    focus: 'Tích hợp luồng rà soát 1 loại Lesson Plan theo rubric đã duyệt của ETP; lưu feedback ở trạng thái chờ Trainer xác nhận.',
    deliverable: 'Đo mức tiết kiệm thời gian review giáo án và độ hữu ích với học viên.',
  },
  {
    phase: 'Phase 3',
    name: 'LMS Integration & Evaluation',
    duration: 'Tuần 9 – 10',
    focus: 'Gắn kết nối mượt mà vào LMS chính, hoàn thiện phân quyền, logging, theo dõi latency, chi phí và vòng phản hồi chỉnh sửa của Trainer.',
    deliverable: 'Workflow vận hành ổn định trong môi trường đào tạo thật.',
  },
  {
    phase: 'Phase 4',
    name: 'Teaching Demo Copilot Pilot',
    duration: 'Thử nghiệm mở rộng',
    focus: 'Áp dụng Speech-to-Text kèm timestamp & tổng hợp bằng chứng đối chiếu Lesson Plan cho một nhóm Trainer thử nghiệm.',
    deliverable: 'Đánh giá giá trị hỗ trợ quan sát trước khi nhân rộng toàn khóa.',
  },
  {
    phase: 'Phase 5',
    name: 'Ecosystem Expansion',
    duration: 'Dài hạn (Theo dữ liệu MVP)',
    focus: 'Mở rộng Learning Analytics, đồng bộ Student Lifecycle Automation (CRM ↔ Payment ↔ LMS) và công cụ đồng hành Alumni.',
    deliverable: 'Hệ sinh thái hỗ trợ trọn vẹn hành trình trở thành giáo viên chuyên nghiệp.',
  },
];

export const EVALUATION_METRICS = [
  {
    title: 'Thời gian Trainer review Lesson Plan',
    target: 'Giảm thời gian rà lỗi cấu trúc thủ công',
    why: 'Đo trực tiếp giá trị giải phóng sức lao động lặp lại cho đội ngũ chuyên môn.',
  },
  {
    title: 'Tỷ lệ Feedback AI được giữ lại / chỉnh sửa',
    target: 'Trainer Acceptance & Edit Distance',
    why: 'Phản ánh độ sát thực tế của rubric & prompt, không đo bằng số lượng token gọi AI.',
  },
  {
    title: 'Tỷ lệ Câu hỏi nháp đạt chuẩn duyệt',
    target: 'Academic Approval Rate',
    why: 'Đảm bảo chất lượng sư phạm trước khi câu hỏi đi vào ngân hàng chính thức.',
  },
  {
    title: 'Tỷ lệ Groundedness theo tài liệu',
    target: 'Bám sát 100% giáo trình & rubric ETP',
    why: 'Kiểm soát ảo giác (hallucination) và sai lệch phương pháp giảng dạy.',
  },
  {
    title: 'Mức độ tiến bộ qua nhiều lần thực hành',
    target: 'Cải thiện điểm rubric giữa các bản nộp',
    why: 'Thước đo cốt lõi cho thấy học viên thực sự học tốt hơn nhờ phản hồi kịp thời.',
  },
  {
    title: 'Độ tin cậy, Latency & Chi phí / lượt',
    target: 'Cost-per-Review & JSON Validation Pass',
    why: 'Giữ bài toán chi phí vận hành bền vững khi mở rộng số lượng học viên.',
  },
];

export const DISCOVERY_QUESTIONS = [
  {
    num: '01',
    question: 'LMS hiện tại của ETP được phát triển riêng hay dựa trên một nền tảng như Moodle?',
    intent: 'Công ty có cho phép mở rộng thông qua plugin, REST API hoặc Webhook tích hợp ngoài không?',
  },
  {
    num: '02',
    question: 'ETP hiện đã có tính năng AI nào trong LMS, và tính năng nào đang được sử dụng thường xuyên nhất?',
    intent: 'Tránh đề xuất trùng lặp và kế thừa ngay những điểm người dùng đã quen thuộc.',
  },
  {
    num: '03',
    question: 'Quy trình đánh giá Module Assessment, Lesson Plan và Demo Teaching hiện tại đang vận hành ra sao?',
    intent: 'Tìm hiểu bộ rubric thực tế của Trainer để AI bám đúng chuẩn học thuật của ETP.',
  },
  {
    num: '04',
    question: 'Vai trò vị trí này sẽ tập trung phát triển AI features cho LMS, tích hợp phần mềm nội bộ hay tự động hóa vận hành?',
    intent: 'Căn chỉnh ưu tiên kỹ thuật (LMS Companion vs. System Integration & Automation) đúng kỳ vọng của team.',
  },
  {
    num: '05',
    question: 'Công ty có đội ngũ kỹ thuật hoặc chuyên gia học thuật tham gia review cùng trong quá trình xây dựng AI không?',
    intent: 'Thiết kế quy trình Human-in-the-loop và vòng kiểm duyệt phù hợp nhân sự sẵn có.',
  },
  {
    num: '06',
    question: 'Nếu triển khai một MVP trong 1–3 tháng đầu, vấn đề nào ETP muốn ưu tiên giải quyết nhất?',
    intent: 'Xác định bài toán mang lại tác động rõ rệt nhất ngay từ giai đoạn thử nghiệm.',
  },
];
