'use client';

import { Button } from '../atoms/button';
import NavItem from '../molecules/nav-item';
import Logo from '../atoms/logo';
import { MenuIcon } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="absolute px-2 py-4 md:px-40 w-full h-[60px] flex bg-transparent items-center justify-between">
      <Logo type="white" />

      <nav className="hidden sm:block">
        <ul className="flex items-center gap-10 h-full">
          <NavItem label="채용">
            <div className="px-4">
              <span className="text-gray-900 font-bold text-base">채용</span>
            </div>

            <a href="#" className="px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm font-medium block">
              해외 개발자 원격 채용
            </a>

            <a href="#" className="px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm font-medium block">
              외국인 원격 채용 (비개발 직군)
            </a>

            <div className="h-[1px] bg-gray-200 mx-4 my-1"></div>

            <a href="#" className="px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm font-medium block">
              한국어 가능 외국인 채용
            </a>
          </NavItem>

          <NavItem label="해외 개발자 활용 서비스" href="/service" />
        </ul>
      </nav>

      <div>
        <Button className="hidden sm:block text-center rounded-lg py-1.5 px-6 bg-white hover:bg-white font-black text-[16px] leading-normal tracking-normal text-[#4A77FF]">
          문의하기
        </Button>
        <button className="sm:hidden hover:bg-transparent p-0 m-0">
          <MenuIcon size={24} className="text-white" />
        </button>
      </div>
    </header>
  );
}
