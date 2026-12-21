export type Lang = 'en' | 'ru';

export type Section = {
  title: string;
  paragraphs?: string[];
  items?: string[];
};

export type PageContent = {
  title: string;
  description: string;
  heading: string;
  updated: string;
  intro: string;
  sections: Section[];
  contactLabel: string;
  backLabel: string;
  otherLangLabel: string;
};

export const CONTACT_EMAIL = 'itconnectsocialnetworks@gmail.com';

export const PATHS: Record<Lang, string> = {
  en: '/what-we-count',
  ru: '/ru/what-we-count',
};

export const content: Record<Lang, PageContent> = {
  en: {
    title: 'What we count: privacy policy',
    description:
      'What data the IT Connect community in Belgrade stores about its members and site visitors, what it does not store, and how to ask for deletion.',
    heading: 'What we count: privacy policy',
    updated: 'Last updated: December 2026',
    intro:
      'IT Connect is a community of IT people in Belgrade. We count a little, only to see how the community is doing: how many people join, how many come to events, which posts bring people in. This page says plainly what we keep and what we do not. IT Connect is not a registered company: it is run by a team of organizers acting as individuals.',
    sections: [
      {
        title: 'What we keep about community members',
        paragraphs: [
          'Our Telegram bot sits in the community chats and counts. About participants it keeps only numbers and dates:',
          'We are about to start counting event sign-ups, and when we load them we will store a one-way hash of a contact (email or Telegram) instead of the contact itself. The hash will let us see that the same person came back; we will not be able to read the contact from it. Nothing of this kind is stored yet.',
        ],
        items: [
          'the numeric Telegram id of a person who joined or left a chat, with the date and, if known, the invite link used;',
          'how active that id was each day (counts of messages, questions and replies, not the messages);',
          'for questions asked in chats: the chat id, the number of the message (so the message can be found in the chat), the thread, the time of the question and of the answer, and the numeric Telegram ids of the person who asked and the person who answered. Not the text.',
        ],
      },
      {
        title: 'What we do not keep about participants',
        paragraphs: [
          'In our statistics database we do not keep:',
          'One exception: sign-up forms and spreadsheets for individual events may contain names and contacts that people entered themselves. These stay in the team’s Google Drive and are not copied into the statistics database.',
        ],
        items: [
          'the text of participants’ messages;',
          'their names, phone numbers or email addresses;',
          'IP addresses or browser strings of people who open short links.',
        ],
      },
      {
        title: 'What we keep about organizers',
        paragraphs: [
          'Organizers do the work of the community, and the team shows everyone’s contribution openly. For organizers we keep their name, role, Telegram and other public handles, and numeric Telegram id. We also keep a record of what they did (for example, “arranged a venue” or “published a post”) and a link to the message that confirms it.',
          'We are only starting to build this from organizers’ working chats, and it is not fully running yet. The plan is: texts of organizers’ messages wait in a temporary queue, no longer than 30 days, and are not included in backups. They are reviewed with an AI assistant (Claude by Anthropic), so Anthropic processes these texts. After review the text is deleted from the queue and only the record and the link stay. For the first review we also export old chats. These files can contain messages of other people; a script removes those before the review and keeps only counts. The exports and the logs of the review are deleted 30 days after the result is checked.',
          'We also keep the names of people who commit code to our public GitHub repositories, with daily commit counts. Contacts of the sponsors and partners we work with are in the team’s spreadsheet.',
        ],
      },
      {
        title: 'Website',
        paragraphs: [
          'This website has no sign-up forms, comments or accounts for visitors. It uses:',
        ],
        items: [
          'PostHog (EU cloud) for page views, leaving a page, and clicks on links and buttons, together with technical details such as the browser, the device type and the site or ad the visit came from. It runs in cookieless mode: it sets no cookies and uses no local storage, session recording is off, and visitors are not identified. Pages of our private back office are excluded. Because there are no cookies, a person who returns the next day looks like a new visitor.',
          'Google Ads tag (Google Tag Manager), which we use to measure our own ads. Like any Google tag, it can set its own cookies and process data under Google’s own policies.',
          'Yandex Metrica, only on the page of our 2025 summer festival. It counts visits and clicks, can record how a visitor moves around that page, sets its own cookies and processes data under Yandex’s own policies.',
          'Third-party content: the ticket widget of Oblakkarte, ticket pages of the ticket sellers we link to, and images from Cloudinary. These services see your request when you load or open them.',
        ],
      },
      {
        title: 'Short links',
        paragraphs: [
          'Links like itconnect.community/go/… are used in our posts. When someone opens one, we save the time, the device type (mobile or desktop), the country, and whether it looks like a bot or a link preview. We do not save the IP address or the browser string. This tells us how many people came from which post.',
        ],
      },
      {
        title: 'Our social pages',
        paragraphs: [
          'We use statistics of our own pages and accounts (followers, reach, views, likes) to see which posts work. We get them through the official APIs of the platforms, such as Meta (Instagram, Facebook, Threads) and YouTube. Where we have no API access, we use the platform’s own export file (LinkedIn) or read the totals from the page of our own group (Meetup), without members’ names. Some of these connections are still being set up. Our statistics tools do not collect private messages from these pages.',
        ],
      },
      {
        title: 'Where it is stored and who sees it',
        paragraphs: [
          'The statistics database is on a server run by the team. Its figures are visible to the organizers.',
        ],
      },
      {
        title: 'Ask us to delete your data',
        paragraphs: [
          'Write to us and say which Telegram id or contact you mean. We delete the records with your id (joins, daily activity, questions) or detach them from it; totals for a whole chat, which do not point to anyone, may remain. Backup copies may still contain the old records until those copies are replaced. Data in event spreadsheets in our Google Drive is deleted on request as well.',
        ],
      },
    ],
    contactLabel: 'Contact for questions and deletion requests:',
    backLabel: 'Back to the site',
    otherLangLabel: 'Русская версия',
  },
  ru: {
    title: 'Что мы считаем: политика конфиденциальности',
    description:
      'Какие данные сообщество IT Connect в Белграде хранит об участниках и посетителях сайта, чего не хранит и как попросить удалить данные.',
    heading: 'Что мы считаем: политика конфиденциальности',
    updated: 'Обновлено: декабрь 2026',
    intro:
      'IT Connect — сообщество айтишников в Белграде. Мы считаем немного и только затем, чтобы видеть, как идут дела: сколько людей вступает, сколько приходит на события, какие посты приводят людей. На этой странице прямо сказано, что мы храним, а что нет. IT Connect не зарегистрированная компания: сообщество ведёт команда организаторов, которые действуют как частные лица.',
    sections: [
      {
        title: 'Что мы храним об участниках сообщества',
        paragraphs: [
          'Наш Telegram-бот состоит в чатах сообщества и считает. Об участниках он хранит только числа и даты:',
          'Скоро мы начнём считать регистрации на события: когда мы их загрузим, мы будем хранить необратимый хеш контакта (почты или Telegram) вместо самого контакта. По хешу будет видно, что человек пришёл снова, но прочитать по нему контакт будет нельзя. Сейчас ничего такого не хранится.',
        ],
        items: [
          'числовой Telegram id человека, который вступил в чат или вышел из него, дату и, если известно, по какой ссылке-приглашению;',
          'насколько активен был этот id по дням (количество сообщений, вопросов и ответов, а не сами сообщения);',
          'для вопросов, заданных в чатах: id чата, номер сообщения (чтобы найти его в чате), ветку, время вопроса и ответа, числовые Telegram id того, кто спросил, и того, кто ответил. Текста нет.',
        ],
      },
      {
        title: 'Чего мы об участниках не храним',
        paragraphs: [
          'В нашей базе статистики мы не храним:',
          'Одно исключение: в формах и таблицах регистрации отдельных событий могут быть имена и контакты, которые люди вписали сами. Они остаются в Google Drive команды и в базу статистики не копируются.',
        ],
        items: [
          'тексты сообщений участников;',
          'их имена, телефоны и адреса почты;',
          'IP-адреса и строки браузера тех, кто открывает короткие ссылки.',
        ],
      },
      {
        title: 'Что мы храним об организаторах',
        paragraphs: [
          'Организаторы делают работу сообщества, и команда открыто показывает вклад каждого. Об организаторах мы храним имя, роль, Telegram и другие публичные аккаунты и числовой Telegram id. Кроме того, мы храним запись о том, что человек сделал (например, «договорился с площадкой» или «выложил пост»), и ссылку на сообщение, которое это подтверждает.',
          'Разбор рабочих чатов организаторов мы только налаживаем, он ещё не работает полностью. План такой: тексты сообщений организаторов ждут разбора во временной очереди не дольше 30 дней и не попадают в резервные копии. Разбирать их помогает ИИ-ассистент (Claude компании Anthropic), то есть эти тексты обрабатывает Anthropic. После разбора текст удаляется из очереди, остаются запись и ссылка. Для первого разбора мы также выгружаем старые чаты. В этих файлах могут быть сообщения других людей: скрипт убирает их до разбора и оставляет только числа. Выгрузки и журналы разбора удаляются через 30 дней после сверки результата.',
          'Ещё мы храним имена тех, кто вносит код в наши публичные репозитории на GitHub, с числом коммитов по дням. Контакты спонсоров и партнёров, с которыми работаем, лежат в таблице команды.',
        ],
      },
      {
        title: 'Сайт',
        paragraphs: [
          'На сайте нет форм регистрации, комментариев и аккаунтов для посетителей. Он использует:',
        ],
        items: [
          'PostHog (облако в ЕС): просмотры страниц, уход со страницы и клики по ссылкам и кнопкам, а также технические данные: браузер, тип устройства, с какого сайта или рекламы пришёл посетитель. Работает без cookies: не ставит cookies и не использует локальное хранилище, запись сессий выключена, посетителей он не опознаёт. Страницы закрытого раздела для организаторов исключены. Из-за отсутствия cookies человек, зашедший на следующий день, выглядит как новый посетитель.',
          'Тег Google Ads (Google Tag Manager): им мы измеряем нашу рекламу. Как и любой тег Google, он может ставить свои cookies и обрабатывает данные по правилам Google.',
          'Яндекс Метрика, только на странице летнего фестиваля 2025 года. Она считает визиты и клики, может записывать действия посетителя на этой странице, ставит свои cookies и обрабатывает данные по правилам Яндекса.',
          'Сторонний контент: виджет продажи билетов Oblakkarte, страницы продавцов билетов, на которые мы ссылаемся, и картинки с Cloudinary. Эти сервисы видят ваш запрос, когда вы загружаете или открываете их.',
        ],
      },
      {
        title: 'Короткие ссылки',
        paragraphs: [
          'В постах мы используем ссылки вида itconnect.community/go/… Когда человек открывает такую ссылку, мы записываем время, тип устройства (телефон или компьютер), страну и признак, похоже ли это на бота или предпросмотр ссылки. IP-адрес и строку браузера мы не сохраняем. Так мы узнаём, сколько людей пришло из какого поста.',
        ],
      },
      {
        title: 'Наши страницы в соцсетях',
        paragraphs: [
          'Статистика своих страниц и аккаунтов (подписчики, охват, просмотры, лайки) нужна нам, чтобы понимать, какие посты работают. Мы получаем её через официальные API платформ, например Meta (Instagram, Facebook, Threads) и YouTube. Там, где доступа к API нет, берём файл, который выгружает сама платформа (LinkedIn), или итоговые цифры со страницы своей группы (Meetup), без имён участников. Часть этих подключений ещё настраивается. Личные сообщения с этих страниц наши инструменты статистики не собирают.',
        ],
      },
      {
        title: 'Где это лежит и кто видит',
        paragraphs: [
          'База статистики находится на сервере, которым управляет команда. Её цифры видят организаторы.',
        ],
      },
      {
        title: 'Как попросить удалить свои данные',
        paragraphs: [
          'Напишите нам и укажите, какой Telegram id или контакт вы имеете в виду. Мы удалим записи с вашим id (вступления, суточную активность, вопросы) или отвяжем их от него; общие итоги по чатам, которые ни на кого не указывают, могут остаться. В резервных копиях старые записи могут оставаться, пока эти копии не сменятся новыми. Данные в таблицах событий на нашем Google Drive тоже удаляем по просьбе.',
        ],
      },
    ],
    contactLabel: 'Контакт для вопросов и просьб об удалении:',
    backLabel: 'На сайт',
    otherLangLabel: 'English version',
  },
};
