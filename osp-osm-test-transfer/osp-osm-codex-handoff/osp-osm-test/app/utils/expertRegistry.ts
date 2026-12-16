export interface ExpertRecord {
  id: number
  fullName: string
  applicant: string
  certificate: string
  date: string
  standard: string
  examiner: string
  lead: string
  status: string
}

const npo = 'АО «НПО СПЕЦМАТЕРИАЛОВ»'
const institute = 'ФГБУ «Институт стандартизации»'
const aerospace = 'АО «ОКБ «Аэрокосмические системы»'

export const standardizationExperts: ExpertRecord[] = [
  { id: 1, fullName: 'Пучков Андрей Сергеевич', applicant: npo, certificate: 'НСС-RU-0062-П-0004-25', date: '17.03.2025', examiner: 'Пелипас О.В.' },
  { id: 2, fullName: 'Гук Игорь Владимирович', applicant: npo, certificate: 'НСС-RU-0062-П-0005-25', date: '17.03.2025', examiner: 'Пелипас О.В.' },
  { id: 3, fullName: 'Сантакова Татьяна Викторовна', applicant: institute, certificate: 'НСС-RU-0062-П-0006-25', date: '23.04.2025', examiner: 'Будкин Ю.В.' },
  { id: 4, fullName: 'Коноплева Яна Анатольевна', applicant: institute, certificate: 'НСС-RU-0062-П-0007-25', date: '20.05.2025', examiner: 'Будкин Ю.В.' },
  { id: 5, fullName: 'Чуваев Сергей Владимирович', applicant: 'АО «НТЦ «ЯФИ»', certificate: 'НСС-RU-0062-П-0008-25', date: '27.05.2025', examiner: 'Будкин Ю.В.' },
  { id: 6, fullName: 'Вероцкая Наталья Александровна', applicant: aerospace, certificate: 'НСС-RU-0062-П-0009-25', date: '25.06.2025', examiner: 'Будкин Ю.В.' },
  { id: 7, fullName: 'Макаров Дмитрий Алексеевич', applicant: aerospace, certificate: 'НСС-RU-0062-П-00010-25', date: '30.06.2025', examiner: 'Будкин Ю.В.' },
  { id: 8, fullName: 'Шевелев Дмитрий Валерьевич', applicant: aerospace, certificate: 'НСС-RU-0062-П-00011-25', date: '30.06.2025', examiner: 'Будкин Ю.В.' },
  { id: 9, fullName: 'Куликова Елена Вадимовна', applicant: 'физическое лицо', certificate: 'НСС-RU-0062-П-00012-25', date: '30.06.2025', examiner: 'Будкин Ю.В.' },
].map(record => ({
  ...record,
  standard: 'ГОСТ Р 1.17-2017',
  lead: 'Газарян Н.В.',
  status: 'Действует',
}))
