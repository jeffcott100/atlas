// Official national park registries for non-US countries (tick-off list per country, counts toward park milestones; not scored).
// Each list follows the country's official registry; source cited per country. US parks live in data.js (US_NP).
window.NAT_PARKS = {
  // Source: Ministero dell'Ambiente e della Sicurezza Energetica, Elenco Ufficiale Aree Protette (EUAP) – parchi nazionali (mase.gov.it)
  ITA:{label:'Parchi nazionali', list:['Abruzzo, Lazio e Molise','Alta Murgia','Appennino Lucano','Appennino Tosco-Emiliano','Arcipelago di La Maddalena','Arcipelago Toscano','Asinara','Aspromonte','Cilento, Vallo di Diano e Alburni','Cinque Terre','Circeo','Dolomiti Bellunesi','Foreste Casentinesi','Gargano','Gennargentu','Gran Paradiso','Gran Sasso e Monti della Laga','Isola di Pantelleria','Majella','Monti Sibillini','Pollino','Sila','Stelvio','Val Grande','Vesuvio']},
  // Source: Parcs nationaux de France (parcsnationaux.fr) – the 11 parcs nationaux
  FRA:{label:'Parcs nationaux', list:['Vanoise','Port-Cros','Pyrénées','Cévennes','Écrins','Mercantour','Guadeloupe','Guyane','La Réunion','Calanques','Forêts']},
  // Source: Red de Parques Nacionales, MITECO (miteco.gob.es/es/red-parques-nacionales)
  ESP:{label:'Parques nacionales', list:['Picos de Europa','Ordesa y Monte Perdido','Teide','Caldera de Taburiente','Aigüestortes i Estany de Sant Maurici','Doñana','Tablas de Daimiel','Timanfaya','Garajonay','Archipiélago de Cabrera','Cabañeros','Sierra Nevada','Islas Atlánticas de Galicia','Monfragüe','Sierra de Guadarrama','Sierra de las Nieves']},
  // Source: ICNF, Rede Nacional de Áreas Protegidas (icnf.pt) – Portugal's single parque nacional
  PRT:{label:'Parque nacional', list:['Peneda-Gerês']},
  // Source: National Parks UK (nationalparks.uk) – the 15 UK national parks
  GBR:{label:'National parks', list:['Brecon Beacons (Bannau Brycheiniog)','Broads','Cairngorms','Dartmoor','Exmoor','Lake District','Loch Lomond & The Trossachs','New Forest','Northumberland','North York Moors','Peak District','Pembrokeshire Coast','South Downs','Snowdonia (Eryri)','Yorkshire Dales']},
  // Source: Bundesamt für Naturschutz / Nationale Naturlandschaften (nationale-naturlandschaften.de) – 16 Nationalparks
  DEU:{label:'Nationalparks', list:['Bayerischer Wald','Berchtesgaden','Schleswig-Holsteinisches Wattenmeer','Niedersächsisches Wattenmeer','Hamburgisches Wattenmeer','Jasmund','Vorpommersche Boddenlandschaft','Müritz','Unteres Odertal','Harz','Sächsische Schweiz','Hainich','Eifel','Kellerwald-Edersee','Hunsrück-Hochwald','Schwarzwald']},
  // Source: Nationale Parken NL (nationaleparken.nl) – the 21 Dutch national parks
  NLD:{label:'Nationale parken', list:['Alde Feanen','De Biesbosch','De Groote Peel','De Hoge Veluwe','De Loonse en Drunense Duinen','De Maasduinen','De Meinweg','Drents-Friese Wold','Drentsche Aa','Dwingelderveld','Duinen van Texel','Hollandse Duinen','Lauwersmeer','NP Nieuw Land','Oosterschelde','Sallandse Heuvelrug','Schiermonnikoog','Utrechtse Heuvelrug','Veluwezoom','Weerribben-Wieden','Zuid-Kennemerland']},
  // Source: Schweizerischer Nationalpark (nationalpark.ch) – Switzerland's only national park
  CHE:{label:'National park', list:['Swiss National Park']},
  // Source: Miljødirektoratet / Norges nasjonalparker (norgesnasjonalparker.no) – mainland nasjonalparker
  NOR:{label:'Nasjonalparker', list:['Ånderdalen','Blåfjella–Skjækerfjella','Børgefjell','Breheimen','Dovre','Dovrefjell–Sunndalsfjella','Færder','Femundsmarka','Folgefonna','Forollhogna','Fulufjellet','Gutulia','Hallingskarvet','Hardangervidda','Jomfruland','Jostedalsbreen','Jotunheimen','Junkerdal','Láhko','Langsua','Lierne','Lofotodden','Lomsdal–Visten','Møysalen','Øvre Anárjohka','Øvre Dividal','Øvre Pasvik','Raet','Rago','Reinheimen','Reisa','Rohkunborri','Rondane','Saltfjellet–Svartisen','Seiland','Sjunkhatten','Skarvan og Roltdalen','Stabbursdalen','Sølen','Varangerhalvøya','Ytre Hvaler']}, // partial: 41 of the mainland parks
  // Source: Umhverfisstofnun / Vatnajökulsþjóðgarður & Þingvellir (ust.is) – Iceland's 3 national parks
  ISL:{label:'Þjóðgarðar', list:['Vatnajökull','Þingvellir','Snæfellsjökull']},
  // Source: Parks Canada (parks.canada.ca/pn-np) – national parks and park reserves
  CAN:{label:'National parks', list:['Aulavik','Auyuittuq','Banff','Bruce Peninsula','Cape Breton Highlands','Elk Island','Forillon','Fundy','Georgian Bay Islands','Glacier','Grasslands','Gros Morne','Gulf Islands','Gwaii Haanas','Ivvavik','Jasper','Kejimkujik','Kluane','Kootenay','Kouchibouguac','La Mauricie','Mingan Archipelago','Mount Revelstoke','Nááts’ihch’oh','Nahanni','Pacific Rim','Point Pelee','Prince Albert','Prince Edward Island','Pukaskwa','Qausuittuq','Quttinirpaaq','Riding Mountain','Rouge','Sable Island','Sirmilik','Terra Nova','Thaidene Nëné','Thousand Islands','Torngat Mountains','Tuktut Nogait','Ukkusiksalik','Vuntut','Wapusk','Waterton Lakes','Wood Buffalo','Yoho','Akami-Uapishkᵁ-KakKasuak-Mealy Mountains']},
  // Source: Department of Conservation (doc.govt.nz/parks-and-recreation/national-parks) – 13 national parks
  NZL:{label:'National parks', list:['Abel Tasman','Aoraki/Mount Cook','Arthur’s Pass','Egmont (Te Papakura o Taranaki)','Fiordland','Kahurangi','Mount Aspiring','Nelson Lakes','Paparoa','Rakiura','Tongariro','Westland Tai Poutini','Whanganui']},
  // Source: Ministry of the Environment Japan, 国立公園 (env.go.jp/park) – 35 national parks
  JPN:{label:'National parks (国立公園)', list:['Rishiri-Rebun-Sarobetsu','Shiretoko','Akan-Mashu','Kushiro-shitsugen','Daisetsuzan','Shikotsu-Toya','Towada-Hachimantai','Sanriku Fukko','Bandai-Asahi','Nikko','Oze','Joshin’etsu Kogen','Myoko-Togakushi Renzan','Chichibu Tama Kai','Ogasawara','Fuji-Hakone-Izu','Minami Alps','Chubu Sangaku','Hakusan','Ise-Shima','Yoshino-Kumano','San’in Kaigan','Setonaikai','Daisen-Oki','Ashizuri-Uwakai','Saikai','Unzen-Amakusa','Aso-Kuju','Kirishima-Kinkowan','Yakushima','Amami Gunto','Yanbaru','Keramashoto','Iriomote-Ishigaki','Hidaka Sanmyaku-Erimo-Tokachi']},
  // Source: Korea National Park Service (knps.or.kr) – 23 national parks
  KOR:{label:'National parks', list:['Jirisan','Gyeongju','Gyeryongsan','Hallyeo Haesang','Seoraksan','Songnisan','Hallasan','Naejangsan','Gayasan','Deogyusan','Odaesan','Juwangsan','Taean Haean','Dadohae Haesang','Bukhansan','Chiaksan','Woraksan','Sobaeksan','Byeonsanbando','Wolchulsan','Mudeungsan','Taebaeksan','Palgongsan']},
  // Source: Ministry of Economy and Sustainable Development, Zaštićena područja – nacionalni parkovi (parkovihrvatske.hr)
  HRV:{label:'Nacionalni parkovi', list:['Plitvice Lakes','Paklenica','Risnjak','Mljet','Kornati','Brijuni','Krka','Northern Velebit']},
  // Source: Ministerstvo životního prostředí / AOPK ČR (aopk.gov.cz) – 4 národní parky
  CZE:{label:'Národní parky', list:['Krkonoše','Šumava','Podyjí','České Švýcarsko']},
  // Source: Nationalparks Austria (nationalparksaustria.at) – 6 Nationalparks
  AUT:{label:'Nationalparks', list:['Hohe Tauern','Neusiedler See–Seewinkel','Donau-Auen','Kalkalpen','Thayatal','Gesäuse']},
  // Source: National Parks and Wildlife Service (npws.ie/national-parks) – 6 national parks
  IRL:{label:'National parks', list:['Ballycroy (Wild Nephin)','Burren','Connemara','Glenveagh','Killarney','Wicklow Mountains']},
  // Source: Nacionalni parkovi Crne Gore (nparkovi.me) – 5 national parks
  MNE:{label:'Nacionalni parkovi', list:['Durmitor','Lovćen','Biogradska Gora','Skadar Lake','Prokletije']},
  // Source: SANParks (sanparks.org/parks) – South African National Parks
  ZAF:{label:'National parks', list:['Addo Elephant','Agulhas','Augrabies Falls','Bontebok','Camdeboo','Garden Route','Golden Gate Highlands','Kgalagadi Transfrontier','Karoo','Kruger','Mapungubwe','Marakele','Meerkat','Mokala','Mountain Zebra','Namaqua','Richtersveld (Ai-Ais/Richtersveld)','Table Mountain','Tankwa Karoo','West Coast']},
  // Source: SERNANP, Áreas Naturales Protegidas – parques nacionales (gob.pe/sernanp)
  PER:{label:'Parques nacionales', list:['Cutervo','Tingo María','Manu','Huascarán','Cerros de Amotape','Río Abiseo','Yanachaga-Chemillén','Bahuaja-Sonene','Cordillera Azul','Otishi','Alto Purús','Ichigkat Muja–Cordillera del Cóndor','Güeppí-Sekime','Sierra del Divisor','Yaguas']},
  // Source: National Forestry and Grassland Administration, first official national parks (2021) (forestry.gov.cn)
  CHN:{label:'National parks', list:['Sanjiangyuan','Giant Panda','Northeast China Tiger and Leopard','Hainan Tropical Rainforest','Wuyishan']},
};
