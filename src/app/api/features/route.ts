import { NextResponse } from 'next/server';

export async function GET() {
  const data = {
    items: [
      {
        id: 1,
        icon: 'marketing',
        title: '해외 마케팅',
      },
      {
        id: 2,
        icon: 'image',
        title: '퍼블리셔',
      },
      {
        id: 3,
        icon: 'box',
        title: '캐드윈(제도사)',
      },
      {
        id: 4,
        icon: 'target',
        title: '해외 세일즈',
      },
      {
        id: 5,
        icon: 'phone',
        title: '해외 CS',
      },
    ],
  };

  return NextResponse.json(data);
}
