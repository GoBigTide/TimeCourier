const EVENTS = [{"id": "creation", "title": "Creation and the Fall", "yearStart": -4000, "yearEnd": -4000, "year": -4000, "yearLabel": "Beginning", "region": "global", "era": "Ancient", "kind": "turning", "clue": "The timeline opens with the making of the world—and a tragic turn in a garden.", "what": "God creates the heavens, the earth, and all living things, culminating in human beings made in His image; sin enters through the Fall.", "why": "The beginning of the world and of the biblical timeline."}, {"id": "writing", "title": "Invention of Writing", "yearStart": -3500, "yearEnd": -3000, "year": -3250, "yearLabel": "c. 3500–3000 BC", "region": "near_east", "era": "Ancient", "kind": "tech", "clue": "Marks on clay begin to record language.", "what": "Writing systems emerge (cuneiform, hieroglyphs), beginning recorded history.", "why": "Allows laws, literature, and memory beyond a single lifetime."}, {"id": "sumer", "title": "Mesopotamia and Sumer", "yearStart": -3500, "yearEnd": -1800, "year": -2650, "yearLabel": "c. 3500–1800 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "Between two rivers, cities rise with writing on clay and early kings.", "what": "Sumerian city-states develop cuneiform, cities, and early law.", "why": "A cradle of civilization—writing and urban life take root."}, {"id": "egypt", "title": "Egyptians", "yearStart": -3100, "yearEnd": -1070, "year": -2085, "yearLabel": "c. 3100–1070 BC", "region": "africa", "era": "Ancient", "kind": "people", "clue": "A long river kingdom of pharaohs, pyramids, and preparation for the afterlife.", "what": "Egypt unites along the Nile and builds a culture lasting millennia.", "why": "One of the longest-lasting ancient civilizations."}, {"id": "indus", "title": "Indus River Valley Civilization", "yearStart": -3000, "yearEnd": -1750, "year": -2375, "yearLabel": "c. 3000–1750 BC", "region": "asia", "era": "Ancient", "kind": "people", "clue": "In South Asia, planned cities rise along a great river—then fade for ages.", "what": "Harappan cities show advanced planning, drains, and trade.", "why": "Civilization was not only in Egypt and Mesopotamia."}, {"id": "flood-babel", "title": "The Flood and the Tower of Babel", "yearStart": -2400, "yearEnd": -2200, "year": -2300, "yearLabel": "Early biblical history", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "Judgment by water, then a tower and confused languages as people scatter.", "what": "God judges the world by a flood, preserving Noah’s family in the ark. Later, at Babel, languages are confused and peoples scatter.", "why": "Judgment, mercy, and the spreading of nations after the Flood."}, {"id": "minoans", "title": "Minoans and Mycenaeans", "yearStart": -2000, "yearEnd": -1200, "year": -1600, "yearLabel": "c. 2000–1200 BC", "region": "europe", "era": "Ancient", "kind": "people", "clue": "Palace builders on Crete and mainland Greece before classical Greece.", "what": "Minoans and Mycenaeans build palaces and early Greek culture.", "why": "Forerunners of later Greek civilization."}, {"id": "patriarchs", "title": "Patriarchs of Israel", "yearStart": -2000, "yearEnd": -1800, "year": -1900, "yearLabel": "c. 2000–1800 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "Abraham, Isaac, and Jacob—promises, journeys, and a family that becomes a nation.", "what": "Abraham, Isaac, and Jacob receive God’s promises and sojourn in Canaan and Egypt. From this family God forms the nation of Israel.", "why": "Foundation of Israel’s covenant story."}, {"id": "kush", "title": "Kingdom of Kush", "yearStart": -2000, "yearEnd": 350, "year": -825, "yearLabel": "c. 2000 BC–AD 350", "region": "africa", "era": "Ancient", "kind": "people", "clue": "South of Egypt, a Nubian kingdom rules, trades, and sometimes conquers northward.", "what": "Kush in Nubia trades with and sometimes rules Egypt; later Meroë is a major African center.", "why": "Shows Africa’s deep role in ancient power politics."}, {"id": "babylonians", "title": "Babylonians", "yearStart": -1800, "yearEnd": -539, "year": -1170, "yearLabel": "c. 1800–539 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "Home of famous law codes and the empire that carries Judah into exile.", "what": "Babylon rises more than once—law, learning, and the conquest of Jerusalem.", "why": "Central to ancient law and the biblical exile."}, {"id": "hittites", "title": "Hittites and Canaanites", "yearStart": -1700, "yearEnd": -1200, "year": -1450, "yearLabel": "c. 2000–1200 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "Powerful peoples of Anatolia and Canaan whom Israel later meets in the land.", "what": "Hittites build an Anatolian empire; Canaanite cultures fill the Levant.", "why": "Key neighbors in the biblical and Near Eastern story."}, {"id": "shang", "title": "China’s Shang Dynasty", "yearStart": -1600, "yearEnd": -1046, "year": -1323, "yearLabel": "c. 1600–1046 BC", "region": "asia", "era": "Ancient", "kind": "people", "clue": "In East Asia, a dynasty writes on oracle bones and casts ritual bronze.", "what": "The Shang rule early China with writing, bronze, and royal ritual.", "why": "A foundation of Chinese civilization."}, {"id": "exodus", "title": "Israelite Exodus and Desert Wandering", "yearStart": -1446, "yearEnd": -1400, "year": -1423, "yearLabel": "c. 1446 BC", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "Slaves leave a river empire, cross water, and learn covenant life in the wilderness.", "what": "Moses leads Israel out of slavery in Egypt. The Passover, the crossing of the sea, and the covenant at Sinai follow, then years of wilderness wandering.", "why": "Israel’s great rescue and the giving of the law."}, {"id": "conquest", "title": "Israelite Conquest and Judges", "yearStart": -1400, "yearEnd": -1050, "year": -1225, "yearLabel": "c. 1406–1050 BC", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "After the wilderness, a people enter the land—then cycle through judges.", "what": "Under Joshua, Israel enters and takes the land of Canaan. In the generations that follow, judges rise to deliver the people in times of crisis.", "why": "Bridge between Moses and the age of kings."}, {"id": "phoenicians", "title": "Phoenicians and the Alphabet", "yearStart": -1200, "yearEnd": -500, "year": -850, "yearLabel": "c. 1200–500 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "Sea traders spread a simple alphabet that others will adapt.", "what": "Phoenician merchants carry goods and an alphabet across the Mediterranean.", "why": "Their script influences Greek and later alphabets."}, {"id": "greek-dark", "title": "Greek Dark Ages", "yearStart": -1100, "yearEnd": -800, "year": -950, "yearLabel": "c. 1100–800 BC", "region": "europe", "era": "Ancient", "kind": "turning", "clue": "After palace civilizations fall, Greece enters centuries of quieter struggle.", "what": "Literacy and palace culture decline before later Greek recovery.", "why": "The trough before the rise of classical Greece."}, {"id": "united-kingdom", "title": "Israel’s United Kingdom", "yearStart": -1050, "yearEnd": -931, "year": -991, "yearLabel": "c. 1050–931 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "Saul, David, and Solomon rule one kingdom from Jerusalem.", "what": "The united monarchy peaks under David and Solomon, including the first Temple.", "why": "High point of ancient Israel’s political life."}, {"id": "israel-divides", "title": "Israel Divides into Two Kingdoms", "yearStart": -931, "yearEnd": -931, "year": -931, "yearLabel": "c. 931 BC", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "After Solomon, the north breaks away—two kingdoms where there was one.", "what": "The kingdom splits into Israel (north) and Judah (south).", "why": "Frames the rest of Old Testament political history."}, {"id": "assyrians", "title": "Assyrians", "yearStart": -900, "yearEnd": -612, "year": -756, "yearLabel": "c. 1900–612 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "A feared Mesopotamian empire of iron, sieges, and mass deportations.", "what": "Assyria dominates with military might and relocates conquered peoples.", "why": "Destroys northern Israel and reshapes the Near East."}, {"id": "carthage", "title": "Carthage", "yearStart": -814, "yearEnd": -146, "year": -480, "yearLabel": "c. 814–146 BC", "region": "africa", "era": "Ancient", "kind": "people", "clue": "A Phoenician colony becomes Rome’s great western rival.", "what": "Carthage dominates western Mediterranean trade until destroyed after the Punic Wars.", "why": "Explains why Rome fought so hard for the sea."}, {"id": "homer", "title": "Homer and Hesiod", "yearStart": -800, "yearEnd": -700, "year": -750, "yearLabel": "c. 800–700 BC", "region": "europe", "era": "Ancient", "kind": "people", "clue": "Poets sing of gods, heroes, and the moral order of early Greece.", "what": "Homeric epics and Hesiod’s poems shape Greek education and myth.", "why": "Foundation texts of Greek literature."}, {"id": "rome-founded", "title": "Rome Founded by Romulus and Remus", "yearStart": -753, "yearEnd": -753, "year": -753, "yearLabel": "753 BC", "region": "europe", "era": "Ancient", "kind": "people", "clue": "Legend says twins and a wolf stand at the birth of a city on seven hills.", "what": "According to Roman tradition, Romulus founds the city of Rome on the Palatine in 753 BC.", "why": "The traditional founding date of the city that will dominate the Mediterranean."}, {"id": "israel-falls", "title": "Israel Falls to Assyria", "yearStart": -722, "yearEnd": -722, "year": -722, "yearLabel": "722 BC", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "The northern kingdom is crushed; many are led away.", "what": "Assyria conquers Samaria and deports Israelites.", "why": "End of the northern kingdom."}, {"id": "judah-falls", "title": "Judah Falls to Babylon; Temple Destroyed", "yearStart": -586, "yearEnd": -586, "year": -586, "yearLabel": "586 BC", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "Jerusalem falls; the Temple burns; exile begins.", "what": "Babylon destroys Jerusalem and the Temple and exiles many from Judah.", "why": "Defining catastrophe and turning point for the Jewish people."}, {"id": "babylonian-exile", "title": "Babylonian Exile", "yearStart": -586, "yearEnd": -538, "year": -562, "yearLabel": "586–538 BC", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "Judah’s people live in exile until a new empire lets them go home.", "what": "After Jerusalem’s fall, many Judeans live in Babylon until Persia allows return.", "why": "Transforms Jewish life, Scripture, and hope."}, {"id": "laozi-confucius-buddha", "title": "Lao-Tzu, Confucius, and Buddha", "yearStart": -550, "yearEnd": -450, "year": -500, "yearLabel": "c. 6th–5th c. BC", "region": "asia", "era": "Ancient", "kind": "people", "clue": "In the same broad age, teachers in China and India reshape how people seek wisdom.", "what": "Confucius and Laozi shape Chinese thought; the Buddha teaches in India.", "why": "Major non-Western wisdom traditions take classic form—roughly concurrent with late Judah and early Greece."}, {"id": "achaemenid", "title": "Achaemenid Persian Empire", "yearStart": -550, "yearEnd": -330, "year": -440, "yearLabel": "c. 550–330 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "From Cyrus to Darius, a vast empire links the Indus to the Mediterranean.", "what": "The Achaemenid Persians build the ancient world’s greatest empire before Alexander. Persia also frames much of the later Old Testament story.", "why": "Essential for Greece, Israel’s return, and Alexander."}, {"id": "persia-return", "title": "Babylon Falls to Persia; Jews Return", "yearStart": -539, "yearEnd": -516, "year": -528, "yearLabel": "539–516 BC", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "A new empire takes Babylon; exiles may go home and rebuild.", "what": "Cyrus of Persia conquers Babylon; Jews return and rebuild the Temple.", "why": "Ends the Babylonian exile."}, {"id": "roman-republic", "title": "Roman Republic", "yearStart": -509, "yearEnd": -27, "year": -268, "yearLabel": "c. 509–27 BC", "region": "europe", "era": "Classical", "kind": "people", "clue": "Romans expel kings and build a republic of senate, assemblies, and struggle.", "what": "The Republic expands through Italy and beyond before giving way to empire.", "why": "Model and warning for later republics."}, {"id": "golden-greece", "title": "Golden Age of Greece", "yearStart": -500, "yearEnd": -400, "year": -450, "yearLabel": "c. 500–400 BC", "region": "europe", "era": "Classical", "kind": "people", "clue": "Athens shines with drama, democracy experiments, and philosophers.", "what": "Classical Greece produces art, philosophy, and political ideas still studied today.", "why": "Fountainhead of Western thought."}, {"id": "peloponnesian", "title": "Peloponnesian Wars", "yearStart": -431, "yearEnd": -404, "year": -418, "yearLabel": "431–404 BC", "region": "europe", "era": "Classical", "kind": "turning", "clue": "Greek city-states tear at each other; Athens and Sparta lead opposing leagues.", "what": "Long wars weaken Greece and end Athenian supremacy.", "why": "Shows the cost of Greek disunity."}, {"id": "alexander", "title": "Persia Falls to Alexander the Great", "yearStart": -336, "yearEnd": -323, "year": -330, "yearLabel": "336–323 BC (Gaugamela 331)", "region": "near_east", "era": "Classical", "kind": "turning", "clue": "A young Macedonian king topples Persia and carries Greek culture east.", "what": "Alexander conquers Persia (Gaugamela 331; collapse soon after) and spreads Hellenistic culture.", "why": "Links East and West in a Greek-speaking world."}, {"id": "mauryan", "title": "India’s Mauryan Empire", "yearStart": -321, "yearEnd": -185, "year": -253, "yearLabel": "c. 321–185 BC", "region": "asia", "era": "Classical", "kind": "people", "clue": "In India an empire unites vast lands; one king turns toward Buddhist ideals.", "what": "The Mauryan Empire peaks under Ashoka after bloody conquest.", "why": "Early example of large-scale Indian imperial rule."}, {"id": "mayans", "title": "Mayans of Mesoamerica", "yearStart": -300, "yearEnd": 900, "year": 300, "yearLabel": "c. 300 BC–AD 900", "region": "americas", "era": "Classical", "kind": "people", "clue": "In Mesoamerica, cities raise temples and track the heavens with precision.", "what": "Maya civilization builds cities, writing, and advanced calendars.", "why": "A major classical civilization of the Americas—overlapping Rome in time."}, {"id": "punic", "title": "Punic Wars", "yearStart": -264, "yearEnd": -146, "year": -205, "yearLabel": "264–146 BC", "region": "europe", "era": "Classical", "kind": "turning", "clue": "Rome and Carthage fight three wars for the western Mediterranean.", "what": "Rome destroys Carthage and rules the western sea.", "why": "Clears the path for Rome’s empire."}, {"id": "rome-greece", "title": "Rome Conquers Greece", "yearStart": -146, "yearEnd": -146, "year": -146, "yearLabel": "146 BC", "region": "europe", "era": "Classical", "kind": "turning", "clue": "The republic that beat Carthage also masters the Greek world.", "what": "Rome absorbs Greece; Greek culture deeply influences Rome.", "why": "Greece conquered, yet culturally conquers Rome."}, {"id": "caesar", "title": "Julius Caesar", "yearStart": -49, "yearEnd": -44, "year": -47, "yearLabel": "100–44 BC", "region": "europe", "era": "Classical", "kind": "people", "clue": "A general crosses a small river, wins civil war, and dies on the Ides of March.", "what": "Caesar ends the Republic in practice; his assassination shocks Rome.", "why": "Pivot from republic toward empire."}, {"id": "augustus", "title": "Caesar Augustus and the Pax Romana", "yearStart": -27, "yearEnd": 180, "year": 76, "yearLabel": "27 BC–AD 180", "region": "europe", "era": "Classical", "kind": "people", "clue": "The first emperor brings a long peace in which a child will be born in Bethlehem.", "what": "Augustus founds the principate; the Pax Romana stabilizes the Mediterranean.", "why": "Political stage for the New Testament era."}, {"id": "jesus", "title": "Jesus the Messiah", "yearStart": -4, "yearEnd": 33, "year": 14, "yearLabel": "c. 4 BC–AD 30", "region": "near_east", "era": "Classical", "kind": "turning", "clue": "In Roman Judea, a teacher heals, proclaims the kingdom, dies on a cross, and rises.", "what": "Jesus is crucified under Pilate; Christians proclaim His resurrection.", "why": "Center of Christian faith; hinge of the Western calendar."}, {"id": "pentecost", "title": "Pentecost and the Early Church", "yearStart": 30, "yearEnd": 66, "year": 48, "yearLabel": "AD 30–66", "region": "near_east", "era": "Classical", "kind": "turning", "clue": "Wind and fire in Jerusalem; the apostles preach and the Church is born publicly.", "what": "At Pentecost the Spirit comes; the gospel begins to spread.", "why": "Beginning of the Church’s mission."}, {"id": "persecution", "title": "Persecution Spreads the Gospel", "yearStart": 64, "yearEnd": 313, "year": 188, "yearLabel": "AD 64–313", "region": "europe", "era": "Classical", "kind": "turning", "clue": "Empire and mobs pressure a new faith—and it still spreads.", "what": "Christians face waves of pressure. The Edict of Milan (313) grants toleration, though hardship did not vanish everywhere overnight.", "why": "The Church grows under pressure."}, {"id": "temple-70", "title": "Herod’s Temple Destroyed by Titus", "yearStart": 70, "yearEnd": 70, "year": 70, "yearLabel": "AD 70", "region": "near_east", "era": "Classical", "kind": "turning", "clue": "Rome crushes a revolt; the Temple in Jerusalem falls again.", "what": "Titus destroys the Second Temple in the Jewish revolt.", "why": "Transforms Judaism after the Temple’s loss."}, {"id": "teotihuacan", "title": "Teotihuacan", "yearStart": 100, "yearEnd": 550, "year": 325, "yearLabel": "c. AD 100–550", "region": "americas", "era": "Classical", "kind": "people", "clue": "A vast city rises in central Mexico centuries before the Aztecs.", "what": "Teotihuacan becomes one of the largest cities of the ancient world.", "why": "Urban civilization in the Americas long before Columbus."}, {"id": "ghana-mali-songhai", "title": "West African Empires (Ghana, Mali, Songhai)", "yearStart": 300, "yearEnd": 1600, "year": 950, "yearLabel": "c. AD 300–1600", "region": "africa", "era": "Medieval", "kind": "people", "clue": "West African empires control gold-salt trade; Mansa Musa’s Mali awes the world.", "what": "Ghana, Mali (Timbuktu), and Songhai dominate the western Sahel.", "why": "Essential African history often missing from Europe-centered timelines."}, {"id": "constantine", "title": "Constantine Legalizes Christianity", "yearStart": 312, "yearEnd": 337, "year": 324, "yearLabel": "AD 313", "region": "europe", "era": "Classical", "kind": "people", "clue": "An emperor’s policy ends official persecution and favors the Church.", "what": "The Edict of Milan grants toleration; Constantine supports the Church.", "why": "From persecuted faith toward imperial favor."}, {"id": "nicaea", "title": "Council of Nicaea", "yearStart": 325, "yearEnd": 325, "year": 325, "yearLabel": "AD 325", "region": "near_east", "era": "Classical", "kind": "turning", "clue": "Bishops gather to confess the Son’s full divinity against a spreading dispute.", "what": "Nicaea affirms core Christian teaching in a creed still recited.", "why": "Landmark of early Christian doctrine."}, {"id": "church-fathers", "title": "Early Church Fathers (Athanasius, Ambrose, Chrysostom)", "yearStart": 325, "yearEnd": 430, "year": 377, "yearLabel": "c. AD 300–430", "region": "europe", "era": "Classical", "kind": "people", "clue": "Teachers and bishops defend the faith as the empire changes.", "what": "Athanasius, Ambrose, Chrysostom and others guide doctrine and preaching in the late Roman world.", "why": "Bridge between the apostles and the medieval church."}, {"id": "jerome", "title": "Jerome Completes the Vulgate", "yearStart": 347, "yearEnd": 420, "year": 383, "yearLabel": "c. AD 405", "region": "europe", "era": "Classical", "kind": "people", "clue": "A scholar finishes a Latin Bible that will shape the West for centuries.", "what": "Jerome’s Vulgate becomes the standard Latin Scripture of medieval Europe.", "why": "Puts the Bible at the center of Western literacy."}, {"id": "augustine", "title": "Augustine of Hippo", "yearStart": 354, "yearEnd": 430, "year": 392, "yearLabel": "AD 354–430", "region": "africa", "era": "Classical", "kind": "people", "clue": "A North African bishop writes of the City of God as the old empire trembles.", "what": "Augustine becomes a leading theologian of the Latin Church.", "why": "Shapes medieval Christian thought."}, {"id": "chalcedon", "title": "Council of Chalcedon", "yearStart": 451, "yearEnd": 451, "year": 451, "yearLabel": "AD 451", "region": "near_east", "era": "Classical", "kind": "turning", "clue": "Bishops define how Christ is both fully God and fully man.", "what": "Chalcedon becomes a landmark of orthodox Christology.", "why": "Shapes Christian doctrine and later divisions."}, {"id": "fall-rome", "title": "Western Roman Empire Falls", "yearStart": 476, "yearEnd": 476, "year": 476, "yearLabel": "AD 476", "region": "europe", "era": "Classical", "kind": "turning", "clue": "The last emperor in the West is deposed; western imperial rule ends.", "what": "Odoacer deposes the last Western emperor. The Eastern Roman (Byzantine) Empire continues until 1453.", "why": "Bookmark between ancient and medieval worlds in the West."}, {"id": "justinian", "title": "Emperor Justinian", "yearStart": 527, "yearEnd": 565, "year": 546, "yearLabel": "AD 527–565", "region": "near_east", "era": "Medieval", "kind": "people", "clue": "An eastern emperor codifies Roman law and builds Hagia Sophia.", "what": "Justinian’s law code and building program define early Byzantium.", "why": "Preserves Roman law for later Europe."}, {"id": "benedict", "title": "Benedict and Monasticism", "yearStart": 529, "yearEnd": 540, "year": 534, "yearLabel": "c. AD 530", "region": "europe", "era": "Medieval", "kind": "people", "clue": "A rule for monks shapes prayer, work, and learning in the West.", "what": "Benedict’s Rule becomes the template for Western monastic life.", "why": "Monasteries preserve faith and learning after Rome’s fall."}, {"id": "islam", "title": "Muhammad and the Rise of Islam", "yearStart": 610, "yearEnd": 632, "year": 621, "yearLabel": "c. AD 610–632", "region": "near_east", "era": "Medieval", "kind": "turning", "clue": "In Arabia a new faith begins and soon spans continents.", "what": "Muhammad proclaims Islam; caliphates expand rapidly after his death.", "why": "Major world civilization of the medieval era."}, {"id": "tang", "title": "China’s Tang Dynasty", "yearStart": 618, "yearEnd": 907, "year": 762, "yearLabel": "AD 618–907", "region": "asia", "era": "Medieval", "kind": "people", "clue": "A golden age of Chinese poetry, trade, and cosmopolitan capital cities.", "what": "The Tang dynasty oversees flourishing culture and Silk Road exchange.", "why": "High point of medieval Chinese civilization—overlapping early Islam and Charlemagne’s ancestors."}, {"id": "islamic-golden", "title": "Islamic Golden Age", "yearStart": 750, "yearEnd": 1250, "year": 1000, "yearLabel": "c. AD 750–1250", "region": "near_east", "era": "Medieval", "kind": "tech", "clue": "In cities like Baghdad, scholars advance math, medicine, astronomy, and philosophy.", "what": "Muslim civilizations preserve and expand classical learning across a vast region.", "why": "One of the great intellectual flowerings of the Middle Ages."}, {"id": "charlemagne", "title": "Charlemagne Crowned Emperor", "yearStart": 768, "yearEnd": 814, "year": 791, "yearLabel": "AD 800", "region": "europe", "era": "Medieval", "kind": "people", "clue": "A Frankish king is crowned emperor in Rome on Christmas Day.", "what": "Charlemagne unites much of western Europe and promotes learning.", "why": "Model of medieval Christian empire in the West."}, {"id": "vikings", "title": "Vikings Raid and Trade", "yearStart": 793, "yearEnd": 1066, "year": 929, "yearLabel": "c. AD 793–1066", "region": "europe", "era": "Medieval", "kind": "people", "clue": "Longships bring traders and raiders from the north to many shores.", "what": "Norse expansion reaches Britain, France, Russia, and beyond.", "why": "Reshapes Europe through fear, settlement, and trade."}, {"id": "khmer", "title": "Khmer Empire and Angkor", "yearStart": 802, "yearEnd": 1431, "year": 1116, "yearLabel": "c. AD 802–1431", "region": "asia", "era": "Medieval", "kind": "people", "clue": "In Southeast Asia a kingdom builds one of the world’s great temple cities.", "what": "The Khmer Empire centers on Angkor with extraordinary architecture.", "why": "Major civilization of medieval Southeast Asia."}, {"id": "song-china", "title": "Song Dynasty China", "yearStart": 960, "yearEnd": 1279, "year": 1119, "yearLabel": "AD 960–1279", "region": "asia", "era": "Medieval", "kind": "people", "clue": "China sees booming trade, cities, technology, and culture.", "what": "Song China: economic revolution, printing, gunpowder weapons, refined arts.", "why": "High point of medieval Chinese civilization."}, {"id": "norse-america", "title": "Norse Explorers Reach North America", "yearStart": 1000, "yearEnd": 1000, "year": 1000, "yearLabel": "c. AD 1000", "region": "americas", "era": "Medieval", "kind": "turning", "clue": "Long before Columbus, northern sailors reach a western land.", "what": "Norse explorers establish short-lived presence in Newfoundland (Vinland).", "why": "Earliest known European contact with North America."}, {"id": "schism", "title": "East-West Schism", "yearStart": 1054, "yearEnd": 1054, "year": 1054, "yearLabel": "AD 1054", "region": "europe", "era": "Medieval", "kind": "turning", "clue": "Christendom divides between Latin West and Greek East.", "what": "Mutual excommunications formalize a long-building split.", "why": "Shapes Orthodox and Catholic paths still today."}, {"id": "hastings", "title": "Battle of Hastings", "yearStart": 1066, "yearEnd": 1066, "year": 1066, "yearLabel": "AD 1066", "region": "europe", "era": "Medieval", "kind": "turning", "clue": "Normans cross the Channel; an English king falls; a new dynasty rules.", "what": "William of Normandy conquers England.", "why": "Transforms English language, law, and aristocracy."}, {"id": "crusades", "title": "The Crusades", "yearStart": 1095, "yearEnd": 1291, "year": 1193, "yearLabel": "AD 1095–1291", "region": "near_east", "era": "Medieval", "kind": "turning", "clue": "Western armies march toward the Holy Land in a series of religious wars.", "what": "Crusaders fight for Jerusalem and other territories with costly results.", "why": "Shapes relations among Christians, Muslims, and Jews."}, {"id": "great-zimbabwe", "title": "Great Zimbabwe", "yearStart": 1100, "yearEnd": 1450, "year": 1275, "yearLabel": "c. AD 1100–1450", "region": "africa", "era": "Medieval", "kind": "people", "clue": "Stone cities rise in southern Africa linked to Indian Ocean trade.", "what": "Great Zimbabwe is a major political and trading center.", "why": "Sophisticated states in southern Africa before modern times."}, {"id": "genghis", "title": "Genghis Khan", "yearStart": 1206, "yearEnd": 1227, "year": 1216, "yearLabel": "AD 1206", "region": "asia", "era": "Medieval", "kind": "people", "clue": "A warlord unites Mongol tribes and begins world-shaking conquest.", "what": "Genghis Khan founds the Mongol Empire.", "why": "Start of history’s largest contiguous land empire."}, {"id": "mongol-empire", "title": "Mongol Empire and Its Impact", "yearStart": 1206, "yearEnd": 1368, "year": 1287, "yearLabel": "AD 1206–c. 1368", "region": "asia", "era": "Medieval", "kind": "turning", "clue": "From Korea toward Europe, conquest links Eurasia in violence and trade.", "what": "Mongol Empire and successor khanates reshape the Silk Road. 1368 = fall of Yuan in China; other khanates continue.", "why": "Largest contiguous land empire—forces a Eurasian view of the Middle Ages."}, {"id": "magna-carta", "title": "Magna Carta", "yearStart": 1215, "yearEnd": 1215, "year": 1215, "yearLabel": "AD 1215", "region": "europe", "era": "Medieval", "kind": "turning", "clue": "English barons force a king to seal a charter binding him under law.", "what": "King John accepts limits on royal power.", "why": "Landmark for rule of law and limited government."}, {"id": "ottoman-empire", "title": "Ottoman Empire", "yearStart": 1299, "yearEnd": 1922, "year": 1610, "yearLabel": "AD 1299–1922", "region": "near_east", "era": "Medieval", "kind": "people", "clue": "A Turkish empire rises, takes Constantinople, and lasts into the twentieth century.", "what": "Ottomans conquer Byzantium (1453) and rule until 1922—not ending in 1453.", "why": "Major power bridging medieval and modern Middle East and Europe."}, {"id": "hundred-years", "title": "Hundred Years’ War", "yearStart": 1337, "yearEnd": 1453, "year": 1395, "yearLabel": "AD 1337–1453", "region": "europe", "era": "Medieval", "kind": "turning", "clue": "England and France fight a long struggle of crowns, longbows, and Joan of Arc.", "what": "Intermittent war reshapes both kingdoms and ends with French recovery.", "why": "Forges sharper national identities in England and France."}, {"id": "plague", "title": "Black Death", "yearStart": 1347, "yearEnd": 1351, "year": 1349, "yearLabel": "AD 1347–1351", "region": "europe", "era": "Medieval", "kind": "turning", "clue": "A terrible plague kills a huge share of Europe’s people.", "what": "Bubonic plague devastates Eurasia and shakes society.", "why": "Demographic turning point of the late Middle Ages."}, {"id": "aztec", "title": "Aztec Empire", "yearStart": 1428, "yearEnd": 1521, "year": 1474, "yearLabel": "c. AD 1428–1521", "region": "americas", "era": "Renaissance", "kind": "people", "clue": "A powerful Mesoamerican empire meets Spanish conquistadors.", "what": "The Aztec Empire centers on Tenochtitlan until Spanish conquest.", "why": "Essential for understanding the conquest of Mexico."}, {"id": "inca", "title": "Inca Empire", "yearStart": 1438, "yearEnd": 1533, "year": 1485, "yearLabel": "c. AD 1438–1533", "region": "americas", "era": "Renaissance", "kind": "people", "clue": "In the Andes, a vast empire runs on roads, storehouses, and labor.", "what": "Largest empire in the pre-Columbian Americas before Spanish conquest.", "why": "Counterpart to Aztec power in South America."}, {"id": "printing", "title": "Invention of the Printing Press", "yearStart": 1450, "yearEnd": 1460, "year": 1455, "yearLabel": "c. AD 1450s", "region": "europe", "era": "Renaissance", "kind": "tech", "clue": "Movable type multiplies books; ideas race ahead of horseback couriers.", "what": "Gutenberg’s press makes print common in Europe.", "why": "Accelerates learning, Reformation, and science."}, {"id": "fall-constantinople", "title": "Fall of Constantinople", "yearStart": 1453, "yearEnd": 1453, "year": 1453, "yearLabel": "AD 1453", "region": "near_east", "era": "Medieval", "kind": "turning", "clue": "The last seat of Roman imperial tradition in the East falls to the Ottomans.", "what": "Mehmed II captures Constantinople; Byzantine rule ends.", "why": "End of the medieval Roman East; rise of Ottoman power."}, {"id": "columbus", "title": "Columbus Reaches the Americas", "yearStart": 1492, "yearEnd": 1492, "year": 1492, "yearLabel": "AD 1492", "region": "americas", "era": "Exploration", "kind": "turning", "clue": "Ships cross the Atlantic under a Spanish flag and meet a world new to Europe.", "what": "Columbus reaches the Caribbean, opening lasting hemispheric contact.", "why": "Begins a global age of exchange and conquest."}, {"id": "columbian-exchange", "title": "Colonization of the Americas & Columbian Exchange", "yearStart": 1492, "yearEnd": 1700, "year": 1596, "yearLabel": "c. AD 1492–1700", "region": "americas", "era": "Exploration", "kind": "turning", "clue": "Empires, settlers, diseases, crops, and peoples transform both hemispheres.", "what": "Spanish, Portuguese, then British and French colonize; the Columbian Exchange reshapes the world.", "why": "Larger story than a single voyage."}, {"id": "atlantic-slave-trade", "title": "Transatlantic Slave Trade", "yearStart": 1500, "yearEnd": 1867, "year": 1683, "yearLabel": "c. AD 1500–1867", "region": "africa", "era": "Exploration", "kind": "turning", "clue": "Millions of Africans are forced across the ocean into slavery.", "what": "The Atlantic slave trade becomes a central, brutal system of the early modern world economy.", "why": "Fundamental to understanding the modern Americas and Africa."}, {"id": "reformation", "title": "The Reformation", "yearStart": 1517, "yearEnd": 1648, "year": 1582, "yearLabel": "Beginning AD 1517", "region": "europe", "era": "Renaissance", "kind": "turning", "clue": "A monk’s theses spark debates that split Western Christianity.", "what": "Luther and other reformers challenge Rome; Protestant churches form.", "why": "Reshapes faith, politics, and culture."}, {"id": "magellan", "title": "Magellan’s Expedition Circumnavigates", "yearStart": 1519, "yearEnd": 1522, "year": 1520, "yearLabel": "AD 1519–1522", "region": "global", "era": "Exploration", "kind": "turning", "clue": "A fleet sets out west and, shattered, still proves the world can be circled by sea.", "what": "Magellan’s expedition completes the first circumnavigation (Magellan dies en route).", "why": "Confirms global scale of the oceans."}, {"id": "mughal", "title": "Mughal Empire", "yearStart": 1526, "yearEnd": 1857, "year": 1691, "yearLabel": "AD 1526–1857", "region": "asia", "era": "Exploration", "kind": "people", "clue": "In South Asia an Islamic dynasty rules a rich and diverse empire.", "what": "Mughals govern much of India; art and architecture (including the Taj Mahal) flourish.", "why": "One of the great early modern empires."}, {"id": "spanish-armada", "title": "Spanish Armada Defeated", "yearStart": 1588, "yearEnd": 1588, "year": 1588, "yearLabel": "AD 1588", "region": "europe", "era": "Exploration", "kind": "turning", "clue": "A vast fleet sails against England—and fails in storm and battle.", "what": "England defeats the Armada, a blow to Spanish sea dominance.", "why": "Boosts English power and Protestant confidence."}, {"id": "jamestown", "title": "Jamestown Founded", "yearStart": 1607, "yearEnd": 1607, "year": 1607, "yearLabel": "AD 1607", "region": "americas", "era": "Exploration", "kind": "turning", "clue": "English settlers plant a fragile colony that will survive and grow.", "what": "Jamestown becomes the first permanent English settlement in America.", "why": "Beginning of English North America."}, {"id": "galileo", "title": "Galileo and the New Astronomy", "yearStart": 1610, "yearEnd": 1633, "year": 1621, "yearLabel": "AD 1610–1633", "region": "europe", "era": "Exploration", "kind": "tech", "clue": "A telescope reveals new heavens—and a scientist collides with authority.", "what": "Galileo’s discoveries support heliocentrism; his conflict with authorities becomes a lasting symbol.", "why": "Landmark of the Scientific Revolution."}, {"id": "king-james", "title": "King James Bible Published", "yearStart": 1611, "yearEnd": 1611, "year": 1611, "yearLabel": "AD 1611", "region": "europe", "era": "Exploration", "kind": "tech", "clue": "An English translation of Scripture spreads through churches and homes.", "what": "The Authorized Version shapes English language and devotion.", "why": "Most influential English Bible translation."}, {"id": "thirty-years", "title": "Thirty Years’ War", "yearStart": 1618, "yearEnd": 1648, "year": 1633, "yearLabel": "AD 1618–1648", "region": "europe", "era": "Exploration", "kind": "turning", "clue": "A long European war mixes religion and state power until exhaustion brings a settlement.", "what": "War devastates parts of Europe; Peace of Westphalia reshapes state sovereignty.", "why": "Landmark for the modern state system."}, {"id": "mayflower", "title": "Mayflower Compact", "yearStart": 1620, "yearEnd": 1620, "year": 1620, "yearLabel": "AD 1620", "region": "americas", "era": "Exploration", "kind": "turning", "clue": "Settlers covenant to form a civil body politic.", "what": "Pilgrims and others agree to self-government at Plymouth.", "why": "Icon of American self-rule."}, {"id": "peace-westphalia", "title": "Peace of Westphalia", "yearStart": 1648, "yearEnd": 1648, "year": 1648, "yearLabel": "AD 1648", "region": "europe", "era": "Exploration", "kind": "turning", "clue": "Treaties end a long war and stress state sovereignty.", "what": "Westphalia settles the Thirty Years’ War.", "why": "Foundation myth of the modern state system."}, {"id": "enlightenment", "title": "The Enlightenment", "yearStart": 1685, "yearEnd": 1815, "year": 1750, "yearLabel": "c. AD 1685–1815", "region": "europe", "era": "Modern", "kind": "tech", "clue": "Thinkers argue for reason, rights, and new forms of government.", "what": "Enlightenment ideas influence reform, revolution, and science.", "why": "Intellectual background of modern democracy—and its critics."}, {"id": "newton", "title": "Isaac Newton’s Principia", "yearStart": 1687, "yearEnd": 1687, "year": 1687, "yearLabel": "AD 1687", "region": "europe", "era": "Modern", "kind": "tech", "clue": "A book of mathematics describes motion and gravity with new power.", "what": "Newton’s Principia frames classical physics.", "why": "Cornerstone of the Scientific Revolution."}, {"id": "industrial", "title": "Industrial Revolution", "yearStart": 1760, "yearEnd": 1840, "year": 1800, "yearLabel": "c. AD 1760–1840", "region": "europe", "era": "Modern", "kind": "tech", "clue": "Machines, factories, and steam change how people work and live.", "what": "Industrialization begins in Britain and spreads.", "why": "Creates the modern industrial world."}, {"id": "us-independence", "title": "American Declaration of Independence", "yearStart": 1776, "yearEnd": 1783, "year": 1779, "yearLabel": "AD 1776", "region": "americas", "era": "Modern", "kind": "turning", "clue": "Colonies declare that just government needs the consent of the governed.", "what": "America declares independence and fights to become a republic.", "why": "Influential model of liberty and self-government."}, {"id": "us-constitution", "title": "US Constitution and Bill of Rights", "yearStart": 1787, "yearEnd": 1791, "year": 1789, "yearLabel": "AD 1787–1791", "region": "americas", "era": "Modern", "kind": "turning", "clue": "A new frame of government is written—and amended with listed rights.", "what": "Constitution establishes the US federal system; Bill of Rights enumerates freedoms.", "why": "Model for constitutional government worldwide."}, {"id": "french-rev", "title": "French Revolution", "yearStart": 1789, "yearEnd": 1799, "year": 1794, "yearLabel": "Beginning AD 1789", "region": "europe", "era": "Modern", "kind": "turning", "clue": "Paris rises; a monarchy falls; Europe enters upheaval.", "what": "France overthrows the old regime amid reform, terror, and war.", "why": "Defines modern politics—and revolution’s dangers."}, {"id": "haitian-rev", "title": "Haitian Revolution", "yearStart": 1791, "yearEnd": 1804, "year": 1797, "yearLabel": "AD 1791–1804", "region": "americas", "era": "Modern", "kind": "turning", "clue": "Enslaved people overthrow colonial rule and found a nation.", "what": "Haiti becomes the first Black republic of the modern era.", "why": "Radical challenge to slavery and empire."}, {"id": "napoleon", "title": "Napoleonic Wars", "yearStart": 1803, "yearEnd": 1815, "year": 1809, "yearLabel": "AD 1803–1815", "region": "europe", "era": "Modern", "kind": "turning", "clue": "A French emperor redraws Europe until a final defeat.", "what": "Napoleon’s wars spread reform and nationalism before his fall.", "why": "Ends one revolutionary age and seeds the next."}, {"id": "abolition-uk", "title": "Britain Abolishes the Slave Trade", "yearStart": 1807, "yearEnd": 1833, "year": 1820, "yearLabel": "AD 1807", "region": "europe", "era": "Modern", "kind": "turning", "clue": "A great trading nation outlaws the slave trade on its ships.", "what": "Britain abolishes the slave trade and later slavery in its empire.", "why": "Major step in the long fight against slavery."}, {"id": "latin-independence", "title": "Latin American Wars of Independence", "yearStart": 1810, "yearEnd": 1825, "year": 1817, "yearLabel": "c. AD 1810–1825", "region": "americas", "era": "Modern", "kind": "turning", "clue": "Across Spanish America, colonies become new nations.", "what": "Bolívar, San Martín and others end most of Spain’s American empire; Brazil breaks from Portugal.", "why": "Creates most of modern Latin America’s map."}, {"id": "us-civil-war", "title": "American Civil War", "yearStart": 1861, "yearEnd": 1865, "year": 1863, "yearLabel": "AD 1861–1865", "region": "americas", "era": "Modern", "kind": "turning", "clue": "A nation fights itself over union and slavery.", "what": "The United States Civil War ends slavery and preserves the Union.", "why": "Defines modern America."}, {"id": "meiji", "title": "Meiji Restoration", "yearStart": 1868, "yearEnd": 1912, "year": 1890, "yearLabel": "AD 1868", "region": "asia", "era": "Modern", "kind": "turning", "clue": "Japan transforms rapidly to meet the modern world on its own terms.", "what": "Japan rapidly modernizes government, industry, and military, becoming a major power.", "why": "Non-Western modernization with lasting global impact."}, {"id": "european-imperialism", "title": "High European Imperialism", "yearStart": 1870, "yearEnd": 1914, "year": 1892, "yearLabel": "c. AD 1870–1914", "region": "global", "era": "Modern", "kind": "turning", "clue": "European empires reach their greatest global extent.", "what": "Imperial control tightens in Africa and Asia until the world wars weaken the system.", "why": "Sets the stage for decolonization."}, {"id": "unification-germany", "title": "Unification of Germany", "yearStart": 1871, "yearEnd": 1871, "year": 1871, "yearLabel": "AD 1871", "region": "europe", "era": "Modern", "kind": "turning", "clue": "Scattered German states become one empire under Prussian leadership.", "what": "German unification under Bismarck reshapes European power.", "why": "Creates a new central European great power."}, {"id": "scramble-africa", "title": "Scramble for Africa", "yearStart": 1880, "yearEnd": 1914, "year": 1897, "yearLabel": "c. AD 1880–1914", "region": "africa", "era": "Modern", "kind": "turning", "clue": "European powers carve a continent into colonies.", "what": "Berlin Conference patterns formalize partition.", "why": "High tide of European imperialism in Africa."}, {"id": "wwi", "title": "World War I", "yearStart": 1914, "yearEnd": 1918, "year": 1916, "yearLabel": "AD 1914–1918", "region": "europe", "era": "Modern", "kind": "turning", "clue": "A war meant to end quickly engulfs continents and shatters empires.", "what": "The Great War kills millions and redraws maps.", "why": "Ends the old European order."}, {"id": "russian-rev", "title": "Russian Revolution", "yearStart": 1917, "yearEnd": 1922, "year": 1919, "yearLabel": "AD 1917", "region": "europe", "era": "Modern", "kind": "turning", "clue": "Empire collapses; communists seize power in Russia.", "what": "The Bolshevik Revolution creates the Soviet state.", "why": "Launches a century of communist power and conflict."}, {"id": "nazi-power", "title": "Hitler and Nazi Germany Rise to Power", "yearStart": 1933, "yearEnd": 1939, "year": 1936, "yearLabel": "AD 1933–1939", "region": "europe", "era": "Modern", "kind": "turning", "clue": "A dictatorship takes hold in Germany and drives Europe toward war.", "what": "Hitler becomes chancellor in 1933; the Nazi regime dismantles democracy.", "why": "Direct path to WWII and the Holocaust."}, {"id": "wwii", "title": "World War II", "yearStart": 1939, "yearEnd": 1945, "year": 1942, "yearLabel": "AD 1939–1945", "region": "global", "era": "Modern", "kind": "turning", "clue": "A second global war; tyranny is defeated at terrible cost.", "what": "Allies defeat the Axis; the nuclear age begins.", "why": "Shapes the modern map and superpower rivalry."}, {"id": "holocaust", "title": "The Holocaust", "yearStart": 1941, "yearEnd": 1945, "year": 1943, "yearLabel": "AD 1941–1945", "region": "europe", "era": "Modern", "kind": "turning", "clue": "A regime murders millions of Jews and others with industrial cruelty.", "what": "The Holocaust is the systematic genocide of European Jews.", "why": "Darkest warning of modern ideology and power."}, {"id": "un", "title": "United Nations Founded", "yearStart": 1945, "yearEnd": 1945, "year": 1945, "yearLabel": "AD 1945", "region": "global", "era": "Modern", "kind": "turning", "clue": "Nations build a forum to prevent another world war.", "what": "The UN is founded in the war’s aftermath.", "why": "Framework for modern international cooperation."}, {"id": "decolonization", "title": "Decolonization after WWII", "yearStart": 1945, "yearEnd": 1975, "year": 1960, "yearLabel": "c. AD 1945–1975", "region": "global", "era": "Modern", "kind": "turning", "clue": "Most European colonial empires in Asia and Africa end within a generation.", "what": "India (1947) and much of Asia and Africa gain independence, remaking the world map.", "why": "One of the great political transformations of modern history."}, {"id": "cold-war", "title": "Cold War", "yearStart": 1947, "yearEnd": 1991, "year": 1969, "yearLabel": "AD 1947–1991", "region": "global", "era": "Modern", "kind": "turning", "clue": "Two superpowers rival without full direct war—for decades.", "what": "A long rivalry between the United States and the Soviet Union (and their allies) shaped world politics from the late 1940s until the USSR ended. It began around 1947 and ran through crises, arms races, and proxy conflicts.", "why": "Framed much of the later twentieth century. Events like the founding of modern Israel (1948) happened during this era, not before it ended."}, {"id": "israel-1948", "title": "Modern State of Israel Established", "yearStart": 1948, "yearEnd": 1948, "year": 1948, "yearLabel": "AD 1948", "region": "near_east", "era": "Modern", "kind": "turning", "clue": "After catastrophe in Europe, a Jewish state is declared in the ancient land.", "what": "The modern State of Israel was declared in May 1948, in the early years of the Cold War era.", "why": "A major turning point in Middle Eastern and Jewish history, unfolding during the wider Cold War period (1947–1991)."}, {"id": "mao", "title": "Communist Revolution in China / PRC Founded", "yearStart": 1949, "yearEnd": 1949, "year": 1949, "yearLabel": "AD 1949", "region": "asia", "era": "Modern", "kind": "turning", "clue": "Communists win China’s civil war and proclaim a new state.", "what": "After civil war, Mao’s Communists proclaim the People’s Republic of China in 1949.", "why": "Establishes modern Communist China."}, {"id": "moon", "title": "Apollo 11 Moon Landing", "yearStart": 1969, "yearEnd": 1969, "year": 1969, "yearLabel": "AD 1969", "region": "global", "era": "Modern", "kind": "turning", "clue": "Humans step onto another world while Earth watches on television.", "what": "Apollo 11 lands Armstrong and Aldrin on the Moon.", "why": "Peak of the Space Race."}, {"id": "berlin-wall-falls", "title": "Fall of the Berlin Wall", "yearStart": 1989, "yearEnd": 1989, "year": 1989, "yearLabel": "AD 1989", "region": "europe", "era": "Modern", "kind": "turning", "clue": "A wall that divided a city—and symbolized a world—comes down.", "what": "East Germans cross freely; communist regimes in Eastern Europe collapse.", "why": "Symbolic end of the Cold War order in Europe."}, {"id": "end-ussr", "title": "Dissolution of the Soviet Union", "yearStart": 1991, "yearEnd": 1991, "year": 1991, "yearLabel": "AD 1991", "region": "europe", "era": "Modern", "kind": "turning", "clue": "A superpower breaks into independent republics.", "what": "The USSR dissolves; the Cold War ends.", "why": "End of the bipolar twentieth century."}, {"id": "internet", "title": "World Wide Web Goes Public", "yearStart": 1991, "yearEnd": 1995, "year": 1993, "yearLabel": "c. AD 1991", "region": "global", "era": "Modern", "kind": "tech", "clue": "A new network turns computers into a shared public square.", "what": "The Web makes the Internet widely usable for ordinary people.", "why": "Begins the information age for the masses."}, {"id": "nine-eleven", "title": "September 11 Attacks", "yearStart": 2001, "yearEnd": 2001, "year": 2001, "yearLabel": "AD 2001", "region": "americas", "era": "Modern", "kind": "turning", "clue": "Terrorist attacks on the United States shock the world and launch new wars.", "what": "Al-Qaeda attacks kill thousands; US policy shifts for decades.", "why": "Defines early twenty-first-century conflict."}, {"id": "covid", "title": "COVID-19 Pandemic", "yearStart": 2020, "yearEnd": 2022, "year": 2021, "yearLabel": "AD 2020", "region": "global", "era": "Modern", "kind": "turning", "clue": "A novel virus shuts down daily life worldwide.", "what": "COVID-19 causes mass death and social disruption.", "why": "Defining global crisis of the early 2020s."}];

const REGIONS = [
  {id:'near_east',label:'Near East / Middle East',pin:[58,42]},
  {id:'europe',label:'Europe',pin:[51,28]},
  {id:'africa',label:'Africa',pin:[53,55]},
  {id:'asia',label:'Asia',pin:[74,36]},
  {id:'americas',label:'Americas',pin:[22,45]},
  {id:'oceania',label:'Oceania',pin:[83,70]},
  {id:'global',label:'Global / whole world',pin:[50,50]}
];
const KINDS = {turning:'Turning point', people:'People / civilization', tech:'Science / culture / tech'};

const CHARACTERS = [
  {id:'roman', name:'Roman Soldier', skin:'#e6b894', hair:'#3a2818', blurb:'Legionary of the eternal city.'},
  {id:'knight', name:'Medieval Knight', skin:'#e8c8b0', hair:'#2a2a2a', blurb:'Sworn to protect the Timeline.'},
  {id:'queen', name:'British Queen', skin:'#f2d4bc', hair:'#c8a028', blurb:'Rules with wit; history is her realm.'},
  {id:'pioneer', name:'Oregon Trail Pioneer', skin:'#d8a878', hair:'#6b3a18', blurb:'Wagon, grit, and a map of ages.'},
  {id:'scribe', name:'Egyptian Scribe', skin:'#c9956c', hair:'#1a1a1a', blurb:'Ink and papyrus record every age.'}
];

const SHOP = [
  {id:'cloak_red', cat:'outfit', name:'Crimson Cloak', emoji:'🧥', price:25, color:'#a01028'},
  {id:'toga', cat:'outfit', name:'White Toga', emoji:'🥼', price:30, color:'#f2eadc'},
  {id:'armor', cat:'outfit', name:'Polished Armor', emoji:'🦺', price:40, color:'#9aa4b0'},
  {id:'frontier', cat:'outfit', name:'Frontier Coat', emoji:'🧥', price:35, color:'#5a3a1c'},
  {id:'laurel', cat:'hat', name:'Laurel Crown', emoji:'🌿', price:20, kind:'laurel'},
  {id:'crown', cat:'hat', name:'Royal Crown', emoji:'👑', price:45, kind:'crown'},
  {id:'helm', cat:'hat', name:'Knight Helm', emoji:'⛑️', price:30, kind:'helm'},
  {id:'bonnet', cat:'hat', name:'Pioneer Bonnet', emoji:'👒', price:20, kind:'bonnet'},
  {id:'owl', cat:'pet', name:'Wise Owl', emoji:'🦉', price:50},
  {id:'wolf', cat:'pet', name:'Camp Wolf', emoji:'🐺', price:55},
  {id:'cat', cat:'pet', name:'Temple Cat', emoji:'🐈', price:40},
  {id:'horse', cat:'pet', name:'Travel Horse', emoji:'🐴', price:60},
  {id:'gladius', cat:'gear', name:'Training Gladius', emoji:'🗡️', price:35, kind:'sword'},
  {id:'lance', cat:'gear', name:'Tournament Lance', emoji:'🗡️', price:40, kind:'lance'},
  {id:'scroll', cat:'gear', name:'Courier Scroll', emoji:'📜', price:15, kind:'scroll'},
  {id:'compass', cat:'gear', name:'Brass Compass', emoji:'🧭', price:25, kind:'compass'}
];

const RANKS = [[0,'Apprentice Courier'],[12,'Timeline Runner'],[30,'Era Scout'],[60,'Chronicle Keeper'],[100,'Master Courier']];
const SAVE_KEY = 'timeCourierSaveV9';

const STREAK_STORIES = [
  {title:'The fracture flickers', body:'Three seals in a row. For a moment the Timeline glows steady - as if the ages themselves noticed your work. Keep moving, Courier. More threads remain loose in the centuries ahead.'},
  {title:'Echoes align', body:'Your streak holds. In the archive dust you hear overlapping voices - Latin, Hebrew, Old English - settle into order. History is not only facts; it is the courage to put them in the right place.'},
  {title:'A courier\'s rhythm', body:'Three correct recoveries. Your footsteps match the beat of the ages: question, place, seal. Somewhere a library door swings open that was stuck for a hundred years.'},
  {title:'The map breathes', body:'Streak secured. Continents on your map seem sharper. You remember: every pin you place is a real people, a real place, a real turning of the world.'},
  {title:'Rank and responsibility', body:'Another streak. Coins jingle, but the real prize is the sealed list growing longer. Rank is not a trophy - it is proof you have restored what was scattered.'}
];

function defaultSave() {
  return { sealed:{}, stars:0, coins:0, character:null, owned:[], equipped:{outfit:null,hat:null,pet:null,gear:null}, streak:0 };
}
function loadSave() {
  try {
    var r = localStorage.getItem(SAVE_KEY);
    if (r) {
      var s = JSON.parse(r);
      var d = defaultSave();
      for (var k in d) if (s[k] === undefined) s[k] = d[k];
      if (!s.equipped) s.equipped = d.equipped;
      if (!s.owned) s.owned = [];
      if (s.streak === undefined) s.streak = 0;
      return s;
    }
  } catch (e) {}
  return defaultSave();
}

var save = loadSave();
var pack=null, queue=[], qIndex=0, current=null, locked=false;
var selectedCharId = save.character || null;
var sortItems=[];
var shopCat='outfit';
var musicOn=false, audioCtx=null, musicTimer=null;
var pendingStreakStory=null;

function ensureAudio() {
  if (!audioCtx) { try { audioCtx = new (window.AudioContext||window.webkitAudioContext)(); } catch(e){ return null; } }
  if (audioCtx.state==='suspended') audioCtx.resume();
  return audioCtx;
}
function persist(){ localStorage.setItem(SAVE_KEY, JSON.stringify(save)); updateHUD(); }

function playCoinSound() {
  var ctx=ensureAudio(); if(!ctx) return;
  var t0=ctx.currentTime;
  [0,0.09].forEach(function(off,idx){
    var osc=ctx.createOscillator(), g=ctx.createGain();
    osc.type='square'; osc.frequency.value=idx===0?988:1319;
    g.gain.setValueAtTime(0.0001,t0+off);
    g.gain.exponentialRampToValueAtTime(0.16,t0+off+0.01);
    g.gain.exponentialRampToValueAtTime(0.0001,t0+off+0.18);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(t0+off); osc.stop(t0+off+0.2);
  });
}
function showCoinDrop(amount) {
  var layer=document.getElementById('coinLayer');
  var n=Math.min(12,Math.max(3,amount));
  for (var i=0;i<n;i++) {
    (function(i){ setTimeout(function(){
      var c=document.createElement('div'); c.className='gold-coin';
      c.style.left=(10+Math.random()*80)+'%'; c.style.top=(-5-Math.random()*10)+'%';
      c.style.animationDuration=(0.9+Math.random()*0.5)+'s';
      layer.appendChild(c); setTimeout(function(){ c.remove(); },1400);
    }, i*55); })(i);
  }
  var burst=document.createElement('div'); burst.className='coin-burst-text';
  burst.textContent='+'+amount+' coins'; burst.style.left='50%'; burst.style.top='40%';
  layer.appendChild(burst); setTimeout(function(){ burst.remove(); },900);
  var lab=document.getElementById('coinLabel');
  lab.classList.remove('pulse'); void lab.offsetWidth; lab.classList.add('pulse');
  playCoinSound();
}
function addCoins(n){ if(!n||n<=0)return; save.coins=(save.coins||0)+n; persist(); showCoinDrop(n); }
function loseCoins(n){
  if(!n||n<=0) return;
  var before = save.coins||0;
  save.coins = Math.max(0, before - n);
  var lost = before - save.coins;
  persist();
  if (lost > 0) showCoinLose(lost);
}
function showCoinLose(amount){
  var layer=document.getElementById('coinLayer');
  var burst=document.createElement('div');
  burst.className='coin-burst-text';
  burst.style.color='#ff7b7b';
  burst.textContent='-'+amount+' coins';
  burst.style.left='50%'; burst.style.top='42%';
  layer.appendChild(burst);
  setTimeout(function(){ burst.remove(); },900);
  var lab=document.getElementById('coinLabel');
  lab.classList.remove('pulse'); void lab.offsetWidth; lab.classList.add('pulse');
}


function registerCorrect() {
  save.streak = (save.streak||0)+1;
  if (save.streak>0 && save.streak%3===0) {
    pendingStreakStory = STREAK_STORIES[Math.floor(Math.random()*STREAK_STORIES.length)];
  }
  persist();
}
function registerMiss() {
  save.streak = 0;
  pendingStreakStory = null;
  persist();
}

/* ---- Detailed character SVG ---- */
function getChar(){ for(var i=0;i<CHARACTERS.length;i++) if(CHARACTERS[i].id===save.character) return CHARACTERS[i]; return null; }
function getEquippedItem(cat){
  var id=save.equipped&&save.equipped[cat]; if(!id) return null;
  for(var i=0;i<SHOP.length;i++) if(SHOP[i].id===id) return SHOP[i]; return null;
}


function petSVG(kind) {
  // Full small animals, not emoji heads
  if (kind === 'horse') {
    return '<svg viewBox="0 0 80 70" width="78" height="68" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="40" cy="40" rx="22" ry="14" fill="#8B6914"/>' +
      '<ellipse cx="58" cy="32" rx="12" ry="10" fill="#8B6914"/>' +
      '<path d="M66 28 Q72 22 70 30 Q74 32 68 34" fill="#6B4423"/>' +
      '<ellipse cx="62" cy="30" rx="2" ry="2" fill="#1a1a1a"/>' +
      '<rect x="28" y="50" width="5" height="16" rx="2" fill="#6B4423"/>' +
      '<rect x="38" y="50" width="5" height="16" rx="2" fill="#6B4423"/>' +
      '<rect x="46" y="48" width="5" height="16" rx="2" fill="#6B4423"/>' +
      '<rect x="54" y="48" width="5" height="16" rx="2" fill="#6B4423"/>' +
      '<path d="M20 38 Q12 36 14 44 Q18 42 22 42" fill="#5a3a1a"/>' +
      '<path d="M52 24 Q48 14 44 24" fill="#5a3a1a"/>' +
      '</svg>';
  }
  if (kind === 'wolf') {
    return '<svg viewBox="0 0 70 60" width="70" height="60" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="35" cy="35" rx="18" ry="12" fill="#7a7a8a"/>' +
      '<ellipse cx="50" cy="28" rx="10" ry="9" fill="#7a7a8a"/>' +
      '<polygon points="44,18 48,8 52,20" fill="#7a7a8a"/>' +
      '<polygon points="52,18 58,8 58,22" fill="#7a7a8a"/>' +
      '<ellipse cx="53" cy="27" rx="1.8" ry="1.8" fill="#1a1a1a"/>' +
      '<rect x="24" y="42" width="4" height="14" rx="1" fill="#5a5a6a"/>' +
      '<rect x="32" y="42" width="4" height="14" rx="1" fill="#5a5a6a"/>' +
      '<rect x="40" y="40" width="4" height="14" rx="1" fill="#5a5a6a"/>' +
      '<rect x="48" y="40" width="4" height="14" rx="1" fill="#5a5a6a"/>' +
      '<path d="M18 34 Q10 30 12 38" fill="#9a9aaa"/>' +
      '</svg>';
  }
  if (kind === 'cat') {
    return '<svg viewBox="0 0 60 55" width="60" height="55" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="30" cy="32" rx="14" ry="11" fill="#c4a574"/>' +
      '<circle cx="42" cy="24" r="9" fill="#c4a574"/>' +
      '<polygon points="36,14 38,6 42,16" fill="#c4a574"/>' +
      '<polygon points="44,14 50,6 50,16" fill="#c4a574"/>' +
      '<ellipse cx="44" cy="23" rx="1.5" ry="2" fill="#2a2a2a"/>' +
      '<rect x="22" y="40" width="3.5" height="12" rx="1" fill="#a08050"/>' +
      '<rect x="28" y="40" width="3.5" height="12" rx="1" fill="#a08050"/>' +
      '<rect x="34" y="39" width="3.5" height="12" rx="1" fill="#a08050"/>' +
      '<rect x="40" y="39" width="3.5" height="12" rx="1" fill="#a08050"/>' +
      '<path d="M16 30 Q8 22 10 34" fill="none" stroke="#c4a574" stroke-width="3"/>' +
      '</svg>';
  }
  // owl
  return '<svg viewBox="0 0 55 60" width="55" height="60" xmlns="http://www.w3.org/2000/svg">' +
    '<ellipse cx="28" cy="34" rx="16" ry="18" fill="#8a7040"/>' +
    '<circle cx="28" cy="22" r="12" fill="#a08050"/>' +
    '<circle cx="22" cy="22" r="6" fill="#f0e8d0"/>' +
    '<circle cx="34" cy="22" r="6" fill="#f0e8d0"/>' +
    '<circle cx="22" cy="22" r="2.5" fill="#1a1a1a"/>' +
    '<circle cx="34" cy="22" r="2.5" fill="#1a1a1a"/>' +
    '<polygon points="26,28 28,32 30,28" fill="#e8a020"/>' +
    '<path d="M14 36 Q8 40 14 44" fill="#6a5030"/>' +
    '<path d="M42 36 Q48 40 42 44" fill="#6a5030"/>' +
    '<rect x="24" y="50" width="3" height="8" fill="#e8a020"/>' +
    '<rect x="30" y="50" width="3" height="8" fill="#e8a020"/>' +
    '</svg>';
}

function buildAvatarSVG(ch) {
  var skin = ch.skin, hair = ch.hair, id = ch.id;
  var outfitItem = getEquippedItem('outfit');
  var hatItem = getEquippedItem('hat');
  var gearItem = getEquippedItem('gear');
  var isWoman = (id === 'queen' || id === 'pioneer');

  // Outfit drives colors AND silhouette
  var outfitId = outfitItem ? outfitItem.id : null;
  var baseColor =
    outfitId === 'cloak_red' ? '#a01028' :
    outfitId === 'toga' ? '#f2eadc' :
    outfitId === 'armor' ? '#9aa4b0' :
    outfitId === 'frontier' ? '#5c3a1e' :
    (id === 'roman' ? '#9b1c1c' :
     id === 'knight' ? '#6a735c' :
     id === 'queen' ? '#5b2a8a' :
     id === 'pioneer' ? '#7a4a28' :
     '#2d6a8a');

  var p = [];
  p.push('<svg viewBox="0 0 110 160" xmlns="http://www.w3.org/2000/svg">');
  // ground shadow
  p.push('<ellipse cx="55" cy="152" rx="24" ry="5" fill="rgba(0,0,0,0.25)"/>');

  // ===================== LOWER BODY =====================
  if (isWoman) {
    // Female legs implied under skirt; feminine shoes
    if (outfitId === 'armor') {
      p.push('<path d="M38 100 L36 140 L48 140 L48 100 Z" fill="#8a94a0"/>');
      p.push('<path d="M62 100 L62 140 L74 140 L72 100 Z" fill="#8a94a0"/>');
    } else if (id === 'queen' || outfitId === 'cloak_red' || outfitId === 'toga') {
      // Wide elegant gown
      p.push('<path d="M34 88 C28 105 22 128 20 145 L90 145 C88 128 82 105 76 88 Z" fill="'+baseColor+'"/>');
      if (id === 'queen' && !outfitId) {
        p.push('<path d="M40 90 L55 120 L70 90" fill="#e8d060" opacity="0.5"/>');
        p.push('<path d="M20 145 L90 145 L92 150 L18 150 Z" fill="#c8a84a"/>');
      }
      if (outfitId === 'toga') {
        p.push('<path d="M30 90 Q55 110 80 90" fill="none" stroke="#e8e0d0" stroke-width="6"/>');
      }
      if (outfitId === 'cloak_red') {
        p.push('<path d="M28 70 Q20 100 24 145 L40 145 Q36 100 38 78 Z" fill="#7a0c20" opacity="0.9"/>');
      }
    } else {
      // Pioneer prairie skirt
      p.push('<path d="M36 90 C32 110 30 130 32 145 L78 145 C80 130 78 110 74 90 Z" fill="'+baseColor+'"/>');
      p.push('<path d="M42 90 L42 120 L68 120 L68 90" fill="#d8c8a8" opacity="0.5"/>'); // apron
      if (outfitId === 'frontier') {
        p.push('<path d="M30 72 L28 145 L42 145 L44 80 Z" fill="#3a2818" opacity="0.85"/>');
        p.push('<path d="M80 72 L82 145 L68 145 L66 80 Z" fill="#3a2818" opacity="0.85"/>');
      }
      if (outfitId === 'cloak_red') {
        p.push('<path d="M28 70 Q18 110 22 145 L38 145 Q34 100 36 78 Z" fill="#7a0c20"/>');
      }
    }
    p.push('<ellipse cx="40" cy="148" rx="8" ry="3.5" fill="#2a2018"/>');
    p.push('<ellipse cx="70" cy="148" rx="8" ry="3.5" fill="#2a2018"/>');
  } else {
    // Male legs
    var legColor = outfitId === 'armor' ? '#8a94a0' : (id === 'roman' ? '#6b1520' : (id === 'scribe' ? skin : '#3d342c'));
    if (id === 'scribe' && !outfitId) {
      p.push('<path d="M30 95 L70 95 L68 115 L32 115 Z" fill="#d4c48a"/>'); // shendyt
      p.push('<rect x="38" y="112" width="10" height="30" rx="3" fill="'+skin+'"/>');
      p.push('<rect x="56" y="112" width="10" height="30" rx="3" fill="'+skin+'"/>');
    } else {
      p.push('<rect x="38" y="105" width="11" height="36" rx="3" fill="'+legColor+'"/>');
      p.push('<rect x="57" y="105" width="11" height="36" rx="3" fill="'+legColor+'"/>');
    }
    p.push('<rect x="35" y="136" width="16" height="10" rx="2" fill="#2a2018"/>');
    p.push('<rect x="55" y="136" width="16" height="10" rx="2" fill="#2a2018"/>');
    if (outfitId === 'cloak_red') {
      p.push('<path d="M26 68 Q16 110 20 145 L36 145 Q32 100 34 75 Z" fill="#7a0c20"/>');
    }
    if (outfitId === 'toga') {
      p.push('<path d="M32 70 Q55 95 78 70 L74 110 Q55 120 36 110 Z" fill="#f2eadc"/>');
      p.push('<path d="M40 72 Q55 90 70 72" fill="none" stroke="#e0d8c8" stroke-width="4"/>');
    }
  }

  // ===================== TORSO =====================
  if (isWoman) {
    // Hourglass torso
    p.push('<path d="M40 58 C36 65 35 78 37 92 L73 92 C75 78 74 65 70 58 C64 52 46 52 40 58 Z" fill="'+baseColor+'"/>');
    // feminine neckline
    p.push('<path d="M46 58 Q55 66 64 58" fill="'+skin+'"/>');
    if (outfitId === 'armor') {
      p.push('<path d="M40 58 C36 65 35 78 37 92 L73 92 C75 78 74 65 70 58 Z" fill="#9aa4b0" stroke="#6a7380"/>');
      p.push('<path d="M48 62 L52 80 L55 66 L58 80 L62 62" fill="none" stroke="#d0d8e0" stroke-width="1.5"/>');
    }
  } else if (outfitId === 'armor' || (id === 'knight' && !outfitId)) {
    p.push('<path d="M32 58 L32 108 Q55 114 78 108 L78 58 Q55 52 32 58 Z" fill="#9aa4b0" stroke="#5a6570" stroke-width="1.2"/>');
    p.push('<path d="M42 64 L48 88 L55 68 L62 88 L68 64" fill="none" stroke="#d8e0e8" stroke-width="2"/>');
    p.push('<rect x="32" y="85" width="46" height="6" fill="#c8a84a"/>');
  } else if (id === 'roman' && !outfitId) {
    p.push('<path d="M33 60 L33 108 Q55 114 77 108 L77 60 Q55 54 33 60 Z" fill="'+baseColor+'"/>');
    for (var y = 66; y < 100; y += 6) {
      p.push('<rect x="37" y="'+y+'" width="36" height="3.5" rx="1" fill="#c8d0d8"/>');
    }
    p.push('<rect x="33" y="88" width="44" height="6" fill="#c8a84a"/>');
  } else if (id === 'scribe' && !outfitId) {
    p.push('<path d="M34 60 L34 98 L76 98 L76 60 Q55 54 34 60 Z" fill="#2d6a8a"/>');
    p.push('<path d="M40 60 L40 72 L70 72 L70 60" fill="#e8d060"/>');
  } else if (outfitId === 'frontier') {
    p.push('<path d="M32 58 L32 108 Q55 114 78 108 L78 58 Q55 52 32 58 Z" fill="#5c3a1e"/>');
    p.push('<path d="M32 58 L28 100 L38 100 L40 62 Z" fill="#3a2818"/>');
    p.push('<path d="M78 58 L82 100 L72 100 L70 62 Z" fill="#3a2818"/>');
    p.push('<rect x="48" y="70" width="14" height="12" rx="2" fill="#c8a84a" opacity="0.5"/>');
  } else if (outfitId === 'toga') {
    p.push('<path d="M34 60 L34 105 Q55 110 76 105 L76 60 Q55 54 34 60 Z" fill="#f2eadc"/>');
  } else {
    p.push('<path d="M33 60 L33 108 Q55 114 77 108 L77 60 Q55 54 33 60 Z" fill="'+baseColor+'"/>');
  }

  // ===================== ARMS =====================
  if (isWoman) {
    p.push('<path d="M28 62 Q22 64 22 78 Q22 92 28 96 Q32 92 32 78 Q32 66 28 62" fill="'+skin+'"/>');
    p.push('<path d="M82 62 Q88 64 88 78 Q88 92 82 96 Q78 92 78 78 Q78 66 82 62" fill="'+skin+'"/>');
  } else {
    p.push('<rect x="18" y="62" width="14" height="38" rx="7" fill="'+skin+'"/>');
    p.push('<rect x="78" y="62" width="14" height="38" rx="7" fill="'+skin+'"/>');
  }

  // Male default shields
  if (!isWoman && !gearItem) {
    if (id === 'roman') {
      p.push('<rect x="4" y="68" width="18" height="34" rx="3" fill="#c8d0d8" stroke="#6a2030" stroke-width="2.5"/>');
      p.push('<circle cx="13" cy="85" r="4" fill="#9b1c1c"/>');
    }
    if (id === 'knight') {
      p.push('<path d="M86 68 L100 74 L98 105 L86 112 L74 105 L72 74 Z" fill="#3d4d7a" stroke="#c8d0d8" stroke-width="1.5"/>');
    }
  }

  // ===================== HEAD =====================
  if (isWoman) {
    // smaller, rounder female head
    p.push('<ellipse cx="55" cy="40" rx="17" ry="19" fill="'+skin+'"/>');
  } else {
    p.push('<circle cx="55" cy="40" r="19" fill="'+skin+'"/>');
  }
  // ears
  p.push('<ellipse cx="37" cy="40" rx="3.5" ry="5" fill="'+skin+'"/>');
  p.push('<ellipse cx="73" cy="40" rx="3.5" ry="5" fill="'+skin+'"/>');
  // eyes
  p.push('<ellipse cx="48" cy="38" rx="3" ry="3.2" fill="#fff"/>');
  p.push('<ellipse cx="62" cy="38" rx="3" ry="3.2" fill="#fff"/>');
  p.push('<circle cx="48.5" cy="38.5" r="1.8" fill="#2a1810"/>');
  p.push('<circle cx="62.5" cy="38.5" r="1.8" fill="#2a1810"/>');
  p.push('<circle cx="49" cy="37.8" r="0.6" fill="#fff"/>');
  p.push('<circle cx="63" cy="37.8" r="0.6" fill="#fff"/>');
  // brows
  if (isWoman) {
    p.push('<path d="M43 33 Q48 30 52 33" fill="none" stroke="'+hair+'" stroke-width="1.4" stroke-linecap="round"/>');
    p.push('<path d="M58 33 Q63 30 67 33" fill="none" stroke="'+hair+'" stroke-width="1.4" stroke-linecap="round"/>');
  } else {
    p.push('<path d="M43 33.5 Q48 31 52 33.5" fill="none" stroke="'+hair+'" stroke-width="1.8" stroke-linecap="round"/>');
    p.push('<path d="M58 33.5 Q63 31 67 33.5" fill="none" stroke="'+hair+'" stroke-width="1.8" stroke-linecap="round"/>');
  }
  // nose
  p.push('<path d="M55 39 L53 45 L57 45" fill="none" stroke="rgba(0,0,0,0.2)" stroke-width="1.1"/>');
  // mouth
  if (isWoman) {
    p.push('<path d="M49 49 Q55 53 61 49" fill="none" stroke="#b05050" stroke-width="1.6" stroke-linecap="round"/>');
  } else {
    p.push('<path d="M49 49.5 Q55 53.5 61 49.5" fill="none" stroke="#8a4030" stroke-width="1.7" stroke-linecap="round"/>');
  }

  // ===================== HAIR / HATS =====================
  if (hatItem) {
    if (hatItem.kind === 'crown') {
      p.push('<path d="M36 30 L42 12 L48 24 L55 10 L62 24 L68 12 L74 30 Z" fill="#e8d060" stroke="#b8940a" stroke-width="1.2"/>');
      p.push('<circle cx="42" cy="16" r="2.5" fill="#5ec8ff"/>');
      p.push('<circle cx="55" cy="14" r="2.5" fill="#ff6b6b"/>');
      p.push('<circle cx="68" cy="16" r="2.5" fill="#5ec8ff"/>');
    } else if (hatItem.kind === 'laurel') {
      p.push('<path d="M34 34 Q28 18 40 14" fill="none" stroke="#3a8a2a" stroke-width="4" stroke-linecap="round"/>');
      p.push('<path d="M76 34 Q82 18 70 14" fill="none" stroke="#3a8a2a" stroke-width="4" stroke-linecap="round"/>');
      p.push('<path d="M38 18 Q55 12 72 18" fill="none" stroke="#4a9a3a" stroke-width="2.5"/>');
    } else if (hatItem.kind === 'helm') {
      p.push('<path d="M35 30 Q55 10 75 30 L75 48 Q55 56 35 48 Z" fill="#9aa4b0" stroke="#5a6570"/>');
      p.push('<rect x="51" y="6" width="9" height="16" fill="#c0c8d0"/>');
      p.push('<rect x="44" y="40" width="22" height="5" fill="#2a3038"/>');
    } else if (hatItem.kind === 'bonnet') {
      p.push('<ellipse cx="55" cy="26" rx="26" ry="13" fill="#efe4d0" stroke="#a09080"/>');
      p.push('<path d="M30 30 Q55 48 80 30" fill="#efe4d0" stroke="#a09080"/>');
    }
  } else {
    // Default character headgear / hair - distinctive
    if (id === 'roman') {
      p.push('<path d="M35 30 Q55 12 75 30 L73 42 Q55 36 37 42 Z" fill="#c0c8d0" stroke="#707880"/>');
      p.push('<path d="M52 6 L55 0 L58 6 L64 26 L46 26 Z" fill="#9b1c1c"/>');
    } else if (id === 'knight') {
      p.push('<path d="M35 28 Q55 10 75 28 L75 46 Q55 54 35 46 Z" fill="#9aa4b0" stroke="#5a6570"/>');
      p.push('<rect x="46" y="38" width="18" height="6" fill="#2a3038"/>');
    } else if (id === 'queen') {
      // long flowing hair down shoulders + crown
      p.push('<path d="M34 32 Q55 10 76 32 L80 70 Q68 58 55 62 Q42 58 30 70 Z" fill="'+hair+'"/>');
      p.push('<path d="M38 28 L44 12 L50 24 L55 10 L60 24 L66 12 L72 28 Z" fill="#e8d060" stroke="#b8940a"/>');
    } else if (id === 'pioneer') {
      // long hair + sunbonnet
      p.push('<path d="M32 32 Q55 10 78 32 L80 65 Q66 55 55 58 Q44 55 30 65 Z" fill="'+hair+'"/>');
      p.push('<ellipse cx="55" cy="26" rx="24" ry="11" fill="#e8d8b8" stroke="#a09070"/>');
      p.push('<path d="M32 30 Q55 46 78 30" fill="#e8d8b8" stroke="#a09070"/>');
    } else if (id === 'scribe') {
      p.push('<path d="M32 28 Q55 8 78 28 L82 58 L70 48 L55 54 L40 48 L28 58 Z" fill="#2d6a8a" stroke="#e8d060" stroke-width="1.5"/>');
      p.push('<path d="M55 12 L55 52" stroke="#e8d060" stroke-width="2.5"/>');
    }
  }

  // ===================== HELD GEAR =====================
  if (gearItem) {
    if (gearItem.kind === 'sword') {
      p.push('<rect x="84" y="55" width="5" height="50" rx="1" fill="#c8d0d8" transform="rotate(-15 86 80)"/>');
      p.push('<rect x="78" y="52" width="16" height="5" fill="#8a7030" transform="rotate(-15 86 54)"/>');
      p.push('<circle cx="86" cy="50" r="3.5" fill="#c8a84a" transform="rotate(-15 86 54)"/>');
    } else if (gearItem.kind === 'lance') {
      p.push('<rect x="88" y="30" width="4" height="85" fill="#c8d0d8" transform="rotate(-12 90 72)"/>');
      p.push('<path d="M86 28 L92 16 L96 30 Z" fill="#a0a8b0" transform="rotate(-12 90 72)"/>');
    } else if (gearItem.kind === 'scroll') {
      p.push('<rect x="82" y="82" width="18" height="24" rx="2" fill="#f0e6c8" stroke="#a09060" stroke-width="1.5"/>');
      p.push('<path d="M85 88 H97 M85 94 H97 M85 100 H94" stroke="#a09060" stroke-width="1.2"/>');
    } else if (gearItem.kind === 'compass') {
      p.push('<circle cx="90" cy="90" r="11" fill="#c4a040" stroke="#8a7020" stroke-width="2"/>');
      p.push('<circle cx="90" cy="90" r="6" fill="#1a3050"/>');
      p.push('<path d="M90 85 L91.5 90 L90 95 L88.5 90 Z" fill="#e8d060"/>');
    }
  } else if (id === 'scribe') {
    p.push('<rect x="82" y="82" width="16" height="22" rx="2" fill="#f0e6c8" stroke="#a09060"/>');
  }

  p.push('</svg>');
  return p.join('');
}

function renderAvatarInto(container, large) {
  if (!container) return;
  var ch = getChar();
  if (!ch && selectedCharId) {
    for (var i=0;i<CHARACTERS.length;i++) if (CHARACTERS[i].id===selectedCharId) ch=CHARACTERS[i];
  }
  if (!ch) { container.innerHTML=''; return; }
  var pet = getEquippedItem('pet');
  var sizeClass = large ? ' large' : '';
  var html = '<div class="avatar-with-pet"><div class="avatar-stage'+sizeClass+'">'+buildAvatarSVG(ch)+'</div>';
  if (pet) {
    var pk = pet.id === 'horse' ? 'horse' : pet.id === 'wolf' ? 'wolf' : pet.id === 'cat' ? 'cat' : 'owl';
    html += '<div class="pet-side" title="'+pet.name+'">'+petSVG(pk)+'</div>';
  }
  html += '</div>';
  container.innerHTML = html;
}

function updateHUD() {
  var n = Object.keys(save.sealed||{}).length;
  document.getElementById('sealedLabel').textContent = n;
  document.getElementById('starLabel').textContent = save.stars||0;
  document.getElementById('coinLabel').textContent = save.coins||0;
  var rank=RANKS[0][1];
  for (var i=0;i<RANKS.length;i++) if(n>=RANKS[i][0]) rank=RANKS[i][1];
  document.getElementById('rankLabel').textContent = rank;
  var ch=getChar();
  var chip=document.getElementById('charChip');
  if (ch) {
    chip.style.display='inline-flex';
    document.getElementById('charName').textContent=ch.name;
    document.getElementById('charMini').innerHTML=buildAvatarSVG(ch);
  } else chip.style.display='none';
  var st=save.streak||0;
  var sw=document.getElementById('streakWrap');
  if (st>=2) { sw.classList.remove('hidden'); document.getElementById('streakLabel').textContent=st; }
  else sw.classList.add('hidden');
  renderAvatarInto(document.getElementById('hubAvatarStage'), true);
  if (ch) {
    document.getElementById('hubCharName').textContent=ch.name;
    var hs=document.getElementById('hubStreak');
    if (st>=2) { hs.classList.remove('hidden'); hs.textContent='Streak x'+st; }
    else hs.classList.add('hidden');
    var parts=[];
    ['outfit','hat','pet','gear'].forEach(function(cat){ var it=getEquippedItem(cat); if(it) parts.push(it.emoji+' '+it.name); });
    document.getElementById('hubGear').textContent = parts.length ? parts.join(' | ') : 'Visit the Shop to equip items';
  }
}

function shuffle(a){ var x=a.slice(); for(var i=x.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=x[i];x[i]=x[j];x[j]=t;} return x; }
function show(id){
  ['viewChar','viewHub','viewHowto','viewShop','viewMission','viewSort','viewTimeline','viewComplete'].forEach(function(v){
    var el=document.getElementById(v); if(el) el.classList.toggle('hidden', v!==id);
  });
}
function rangesOverlap(a,b){ return a.yearStart<=b.yearEnd&&b.yearStart<=a.yearEnd; }
function clearlyBefore(a,b){ return a.yearEnd<b.yearStart; }
function clearlyAfter(a,b){ return a.yearStart>b.yearEnd; }

/* ---- Music: longer flowing upbeat loop ---- */
function noteFreq(n){ return n<=0?0:440*Math.pow(2,(n-69)/12); }
// Longer phrase with A and B sections, less toy-like
var MELODY_A = [72,0,74,76,76,0,74,72, 69,0,71,72,72,0,71,69, 67,69,71,72,74,72,71,69, 67,0,69,71,72,0,0,0];
var MELODY_B = [76,0,76,74,72,0,74,76, 79,0,76,74,72,0,71,69, 67,69,71,72,74,76,74,72, 71,0,69,67,69,0,0,0];
var MELODY_C = [72,74,76,79,76,74,72,0, 69,71,72,76,72,71,69,0, 67,69,71,74,71,69,67,0, 64,67,69,72,69,0,0,0];
var FULL_MELODY = MELODY_A.concat(MELODY_B).concat(MELODY_A).concat(MELODY_C);
var BASS_PAT = [48,0,0,0,48,0,52,0, 45,0,0,0,45,0,48,0, 43,0,0,0,43,0,47,0, 45,0,0,0,48,0,0,0];

function startMusic() {
  var ctx=ensureAudio();
  if(!ctx){ document.getElementById('musicBtn').textContent='Music: N/A'; return; }
  stopMusic(true);
  musicOn=true;
  document.getElementById('musicBtn').textContent='Music: On';
  var step=0, tempo=0.16;
  function tick(){
    if(!musicOn||!audioCtx) return;
    var t0=audioCtx.currentTime;
    var n=FULL_MELODY[step%FULL_MELODY.length];
    var b=BASS_PAT[step%BASS_PAT.length];
    if(n>0){
      var osc=audioCtx.createOscillator(), g=audioCtx.createGain();
      osc.type='triangle';
      osc.frequency.value=noteFreq(n);
      g.gain.setValueAtTime(0.0001,t0);
      g.gain.exponentialRampToValueAtTime(0.07,t0+0.02);
      g.gain.exponentialRampToValueAtTime(0.0001,t0+tempo*0.95);
      osc.connect(g); g.connect(audioCtx.destination);
      osc.start(t0); osc.stop(t0+tempo);
      // soft harmony third above sometimes
      if(step%8<3){
        var h=audioCtx.createOscillator(), hg=audioCtx.createGain();
        h.type='sine'; h.frequency.value=noteFreq(n+4);
        hg.gain.setValueAtTime(0.0001,t0);
        hg.gain.exponentialRampToValueAtTime(0.03,t0+0.02);
        hg.gain.exponentialRampToValueAtTime(0.0001,t0+tempo*0.9);
        h.connect(hg); hg.connect(audioCtx.destination);
        h.start(t0); h.stop(t0+tempo);
      }
    }
    if(b>0){
      var bass=audioCtx.createOscillator(), bg=audioCtx.createGain();
      bass.type='sine'; bass.frequency.value=noteFreq(b);
      bg.gain.setValueAtTime(0.0001,t0);
      bg.gain.exponentialRampToValueAtTime(0.06,t0+0.02);
      bg.gain.exponentialRampToValueAtTime(0.0001,t0+tempo*1.8);
      bass.connect(bg); bg.connect(audioCtx.destination);
      bass.start(t0); bass.stop(t0+tempo*2);
    }
    step++;
    musicTimer=setTimeout(tick, tempo*1000);
  }
  tick();
}
function stopMusic(silent){
  musicOn=false;
  if(musicTimer){ clearTimeout(musicTimer); musicTimer=null; }
  if(!silent) document.getElementById('musicBtn').textContent='Music: Off';
}
document.getElementById('musicBtn').addEventListener('click', function(){
  ensureAudio();
  if(musicOn) stopMusic(); else startMusic();
});

/* Character select */
function renderCharSelect(){
  var grid=document.getElementById('charGrid'); grid.innerHTML='';
  CHARACTERS.forEach(function(ch){
    var b=document.createElement('button'); b.type='button';
    b.className='char-card'+(selectedCharId===ch.id?' selected':'');
    var prevC=save.character, prevE=save.equipped;
    save.character=ch.id; save.equipped={outfit:null,hat:null,pet:null,gear:null};
    var svg=buildAvatarSVG(ch);
    save.character=prevC; save.equipped=prevE;
    b.innerHTML='<div class="avatar-stage" style="width:110px;height:145px;margin:0 auto">'+svg+'</div>'+
      '<div class="name">'+ch.name+'</div><div class="blurb">'+ch.blurb+'</div>';
    b.addEventListener('click', function(){ selectedCharId=ch.id; renderCharSelect(); document.getElementById('confirmCharBtn').disabled=false; });
    grid.appendChild(b);
  });
  document.getElementById('confirmCharBtn').disabled=!selectedCharId;
  show('viewChar');
}
document.getElementById('confirmCharBtn').addEventListener('click', function(){
  if(!selectedCharId) return;
  ensureAudio();
  save.character=selectedCharId; persist(); renderHub();
});
document.getElementById('changeCharBtn').addEventListener('click', function(){ selectedCharId=save.character; renderCharSelect(); });

function renderHub(){
  if(!save.character){ renderCharSelect(); return; }
  updateHUD();
  var grid=document.getElementById('modeGrid'); grid.innerHTML='';
  var orderBtn=document.createElement('button'); orderBtn.type='button'; orderBtn.className='mode-card featured';
  orderBtn.innerHTML='<div class="name">Order Five</div><div class="meta">Sort 5 events. Relative scoring. Play again without leaving.</div>';
  orderBtn.addEventListener('click', startSortFive); grid.appendChild(orderBtn);
  var packs=[
    {id:'mixed',name:'Full Timeline Run',meta:'Clue missions across all eras',filter:function(){return true;}},
    {id:'ancient',name:'Ancient World',meta:'Clue pack - early history',filter:function(e){return e.era==='Ancient';}},
    {id:'classical',name:'Classical World',meta:'Clue pack - Greece, Rome, Church',filter:function(e){return e.era==='Classical';}},
    {id:'medieval',name:'Medieval World',meta:'Clue pack - wider Middle Ages',filter:function(e){return e.era==='Medieval';}},
    {id:'earlymod',name:'Renaissance and Exploration',meta:'Clue pack - reform and oceans',filter:function(e){return e.era==='Renaissance'||e.era==='Exploration';}},
    {id:'modern',name:'Modern World',meta:'Clue pack - revolutions to now',filter:function(e){return e.era==='Modern';}},
    {id:'review',name:'Review Learned',meta:'Clue pack from learned events',filter:function(e){return !!save.sealed[e.id];}}
  ];
  packs.forEach(function(packDef){
    var pool=EVENTS.filter(packDef.filter);
    if(packDef.id==='review'&&pool.length<2) return;
    var btn=document.createElement('button'); btn.type='button'; btn.className='mode-card';
    btn.innerHTML='<div class="name">'+packDef.name+'</div><div class="meta">'+packDef.meta+'<br/>'+pool.length+' events</div>';
    btn.addEventListener('click', function(){ startPack(packDef); });
    grid.appendChild(btn);
  });
  show('viewHub');
}
document.getElementById('howtoBtn').addEventListener('click', function(){ show('viewHowto'); });
document.getElementById('howtoBackBtn').addEventListener('click', renderHub);

function renderShop(){
  document.getElementById('shopCoins').textContent=save.coins||0;
  renderAvatarInto(document.getElementById('shopAvatarStage'), true);
  var tabs=document.getElementById('shopTabs'); tabs.innerHTML='';
  ['outfit','hat','pet','gear'].forEach(function(cat){
    var b=document.createElement('button'); b.type='button'; b.className=shopCat===cat?'active':'';
    b.textContent=cat.charAt(0).toUpperCase()+cat.slice(1);
    b.addEventListener('click', function(){ shopCat=cat; renderShop(); }); tabs.appendChild(b);
  });
  var grid=document.getElementById('shopGrid'); grid.innerHTML='';
  SHOP.filter(function(s){return s.cat===shopCat;}).forEach(function(item){
    var owned=(save.owned||[]).indexOf(item.id)>=0;
    var equipped=save.equipped&&save.equipped[item.cat]===item.id;
    var div=document.createElement('div');
    div.className='shop-item'+(owned?' owned':'')+(equipped?' equipped':'');
    div.innerHTML='<div class="emoji">'+item.emoji+'</div><div class="name">'+item.name+'</div><div class="price">'+(owned?(equipped?'Equipped':'Owned - equip'):(item.price+' coins'))+'</div>';
    div.addEventListener('click', function(){
      if(!owned){
        if((save.coins||0)<item.price){ alert('Not enough coins!'); return; }
        save.coins-=item.price; save.owned=save.owned||[]; save.owned.push(item.id);
        save.equipped=save.equipped||{}; save.equipped[item.cat]=item.id; persist(); renderShop();
      } else {
        save.equipped=save.equipped||{};
        save.equipped[item.cat]=(save.equipped[item.cat]===item.id)?null:item.id;
        persist(); renderShop();
      }
    });
    grid.appendChild(div);
  });
  show('viewShop');
}
document.getElementById('shopBtn').addEventListener('click', renderShop);
document.getElementById('shopBackBtn').addEventListener('click', renderHub);

function startPack(packDef){
  pack=packDef;
  var pool=shuffle(EVENTS.filter(packDef.filter));
  if(packDef.id!=='review') pool=pool.filter(function(e){return !save.sealed[e.id];}).concat(pool.filter(function(e){return !!save.sealed[e.id];}));
  queue=pool.slice(0,Math.min(8,pool.length)); qIndex=0;
  if(!queue.length){ alert('Not enough events.'); return; }
  startMission();
}
function startMission(){
  if(qIndex>=queue.length){
    document.getElementById('completeTitle').textContent='Pack complete!';
    document.getElementById('completeBody').textContent='Finished '+queue.length+' missions. Coins: '+save.coins+'. Learned events raise your rank.';
    show('viewComplete'); return;
  }
  current=queue[qIndex]; locked=false; pendingStreakStory=null;
  document.getElementById('missionMeta').textContent=pack.name+' - Mission '+(qIndex+1)+' of '+queue.length;
  document.getElementById('missionTitle').textContent='Clue from the Archives';
  document.getElementById('missionClue').textContent='"'+current.clue+'"';
  var dots=document.getElementById('missionDots'); dots.innerHTML='';
  for(var i=0;i<queue.length;i++){ var s=document.createElement('span'); if(i<qIndex)s.className='done'; if(i===qIndex)s.className='current'; dots.appendChild(s); }
  var sameEra=EVENTS.filter(function(e){return e.id!==current.id&&e.era===current.era;});
  var pool=sameEra.length>=3?sameEra:EVENTS.filter(function(e){return e.id!==current.id;});
  var opts=shuffle([current].concat(shuffle(pool).slice(0,3)));
  var box=document.getElementById('choices'); box.innerHTML='';
  document.getElementById('chooseFeedback').textContent=''; document.getElementById('chooseFeedback').className='feedback';
  document.getElementById('stepContinue').classList.add('hidden');
  opts.forEach(function(ev){
    var b=document.createElement('button'); b.type='button'; b.className='choice'; b.textContent=ev.title;
    b.addEventListener('click', function(){ onChoose(ev,b); }); box.appendChild(b);
  });
  document.getElementById('stepChoose').classList.remove('hidden');
  document.getElementById('stepOrder').classList.add('hidden');
  document.getElementById('stepMap').classList.add('hidden');
  document.getElementById('stepStory').classList.add('hidden');
  document.getElementById('courierStory').classList.add('hidden');
  show('viewMission');
}
function showContinue(label,fn){
  var row=document.getElementById('stepContinue'); row.classList.remove('hidden');
  var btn=document.getElementById('continueBtn'); btn.textContent=label;
  btn.onclick=function(){ row.classList.add('hidden'); fn(); };
}
function onChoose(ev,btn){
  if(locked) return; locked=true;
  var buttons=document.getElementById('choices').children;
  for(var i=0;i<buttons.length;i++) buttons[i].disabled=true;
  var fb=document.getElementById('chooseFeedback');
  if(ev.id===current.id){
    btn.classList.add('correct'); fb.textContent='Correct! +5 coins.'; fb.className='feedback good';
    save.stars=(save.stars||0)+1; addCoins(5); registerCorrect();
  } else {
    btn.classList.add('wrong');
    for(var i=0;i<buttons.length;i++) if(buttons[i].textContent===current.title) buttons[i].classList.add('correct');
    fb.textContent='Not quite. It was: '+current.title+'. -2 coins.'; fb.className='feedback bad';
    loseCoins(2); registerMiss();
  }
  showContinue('Continue to placement', showOrderStep);
}
function pickAnchors(event){
  var same=EVENTS.filter(function(e){return e.id!==event.id&&e.era===event.era;});
  var pool=(same.length>=3?same:EVENTS.filter(function(e){return e.id!==event.id;})).slice();
  var earlier=pool.filter(function(e){return clearlyBefore(e,event);}).sort(function(a,b){return b.yearEnd-a.yearEnd;});
  var later=pool.filter(function(e){return clearlyAfter(e,event);}).sort(function(a,b){return a.yearStart-b.yearStart;});
  var overlapping=pool.filter(function(e){return rangesOverlap(e,event);});
  var anchors=[];
  if(earlier.length) anchors.push(earlier[0]);
  if(later.length) anchors.push(later[0]);
  if(earlier.length>1) anchors.push(earlier[1]);
  else if(later.length>1) anchors.push(later[1]);
  else if(overlapping.length) anchors.push(overlapping[0]);
  var rest=shuffle(pool.filter(function(e){return anchors.indexOf(e)<0;}));
  while(anchors.length<3&&rest.length) anchors.push(rest.pop());
  return anchors.slice(0,3).sort(function(a,b){return a.yearStart-b.yearStart;});
}
function showOrderStep(){
  locked=false;
  document.getElementById('stepChoose').classList.add('hidden');
  document.getElementById('stepOrder').classList.remove('hidden');
  document.getElementById('orderFeedback').textContent=''; document.getElementById('orderFeedback').className='feedback';
  document.getElementById('stepContinue').classList.add('hidden');
  var anchors=pickAnchors(current);
  var list=document.getElementById('orderList'); list.innerHTML='';
  anchors.forEach(function(a){
    var row=document.createElement('div'); row.className='order-item';
    var ov=rangesOverlap(a,current)?' - overlaps':'';
    row.innerHTML='<div class="date">'+a.yearLabel+'</div><div class="card">'+a.title+'<div class="muted" style="font-size:0.72rem;margin-top:2px">'+a.era+ov+'</div></div>';
    list.appendChild(row);
  });
  var ordered=anchors.slice().sort(function(a,b){return a.yearStart-b.yearStart;});
  var positions=[];
  positions.push({label:'Clearly before '+ordered[0].title, ok:clearlyBefore(current,ordered[0])});
  for(var i=0;i<ordered.length-1;i++){
    var L=ordered[i],R=ordered[i+1];
    positions.push({label:'Between '+L.title+' and '+R.title, ok:clearlyAfter(current,L)&&clearlyBefore(current,R)});
  }
  positions.push({label:'Clearly after '+ordered[ordered.length-1].title, ok:clearlyAfter(current,ordered[ordered.length-1])});
  ordered.forEach(function(a){ if(rangesOverlap(a,current)) positions.push({label:'Overlaps with '+a.title, ok:true}); });
  if(!positions.some(function(p){return p.ok;})){
    if(clearlyBefore(current,ordered[0])) positions[0].ok=true;
    else if(clearlyAfter(current,ordered[ordered.length-1])) positions[ordered.length].ok=true;
    else positions[Math.min(1,positions.length-1)].ok=true;
  }
  var correct=positions.filter(function(p){return p.ok;});
  var wrong=shuffle(positions.filter(function(p){return !p.ok;})).slice(0,Math.max(0,4-correct.length));
  var showPos=shuffle(correct.concat(wrong));
  var row=document.getElementById('insertRow'); row.innerHTML='';
  showPos.forEach(function(pos){
    var b=document.createElement('button'); b.type='button'; b.className='insert-btn'; b.textContent=pos.label;
    b.addEventListener('click', function(){ onOrder(pos,b,showPos); }); row.appendChild(b);
  });
}
function onOrder(pos,btn,allPos){
  if(locked) return; locked=true;
  var buttons=document.getElementById('insertRow').children;
  for(var i=0;i<buttons.length;i++) buttons[i].disabled=true;
  var fb=document.getElementById('orderFeedback');
  if(pos.ok){
    btn.classList.add('correct'); fb.textContent='Good placement. +5 coins. '+current.title+': '+current.yearLabel;
    fb.className='feedback good'; save.stars=(save.stars||0)+1; addCoins(5); registerCorrect();
  } else {
    btn.classList.add('wrong');
    for(var i=0;i<buttons.length;i++) if(allPos[i]&&allPos[i].ok) buttons[i].classList.add('correct');
    fb.textContent=current.title+' spans '+current.yearLabel+'. -2 coins.'; fb.className='feedback bad';
    loseCoins(2); registerMiss();
  }
  showContinue('Continue to map', showMapStep);
}
function showMapStep(){
  locked=false;
  document.getElementById('stepOrder').classList.add('hidden');
  document.getElementById('stepMap').classList.remove('hidden');
  document.getElementById('mapFeedback').textContent=''; document.getElementById('mapFeedback').className='feedback';
  document.getElementById('mapPin').classList.remove('show');
  document.getElementById('stepContinue').classList.add('hidden');
    var correct=REGIONS[0];
  for(var i=0;i<REGIONS.length;i++) if(REGIONS[i].id===current.region) correct=REGIONS[i];
  var opts=shuffle([correct].concat(shuffle(REGIONS.filter(function(r){return r.id!==correct.id;})).slice(0,3)));
  var box=document.getElementById('mapRegions'); box.innerHTML='';
  opts.forEach(function(r){
    var b=document.createElement('button'); b.type='button'; b.textContent=r.label;
    b.addEventListener('click', function(){ onMap(r,correct,b); }); box.appendChild(b);
  });
}
function onMap(chosen,correct,btn){
  if(locked) return; locked=true;
  var buttons=document.getElementById('mapRegions').children;
  for(var i=0;i<buttons.length;i++) buttons[i].disabled=true;
  var fb=document.getElementById('mapFeedback');
  var pin=document.getElementById('mapPin');
  pin.style.left=correct.pin[0]+'%'; pin.style.top=correct.pin[1]+'%'; pin.classList.add('show');
  if(chosen.id===correct.id){
    btn.classList.add('correct'); fb.textContent='Mapped! +5 coins.'; fb.className='feedback good';
    save.stars=(save.stars||0)+1; addCoins(5); registerCorrect();
  } else {
    btn.classList.add('wrong');
    for(var i=0;i<buttons.length;i++) if(buttons[i].textContent===correct.label) buttons[i].classList.add('correct');
    fb.textContent='Best fit: '+correct.label+'. -2 coins.'; fb.className='feedback bad';
    loseCoins(2); registerMiss();
  }
  if(!save.sealed[current.id]) save.sealed[current.id]=true;
  persist();
  showContinue('Read the story', showStory);
}
function showStory(){
  document.getElementById('stepMap').classList.add('hidden');
  document.getElementById('stepStory').classList.remove('hidden');
  document.getElementById('stepContinue').classList.add('hidden');
  document.getElementById('storyTitle').textContent=current.title;
  var regionLabel='';
  for(var i=0;i<REGIONS.length;i++) if(REGIONS[i].id===current.region) regionLabel=REGIONS[i].label;
  document.getElementById('storyWhen').textContent=current.yearLabel+' - '+current.era+' - '+regionLabel+' - '+(KINDS[current.kind]||'');
  document.getElementById('storyWhat').textContent=current.what;
  document.getElementById('storyWhy').textContent='Why it matters: '+current.why;
  var cs=document.getElementById('courierStory');
  if(pendingStreakStory){
    document.getElementById('courierStoryTitle').textContent=pendingStreakStory.title;
    document.getElementById('courierStoryBody').textContent=pendingStreakStory.body;
    cs.classList.remove('hidden');
    pendingStreakStory=null;
  } else cs.classList.add('hidden');
  document.getElementById('nextBtn').textContent=qIndex>=queue.length-1?'Finish pack':'Next mission';
}

/* Order Five */
function lisLength(idxs){
  var tails=[];
  for(var i=0;i<idxs.length;i++){
    var x=idxs[i], lo=0, hi=tails.length;
    while(lo<hi){ var mid=(lo+hi)>>1; if(tails[mid]<x) lo=mid+1; else hi=mid; }
    if(lo===tails.length) tails.push(x); else tails[lo]=x;
  }
  return tails.length;
}
function startSortFive(){
  sortItems=shuffle(EVENTS).slice(0,5);
  document.getElementById('sortMeta').textContent='Order Five - oldest at top';
  document.getElementById('sortFeedback').textContent=''; document.getElementById('sortFeedback').className='feedback';
  document.getElementById('sortCheckBtn').disabled=false;
  document.getElementById('sortCheckBtn').classList.remove('hidden');
  document.getElementById('sortAgainBtn').classList.add('hidden');
  renderSortList(); show('viewSort');
}
function renderSortList(){
  var ul=document.getElementById('sortList'); ul.innerHTML='';
  sortItems.forEach(function(ev,i){
    var li=document.createElement('li');
    li.innerHTML='<span class="num">'+(i+1)+'</span><span class="title">'+ev.title+'</span><span class="move">'+
      '<button type="button" data-dir="up"'+(i===0?' disabled':'')+'>Up</button>'+
      '<button type="button" data-dir="down"'+(i===sortItems.length-1?' disabled':'')+'>Down</button></span>';
    li.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click', function(){
        var dir=b.getAttribute('data-dir'); var j=dir==='up'?i-1:i+1;
        if(j<0||j>=sortItems.length) return;
        var t=sortItems[i]; sortItems[i]=sortItems[j]; sortItems[j]=t; renderSortList();
      });
    });
    ul.appendChild(li);
  });
}
document.getElementById('sortCheckBtn').addEventListener('click', function(){
  var correct=sortItems.slice().sort(function(a,b){ return a.yearStart-b.yearStart||a.yearEnd-b.yearEnd; });
  var rank={}; correct.forEach(function(e,i){ rank[e.id]=i; });
  var idxs=sortItems.map(function(e){ return rank[e.id]; });
  var lis=lisLength(idxs);
  var good=0,total=0;
  for(var i=0;i<sortItems.length;i++) for(var j=i+1;j<sortItems.length;j++){ total++; if(rank[sortItems[i].id]<rank[sortItems[j].id]) good++; }
  var dp=idxs.map(function(){return 1;}); var parent=idxs.map(function(){return -1;});
  for(var i=0;i<idxs.length;i++) for(var j=0;j<i;j++) if(idxs[j]<idxs[i]&&dp[j]+1>dp[i]){ dp[i]=dp[j]+1; parent[i]=j; }
  var end=0; for(var i=1;i<dp.length;i++) if(dp[i]>=dp[end]) end=i;
  var lisSet={}; while(end>=0){ lisSet[end]=true; end=parent[end]; }
  var lisEls=document.getElementById('sortList').children;
  for(var i=0;i<sortItems.length;i++){
    lisEls[i].classList.remove('right','wrong');
    if(lisSet[i]) lisEls[i].classList.add('right'); else lisEls[i].classList.add('wrong');
    lisEls[i].querySelector('.title').innerHTML=sortItems[i].title+'<div class="muted" style="font-size:0.75rem">'+sortItems[i].yearLabel+'</div>';
  }
  var pairPct=total?good/total:0;
  var coins= lis===5 ? 15 : Math.max(2, Math.round(lis*2.5+pairPct*5));
  var fb=document.getElementById('sortFeedback');
  if(lis===5){ fb.textContent='Perfect order! +15 coins.'; fb.className='feedback good'; save.stars=(save.stars||0)+3; registerCorrect(); }
  else {
    fb.textContent='Relative score: '+lis+'/5 longest correct chain ('+good+'/'+total+' pairs). +'+coins+' coins.';
    fb.className='feedback bad'; if(lis>=3) save.stars=(save.stars||0)+1; registerMiss();
  }
  addCoins(coins);
  sortItems.forEach(function(e){ save.sealed[e.id]=true; });
  persist();
  document.getElementById('sortCheckBtn').disabled=true;
  document.getElementById('sortAgainBtn').classList.remove('hidden');
});
document.getElementById('sortAgainBtn').addEventListener('click', startSortFive);
document.getElementById('sortHubBtn').addEventListener('click', renderHub);

function renderTimeline(){
  var host=document.getElementById('timelineList'); host.innerHTML='';
  var eras=['Ancient','Classical','Medieval','Renaissance','Exploration','Modern'];
  var sorted=EVENTS.slice().sort(function(a,b){return a.yearStart-b.yearStart;});
  eras.forEach(function(era){
    var group=sorted.filter(function(e){return e.era===era;}); if(!group.length) return;
    var h=document.createElement('h3'); h.textContent=era; h.style.cssText='color:var(--accent2);margin:16px 0 8px;font-size:1.05rem'; host.appendChild(h);
    group.forEach(function(e){
      var div=document.createElement('div');
      div.style.cssText='display:grid;grid-template-columns:110px 1fr;gap:8px;padding:8px 0;border-bottom:1px solid var(--border);font-size:0.85rem';
      var sealed=save.sealed[e.id]?'* ':'';
      div.innerHTML='<div style="color:var(--accent2)">'+e.yearLabel+'</div><div><strong style="color:var(--text)">'+sealed+e.title+'</strong><div class="muted">'+e.region+' - '+(KINDS[e.kind]||e.kind)+'</div></div>';
      host.appendChild(div);
    });
  });
  show('viewTimeline');
}
document.getElementById('timelineBtn').addEventListener('click', renderTimeline);
document.getElementById('timelineBackBtn').addEventListener('click', renderHub);
document.getElementById('nextBtn').addEventListener('click', function(){ qIndex++; startMission(); });
document.getElementById('hubBtn').addEventListener('click', renderHub);
document.getElementById('completeHubBtn').addEventListener('click', renderHub);
document.getElementById('resetBtn').addEventListener('click', function(){
  if(confirm('Reset all progress, coins, and shop items?')){ save=defaultSave(); persist(); selectedCharId=null; renderCharSelect(); }
});

if(save.character) renderHub(); else renderCharSelect();
