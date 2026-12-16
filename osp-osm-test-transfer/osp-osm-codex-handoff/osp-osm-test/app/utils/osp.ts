export const ospLinks = {
  home: { label: 'Главная', to: '/' },
  about: { label: 'Об органе по сертификации персонала', to: '/about' },
  activity: { label: 'Область деятельности', to: '/fieldofactivity' },
  employees: { label: 'Сотрудники', to: '/employees' },
  applicants: { label: 'Заявителям', to: '/applicants' },
  cost: { label: 'Стоимость', to: '/cost' },
  standardization: { label: 'Реестр экспертов по стандартизации', to: '/certifiedpersons' },
  conformity: { label: 'Реестр экспертов по подтверждению соответствия продукции', to: '/certifiedpersons2' },
  contact: { label: 'Контакты', to: '/contact' },
}

export const ospContacts = {
  address: 'Москва, Нахимовский проспект, 31, корп. 2',
  phone: '+7 (800) 101-92-72 (61-36)',
  phoneHref: 'tel:+78001019272',
  email: 'osp@gostinfo.ru',
  telegram: 'https://t.me/rst_gost',
  vk: 'https://vk.com/club206091971',
}

export const ospMapUrl = 'https://yandex.ru/maps/?text=' + encodeURIComponent(ospContacts.address)
export const certificationRequestUrl = '/documents/request.docx'

export const accreditationSummary = 'Орган по сертификации персонала аккредитован в национальной системе аккредитации на соответствие требованиям ГОСТ Р ИСО/МЭК 17024–2017 «Оценка соответствия. Общие требования к органам, проводящим сертификацию персонала» в сентябре 2024 года (уникальный номер записи об аккредитации в реестре аккредитованных лиц RA.RU.180062).'
