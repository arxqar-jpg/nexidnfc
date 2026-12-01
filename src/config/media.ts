export interface MediaAsset {
  src: string;
  alt: {
    ru: string;
    kz: string;
  };
}

export interface MediaConfig {
  /**
   * Official uploaded NEXID brand logo.
   */
  brandLogo: string;
  /**
   * Square cropped favicon derived from the uploaded NEXID logo.
   */
  favicon: string;
  /**
   * Optional uploaded hero promotional video (.mp4 or .webm).
   * Drop your file into /public/media/hero-promo.mp4 and set heroVideoUrl to "/media/hero-promo.mp4".
   * When empty, the hero displays the branded NEXID gift box product showcase.
   */
  heroVideoUrl: string;
  heroPoster: MediaAsset;
  blackEdition: MediaAsset;
  whiteEdition: MediaAsset;
  corporateGiftEdition: MediaAsset;
  nfcTapLifestyle: MediaAsset;
  /**
   * Optional uploaded corporate customization showcase photo (e.g. branded client card example).
   * Shown strictly as an example of corporate logo customization, never as NEXID's own brand.
   */
  corporateCustomExampleUrl: string;
}

export const mediaConfig: MediaConfig = {
  brandLogo: '/assets/aistudio/image_01787f26.png',
  favicon: '/favicon.png',
  heroVideoUrl: '',
  heroPoster: {
    src: '/src/assets/images/hero_nfc_gift_box_1796166051783.jpg',
    alt: {
      ru: 'Премиальная матовая чёрная NFC-визитка NEXID в чёрной подарочной коробке',
      kz: 'Қара сыйлық қорабындағы премиум күңгірт қара NEXID NFC-визиткасы',
    },
  },
  blackEdition: {
    src: '/src/assets/images/product_black_edition_1796166053796.jpg',
    alt: {
      ru: 'NFC-визитка NEXID Black Edition в матовом чёрном исполнении',
      kz: 'Күңгірт қара орындаудағы NEXID Black Edition NFC-визиткасы',
    },
  },
  whiteEdition: {
    src: '/src/assets/images/product_white_edition_1796166053682.jpg',
    alt: {
      ru: 'NFC-визитка NEXID White Edition в матовом белом исполнении',
      kz: 'Күңгірт ақ орындаудағы NEXID White Edition NFC-визиткасы',
    },
  },
  corporateGiftEdition: {
    src: '/src/assets/images/product_corporate_box_1796166053142.jpg',
    alt: {
      ru: 'Корпоративная NFC-визитка NEXID в матовой чёрной подарочной коробке',
      kz: 'Күңгірт қара сыйлық қорабындағы корпоративтік NEXID NFC-визиткасы',
    },
  },
  nfcTapLifestyle: {
    src: '/src/assets/images/nfc_tap_lifestyle_1796166053772.jpg',
    alt: {
      ru: 'Использование NFC-визитки NEXID рядом со смартфоном',
      kz: 'Смартфон жанында NEXID NFC-визиткасын қолдану',
    },
  },
  corporateCustomExampleUrl: '',
};
