import Image from 'next/image';

function HeadlineCardTag({ label }: { label: string }) {
  return (
    <div className="border border-[#C1C5CF] rounded-md py-1 px-2 w-fit flex items-center justify-center text-center text-sm leading-normal tracking-normal font-black">
      {label}
    </div>
  );
}

export default function HeadlineCard() {
  return (
    <div className="w-full h-full py-9 px-4 rounded-xl md:p-9 bg-white shadow-[0px_15px_24px_0px_rgba(0,0,0,0.12)] flex flex-col gap-4 md:gap-9">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <Image
            src="/user-image.png"
            alt="User Image"
            width={1024}
            height={1024}
            className="aspect-square w-16 h-16 md:w-[120px] md:h-[120px] rounded-full"
            loading="lazy"
          />
          <Image
            src="/flag-icon.svg"
            alt="User Image"
            width={25}
            height={18}
            className="absolute bottom-0 right-0 md:right-2"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col items-center gap-0">
          <h1 className="font-black text-[18px] md:text-[24px] leading-normal tracking-normal text-center">
            Abhishek Gupta
          </h1>
          <p className="text-[#4A77FF] font-black text-[14px] md:text-[16px] leading-normal tracking-normal text-center">
            마케팅 · 2y+
          </p>
        </div>
      </div>
      <div className="w-full flex flex-col gap-1 justify-center items-center">
        <HeadlineCardTag label="마케팅 콘텐츠 제작" />
        <HeadlineCardTag label="인스타그램 관리" />
        <div className="flex gap-1">
          <HeadlineCardTag label="트위터 관리" />
          <HeadlineCardTag label="블로그 글 작성" />
        </div>
      </div>
    </div>
  );
}
