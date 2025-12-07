import { NextResponse } from 'next/server';

export async function GET() {
  const data = {
    badge: '풀타임, 파트타임',
    headline: '최고의 실력을 가진\n외국인 인재를 찾고 계신가요?',
    subtext: '법률 및 인사관리 부담없이\n1주일 이내에 원격으로 채용해보세요.',
    pricing: {
      badge: '월 100만원',
      description: 'Fadein+tooltip, bottom-card, card-person with title (±800ms)',
    },
    talents: [
      {
        id: 1,
        name: 'Abhishek Gupta',
        role: '마케팅',
        experience: '2y+',
        image: '/user-image.png',
        skills: ['마케팅 콘텐츠 제작', '인스타그램 관리', '트위터 관리', '블로그 글 작성'],
      },
      {
        id: 2,
        name: 'Abhishek Gupta',
        role: '마케팅',
        experience: '2y+',
        image: '/user-image.png',
        skills: ['마케팅 콘텐츠 제작', '인스타그램 관리', '트위터 관리', '블로그 글 작성'],
      },
      {
        id: 3,
        name: 'Abhishek Gupta',
        role: '마케팅',
        experience: '2y+',
        image: '/user-image.png',
        skills: ['마케팅 콘텐츠 제작', '인스타그램 관리', '트위터 관리', '블로그 글 작성'],
      },
    ],
    features: [
      { id: 1, text: '한국어 능력', checked: true },
      { id: 2, text: '업무 수행 능력', checked: true },
      { id: 3, text: '겸업 여부', checked: true },
      { id: 4, text: '평판 조회', checked: true },
    ],
    ctaLink: '개발자가 필요하신가요?',
  };

  return NextResponse.json(data);
}
