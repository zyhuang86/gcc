// All site text lives here. Edit this file to update the website.
// Each language has the same shape; `zCn` is the default (served at "/"),
// `en` is served at "/en".

export const links = [
  {
    href: 'https://www.gracetoday.org/',
    label: 'Grace Community Church of Frederick Maryland',
  },
  {
    href: 'https://www.biblegateway.com/',
    label: 'www.biblegateway.com',
    note: 'Quickly find Bible verses in English or Chinese',
  },
  { href: 'https://www.family.org/', label: 'www.family.org', note: 'Focus on the Family' },
  {
    href: 'http://www.dltk-bible.com/links.htm',
    label: 'www.dltk-bible.com',
    note: 'Kids crafts & lesson plans.',
  },
  {
    href: 'http://christiananswers.net/creation/menu-bible.html',
    label: 'christiananswers.net',
    note: 'Check out this web site, if you have questions like:',
    questions: [
      'Does God really exist? How can we know?',
      'If God made everything, who made God?',
      'How did bad things come about?',
      'Why does God allow innocent people to suffer?',
      'Should Genesis be taken literally?',
    ],
  },
];

// Photos shown on the Media page, in order.
export const gallery = [
  { src: '/img/gallery/2017-group_photo.jpg', alt: '2017 group photo' },
  { src: '/img/gallery/2017-tug_of_warB.jpg', alt: '2017 picnic — tug of war' },
  { src: '/img/gallery/2017-tug_of_warA.jpg', alt: '2017 picnic — tug of war' },
  { src: '/img/gallery/2016-about.jpg', alt: '2016 church gathering' },
  { src: '/img/gallery/2016-activities2.jpg', alt: '2016 activities' },
  { src: '/img/gallery/2016-IMG_3219.jpg', alt: '2016 fellowship' },
  { src: '/img/gallery/2016-events.jpg', alt: '2016 events' },
  { src: '/img/gallery/2016-choir.jpg', alt: '2016 choir' },
  { src: '/img/gallery/2016-performance.jpg', alt: '2016 performance' },
];

// Set `show: true` to put an event announcement at the top of the home page.
export const eventImage = '/img/greenbrier.jpg';

export const content = {
  zhTw: {
    htmlLang: 'zh-Hant',
    siteName: '費德列恩典華人教會',
    nav: {
      home: '主頁',
      events: '聚會',
      about: '關於',
      worship: '主日敬拜',
      contact: '聯繫',
      donation: '奉獻',
      media: '媒體',
      links: '鏈接',
      switchZhCn: '简体中文',
      switchEn: 'English'
    },
    hero: {
      title: '費德列恩典華人教會',
      subtitle: 'Grace Chinese Church of Frederick',
      lines: [
        '我們是個追求認識神， 愛慕神， 服事神的教會。',
        '很願意和每一個人分享神對我們的愛，和在耶穌基督裡的豐盛恩典。',
        '感謝讚美神！',
      ],
    },
    about: [
      {
        heading: '教會簡介',
        text: '耶穌對他們說：來跟從我，我要叫你們得人如得魚一樣。',
        cite: '馬太福音 4:19',
      },
      { heading: '使命宣言', text: '還福音債的教會 追求認識神， 愛慕神，事奉神的教會.' },
      {
        heading: '今年主題: 隨從聖靈，同心禱告',
        text: '況且，我們的軟弱有聖靈幫助；我們本不曉得當怎樣禱告，只是聖靈親自用說不出來的歎息替我們禱告。',
        cite: '羅馬書 8:26',
      },
    ],
    worship: {
      heading: '主日敬拜',
      intro: '神是個靈，所以拜祂的必須用心靈和誠實拜祂。約4:24',
      groups: [
        {
          title: '主日時間安排',
          items: [
            '1:00PM - 2:00PM  主日敬拜',
            '2:00PM - 3:00PM  交流',
          ],
        },
        {
          title: '兒童主日學',
          items: ['1:00PM - 2:00PM 兒童主日學: 宋玉榮'],
        },
      ],
      note: null,
    },
    contact: {
      heading: '聯繫',
      addressLabel: '地址',
      phoneLabel: '李牧師電話：',
      message:
        '我們是個追求認識神， 愛慕神， 服事神的教會。很願意和每一個人分享神對我們的愛，和在耶穌基督裡的豐盛恩典。感謝讚美神！',
      signature: '~ 李牧師',
      pastorAlt: '李牧師',
    },
    donation: {
      heading: '奉獻',
      label: '郵寄奉獻',
      message: '支票捐款，請直接寄至我們的郵政信箱地址',
    },
    linksHeading: '鏈接',
    mediaHeading: '媒體',
  },

  zhCn: {
    htmlLang: 'zh-Hans',
    siteName: '费德列恩典华人教会',
    nav: {
      home: '主页',
      events: '聚会',
      about: '关于',
      worship: '主日敬拜',
      contact: '联系',
      donation: '奉献',
      media: '媒体',
      links: '链接',
      switchZhTw: '繁體中文',
      switchEn: 'English'
    },
    hero: {
      title: '费德列恩典华人教会',
      subtitle: 'Grace Chinese Church of Frederick',
      lines: [
        '我们是个追求认识神， 爱慕神， 服事神的教会。',
        '很愿意和每一个人分享神对我们的爱，和在耶稣基督里的丰盛恩典。',
        '感谢赞美神！',
      ],
    },
    about: [
      {
        heading: '教会简介',
        text: '耶稣对他们说：来跟从我，我要叫你们得人如得鱼一样。',
        cite: '马太福音 4:19',
      },
      { heading: '使命宣言', text: '还福音债的教会 追求认识神， 爱慕神，事奉神的教会.' },
      { 
        heading: '今年主题: 随从圣灵，同心祷告', 
        text: '况且，我们的软弱有圣灵帮助；我们本不晓得当怎样祷告，只是圣灵亲自用说不出来的叹息替我们祷告。', 
        cite: '罗马书 8:26', 
      },
    ],
    worship: {
      heading: '主日敬拜',
      intro: '神是个灵，所以拜祂的必须用心灵和诚实拜祂。约4:24',
      groups: [
        {
          title: '主日时间安排',
          items: [
            '1:00PM - 2:00PM  主日敬拜',
            '2:00PM - 3:00PM  交流',
          ],
        },
        {
          title: '儿童主日学',
          items: ['1:00PM - 2:00PM 儿童主日学: 宋玉荣'],
        },
      ],
      note: null,
    },
    contact: {
      heading: '联系',
      addressLabel: '地址',
      phoneLabel: '李牧师电话：',
      message:
        '我们是个追求认识神， 爱慕神， 服事神的教会。很愿意和每一个人分享神对我们的爱，和在耶稣基督里的丰盛恩典。感谢赞美神！',
      signature: '~ 李牧师',
      pastorAlt: '李牧师',
    },
    donation: {
      heading: '奉献',
      label: '邮寄奉献',
      message: '支票捐款，请直接寄至我们的邮政信箱地址',
    },
    linksHeading: '链接',
    mediaHeading: '媒体',
  },

  en: {
    htmlLang: 'en',
    siteName: 'Grace Chinese Church of Frederick',
    nav: {
      home: 'Home',
      events: 'Events',
      about: 'About',
      worship: 'Worship',
      contact: 'Contact',
      donation: 'Donation',
      media: 'Media',
      links: 'Links',
      switchZhCn: '简体中文',
      switchZhTw: '繁體中文',
    },
    hero: {
      title: 'Grace Chinese Church of Frederick',
      subtitle: null,
      lines: [
        'We are a church that seeks to know God, love God, and serve God.',
        "We are very willing to share with everyone the love of God and God's grace.",
      ],
    },
    about: [
      {
        heading: 'About Us',
        text: "We are a small tight knit group of followers that gather every week to worship God under Reverend Lee's guidance. We want to grow together in doctrinal understanding, coming to know God more, and in emotional maturity, coming to love God more. Come join us in our worship and prayers and become a part of our family!",
      },
    ],
    worship: {
      heading: 'Worship',
      intro: null,
      groups: [
        { title: 'Sunday Worship Time', items: ['1:00PM - 2:00PM'] },
        { title: 'Location', items: ['Youth Room Upstairs'] },
        {
          title: 'Youth Bible Study',
          items: [
            '1:00 - 2:00 pm on Sundays',
          ],
        },
        { title: 'Bible studies', items: ['Every Friday'] },
      ],
    },
    contact: {
      heading: 'Contact',
      addressLabel: 'Address',
      phoneLabel: 'Pastor Lee: ',
      message: "We would love to share God's love and grace with you!",
      signature: null,
      pastorAlt: 'Pastor Lee',
    },
    donation: {
      heading: 'Donation',
      label: 'Mailing Donations',
      message: 'All checks and mailed contributions should be sent directly to our P.O. Box',
    },
    linksHeading: 'Links',
    mediaHeading: 'Media',
  },
};


export const church = {
  address: ['5102 Old National Pike', 'Frederick, Maryland 21702'],
  pobox: ['Grace Chinese Church of Frederick', 'P.O. Box 184', 'Braddock Heights, MD 21714'],
  phone: '(240) 446-0092',
  phoneHref: 'tel:+12404460092',
  copyright: 'Copyright © Grace Chinese Church of Frederick 2016. All Rights Reserved',
};
