import type { CountryCopy } from '../../types/geo';

/** India's interface text in English (the source language). */
export const copyEn: CountryCopy = {
  countryName: 'India',
  area: 'South Asia',
  subtitle:
    'States, union territories, cities, name endings, visual cues and scripts: learn them, then drill until they stick.',
  setLabels: {
    dep: 'States and union territories',
    city: 'Cities',
    nom: 'Name endings',
    vis: 'Visual cues',
    scr: 'Scripts',
  },
  regionTerm: { one: 'Region', many: 'Regions' },
  departmentTerm: { one: 'State', many: 'States' },
  seatLabel: 'Capital',
  plateLabel: 'Plate code',
  allAreas: 'All of India',
  phoneHint: '',
  tips: {
    dep: 'Read the script first: it narrows the state more than anything else. Gurmukhi is Punjab; Gujarati, with no bar along the top, Gujarat and Daman and Diu; Odia, with round arcs over the letters, Odisha; Kannada Karnataka; Telugu, with tick marks on top, Andhra Pradesh and Telangana; Tamil Tamil Nadu and Puducherry; Malayalam, round and looped, Kerala; Meitei script Manipur. Bengali is West Bengal and Tripura, and Assam when you see ৰ or ৱ. Mizoram writes Mizo in Latin letters, and Meghalaya’s signs are almost all English. Devanagari covers the eleven Hindi-speaking units from Himachal Pradesh and Rajasthan to Bihar and Chhattisgarh, plus Marathi in Maharashtra (look for ळ), Konkani in Goa and Nepali in Sikkim: there, poles, soil and trees decide. Learn one region at a time with the Area filter: the regions are a study grouping of states with shared clues, not an official one. Chandigarh is its own territory and the capital of both Punjab and Haryana. The Yamuna divides Haryana from Uttar Pradesh, the Chambal Rajasthan from Madhya Pradesh. Plate codes are on each card; Street View blurs plates, but trucks often paint the code on their body.',
    city: 'Coverage mostly follows highways, so learn the towns along them; direction signs and milestones give the next town and its distance, usually in English and the local script. Anchor each state on its capital and its largest city. Several towns were renamed: Bangalore is Bengaluru, Allahabad Prayagraj, Port Blair Sri Vijaya Puram, and older imagery may still show the old name. Area codes are not worth learning beyond the big cities (011 Delhi, 022 Mumbai, 033 Kolkata, 044 Chennai, 080 Bengaluru, 040 Hyderabad): they cover districts, not states, and most signs show mobile numbers. Smaller towns appear as you zoom in.',
    nom: 'Endings help most where the script does not: Telangana and Andhra Pradesh both write Telugu, and Devanagari runs from Rajasthan to Jharkhand and Maharashtra. Telangana has -gudem, -pet and -pally; Andhra Pradesh tends to spell them -palle and -peta, with many exceptions, and adds -valasa in the north-east. In Devanagari, -gaon and -wadi point to Maharashtra, -dih to Jharkhand, -sar to the Thar in northern Rajasthan, and -wala to Punjab and western Haryana. -pur, -nagar and -abad are everywhere and tell you nothing; Karnataka’s -halli and Tamil Nadu’s -patti only confirm what the script already says.',
    vis: 'Cues that point to a part of the country from the panorama: landscape, trees and crops, houses and roofs, and prayer flags. Pick a cue to see where it is typical (filled) and where it is seen too (hatched); point at a state to see its cues with photos. Borders are approximate. The strongest: the bare cold desert of Ladakh, the sand of the Thar, the Deccan’s black soil, long-needled pines in the Himalayan foothills, and the tea gardens of Assam. Some help inside the Devanagari belt, where the script does not: the Thar points to Rajasthan, black soil to Maharashtra and Madhya Pradesh, sugarcane to Uttar Pradesh, red soil to Chhattisgarh and long-needled pines to Uttarakhand and Himachal Pradesh. Poles differ by state too, but free photos of them are scarce: see the Plonk It guide.',
    scr: 'Read a line of a sign and click where it is written. Pick a script to see its states: filled where it is the state’s own script, hatched where it is seen too; step through the sample lines with ‹ ›. Look at the top of the letters first. A bar along the top means Hindi, Marathi, Gurmukhi or Bengali; no bar in the north is Gujarati; round canopies are Odia. In the south, ticks on top are Telugu, flatter hooked tops Kannada, angular letters with dots Tamil, and bubbly loops Malayalam. Assamese is Bengali with ৰ and ৱ. Practice drills the ten scripts tied to their states; Marathi, Meitei Mayek, Tibetan, local languages in Latin letters and Urdu are to learn only.',
  },
  credits:
    'State outlines: <a href="https://www.naturalearthdata.com/">Natural Earth</a> (public domain), on the borders India administers; the Siachen Glacier is not drawn. Locator map and relief: Natural Earth. Town coordinates: <a href="https://www.geonames.org/">GeoNames</a>, licensed <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Plate codes follow the regional transport office series. Data compiled for study (see RESEARCH.md in the repository); coordinates are approximate, not survey-grade, and borders are not an endorsement of any claim.',
};
