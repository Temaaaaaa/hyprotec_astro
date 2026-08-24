import type { Locale } from '../../i18n/types';

interface ServiceCenterItem {
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
  closing?: string;
}

interface CalibrationServiceCenterContent {
  title: string;
  documentAlt: string;
  documentOpenLabel: string;
  listLabel: string;
  intro: readonly string[];
  items: readonly ServiceCenterItem[];
  trust: string;
}

export const calibrationServiceCenterContent: Record<Locale, CalibrationServiceCenterContent> = {
  ru: {
    title: 'Сервисный центр по ремонту и обслуживанию лабораторного оборудования',
    documentAlt: 'Протокол испытаний, аттестации и калибровки лабораторного оборудования HYPROTEC',
    documentOpenLabel: 'Открыть протокол в полном размере',
    listLabel: 'Направления работы сервисного центра',
    intro: [
      'Компания HYPROTEC оказывает полный спектр услуг в сфере поставки, пусконаладки, калибровки, аттестации лабораторного оборудования и поверке средств измерений, являющихся или входящих в состав приборов. Сервис по ежегодному техническому обслуживанию, диагностике и ремонта гарантийного и постгарантийного лабораторного оборудования как российского производства, так и зарубежного. Ввод в эксплуатацию как нового, так и бывшего в употреблении лабораторного оборудования с обучение персонала.',
      'Персонал компании HYPROTEC имеет большой опыт работы и высокую квалификацию сотрудников применяя в своей работе мировые стандарты и методики для обеспечения качества услуг, что позволяет гарантировать надежную, безопасную и продолжительную работу лабораторного оборудования. Специалисты компании регулярно посещают курсы производственных площадках компаний-изготовителей в США, Китае, РФ, что позволяет безошибочно и оперативно решать задачи любой сложности.',
      'После пусконаладки и ввода в эксплуатацию, лабораторное оборудование необходимо периодически проверять и обслуживать. Своевременное обслуживание – это и залог долгой бесперебойной работы, и обеспечение требований методик или руководств по эксплуатации. Периодическое техническое обслуживание позволяет выявить и устранить незначительное дефекты и скрытые неисправности, что увеличивает срок службы оборудования и позволяет избежать дорогостоящего ремонта или покупки нового оборудования в будущем. Обеспечить бесперебойный и длительный срок службы оборудования можно лишь при регулярном и профессиональном техническом обслуживании.',
      'Высокую точность показаний оборудования можно обеспечить лишь при регулярных калибровках и аттестациях. Мы можем настроить и отрегулировать оборудование в соответствии с руководством по эксплуатации, проверить соответствие характеристик техническим и метрологическим документам. Сервисный центр при проведении калибровок / испытаний /аттестации использует эталоны единиц величин, ГСО (государственные стандартные образцы), стандартные образцы заводов изготовителей и эталоны утвержденного типа. Работы проводится специалистами в соответствии руководством по эксплуатации на оборудование и методик измерений. Во время проведения работ выполняется полная инспекция прибора, производится его очистка от пыли и грязи (со вскрытием корпуса и заводских пломб), регулировка, смазка, выравнивание электрических и механических узлов и элементов.',
      'По результатам работы пользователю выдаётся техническое заключение о состоянии прибора и необходимости замены тех или иных запасных частей и узлов, протокол испытаний, аттестации или сертификат калибровки',
    ],
    items: [
      {
        title: 'Техническая поддержка пользователей',
        paragraphs: [
          'Сервисный центр всегда находится в контакте с пользователями лабораторного оборудования и готовы ответить на все возникающие вопросы, связанные с его работой. Мы также занимаемся поиском и поставкой запасных частей, заменой на аналоги, организацией гарантийного и постгарантийного технического обслуживания лабораторного оборудования как российского производства, так и зарубежного.',
        ],
      },
      {
        title: 'Гарантийное техническое обслуживание',
        paragraphs: [
          'Обеспечиваем оперативную поддержку на весь гарантийный срок службы поставляемого оборудования. Сервисный центр имеет возможность производить полный комплекс работ по гарантийному обслуживанию и ремонту лабораторного оборудования, как в нашем Сервисном центре, так и на месте эксплуатации у Заказчика, что позволяет не отправлять оборудование на ремонт.',
        ],
      },
      {
        title: 'Постгарантийное техническое обслуживание оборудования',
        paragraphs: [
          'Мы предлагаем своим клиентам услуги по постгарантийному ежегодному техническому обслуживанию эксплуатируемого лабораторного оборудования согласно техническим регламентам. Состав работ включает и не ограничивается:',
        ],
        bullets: [
          'проверку комплектности установки, необходимой для выполнения работ;',
          'диагностику неисправностей оборудования в целом и его отдельных узлов в частности;',
          'ежегодное обслуживание всех основных узлов согласно техническому регламенту;',
          'поставку комплекта запасных деталей и расходных материалов на один календарный год;',
          'проведение полного комплекса приемо-сдаточных испытаний для подтверждения паспортных характеристик;',
          'обновление программного обеспечения оборудования до актуальных версий;',
          'техническое консультирование представителей Заказчика.',
        ],
        closing: 'Своевременное техническое обслуживание лабораторного оборудования позволяет существенно снизить затраты на ремонт и уменьшить время его простоя.',
      },
      {
        title: 'Аттестация оборудования',
        paragraphs: [
          'Сервисный центр имеет необходимую квалификацию и техническую базу для проведения первичной и периодической аттестации оборудования согласно ГОСТ Р 8.568-2017. Мы предлагаем проведение комплексных работ по первичной и периодической аттестации оборудования:',
        ],
        bullets: [
          'проверка комплектности и документации Заказчика, необходимой для выполнения требуемых работ;',
          'полная диагностика оборудования и его отдельных узлов до начала работ по аттестации;',
          'составление дефектной ведомости (в случае неработоспособности или некомплектности);',
          'составление и согласование с органами по метрологии программы и методики аттестации;',
          'демонтаж и поверка средств измерений (СИ) в органах ЦСМ, обратный монтаж поверенных СИ;',
          'проведение аттестации совместно с представителями органов ЦСМ;',
          'оформление и выдача протокола первичной и периодической аттестации;',
          'техническое консультирование представителей Заказчика.',
        ],
      },
      {
        title: 'Срочный выезд представителей Сервисного центра',
        paragraphs: [
          'Простой лабораторного оборудования, связанный с поломкой и выходом из строя, крайне нежелателен: он может повлечь длительную паузу в работе и серьёзные убытки. При наличии необходимых комплектующих специалисты СЦ имеют возможность проведения срочных работ по ремонту, наладке оборудования и обучению специалистов Заказчика.',
          'Мы можем провести выездную диагностику и ремонт оборудования в любом городе России и за рубежом с предоставлением необходимой документации (дефектных ведомостей, сметы необходимых комплектующих).',
        ],
      },
      {
        title: 'Проведение обучения по эксплуатации и обслуживанию лабораторного оборудования',
        paragraphs: [
          'Средний срок службы лабораторного оборудования составляет 10–15 лет. За это время может поменяться несколько поколений специалистов, оборудование может сменить собственника или место эксплуатации, а также проходить обновление и модернизацию. В этих случаях навыки работы с конкретной установкой могут быть утрачены, что повлияет не только на работоспособность и достоверность результатов, но и на безопасность работы.',
          'Мы готовы обучить или провести повторное обучение по работе с лабораторным оборудованием. Прошедшие обучение сотрудники получают персональные сертификаты, подтверждающие прохождение курсов и получение необходимых навыков.',
        ],
      },
    ],
    trust: 'Нам доверяют ведущие сервисные компании',
  },
  en: {
    title: 'Laboratory equipment repair and maintenance service centre',
    documentAlt: 'HYPROTEC laboratory equipment testing, certification and calibration report',
    documentOpenLabel: 'Open the full-size report',
    listLabel: 'Service centre capabilities',
    intro: [
      'HYPROTEC provides a full range of services for the supply, commissioning, calibration and certification of laboratory equipment and the verification of measuring instruments incorporated into equipment. We provide annual maintenance, diagnostics, warranty and post-warranty repair of Russian and international laboratory equipment. We commission both new and previously operated laboratory equipment and train personnel.',
      'HYPROTEC personnel have extensive experience and strong qualifications, applying international standards and methods to ensure service quality and reliable, safe and long-term equipment operation. Our specialists regularly attend training at manufacturers’ facilities in the United States, China and Russia, enabling them to solve tasks of any complexity accurately and promptly.',
      'After commissioning, laboratory equipment must be inspected and serviced periodically. Timely maintenance supports reliable long-term operation and compliance with methods and operating manuals. Periodic maintenance identifies and eliminates minor defects and hidden faults, extends equipment life and helps avoid expensive repairs or replacement. Reliable and long-term operation can only be achieved through regular professional maintenance.',
      'High measurement accuracy can only be maintained through regular calibration and certification. We configure and adjust equipment in accordance with operating manuals and verify compliance with technical and metrological documents. During calibration, testing and certification, the service centre uses measurement standards, certified reference materials, manufacturers’ reference samples and approved-type standards. Work is performed by specialists in accordance with equipment manuals and measurement procedures. The instrument is fully inspected, cleaned of dust and dirt, adjusted, lubricated and aligned across its electrical and mechanical assemblies.',
      'Following the work, the user receives a technical report on the condition of the instrument and the need to replace specific spare parts and assemblies, as well as a testing or certification report or a calibration certificate.',
    ],
    items: [
      {
        title: 'User technical support',
        paragraphs: ['The service centre stays in contact with laboratory equipment users and answers questions related to operation. We also source and supply spare parts, select compatible replacements and organise warranty and post-warranty maintenance for Russian and international laboratory equipment.'],
      },
      {
        title: 'Warranty maintenance',
        paragraphs: ['We provide prompt support throughout the warranty period of supplied equipment. The service centre can carry out the full range of warranty maintenance and repair work either at our facility or at the Customer’s operating site, avoiding the need to ship equipment for repair.'],
      },
      {
        title: 'Post-warranty equipment maintenance',
        paragraphs: ['We offer annual post-warranty maintenance of operating laboratory equipment in accordance with technical regulations. The scope includes but is not limited to:'],
        bullets: [
          'checking the completeness of the installation required for the work;',
          'diagnosing faults in the equipment and its individual assemblies;',
          'annual maintenance of all main assemblies in accordance with technical regulations;',
          'supplying spare parts and consumables for one calendar year;',
          'performing acceptance tests to confirm certified characteristics;',
          'updating equipment software to current versions;',
          'providing technical consultation to Customer representatives.',
        ],
        closing: 'Timely maintenance of laboratory equipment significantly reduces repair costs and equipment downtime.',
      },
      {
        title: 'Equipment certification',
        paragraphs: ['The service centre has the qualifications and technical resources required for initial and periodic equipment certification under GOST R 8.568-2017. We offer comprehensive initial and periodic certification work:'],
        bullets: [
          'checking the completeness of the Customer’s equipment and documentation required for the work;',
          'full diagnostics of equipment and individual assemblies before certification;',
          'preparing a defect report where equipment is inoperable or incomplete;',
          'preparing and agreeing the certification programme and procedure with metrology authorities;',
          'removing and verifying measuring instruments at authorised metrology centres and reinstalling verified instruments;',
          'conducting certification jointly with representatives of authorised metrology centres;',
          'issuing the initial or periodic certification report;',
          'providing technical consultation to Customer representatives.',
        ],
      },
      {
        title: 'Urgent service-centre call-out',
        paragraphs: [
          'Laboratory equipment downtime caused by failure is highly undesirable and can result in prolonged interruption and serious losses. When the necessary components are available, our specialists can urgently repair and commission equipment and train Customer personnel.',
          'We provide on-site diagnostics and repairs in any city in Russia and internationally, accompanied by the required documentation, including defect reports and estimates for necessary components.',
        ],
      },
      {
        title: 'Laboratory equipment operation and maintenance training',
        paragraphs: [
          'The average service life of laboratory equipment is 10–15 years. During this period, several generations of specialists may change, equipment may change ownership or location, and it may be upgraded or modernised. Skills for operating a specific installation can therefore be lost, affecting operability, result reliability and safety.',
          'We provide initial and refresher training for laboratory equipment. Employees who complete the training receive personal certificates confirming course completion and the required skills.',
        ],
      },
    ],
    trust: 'Trusted by leading service companies',
  },
};
