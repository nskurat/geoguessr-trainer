import type { CountryCopy } from '../../types/geo';

/*
 * The world page's interface text in Belarusian (official orthography). Country names are
 * exonyms and are translated here; item text is translated in `data.meta`. Terms: src/i18n/README.md.
 */
export const copyBe: CountryCopy = {
  countryName: 'Мета краін',
  subtitle:
    'Слупкі, слупы, знакі, разметка і агароджы: прыдарожныя дэталі, па якіх краіну пазнаюць з аднаго кадра. Вывучыце іх на карце, а потым трэніруйцеся, пакуль не запомніце.',
  setLabels: { meta: 'Мета краін' },
  departmentTerm: {
    one: 'Краіна',
    many: 'Краіны',
    counted: { one: 'краіна', few: 'краіны', many: 'краін', other: 'краіны' },
  },
  seatLabel: 'Сталіца',
  allAreas: 'Увесь свет',
  tips: {
    meta: 'Кожная дэталь тут — стандарт на дарогах адной краіны, часам дзвюх, таму аднаго погляду на ўзбочыну хапае, каб зразумець, дзе вы, нават у NMPZ. Выберыце катэгорыю, потым фота: на карце заліваюцца краіны, дзе гэта стандарт, і штрыхуюцца тыя, дзе яно сустракаецца таксама. Навядзіце на краіну або націсніце на яе, каб убачыць усё, што для яе ёсць. Тут толькі трывалыя прыдарожныя рэчы, ніколі не машына Google і не камера: яны мяняюцца з наступнымі панарамамі.',
  },
  phoneHint: '',
  credits:
    'Контуры краін: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак). Фота: Wikimedia Commons, з аўтарствам побач з кожным фота.',
  data: {
    departments: {
      FRA: 'Францыя',
      DEU: 'Германія',
      POL: 'Польшча',
      PER: 'Перу',
      ECU: 'Эквадор',
      GTM: 'Гватэмала',
      THA: 'Тайланд',
      VNM: 'В’етнам',
      IDN: 'Інданезія',
      AUS: 'Аўстралія',
      IND: 'Індыя',
    },
    meta: {},
  },
};
