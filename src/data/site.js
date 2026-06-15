import { catalogProducts } from "./catalog.js";

const phoneLinks = [
  { label: "8 (918) 471-28-26", href: "tel:+79184712826" },
  { label: "8 (961) 523-51-03", href: "tel:+79615235103" },
];

const emailLinks = [
  { label: "ramhate@mail.ru", href: "mailto:ramhate@mail.ru" },
  { label: "89184712826@mail.ru", href: "mailto:89184712826@mail.ru" },
];

const maxLink = "https://max.ru/u/f9LHodD0cOK-YZLKNCwpi90jVBkH6TC4tsJWPWxpJyEsJ41dNV_hSh36rdc";

export const company = {
  name: "База Снабжения Юг",
  shortName: "База Снабжения Юг",
  siteUrl: "https://xn--80aaabdmnhfp4ce0c7moa.xn--p1ai",
  ogImage: "/assets/brand-logo.png",
  slogan: "Поставки технических материалов для предприятий Юга России",
  email: emailLinks[0].label,
  secondaryEmail: emailLinks[1].label,
  emailHref: emailLinks[0].href,
  secondaryEmailHref: emailLinks[1].href,
  emailLinks,
  phones: phoneLinks.map((item) => item.label),
  phoneLinks,
  phoneHref: phoneLinks[0].href,
  phoneNumbers: phoneLinks.map((item) => item.href.replace("tel:", "")),
  maxLink,
  hours: "Пн-пт 09:00-16:00",
  address: "Офис: Краснодар, Новороссийская улица, 236/1А",
  address2: "Склад: Краснодар, Новороссийская улица, 236Р",
  mapLink: "https://yandex.ru/maps/org/resurs_snab/1097506802/",
  mapLink2: "https://yandex.ru/maps/-/CPt3yHJT"
};

export const navigation = [
  { href: "/", label: "Главная", key: "home" },
  { href: "/catalog", label: "Каталог товаров", key: "catalog" },
  { href: "/delivery", label: "Доставка", key: "delivery" },
  { href: "/contacts", label: "Контакты", key: "contacts" },
  { href: "/about", label: "О компании", key: "about" },
];

export const products = catalogProducts;

export const homeFaq = [
  [
    "Можно ли быстро уточнить наличие?",
    "Да, менеджер оперативно проверит склад, формат поставки и ориентир по стоимости.",
  ],
  [
    "Помогаете ли с подбором по параметрам?",
    "Да, можно подобрать материал по марке, толщине, рабочей температуре и среде эксплуатации.",
  ],
  [
    "Работаете только по Краснодару?",
    "Нет, кроме Краснодара организуем отправку по регионам России через транспортные компании.",
  ],
  [
    "Как быстрее получить ответ?",
    "Лучше сразу указать позицию, формат, объем и город поставки. Это ускоряет обработку запроса.",
  ],
];
