import type { SlashCommand } from '../../imports/types.ts'

// Kept locally so the command works without depending on any external API.
const words = (
  'ability abrupt absent absorb absurd academy account accuse acquire adapt address adjust ' +
  'admire admit advance advice affair afford afraid agency agenda agree ahead alarm album ' +
  'alert alike alive allow almost alone along alter amazing among amount ancient anger ' +
  'angle angry animal annual answer anxiety apart apology appear apple apply appoint ' +
  'approve archive argue arise armor around arrange arrive arrow artist aspect assert ' +
  'assess asset assign assist assume assure athlete attach attack attempt attend attitude ' +
  'attract audio aunt author autumn average avoid awake award aware awful awkward balance ' +
  'banana bargain barrel basic basket battery beach beauty because become before begin ' +
  'behave behind belief belong below bench benefit beside better between beyond bicycle ' +
  'bitter black blame blank blast blend bless blind block blood board body bonus border ' +
  'boring borrow bottle bottom bounce boundary branch brave bread break breed breeze bridge ' +
  'brief bright bring broad broken brother brown brush budget build bunch burden burst ' +
  'butter button cabin cable calculate calendar camera campus candle candy canvas canyon ' +
  'capable capital captain capture carbon career careful cargo carpet carrot castle casual ' +
  'catch cattle cause ceiling celebrate center century certain chain chair chalk challenge ' +
  'chamber champion chance change channel chapter charge charity chart chase cheap check ' +
  'cheese chemical chest chicken chief child chimney choice choose church circle citizen ' +
  'clarity clean clear clerk clever click client cliff climb clinic clock close cloth cloud ' +
  'clown clue coach coast coffee collect college color column combine comfort command ' +
  'comment commit common company compare compete complain complete complex compose concept ' +
  'concern concert conclude confirm conflict confuse connect consider consist constant ' +
  'consult contact contain contest context continue contract control convince cookie copper ' +
  'coral corner correct cottage cotton council count country couple courage course cousin ' +
  'cover craft crash crazy cream create credit crime crisp critic cross crowd crown cruel ' +
  'crush crystal cube culture curious current curtain curve custom cycle daily damage dance ' +
  'danger dark daughter dawn debate debt decade decide declare decline decorate decrease ' +
  'deep defend define degree delay deliver demand density depend deposit depth describe ' +
  'desert deserve design desire destroy detail detect develop device diamond diary differ ' +
  'difficult digital dinner direct dirty disagree disappear discover discuss disease ' +
  'dismiss display distance divide doctor document domestic double doubt download dragon ' +
  'drama dream dress drift drill drink drive drum during dust eager eagle early earn earth ' +
  'eastern echo economy edge educate effect effort either elbow elder elect electric ' +
  'elegant element elephant elevator email embrace emerge emotion empire employ empty ' +
  'enable encourage enemy energy engine enjoy enough enter entire entrance envelope ' +
  'environment equal equipment error escape essay essential evening event every evidence ' +
  'exact example exceed excellent except exchange excite exclude excuse exercise exist ' +
  'expand expect expense experience expert explain explore export express extend extra ' +
  'extreme fabric facility factor factory faint fair faith false familiar family famous ' +
  'fancy fantasy fashion fatal father fault favor feast feather feature fellow fence ' +
  'festival fetch fever fiber field fierce fight figure final finance finger finish flame ' +
  'flash flat flavor flee flesh flight float flood floor flour flower fluid focus follow ' +
  'forest forget forgive formal format former forward fossil foster fountain frame freeze ' +
  'frequent fresh friend fright front frost fruit function funny furniture future gallery ' +
  'garage garden garlic gather gentle gesture giant gift glance glass globe glory glove ' +
  'govern grace grade grain grand grant grape graph grateful grave great green greet grief ' +
  'grill grocery ground group guard guess guest guide guilt guitar habit hammer handle ' +
  'happen happy harbor harmony harsh harvest hazard health heart heaven heavy height ' +
  'helicopter helmet heritage hidden hollow honest honey honor horizon hospital hover ' +
  'humble humor hunger hunter hurry husband'
).split(' ')

const pickWord = (): string => words[Math.floor(Math.random() * words.length)]

export const handleRandomword: SlashCommand = {
  name: 'randomword',
  aliases: ['rw', 'randw'],
  opts: {
    description: 'Returns a random word.',
    fullDescription: 'Returns a random word.',
    usage: '/randomword',
    example: '/randomword',
    argsRequired: false,
  },
  slashGenerator: () => `The word.. is.. ${pickWord()}`,
  generator: () => `The word.. is.. ${pickWord()}`,
}
