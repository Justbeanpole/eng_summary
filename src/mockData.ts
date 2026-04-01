export interface Category {
    id: string;
    name: string;
}

export interface Script {
    id: string;
    category_id: string;
    title: string;
}

export interface ScriptLine {
    id: string;
    script_id: string;
    eng_text: string;
    kor_text: string;
}

export interface Expression {
    id: string;
    script_id: string;
    base_exp: string;
    match_exp: string;
    meaning: string;
}

export const mockCategories: Category[] = [
    { id: "c1", name: "만동" },
    { id: "c2", name: "RF" },
    { id: "c3", name: "Modern Family" },
    { id: "c4", name: "Pattern&Block" },
    { id: "c5", name: "기적의 10분 v-log" }
];

export const mockScripts: Script[] = [
    // 만동
    { id: "s1_1", category_id: "c1", title: "Get" },
    { id: "s1_2", category_id: "c1", title: "Give" },
    { id: "s1_3", category_id: "c1", title: "Take" },
    { id: "s1_4", category_id: "c1", title: "Go, Come, Do, Be" },
    { id: "s1_5", category_id: "c1", title: "Have" },
    { id: "s1_6", category_id: "c1", title: "Make" },
    { id: "s1_7", category_id: "c1", title: "Put" },
    { id: "s1_8", category_id: "c1", title: "Keep" },

    // RF
    { id: "s2_1", category_id: "c2", title: "School" },
    { id: "s2_2", category_id: "c2", title: "Hobby" },
    { id: "s2_3", category_id: "c2", title: "인사" },
    { id: "s2_4", category_id: "c2", title: "기본 표현" },
    { id: "s2_5", category_id: "c2", title: "기분 좋을 때" },
    { id: "s2_6", category_id: "c2", title: "대화" },
    { id: "s2_7", category_id: "c2", title: "Promise" },
    { id: "s2_8", category_id: "c2", title: "Launching the conversation" },
    { id: "s2_9", category_id: "c2", title: "친구 & 소개" },
    { id: "s2_10", category_id: "c2", title: "낙담 & 좌절" },
    { id: "s2_11", category_id: "c2", title: "위로 (물어보기 + 공감해주기)" },
    { id: "s2_12", category_id: "c2", title: "위로 (힘주기)" },
    { id: "s2_13", category_id: "c2", title: "열 받았을 때" },
    { id: "s2_14", category_id: "c2", title: "날씨" },
    { id: "s2_15", category_id: "c2", title: "시간 & 날짜" },
    { id: "s2_16", category_id: "c2", title: "동의 & 찬성" },
    { id: "s2_17", category_id: "c2", title: "중립 & 고민" },
    { id: "s2_18", category_id: "c2", title: "반대 & 거절" },
    { id: "s2_19", category_id: "c2", title: "Reflex" },
    { id: "s2_20", category_id: "c2", title: "Health" },
    { id: "s2_21", category_id: "c2", title: "Love" },

    // Modern Family
    { id: "s3_1", category_id: "c3", title: "Episode 1" },
    { id: "s3_2", category_id: "c3", title: "Episode 2" },
    { id: "s3_3", category_id: "c3", title: "Episode 3" },
    { id: "s3_4", category_id: "c3", title: "Episode 4" },
    { id: "s3_5", category_id: "c3", title: "Episode 5" },

    // Pattern&Block
    { id: "s4_1", category_id: "c4", title: "Real Situation & Real TalkSituation&Talk 1" },
    { id: "s4_2", category_id: "c4", title: "Situation&Talk 2" },
    { id: "s4_3", category_id: "c4", title: "Situation&Talk 3" },
    { id: "s4_4", category_id: "c4", title: "Situation&Talk 4" },
    { id: "s4_5", category_id: "c4", title: "Module 1" },
    { id: "s4_6", category_id: "c4", title: "Module 2" },
    { id: "s4_7", category_id: "c4", title: "Reflex" },

    // 기적의 10분 v-log
    { id: "s5_1", category_id: "c5", title: "고등학생 땐 생각지 못했던 20대의 고민, 성장통" },
    { id: "s5_2", category_id: "c5", title: "개강 첫날 v-log" },
    { id: "s5_3", category_id: "c5", title: "Jenn Im Q&A" },
    { id: "s5_4", category_id: "c5", title: "Truth or Drink" },
    { id: "s5_5", category_id: "c5", title: "What’s up with my love life?" },
    { id: "s5_6", category_id: "c5", title: "Best Friend Zone" },
    { id: "s5_7", category_id: "c5", title: "Things I wish I knew in my 20s (1)" },
    { id: "s5_8", category_id: "c5", title: "Things I wish I knew in my 20s (2)" },
    { id: "s5_9", category_id: "c5", title: "Things I wish I knew in my 20s (소비습관)" },
    { id: "s5_10", category_id: "c5", title: "About Elon Musk" }
];

// Provide some mock lines and expressions for demonstration
export const mockLines: ScriptLine[] = [
    { id: "l1", script_id: "s1_1", eng_text: "I finally got the point of what she was saying.", kor_text: "나는 마침내 그녀가 하는 말의 요점을 이해했다." },
    { id: "l2", script_id: "s1_1", eng_text: "Let me get you a nice cold drink.", kor_text: "제가 시원한 음료수 하나 가져다 드릴게요." },
    { id: "l3", script_id: "s2_14", eng_text: "We can't go out now, it's pouring outside.", kor_text: "지금은 나갈 수 없어, 밖에 비가 쏟아지고 있거든." },
    { id: "l4", script_id: "s4_3", eng_text: "I really need to figure out what went wrong in the meeting.", kor_text: "회의에서 무엇이 잘못되었는지 정말 알아내야겠어." },
    { id: "l5", script_id: "s3_1", eng_text: "It turned out that the rumor was actually true.", kor_text: "결국 그 소문이 사실인 것으로 밝혀졌다." },
    { id: "l6", script_id: "s1_4", eng_text: "I'll do my best to wrap it up by tomorrow.", kor_text: "내일까지 그것을 마무리하도록 최선을 다할게." }
];

export const mockExpressions: Expression[] = [
    { id: "e1", script_id: "s1_1", base_exp: "get the point", match_exp: "got * point", meaning: "요점을 이해하다" },
    { id: "e2", script_id: "s1_1", base_exp: "get someone a drink", match_exp: "get * drink", meaning: "음료를 가져다 주다" },
    { id: "e3", script_id: "s2_14", base_exp: "pour", match_exp: "pouring", meaning: "비가 쏟아지다" },
    { id: "e4", script_id: "s3_1", base_exp: "turn out", match_exp: "turned out", meaning: "결국 ~으로 드러나다" },
    { id: "e5", script_id: "s4_3", base_exp: "figure out", match_exp: "figure out", meaning: "파악하다, 알아내다" },
    { id: "e6", script_id: "s1_4", base_exp: "do one's best", match_exp: "do * best", meaning: "최선을 다하다" },
    { id: "e7", script_id: "s1_4", base_exp: "wrap something up", match_exp: "wrap * up", meaning: "마무리하다, 끝내다" }
];
