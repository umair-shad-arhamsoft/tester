import Link from "next/link";
import { SharedHeader } from "@/components/SharedHeader";
import { PAGE_META, pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata(
    PAGE_META.notFound.title,
    PAGE_META.notFound.description,
  );
}

export default function NotFound() {
  return (
    <div className="h-screen bg-black">
      <section className="w-full bg-black px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-6 h-full">
        <div
          className="relative mx-auto overflow-hidden rounded-[22px] h-full"
          style={{
            background:
              "linear-gradient(110deg, rgb(30, 41, 57) 0.5%, rgb(16, 24, 40) 94%)",
          }}
        >
          <SharedHeader menuId="notfound-mobile-menu" />

          <div className="mx-auto max-w-[1228px] px-[12px] flex flex-col items-center justify-center text-center h-[calc(100%-64px);]">
            <p className="select-none font-['Inter',sans-serif] text-[90px] sm:text-[120px] xl:text-[150px] 2xl:text-[180px] 2xl:text-[200px] font-bold leading-none text-[#BC0000]">
              404
            </p>

            <h1 className="mt-4 font-['Inter',sans-serif] text-[26px] font-semibold leading-tight tracking-[-0.5px] text-white sm:text-[36px] md:text-[44px]">
              Page not found
            </h1>

            <p className="mt-4 max-w-md font-['Inter',sans-serif] text-[14px] font-normal leading-[24px] tracking-[-0.15px] text-[#6a7282]">
              The page you&apos;re looking for doesn&apos;t exist or has been
              moved. Let&apos;s get you back on track.
            </p>

            <div className="w-full sm:w-auto mt-10 flex flex-col items-center gap-3 sm:flex-row">
              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-white bg-white px-7 py-[11px] font-['Inter',sans-serif] text-[14px] font-medium tracking-[-0.3px] text-[#101828] transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-white"
              >
                Go back home
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-white bg-transparent px-7 py-[11px] font-['Inter',sans-serif] text-[14px] font-medium tracking-[-0.3px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-white hover:text-[#101828]"
              >
                Contact support
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
