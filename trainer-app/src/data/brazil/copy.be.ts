import type { CountryCopy } from '../../types/geo';

/*
 * Brazil's interface text in Belarusian (official orthography). Place names stay in Portuguese with
 * their accents, as on signs; region names are Portuguese too. Term choices and dictionary checks:
 * src/i18n/README.md.
 */
export const copyBe: CountryCopy = {
  countryName: 'Бразілія',
  area: 'Паўднёвая Амерыка',
  subtitle: 'Штаты, гарады і тэлефонныя коды: вывучыце іх, а потым трэніруйцеся, пакуль не запомніце.',
  setLabels: {
    dep: 'Штаты',
    city: 'Гарады',
    tel: 'Тэлефонныя коды',
  },
  regionTerm: {
    one: 'Рэгіён',
    many: 'Рэгіёны',
    counted: { one: 'рэгіён', few: 'рэгіёны', many: 'рэгіёнаў', other: 'рэгіёна' },
  },
  departmentTerm: {
    one: 'Штат',
    many: 'Штаты',
    counted: { one: 'штат', few: 'штаты', many: 'штатаў', other: 'штата' },
  },
  seatLabel: 'Сталіца',
  codeLabel: 'Абрэвіятура',
  allAreas: 'Уся Бразілія',
  phoneHint:
    'На шыльдах двухзначны тэлефонны код пішуць у дужках перад нумарам, (47) 3322-1234, і мабільныя нумары (дзевяць лічбаў, першая 9) таксама яго маюць. Першая лічба кода называе групу цэлых штатаў; малыя подпісы паказваюць другія лічбы кодаў кожнага штата (1 3 4 5 7 у Bahia: 71, 73, 74, 75, 77).',
  tips: {
    dep: 'Чытайце двухлітарны код штата: ім пачынаецца кожны нумар дарогі штата на кіламетровых слупках і знаках (SP-280, MG-050), і ён стаіць пасля назвы горада на шыльдах крам і дзвярах грузавікоў («Campinas - SP», «Cuiabá/MT»). Google Maps паказвае тыя самыя коды, калі крыху аддаліць карту. Без шыльды падкажа краявід: сухая калючая каатынга на паўночным усходзе, араўкарыі з плоскай кронай з галін у Paraná, Santa Catarina і Rio Grande do Sul, пальмы карнаўба ў Ceará, Piauí і Rio Grande do Norte, цукровы трыснёг у São Paulo, кава ў Minas Gerais, травяністыя пагоркі, праз якія дарога ідзе ўверх і ўніз, у Acre, і саванна пад далёкімі гарамі ў Roraima. Слупы адрозніваюцца па штатах і энергакампаніях (асіметрычныя бетонныя перакладзіны ў Ceará, слупы з конусам наверсе ў Rio). Назвы гарадоў на -ândia і -ópolis збіраюцца ў Goiás і Tocantins, а «d’Oeste» — гэта Rondônia. Нумары машын не дапамогуць: яны размытыя, а старыя шэрыя, на якіх была назва горада, знікаюць. Фільтр «Тэрыторыя» групуе штаты ў пяць афіцыйных рэгіёнаў; на карце іх нічога не паказвае, яны толькі звужаюць трэніроўку. Востраў Fernando de Noronha за 340 км ад берага належыць да Pernambuco (код 81) і на карце не паказаны.',
    city: 'Большасць панарам — ва ўсходняй палове краіны; у Амазоніі гэта сталіцы штатаў і некалькі доўгіх дарог (BR-319 Porto Velho–Manaus, BR-163 да Santarém, BR-364 да Rio Branco і Cruzeiro do Sul), таму вучыце гарады ўздоўж іх. Нумары федэральных дарог ідуць па правіле: BR-0xx выходзяць з Brasília, BR-1xx ідуць з поўначы на поўдзень і нумаруюцца з усходу на захад (BR-101 на ўзбярэжжы, BR-116 углыб, BR-153 і BR-163 яшчэ далей на захад), BR-2xx ідуць з усходу на захад і нумаруюцца з поўначы на поўдзень (BR-230 — Transamazônica, BR-277 у Paraná, BR-290 у Rio Grande do Sul), BR-3xx ідуць па дыяганалі. Рэкі абазначаюць межы: Paraná паміж São Paulo або Paraná і Mato Grosso do Sul, Uruguai паміж Santa Catarina і Rio Grande do Sul, Parnaíba паміж Maranhão і Piauí, São Francisco паміж Bahia і Pernambuco, а таксама паміж Alagoas і Sergipe.',
    tel: 'Тэлефонныя коды ёсць амаль на кожнай шыльдзе, у дужках: (11), (47). Першая лічба называе групу цэлых штатаў: 1 São Paulo, 2 Rio de Janeiro і Espírito Santo, 3 Minas Gerais, 4 Paraná і Santa Catarina, 5 Rio Grande do Sul, 6 Цэнтральны Захад з Tocantins, Acre і Rondônia, 7 Bahia і Sergipe, 8 паўночны ўсход ад Pernambuco да Piauí, 9 Амазонія і Maranhão. Пстрыкніце па штаце, каб пабачыць яго поўныя коды: 47–49 — Santa Catarina, 41–46 — Paraná; код, што заканчваецца на 1, звычайна азначае сталіцу. Некалькі памежных гарадоў парушаюць правіла: 61 ахоплівае і гарады Goiás вакол Brasília, Porto União (Santa Catarina) мае 42, а Barão de Grajaú і Alto Parnaíba (Maranhão) — код Piauí 89. Нумары, што пачынаюцца з 4004, 4003, 3003 або 4020, агульнанацыянальныя і кода не маюць, 0800 — бясплатная лінія, а на фургоне ці грузавіку стаіць код, дзе жыве ўладальнік, таму давярайце шыльдам крам. Паштовыя індэксы (CEP) таксама бываюць на шыльдах вуліц, але іх першая лічба ідзе па іншай карце: не чытайце яе як тэлефонны код.',
  },
  credits:
    'Контуры штатаў: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (грамадскі набытак); востраў Fernando de Noronha не паказаны. Карта-лакатар і рэльеф: Natural Earth. Каардынаты гарадоў: <a href="https://www.geonames.org/">GeoNames</a>, ліцэнзія <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Тэлефонныя коды — паводле нацыянальнага плана нумарацыі. Дадзеныя сабраныя для вучобы (гл. RESEARCH.md у рэпазітарыі); каардынаты прыблізныя, не геадэзічныя.',
  data: {
    phoneZones: {
      '1': { name: 'São Paulo', description: 'Толькі штат São Paulo: 11 — мегаполіс, 12 — Vale do Paraíba і паўночнае ўзбярэжжа, 13 — Santos і паўднёвае ўзбярэжжа, 14 — Bauru і Marília, 15 — Sorocaba, 16 — Ribeirão Preto, 17 — São José do Rio Preto, 18 — Presidente Prudente, 19 — Campinas.' },
      '2': { name: 'Rio de Janeiro і Espírito Santo', description: 'Rio de Janeiro (21 — горад, 22 — усход і поўнач, 24 — захад з Petrópolis і Volta Redonda) і Espírito Santo (27 — Vitória і поўнач, 28 — поўдзень).' },
      '3': { name: 'Minas Gerais', description: 'Толькі Minas Gerais: 31 — Belo Horizonte, 32 — Juiz de Fora, 33 — Governador Valadares, 34 — Triângulo (Uberlândia), 35 — поўдзень, 37 — Divinópolis, 38 — поўнач (Montes Claros).' },
      '4': { name: 'Paraná і Santa Catarina', description: 'Paraná 41–46 (41 — Curitiba, 43 — Londrina, 44 — Maringá, 45 — Foz do Iguaçu і Cascavel) і Santa Catarina 47–49 (47 — Joinville і Blumenau, 48 — Florianópolis, 49 — захад).' },
      '5': { name: 'Rio Grande do Sul', description: 'Толькі Rio Grande do Sul: 51 — Porto Alegre, 53 — поўдзень (Pelotas), 54 — Serra (Caxias do Sul), 55 — цэнтр і захад (Santa Maria, Uruguaiana).' },
      '6': { name: 'Цэнтральны Захад, Tocantins, Acre і Rondônia', description: '61 — Brasília і гарады Goiás вакол яе, 62 і 64 — Goiás, 63 — Tocantins, 65 і 66 — Mato Grosso, 67 — Mato Grosso do Sul, 68 — Acre, 69 — Rondônia.' },
      '7': { name: 'Bahia і Sergipe', description: 'Bahia (71 — Salvador, 73 — паўднёвае ўзбярэжжа, 74 — Juazeiro, 75 — Feira de Santana, 77 — захад) і Sergipe (79).' },
      '8': { name: 'Паўночны ўсход ад Pernambuco да Piauí', description: '81 і 87 — Pernambuco, 82 — Alagoas, 83 — Paraíba, 84 — Rio Grande do Norte, 85 і 88 — Ceará, 86 і 89 — Piauí.' },
      '9': { name: 'Амазонія і Maranhão', description: '91, 93 і 94 — Pará, 92 і 97 — Amazonas, 95 — Roraima, 96 — Amapá, 98 і 99 — Maranhão.' },
    },
  },
};
