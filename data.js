// ===== Atlas index: edit freely, all tuning lives here =====
// composite = sites*w.sites + cities*w.cities + depth*w.depth + freq*w.freq (+ bornHere), capped at 100
window.SCORE_CONFIG = {
  weights: { cities: 0.50, sites: 0.30, depth: 0.10, freq: 0.10 },
  // City list counted per country size (top N, 1/rank weighted); iconic cities always count + flat bonus pts
  cityCap:     { micro:5, small:5, medium:5, large:10, massive:10 },
  iconicBonus: { micro:15, small:12, medium:8, large:5, massive:3 },
  extraCredit: 3,        // pts per off-list city/site (within its category score, capped at 100)
  // Depth = 100*(1-e^(-days/k)); bigger countries need more days
  depthK:      { micro:5, small:10, medium:20, large:40, massive:80 },
  freqM: 3,              // Frequency = 100*(1-e^(-trips/m))
  // Lived here = min(livedCap, livedPerSqrtYr*sqrt(years)) flat pts on top
  livedPerSqrtYr: 10, livedCap: 25,
  bornHere: 10,          // flat boost if born in the country (pending Jeff)
};

// Places per country, ranked best-first within each category: city / site / nature (natural wonder).
// size: micro|small|medium|large|massive. iconic: small cities pinned with a bonus.
window.PLACES = {
  FRA:{"size":"large","city":["Paris","Lyon","Marseille","Nice","Bordeaux"],"site":["Mont-Saint-Michel","Versailles","Loire Valley","Carcassonne"],"nature":["Écrins","Calanques","Vanoise"],"iconic":["Carcassonne"]},
  ITA:{"size":"large","city":["Rome","Milan","Naples","Florence","Venice"],"site":["Pompeii","Amalfi Coast","Cinque Terre","Dolomites","Pisa Square"],"nature":["Gran Paradiso","Stelvio"],"iconic":["Venice"]},
  ESP:{"size":"large","city":["Madrid","Barcelona","Seville","Valencia","Bilbao"],"site":["Alhambra","Sagrada Família","Santiago de Compostela","Toledo"],"nature":["Teide","Picos de Europa","Doñana"]},
  PRT:{"size":"small","city":["Lisbon","Porto","Faro","Braga"],"site":["Sintra","Douro Valley","Évora","Belém Tower"],"nature":["Peneda-Gerês"]},
  GBR:{"size":"medium","city":["London","Edinburgh","Manchester","Glasgow","Liverpool"],"site":["Stonehenge","Bath","Giant’s Causeway","Lake District"],"nature":["Snowdonia","Peak District","Cairngorms"]},
  DEU:{"size":"large","city":["Berlin","Munich","Hamburg","Cologne","Frankfurt"],"site":["Cologne Cathedral","Neuschwanstein Region","Wadden Sea","Museum Island"],"nature":["Black Forest","Bavarian Forest","Saxon Switzerland"]},
  NLD:{"size":"small","city":["Amsterdam","Rotterdam","Utrecht","The Hague"],"site":["Kinderdijk","Canal Ring","Wadden Sea NL"],"nature":["Hoge Veluwe"]},
  CHE:{"size":"small","city":["Zurich","Bern","Geneva","Basel","Lausanne"],"site":["Jungfrau-Aletsch","Lavaux","Old Bern"],"nature":["Swiss National Park"]},
  GRC:{"size":"medium","city":["Athens","Thessaloniki","Heraklion"],"site":["Acropolis","Delphi","Meteora","Olympia","Rhodes Old Town"],"nature":["Mount Olympus","Samaria Gorge"]},
  NOR:{"size":"medium","city":["Oslo","Bergen","Trondheim","Tromsø"],"site":["Geirangerfjord","Bryggen","Røros"],"nature":["Jotunheimen","Lofoten Region"]},
  ISL:{"size":"small","city":["Reykjavík","Akureyri"],"site":["Þingvellir","Vatnajökull","Surtsey"],"nature":["Snæfellsjökull","Skaftafell"]},
  USA:{"size":"massive","city":["New York","Washington DC","Los Angeles","Chicago","San Francisco","Miami"],"site":["Statue of Liberty","Grand Canyon","Yellowstone","Independence Hall"],"nature":["Yosemite","Zion","Glacier","Acadia"]},
  CAN:{"size":"massive","city":["Toronto","Ottawa","Montreal","Vancouver","Calgary"],"site":["Old Québec","Rideau Canal","Canadian Rockies"],"nature":["Banff","Jasper","Pacific Rim"]},
  MEX:{"size":"large","city":["Mexico City","Cancún","Oaxaca","Guadalajara","Monterrey"],"site":["Chichén Itzá","Teotihuacan","Palenque","Guanajuato"],"nature":["Cañón del Sumidero","Tulum NP"],"iconic":["Oaxaca"]},
  BRA:{"size":"massive","city":["Rio de Janeiro","Brasília","São Paulo","Salvador","Manaus"],"site":["Iguaçu","Ouro Preto","Pantanal"],"nature":["Chapada Diamantina","Lençóis Maranhenses","Tijuca"]},
  ARG:{"size":"large","city":["Buenos Aires","Córdoba","Mendoza","Rosario"],"site":["Los Glaciares","Iguazú","Quebrada de Humahuaca"],"nature":["Nahuel Huapi","Tierra del Fuego"]},
  PER:{"size":"large","city":["Lima","Cusco","Arequipa"],"site":["Machu Picchu","Nazca Lines","Chan Chan"],"nature":["Huascarán","Manu"]},
  JPN:{"size":"large","city":["Tokyo","Kyoto","Osaka","Sapporo","Fukuoka"],"site":["Kyoto Temples","Mount Fuji","Hiroshima Peace Memorial","Nara","Himeji Castle"],"nature":["Nikko","Fuji-Hakone-Izu"]},
  THA:{"size":"large","city":["Bangkok","Chiang Mai","Phuket","Pattaya"],"site":["Ayutthaya","Sukhothai"],"nature":["Khao Sok","Doi Inthanon","Khao Yai"]},
  VNM:{"size":"medium","city":["Ho Chi Minh City","Hanoi","Da Nang","Huế"],"site":["Hạ Long Bay","Hội An","Phong Nha"],"nature":["Cát Tiên","Ba Bể"]},
  IDN:{"size":"large","city":["Jakarta","Denpasar","Yogyakarta","Surabaya"],"site":["Borobudur","Komodo","Prambanan"],"nature":["Mount Bromo","Lorentz"]},
  AUS:{"size":"massive","city":["Sydney","Canberra","Melbourne","Brisbane","Perth"],"site":["Sydney Opera House","Great Barrier Reef","Uluru","Blue Mountains"],"nature":["Kakadu","Daintree"]},
  NZL:{"size":"medium","city":["Auckland","Wellington","Christchurch","Queenstown"],"site":["Te Wahipounamu","Tongariro"],"nature":["Fiordland","Abel Tasman","Aoraki"]},
  MAR:{"size":"medium","city":["Marrakesh","Rabat","Casablanca","Fes","Tangier"],"site":["Fes Medina","Aït Benhaddou","Essaouira"],"nature":["Toubkal"],"iconic":["Fes"]},
  ZAF:{"size":"large","city":["Cape Town","Pretoria","Johannesburg","Durban"],"site":["Robben Island","Cape Floral Region","iSimangaliso"],"nature":["Kruger","Table Mountain"]},
  EGY:{"size":"large","city":["Cairo","Alexandria","Luxor","Aswan"],"site":["Giza Pyramids","Abu Simbel","Valley of the Kings"],"nature":["Ras Mohammed"]},
  IND:{"size":"massive","city":["Mumbai","New Delhi","Bangalore","Jaipur","Kolkata"],"site":["Taj Mahal","Hampi","Red Fort","Khajuraho"],"nature":["Ranthambore","Jim Corbett"]},
  TUR:{"size":"large","city":["Istanbul","Ankara","Izmir","Antalya"],"site":["Hagia Sophia","Cappadocia","Ephesus","Pamukkale"],"nature":["Olympos"]},
  HRV:{"size":"small","city":["Zagreb","Split","Dubrovnik"],"site":["Dubrovnik Old Town","Diocletian’s Palace","Plitvice"],"nature":["Krka","Paklenica"]},
  CZE:{"size":"small","city":["Prague","Brno","Ostrava"],"site":["Prague Center","Český Krumlov","Kutná Hora"],"nature":["Bohemian Switzerland"]},
  AUT:{"size":"small","city":["Vienna","Salzburg","Innsbruck","Graz"],"site":["Schönbrunn","Hallstatt","Wachau"],"nature":["Hohe Tauern"]},
  IRL:{"size":"small","city":["Dublin","Cork","Galway"],"site":["Skellig Michael","Brú na Bóinne"],"nature":["Killarney","Connemara"]},
  CHN:{"size":"massive","city":["Beijing","Shanghai","Xi’an","Chengdu","Guangzhou"],"site":["Great Wall","Forbidden City","Terracotta Army"],"nature":["Zhangjiajie","Jiuzhaigou"]},
  KOR:{"size":"medium","city":["Seoul","Busan","Incheon","Daegu"],"site":["Gyeongju","Changdeokgung","Jeju Volcanic Island"],"nature":["Seoraksan","Bukhansan"]},
  MNE:{"size":"small","city":["Kotor","Budva","Podgorica","Herceg Novi","Cetinje"],"site":["Kotor Old Town","Ostrog Monastery","Sveti Stefan","Perast"],"nature":["Bay of Kotor","Durmitor","Lake Skadar"],"iconic":["Kotor"]},
};
window.genericPlaces = function(code){ return {size:'medium',city:['Capital','Big city 1','Big city 2','Big city 3'],site:['UNESCO site 1','UNESCO site 2','UNESCO site 3'],nature:['National park 1','National park 2']}; };

window.SEED_USERS = [
  {id:'jeff', name:'Jeff', color:'#f08a7e'},
  {id:'ingrid', avatar:'p3', name:'Ingrid', color:'#8a63d2'},
  {id:'mateo', avatar:'plane', name:'Mateo', color:'#3b82d6'},
  {id:'kiri', avatar:'p5', name:'Kiri', color:'#3fa66a'},
  {id:'bao', avatar:'p4', name:'Bao', color:'#f2a541'},
  {id:'amara', avatar:'p11', name:'Amara', color:'#d6559b'},
  {id:'theo', avatar:'compass', name:'Theo', color:'#36a9c9'},
];
// [user, country, startDate, weeks, places[], {lived:months}?]  lived = Lived here (excluded from weeks)
window.SEED_TRIPS = [
 ['jeff','USA','2008-01-01',0,['Washington DC','New York','San Francisco','Los Angeles','Chicago','Grand Canyon','Yosemite','Zion','Statue of Liberty','Yellowstone'],{lived:120}],
 ['jeff','USA','2019-06-10',2,['Miami','Acadia']],
 ['jeff','FRA','2016-05-02',2,['Paris','Versailles','Lyon']],
 ['jeff','FRA','2022-07-15',1.5,['Nice','Marseille','Calanques']],
 ['jeff','ITA','2018-09-01',2,['Rome','Florence','Venice','Pisa Square']],
 ['jeff','MEX','2015-03-10',1,['Mexico City','Teotihuacan']],
 ['jeff','MEX','2021-12-20',1,['Cancún','Chichén Itzá','Tulum NP']],
 ['jeff','MEX','2024-02-01',1,['Oaxaca']],
 ['jeff','JPN','2019-04-01',2,['Tokyo','Kyoto','Kyoto Temples','Nara','Osaka']],
 ['jeff','GBR','2017-10-01',1,['London','Bath','Stonehenge']],
 ['jeff','CAN','2014-08-01',1,['Vancouver','Banff','Canadian Rockies']],
 ['jeff','CAN','2023-08-01',1,['Montreal','Old Québec']],
 ['jeff','PRT','2023-04-10',1,['Lisbon','Sintra','Porto']],
 ['jeff','ISL','2020-02-10',1,['Reykjavík','Þingvellir','Skaftafell']],
 ['jeff','PER','2012-06-01',2,['Lima','Cusco','Machu Picchu']],
 ['jeff','THA','2013-01-05',3,['Bangkok','Chiang Mai','Ayutthaya','Doi Inthanon','Phuket']],
 ['jeff','ESP','2016-05-16',1,['Barcelona','Sagrada Família']],
 ['jeff','BRA','2014-06-12',2,['Rio de Janeiro','São Paulo','Tijuca','Iguaçu']],
 ['jeff','BRA','2019-02-28',1,['Salvador']],
 ['jeff','MNE','2022-06-01',2,['Kotor','Budva','Podgorica','Kotor Old Town','Ostrog Monastery','Bay of Kotor']],
 ['jeff','CRI','2018-03-01',1,['Capital','National park 1','National park 2']],
 ['ingrid','FRA','1995-01-01',0,['Paris','Lyon','Bordeaux','Mont-Saint-Michel','Loire Valley','Versailles','Écrins'],{lived:180}],
 ['ingrid','ITA','2017-07-01',1,['Rome','Amalfi Coast','Naples','Pompeii']],
 ['ingrid','ESP','2019-04-01',1,['Madrid','Toledo']],
 ['ingrid','CHE','2020-01-05',2,['Geneva','Zurich','Lavaux','Jungfrau-Aletsch']],
 ['ingrid','CHE','2022-02-10',1,['Bern','Old Bern']],
 ['ingrid','MAR','2018-11-01',2,['Marrakesh','Fes','Fes Medina','Toubkal','Essaouira']],
 ['ingrid','GRC','2021-08-01',2,['Athens','Acropolis','Delphi','Meteora']],
 ['ingrid','DEU','2016-12-01',1,['Berlin','Museum Island']],
 ['ingrid','USA','2015-09-01',2,['New York','Washington DC']],
 ['ingrid','BEL','2019-10-01',1,['Capital','Big city 1']],
 ['mateo','ESP','2010-01-01',0,['Madrid','Barcelona','Seville','Valencia','Alhambra','Teide','Sagrada Família','Bilbao'],{lived:36}],
 ['mateo','PRT','2014-06-01',2,['Lisbon','Porto','Douro Valley','Belém Tower']],
 ['mateo','PRT','2018-06-01',1,['Faro','Évora']],
 ['mateo','ITA','2019-05-01',3,['Rome','Milan','Venice','Cinque Terre','Dolomites','Florence']],
 ['mateo','ITA','2023-09-01',1,['Naples','Pompeii']],
 ['mateo','ARG','2016-02-01',3,['Buenos Aires','Mendoza','Los Glaciares','Iguazú']],
 ['mateo','BRA','2016-02-22',2,['Rio de Janeiro','Iguaçu','Tijuca']],
 ['mateo','MEX','2017-12-01',2,['Mexico City','Oaxaca','Guadalajara','Palenque','Teotihuacan']],
 ['mateo','MEX','2020-11-01',2,['Cancún','Chichén Itzá','Monterrey']],
 ['mateo','FRA','2019-09-01',1,['Paris']],
 ['mateo','MAR','2023-03-01',1,['Marrakesh']],
 ['mateo','JPN','2024-04-01',2,['Tokyo','Mount Fuji','Kyoto','Kyoto Temples','Osaka','Hiroshima Peace Memorial']],
 ['mateo','JPN','2025-10-01',1,['Sapporo','Fukuoka','Nikko']],
 ['mateo','USA','2012-07-01',3,['New York','Chicago','Los Angeles']],
 ['mateo','PER','2016-03-15',1,['Lima','Cusco','Machu Picchu','Nazca Lines']],
 ['kiri','AUS','2005-01-01',0,['Sydney','Melbourne','Canberra','Sydney Opera House','Great Barrier Reef','Uluru','Blue Mountains','Brisbane','Daintree'],{lived:60}],
 ['kiri','NZL','2011-12-01',3,['Auckland','Queenstown','Fiordland','Abel Tasman','Te Wahipounamu']],
 ['kiri','NZL','2019-01-01',2,['Wellington','Tongariro']],
 ['kiri','IDN','2014-07-01',2,['Denpasar','Mount Bromo','Borobudur','Yogyakarta']],
 ['kiri','THA','2015-01-01',2,['Bangkok','Phuket','Khao Sok']],
 ['kiri','THA','2017-01-01',1,['Chiang Mai']],
 ['kiri','THA','2020-01-01',1,['Bangkok']],
 ['kiri','VNM','2018-03-01',3,['Hanoi','Hạ Long Bay','Hội An','Ho Chi Minh City','Huế']],
 ['kiri','JPN','2016-10-01',2,['Tokyo','Kyoto','Hiroshima Peace Memorial','Osaka']],
 ['kiri','JPN','2022-03-25',2,['Sapporo','Nikko','Kyoto Temples']],
 ['kiri','GBR','2009-01-01',30,['London','Edinburgh','Manchester']],
 ['kiri','ZAF','2023-10-01',2,['Cape Town','Kruger','Table Mountain','Robben Island']],
 ['bao','VNM','1990-01-01',0,['Hanoi','Ho Chi Minh City','Da Nang','Hội An','Huế','Phong Nha'],{lived:120}],
 ['bao','USA','2001-01-01',0,['Los Angeles','San Francisco','Yosemite','Grand Canyon','Zion','Glacier','Washington DC'],{lived:138}],
 ['bao','CAN','2012-06-01',3,['Toronto','Vancouver','Banff','Jasper','Ottawa','Pacific Rim']],
 ['bao','KOR','2016-04-01',2,['Seoul','Busan','Gyeongju']],
 ['bao','KOR','2019-04-01',1,['Jeju Volcanic Island','Seoraksan']],
 ['bao','CHN','2018-09-01',2,['Beijing','Shanghai','Great Wall','Forbidden City']],
 ['bao','THA','2013-05-01',2,['Bangkok','Ayutthaya','Khao Yai']],
 ['bao','GBR','2015-09-01',2,['London','Edinburgh','Lake District','Cairngorms']],
 ['bao','FRA','2015-09-15',1,['Paris']],
 ['bao','IND','2020-01-10',3,['New Delhi','Jaipur','Taj Mahal','Red Fort','Mumbai']],
 ['bao','MEX','2011-11-01',1,['Cancún','Chichén Itzá']],
 ['amara','ZAF','1998-01-01',0,['Johannesburg','Cape Town','Durban','Kruger','Table Mountain','Robben Island'],{lived:92}],
 ['amara','EGY','2017-03-01',2,['Cairo','Luxor','Giza Pyramids','Valley of the Kings']],
 ['amara','MAR','2019-10-01',2,['Marrakesh','Fes','Fes Medina','Aït Benhaddou','Toubkal']],
 ['amara','GBR','2012-09-01',50,['London','Manchester','Bath','Peak District']],
 ['amara','FRA','2021-05-01',1,['Paris','Nice']],
 ['amara','TUR','2022-09-01',2,['Istanbul','Hagia Sophia','Cappadocia','Ephesus']],
 ['amara','IND','2023-11-01',2,['Mumbai','Jaipur','Taj Mahal']],
 ['theo','USA','2010-05-01',3,['New York','Chicago','Miami','Washington DC','Statue of Liberty','Independence Hall','Grand Canyon','Yellowstone','Acadia']],
 ['theo','USA','2016-07-01',3,['San Francisco','Los Angeles','Yosemite','Zion','Glacier']],
 ['theo','ISL','2018-06-01',2,['Reykjavík','Akureyri','Þingvellir','Vatnajökull','Snæfellsjökull','Skaftafell']],
 ['theo','NOR','2019-07-01',2,['Oslo','Bergen','Tromsø','Geirangerfjord','Lofoten Region']],
 ['theo','DEU','2008-01-01',0,['Berlin','Munich','Hamburg','Black Forest','Neuschwanstein Region'],{lived:36}],
 ['theo','AUT','2015-12-01',1,['Vienna','Salzburg','Hallstatt']],
 ['theo','CZE','2017-04-01',1,['Prague','Prague Center','Český Krumlov']],
 ['theo','JPN','2023-04-01',2,['Tokyo','Kyoto','Mount Fuji','Himeji Castle']],
];

// ===== Place types (display + map only; scoring still uses city/site/nature lists above) =====
// city -> City. site -> UNESCO unless listed here. nature -> National park unless listed here.
window.PLACE_TYPE = {
  'Sveti Stefan':'Other','Ostrog Monastery':'Other','Perast':'Other','Canal Ring':'UNESCO',
  'Great Barrier Reef':'Natural wonder','Uluru':'Natural wonder','Hạ Long Bay':'Natural wonder','Geirangerfjord':'Natural wonder',
  'Grand Canyon':'National park','Yellowstone':'National park','Vatnajökull':'National park','Iguaçu':'National park','Iguazú':'National park','Los Glaciares':'National park','Komodo':'National park','Phong Nha':'National park','Canadian Rockies':'Natural wonder','Mount Fuji':'Natural wonder','Dolomites':'Natural wonder','Pantanal':'Natural wonder','Cappadocia':'Natural wonder','Pamukkale':'Natural wonder','Plitvice':'National park','Jungfrau-Aletsch':'Natural wonder','Lake District':'National park','Giant’s Causeway':'Natural wonder','Jeju Volcanic Island':'Natural wonder','Surtsey':'Natural wonder',
  'Lofoten Region':'Natural wonder','Black Forest':'Natural wonder','Bay of Kotor':'Natural wonder','Zhangjiajie':'Natural wonder','Jiuzhaigou':'Natural wonder','Mount Bromo':'Natural wonder','Connemara':'Natural wonder','Cañón del Sumidero':'Natural wonder','Table Mountain':'Natural wonder','Mount Olympus':'Natural wonder','Samaria Gorge':'Natural wonder','Lençóis Maranhenses':'Natural wonder','Snæfellsjökull':'Natural wonder',
};
// Flag colors per country (banner fallback gradient, confetti). Unknown countries get a derived palette.
window.FLAG_COLORS = {
  FRA:['#0055A4','#ffffff','#EF4135'],ITA:['#009246','#ffffff','#CE2B37'],ESP:['#AA151B','#F1BF00','#AA151B'],PRT:['#046A38','#DA291C','#FFE900'],GBR:['#012169','#ffffff','#C8102E'],DEU:['#000000','#DD0000','#FFCE00'],NLD:['#AE1C28','#ffffff','#21468B'],CHE:['#DA291C','#ffffff','#DA291C'],GRC:['#0D5EAF','#ffffff','#0D5EAF'],NOR:['#BA0C2F','#ffffff','#00205B'],ISL:['#02529C','#ffffff','#DC1E35'],USA:['#B22234','#ffffff','#3C3B6E'],CAN:['#D80621','#ffffff','#D80621'],MEX:['#006847','#ffffff','#CE1126'],BRA:['#009C3B','#FFDF00','#002776'],ARG:['#74ACDF','#ffffff','#F6B40E'],PER:['#D91023','#ffffff','#D91023'],JPN:['#ffffff','#BC002D','#ffffff'],THA:['#A51931','#F4F5F8','#2D2A4A'],VNM:['#DA251D','#FFFF00','#DA251D'],IDN:['#CE1126','#ffffff','#CE1126'],AUS:['#00008B','#ffffff','#FF0000'],NZL:['#00247D','#ffffff','#CC142B'],MAR:['#C1272D','#006233','#C1272D'],ZAF:['#007A4D','#FFB612','#DE3831'],EGY:['#CE1126','#ffffff','#000000'],IND:['#FF9933','#ffffff','#138808'],TUR:['#E30A17','#ffffff','#E30A17'],HRV:['#FF0000','#ffffff','#171796'],CZE:['#11457E','#ffffff','#D7141A'],AUT:['#ED2939','#ffffff','#ED2939'],IRL:['#169B62','#ffffff','#FF883E'],CHN:['#DE2910','#FFDE00','#DE2910'],KOR:['#ffffff','#CD2E3A','#0047A0'],MNE:['#C40308','#D4AF3A','#C40308'],CRI:['#002B7F','#CE1126','#002B7F'],BEL:['#000000','#FDDA24','#EF3340'],
};

// Map coordinates [lat,lng] for seeded places, key "ISO3|Place" (geocoded from OpenStreetMap, parks hand-checked)
window.PLACE_GEO = {"FRA|Paris":[48.859,2.32],"FRA|Lyon":[45.758,4.832],"FRA|Marseille":[43.296,5.378],"FRA|Nice":[43.701,7.268],"FRA|Bordeaux":[44.841,-0.58],"FRA|Mont-Saint-Michel":[48.636,-1.511],"FRA|Versailles":[48.804,2.127],"FRA|Loire Valley":[47.449,-0.35],"FRA|Carcassonne":[43.213,2.349],"FRA|Écrins":[44.9,6.3],"FRA|Calanques":[43.21,5.45],"FRA|Vanoise":[45.38,6.83],"ITA|Rome":[41.893,12.483],"ITA|Milan":[45.464,9.19],"ITA|Naples":[40.836,14.249],"ITA|Florence":[43.77,11.256],"ITA|Venice":[45.437,12.335],"ITA|Pompeii":[40.752,14.491],"ITA|Amalfi Coast":[40.665,14.636],"ITA|Cinque Terre":[44.122,9.713],"ITA|Dolomites":[46.295,12.051],"ITA|Pisa Square":[43.723,10.395],"ITA|Gran Paradiso":[45.52,7.27],"ITA|Stelvio":[46.5,10.5],"ESP|Madrid":[40.417,-3.704],"ESP|Barcelona":[41.383,2.177],"ESP|Seville":[37.389,-5.995],"ESP|Valencia":[39.47,-0.376],"ESP|Bilbao":[43.263,-2.935],"ESP|Alhambra":[37.176,-3.588],"ESP|Sagrada Família":[41.404,2.174],"ESP|Santiago de Compostela":[42.906,-8.519],"ESP|Toledo":[39.856,-4.024],"ESP|Teide":[28.272,-16.642],"ESP|Picos de Europa":[43.2,-4.85],"ESP|Doñana":[37.0,-6.43],"PRT|Lisbon":[38.708,-9.137],"PRT|Porto":[41.15,-8.61],"PRT|Faro":[37.016,-7.935],"PRT|Braga":[41.551,-8.428],"PRT|Sintra":[38.836,-9.352],"PRT|Douro Valley":[41.288,-7.74],"PRT|Évora":[38.571,-7.909],"PRT|Belém Tower":[38.692,-9.216],"PRT|Peneda-Gerês":[41.73,-8.16],"GBR|London":[51.507,-0.128],"GBR|Edinburgh":[55.953,-3.188],"GBR|Manchester":[53.442,-2.232],"GBR|Glasgow":[55.861,-4.25],"GBR|Liverpool":[53.393,-2.917],"GBR|Stonehenge":[51.179,-1.826],"GBR|Bath":[51.381,-2.36],"GBR|Giant’s Causeway":[55.241,-6.512],"GBR|Lake District":[54.379,-2.906],"GBR|Snowdonia":[53.07,-4.08],"GBR|Peak District":[53.35,-1.8],"GBR|Cairngorms":[57.08,-3.67],"DEU|Berlin":[52.517,13.395],"DEU|Munich":[48.137,11.575],"DEU|Hamburg":[53.55,10.001],"DEU|Cologne":[50.938,6.96],"DEU|Frankfurt":[50.111,8.682],"DEU|Cologne Cathedral":[50.941,6.958],"DEU|Neuschwanstein Region":[47.558,10.75],"DEU|Wadden Sea":[54.568,8.546],"DEU|Museum Island":[52.52,13.398],"DEU|Black Forest":[48.0,8.2],"DEU|Bavarian Forest":[48.95,13.4],"DEU|Saxon Switzerland":[50.92,14.15],"NLD|Amsterdam":[52.373,4.892],"NLD|Rotterdam":[51.924,4.478],"NLD|Utrecht":[52.084,5.099],"NLD|The Hague":[52.075,4.27],"NLD|Kinderdijk":[51.889,4.636],"NLD|Canal Ring":[52.372,4.885],"NLD|Wadden Sea NL":[53.334,5.351],"NLD|Hoge Veluwe":[52.12,5.84],"CHE|Zurich":[47.374,8.541],"CHE|Bern":[46.948,7.452],"CHE|Geneva":[46.202,6.147],"CHE|Basel":[47.558,7.588],"CHE|Lausanne":[46.522,6.633],"CHE|Jungfrau-Aletsch":[46.322,7.985],"CHE|Lavaux":[46.523,6.752],"CHE|Old Bern":[46.947,7.449],"CHE|Swiss National Park":[46.66,10.2],"GRC|Athens":[37.976,23.735],"GRC|Thessaloniki":[40.64,22.935],"GRC|Heraklion":[35.339,25.133],"GRC|Acropolis":[37.972,23.726],"GRC|Delphi":[38.481,22.501],"GRC|Meteora":[39.722,21.632],"GRC|Olympia":[37.638,21.631],"GRC|Rhodes Old Town":[36.172,27.919],"GRC|Mount Olympus":[40.09,22.36],"GRC|Samaria Gorge":[35.291,23.959],"NOR|Oslo":[59.913,10.739],"NOR|Bergen":[60.394,5.326],"NOR|Trondheim":[63.43,10.395],"NOR|Tromsø":[69.652,18.956],"NOR|Geirangerfjord":[62.103,7.099],"NOR|Bryggen":[60.398,5.323],"NOR|Røros":[62.57,11.66],"NOR|Jotunheimen":[61.6,8.3],"NOR|Lofoten Region":[60.511,5.538],"ISL|Reykjavík":[64.146,-21.942],"ISL|Akureyri":[65.684,-18.112],"ISL|Þingvellir":[64.259,-21.121],"ISL|Vatnajökull":[64.383,-16.926],"ISL|Surtsey":[63.304,-20.605],"ISL|Snæfellsjökull":[64.808,-23.778],"ISL|Skaftafell":[64.02,-16.97],"USA|New York":[40.713,-74.006],"USA|Washington DC":[38.895,-77.036],"USA|Los Angeles":[34.054,-118.243],"USA|Chicago":[41.876,-87.624],"USA|San Francisco":[37.788,-122.408],"USA|Miami":[25.774,-80.194],"USA|Statue of Liberty":[40.689,-74.045],"USA|Grand Canyon":[36.107,-112.113],"USA|Yellowstone":[44.428,-110.588],"USA|Independence Hall":[39.949,-75.15],"USA|Yosemite":[37.865,-119.538],"USA|Zion":[37.298,-113.026],"USA|Glacier":[48.697,-113.718],"USA|Acadia":[44.339,-68.273],"CAN|Toronto":[43.653,-79.384],"CAN|Ottawa":[45.421,-75.69],"CAN|Montreal":[45.503,-73.57],"CAN|Vancouver":[49.261,-123.114],"CAN|Calgary":[51.046,-114.058],"CAN|Old Québec":[46.814,-71.207],"CAN|Rideau Canal":[45.248,-75.7],"CAN|Canadian Rockies":[51.425,-116.178],"CAN|Banff":[51.178,-115.571],"CAN|Jasper":[52.875,-118.082],"CAN|Pacific Rim":[49.04,-125.72],"MEX|Mexico City":[19.321,-99.151],"MEX|Cancún":[21.153,-86.843],"MEX|Oaxaca":[17.061,-96.725],"MEX|Guadalajara":[20.678,-103.336],"MEX|Monterrey":[25.68,-100.315],"MEX|Chichén Itzá":[20.683,-88.569],"MEX|Teotihuacan":[19.693,-98.883],"MEX|Palenque":[17.453,-91.812],"MEX|Guanajuato":[20.988,-101],"MEX|Cañón del Sumidero":[16.824,-93.068],"MEX|Tulum NP":[20.21,-87.43],"BRA|Rio de Janeiro":[-22.911,-43.209],"BRA|Brasília":[-15.794,-47.883],"BRA|São Paulo":[-23.551,-46.633],"BRA|Salvador":[-12.982,-38.481],"BRA|Manaus":[-3.132,-59.983],"BRA|Iguaçu":[-25.53,-54.583],"BRA|Ouro Preto":[-20.386,-43.504],"BRA|Pantanal":[-16.832,-56.973],"BRA|Chapada Diamantina":[-12.6,-41.4],"BRA|Lençóis Maranhenses":[-2.754,-42.826],"BRA|Tijuca":[-22.95,-43.28],"ARG|Buenos Aires":[-34.61,-58.389],"ARG|Córdoba":[-31.417,-64.183],"ARG|Mendoza":[-34.597,-68.73],"ARG|Rosario":[-32.959,-60.662],"ARG|Los Glaciares":[-50.576,-73.229],"ARG|Iguazú":[-25.611,-54.576],"ARG|Quebrada de Humahuaca":[-23.319,-65.415],"ARG|Nahuel Huapi":[-41.0,-71.5],"ARG|Tierra del Fuego":[-54.627,-68.478],"PER|Lima":[-12.046,-77.031],"PER|Cusco":[-13.517,-71.979],"PER|Arequipa":[-16.399,-71.537],"PER|Machu Picchu":[-13.164,-72.545],"PER|Nazca Lines":[-14.346,-75.088],"PER|Chan Chan":[-8.106,-79.074],"PER|Huascarán":[-9.12,-77.6],"PER|Manu":[-12.261,-71.484],"JPN|Tokyo":[35.677,139.764],"JPN|Kyoto":[35.012,135.768],"JPN|Osaka":[34.694,135.501],"JPN|Sapporo":[43.062,141.354],"JPN|Fukuoka":[33.625,130.618],"JPN|Kyoto Temples":[35.04,135.73],"JPN|Mount Fuji":[35.363,138.731],"JPN|Hiroshima Peace Memorial":[34.393,132.452],"JPN|Nara":[34.685,135.805],"JPN|Himeji Castle":[34.839,134.694],"JPN|Nikko":[36.75,139.6],"JPN|Fuji-Hakone-Izu":[35.232,139.107],"THA|Bangkok":[13.752,100.494],"THA|Chiang Mai":[18.788,98.986],"THA|Phuket":[7.937,98.353],"THA|Pattaya":[12.937,100.887],"THA|Ayutthaya":[14.319,100.511],"THA|Sukhothai":[17.145,99.438],"THA|Khao Sok":[8.92,98.53],"THA|Doi Inthanon":[18.59,98.49],"THA|Khao Yai":[14.44,101.37],"VNM|Ho Chi Minh City":[10.774,106.717],"VNM|Hanoi":[21.028,105.854],"VNM|Da Nang":[16.069,108.224],"VNM|Huế":[16.553,107.69],"VNM|Hạ Long Bay":[20.908,107.068],"VNM|Hội An":[15.888,108.337],"VNM|Phong Nha":[17.596,106.287],"VNM|Cát Tiên":[11.42,107.43],"VNM|Ba Bể":[22.41,105.62],"IDN|Jakarta":[-6.175,106.827],"IDN|Denpasar":[-8.665,115.218],"IDN|Yogyakarta":[-7.795,110.367],"IDN|Surabaya":[-7.246,112.738],"IDN|Borobudur":[-7.608,110.204],"IDN|Komodo":[-8.589,119.462],"IDN|Prambanan":[-7.757,110.5],"IDN|Mount Bromo":[-7.942,112.953],"IDN|Lorentz":[-4.75,137.83],"AUS|Sydney":[-33.87,151.208],"AUS|Canberra":[-35.298,149.101],"AUS|Melbourne":[-37.814,144.963],"AUS|Brisbane":[-27.469,153.024],"AUS|Perth":[-31.956,115.861],"AUS|Sydney Opera House":[-33.857,151.215],"AUS|Great Barrier Reef":[-16.921,145.772],"AUS|Uluru":[-25.346,131.037],"AUS|Blue Mountains":[-33.61,150.405],"AUS|Kakadu":[-12.84,132.39],"AUS|Daintree":[-16.17,145.42],"NZL|Auckland":[-36.852,174.763],"NZL|Wellington":[-41.289,174.777],"NZL|Christchurch":[-43.531,172.636],"NZL|Queenstown":[-45.032,168.661],"NZL|Te Wahipounamu":[-43.517,170.139],"NZL|Tongariro":[-39.2,175.58],"NZL|Fiordland":[-45.42,167.72],"NZL|Abel Tasman":[-40.9,173.0],"NZL|Aoraki":[-43.595,170.142],"MAR|Marrakesh":[31.626,-7.989],"MAR|Rabat":[34.022,-6.841],"MAR|Casablanca":[33.595,-7.62],"MAR|Fes":[34.035,-5.016],"MAR|Tangier":[35.769,-5.804],"MAR|Fes Medina":[34.061,-4.98],"MAR|Aït Benhaddou":[31.045,-7.131],"MAR|Essaouira":[31.512,-9.762],"MAR|Toubkal":[31.06,-7.92],"ZAF|Cape Town":[-33.929,18.417],"ZAF|Pretoria":[-25.746,28.188],"ZAF|Johannesburg":[-26.205,28.05],"ZAF|Durban":[-29.862,31.01],"ZAF|Robben Island":[-33.805,18.369],"ZAF|Cape Floral Region":[-34.357,18.498],"ZAF|iSimangaliso":[-27.672,32.271],"ZAF|Kruger":[-23.988,31.554],"ZAF|Table Mountain":[-33.959,18.404],"EGY|Cairo":[30.044,31.236],"EGY|Alexandria":[31.199,29.895],"EGY|Luxor":[25.702,32.647],"EGY|Aswan":[24.091,32.897],"EGY|Giza Pyramids":[29.971,31.124],"EGY|Abu Simbel":[22.337,31.626],"EGY|Valley of the Kings":[25.74,32.602],"EGY|Ras Mohammed":[27.73,34.25],"IND|Mumbai":[19.055,72.869],"IND|New Delhi":[28.614,77.209],"IND|Bangalore":[12.977,77.59],"IND|Jaipur":[26.915,75.819],"IND|Kolkata":[22.573,88.364],"IND|Taj Mahal":[27.175,78.042],"IND|Hampi":[15.336,76.461],"IND|Red Fort":[28.656,77.241],"IND|Khajuraho":[24.852,79.926],"IND|Ranthambore":[26.02,76.5],"IND|Jim Corbett":[29.53,78.77],"TUR|Istanbul":[41.006,28.976],"TUR|Ankara":[39.921,32.854],"TUR|Izmir":[38.419,27.128],"TUR|Antalya":[36.887,30.703],"TUR|Hagia Sophia":[41.009,28.98],"TUR|Cappadocia":[38.642,34.83],"TUR|Ephesus":[37.94,27.339],"TUR|Pamukkale":[37.92,29.122],"TUR|Olympos":[36.4,30.47],"HRV|Zagreb":[45.813,15.977],"HRV|Split":[43.512,16.44],"HRV|Dubrovnik":[42.649,18.094],"HRV|Dubrovnik Old Town":[42.641,18.109],"HRV|Diocletian’s Palace":[43.509,16.44],"HRV|Plitvice":[44.845,15.481],"HRV|Krka":[43.8,15.97],"HRV|Paklenica":[44.36,15.47],"CZE|Prague":[50.087,14.421],"CZE|Brno":[49.192,16.611],"CZE|Ostrava":[49.835,18.293],"CZE|Prague Center":[50.087,14.421],"CZE|Český Krumlov":[48.811,14.315],"CZE|Kutná Hora":[49.949,15.268],"CZE|Bohemian Switzerland":[50.88,14.35],"AUT|Vienna":[48.208,16.373],"AUT|Salzburg":[47.798,13.046],"AUT|Innsbruck":[47.265,11.393],"AUT|Graz":[47.071,15.438],"AUT|Schönbrunn":[48.185,16.312],"AUT|Hallstatt":[47.535,13.599],"AUT|Wachau":[48.328,15.412],"AUT|Hohe Tauern":[47.1,12.7],"IRL|Dublin":[53.349,-6.261],"IRL|Cork":[51.899,-8.473],"IRL|Galway":[53.274,-9.049],"IRL|Skellig Michael":[51.771,-10.541],"IRL|Brú na Bóinne":[53.693,-6.45],"IRL|Killarney":[52.0,-9.53],"IRL|Connemara":[53.55,-9.9],"CHN|Beijing":[39.906,116.391],"CHN|Shanghai":[31.231,121.47],"CHN|Xi’an":[34.261,108.942],"CHN|Chengdu":[30.66,104.063],"CHN|Guangzhou":[23.129,113.259],"CHN|Great Wall":[39.175,112.236],"CHN|Forbidden City":[39.917,116.391],"CHN|Terracotta Army":[34.409,109.239],"CHN|Zhangjiajie":[29.374,110.53],"CHN|Jiuzhaigou":[33.307,103.933],"KOR|Seoul":[37.567,126.978],"KOR|Busan":[35.18,129.075],"KOR|Incheon":[37.456,126.705],"KOR|Daegu":[35.871,128.602],"KOR|Gyeongju":[35.856,129.225],"KOR|Changdeokgung":[37.582,126.992],"KOR|Jeju Volcanic Island":[33.361,126.529],"KOR|Seoraksan":[38.12,128.47],"KOR|Bukhansan":[37.66,126.98],"MNE|Kotor":[42.425,18.771],"MNE|Budva":[42.289,18.842],"MNE|Podgorica":[42.442,19.262],"MNE|Herceg Novi":[42.452,18.537],"MNE|Cetinje":[42.39,18.925],"MNE|Kotor Old Town":[42.426,18.772],"MNE|Ostrog Monastery":[42.668,19.03],"MNE|Sveti Stefan":[42.256,18.891],"MNE|Perast":[42.486,18.699],"MNE|Bay of Kotor":[42.486,18.699],"MNE|Durmitor":[43.15,19.08],"MNE|Lake Skadar":[42.2,19.3]};

// Sub-national jurisdictions per country (tick-off only, not scored)
window.SUBDIV = {
  USA:{label:'States',list:['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming','District of Columbia']},
  CAN:{label:'Provinces & regions',list:['Alberta','British Columbia','Manitoba','New Brunswick','Newfoundland and Labrador','Nova Scotia','Ontario','Prince Edward Island','Quebec','Saskatchewan','Northwest Territories','Nunavut','Yukon']},
  AUS:{label:'States & regions',list:['New South Wales','Victoria','Queensland','Western Australia','South Australia','Tasmania','Australian Capital Territory','Northern Territory']},
  MEX:{label:'States',list:['Aguascalientes','Baja California','Baja California Sur','Campeche','Chiapas','Chihuahua','Coahuila','Colima','Durango','Guanajuato','Guerrero','Hidalgo','Jalisco','Mexico City','México','Michoacán','Morelos','Nayarit','Nuevo León','Oaxaca','Puebla','Querétaro','Quintana Roo','San Luis Potosí','Sinaloa','Sonora','Tabasco','Tamaulipas','Tlaxcala','Veracruz','Yucatán','Zacatecas']},
  BRA:{label:'States',list:['Acre','Alagoas','Amapá','Amazonas','Bahia','Ceará','Distrito Federal','Espírito Santo','Goiás','Maranhão','Mato Grosso','Mato Grosso do Sul','Minas Gerais','Pará','Paraíba','Paraná','Pernambuco','Piauí','Rio de Janeiro','Rio Grande do Norte','Rio Grande do Sul','Rondônia','Roraima','Santa Catarina','São Paulo','Sergipe','Tocantins']},
  DEU:{label:'States',list:['Baden-Württemberg','Bavaria','Berlin','Brandenburg','Bremen','Hamburg','Hesse','Lower Saxony','Mecklenburg-Vorpommern','North Rhine-Westphalia','Rhineland-Palatinate','Saarland','Saxony','Saxony-Anhalt','Schleswig-Holstein','Thuringia']},
  FRA:{label:'Regions',list:['Auvergne-Rhône-Alpes','Bourgogne-Franche-Comté','Brittany','Centre-Val de Loire','Corsica','Grand Est','Hauts-de-France','Île-de-France','Normandy','Nouvelle-Aquitaine','Occitanie','Pays de la Loire','Provence-Alpes-Côte d’Azur']},
  ITA:{label:'Regions',list:['Abruzzo','Aosta Valley','Apulia','Basilicata','Calabria','Campania','Emilia-Romagna','Friuli-Venezia Giulia','Lazio','Liguria','Lombardy','Marche','Molise','Piedmont','Sardinia','Sicily','Trentino-South Tyrol','Tuscany','Umbria','Veneto']},
  ESP:{label:'Autonomous communities',list:['Andalusia','Aragon','Asturias','Balearic Islands','Basque Country','Canary Islands','Cantabria','Castile and León','Castilla-La Mancha','Catalonia','Extremadura','Galicia','La Rioja','Madrid','Murcia','Navarre','Valencia']},
  GBR:{label:'Nations',list:['England','Scotland','Wales','Northern Ireland']},
  JPN:{label:'Regions',list:['Hokkaido','Tohoku','Kanto','Chubu','Kansai','Chugoku','Shikoku','Kyushu','Okinawa']},
  ARG:{label:'Provinces',list:['Buenos Aires','Buenos Aires City','Catamarca','Chaco','Chubut','Córdoba','Corrientes','Entre Ríos','Formosa','Jujuy','La Pampa','La Rioja','Mendoza','Misiones','Neuquén','Río Negro','Salta','San Juan','San Luis','Santa Cruz','Santa Fe','Santiago del Estero','Tierra del Fuego','Tucumán']},
  NZL:{label:'Regions',list:['Northland','Auckland','Waikato','Bay of Plenty','Gisborne','Hawke’s Bay','Taranaki','Manawatū-Whanganui','Wellington','Tasman','Nelson','Marlborough','West Coast','Canterbury','Otago','Southland']},
  IND:{label:'States',list:['Andhra Pradesh','Assam','Bihar','Goa','Gujarat','Himachal Pradesh','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Odisha','Punjab','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','Uttarakhand','West Bengal','Delhi','Jammu and Kashmir','Ladakh']}
};
// All 63 US National Parks (tick-off only)
window.US_NP = ['Acadia','American Samoa','Arches','Badlands','Big Bend','Biscayne','Black Canyon of the Gunnison','Bryce Canyon','Canyonlands','Capitol Reef','Carlsbad Caverns','Channel Islands','Congaree','Crater Lake','Cuyahoga Valley','Death Valley','Denali','Dry Tortugas','Everglades','Gates of the Arctic','Gateway Arch','Glacier','Glacier Bay','Grand Canyon','Grand Teton','Great Basin','Great Sand Dunes','Great Smoky Mountains','Guadalupe Mountains','Haleakalā','Hawaiʻi Volcanoes','Hot Springs','Indiana Dunes','Isle Royale','Joshua Tree','Katmai','Kenai Fjords','Kings Canyon','Kobuk Valley','Lake Clark','Lassen Volcanic','Mammoth Cave','Mesa Verde','Mount Rainier','New River Gorge','North Cascades','Olympic','Petrified Forest','Pinnacles','Redwood','Rocky Mountain','Saguaro','Sequoia','Shenandoah','Theodore Roosevelt','Virgin Islands','Voyageurs','White Sands','Wind Cave','Wrangell–St. Elias','Yellowstone','Yosemite','Zion'];
