import type { Language } from './site';

export interface TranslationSchema {
  nav: {
    home: string;
    about: string;
    howItWorks: string;
    corporate: string;
    customizer: string;
    faq: string;
    contacts: string;
    orderCta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    soundOn: string;
    soundOff: string;
    videoPlaceholderNote: string;
  };
  about: {
    eyebrow: string;
    headline: string;
    lead: string;
    noteNoCharge: string;
    noteCompatibility: string;
    fieldsTitle: string;
    fields: string[];
    previewLabel: string;
  };
  howItWorks: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
    tryButton: string;
    resetButton: string;
    demoBadge: string;
    demoNotice: string;
    phoneStatusIdle: string;
    phoneStatusDetecting: string;
    phoneStatusNotification: string;
    phoneStatusProfile: string;
    notificationTitle: string;
    notificationBody: string;
    tapToOpen: string;
    demoProfile: {
      name: string;
      role: string;
      company: string;
      city: string;
      phoneLabel: string;
      phoneValue: string;
      emailLabel: string;
      emailValue: string;
      websiteLabel: string;
      websiteValue: string;
      saveContact: string;
      savedFeedback: string;
      callBtn: string;
      writeBtn: string;
      socialsBtn: string;
      actionCallMsg: string;
      actionWriteMsg: string;
      actionSocialsMsg: string;
    };
  };
  benefits: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  collection: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    priceLabel: string;
    defaultPrice: string;
    customizeBtn: string;
    inquireBtn: string;
    products: Array<{
      id: 'black' | 'white' | 'gift';
      name: string;
      editionTag: string;
      description: string;
      specs: string[];
    }>;
  };
  corporate: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    cta: string;
    reasonsTitle: string;
    reasons: string[];
    exampleLabel: string;
    exampleTitle: string;
    exampleCaption: string;
  };
  customizer: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    controls: {
      cardColor: string;
      blackLabel: string;
      whiteLabel: string;
      logoUpload: string;
      logoUploadHint: string;
      useSampleEmblem: string;
      removeLogo: string;
      localNotice: string;
      ownerName: string;
      ownerNamePlaceholder: string;
      ownerTitle: string;
      ownerTitlePlaceholder: string;
      logoSize: string;
      logoPosition: string;
      posLeft: string;
      posCenter: string;
      posRight: string;
      packaging: string;
      packagingStandard: string;
      packagingGiftBox: string;
      quantity: string;
      customQtyPlaceholder: string;
      requestQuoteBtn: string;
    };
    preview: {
      badge: string;
      boxCaption: string;
      standardCaption: string;
      unbrandedHint: string;
    };
  };
  digitalProfile: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    hostedNote: string;
    includedTitle: string;
    includedItems: string[];
    mockup: {
      demoTag: string;
      name: string;
      role: string;
      company: string;
      saveBtn: string;
      messengersLabel: string;
      websiteLabel: string;
      socialsLabel: string;
    };
  };
  comparison: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    colCriteria: string;
    colPaper: string;
    colNfc: string;
    rows: Array<{
      criteria: string;
      paper: string;
      nfc: string;
    }>;
  };
  process: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
    deliveryTitle: string;
  };
  faq: {
    eyebrow: string;
    headline: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  orderForm: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    configAttachedTitle: string;
    clearConfig: string;
    fields: {
      name: string;
      namePlaceholder: string;
      company: string;
      companyPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      quantity: string;
      quantityPlaceholder: string;
      cardColor: string;
      colorBlack: string;
      colorWhite: string;
      packaging: string;
      packagingStandard: string;
      packagingGiftBox: string;
      comment: string;
      commentPlaceholder: string;
      consent: string;
    };
    submitBtn: string;
    submittingBtn: string;
    validation: {
      requiredName: string;
      requiredCompany: string;
      invalidPhone: string;
      invalidEmail: string;
      invalidQuantity: string;
      requiredConsent: string;
    };
    result: {
      preparedTitle: string;
      sentTitle: string;
      preparedDescription: string;
      sentDescription: string;
      errorTitle: string;
      errorDescription: string;
      openWhatsApp: string;
      whatsappNotConfigured: string;
      copySummary: string;
      copied: string;
      editAgain: string;
    };
  };
  finalCta: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    primaryBtn: string;
    secondaryBtn: string;
  };
  footer: {
    navigationTitle: string;
    contactsTitle: string;
    languageTitle: string;
    privacyLink: string;
    privacyTitle: string;
    privacyBody: string[];
    closeModal: string;
    rights: string;
    unconfiguredContactNote: string;
  };
  floatingWhatsapp: {
    label: string;
    ariaLabel: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  ru: {
    nav: {
      home: 'Главная',
      about: 'О продукте',
      howItWorks: 'Как это работает',
      corporate: 'Для бизнеса',
      customizer: 'Персонализация',
      faq: 'FAQ',
      contacts: 'Контакты',
      orderCta: 'Заказать',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
    },
    hero: {
      eyebrow: 'Астана, Казахстан · Корпоративный стандарт',
      headline: 'Одно касание. Безграничные возможности.',
      subtitle:
        'Премиальные NFC-визитки нового поколения. Ваши контакты, бренд и бизнес — в одно касание.',
      primaryCta: 'Заказать NFC-визитку',
      secondaryCta: 'Как это работает',
      soundOn: 'Звук включён',
      soundOff: 'Звук выключен',
      videoPlaceholderNote: 'Студийная презентация продукта · Подарочный футляр',
    },
    about: {
      eyebrow: '01 · О продукте',
      headline: 'Больше, чем просто визитка.',
      lead: 'Физическая NFC-визитка передаёт ваш цифровой профиль на совместимый смартфон за секунду — без установки отдельных приложений и без необходимости носить стопку бумажных карточек.',
      noteNoCharge:
        'Карта пассивна: она не требует зарядки, батареек или обслуживания и всегда готова к передаче данных.',
      noteCompatibility:
        'Работает с современными смартфонами, поддерживающими технологию NFC (доступность и поведение считывания зависят от модели устройства и его настроек).',
      fieldsTitle: 'Что содержит ваш цифровой профиль',
      fields: [
        'Имя и фамилия',
        'Должность',
        'Номер телефона',
        'Email',
        'Логотип компании',
        'WhatsApp',
        'Instagram',
        'Telegram',
        'LinkedIn',
        'Сайт компании',
        'Дополнительные деловые ссылки',
      ],
      previewLabel: 'Демонстрационный макет профиля',
    },
    howItWorks: {
      eyebrow: '02 · Интерактивная демонстрация',
      headline: 'Знакомства нового поколения.',
      subtitle:
        'Нажмите кнопку ниже, чтобы увидеть, как происходит передача контакта в реальной деловой встрече.',
      steps: [
        {
          number: '01',
          title: 'Поднесите карту',
          description:
            'Поднесите физическую NFC-визитку к области считывания NFC на совместимом смартфоне собеседника.',
        },
        {
          number: '02',
          title: 'Откройте профиль',
          description:
            'На экране появится системное уведомление бесконтактного считывания. После нажатия мгновенно откроется цифровой профиль.',
        },
        {
          number: '03',
          title: 'Сохраните контакты',
          description:
            'Собеседник в одно нажатие сохраняет номер телефона, почту, мессенджеры и ссылки компании прямо в адресную книгу.',
        },
      ],
      tryButton: 'Попробовать NFC',
      resetButton: 'Повторить сценарий',
      demoBadge: 'Демонстрация · Вымышленный профиль',
      demoNotice:
        'Показан симулированный сценарий и тестовые данные для ознакомления с форматом.',
      phoneStatusIdle: 'Нажмите «Попробовать NFC» для запуска симуляции',
      phoneStatusDetecting: 'Сближение карты с антенной NFC...',
      phoneStatusNotification: 'Нажмите на уведомление на экране смартфона',
      phoneStatusProfile: 'Цифровой профиль открыт — проверьте кнопки ниже',
      notificationTitle: 'NFC-метка обнаружена',
      notificationBody: 'Открыть визитку · Демо-профиль',
      tapToOpen: 'Открыть',
      demoProfile: {
        name: 'Тимур Асанов',
        role: 'Управляющий партнёр (Демо)',
        company: 'Qazaq Capital Advisory (Пример)',
        city: 'Астана, Казахстан',
        phoneLabel: 'Телефон (демо)',
        phoneValue: '+7 (700) 000-00-00',
        emailLabel: 'Email (демо)',
        emailValue: 'demo@example.kz',
        websiteLabel: 'Сайт (пример)',
        websiteValue: 'example.kz',
        saveContact: 'Сохранить контакт',
        savedFeedback: 'Файл .vcf сформирован',
        callBtn: 'Позвонить',
        writeBtn: 'Написать',
        socialsBtn: 'Социальные сети',
        actionCallMsg: 'Демо-действие: здесь запускается звонок на рабочий номер владельца.',
        actionWriteMsg: 'Демо-действие: открывается чат WhatsApp или Telegram с владельцем.',
        actionSocialsMsg: 'Демо-действие: переход на корпоративный профиль LinkedIn / Instagram.',
      },
    },
    benefits: {
      eyebrow: '03 · Преимущества',
      headline: 'Одна карта. Больше возможностей.',
      subtitle:
        'Инструмент деловой коммуникации, созданный для руководителей, команд продаж и корпоративных брендов.',
      items: [
        {
          title: 'Без отдельного приложения',
          description: 'Получателю не нужно ничего скачивать для просмотра профиля и сохранения контакта.',
        },
        {
          title: 'Без зарядки и батареек',
          description: 'Встроенный пассивный NFC-чип активируется от сигнала считывателя смартфона.',
        },
        {
          title: 'Мгновенный обмен контактами',
          description: 'Передача полного набора деловых ссылок и номера занимает секунду.',
        },
        {
          title: 'Персональный цифровой профиль',
          description: 'Структурированная страница с контактами, мессенджерами и описанием компании.',
        },
        {
          title: 'Обновление данных без перевыпуска',
          description:
            'При подключении редактируемого онлайн-профиля контакты и должность обновляются без замены физической карты.',
        },
        {
          title: 'Фирменный дизайн компании',
          description: 'Нанесение логотипа, имени и корпоративных элементов в едином стиле бренда.',
        },
        {
          title: 'Меньше бумажных визиток',
          description: 'Одна долговечная карта заменяет сотни одноразовых бумажных носителей.',
        },
        {
          title: 'Премиальное первое впечатление',
          description: 'Тактильный материал и подарочный футляр подчёркивают статус с первой секунды встречи.',
        },
      ],
    },
    collection: {
      eyebrow: '04 · Коллекция',
      headline: 'Исполнение без компромиссов.',
      subtitle:
        'Фирменные карты NEXID доступны как в базовом брендированном исполнении, так и с индивидуальным логотипом вашей компании для корпоративного тиража.',
      priceLabel: 'Стоимость',
      defaultPrice: 'Узнать стоимость',
      customizeBtn: 'Настроить в конструкторе',
      inquireBtn: 'Узнать стоимость',
      products: [
        {
          id: 'black',
          name: 'NEXID Black Edition',
          editionTag: 'Минималистичная классика',
          description:
            'Матовая чёрная NFC-визитка NEXID со сдержанной геометрией, фирменным логотипом и опцией корпоративной персонализации.',
          specs: ['Матовое чёрное покрытие', 'Фирменный дизайн NEXID', 'Опция корпоративного логотипа'],
        },
        {
          id: 'white',
          name: 'NEXID White Edition',
          editionTag: 'Чистый архитектурный стиль',
          description:
            'Элегантная белая NFC-визитка NEXID, идеально передающая контрастный фирменный знак и корпоративные бренд-элементы.',
          specs: ['Матовая белая поверхность', 'Высокая контрастность печати', 'Опция корпоративного логотипа'],
        },
        {
          id: 'gift',
          name: 'NEXID Corporate Gift Edition',
          editionTag: 'Подарочный формат',
          description:
            'NFC-визитка NEXID в крупной матовой чёрной подарочной коробке, вдохновлённой футлярами для швейцарских часов.',
          specs: ['Брендированный чёрный бокс NEXID', 'Бархатный ложемент под карту', 'Готовое решение для VIP-подарков'],
        },
      ],
    },
    corporate: {
      eyebrow: '05 · Для бизнеса и B2B',
      headline: 'Подарок, который продолжает работать.',
      subtitle:
        'Персонализированные NFC-визитки — современный корпоративный подарок для руководителей, сотрудников, партнёров и VIP-клиентов.',
      cta: 'Получить корпоративное предложение',
      reasonsTitle: 'Сценарии использования в компаниях',
      reasons: [
        'Усиление корпоративной айдентики и визуального стандарта бренда',
        'Профессиональный деловой нетворкинг на встречах и переговорах',
        'Премиальные подарки для ключевых деловых партнёров и VIP-клиентов',
        'Приветственные наборы при адаптации новых сотрудников (onboarding)',
        'Статусные деловые подарки для руководителей и топ-менеджмента',
        'Мерч и цифровые пропуска для международных конференций и выставок',
        'Новогодние и праздничные корпоративные подарки с практической ценностью',
        'Единый цифровой стандарт контактов для всего штата компании',
      ],
      exampleLabel: 'Пример корпоративной персонализации',
      exampleTitle: 'Нанесение логотипа заказчика',
      exampleCaption:
        'Основной продукт поставляется без сторонних логотипов. Для корпоративных клиентов выполняется индивидуальное брендирование (включая образовательные организации, холдинги и компании, такие как пример оформления с логотипом STEM ACADEMIA и другие клиентские макеты).',
    },
    customizer: {
      eyebrow: '06 · Интерактивный конструктор',
      headline: 'Персонализируйте вашу карту.',
      subtitle:
        'Выберите цвет карты, загрузите логотип для локального предпросмотра на устройстве, подберите упаковку и укажите тираж — параметры автоматически передадутся в заявку.',
      controls: {
        cardColor: 'Цвет NFC-карты',
        blackLabel: 'Black Edition',
        whiteLabel: 'White Edition',
        logoUpload: 'Логотип на карте (локальный предпросмотр)',
        logoUploadHint: 'Загрузить свой логотип',
        useSampleEmblem: 'Логотип NEXID',
        removeLogo: 'Без логотипа',
        localNotice: 'Файл обрабатывается локально в браузере и не передаётся на сервер.',
        ownerName: 'Имя на карте (опционально)',
        ownerNamePlaceholder: 'Например: Данияр Касымов',
        ownerTitle: 'Должность / отдел',
        ownerTitlePlaceholder: 'Например: Генеральный директор',
        logoSize: 'Размер логотипа',
        logoPosition: 'Позиция логотипа',
        posLeft: 'Слева',
        posCenter: 'По центру',
        posRight: 'Справа',
        packaging: 'Упаковка',
        packagingStandard: 'Стандартная',
        packagingGiftBox: 'Подарочная коробка',
        quantity: 'Количество карт',
        customQtyPlaceholder: 'Укажите тираж',
        requestQuoteBtn: 'Запросить стоимость',
      },
      preview: {
        badge: 'Живой предпросмотр макета',
        boxCaption: 'Подарочный футляр с ложементом',
        standardCaption: 'Минималистичная базовая комплектация',
        unbrandedHint: 'Чистая карта без стороннего брендинга',
      },
    },
    digitalProfile: {
      eyebrow: '07 · Цифровой профиль',
      headline: 'Ваш бизнес всегда под рукой.',
      subtitle:
        'Наряду с физической картой клиент получает современную мобильную страницу с быстрым доступом ко всем каналам связи компании.',
      hostedNote:
        'При подключении управляемого онлайн-профиля (хостинг-решение согласовывается при заказе) вы сможете менять телефон, должность, ссылки и презентацию компании без перевыпуска физической NFC-карты.',
      includedTitle: 'Элементы цифрового профиля',
      includedItems: [
        'Фотография руководителя или корпоративный логотип',
        'Полное имя, должность и название организации',
        'Прямые кнопки звонка и отправки Email',
        'Быстрый переход в WhatsApp, Telegram и мессенджеры',
        'Корпоративный сайт и портфолио',
        'Ссылки на LinkedIn, Instagram и другие сети',
        'Кнопка сохранения контакта (.vcf) в адресную книгу',
      ],
      mockup: {
        demoTag: 'Пример мобильного интерфейса',
        name: 'Алина Смагулова',
        role: 'Директор по развитию',
        company: 'Корпоративный клиент (Пример)',
        saveBtn: 'Сохранить контакт',
        messengersLabel: 'Мессенджеры',
        websiteLabel: 'Официальный сайт',
        socialsLabel: 'Деловые сети',
      },
    },
    comparison: {
      eyebrow: '08 · Сравнение форматов',
      headline: 'Бумажные и NFC-визитки.',
      subtitle: 'Объективное сравнение практичности двух подходов для деловых коммуникаций.',
      colCriteria: 'Критерий',
      colPaper: 'Бумажная визитка',
      colNfc: 'NFC-визитка',
      rows: [
        {
          criteria: 'Передача контактов',
          paper: 'Передача вручную; данные необходимо перепечатывать в телефон',
          nfc: 'Открытие профиля при поднесении к совместимому NFC-смартфону',
        },
        {
          criteria: 'Обновление информации',
          paper: 'При смене телефона или должности требуется новая печать тиража',
          nfc: 'При наличии редактируемого онлайн-профиля данные обновляются без замены карты',
        },
        {
          criteria: 'Многоразовое использование',
          paper: 'Одноразовый расходный материал',
          nfc: 'Многоразовая карта для регулярного делового использования',
        },
        {
          criteria: 'Ссылки и социальные сети',
          paper: 'Только текст или статичный QR-код ограниченного объёма',
          nfc: 'Прямые кликабельные ссылки на мессенджеры, сайт и соцсети',
        },
        {
          criteria: 'Сохранение в телефон',
          paper: 'Высокая вероятность потери карточки до внесения номера',
          nfc: 'Мгновенное сохранение карточки контакта в адресную книгу (.vcf)',
        },
        {
          criteria: 'Корпоративная персонализация',
          paper: 'Полиграфическое оформление на бумаге или картоне',
          nfc: 'Брендирование карты и опциональный премиальный подарочный бокс',
        },
        {
          criteria: 'Впечатление клиента',
          paper: 'Привычный, но легко теряющийся формат',
          nfc: 'Запоминающийся тактильный контакт и технологичный имидж бренда',
        },
      ],
    },
    process: {
      eyebrow: '09 · Этапы работы',
      headline: 'Простой процесс корпоративного заказа.',
      subtitle: 'Прозрачное сопровождение от первого запроса до передачи готового тиража.',
      steps: [
        {
          number: '01',
          title: 'Оставляете заявку',
          description: 'Указываете ориентировочное количество карт, цвет и желаемый формат упаковки.',
        },
        {
          number: '02',
          title: 'Согласовываем дизайн и логотип',
          description: 'Готовим визуальную раскладку логотипа и персональных данных под ваш брендбук.',
        },
        {
          number: '03',
          title: 'Подтверждаем количество и стоимость',
          description: 'Фиксируем тираж, комплектацию подарочных боксов и итоговое коммерческое предложение.',
        },
        {
          number: '04',
          title: 'Изготавливаем персонализированные карты',
          description: 'Производим, персонализируем и проверяем считывание каждой NFC-карты перед упаковкой.',
        },
        {
          number: '05',
          title: 'Передаём готовый заказ',
          description: 'Организуем передачу заказа в Астане или отправку по городам Казахстана.',
        },
      ],
      deliveryTitle: 'География и доставка',
    },
    faq: {
      eyebrow: '10 · Вопросы и ответы',
      headline: 'Частые вопросы.',
      items: [
        {
          question: 'Что такое NFC-визитка?',
          answer:
            'Это премиальная физическая карта со встроенным пассивным NFC-чипом. При поднесении к совместимому смартфону она передаёт ссылку на цифровой профиль с вашими контактами, мессенджерами и информацией о компании.',
        },
        {
          question: 'Как работает NFC-визитка?',
          answer:
            'Вы подносите карту к зоне NFC-антенны смартфона (обычно верхняя или задняя часть корпуса). Смартфон считывает метку и отображает уведомление для открытия страницы контактов в браузере.',
        },
        {
          question: 'Нужна ли отдельная программа?',
          answer:
            'Нет. Ни владельцу карты, ни получателю контакта не требуется устанавливать специальное мобильное приложение — цифровой профиль открывается через стандартный браузер смартфона.',
        },
        {
          question: 'Работает ли карта с iPhone и Android?',
          answer:
            'Карта совместима с большинством современных моделей iPhone и Android, оснащённых модулем NFC. Доступность функции и точное расположение зоны считывания зависят от конкретной модели смартфона и его системных настроек (на некоторых устройствах Android модуль NFC должен быть включён в настройках).',
        },
        {
          question: 'Можно ли изменить контактные данные?',
          answer:
            'Да, если карта привязана к редактируемому онлайн-профилю: вы обновляете номер, должность или ссылки в профиле, и физическая карта продолжает открывать актуальную информацию. Конкретный формат обслуживания профиля согласовывается при оформлении заказа.',
        },
        {
          question: 'Нужно ли заряжать карту?',
          answer:
            'Нет. NFC-карта не содержит аккумулятора и не нуждается в подзарядке — чип питается исключительно от электромагнитного поля считывателя в момент касания.',
        },
        {
          question: 'Можно ли нанести логотип нашей компании?',
          answer:
            'Да. Мы выполняем корпоративную персонализацию с нанесением логотипа вашей компании, имени сотрудника, должности и индивидуального оформления для всей команды.',
        },
        {
          question: 'Можно ли заказать подарочную упаковку?',
          answer:
            'Да, помимо стандартной комплектации доступна версия Corporate Gift Edition — фирменная матовая чёрная подарочная коробка с мягким ложементом, созданная для корпоративных и VIP-подарков.',
        },
        {
          question: 'Можно ли заказать 100 или 200 карт?',
          answer:
            'Да, мы работаем с корпоративными тиражами на 50, 100, 200+ карт и более крупными партиями для конференций, филиальных сетей и новогодних подарков.',
        },
        {
          question: 'Сколько стоит корпоративный заказ?',
          answer:
            'Стоимость рассчитывается индивидуально и зависит от выбранного исполнения карты, сложности нанесения логотипа, наличия подарочных коробок и тиража. Оставьте заявку, чтобы получить актуальное коммерческое предложение.',
        },
        {
          question: 'Можно ли заказать доставку?',
          answer:
            'Да. Доставка и передача заказов доступны по Астане, а также в другие города Казахстана. Условия и способ доставки согласовываются при подтверждении заказа.',
        },
      ],
    },
    orderForm: {
      eyebrow: '11 · Корпоративный запрос',
      headline: 'Получить коммерческое предложение.',
      subtitle:
        'Заполните параметры заказа — мы подготовим расчёт стоимости и варианты брендирования под вашу задачу.',
      configAttachedTitle: 'Параметры из конструктора добавлены в заявку',
      clearConfig: 'Сбросить макет',
      fields: {
        name: 'Имя',
        namePlaceholder: 'Ваше имя и фамилия',
        company: 'Название компании',
        companyPlaceholder: 'Название организации',
        phone: 'Номер телефона',
        phonePlaceholder: '+7 (___) ___-__-__',
        email: 'Email',
        emailPlaceholder: 'name@company.kz',
        quantity: 'Количество карт',
        quantityPlaceholder: 'Например: 50',
        cardColor: 'Цвет карты',
        colorBlack: 'Black Edition (Чёрная)',
        colorWhite: 'White Edition (Белая)',
        packaging: 'Тип упаковки',
        packagingStandard: 'Стандартная упаковка',
        packagingGiftBox: 'Подарочная коробка',
        comment: 'Комментарий',
        commentPlaceholder: 'Укажите пожелания по логотипу, срокам или доставке',
        consent: 'Я согласен(на) на обработку указанных контактных данных для подготовки расчёта.',
      },
      submitBtn: 'Получить коммерческое предложение',
      submittingBtn: 'Формирование заявки...',
      validation: {
        requiredName: 'Пожалуйста, укажите ваше имя (минимум 2 символа).',
        requiredCompany: 'Пожалуйста, укажите название компании.',
        invalidPhone: 'Введите корректный номер телефона (10–15 цифр).',
        invalidEmail: 'Введите корректный адрес электронной почты.',
        invalidQuantity: 'Укажите корректное количество карт (от 1).',
        requiredConsent: 'Необходимо подтвердить согласие на обработку данных.',
      },
      result: {
        preparedTitle: 'Заявка сформирована',
        sentTitle: 'Заявка успешно отправлена',
        preparedDescription:
          'Серверная отправка на этом сайте не подключена — ваша заявка проверена и готова к отправке менеджеру через WhatsApp или копированием текста ниже.',
        sentDescription: 'Спасибо! Ваш запрос передан. Мы свяжемся с вами по указанным контактам.',
        errorTitle: 'Не удалось отправить на сервер',
        errorDescription:
          'Произошла ошибка при обращении к серверу. Вы можете сразу отправить сформированный текст заявки через WhatsApp или скопировать его вручную.',
        openWhatsApp: 'Отправить заявку в WhatsApp',
        whatsappNotConfigured:
          'Номер WhatsApp ещё не настроен в конфигурации сайта (src/config/site.ts). Скопируйте готовый текст заявки ниже.',
        copySummary: 'Скопировать текст заявки',
        copied: 'Текст скопирован',
        editAgain: 'Изменить параметры',
      },
    },
    finalCta: {
      eyebrow: 'Готовы к новому стандарту?',
      headline: 'Будущее деловых знакомств начинается с одного касания.',
      subtitle:
        'Закажите тестовый образец для руководителя или рассчитайте корпоративный тираж для всей компании.',
      primaryBtn: 'Заказать NFC-визитку',
      secondaryBtn: 'Связаться с нами',
    },
    footer: {
      navigationTitle: 'Навигация',
      contactsTitle: 'Контакты',
      languageTitle: 'Язык интерфейса',
      privacyLink: 'Политика конфиденциальности',
      privacyTitle: 'Политика конфиденциальности',
      privacyBody: [
        'Данные, вводимые в форму запроса и интерактивный конструктор визитки (включая загружаемые изображения логотипов), обрабатываются локально в вашем браузере для формирования текста коммерческого запроса.',
        'Если в конфигурации сайта не подключён внешний сервер обработки заявок, информация никуда не передаётся автоматически до тех пор, пока вы самостоятельно не отправите её через мессенджер или электронную почту.',
        'Контакты для связи, юридические реквизиты и политика обработки данных настраиваются владельцем сайта в централизованном конфигурационном файле.',
      ],
      closeModal: 'Закрыть',
      rights: 'Все права на визуальные и текстовые материалы защищены.',
      unconfiguredContactNote: 'Контактные данные настраиваются в src/config/site.ts',
    },
    floatingWhatsapp: {
      label: 'WhatsApp',
      ariaLabel: 'Связаться в WhatsApp',
    },
  },
  kz: {
    nav: {
      home: 'Басты бет',
      about: 'Өнім туралы',
      howItWorks: 'Қалай жұмыс істейді',
      corporate: 'Бизнеске',
      customizer: 'Дербестендіру',
      faq: 'FAQ',
      contacts: 'Байланыс',
      orderCta: 'Тапсырыс беру',
      openMenu: 'Мәзірді ашу',
      closeMenu: 'Мәзірді жабу',
    },
    hero: {
      eyebrow: 'Астана, Қазақстан · Корпоративтік стандарт',
      headline: 'Бір жанасу. Шексіз мүмкіндіктер.',
      subtitle:
        'Жаңа буынның премиум NFC-визиткалары. Сіздің байланыстарыңыз, брендіңіз және бизнесіңіз — бір жанасуда.',
      primaryCta: 'NFC-визиткаға тапсырыс беру',
      secondaryCta: 'Қалай жұмыс істейді',
      soundOn: 'Дыбыс қосулы',
      soundOff: 'Дыбыс өшірулі',
      videoPlaceholderNote: 'Студиялық өнім таныстырылымы · Сыйлық қорабы',
    },
    about: {
      eyebrow: '01 · Өнім туралы',
      headline: 'Жай визиткадан да артық.',
      lead: 'Физикалық NFC-визитка сіздің цифрлық профиліңізді үйлесімді смартфонға бір секундта жібереді — бөлек қосымша орнатпай-ақ және қағаз карталарды өзіңізбен алып жүрмей-ақ.',
      noteNoCharge:
        'Карта пассивті режимде жұмыс істейді: қуаттауды, батареяны немесе техникалық қызмет көрсетуді қажет етпейді.',
      noteCompatibility:
        'NFC технологиясын қолдайтын заманауи смартфондармен үйлесімді (NFC қолжетімділігі мен оқу тәртібі смартфон үлгісіне және оның баптауларына байланысты).',
      fieldsTitle: 'Цифрлық профиль нені қамтиды',
      fields: [
        'Аты-жөні',
        'Лауазымы',
        'Телефон нөмірі',
        'Email',
        'Компания логотипі',
        'WhatsApp',
        'Instagram',
        'Telegram',
        'LinkedIn',
        'Компания сайты',
        'Қосымша іскерлік сілтемелер',
      ],
      previewLabel: 'Профильдің демонстрациялық макеті',
    },
    howItWorks: {
      eyebrow: '02 · Интерактивті демонстрация',
      headline: 'Жаңа буынның іскерлік танысуы.',
      subtitle:
        'Іскерлік кездесуде байланыс алмасу қалай өтетінін көру үшін төмендегі батырманы басыңыз.',
      steps: [
        {
          number: '01',
          title: 'Картаны жақындатыңыз',
          description:
            'Физикалық NFC-визитканы сұхбаттасушының үйлесімді смартфонындағы NFC оқу аймағына жақындатыңыз.',
        },
        {
          number: '02',
          title: 'Профильді ашыңыз',
          description:
            'Экранда контактісіз оқу хабарламасы пайда болады. Хабарламаны басқан кезде цифрлық профиль бірден ашылады.',
        },
        {
          number: '03',
          title: 'Байланысты сақтаңыз',
          description:
            'Сұхбаттасушы телефон нөмірін, поштаны, мессенджерлер мен компания сілтемелерін бір басу арқылы мекенжай кітабына сақтайды.',
        },
      ],
      tryButton: 'NFC сынап көру',
      resetButton: 'Сценарийді қайталау',
      demoBadge: 'Демонстрация · Шартты профиль',
      demoNotice: 'Танысу үшін симуляцияланған сценарий мен үлгі деректер көрсетілген.',
      phoneStatusIdle: 'Симуляцияны бастау үшін «NFC сынап көру» батырмасын басыңыз',
      phoneStatusDetecting: 'Карта NFC антеннасына жақындауда...',
      phoneStatusNotification: 'Смартфон экранындағы хабарламаны басыңыз',
      phoneStatusProfile: 'Цифрлық профиль ашылды — төмендегі батырмаларды тексеріңіз',
      notificationTitle: 'NFC-белгі анықталды',
      notificationBody: 'Визитканы ашу · Үлгі профиль',
      tapToOpen: 'Ашу',
      demoProfile: {
        name: 'Тимур Асанов',
        role: 'Басқарушы серіктес (Үлгі)',
        company: 'Qazaq Capital Advisory (Мысал)',
        city: 'Астана, Қазақстан',
        phoneLabel: 'Телефон (үлгі)',
        phoneValue: '+7 (700) 000-00-00',
        emailLabel: 'Email (үлгі)',
        emailValue: 'demo@example.kz',
        websiteLabel: 'Сайт (мысал)',
        websiteValue: 'example.kz',
        saveContact: 'Байланысты сақтау',
        savedFeedback: '.vcf файлы жасалды',
        callBtn: 'Қоңырау шалу',
        writeBtn: 'Жазу',
        socialsBtn: 'Әлеуметтік желілер',
        actionCallMsg: 'Демо-әрекет: мұнда иесінің жұмыс нөміріне қоңырау шалу іске қосылады.',
        actionWriteMsg: 'Демо-әрекет: иесімен WhatsApp немесе Telegram чаты ашылады.',
        actionSocialsMsg: 'Демо-әрекет: корпоративтік LinkedIn / Instagram парақшасына өту.',
      },
    },
    benefits: {
      eyebrow: '03 · Артықшылықтар',
      headline: 'Бір карта. Көбірек мүмкіндік.',
      subtitle:
        'Басшыларға, сату бөлімдеріне және корпоративтік брендтерге арналған іскерлік коммуникация құралы.',
      items: [
        {
          title: 'Бөлек қосымшасыз',
          description: 'Алушыға профильді ашу және байланысты сақтау үшін қосымша бағдарлама жүктеу қажет емес.',
        },
        {
          title: 'Қуаттаусыз және батареясыз',
          description: 'Кіріктірілген пассивті NFC-чип смартфон оқу құрылғысының сигналынан іске қосылады.',
        },
        {
          title: 'Лезде байланыс алмасу',
          description: 'Іскерлік сілтемелер мен нөмірлердің толық жиынтығын жіберу бір секунд алады.',
        },
        {
          title: 'Дербес цифрлық профиль',
          description: 'Байланыстары, мессенджерлері және компания сипаттамасы бар реттелген парақша.',
        },
        {
          title: 'Картаны ауыстырмай жаңарту',
          description:
            'Өңделетін онлайн-профиль қосылған жағдайда байланыс деректері физикалық картаны ауыстырмай жаңартылады.',
        },
        {
          title: 'Компанияның фирмалық дизайны',
          description: 'Брендтің бірыңғай стилінде логотипті, есімді және корпоративтік элементтерді орналастыру.',
        },
        {
          title: 'Қағаз визиткаларды азайту',
          description: 'Бір төзімді карта жүздеген бір реттік қағаз визитканың орнын басады.',
        },
        {
          title: 'Премиум алғашқы әсер',
          description: 'Тактильді материал мен сыйлық қорабы кездесудің алғашқы секундынан мәртебені айқындайды.',
        },
      ],
    },
    collection: {
      eyebrow: '04 · Топтама',
      headline: 'Ымырасыз сапа мен стиль.',
      subtitle:
        'NEXID фирмалық карталары негізгі брендтік нұсқада да, бүкіл командаға арналған корпоративтік логотиппен де қолжетімді.',
      priceLabel: 'Бағасы',
      defaultPrice: 'Құнын білу',
      customizeBtn: 'Конструкторда баптау',
      inquireBtn: 'Құнын білу',
      products: [
        {
          id: 'black',
          name: 'NEXID Black Edition',
          editionTag: 'Минималистік классика',
          description:
            'Ұстамды геометриясы, фирмалық логотипі және корпоративтік дербестендіру опциясы бар күңгірт қара NEXID NFC-визиткасы.',
          specs: ['Күңгірт қара жабын', 'NEXID фирмалық дизайны', 'Корпоративтік логотип опциясы'],
        },
        {
          id: 'white',
          name: 'NEXID White Edition',
          editionTag: 'Таза сәулеттік стиль',
          description:
            'Контрасты фирмалық белгі мен корпоративтік бренд элементтерін мінсіз айқындайтын талғампаз ақ NEXID NFC-визиткасы.',
          specs: ['Күңгірт ақ беткі қабат', 'Басып шығарудың жоғары контрасты', 'Корпоративтік логотип опциясы'],
        },
        {
          id: 'gift',
          name: 'NEXID Corporate Gift Edition',
          editionTag: 'Сыйлық форматы',
          description:
            'Премиум сағат қораптарынан шабыттанған үлкен күңгірт қара сыйлық қорабындағы NEXID NFC-визиткасы.',
          specs: ['NEXID брендті қара боксы', 'Картаға арналған барқыт төсем', 'VIP-сыйлықтарға дайын шешім'],
        },
      ],
    },
    corporate: {
      eyebrow: '05 · Бизнеске және B2B',
      headline: 'Жұмысын жалғастыратын сыйлық.',
      subtitle:
        'Дербестендірілген NFC-визиткалар — басшылар, қызметкерлер, серіктестер және VIP-клиенттер үшін заманауи корпоративтік сыйлық.',
      cta: 'Корпоративтік ұсыныс алу',
      reasonsTitle: 'Компанияларда қолдану сценарийлері',
      reasons: [
        'Корпоративтік бірегейлік пен брендтің визуалды стандартын нығайту',
        'Кездесулер мен келіссөздерде кәсіби іскерлік нетворкинг',
        'Негізгі іскерлік серіктестер мен VIP-клиенттерге арналған премиум сыйлықтар',
        'Жаңа қызметкерлерді бейімдеу кезіндегі қарсы алу жинақтары (onboarding)',
        'Басшылар мен топ-менеджментке арналған мәртебелі іскерлік сыйлықтар',
        'Халықаралық конференциялар мен көрмелерге арналған мерч және цифрлық өнімдер',
        'Практикалық құндылығы бар жаңа жылдық және мерекелік корпоративтік сыйлықтар',
        'Компанияның барлық штаты үшін бірыңғай цифрлық байланыс стандарты',
      ],
      exampleLabel: 'Корпоративтік дербестендіру мысалы',
      exampleTitle: 'Тапсырыс берушінің логотипін орналастыру',
      exampleCaption:
        'Негізгі өнім бөгде логотиптерсіз жеткізіледі. Корпоративтік клиенттер үшін жеке брендинг орындалады (соның ішінде STEM ACADEMIA сияқты білім беру ұйымдары мен компаниялардың үлгі макеттері тек мысал ретінде көрсетіледі).',
    },
    customizer: {
      eyebrow: '06 · Интерактивті конструктор',
      headline: 'Картаңызды дербестендіріңіз.',
      subtitle:
        'Карта түсін таңдаңыз, құрылғыңызда алдын ала қарау үшін логотип жүктеңіз, қаптама мен таралымды көрсетіңіз — параметрлер өтінімге автоматты түрде беріледі.',
      controls: {
        cardColor: 'NFC-картаның түсі',
        blackLabel: 'Black Edition',
        whiteLabel: 'White Edition',
        logoUpload: 'Картадағы логотип (жергілікті алдын ала қарау)',
        logoUploadHint: 'Өз логотипін жүктеу',
        useSampleEmblem: 'NEXID логотипі',
        removeLogo: 'Логотипсіз',
        localNotice: 'Файл браузерде жергілікті өңделеді және серверге жіберілмейді.',
        ownerName: 'Картадағы есім (міндетті емес)',
        ownerNamePlaceholder: 'Мысалы: Данияр Қасымов',
        ownerTitle: 'Лауазымы / бөлім',
        ownerTitlePlaceholder: 'Мысалы: Бас директор',
        logoSize: 'Логотип өлшемі',
        logoPosition: 'Логотип орны',
        posLeft: 'Сол жақ',
        posCenter: 'Ортасы',
        posRight: 'Оң жақ',
        packaging: 'Қаптама',
        packagingStandard: 'Стандартты',
        packagingGiftBox: 'Сыйлық қорабы',
        quantity: 'Карталар саны',
        customQtyPlaceholder: 'Санын енгізіңіз',
        requestQuoteBtn: 'Құнын сұрату',
      },
      preview: {
        badge: 'Макетті тікелей алдын ала қарау',
        boxCaption: 'Төсемі бар сыйлық футляры',
        standardCaption: 'Минималистік базалық жинақ',
        unbrandedHint: 'Бөгде брендингсіз таза карта',
      },
    },
    digitalProfile: {
      eyebrow: '07 · Цифрлық профиль',
      headline: 'Бизнесіңіз әрқашан қол астында.',
      subtitle:
        'Физикалық картамен қатар клиент компанияның барлық байланыс арналарына жылдам қол жеткізетін заманауи мобильді парақша алады.',
      hostedNote:
        'Басқарылатын онлайн-профиль қосылған жағдайда (хостинг форматы тапсырыс кезінде келісіледі) физикалық NFC-картаны ауыстырмай-ақ телефонды, лауазымды, сілтемелерді және презентацияны жаңарта аласыз.',
      includedTitle: 'Цифрлық профиль элементтері',
      includedItems: [
        'Басшының фотосы немесе корпоративтік логотип',
        'Толық аты-жөні, лауазымы және ұйым атауы',
        'Қоңырау шалу және Email жіберу батырмалары',
        'WhatsApp, Telegram және мессенджерлерге жылдам өту',
        'Корпоративтік сайт және портфолио',
        'LinkedIn, Instagram және басқа желілерге сілтемелер',
        'Мекенжай кітабына байланысты сақтау (.vcf) батырмасы',
      ],
      mockup: {
        demoTag: 'Мобильді интерфейс үлгісі',
        name: 'Алина Смағұлова',
        role: 'Даму жөніндегі директор',
        company: 'Корпоративтік клиент (Мысал)',
        saveBtn: 'Байланысты сақтау',
        messengersLabel: 'Мессенджерлер',
        websiteLabel: 'Ресми сайт',
        socialsLabel: 'Іскерлік желілер',
      },
    },
    comparison: {
      eyebrow: '08 · Форматтарды салыстыру',
      headline: 'Қағаз және NFC-визиткалар.',
      subtitle: 'Іскерлік коммуникациядағы екі тәсілдің практикалық артықшылықтарын объективті салыстыру.',
      colCriteria: 'Критерий',
      colPaper: 'Қағаз визитка',
      colNfc: 'NFC-визитка',
      rows: [
        {
          criteria: 'Байланыс алмасу',
          paper: 'Қолмен беру; деректерді телефонға қайта теру қажет',
          nfc: 'Үйлесімді NFC-смартфонға жақындатқанда профиль ашылады',
        },
        {
          criteria: 'Деректерді жаңарту',
          paper: 'Нөмір немесе лауазым өзгерсе, жаңа таралым басып шығару керек',
          nfc: 'Өңделетін онлайн-профиль болғанда деректер картаны ауыстырмай жаңарады',
        },
        {
          criteria: 'Көп реттік қолдану',
          paper: 'Бір реттік шығын материалы',
          nfc: 'Тұрақты іскерлік қолдануға арналған көп реттік карта',
        },
        {
          criteria: 'Сілтемелер мен әлеуметтік желілер',
          paper: 'Тек мәтін немесе шектеулі статикалық QR-код',
          nfc: 'Мессенджерлерге, сайтқа және әлеуметтік желілерге тікелей сілтемелер',
        },
        {
          criteria: 'Телефонға сақтау',
          paper: 'Нөмірді жазғанға дейін карточканың жоғалу ықтималдығы жоғары',
          nfc: 'Байланыс карточкасын мекенжай кітабына лезде сақтау (.vcf)',
        },
        {
          criteria: 'Корпоративтік дербестендіру',
          paper: 'Қағаз немесе картон бетіндегі полиграфиялық рәсімдеу',
          nfc: 'Картаны брендингтеу және опционалды премиум сыйлық боксы',
        },
        {
          criteria: 'Клиент әсері',
          paper: 'Үйреншікті, бірақ оңай жоғалатын формат',
          nfc: 'Есте қаларлық тактильді байланыс және брендтің технологиялық имиджі',
        },
      ],
    },
    process: {
      eyebrow: '09 · Жұмыс кезеңдері',
      headline: 'Корпоративтік тапсырыстың қарапайым үдерісі.',
      subtitle: 'Алғашқы сұраныстан бастап дайын таралымды тапсыруға дейін ашық сүйемелдеу.',
      steps: [
        {
          number: '01',
          title: 'Өтінім қалдырасыз',
          description: 'Карталардың шамамен санын, түсін және қалаған қаптама форматын көрсетесіз.',
        },
        {
          number: '02',
          title: 'Дизайн мен логотипті келісеміз',
          description: 'Брендбукке сай логотип пен дербес деректердің визуалды орналасуын дайындаймыз.',
        },
        {
          number: '03',
          title: 'Саны мен құнын растаймыз',
          description: 'Таралымды, сыйлық бокстарының жиынтығын және қорытынды коммерциялық ұсынысты бекітеміз.',
        },
        {
          number: '04',
          title: 'Дербестендірілген карталарды дайындаймыз',
          description: 'Қаптама алдында әр NFC-картаны өндіріп, дербестендіріп және оқылуын тексереміз.',
        },
        {
          number: '05',
          title: 'Дайын тапсырысты тапсырамыз',
          description: 'Астана қаласында тапсыруды немесе Қазақстан қалаларына жөнелтуді ұйымдастырамыз.',
        },
      ],
      deliveryTitle: 'География және жеткізу',
    },
    faq: {
      eyebrow: '10 · Сұрақтар мен жауаптар',
      headline: 'Жиі қойылатын сұрақтар.',
      items: [
        {
          question: 'NFC-визитка деген не?',
          answer:
            'Бұл кіріктірілген пассивті NFC-чипі бар премиум физикалық карта. Үйлесімді смартфонға жақындатқанда ол сіздің байланыстарыңыз, мессенджерлеріңіз және компания туралы ақпараты бар цифрлық профильге сілтеме береді.',
        },
        {
          question: 'NFC-визитка қалай жұмыс істейді?',
          answer:
            'Картаны смартфонның NFC-антенна аймағына (әдетте корпустың жоғарғы немесе артқы бөлігі) жақындатасыз. Смартфон белгіні оқып, браузерде байланыстар парақшасын ашу туралы хабарлама көрсетеді.',
        },
        {
          question: 'Бөлек бағдарлама қажет пе?',
          answer:
            'Жоқ. Карта иесіне де, байланысты алушыға да арнайы мобильді қосымша орнату қажет емес — цифрлық профиль смартфонның стандартты браузерінде ашылады.',
        },
        {
          question: 'Карта iPhone және Android құрылғыларымен жұмыс істей ме?',
          answer:
            'Карта NFC модулімен жабдықталған заманауи iPhone және Android үлгілерінің басым бөлігімен үйлесімді. Функцияның қолжетімділігі мен оқу аймағының дәл орналасуы смартфонның нақты үлгісіне және жүйелік баптауларына байланысты (кейбір Android құрылғыларында баптауларда NFC модулі қосулы болуы тиіс).',
        },
        {
          question: 'Байланыс деректерін өзгертуге бола ма?',
          answer:
            'Иә, егер карта өңделетін онлайн-профильге байланған болса: сіз профильдегі нөмірді, лауазымды немесе сілтемелерді жаңартасыз, ал физикалық карта өзекті ақпаратты ашуды жалғастырады. Профильге қызмет көрсетудің нақты форматы тапсырысты рәсімдеу кезінде келісіледі.',
        },
        {
          question: 'Картаны қуаттау қажет пе?',
          answer:
            'Жоқ. NFC-картада аккумулятор жоқ және қайта қуаттауды қажет етпейді — чип жанасу сәтінде оқу құрылғысының электромагниттік өрісінен қуат алады.',
        },
        {
          question: 'Компаниямыздың логотипін орналастыруға бола ма?',
          answer:
            'Иә. Біз бүкіл команда үшін компанияңыздың логотипін, қызметкердің есімін, лауазымын және жеке рәсімдеуді орналастыра отырып корпоративтік дербестендіру орындаймыз.',
        },
        {
          question: 'Сыйлық қаптамасына тапсырыс беруге бола ма?',
          answer:
            'Иә, стандартты жинақтан бөлек Corporate Gift Edition нұсқасы қолжетімді — корпоративтік және VIP-сыйлықтарға арналған жұмсақ төсемі бар фирмалық күңгірт қара сыйлық қорабы.',
        },
        {
          question: '100 немесе 200 картаға тапсырыс беруге бола ма?',
          answer:
            'Иә, біз конференциялар, филиалдық желілер және жаңа жылдық сыйлықтар үшін 50, 100, 200+ және одан да ірі корпоративтік таралымдармен жұмыс істейміз.',
        },
        {
          question: 'Корпоративтік тапсырыс қанша тұрады?',
          answer:
            'Құны жеке есептеледі және таңдалған карта орындалуына, логотипті орналастыру күрделілігіне, сыйлық қораптарының болуына және таралым көлеміне байланысты. Өзекті коммерциялық ұсыныс алу үшін өтінім қалдырыңыз.',
        },
        {
          question: 'Жеткізуге тапсырыс беруге бола ма?',
          answer:
            'Иә. Астана бойынша, сондай-ақ Қазақстанның басқа қалаларына жеткізу және тапсырысты табыстау қолжетімді. Жеткізу шарттары мен тәсілі тапсырысты растау кезінде келісіледі.',
        },
      ],
    },
    orderForm: {
      eyebrow: '11 · Корпоративтік сұраныс',
      headline: 'Коммерциялық ұсыныс алу.',
      subtitle:
        'Тапсырыс параметрлерін толтырыңыз — біз сіздің міндетіңізге сай құнын есептеп, брендинг нұсқаларын дайындаймыз.',
      configAttachedTitle: 'Конструктор параметрлері өтінімге қосылды',
      clearConfig: 'Макетті тазарту',
      fields: {
        name: 'Аты-жөні',
        namePlaceholder: 'Сіздің аты-жөніңіз',
        company: 'Компания атауы',
        companyPlaceholder: 'Ұйым атауы',
        phone: 'Телефон нөмірі',
        phonePlaceholder: '+7 (___) ___-__-__',
        email: 'Email',
        emailPlaceholder: 'name@company.kz',
        quantity: 'Карталар саны',
        quantityPlaceholder: 'Мысалы: 50',
        cardColor: 'Карта түсі',
        colorBlack: 'Black Edition (Қара)',
        colorWhite: 'White Edition (Ақ)',
        packaging: 'Қаптама түрі',
        packagingStandard: 'Стандартты қаптама',
        packagingGiftBox: 'Сыйлық қорабы',
        comment: 'Түсініктеме',
        commentPlaceholder: 'Логотип, мерзім немесе жеткізу бойынша тілектеріңізді жазыңыз',
        consent: 'Есептеу дайындау үшін көрсетілген байланыс деректерін өңдеуге келісемін.',
      },
      submitBtn: 'Коммерциялық ұсыныс алу',
      submittingBtn: 'Өтінім жасалуда...',
      validation: {
        requiredName: 'Өтінеміз, аты-жөніңізді көрсетіңіз (кемінде 2 таңба).',
        requiredCompany: 'Өтінеміз, компания атауын көрсетіңіз.',
        invalidPhone: 'Дұрыс телефон нөмірін енгізіңіз (10–15 сан).',
        invalidEmail: 'Дұрыс электрондық пошта мекенжайын енгізіңіз.',
        invalidQuantity: 'Карталардың дұрыс санын көрсетіңіз (1-ден бастап).',
        requiredConsent: 'Деректерді өңдеуге келісімді растау қажет.',
      },
      result: {
        preparedTitle: 'Өтінім дайындалды',
        sentTitle: 'Өтінім сәтті жіберілді',
        preparedDescription:
          'Бұл сайтта серверлік жіберу қосылмаған — өтініміңіз тексерілді және менеджерге WhatsApp арқылы жіберуге немесе төмендегі мәтінді көшіруге дайын.',
        sentDescription: 'Рақмет! Сұранысыңыз жіберілді. Көрсетілген байланыс арқылы хабарласамыз.',
        errorTitle: 'Серверге жіберу мүмкін болмады',
        errorDescription:
          'Серверге жүгіну кезінде қате орын алды. Дайын өтінім мәтінін WhatsApp арқылы жіберуге немесе қолмен көшіруге болады.',
        openWhatsApp: 'Өтінімді WhatsApp-қа жіберу',
        whatsappNotConfigured:
          'Сайт баптауларында WhatsApp нөмірі әлі көрсетілмеген (src/config/site.ts). Төмендегі дайын өтінім мәтінін көшіріп алыңыз.',
        copySummary: 'Өтінім мәтінін көшіру',
        copied: 'Мәтін көшірілді',
        editAgain: 'Параметрлерді өзгерту',
      },
    },
    finalCta: {
      eyebrow: 'Жаңа стандартқа дайынсыз ба?',
      headline: 'Іскерлік танысудың болашағы бір жанасудан басталады.',
      subtitle:
        'Басшыға арналған сынақ үлгісіне тапсырыс беріңіз немесе бүкіл компания үшін корпоративтік таралымды есептетіңіз.',
      primaryBtn: 'NFC-визиткаға тапсырыс беру',
      secondaryBtn: 'Бізбен байланысу',
    },
    footer: {
      navigationTitle: 'Навигация',
      contactsTitle: 'Байланыс',
      languageTitle: 'Интерфейс тілі',
      privacyLink: 'Құпиялылық саясаты',
      privacyTitle: 'Құпиялылық саясаты',
      privacyBody: [
        'Сұраныс формасына және интерактивті визитка конструкторына енгізілетін деректер (жүктелетін логотип кескіндерін қоса) коммерциялық сұраныс мәтінін қалыптастыру үшін сіздің браузеріңізде жергілікті өңделеді.',
        'Егер сайт конфигурациясында сыртқы өтінім өңдеу сервері қосылмаған болса, сіз мессенджер немесе электрондық пошта арқылы өз бетіңізше жібермейінше ақпарат автоматты түрде ешқайда берілмейді.',
        'Байланыс деректері, заңды деректемелер және деректерді өңдеу саясаты сайт иесі тарапынан орталықтандырылған конфигурация файлында бапталады.',
      ],
      closeModal: 'Жабу',
      rights: 'Визуалды және мәтіндік материалдарға барлық құқықтар қорғалған.',
      unconfiguredContactNote: 'Байланыс деректері src/config/site.ts файлында бапталады',
    },
    floatingWhatsapp: {
      label: 'WhatsApp',
      ariaLabel: 'WhatsApp арқылы байланысу',
    },
  },
};
