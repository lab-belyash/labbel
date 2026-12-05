import Link from "next/link";
import Mark from "./UI/mark";
import { config } from "@fortawesome/fontawesome-svg-core";
import { faVk } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

config.autoAddCss = false;

// Generic for arrays of links
type Links = [number, string, string, string?];

const copyrightYear = new Date().getFullYear();

function Footer() {
  // Filling arrays with data
  const about: Array<Links> = [
    [1, "about", "Кто мы?"],
    [2, "changelog", "Обновления", "v. Early Cupcake"],
    [3, "volunteering", "Волонтёрство"],
  ];

  const infrastructure: Array<Links> = [
    [4, "classes", "Классы"],
    [5, "belyashes", "Беляшики"],
    [6, "snowglobe", "Снежный шар"],
  ];
  const legal: Array<Links> = [
    [7, "terms", "Условия использования"],
    [8, "privacy-policy", "Политика конфиденциальности"],
    [9, "support", "Поддержка"],
  ];
  return (
    <footer className="grid w-screen grid-cols-1a place-items-center rounded-t-[30px] bg-linear-to-b from-third to-white ">
      {/* Creating a container for the footer */}
      <div className="container mx-auto mt-10 grid grid-cols-1a justify-between gap-12 px-4 sm:grid-cols-2 sm:px-6 lg:px-10 xl:grid-cols-4a xl:py-16 xl:px-12">
        {/* The first column with the white label */}
        <div>
          <h3 className="text-xl font-bold text-first lg:text-2xl">
            Лаборатория Беляш
          </h3>
          <p className="mb-3 mt-1 text-sm font-medium text-first md:mb-4">
            переводя — соединяем
          </p>
          {/* External links */}
          <div className="grid grid-flow-col place-content-start gap-6">
            <a
              href="https://vk.com/labbel"
              target="_blank"
              rel="noreferrer"
              aria-label="ВКонтакте"
            >
              <FontAwesomeIcon
                icon={faVk}
                aria-hidden="true"
                className="h-8 w-8 fill-current cursor-pointer text-first transition-colors duration-300 hover:text-second"
              />
            </a>
            <a
              href="https://t.me/labbel_ru"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
            >
              {/* Font Awesome Telegram mark, airplane contour only (CC BY 4.0). */}
              <svg
                aria-hidden="true"
                viewBox="96 120 284 284"
                className="h-7 w-7 fill-current cursor-pointer text-first transition-colors duration-300 hover:text-second"
              >
                <path d="M371 176.7c-3.7 39.2-19.9 134.4-28.1 178.3-3.5 18.6-10.3 24.8-16.9 25.4-14.4 1.3-25.3-9.5-39.3-18.7-21.8-14.3-34.2-23.2-55.3-37.2-24.5-16.1-8.6-25 5.3-39.5 3.7-3.8 67.1-61.5 68.3-66.7 .2-.7 .3-3.1-1.2-4.4s-3.6-.8-5.1-.5c-2.2 .5-37.1 23.5-104.6 69.1-9.9 6.8-18.9 10.1-26.9 9.9-8.9-.2-25.9-5-38.6-9.1-15.5-5-27.9-7.7-26.8-16.3 .6-4.5 6.7-9 18.4-13.7 72.3-31.5 120.5-52.3 144.6-62.3 68.9-28.6 83.2-33.6 92.5-33.8 2.1 0 6.6 .5 9.6 2.9 2 1.7 3.2 4.1 3.5 6.7 .5 3.2 .6 6.5 .4 9.8z" />
              </svg>
            </a>
          </div>
        </div>
        {/* The second column with company information */}
        <div>
          <h3 className="mb-2 text-xl font-bold text-first">О нас</h3>
          <ul>
            {about.map((li) => (
              <li className="relative mb-2" key={li[0]}>
                <Link
                  href={`/${li[1]}`}
                  className="text-base font-medium text-first transition-colors duration-500 hover:text-second"
                >
                  {li[2]}
                </Link>{" "}
                {li[3] && (
                  // Label with version of the app
                  <Mark name={li[3]} className="absolute top-px" />
                )}
              </li>
            ))}
          </ul>
        </div>
        {/* The third column with information about the ecosystem */}
        <div>
          <h3 className="relative mb-2 text-xl font-bold text-first">
            Инфраструктура
            {/* Beta label */}
            <Mark name="beta" className="absolute top-1" />
          </h3>
          <ul>
            {infrastructure.map((li) => (
              <li key={li[0]} className="mb-2">
                <Link
                  href={`/${li[1]}`}
                  className="text-base font-medium text-first transition-colors duration-500 hover:text-second"
                >
                  {li[2]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {/* The fourth column with legal information */}
        <div className="xl:translate-x-[-3vw]">
          <h3 className="mb-2 text-xl font-bold text-first">
            Правовая информация
          </h3>
          <ul>
            {legal.map((li) => (
              <li key={li[0]} className="mb-2">
                <Link
                  href={`/${li[1]}`}
                  className="text-base font-medium text-first transition-colors duration-500 hover:text-second"
                >
                  {li[2]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* Copyright block */}
      <div className="container mt-12 grid place-content-center px-4 sm:px-6 lg:px-8 xl:px-12">
        <p className="mb-5 text-xs font-semibold text-first md:text-md">
          Copyright <span className="font-bold">©</span> {copyrightYear} Все
          права защищены
        </p>
      </div>
    </footer>
  );
}

export default Footer;
