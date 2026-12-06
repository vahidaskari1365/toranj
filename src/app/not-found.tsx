import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <main className="grid min-h-[70vh] place-items-center px-6 pt-36 pb-20">
        <div className="text-center">
          <div className="display-xl mb-4 text-7xl text-outline">۴۰۴</div>
          <h1 className="mb-4 text-2xl font-extrabold text-inkd">
            صفحه مورد نظر پیدا نشد
          </h1>
          <p className="mb-8 text-sm leading-8 text-mut">
            شاید آدرس را اشتباه وارد کرده‌اید؛ از مسیرهای زیر ادامه دهید.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-primary px-7 py-3.5 text-sm">
              <span className="relative z-10">بازگشت به خانه</span>
              <span className="sweep" />
            </Link>
            <Link href="/funds" className="btn-ghost px-7 py-3.5 text-sm">
              مشاهده صندوق‌ها
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
