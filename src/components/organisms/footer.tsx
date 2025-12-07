import Logo from '../atoms/logo';
import FooterMenu from '../molecules/footer-menu';

export default function Footer() {
  return (
    <footer className="w-full px-2 py-12 md:px-40 flex flex-col gap-6 bg-[#FBFBFB]">
      <div className="flex flex-col md:flex-row md:gap-24">
        <div className="flex flex-col gap-3">
          <Logo type="colorful" className="h-[34px] w-[187px]" />

          <h1 className="font-black text-[14px] leading-normal tracking-normal max-w-60">
            우리는 국가의 장벽을 넘어 최고의 인재를 매칭해드립니다.
          </h1>
          <p className="font-black text-[13px] leading-normal tracking-normal text-[#5E626F]">010-0000-0000</p>
          <p className="font-black text-[13px] leading-normal tracking-normal text-[#5E626F]">aaaaa@naver.com</p>
        </div>

        {/* Footer Menu */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
          <FooterMenu />
          <FooterMenu />
          <FooterMenu />
          <FooterMenu />
        </div>
      </div>

      <div className="flex flex-col gap-6 md:flex-row md:gap-12">
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-2">
            <span className="font-black text-[12px] leading-normal tracking-normal text-[#343741]">상호명</span>
            <span className="font-black text-[13px] leading-normal tracking-normal text-[#5E626F]">하이퍼하이어</span>
            <span className="font-black text-[13px] leading-normal tracking-normal text-[#5E626F]">
              Hyperhire India Private Limited
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-black text-[12px] leading-normal tracking-normal text-[#343741]">대표 CEO</span>
            <span className="font-black text-[13px] leading-normal tracking-normal text-[#5E626F]">김주현</span>
            <span className="font-black text-[13px] leading-normal tracking-normal text-[#5E626F]">Juhyun Kim</span>
          </div>
        </div>

        <div className="flex flex-col gap-6 md:flex-row">
          <div className="flex items-center gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-black text-[12px] leading-normal tracking-normal text-[#343741]">
                사업자등록번호 CIN
              </span>
              <span className="font-black text-[13px] leading-normal tracking-normal text-[#5E626F]">427-86-01187</span>
              <span className="font-black text-[13px] leading-normal tracking-normal text-[#5E626F]">
                U74110DL2016PTC290812
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-black text-[12px] leading-normal tracking-normal text-[#343741]">주소 ADDRESS</span>
              <span className="font-black text-[13px] leading-normal tracking-normal text-[#5E626F]">
                서울특별시 강남대로 479, 지하 1층 238호
              </span>
              <span className="font-black text-[13px] leading-normal tracking-normal text-[#5E626F]">
                D-138, Street number 11, Jagjeet Nagar, North East Delhi, New Delhi, 110053 India
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <span className="font-black text-[13px] leading-normal tracking-normal text-[#5E626F]">ⓒ 2023 Hyperhire</span>
    </footer>
  );
}
