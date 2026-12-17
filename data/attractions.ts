export type Attraction = {
  name: string;
  note: string;
};

export const ATTRACTIONS: Record<string, Attraction[]> = {
  'ilocos-norte': [
    { name: 'Paoay Church', note: 'UNESCO-listed baroque church' },
    { name: 'Bangui Windmills', note: 'Coastal wind farm, great at sunset' },
  ],
  'ilocos-sur': [
    { name: 'Vigan Heritage Village', note: 'Calle Crisologo cobblestone street' },
    { name: 'Pinsal Falls', note: 'Waterfall in Santa Maria' },
  ],
  'la-union': [
    { name: 'San Juan Surf Beaches', note: 'Philippines\u2019 surfing capital' },
    { name: 'Tangadan Falls', note: 'Multi-level falls in San Gabriel' },
  ],
  pangasinan: [
    { name: 'Hundred Islands National Park', note: 'Island-hopping in Alaminos' },
    { name: 'Patar White Beach', note: 'Bolinao\u2019s long white-sand beach' },
  ],
  batanes: [
    { name: 'Marlboro Country (Racuh a Payaman)', note: 'Rolling pastoral hills' },
    { name: 'Vayang Rolling Hills', note: 'Clifftop viewpoint over the sea' },
  ],
  cagayan: [
    { name: 'Callao Cave', note: 'Limestone cave with a chapel inside' },
    { name: 'Palaui Island', note: 'Remote island and lighthouse trek' },
  ],
  isabela: [
    { name: 'Fuyot Springs National Park', note: 'Natural spring pools' },
    { name: 'Dicamay River', note: 'River and hot spring area' },
  ],
  'nueva-vizcaya': [
    { name: 'Capisaan Cave System', note: 'One of the longest cave systems in PH' },
    { name: 'Mt. Pulag (northern trail)', note: 'Third-highest peak in the Philippines' },
  ],
  quirino: [
    { name: 'Governor\u2019s Rapids', note: 'River rapids in Maddela' },
    { name: 'Darapidap Spring Resort', note: 'Natural spring resort' },
  ],
  aurora: [
    { name: 'Baler', note: 'Historic surf town' },
    { name: 'Ditumabo \u201cMother\u201d Falls', note: 'Jungle-trek waterfall' },
  ],
  bataan: [
    { name: 'Mt. Samat Shrine (Dambana ng Kagitingan)', note: 'WWII memorial with a giant cross' },
    { name: 'Las Casas Filipinas de Acuzar', note: 'Heritage house resort' },
  ],
  bulacan: [
    { name: 'Biak-na-Bato National Park', note: 'Caves and Revolution-era history' },
    { name: 'Barasoain Church', note: 'Site of the First Philippine Congress' },
  ],
  'nueva-ecija': [
    { name: 'Minalungao National Park', note: 'Limestone cliffs along the Penaranda River' },
    { name: 'Dupinga River', note: 'Popular river-tubing spot' },
  ],
  pampanga: [
    { name: 'Mt. Pinatubo Crater Lake', note: 'Trek/4x4 to the volcanic crater lake' },
    { name: 'Giant Lantern Festival (San Fernando)', note: 'Famous Christmas lantern showcase' },
  ],
  tarlac: [
    { name: 'Mt. Pinatubo (Capas trail)', note: 'Alternate trailhead to the crater' },
    { name: 'Monasterio de Tarlac', note: 'Hilltop monastery and viewpoint' },
  ],
  zambales: [
    { name: 'Nagsasa Cove', note: 'Lahar-formed cove, popular for camping' },
    { name: 'Capones Island', note: 'Lighthouse island off Pundaquit' },
  ],
  batangas: [
    { name: 'Taal Volcano & Lake', note: 'Volcano-within-a-lake landmark' },
    { name: 'Anilao', note: 'World-renowned muck diving' },
  ],
  cavite: [
    { name: 'Tagaytay Ridge', note: 'Viewpoint overlooking Taal Lake' },
    { name: 'Corregidor Island', note: 'WWII island fortress and memorial' },
  ],
  laguna: [
    { name: 'Pagsanjan Falls', note: 'Boat ride through the gorge to the falls' },
    { name: 'Hidden Valley Springs', note: 'Natural spring pools in a rainforest' },
  ],
  quezon: [
    { name: 'Quezon National Park', note: 'Limestone cliffs and caves' },
    { name: 'Borawan Beach (Padre Burgos)', note: 'Islet beach with a lagoon' },
  ],
  rizal: [
    { name: 'Masungi Georeserve', note: 'Conservation park with rope trails' },
    { name: 'Pililla Windmills', note: 'Wind farm with mountain views' },
  ],
  marinduque: [
    { name: 'Bathala Caves', note: 'Cave system in Torrijos' },
    { name: 'Moriones Festival (Boac)', note: 'Iconic Holy Week masked festival' },
  ],
  'occidental-mindoro': [
    { name: 'Apo Reef Natural Park', note: 'Second-largest contiguous reef on Earth' },
    { name: 'Sablayan', note: 'Gateway town to Apo Reef' },
  ],
  'oriental-mindoro': [
    { name: 'Puerto Galera', note: 'White Beach and coral-garden diving' },
    { name: 'Mt. Halcon', note: 'Challenging climb, one of PH\u2019s toughest' },
  ],
  palawan: [
    { name: 'El Nido', note: 'Limestone cliffs and lagoon island-hopping' },
    { name: 'Puerto Princesa Underground River', note: 'UNESCO World Heritage site' },
  ],
  romblon: [
    { name: 'Bonbon Beach', note: 'Sandbar beach on Romblon Island' },
    { name: 'Looc Marble Quarries', note: 'Known as the Marble Capital of the Philippines' },
  ],
  albay: [
    { name: 'Mayon Volcano', note: 'Iconic perfect-cone volcano' },
    { name: 'Cagsawa Ruins', note: 'Bell tower buried by a 1814 eruption' },
  ],
  'camarines-norte': [
    { name: 'Bagasbas Beach', note: 'Popular surf beach in Daet' },
    { name: 'Calaguas Islands', note: 'White-sand island group' },
  ],
  'camarines-sur': [
    { name: 'CamSur Watersports Complex', note: 'Wakeboarding hub' },
    { name: 'Caramoan Islands', note: 'Survivor-filming limestone islands' },
  ],
  catanduanes: [
    { name: 'Puraran Beach', note: 'Majestic Point surf break' },
    { name: 'Binurong Point', note: 'Panoramic coastal viewpoint' },
  ],
  masbate: [
    { name: 'Ticao Island', note: 'Whale shark and manta ray diving' },
    { name: 'Buntod Reef Marine Sanctuary', note: 'Sandbar reef near Masbate City' },
  ],
  sorsogon: [
    { name: 'Donsol', note: 'Whale shark (butanding) interaction' },
    { name: 'Bulusan Volcano & Lake', note: 'Volcano with a crater lake' },
  ],
  aklan: [{ name: 'Boracay Island', note: 'World-famous White Beach' }],
  antique: [
    { name: 'Mararison Island', note: 'Island near Culasi with a hill viewpoint' },
    { name: 'Seco Island', note: 'Remote sandbar island' },
  ],
  capiz: [
    { name: 'Suhot Cave and Spring', note: 'Cave with a natural pool' },
    { name: 'Pan-ay Church', note: 'Home of the largest bell in the Philippines' },
  ],
  guimaras: [
    { name: 'Trappist Monastery', note: 'Famous for mango products' },
    { name: 'Guisi Lighthouse', note: 'Spanish-era lighthouse ruins' },
  ],
  iloilo: [
    { name: 'Miagao Church', note: 'UNESCO-listed fortress church' },
    { name: 'Garin Farm', note: 'Pilgrimage hill with a viewpoint' },
  ],
  'negros-occidental': [
    { name: 'The Ruins (Talisay)', note: 'Mansion ruins, \u201cTaj Mahal of Negros\u201d' },
    { name: 'Mambukal Mountain Resort', note: 'Hot springs and waterfalls' },
  ],
  bohol: [
    { name: 'Chocolate Hills', note: 'Hundreds of cone-shaped hills' },
    { name: 'Panglao Island', note: 'Beaches and tarsier sanctuaries' },
  ],
  cebu: [
    { name: 'Kawasan Falls', note: 'Turquoise multi-tier waterfall' },
    { name: 'Oslob', note: 'Whale shark watching' },
  ],
  'negros-oriental': [
    { name: 'Apo Island', note: 'Marine sanctuary and turtle diving' },
    { name: 'Twin Lakes (Balinsasayao/Danao)', note: 'Twin crater lakes' },
  ],
  siquijor: [
    { name: 'Cambugahay Falls', note: 'Tiered falls with rope swings' },
    { name: 'Salagdoong Beach', note: 'Cliff-diving beach resort' },
  ],
  biliran: [
    { name: 'Sambawan Island', note: 'Small island with striking viewpoints' },
    { name: 'Ulan-ulan Hot & Cold Spring', note: 'Hot and cold springs side by side' },
  ],
  'eastern-samar': [
    { name: 'Calicoan Island', note: 'Surfing in Guiuan' },
    { name: 'Homonhon Island', note: 'Site of Magellan\u2019s first landing in 1521' },
  ],
  leyte: [
    { name: 'MacArthur Landing Memorial (Palo)', note: 'WWII landing site statues' },
    { name: 'Kalanggaman Island', note: 'Sandbar island off Palompon' },
  ],
  'northern-samar': [
    { name: 'Biri Rock Formations', note: 'Wave-carved rock formations' },
    { name: 'Capul Island', note: 'Historic island with Spanish-era church' },
  ],
  samar: [
    { name: 'Sohoton Natural Bridge Park', note: 'Caves and a natural rock bridge' },
    { name: 'Blue Lagoon/Nasunugan Falls', note: 'Waterfalls near Calbayog' },
  ],
  'southern-leyte': [
    { name: 'Sogod Bay', note: 'Whale shark interactions off Padre Burgos' },
    { name: 'Limasawa Island', note: 'Site of the first Mass in the Philippines' },
  ],
  'zamboanga-del-norte': [
    { name: 'Dapitan (Rizal Shrine)', note: 'Jose Rizal\u2019s exile home' },
    { name: 'Dakak Beach Resort', note: 'Cliffside beach resort' },
  ],
  'zamboanga-del-sur': [
    { name: 'Pasonanca Park', note: 'Park with a treehouse view deck' },
    { name: 'Lake Mahayag', note: 'Crater lake also known as Lake Wood' },
  ],
  'zamboanga-sibugay': [{ name: 'Sibuguey Bay', note: 'Mangroves and fishing villages' }],
  bukidnon: [
    { name: 'Dahilayan Adventure Park', note: 'Zipline and highland adventure park' },
    { name: 'Mt. Kitanglad', note: 'Protected mountain range and wildlife sanctuary' },
  ],
  camiguin: [
    { name: 'White Island', note: 'Sandbar islet off Mambajao' },
    { name: 'Sunken Cemetery', note: 'Cemetery submerged by a 1871 eruption' },
  ],
  'lanao-del-norte': [
    { name: 'Tinago Falls', note: 'Hidden falls reached by a steep stairway' },
    { name: 'Maria Cristina Falls', note: 'Powers much of Mindanao\u2019s electricity' },
  ],
  'misamis-occidental': [
    { name: 'Mt. Malindang Natural Park', note: 'Protected mountain range' },
  ],
  'misamis-oriental': [
    { name: 'Cagayan de Oro River', note: 'Whitewater rafting' },
    { name: 'Macahambus Gorge', note: 'Canyon with historical caves' },
  ],
  'davao-de-oro': [{ name: 'Maragusan Valley', note: 'Known as the \u201cSwitzerland of Mindanao\u201d' }],
  'davao-del-norte': [
    { name: 'Samal Island (Pearl Farm)', note: 'Resort island beaches' },
    { name: 'Monfort Bat Cave', note: 'Home to millions of fruit bats' },
  ],
  'davao-del-sur': [
    { name: 'Mt. Apo', note: 'Highest peak in the Philippines' },
    { name: 'Eden Nature Park', note: 'Highland park and garden resort' },
  ],
  'davao-occidental': [{ name: 'Punta Blanca Beach', note: 'White-sand beach along Sarangani Bay' }],
  'davao-oriental': [
    { name: 'Dahican Beach', note: 'Surfing beach in Mati' },
    { name: 'Sleeping Dinosaur Island', note: 'Dinosaur-shaped islet in Pujada Bay' },
  ],
  cotabato: [
    { name: 'Asik-Asik Falls', note: 'Curtain-like multi-stream waterfall' },
    { name: 'Lake Agco', note: 'Base camp area for Mt. Apo' },
  ],
  sarangani: [
    { name: 'Gumasa Beach (Glan)', note: 'Long white-sand beach' },
    { name: 'Siguil Falls', note: 'Waterfall near Maitum' },
  ],
  'south-cotabato': [
    { name: 'Lake Sebu', note: 'Seven Falls and T\u2019boli culture' },
  ],
  'sultan-kudarat': [{ name: 'Lake Buluan', note: 'Large freshwater lake' }],
  'agusan-del-norte': [
    { name: 'Agusan Marsh Wildlife Sanctuary', note: 'Wetland sanctuary for migratory birds' },
    { name: 'Lake Mainit', note: 'One of the largest lakes in the Philippines' },
  ],
  'agusan-del-sur': [{ name: 'Agusan Marsh', note: 'Vast wetland ecosystem, shared with Agusan del Norte' }],
  'dinagat-islands': [{ name: 'Britania Group of Islands', note: 'Cluster of small limestone islets' }],
  'surigao-del-norte': [
    { name: 'Siargao Island', note: 'Cloud 9, the surfing capital of the Philippines' },
    { name: 'Sohoton Cove (Bucas Grande)', note: 'Lagoons and jellyfish sanctuary' },
  ],
  'surigao-del-sur': [
    { name: 'Enchanted River (Hinatuan)', note: 'Deep-blue natural spring river' },
    { name: 'Tinuy-an Falls (Bislig)', note: 'Wide, tiered \u201cNiagara of the Philippines\u201d' },
  ],
  abra: [
    { name: 'Kaparkan Falls', note: 'Tiered, terrace-like waterfall' },
    { name: 'Bangued Spanish-era bridges', note: 'Historic stone bridges' },
  ],
  apayao: [{ name: 'Dibagat River', note: 'River tubing and natural pools' }],
  benguet: [
    { name: 'Mt. Pulag', note: 'Famous for its \u201csea of clouds\u201d summit view' },
    { name: 'Baguio City', note: 'Summer capital of the Philippines' },
  ],
  ifugao: [
    { name: 'Banaue Rice Terraces', note: 'UNESCO World Heritage \u201cStairway to the Sky\u201d' },
    { name: 'Batad Rice Terraces', note: 'Amphitheater-shaped terraces' },
  ],
  kalinga: [
    { name: 'Buscalan (Whang-Od village)', note: 'Traditional Kalinga tattoo artistry' },
    { name: 'Pasil River', note: 'River used for traditional fishing' },
  ],
  'mountain-province': [
    { name: 'Sagada', note: 'Hanging Coffins and Sumaguing Cave' },
  ],
  basilan: [
    { name: 'Sta. Cruz Island', note: 'Rare pink-sand beach' },
    { name: 'Lamitan', note: 'Historic city with Spanish-era sites' },
  ],
  'lanao-del-sur': [
    { name: 'Lake Lanao', note: 'Second-largest lake in the Philippines' },
    { name: 'Madaya Falls', note: 'Scenic falls near Marawi' },
  ],
  'maguindanao-del-norte': [{ name: 'Liguasan Marsh', note: 'Large wetland, shared across Maguindanao' }],
  'maguindanao-del-sur': [{ name: 'Timaco Hills', note: 'Rolling hills landscape' }],
  sulu: [{ name: 'Bud Dato', note: 'Hilltop shrine overlooking Jolo' }],
  'tawi-tawi': [
    { name: 'Bongao Island', note: 'Sacred Bud Bongao hill' },
    { name: 'Turtle Sanctuary (Taganak, Sibutu)', note: 'Protected sea turtle nesting site' },
  ],
};
