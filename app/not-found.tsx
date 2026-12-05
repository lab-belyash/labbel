import { House } from "lucide-react";
import Link from "next/link";
import { BackButton, NotFoundAnimation } from "@/components/not-found-controls";

export default function NotFound() {
  const buttonClass =
    "flex items-center justify-center gap-2 rounded-md bg-first px-4 py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-second active:bg-fourth md:px-6 md:py-3 md:text-base hover:cursor-pointer [&>svg]:size-4 [&>svg]:shrink-0 md:[&>svg]:size-5";

  return (
    <main className="mx-auto grid min-h-screen max-w-3xl place-content-center justify-items-center gap-6 px-4 py-10 text-center text-first">
      <NotFoundAnimation />
      <h1 className="text-2xl font-bold">Страница не найдена</h1>
      <p className="text-sm font-medium md:text-xl">
        Похоже, что вы попали на несуществующую страницу. Возможно, её удалили
        или ещё не создали.
      </p>
      <div className="flex flex-wrap justify-center gap-2 md:gap-4">
        <BackButton className={buttonClass} />
        <Link className={buttonClass} href="/">
          <House aria-hidden="true" />
          На главную
        </Link>
      </div>
    </main>
  );
}
