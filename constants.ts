import { Question, MBTIDimension } from './types';

export const QUESTIONS: Question[] = [
  // E vs I
  {
    id: 1,
    dimension: MBTIDimension.EI,
    question: "주말이 다가오면 나는?",
    options: [
      { text: "친구들과 약속을 잡아 신나게 논다! 🎉", value: "E" },
      { text: "집에서 넷플릭스 보며 충전한다 🔋", value: "I" }
    ]
  },
  {
    id: 2,
    dimension: MBTIDimension.EI,
    question: "새로운 모임에 갔을 때 나는?",
    options: [
      { text: "먼저 다가가서 인사하고 대화를 주도한다 🗣️", value: "E" },
      { text: "조용히 자리를 지키며 누가 말을 걸어주길 기다린다 👀", value: "I" }
    ]
  },
  {
    id: 3,
    dimension: MBTIDimension.EI,
    question: "스트레스를 풀 때 나는?",
    options: [
      { text: "사람들을 만나 수다를 떨며 푼다 👯‍♀️", value: "E" },
      { text: "혼자만의 시간을 가지며 생각을 정리한다 🧘", value: "I" }
    ]
  },
  // S vs N
  {
    id: 4,
    dimension: MBTIDimension.SN,
    question: "멍 때릴 때 나는?",
    options: [
      { text: "아 배고프다.. 오늘 뭐 먹지? (현실적인 생각) 🍕", value: "S" },
      { text: "만약 좀비 사태가 터지면 어디로 도망가지? (상상의 나래) 🧟‍♂️", value: "N" }
    ]
  },
  {
    id: 5,
    dimension: MBTIDimension.SN,
    question: "여행 계획을 짤 때 나는?",
    options: [
      { text: "맛집, 숙소 위치 정확하게 알아본다 🗺️", value: "S" },
      { text: "전반적인 분위기와 느낌이 중요하다 ✨", value: "N" }
    ]
  },
  {
    id: 6,
    dimension: MBTIDimension.SN,
    question: "영화를 볼 때 더 집중하는 것은?",
    options: [
      { text: "배우의 연기, 영상미, 실제 사건 🎥", value: "S" },
      { text: "영화가 담고 있는 숨겨진 의미와 상징 🎭", value: "N" }
    ]
  },
  // T vs F
  {
    id: 7,
    dimension: MBTIDimension.TF,
    question: "친구가 \"나 우울해서 빵 샀어\"라고 하면?",
    options: [
      { text: "무슨 빵 샀어? 맛있겠다! (팩트 체크) 🥐", value: "T" },
      { text: "무슨 일 있어? 왜 우울해 ㅠㅠ (공감) 💧", value: "F" }
    ]
  },
  {
    id: 8,
    dimension: MBTIDimension.TF,
    question: "누군가와 말싸움을 할 때 나는?",
    options: [
      { text: "논리적으로 따져서 이겨야 한다 ⚖️", value: "T" },
      { text: "상대방이 상처받을까 봐 말을 아낀다 ❤️‍🩹", value: "F" }
    ]
  },
  {
    id: 9,
    dimension: MBTIDimension.TF,
    question: "결정을 내릴 때 더 중요한 것은?",
    options: [
      { text: "객관적인 사실과 효율성 📊", value: "T" },
      { text: "나와 타인의 감정과 가치관 🤝", value: "F" }
    ]
  },
  // J vs P
  {
    id: 10,
    dimension: MBTIDimension.JP,
    question: "일을 시작하기 전에 나는?",
    options: [
      { text: "계획을 세우고 순서대로 진행한다 📝", value: "J" },
      { text: "일단 시작하고 상황에 맞춰 진행한다 🚀", value: "P" }
    ]
  },
  {
    id: 11,
    dimension: MBTIDimension.JP,
    question: "내 방의 상태는?",
    options: [
      { text: "물건들이 제자리에 잘 정리되어 있다 🧹", value: "J" },
      { text: "어디에 뭐가 있는지 나만 안다 (혼돈의 질서) 🌪️", value: "P" }
    ]
  },
  {
    id: 12,
    dimension: MBTIDimension.JP,
    question: "갑작스러운 약속 변경이 생긴다면?",
    options: [
      { text: "아.. 내 계획이 다 틀어졌어 (스트레스) 🤯", value: "J" },
      { text: "오, 오히려 좋아! 다른 거 하자 (유연함) 🍀", value: "P" }
    ]
  }
];