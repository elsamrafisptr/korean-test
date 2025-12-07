import { ArrowRightSquareIcon, CodeIcon } from 'lucide-react';

export default function FooterMenu() {
  return (
    <article className="p-4 flex flex-col gap-4 w-fit h-fit bg-white rounded-xl">
      <div className="flex flex-col gap-3">
        <div className="p-2 rounded-lg aspect-square w-fit bg-[#EFF1F6]">
          <CodeIcon size={24} color="#7388A9" />
        </div>
        <h1 className="text-[#343741] text-[14px] font-black leading-normal tracking-normal">해외 개발자 원격 채용</h1>
      </div>

      <span className="flex items-center gap-1 text-[#5E626F]">
        <p className="text-[14px] font-black leading-normal tracking-normal">바로가기</p>
        <ArrowRightSquareIcon size={20} />
      </span>
    </article>
  );
}
