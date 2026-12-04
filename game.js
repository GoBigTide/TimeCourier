const EVENTS = [{"id": "creation", "title": "Creation and the Fall", "yearStart": -4000, "yearEnd": -4000, "year": -4000, "yearLabel": "Beginning", "region": "global", "era": "Ancient", "kind": "turning", "clue": "The timeline opens with the making of the world—and a tragic turn in a garden.", "what": "God creates the heavens, the earth, and all living things, culminating in human beings made in His image; sin enters through the Fall.", "why": "The beginning of the world and of the biblical timeline."}, {"id": "writing", "title": "Invention of Writing", "yearStart": -3500, "yearEnd": -3000, "year": -3250, "yearLabel": "c. 3500–3000 BC", "region": "near_east", "era": "Ancient", "kind": "tech", "clue": "Marks on clay begin to record language.", "what": "Writing systems emerge (cuneiform, hieroglyphs), beginning recorded history.", "why": "Allows laws, literature, and memory beyond a single lifetime."}, {"id": "sumer", "title": "Mesopotamia and Sumer", "yearStart": -3500, "yearEnd": -1800, "year": -2650, "yearLabel": "c. 3500–1800 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "Between two rivers, cities rise with writing on clay and early kings.", "what": "Sumerian city-states develop cuneiform, cities, and early law.", "why": "A cradle of civilization—writing and urban life take root."}, {"id": "egypt", "title": "Egyptians", "yearStart": -3100, "yearEnd": -1070, "year": -2085, "yearLabel": "c. 3100–1070 BC", "region": "africa", "era": "Ancient", "kind": "people", "clue": "A long river kingdom of pharaohs, pyramids, and preparation for the afterlife.", "what": "Egypt unites along the Nile and builds a culture lasting millennia.", "why": "One of the longest-lasting ancient civilizations."}, {"id": "indus", "title": "Indus River Valley Civilization", "yearStart": -3000, "yearEnd": -1750, "year": -2375, "yearLabel": "c. 3000–1750 BC", "region": "asia", "era": "Ancient", "kind": "people", "clue": "In South Asia, planned cities rise along a great river—then fade for ages.", "what": "Harappan cities show advanced planning, drains, and trade.", "why": "Civilization was not only in Egypt and Mesopotamia."}, {"id": "flood-babel", "title": "The Flood and the Tower of Babel", "yearStart": -2400, "yearEnd": -2200, "year": -2300, "yearLabel": "Early biblical history", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "Judgment by water, then a tower and confused languages as people scatter.", "what": "God judges the world by a flood, preserving Noah’s family in the ark. Later, at Babel, languages are confused and peoples scatter.", "why": "Judgment, mercy, and the spreading of nations after the Flood."}, {"id": "minoans", "title": "Minoans and Mycenaeans", "yearStart": -2000, "yearEnd": -1200, "year": -1600, "yearLabel": "c. 2000–1200 BC", "region": "europe", "era": "Ancient", "kind": "people", "clue": "Palace builders on Crete and mainland Greece before classical Greece.", "what": "Minoans and Mycenaeans build palaces and early Greek culture.", "why": "Forerunners of later Greek civilization."}, {"id": "patriarchs", "title": "Patriarchs of Israel", "yearStart": -2000, "yearEnd": -1800, "year": -1900, "yearLabel": "c. 2000–1800 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "Abraham, Isaac, and Jacob—promises, journeys, and a family that becomes a nation.", "what": "Abraham, Isaac, and Jacob receive God’s promises and sojourn in Canaan and Egypt. From this family God forms the nation of Israel.", "why": "Foundation of Israel’s covenant story."}, {"id": "kush", "title": "Kingdom of Kush", "yearStart": -2000, "yearEnd": 350, "year": -825, "yearLabel": "c. 2000 BC–AD 350", "region": "africa", "era": "Ancient", "kind": "people", "clue": "South of Egypt, a Nubian kingdom rules, trades, and sometimes conquers northward.", "what": "Kush in Nubia trades with and sometimes rules Egypt; later Meroë is a major African center.", "why": "Shows Africa’s deep role in ancient power politics."}, {"id": "babylonians", "title": "Babylonians", "yearStart": -1800, "yearEnd": -539, "year": -1170, "yearLabel": "c. 1800–539 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "Home of famous law codes and the empire that carries Judah into exile.", "what": "Babylon rises more than once—law, learning, and the conquest of Jerusalem.", "why": "Central to ancient law and the biblical exile."}, {"id": "hittites", "title": "Hittites and Canaanites", "yearStart": -1700, "yearEnd": -1200, "year": -1450, "yearLabel": "c. 2000–1200 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "Powerful peoples of Anatolia and Canaan whom Israel later meets in the land.", "what": "Hittites build an Anatolian empire; Canaanite cultures fill the Levant.", "why": "Key neighbors in the biblical and Near Eastern story."}, {"id": "shang", "title": "China’s Shang Dynasty", "yearStart": -1600, "yearEnd": -1046, "year": -1323, "yearLabel": "c. 1600–1046 BC", "region": "asia", "era": "Ancient", "kind": "people", "clue": "In East Asia, a dynasty writes on oracle bones and casts ritual bronze.", "what": "The Shang rule early China with writing, bronze, and royal ritual.", "why": "A foundation of Chinese civilization."}, {"id": "exodus", "title": "Israelite Exodus and Desert Wandering", "yearStart": -1446, "yearEnd": -1400, "year": -1423, "yearLabel": "c. 1446 BC", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "Slaves leave a river empire, cross water, and learn covenant life in the wilderness.", "what": "Moses leads Israel out of slavery in Egypt. The Passover, the crossing of the sea, and the covenant at Sinai follow, then years of wilderness wandering.", "why": "Israel’s great rescue and the giving of the law."}, {"id": "conquest", "title": "Israelite Conquest and Judges", "yearStart": -1400, "yearEnd": -1050, "year": -1225, "yearLabel": "c. 1406–1050 BC", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "After the wilderness, a people enter the land—then cycle through judges.", "what": "Under Joshua, Israel enters and takes the land of Canaan. In the generations that follow, judges rise to deliver the people in times of crisis.", "why": "Bridge between Moses and the age of kings."}, {"id": "phoenicians", "title": "Phoenicians and the Alphabet", "yearStart": -1200, "yearEnd": -500, "year": -850, "yearLabel": "c. 1200–500 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "Sea traders spread a simple alphabet that others will adapt.", "what": "Phoenician merchants carry goods and an alphabet across the Mediterranean.", "why": "Their script influences Greek and later alphabets."}, {"id": "greek-dark", "title": "Greek Dark Ages", "yearStart": -1100, "yearEnd": -800, "year": -950, "yearLabel": "c. 1100–800 BC", "region": "europe", "era": "Ancient", "kind": "turning", "clue": "After palace civilizations fall, Greece enters centuries of quieter struggle.", "what": "Literacy and palace culture decline before later Greek recovery.", "why": "The trough before the rise of classical Greece."}, {"id": "united-kingdom", "title": "Israel’s United Kingdom", "yearStart": -1050, "yearEnd": -931, "year": -991, "yearLabel": "c. 1050–931 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "Saul, David, and Solomon rule one kingdom from Jerusalem.", "what": "The united monarchy peaks under David and Solomon, including the first Temple.", "why": "High point of ancient Israel’s political life."}, {"id": "israel-divides", "title": "Israel Divides into Two Kingdoms", "yearStart": -931, "yearEnd": -931, "year": -931, "yearLabel": "c. 931 BC", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "After Solomon, the north breaks away—two kingdoms where there was one.", "what": "The kingdom splits into Israel (north) and Judah (south).", "why": "Frames the rest of Old Testament political history."}, {"id": "assyrians", "title": "Assyrians", "yearStart": -900, "yearEnd": -612, "year": -756, "yearLabel": "c. 1900–612 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "A feared Mesopotamian empire of iron, sieges, and mass deportations.", "what": "Assyria dominates with military might and relocates conquered peoples.", "why": "Destroys northern Israel and reshapes the Near East."}, {"id": "carthage", "title": "Carthage", "yearStart": -814, "yearEnd": -146, "year": -480, "yearLabel": "c. 814–146 BC", "region": "africa", "era": "Ancient", "kind": "people", "clue": "A Phoenician colony becomes Rome’s great western rival.", "what": "Carthage dominates western Mediterranean trade until destroyed after the Punic Wars.", "why": "Explains why Rome fought so hard for the sea."}, {"id": "homer", "title": "Homer and Hesiod", "yearStart": -800, "yearEnd": -700, "year": -750, "yearLabel": "c. 800–700 BC", "region": "europe", "era": "Ancient", "kind": "people", "clue": "Poets sing of gods, heroes, and the moral order of early Greece.", "what": "Homeric epics and Hesiod’s poems shape Greek education and myth.", "why": "Foundation texts of Greek literature."}, {"id": "rome-founded", "title": "Rome Founded by Romulus and Remus", "yearStart": -753, "yearEnd": -753, "year": -753, "yearLabel": "753 BC", "region": "europe", "era": "Ancient", "kind": "people", "clue": "Legend says twins and a wolf stand at the birth of a city on seven hills.", "what": "According to Roman tradition, Romulus founds the city of Rome on the Palatine in 753 BC.", "why": "The traditional founding date of the city that will dominate the Mediterranean."}, {"id": "israel-falls", "title": "Israel Falls to Assyria", "yearStart": -722, "yearEnd": -722, "year": -722, "yearLabel": "722 BC", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "The northern kingdom is crushed; many are led away.", "what": "Assyria conquers Samaria and deports Israelites.", "why": "End of the northern kingdom."}, {"id": "judah-falls", "title": "Judah Falls to Babylon; Temple Destroyed", "yearStart": -586, "yearEnd": -586, "year": -586, "yearLabel": "586 BC", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "Jerusalem falls; the Temple burns; exile begins.", "what": "Babylon destroys Jerusalem and the Temple and exiles many from Judah.", "why": "Defining catastrophe and turning point for the Jewish people."}, {"id": "babylonian-exile", "title": "Babylonian Exile", "yearStart": -586, "yearEnd": -538, "year": -562, "yearLabel": "586–538 BC", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "Judah’s people live in exile until a new empire lets them go home.", "what": "After Jerusalem’s fall, many Judeans live in Babylon until Persia allows return.", "why": "Transforms Jewish life, Scripture, and hope."}, {"id": "laozi-confucius-buddha", "title": "Lao-Tzu, Confucius, and Buddha", "yearStart": -550, "yearEnd": -450, "year": -500, "yearLabel": "c. 6th–5th c. BC", "region": "asia", "era": "Ancient", "kind": "people", "clue": "In the same broad age, teachers in China and India reshape how people seek wisdom.", "what": "Confucius and Laozi shape Chinese thought; the Buddha teaches in India.", "why": "Major non-Western wisdom traditions take classic form—roughly concurrent with late Judah and early Greece."}, {"id": "achaemenid", "title": "Achaemenid Persian Empire", "yearStart": -550, "yearEnd": -330, "year": -440, "yearLabel": "c. 550–330 BC", "region": "near_east", "era": "Ancient", "kind": "people", "clue": "From Cyrus to Darius, a vast empire links the Indus to the Mediterranean.", "what": "The Achaemenid Persians build the ancient world’s greatest empire before Alexander. Persia also frames much of the later Old Testament story.", "why": "Essential for Greece, Israel’s return, and Alexander."}, {"id": "persia-return", "title": "Babylon Falls to Persia; Jews Return", "yearStart": -539, "yearEnd": -516, "year": -528, "yearLabel": "539–516 BC", "region": "near_east", "era": "Ancient", "kind": "turning", "clue": "A new empire takes Babylon; exiles may go home and rebuild.", "what": "Cyrus of Persia conquers Babylon; Jews return and rebuild the Temple.", "why": "Ends the Babylonian exile."}, {"id": "roman-republic", "title": "Roman Republic", "yearStart": -509, "yearEnd": -27, "year": -268, "yearLabel": "c. 509–27 BC", "region": "europe", "era": "Classical", "kind": "people", "clue": "Romans expel kings and build a republic of senate, assemblies, and struggle.", "what": "The Republic expands through Italy and beyond before giving way to empire.", "why": "Model and warning for later republics."}, {"id": "golden-greece", "title": "Golden Age of Greece", "yearStart": -500, "yearEnd": -400, "year": -450, "yearLabel": "c. 500–400 BC", "region": "europe", "era": "Classical", "kind": "people", "clue": "Athens shines with drama, democracy experiments, and philosophers.", "what": "Classical Greece produces art, philosophy, and political ideas still studied today.", "why": "Fountainhead of Western thought."}, {"id": "peloponnesian", "title": "Peloponnesian Wars", "yearStart": -431, "yearEnd": -404, "year": -418, "yearLabel": "431–404 BC", "region": "europe", "era": "Classical", "kind": "turning", "clue": "Greek city-states tear at each other; Athens and Sparta lead opposing leagues.", "what": "Long wars weaken Greece and end Athenian supremacy.", "why": "Shows the cost of Greek disunity."}, {"id": "alexander", "title": "Persia Falls to Alexander the Great", "yearStart": -336, "yearEnd": -323, "year": -330, "yearLabel": "336–323 BC (Gaugamela 331)", "region": "near_east", "era": "Classical", "kind": "turning", "clue": "A young Macedonian king topples Persia and carries Greek culture east.", "what": "Alexander conquers Persia (Gaugamela 331; collapse soon after) and spreads Hellenistic culture.", "why": "Links East and West in a Greek-speaking world."}, {"id": "mauryan", "title": "India’s Mauryan Empire", "yearStart": -321, "yearEnd": -185, "year": -253, "yearLabel": "c. 321–185 BC", "region": "asia", "era": "Classical", "kind": "people", "clue": "In India an empire unites vast lands; one king turns toward Buddhist ideals.", "what": "The Mauryan Empire peaks under Ashoka after bloody conquest.", "why": "Early example of large-scale Indian imperial rule."}, {"id": "mayans", "title": "Mayans of Mesoamerica", "yearStart": -300, "yearEnd": 900, "year": 300, "yearLabel": "c. 300 BC–AD 900", "region": "americas", "era": "Classical", "kind": "people", "clue": "In Mesoamerica, cities raise temples and track the heavens with precision.", "what": "Maya civilization builds cities, writing, and advanced calendars.", "why": "A major classical civilization of the Americas—overlapping Rome in time."}, {"id": "punic", "title": "Punic Wars", "yearStart": -264, "yearEnd": -146, "year": -205, "yearLabel": "264–146 BC", "region": "europe", "era": "Classical", "kind": "turning", "clue": "Rome and Carthage fight three wars for the western Mediterranean.", "what": "Rome destroys Carthage and rules the western sea.", "why": "Clears the path for Rome’s empire."}, {"id": "rome-greece", "title": "Rome Conquers Greece", "yearStart": -146, "yearEnd": -146, "year": -146, "yearLabel": "146 BC", "region": "europe", "era": "Classical", "kind": "turning", "clue": "The republic that beat Carthage also masters the Greek world.", "what": "Rome absorbs Greece; Greek culture deeply influences Rome.", "why": "Greece conquered, yet culturally conquers Rome."}, {"id": "caesar", "title": "Julius Caesar", "yearStart": -49, "yearEnd": -44, "year": -47, "yearLabel": "100–44 BC", "region": "europe", "era": "Classical", "kind": "people", "clue": "A general crosses a small river, wins civil war, and dies on the Ides of March.", "what": "Caesar ends the Republic in practice; his assassination shocks Rome.", "why": "Pivot from republic toward empire."}, {"id": "augustus", "title": "Caesar Augustus and the Pax Romana", "yearStart": -27, "yearEnd": 180, "year": 76, "yearLabel": "27 BC–AD 180", "region": "europe", "era": "Classical", "kind": "people", "clue": "The first emperor brings a long peace in which a child will be born in Bethlehem.", "what": "Augustus founds the principate; the Pax Romana stabilizes the Mediterranean.", "why": "Political stage for the New Testament era."}, {"id": "jesus", "title": "Jesus the Messiah", "yearStart": -4, "yearEnd": 33, "year": 14, "yearLabel": "c. 4 BC–AD 30", "region": "near_east", "era": "Classical", "kind": "turning", "clue": "In Roman Judea, a teacher heals, proclaims the kingdom, dies on a cross, and rises.", "what": "Jesus is crucified under Pilate; Christians proclaim His resurrection.", "why": "Center of Christian faith; hinge of the Western calendar."}, {"id": "pentecost", "title": "Pentecost and the Early Church", "yearStart": 30, "yearEnd": 66, "year": 48, "yearLabel": "AD 30–66", "region": "near_east", "era": "Classical", "kind": "turning", "clue": "Wind and fire in Jerusalem; the apostles preach and the Church is born publicly.", "what": "At Pentecost the Spirit comes; the gospel begins to spread.", "why": "Beginning of the Church’s mission."}, {"id": "persecution", "title": "Persecution Spreads the Gospel", "yearStart": 64, "yearEnd": 313, "year": 188, "yearLabel": "AD 64–313", "region": "europe", "era": "Classical", "kind": "turning", "clue": "Empire and mobs pressure a new faith—and it still spreads.", "what": "Christians face waves of pressure. The Edict of Milan (313) grants toleration, though hardship did not vanish everywhere overnight.", "why": "The Church grows under pressure."}, {"id": "temple-70", "title": "Herod’s Temple Destroyed by Titus", "yearStart": 70, "yearEnd": 70, "year": 70, "yearLabel": "AD 70", "region": "near_east", "era": "Classical", "kind": "turning", "clue": "Rome crushes a revolt; the Temple in Jerusalem falls again.", "what": "Titus destroys the Second Temple in the Jewish revolt.", "why": "Transforms Judaism after the Temple’s loss."}, {"id": "teotihuacan", "title": "Teotihuacan", "yearStart": 100, "yearEnd": 550, "year": 325, "yearLabel": "c. AD 100–550", "region": "americas", "era": "Classical", "kind": "people", "clue": "A vast city rises in central Mexico centuries before the Aztecs.", "what": "Teotihuacan becomes one of the largest cities of the ancient world.", "why": "Urban civilization in the Americas long before Columbus."}, {"id": "ghana-mali-songhai", "title": "West African Empires (Ghana, Mali, Songhai)", "yearStart": 300, "yearEnd": 1600, "year": 950, "yearLabel": "c. AD 300–1600", "region": "africa", "era": "Medieval", "kind": "people", "clue": "West African empires control gold-salt trade; Mansa Musa’s Mali awes the world.", "what": "Ghana, Mali (Timbuktu), and Songhai dominate the western Sahel.", "why": "Essential African history often missing from Europe-centered timelines."}, {"id": "constantine", "title": "Constantine Legalizes Christianity", "yearStart": 312, "yearEnd": 337, "year": 324, "yearLabel": "AD 313", "region": "europe", "era": "Classical", "kind": "people", "clue": "An emperor’s policy ends official persecution and favors the Church.", "what": "The Edict of Milan grants toleration; Constantine supports the Church.", "why": "From persecuted faith toward imperial favor."}, {"id": "nicaea", "title": "Council of Nicaea", "yearStart": 325, "yearEnd": 325, "year": 325, "yearLabel": "AD 325", "region": "near_east", "era": "Classical", "kind": "turning", "clue": "Bishops gather to confess the Son’s full divinity against a spreading dispute.", "what": "Nicaea affirms core Christian teaching in a creed still recited.", "why": "Landmark of early Christian doctrine."}, {"id": "church-fathers", "title": "Early Church Fathers (Athanasius, Ambrose, Chrysostom)", "yearStart": 325, "yearEnd": 430, "year": 377, "yearLabel": "c. AD 300–430", "region": "europe", "era": "Classical", "kind": "people", "clue": "Teachers and bishops defend the faith as the empire changes.", "what": "Athanasius, Ambrose, Chrysostom and others guide doctrine and preaching in the late Roman world.", "why": "Bridge between the apostles and the medieval church."}, {"id": "jerome", "title": "Jerome Completes the Vulgate", "yearStart": 347, "yearEnd": 420, "year": 383, "yearLabel": "c. AD 405", "region": "europe", "era": "Classical", "kind": "people", "clue": "A scholar finishes a Latin Bible that will shape the West for centuries.", "what": "Jerome’s Vulgate becomes the standard Latin Scripture of medieval Europe.", "why": "Puts the Bible at the center of Western literacy."}, {"id": "augustine", "title": "Augustine of Hippo", "yearStart": 354, "yearEnd": 430, "year": 392, "yearLabel": "AD 354–430", "region": "africa", "era": "Classical", "kind": "people", "clue": "A North African bishop writes of the City of God as the old empire trembles.", "what": "Augustine becomes a leading theologian of the Latin Church.", "why": "Shapes medieval Christian thought."}, {"id": "chalcedon", "title": "Council of Chalcedon", "yearStart": 451, "yearEnd": 451, "year": 451, "yearLabel": "AD 451", "region": "near_east", "era": "Classical", "kind": "turning", "clue": "Bishops define how Christ is both fully God and fully man.", "what": "Chalcedon becomes a landmark of orthodox Christology.", "why": "Shapes Christian doctrine and later divisions."}, {"id": "fall-rome", "title": "Western Roman Empire Falls", "yearStart": 476, "yearEnd": 476, "year": 476, "yearLabel": "AD 476", "region": "europe", "era": "Classical", "kind": "turning", "clue": "The last emperor in the West is deposed; western imperial rule ends.", "what": "Odoacer deposes the last Western emperor. The Eastern Roman (Byzantine) Empire continues until 1453.", "why": "Bookmark between ancient and medieval worlds in the West."}, {"id": "justinian", "title": "Emperor Justinian", "yearStart": 527, "yearEnd": 565, "year": 546, "yearLabel": "AD 527–565", "region": "near_east", "era": "Medieval", "kind": "people", "clue": "An eastern emperor codifies Roman law and builds Hagia Sophia.", "what": "Justinian’s law code and building program define early Byzantium.", "why": "Preserves Roman law for later Europe."}, {"id": "benedict", "title": "Benedict and Monasticism", "yearStart": 529, "yearEnd": 540, "year": 534, "yearLabel": "c. AD 530", "region": "europe", "era": "Medieval", "kind": "people", "clue": "A rule for monks shapes prayer, work, and learning in the West.", "what": "Benedict’s Rule becomes the template for Western monastic life.", "why": "Monasteries preserve faith and learning after Rome’s fall."}, {"id": "islam", "title": "Muhammad and the Rise of Islam", "yearStart": 610, "yearEnd": 632, "year": 621, "yearLabel": "c. AD 610–632", "region": "near_east", "era": "Medieval", "kind": "turning", "clue": "In Arabia a new faith begins and soon spans continents.", "what": "Muhammad proclaims Islam; caliphates expand rapidly after his death.", "why": "Major world civilization of the medieval era."}, {"id": "tang", "title": "China’s Tang Dynasty", "yearStart": 618, "yearEnd": 907, "year": 762, "yearLabel": "AD 618–907", "region": "asia", "era": "Medieval", "kind": "people", "clue": "A golden age of Chinese poetry, trade, and cosmopolitan capital cities.", "what": "The Tang dynasty oversees flourishing culture and Silk Road exchange.", "why": "High point of medieval Chinese civilization—overlapping early Islam and Charlemagne’s ancestors."}, {"id": "islamic-golden", "title": "Islamic Golden Age", "yearStart": 750, "yearEnd": 1250, "year": 1000, "yearLabel": "c. AD 750–1250", "region": "near_east", "era": "Medieval", "kind": "tech", "clue": "In cities like Baghdad, scholars advance math, medicine, astronomy, and philosophy.", "what": "Muslim civilizations preserve and expand classical learning across a vast region.", "why": "One of the great intellectual flowerings of the Middle Ages."}, {"id": "charlemagne", "title": "Charlemagne Crowned Emperor", "yearStart": 768, "yearEnd": 814, "year": 791, "yearLabel": "AD 800", "region": "europe", "era": "Medieval", "kind": "people", "clue": "A Frankish king is crowned emperor in Rome on Christmas Day.", "what": "Charlemagne unites much of western Europe and promotes learning.", "why": "Model of medieval Christian empire in the West."}, {"id": "vikings", "title": "Vikings Raid and Trade", "yearStart": 793, "yearEnd": 1066, "year": 929, "yearLabel": "c. AD 793–1066", "region": "europe", "era": "Medieval", "kind": "people", "clue": "Longships bring traders and raiders from the north to many shores.", "what": "Norse expansion reaches Britain, France, Russia, and beyond.", "why": "Reshapes Europe through fear, settlement, and trade."}, {"id": "khmer", "title": "Khmer Empire and Angkor", "yearStart": 802, "yearEnd": 1431, "year": 1116, "yearLabel": "c. AD 802–1431", "region": "asia", "era": "Medieval", "kind": "people", "clue": "In Southeast Asia a kingdom builds one of the world’s great temple cities.", "what": "The Khmer Empire centers on Angkor with extraordinary architecture.", "why": "Major civilization of medieval Southeast Asia."}, {"id": "song-china", "title": "Song Dynasty China", "yearStart": 960, "yearEnd": 1279, "year": 1119, "yearLabel": "AD 960–1279", "region": "asia", "era": "Medieval", "kind": "people", "clue": "China sees booming trade, cities, technology, and culture.", "what": "Song China: economic revolution, printing, gunpowder weapons, refined arts.", "why": "High point of medieval Chinese civilization."}, {"id": "norse-america", "title": "Norse Explorers Reach North America", "yearStart": 1000, "yearEnd": 1000, "year": 1000, "yearLabel": "c. AD 1000", "region": "americas", "era": "Medieval", "kind": "turning", "clue": "Long before Columbus, northern sailors reach a western land.", "what": "Norse explorers establish short-lived presence in Newfoundland (Vinland).", "why": "Earliest known European contact with North America."}, {"id": "schism", "title": "East-West Schism", "yearStart": 1054, "yearEnd": 1054, "year": 1054, "yearLabel": "AD 1054", "region": "europe", "era": "Medieval", "kind": "turning", "clue": "Christendom divides between Latin West and Greek East.", "what": "Mutual excommunications formalize a long-building split.", "why": "Shapes Orthodox and Catholic paths still today."}, {"id": "hastings", "title": "Battle of Hastings", "yearStart": 1066, "yearEnd": 1066, "year": 1066, "yearLabel": "AD 1066", "region": "europe", "era": "Medieval", "kind": "turning", "clue": "Normans cross the Channel; an English king falls; a new dynasty rules.", "what": "William of Normandy conquers England.", "why": "Transforms English language, law, and aristocracy."}, {"id": "crusades", "title": "The Crusades", "yearStart": 1095, "yearEnd": 1291, "year": 1193, "yearLabel": "AD 1095–1291", "region": "near_east", "era": "Medieval", "kind": "turning", "clue": "Western armies march toward the Holy Land in a series of religious wars.", "what": "Crusaders fight for Jerusalem and other territories with costly results.", "why": "Shapes relations among Christians, Muslims, and Jews."}, {"id": "great-zimbabwe", "title": "Great Zimbabwe", "yearStart": 1100, "yearEnd": 1450, "year": 1275, "yearLabel": "c. AD 1100–1450", "region": "africa", "era": "Medieval", "kind": "people", "clue": "Stone cities rise in southern Africa linked to Indian Ocean trade.", "what": "Great Zimbabwe is a major political and trading center.", "why": "Sophisticated states in southern Africa before modern times."}, {"id": "genghis", "title": "Genghis Khan", "yearStart": 1206, "yearEnd": 1227, "year": 1216, "yearLabel": "AD 1206", "region": "asia", "era": "Medieval", "kind": "people", "clue": "A warlord unites Mongol tribes and begins world-shaking conquest.", "what": "Genghis Khan founds the Mongol Empire.", "why": "Start of history’s largest contiguous land empire."}, {"id": "mongol-empire", "title": "Mongol Empire and Its Impact", "yearStart": 1206, "yearEnd": 1368, "year": 1287, "yearLabel": "AD 1206–c. 1368", "region": "asia", "era": "Medieval", "kind": "turning", "clue": "From Korea toward Europe, conquest links Eurasia in violence and trade.", "what": "Mongol Empire and successor khanates reshape the Silk Road. 1368 = fall of Yuan in China; other khanates continue.", "why": "Largest contiguous land empire—forces a Eurasian view of the Middle Ages."}, {"id": "magna-carta", "title": "Magna Carta", "yearStart": 1215, "yearEnd": 1215, "year": 1215, "yearLabel": "AD 1215", "region": "europe", "era": "Medieval", "kind": "turning", "clue": "English barons force a king to seal a charter binding him under law.", "what": "King John accepts limits on royal power.", "why": "Landmark for rule of law and limited government."}, {"id": "ottoman-empire", "title": "Ottoman Empire", "yearStart": 1299, "yearEnd": 1922, "year": 1610, "yearLabel": "AD 1299–1922", "region": "near_east", "era": "Medieval", "kind": "people", "clue": "A Turkish empire rises, takes Constantinople, and lasts into the twentieth century.", "what": "Ottomans conquer Byzantium (1453) and rule until 1922—not ending in 1453.", "why": "Major power bridging medieval and modern Middle East and Europe."}, {"id": "hundred-years", "title": "Hundred Years’ War", "yearStart": 1337, "yearEnd": 1453, "year": 1395, "yearLabel": "AD 1337–1453", "region": "europe", "era": "Medieval", "kind": "turning", "clue": "England and France fight a long struggle of crowns, longbows, and Joan of Arc.", "what": "Intermittent war reshapes both kingdoms and ends with French recovery.", "why": "Forges sharper national identities in England and France."}, {"id": "plague", "title": "Black Death", "yearStart": 1347, "yearEnd": 1351, "year": 1349, "yearLabel": "AD 1347–1351", "region": "europe", "era": "Medieval", "kind": "turning", "clue": "A terrible plague kills a huge share of Europe’s people.", "what": "Bubonic plague devastates Eurasia and shakes society.", "why": "Demographic turning point of the late Middle Ages."}, {"id": "aztec", "title": "Aztec Empire", "yearStart": 1428, "yearEnd": 1521, "year": 1474, "yearLabel": "c. AD 1428–1521", "region": "americas", "era": "Renaissance", "kind": "people", "clue": "A powerful Mesoamerican empire meets Spanish conquistadors.", "what": "The Aztec Empire centers on Tenochtitlan until Spanish conquest.", "why": "Essential for understanding the conquest of Mexico."}, {"id": "inca", "title": "Inca Empire", "yearStart": 1438, "yearEnd": 1533, "year": 1485, "yearLabel": "c. AD 1438–1533", "region": "americas", "era": "Renaissance", "kind": "people", "clue": "In the Andes, a vast empire runs on roads, storehouses, and labor.", "what": "Largest empire in the pre-Columbian Americas before Spanish conquest.", "why": "Counterpart to Aztec power in South America."}, {"id": "printing", "title": "Invention of the Printing Press", "yearStart": 1450, "yearEnd": 1460, "year": 1455, "yearLabel": "c. AD 1450s", "region": "europe", "era": "Renaissance", "kind": "tech", "clue": "Movable type multiplies books; ideas race ahead of horseback couriers.", "what": "Gutenberg’s press makes print common in Europe.", "why": "Accelerates learning, Reformation, and science."}, {"id": "fall-constantinople", "title": "Fall of Constantinople", "yearStart": 1453, "yearEnd": 1453, "year": 1453, "yearLabel": "AD 1453", "region": "near_east", "era": "Medieval", "kind": "turning", "clue": "The last seat of Roman imperial tradition in the East falls to the Ottomans.", "what": "Mehmed II captures Constantinople; Byzantine rule ends.", "why": "End of the medieval Roman East; rise of Ottoman power."}, {"id": "columbus", "title": "Columbus Reaches the Americas", "yearStart": 1492, "yearEnd": 1492, "year": 1492, "yearLabel": "AD 1492", "region": "americas", "era": "Exploration", "kind": "turning", "clue": "Ships cross the Atlantic under a Spanish flag and meet a world new to Europe.", "what": "Columbus reaches the Caribbean, opening lasting hemispheric contact.", "why": "Begins a global age of exchange and conquest."}, {"id": "columbian-exchange", "title": "Colonization of the Americas & Columbian Exchange", "yearStart": 1492, "yearEnd": 1700, "year": 1596, "yearLabel": "c. AD 1492–1700", "region": "americas", "era": "Exploration", "kind": "turning", "clue": "Empires, settlers, diseases, crops, and peoples transform both hemispheres.", "what": "Spanish, Portuguese, then British and French colonize; the Columbian Exchange reshapes the world.", "why": "Larger story than a single voyage."}, {"id": "atlantic-slave-trade", "title": "Transatlantic Slave Trade", "yearStart": 1500, "yearEnd": 1867, "year": 1683, "yearLabel": "c. AD 1500–1867", "region": "africa", "era": "Exploration", "kind": "turning", "clue": "Millions of Africans are forced across the ocean into slavery.", "what": "The Atlantic slave trade becomes a central, brutal system of the early modern world economy.", "why": "Fundamental to understanding the modern Americas and Africa."}, {"id": "reformation", "title": "The Reformation", "yearStart": 1517, "yearEnd": 1648, "year": 1582, "yearLabel": "Beginning AD 1517", "region": "europe", "era": "Renaissance", "kind": "turning", "clue": "A monk’s theses spark debates that split Western Christianity.", "what": "Luther and other reformers challenge Rome; Protestant churches form.", "why": "Reshapes faith, politics, and culture."}, {"id": "magellan", "title": "Magellan’s Expedition Circumnavigates", "yearStart": 1519, "yearEnd": 1522, "year": 1520, "yearLabel": "AD 1519–1522", "region": "global", "era": "Exploration", "kind": "turning", "clue": "A fleet sets out west and, shattered, still proves the world can be circled by sea.", "what": "Magellan’s expedition completes the first circumnavigation (Magellan dies en route).", "why": "Confirms global scale of the oceans."}, {"id": "mughal", "title": "Mughal Empire", "yearStart": 1526, "yearEnd": 1857, "year": 1691, "yearLabel": "AD 1526–1857", "region": "asia", "era": "Exploration", "kind": "people", "clue": "In South Asia an Islamic dynasty rules a rich and diverse empire.", "what": "Mughals govern much of India; art and architecture (including the Taj Mahal) flourish.", "why": "One of the great early modern empires."}, {"id": "spanish-armada", "title": "Spanish Armada Defeated", "yearStart": 1588, "yearEnd": 1588, "year": 1588, "yearLabel": "AD 1588", "region": "europe", "era": "Exploration", "kind": "turning", "clue": "A vast fleet sails against England—and fails in storm and battle.", "what": "England defeats the Armada, a blow to Spanish sea dominance.", "why": "Boosts English power and Protestant confidence."}, {"id": "jamestown", "title": "Jamestown Founded", "yearStart": 1607, "yearEnd": 1607, "year": 1607, "yearLabel": "AD 1607", "region": "americas", "era": "Exploration", "kind": "turning", "clue": "English settlers plant a fragile colony that will survive and grow.", "what": "Jamestown becomes the first permanent English settlement in America.", "why": "Beginning of English North America."}, {"id": "galileo", "title": "Galileo and the New Astronomy", "yearStart": 1610, "yearEnd": 1633, "year": 1621, "yearLabel": "AD 1610–1633", "region": "europe", "era": "Exploration", "kind": "tech", "clue": "A telescope reveals new heavens—and a scientist collides with authority.", "what": "Galileo’s discoveries support heliocentrism; his conflict with authorities becomes a lasting symbol.", "why": "Landmark of the Scientific Revolution."}, {"id": "king-james", "title": "King James Bible Published", "yearStart": 1611, "yearEnd": 1611, "year": 1611, "yearLabel": "AD 1611", "region": "europe", "era": "Exploration", "kind": "tech", "clue": "An English translation of Scripture spreads through churches and homes.", "what": "The Authorized Version shapes English language and devotion.", "why": "Most influential English Bible translation."}, {"id": "thirty-years", "title": "Thirty Years’ War", "yearStart": 1618, "yearEnd": 1648, "year": 1633, "yearLabel": "AD 1618–1648", "region": "europe", "era": "Exploration", "kind": "turning", "clue": "A long European war mixes religion and state power until exhaustion brings a settlement.", "what": "War devastates parts of Europe; Peace of Westphalia reshapes state sovereignty.", "why": "Landmark for the modern state system."}, {"id": "mayflower", "title": "Mayflower Compact", "yearStart": 1620, "yearEnd": 1620, "year": 1620, "yearLabel": "AD 1620", "region": "americas", "era": "Exploration", "kind": "turning", "clue": "Settlers covenant to form a civil body politic.", "what": "Pilgrims and others agree to self-government at Plymouth.", "why": "Icon of American self-rule."}, {"id": "peace-westphalia", "title": "Peace of Westphalia", "yearStart": 1648, "yearEnd": 1648, "year": 1648, "yearLabel": "AD 1648", "region": "europe", "era": "Exploration", "kind": "turning", "clue": "Treaties end a long war and stress state sovereignty.", "what": "Westphalia settles the Thirty Years’ War.", "why": "Foundation myth of the modern state system."}, {"id": "enlightenment", "title": "The Enlightenment", "yearStart": 1685, "yearEnd": 1815, "year": 1750, "yearLabel": "c. AD 1685–1815", "region": "europe", "era": "Modern", "kind": "tech", "clue": "Thinkers argue for reason, rights, and new forms of government.", "what": "Enlightenment ideas influence reform, revolution, and science.", "why": "Intellectual background of modern democracy—and its critics."}, {"id": "newton", "title": "Isaac Newton’s Principia", "yearStart": 1687, "yearEnd": 1687, "year": 1687, "yearLabel": "AD 1687", "region": "europe", "era": "Modern", "kind": "tech", "clue": "A book of mathematics describes motion and gravity with new power.", "what": "Newton’s Principia frames classical physics.", "why": "Cornerstone of the Scientific Revolution."}, {"id": "industrial", "title": "Industrial Revolution", "yearStart": 1760, "yearEnd": 1840, "year": 1800, "yearLabel": "c. AD 1760–1840", "region": "europe", "era": "Modern", "kind": "tech", "clue": "Machines, factories, and steam change how people work and live.", "what": "Industrialization begins in Britain and spreads.", "why": "Creates the modern industrial world."}, {"id": "us-independence", "title": "American Declaration of Independence", "yearStart": 1776, "yearEnd": 1783, "year": 1779, "yearLabel": "AD 1776", "region": "americas", "era": "Modern", "kind": "turning", "clue": "Colonies declare that just government needs the consent of the governed.", "what": "America declares independence and fights to become a republic.", "why": "Influential model of liberty and self-government."}, {"id": "us-constitution", "title": "US Constitution and Bill of Rights", "yearStart": 1787, "yearEnd": 1791, "year": 1789, "yearLabel": "AD 1787–1791", "region": "americas", "era": "Modern", "kind": "turning", "clue": "A new frame of government is written—and amended with listed rights.", "what": "Constitution establishes the US federal system; Bill of Rights enumerates freedoms.", "why": "Model for constitutional government worldwide."}, {"id": "french-rev", "title": "French Revolution", "yearStart": 1789, "yearEnd": 1799, "year": 1794, "yearLabel": "Beginning AD 1789", "region": "europe", "era": "Modern", "kind": "turning", "clue": "Paris rises; a monarchy falls; Europe enters upheaval.", "what": "France overthrows the old regime amid reform, terror, and war.", "why": "Defines modern politics—and revolution’s dangers."}, {"id": "haitian-rev", "title": "Haitian Revolution", "yearStart": 1791, "yearEnd": 1804, "year": 1797, "yearLabel": "AD 1791–1804", "region": "americas", "era": "Modern", "kind": "turning", "clue": "Enslaved people overthrow colonial rule and found a nation.", "what": "Haiti becomes the first Black republic of the modern era.", "why": "Radical challenge to slavery and empire."}, {"id": "napoleon", "title": "Napoleonic Wars", "yearStart": 1803, "yearEnd": 1815, "year": 1809, "yearLabel": "AD 1803–1815", "region": "europe", "era": "Modern", "kind": "turning", "clue": "A French emperor redraws Europe until a final defeat.", "what": "Napoleon’s wars spread reform and nationalism before his fall.", "why": "Ends one revolutionary age and seeds the next."}, {"id": "abolition-uk", "title": "Britain Abolishes the Slave Trade", "yearStart": 1807, "yearEnd": 1833, "year": 1820, "yearLabel": "AD 1807", "region": "europe", "era": "Modern", "kind": "turning", "clue": "A great trading nation outlaws the slave trade on its ships.", "what": "Britain abolishes the slave trade and later slavery in its empire.", "why": "Major step in the long fight against slavery."}, {"id": "latin-independence", "title": "Latin American Wars of Independence", "yearStart": 1810, "yearEnd": 1825, "year": 1817, "yearLabel": "c. AD 1810–1825", "region": "americas", "era": "Modern", "kind": "turning", "clue": "Across Spanish America, colonies become new nations.", "what": "Bolívar, San Martín and others end most of Spain’s American empire; Brazil breaks from Portugal.", "why": "Creates most of modern Latin America’s map."}, {"id": "us-civil-war", "title": "American Civil War", "yearStart": 1861, "yearEnd": 1865, "year": 1863, "yearLabel": "AD 1861–1865", "region": "americas", "era": "Modern", "kind": "turning", "clue": "A nation fights itself over union and slavery.", "what": "The United States Civil War ends slavery and preserves the Union.", "why": "Defines modern America."}, {"id": "meiji", "title": "Meiji Restoration", "yearStart": 1868, "yearEnd": 1912, "year": 1890, "yearLabel": "AD 1868", "region": "asia", "era": "Modern", "kind": "turning", "clue": "Japan transforms rapidly to meet the modern world on its own terms.", "what": "Japan rapidly modernizes government, industry, and military, becoming a major power.", "why": "Non-Western modernization with lasting global impact."}, {"id": "european-imperialism", "title": "High European Imperialism", "yearStart": 1870, "yearEnd": 1914, "year": 1892, "yearLabel": "c. AD 1870–1914", "region": "global", "era": "Modern", "kind": "turning", "clue": "European empires reach their greatest global extent.", "what": "Imperial control tightens in Africa and Asia until the world wars weaken the system.", "why": "Sets the stage for decolonization."}, {"id": "unification-germany", "title": "Unification of Germany", "yearStart": 1871, "yearEnd": 1871, "year": 1871, "yearLabel": "AD 1871", "region": "europe", "era": "Modern", "kind": "turning", "clue": "Scattered German states become one empire under Prussian leadership.", "what": "German unification under Bismarck reshapes European power.", "why": "Creates a new central European great power."}, {"id": "scramble-africa", "title": "Scramble for Africa", "yearStart": 1880, "yearEnd": 1914, "year": 1897, "yearLabel": "c. AD 1880–1914", "region": "africa", "era": "Modern", "kind": "turning", "clue": "European powers carve a continent into colonies.", "what": "Berlin Conference patterns formalize partition.", "why": "High tide of European imperialism in Africa."}, {"id": "wwi", "title": "World War I", "yearStart": 1914, "yearEnd": 1918, "year": 1916, "yearLabel": "AD 1914–1918", "region": "europe", "era": "Modern", "kind": "turning", "clue": "A war meant to end quickly engulfs continents and shatters empires.", "what": "The Great War kills millions and redraws maps.", "why": "Ends the old European order."}, {"id": "russian-rev", "title": "Russian Revolution", "yearStart": 1917, "yearEnd": 1922, "year": 1919, "yearLabel": "AD 1917", "region": "europe", "era": "Modern", "kind": "turning", "clue": "Empire collapses; communists seize power in Russia.", "what": "The Bolshevik Revolution creates the Soviet state.", "why": "Launches a century of communist power and conflict."}, {"id": "nazi-power", "title": "Hitler and Nazi Germany Rise to Power", "yearStart": 1933, "yearEnd": 1939, "year": 1936, "yearLabel": "AD 1933–1939", "region": "europe", "era": "Modern", "kind": "turning", "clue": "A dictatorship takes hold in Germany and drives Europe toward war.", "what": "Hitler becomes chancellor in 1933; the Nazi regime dismantles democracy.", "why": "Direct path to WWII and the Holocaust."}, {"id": "wwii", "title": "World War II", "yearStart": 1939, "yearEnd": 1945, "year": 1942, "yearLabel": "AD 1939–1945", "region": "global", "era": "Modern", "kind": "turning", "clue": "A second global war; tyranny is defeated at terrible cost.", "what": "Allies defeat the Axis; the nuclear age begins.", "why": "Shapes the modern map and superpower rivalry."}, {"id": "holocaust", "title": "The Holocaust", "yearStart": 1941, "yearEnd": 1945, "year": 1943, "yearLabel": "AD 1941–1945", "region": "europe", "era": "Modern", "kind": "turning", "clue": "A regime murders millions of Jews and others with industrial cruelty.", "what": "The Holocaust is the systematic genocide of European Jews.", "why": "Darkest warning of modern ideology and power."}, {"id": "un", "title": "United Nations Founded", "yearStart": 1945, "yearEnd": 1945, "year": 1945, "yearLabel": "AD 1945", "region": "global", "era": "Modern", "kind": "turning", "clue": "Nations build a forum to prevent another world war.", "what": "The UN is founded in the war’s aftermath.", "why": "Framework for modern international cooperation."}, {"id": "decolonization", "title": "Decolonization after WWII", "yearStart": 1945, "yearEnd": 1975, "year": 1960, "yearLabel": "c. AD 1945–1975", "region": "global", "era": "Modern", "kind": "turning", "clue": "Most European colonial empires in Asia and Africa end within a generation.", "what": "India (1947) and much of Asia and Africa gain independence, remaking the world map.", "why": "One of the great political transformations of modern history."}, {"id": "cold-war", "title": "Cold War", "yearStart": 1947, "yearEnd": 1991, "year": 1969, "yearLabel": "c. AD 1947–1991", "region": "global", "era": "Modern", "kind": "turning", "clue": "Two superpowers rival without full direct war—for decades.", "what": "US–Soviet rivalry shapes alliances, proxy wars, and nuclear fear.", "why": "Organizing conflict of the late twentieth century."}, {"id": "israel-1948", "title": "Modern State of Israel Established", "yearStart": 1948, "yearEnd": 1948, "year": 1948, "yearLabel": "AD 1948", "region": "near_east", "era": "Modern", "kind": "turning", "clue": "After catastrophe in Europe, a Jewish state is declared in the ancient land.", "what": "Israel declares independence; wars with neighbors follow.", "why": "Central event in modern Middle Eastern history."}, {"id": "mao", "title": "Communist Revolution in China / PRC Founded", "yearStart": 1949, "yearEnd": 1949, "year": 1949, "yearLabel": "AD 1949", "region": "asia", "era": "Modern", "kind": "turning", "clue": "Communists win China’s civil war and proclaim a new state.", "what": "After civil war, Mao’s Communists proclaim the People’s Republic of China in 1949.", "why": "Establishes modern Communist China."}, {"id": "moon", "title": "Apollo 11 Moon Landing", "yearStart": 1969, "yearEnd": 1969, "year": 1969, "yearLabel": "AD 1969", "region": "global", "era": "Modern", "kind": "turning", "clue": "Humans step onto another world while Earth watches on television.", "what": "Apollo 11 lands Armstrong and Aldrin on the Moon.", "why": "Peak of the Space Race."}, {"id": "berlin-wall-falls", "title": "Fall of the Berlin Wall", "yearStart": 1989, "yearEnd": 1989, "year": 1989, "yearLabel": "AD 1989", "region": "europe", "era": "Modern", "kind": "turning", "clue": "A wall that divided a city—and symbolized a world—comes down.", "what": "East Germans cross freely; communist regimes in Eastern Europe collapse.", "why": "Symbolic end of the Cold War order in Europe."}, {"id": "end-ussr", "title": "Dissolution of the Soviet Union", "yearStart": 1991, "yearEnd": 1991, "year": 1991, "yearLabel": "AD 1991", "region": "europe", "era": "Modern", "kind": "turning", "clue": "A superpower breaks into independent republics.", "what": "The USSR dissolves; the Cold War ends.", "why": "End of the bipolar twentieth century."}, {"id": "internet", "title": "World Wide Web Goes Public", "yearStart": 1991, "yearEnd": 1995, "year": 1993, "yearLabel": "c. AD 1991", "region": "global", "era": "Modern", "kind": "tech", "clue": "A new network turns computers into a shared public square.", "what": "The Web makes the Internet widely usable for ordinary people.", "why": "Begins the information age for the masses."}, {"id": "nine-eleven", "title": "September 11 Attacks", "yearStart": 2001, "yearEnd": 2001, "year": 2001, "yearLabel": "AD 2001", "region": "americas", "era": "Modern", "kind": "turning", "clue": "Terrorist attacks on the United States shock the world and launch new wars.", "what": "Al-Qaeda attacks kill thousands; US policy shifts for decades.", "why": "Defines early twenty-first-century conflict."}, {"id": "covid", "title": "COVID-19 Pandemic", "yearStart": 2020, "yearEnd": 2022, "year": 2021, "yearLabel": "AD 2020", "region": "global", "era": "Modern", "kind": "turning", "clue": "A novel virus shuts down daily life worldwide.", "what": "COVID-19 causes mass death and social disruption.", "why": "Defining global crisis of the early 2020s."}];

const REGIONS = [
  {id:'near_east',label:'Near East / Middle East',pin:[64,48]},
  {id:'europe',label:'Europe',pin:[53,28]},
  {id:'africa',label:'Africa',pin:[54,64]},
  {id:'asia',label:'Asia',pin:[78,36]},
  {id:'americas',label:'Americas',pin:[15,42]},
  {id:'oceania',label:'Oceania',pin:[88,80]},
  {id:'global',label:'Global / whole world',pin:[50,50]}
];
const KINDS = {turning:'Turning point', people:'People / civilization', tech:'Science / culture / tech'};

const CHARACTERS = [
  {id:'roman', name:'Roman Soldier', emoji:'🛡️', blurb:'Legionary of the eternal city.'},
  {id:'knight', name:'Medieval Knight', emoji:'⚔️', blurb:'Sworn to protect the Timeline.'},
  {id:'queen', name:'British Queen', emoji:'👑', blurb:'Rules with wit; history is her realm.'},
  {id:'pioneer', name:'Oregon Trail Pioneer', emoji:'🤠', blurb:'Wagon, grit, and a map of ages.'},
  {id:'scribe', name:'Egyptian Scribe', emoji:'📜', blurb:'Ink and papyrus record every age.'}
];

const SHOP = [
  {id:'cloak_red', cat:'outfit', name:'Crimson Cloak', emoji:'🧥', price:25},
  {id:'toga', cat:'outfit', name:'White Toga', emoji:'🥼', price:30},
  {id:'armor', cat:'outfit', name:'Polished Armor', emoji:'🦺', price:40},
  {id:'frontier', cat:'outfit', name:'Frontier Coat', emoji:'🧥', price:35},
  {id:'laurel', cat:'hat', name:'Laurel Crown', emoji:'🌿', price:20},
  {id:'crown', cat:'hat', name:'Royal Crown', emoji:'👑', price:45},
  {id:'helm', cat:'hat', name:'Knight Helm', emoji:'⛑️', price:30},
  {id:'bonnet', cat:'hat', name:'Pioneer Bonnet', emoji:'👒', price:20},
  {id:'owl', cat:'pet', name:'Wise Owl', emoji:'🦉', price:50},
  {id:'wolf', cat:'pet', name:'Camp Wolf', emoji:'🐺', price:55},
  {id:'cat', cat:'pet', name:'Temple Cat', emoji:'🐈', price:40},
  {id:'horse', cat:'pet', name:'Travel Horse', emoji:'🐴', price:60},
  {id:'gladius', cat:'gear', name:'Training Gladius', emoji:'🗡️', price:35},
  {id:'lance', cat:'gear', name:'Tournament Lance', emoji:'🗡️', price:40},
  {id:'scroll', cat:'gear', name:'Courier Scroll', emoji:'📜', price:15},
  {id:'compass', cat:'gear', name:'Brass Compass', emoji:'🧭', price:25}
];

const RANKS = [[0,'Apprentice Courier'],[12,'Timeline Runner'],[30,'Era Scout'],[60,'Chronicle Keeper'],[100,'Master Courier']];
const SAVE_KEY = 'timeCourierSaveV7';

function defaultSave() {
  return {
    sealed: {},
    stars: 0,
    coins: 0,
    character: null,
    owned: [],
    equipped: { outfit: null, hat: null, pet: null, gear: null }
  };
}

function loadSave() {
  try {
    var r = localStorage.getItem(SAVE_KEY);
    if (r) {
      var s = JSON.parse(r);
      var d = defaultSave();
      for (var k in d) {
        if (s[k] === undefined) s[k] = d[k];
      }
      if (!s.equipped) s.equipped = d.equipped;
      if (!s.owned) s.owned = [];
      return s;
    }
  } catch (e) {}
  return defaultSave();
}

var save = loadSave();
var pack = null;
var queue = [];
var qIndex = 0;
var current = null;
var locked = false;
var selectedCharId = save.character || null;
var sortItems = [];
var shopCat = 'outfit';
var musicOn = false;
var audioCtx = null;
var musicNodes = [];

function persist() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  updateHUD();
}

function playCoinSound() {
  try {
    var ctx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (!audioCtx) audioCtx = ctx;
    if (ctx.state === 'suspended') ctx.resume();
    var t0 = ctx.currentTime;
    var osc = ctx.createOscillator();
    var g = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(988, t0);
    osc.frequency.setValueAtTime(1319, t0 + 0.08);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.15, t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.2);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.22);
  } catch (e) {}
}

function showCoinToast(amount) {
  var layer = document.getElementById('coinLayer');
  var el = document.createElement('div');
  el.className = 'coin-float';
  el.textContent = '+' + amount + ' coins';
  el.style.left = (40 + Math.random() * 20) + '%';
  el.style.top = (45 + Math.random() * 15) + '%';
  layer.appendChild(el);
  setTimeout(function () { el.remove(); }, 1000);
  var lab = document.getElementById('coinLabel');
  lab.classList.remove('pulse');
  void lab.offsetWidth;
  lab.classList.add('pulse');
  playCoinSound();
}

function addCoins(n) {
  if (!n) return;
  save.coins = (save.coins || 0) + n;
  persist();
  showCoinToast(n);
}

function updateHUD() {
  var n = Object.keys(save.sealed || {}).length;
  document.getElementById('sealedLabel').textContent = n;
  document.getElementById('starLabel').textContent = save.stars || 0;
  document.getElementById('coinLabel').textContent = save.coins || 0;
  var rank = RANKS[0][1];
  for (var i = 0; i < RANKS.length; i++) {
    if (n >= RANKS[i][0]) rank = RANKS[i][1];
  }
  document.getElementById('rankLabel').textContent = rank;
  var ch = null;
  for (var i = 0; i < CHARACTERS.length; i++) {
    if (CHARACTERS[i].id === save.character) ch = CHARACTERS[i];
  }
  var chip = document.getElementById('charChip');
  if (ch) {
    chip.style.display = 'inline-flex';
    document.getElementById('charEmoji').textContent = avatarEmoji();
    document.getElementById('charName').textContent = ch.name;
  } else {
    chip.style.display = 'none';
  }
  var hubAv = document.getElementById('hubAvatar');
  if (hubAv && ch) {
    hubAv.textContent = avatarEmoji();
    document.getElementById('hubCharName').textContent = ch.name;
    var parts = [];
    var cats = ['outfit', 'hat', 'pet', 'gear'];
    for (var c = 0; c < cats.length; c++) {
      var id = save.equipped && save.equipped[cats[c]];
      if (id) {
        for (var s = 0; s < SHOP.length; s++) {
          if (SHOP[s].id === id) parts.push(SHOP[s].emoji + ' ' + SHOP[s].name);
        }
      }
    }
    document.getElementById('hubGear').textContent = parts.length ? parts.join(' | ') : 'Visit the Shop to equip items';
  }
}

function avatarEmoji() {
  var ch = null;
  for (var i = 0; i < CHARACTERS.length; i++) {
    if (CHARACTERS[i].id === save.character) ch = CHARACTERS[i];
  }
  var base = ch ? ch.emoji : '?';
  if (save.equipped && save.equipped.hat) {
    for (var s = 0; s < SHOP.length; s++) {
      if (SHOP[s].id === save.equipped.hat) return SHOP[s].emoji;
    }
  }
  return base;
}

function shuffle(a) {
  var x = a.slice();
  for (var i = x.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = x[i]; x[i] = x[j]; x[j] = t;
  }
  return x;
}

function show(id) {
  var views = ['viewChar','viewHub','viewHowto','viewShop','viewMission','viewSort','viewTimeline','viewComplete'];
  for (var i = 0; i < views.length; i++) {
    var el = document.getElementById(views[i]);
    if (el) {
      if (views[i] === id) el.classList.remove('hidden');
      else el.classList.add('hidden');
    }
  }
}

function rangesOverlap(a, b) { return a.yearStart <= b.yearEnd && b.yearStart <= a.yearEnd; }
function clearlyBefore(a, b) { return a.yearEnd < b.yearStart; }
function clearlyAfter(a, b) { return a.yearStart > b.yearEnd; }

/* Music */
function startMusic() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    if (musicNodes.length) return;
    var master = audioCtx.createGain();
    master.gain.value = 0.05;
    master.connect(audioCtx.destination);
    var freqs = [174.61, 220.0];
    for (var i = 0; i < freqs.length; i++) {
      var osc = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freqs[i];
      g.gain.value = 0.45;
      var lfo = audioCtx.createOscillator();
      var lg = audioCtx.createGain();
      lfo.frequency.value = 0.06 + i * 0.03;
      lg.gain.value = 0.12;
      lfo.connect(lg);
      lg.connect(g.gain);
      osc.connect(g);
      g.connect(master);
      osc.start();
      lfo.start();
      musicNodes.push(osc, lfo);
    }
    musicOn = true;
    document.getElementById('musicBtn').textContent = 'Music: On';
  } catch (e) {
    document.getElementById('musicBtn').textContent = 'Music: N/A';
  }
}
function stopMusic() {
  for (var i = 0; i < musicNodes.length; i++) {
    try { musicNodes[i].stop(); } catch (e) {}
  }
  musicNodes = [];
  musicOn = false;
  document.getElementById('musicBtn').textContent = 'Music: Off';
}
document.getElementById('musicBtn').addEventListener('click', function () {
  if (musicOn) stopMusic();
  else startMusic();
});

/* Character */
function renderCharSelect() {
  var grid = document.getElementById('charGrid');
  grid.innerHTML = '';
  for (var i = 0; i < CHARACTERS.length; i++) {
    (function (ch) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'char-card' + (selectedCharId === ch.id ? ' selected' : '');
      b.innerHTML = '<div class="emoji">' + ch.emoji + '</div><div class="name">' + ch.name + '</div><div class="blurb">' + ch.blurb + '</div>';
      b.addEventListener('click', function () {
        selectedCharId = ch.id;
        renderCharSelect();
        document.getElementById('confirmCharBtn').disabled = false;
      });
      grid.appendChild(b);
    })(CHARACTERS[i]);
  }
  document.getElementById('confirmCharBtn').disabled = !selectedCharId;
  show('viewChar');
}
document.getElementById('confirmCharBtn').addEventListener('click', function () {
  if (!selectedCharId) return;
  save.character = selectedCharId;
  persist();
  renderHub();
});
document.getElementById('changeCharBtn').addEventListener('click', function () {
  selectedCharId = save.character;
  renderCharSelect();
});

/* Hub */
function renderHub() {
  if (!save.character) {
    renderCharSelect();
    return;
  }
  updateHUD();
  var grid = document.getElementById('modeGrid');
  grid.innerHTML = '';

  // Order Five featured first
  var orderBtn = document.createElement('button');
  orderBtn.type = 'button';
  orderBtn.className = 'mode-card featured';
  orderBtn.innerHTML = '<div class="name">Order Five</div><div class="meta">Sort 5 events oldest to newest. Perfect run = +15 coins!</div>';
  orderBtn.addEventListener('click', startSortFive);
  grid.appendChild(orderBtn);

  var packs = [
    {id:'mixed', name:'Full Timeline Run', meta:'Clue missions across all eras', filter: function () { return true; }},
    {id:'ancient', name:'Ancient World', meta:'Clue pack - early history', filter: function (e) { return e.era === 'Ancient'; }},
    {id:'classical', name:'Classical World', meta:'Clue pack - Greece, Rome, Church', filter: function (e) { return e.era === 'Classical'; }},
    {id:'medieval', name:'Medieval World', meta:'Clue pack - wider Middle Ages', filter: function (e) { return e.era === 'Medieval'; }},
    {id:'earlymod', name:'Renaissance and Exploration', meta:'Clue pack - reform and oceans', filter: function (e) { return e.era === 'Renaissance' || e.era === 'Exploration'; }},
    {id:'modern', name:'Modern World', meta:'Clue pack - revolutions to now', filter: function (e) { return e.era === 'Modern'; }},
    {id:'review', name:'Review Sealed', meta:'Clue pack from sealed events', filter: function (e) { return !!save.sealed[e.id]; }}
  ];

  for (var p = 0; p < packs.length; p++) {
    (function (packDef) {
      var pool = EVENTS.filter(packDef.filter);
      if (packDef.id === 'review' && pool.length < 2) return;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mode-card';
      btn.innerHTML = '<div class="name">' + packDef.name + '</div><div class="meta">' + packDef.meta + '<br/>' + pool.length + ' events</div>';
      btn.addEventListener('click', function () { startPack(packDef); });
      grid.appendChild(btn);
    })(packs[p]);
  }
  show('viewHub');
}
document.getElementById('howtoBtn').addEventListener('click', function () { show('viewHowto'); });
document.getElementById('howtoBackBtn').addEventListener('click', renderHub);

/* Shop */
function renderShop() {
  document.getElementById('shopCoins').textContent = save.coins || 0;
  var tabs = document.getElementById('shopTabs');
  tabs.innerHTML = '';
  var cats = ['outfit', 'hat', 'pet', 'gear'];
  for (var i = 0; i < cats.length; i++) {
    (function (cat) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = shopCat === cat ? 'active' : '';
      b.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
      b.addEventListener('click', function () { shopCat = cat; renderShop(); });
      tabs.appendChild(b);
    })(cats[i]);
  }
  var grid = document.getElementById('shopGrid');
  grid.innerHTML = '';
  for (var s = 0; s < SHOP.length; s++) {
    if (SHOP[s].cat !== shopCat) continue;
    (function (item) {
      var owned = (save.owned || []).indexOf(item.id) >= 0;
      var equipped = save.equipped && save.equipped[item.cat] === item.id;
      var div = document.createElement('div');
      div.className = 'shop-item' + (owned ? ' owned' : '') + (equipped ? ' equipped' : '');
      var priceText = owned ? (equipped ? 'Equipped - tap to unequip' : 'Owned - tap to equip') : (item.price + ' coins');
      div.innerHTML = '<div class="emoji">' + item.emoji + '</div><div class="name">' + item.name + '</div><div class="price">' + priceText + '</div>';
      div.addEventListener('click', function () {
        if (!owned) {
          if ((save.coins || 0) < item.price) {
            alert('Not enough coins. Complete missions to earn more!');
            return;
          }
          save.coins -= item.price;
          if (!save.owned) save.owned = [];
          save.owned.push(item.id);
          if (!save.equipped) save.equipped = {};
          save.equipped[item.cat] = item.id;
          persist();
          renderShop();
        } else {
          if (!save.equipped) save.equipped = {};
          if (save.equipped[item.cat] === item.id) save.equipped[item.cat] = null;
          else save.equipped[item.cat] = item.id;
          persist();
          renderShop();
        }
      });
      grid.appendChild(div);
    })(SHOP[s]);
  }
  show('viewShop');
}
document.getElementById('shopBtn').addEventListener('click', renderShop);
document.getElementById('shopBackBtn').addEventListener('click', renderHub);

/* Clue packs */
function startPack(packDef) {
  pack = packDef;
  var pool = shuffle(EVENTS.filter(packDef.filter));
  if (packDef.id !== 'review') {
    var un = pool.filter(function (e) { return !save.sealed[e.id]; });
    var se = pool.filter(function (e) { return !!save.sealed[e.id]; });
    pool = un.concat(se);
  }
  queue = pool.slice(0, Math.min(8, pool.length));
  qIndex = 0;
  if (!queue.length) {
    alert('Not enough events in this pack yet.');
    return;
  }
  startMission();
}

function startMission() {
  if (qIndex >= queue.length) {
    document.getElementById('completeTitle').textContent = 'Pack complete!';
    document.getElementById('completeBody').textContent =
      'Finished ' + queue.length + ' missions. You have ' + save.coins + ' coins. Visit the Shop!';
    show('viewComplete');
    return;
  }
  current = queue[qIndex];
  locked = false;
  document.getElementById('missionMeta').textContent = pack.name + ' - Mission ' + (qIndex + 1) + ' of ' + queue.length;
  document.getElementById('missionTitle').textContent = 'Clue from the Archives';
  document.getElementById('missionClue').textContent = '"' + current.clue + '"';
  var dots = document.getElementById('missionDots');
  dots.innerHTML = '';
  for (var i = 0; i < queue.length; i++) {
    var s = document.createElement('span');
    if (i < qIndex) s.className = 'done';
    if (i === qIndex) s.className = 'current';
    dots.appendChild(s);
  }
  var sameEra = EVENTS.filter(function (e) { return e.id !== current.id && e.era === current.era; });
  var pool = sameEra.length >= 3 ? sameEra : EVENTS.filter(function (e) { return e.id !== current.id; });
  var opts = shuffle([current].concat(shuffle(pool).slice(0, 3)));
  var box = document.getElementById('choices');
  box.innerHTML = '';
  document.getElementById('chooseFeedback').textContent = '';
  document.getElementById('chooseFeedback').className = 'feedback';
  document.getElementById('stepContinue').classList.add('hidden');
  for (var o = 0; o < opts.length; o++) {
    (function (ev) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'choice';
      b.textContent = ev.title;
      b.addEventListener('click', function () { onChoose(ev, b); });
      box.appendChild(b);
    })(opts[o]);
  }
  document.getElementById('stepChoose').classList.remove('hidden');
  document.getElementById('stepOrder').classList.add('hidden');
  document.getElementById('stepMap').classList.add('hidden');
  document.getElementById('stepStory').classList.add('hidden');
  show('viewMission');
}

function showContinue(label, fn) {
  var row = document.getElementById('stepContinue');
  row.classList.remove('hidden');
  var btn = document.getElementById('continueBtn');
  btn.textContent = label;
  btn.onclick = function () {
    row.classList.add('hidden');
    fn();
  };
}

function onChoose(ev, btn) {
  if (locked) return;
  locked = true;
  var buttons = document.getElementById('choices').children;
  for (var i = 0; i < buttons.length; i++) buttons[i].disabled = true;
  var fb = document.getElementById('chooseFeedback');
  if (ev.id === current.id) {
    btn.classList.add('correct');
    fb.textContent = 'Correct! +5 coins. Continue when ready.';
    fb.className = 'feedback good';
    save.stars = (save.stars || 0) + 1;
    addCoins(5);
  } else {
    btn.classList.add('wrong');
    for (var i = 0; i < buttons.length; i++) {
      if (buttons[i].textContent === current.title) buttons[i].classList.add('correct');
    }
    fb.textContent = 'Not quite. It was: ' + current.title + '. +2 coins for learning.';
    fb.className = 'feedback bad';
    addCoins(2);
  }
  showContinue('Continue to placement', showOrderStep);
}

function pickAnchors(event) {
  var same = EVENTS.filter(function (e) { return e.id !== event.id && e.era === event.era; });
  var pool = (same.length >= 3 ? same : EVENTS.filter(function (e) { return e.id !== event.id; })).slice();
  var earlier = pool.filter(function (e) { return clearlyBefore(e, event); }).sort(function (a, b) { return b.yearEnd - a.yearEnd; });
  var later = pool.filter(function (e) { return clearlyAfter(e, event); }).sort(function (a, b) { return a.yearStart - b.yearStart; });
  var overlapping = pool.filter(function (e) { return rangesOverlap(e, event); });
  var anchors = [];
  if (earlier.length) anchors.push(earlier[0]);
  if (later.length) anchors.push(later[0]);
  if (earlier.length > 1) anchors.push(earlier[1]);
  else if (later.length > 1) anchors.push(later[1]);
  else if (overlapping.length) anchors.push(overlapping[0]);
  var rest = shuffle(pool.filter(function (e) { return anchors.indexOf(e) < 0; }));
  while (anchors.length < 3 && rest.length) anchors.push(rest.pop());
  return anchors.slice(0, 3).sort(function (a, b) { return a.yearStart - b.yearStart; });
}

function showOrderStep() {
  locked = false;
  document.getElementById('stepChoose').classList.add('hidden');
  document.getElementById('stepOrder').classList.remove('hidden');
  document.getElementById('orderFeedback').textContent = '';
  document.getElementById('orderFeedback').className = 'feedback';
  document.getElementById('stepContinue').classList.add('hidden');
  var anchors = pickAnchors(current);
  var list = document.getElementById('orderList');
  list.innerHTML = '';
  for (var i = 0; i < anchors.length; i++) {
    var a = anchors[i];
    var row = document.createElement('div');
    row.className = 'order-item';
    var ov = rangesOverlap(a, current) ? ' - overlaps in time' : '';
    row.innerHTML = '<div class="date">' + a.yearLabel + '</div><div class="card">' + a.title +
      '<div class="muted" style="font-size:0.72rem;margin-top:2px">' + a.era + ov + '</div></div>';
    list.appendChild(row);
  }
  var ordered = anchors.slice().sort(function (a, b) { return a.yearStart - b.yearStart; });
  var positions = [];
  positions.push({ label: 'Clearly before ' + ordered[0].title, ok: clearlyBefore(current, ordered[0]) });
  for (var i = 0; i < ordered.length - 1; i++) {
    var L = ordered[i], R = ordered[i + 1];
    positions.push({
      label: 'Between ' + L.title + ' and ' + R.title,
      ok: clearlyAfter(current, L) && clearlyBefore(current, R)
    });
  }
  positions.push({
    label: 'Clearly after ' + ordered[ordered.length - 1].title,
    ok: clearlyAfter(current, ordered[ordered.length - 1])
  });
  for (var i = 0; i < ordered.length; i++) {
    if (rangesOverlap(ordered[i], current)) {
      positions.push({ label: 'Overlaps in time with ' + ordered[i].title, ok: true });
    }
  }
  var anyOk = false;
  for (var i = 0; i < positions.length; i++) if (positions[i].ok) anyOk = true;
  if (!anyOk) {
    if (clearlyBefore(current, ordered[0])) positions[0].ok = true;
    else if (clearlyAfter(current, ordered[ordered.length - 1])) positions[ordered.length].ok = true;
    else positions[Math.min(1, positions.length - 1)].ok = true;
  }
  var correct = positions.filter(function (p) { return p.ok; });
  var wrong = shuffle(positions.filter(function (p) { return !p.ok; })).slice(0, Math.max(0, 4 - correct.length));
  var showPos = shuffle(correct.concat(wrong));
  var row = document.getElementById('insertRow');
  row.innerHTML = '';
  for (var i = 0; i < showPos.length; i++) {
    (function (pos) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'insert-btn';
      b.textContent = pos.label;
      b.addEventListener('click', function () { onOrder(pos, b, showPos); });
      row.appendChild(b);
    })(showPos[i]);
  }
}

function onOrder(pos, btn, allPos) {
  if (locked) return;
  locked = true;
  var buttons = document.getElementById('insertRow').children;
  for (var i = 0; i < buttons.length; i++) buttons[i].disabled = true;
  var fb = document.getElementById('orderFeedback');
  if (pos.ok) {
    btn.classList.add('correct');
    fb.textContent = 'Good placement. +5 coins. ' + current.title + ': ' + current.yearLabel + '.';
    fb.className = 'feedback good';
    save.stars = (save.stars || 0) + 1;
    addCoins(5);
  } else {
    btn.classList.add('wrong');
    for (var i = 0; i < buttons.length; i++) {
      if (allPos[i] && allPos[i].ok) buttons[i].classList.add('correct');
    }
    fb.textContent = current.title + ' spans ' + current.yearLabel + '. +2 coins.';
    fb.className = 'feedback bad';
    addCoins(2);
  }
  showContinue('Continue to map', showMapStep);
}

function showMapStep() {
  locked = false;
  document.getElementById('stepOrder').classList.add('hidden');
  document.getElementById('stepMap').classList.remove('hidden');
  document.getElementById('mapFeedback').textContent = '';
  document.getElementById('mapFeedback').className = 'feedback';
  document.getElementById('mapPin').classList.remove('show');
  document.getElementById('stepContinue').classList.add('hidden');
  var correct = null;
  for (var i = 0; i < REGIONS.length; i++) {
    if (REGIONS[i].id === current.region) correct = REGIONS[i];
  }
  if (!correct) correct = REGIONS[0];
  var others = REGIONS.filter(function (r) { return r.id !== correct.id; });
  var opts = shuffle([correct].concat(shuffle(others).slice(0, 3)));
  var box = document.getElementById('mapRegions');
  box.innerHTML = '';
  for (var i = 0; i < opts.length; i++) {
    (function (r) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = r.label;
      b.addEventListener('click', function () { onMap(r, correct, b); });
      box.appendChild(b);
    })(opts[i]);
  }
}

function onMap(chosen, correct, btn) {
  if (locked) return;
  locked = true;
  var buttons = document.getElementById('mapRegions').children;
  for (var i = 0; i < buttons.length; i++) buttons[i].disabled = true;
  var fb = document.getElementById('mapFeedback');
  var pin = document.getElementById('mapPin');
  pin.style.left = correct.pin[0] + '%';
  pin.style.top = correct.pin[1] + '%';
  pin.classList.add('show');
  if (chosen.id === correct.id) {
    btn.classList.add('correct');
    fb.textContent = 'Mapped! +5 coins. Continue to the story.';
    fb.className = 'feedback good';
    save.stars = (save.stars || 0) + 1;
    addCoins(5);
  } else {
    btn.classList.add('wrong');
    for (var i = 0; i < buttons.length; i++) {
      if (buttons[i].textContent === correct.label) buttons[i].classList.add('correct');
    }
    fb.textContent = 'Best fit: ' + correct.label + '. +2 coins.';
    fb.className = 'feedback bad';
    addCoins(2);
  }
  if (!save.sealed[current.id]) save.sealed[current.id] = true;
  persist();
  showContinue('Read the story', showStory);
}

function showStory() {
  document.getElementById('stepMap').classList.add('hidden');
  document.getElementById('stepStory').classList.remove('hidden');
  document.getElementById('stepContinue').classList.add('hidden');
  document.getElementById('storyTitle').textContent = current.title;
  var regionLabel = '';
  for (var i = 0; i < REGIONS.length; i++) {
    if (REGIONS[i].id === current.region) regionLabel = REGIONS[i].label;
  }
  var kind = KINDS[current.kind] || '';
  document.getElementById('storyWhen').textContent = current.yearLabel + ' - ' + current.era + ' - ' + regionLabel + ' - ' + kind;
  document.getElementById('storyWhat').textContent = current.what;
  document.getElementById('storyWhy').textContent = 'Why it matters: ' + current.why;
  document.getElementById('nextBtn').textContent = qIndex >= queue.length - 1 ? 'Finish pack' : 'Next mission';
}

/* Order Five */
function startSortFive() {
  sortItems = shuffle(EVENTS).slice(0, 5);
  document.getElementById('sortMeta').textContent = 'Order Five - oldest at top';
  document.getElementById('sortFeedback').textContent = '';
  document.getElementById('sortFeedback').className = 'feedback';
  document.getElementById('sortCheckBtn').disabled = false;
  renderSortList();
  show('viewSort');
}

function renderSortList() {
  var ul = document.getElementById('sortList');
  ul.innerHTML = '';
  for (var idx = 0; idx < sortItems.length; idx++) {
    (function (i) {
      var ev = sortItems[i];
      var li = document.createElement('li');
      li.innerHTML = '<span class="num">' + (i + 1) + '</span><span class="title">' + ev.title + '</span>' +
        '<span class="move">' +
        '<button type="button" data-dir="up" ' + (i === 0 ? 'disabled' : '') + '>Up</button>' +
        '<button type="button" data-dir="down" ' + (i === sortItems.length - 1 ? 'disabled' : '') + '>Down</button>' +
        '</span>';
      var btns = li.querySelectorAll('button');
      for (var b = 0; b < btns.length; b++) {
        btns[b].addEventListener('click', function (ev2) {
          var dir = ev2.currentTarget.getAttribute('data-dir');
          var j = dir === 'up' ? i - 1 : i + 1;
          if (j < 0 || j >= sortItems.length) return;
          var tmp = sortItems[i];
          sortItems[i] = sortItems[j];
          sortItems[j] = tmp;
          renderSortList();
        });
      }
      ul.appendChild(li);
    })(idx);
  }
}

document.getElementById('sortCheckBtn').addEventListener('click', function () {
  var correct = sortItems.slice().sort(function (a, b) {
    return a.yearStart - b.yearStart || a.yearEnd - b.yearEnd;
  });
  var score = 0;
  var lis = document.getElementById('sortList').children;
  for (var i = 0; i < sortItems.length; i++) {
    if (sortItems[i].id === correct[i].id) {
      score++;
      lis[i].classList.add('right');
    } else {
      lis[i].classList.add('wrong');
    }
    var t = lis[i].querySelector('.title');
    t.innerHTML = sortItems[i].title + '<div class="muted" style="font-size:0.75rem">' + sortItems[i].yearLabel + '</div>';
  }
  var fb = document.getElementById('sortFeedback');
  if (score === 5) {
    fb.textContent = 'Perfect order! +15 coins and +3 stars.';
    fb.className = 'feedback good';
    addCoins(15);
    save.stars = (save.stars || 0) + 3;
  } else {
    fb.textContent = score + '/5 in the right slot. +' + (score * 2) + ' coins. Dates shown above.';
    fb.className = 'feedback bad';
    addCoins(score * 2);
    if (score > 0) save.stars = (save.stars || 0) + 1;
  }
  for (var i = 0; i < sortItems.length; i++) save.sealed[sortItems[i].id] = true;
  persist();
  document.getElementById('sortCheckBtn').disabled = true;
});
document.getElementById('sortHubBtn').addEventListener('click', renderHub);

/* Timeline */
function renderTimeline() {
  var host = document.getElementById('timelineList');
  host.innerHTML = '';
  var eras = ['Ancient', 'Classical', 'Medieval', 'Renaissance', 'Exploration', 'Modern'];
  var sorted = EVENTS.slice().sort(function (a, b) { return a.yearStart - b.yearStart; });
  for (var e = 0; e < eras.length; e++) {
    var era = eras[e];
    var group = sorted.filter(function (ev) { return ev.era === era; });
    if (!group.length) continue;
    var h = document.createElement('h3');
    h.textContent = era;
    h.style.cssText = 'color:var(--accent2);margin:16px 0 8px;font-size:1.05rem';
    host.appendChild(h);
    for (var i = 0; i < group.length; i++) {
      var ev = group[i];
      var div = document.createElement('div');
      div.style.cssText = 'display:grid;grid-template-columns:110px 1fr;gap:8px;padding:8px 0;border-bottom:1px solid var(--border);font-size:0.85rem';
      var sealed = save.sealed[ev.id] ? '* ' : '';
      div.innerHTML = '<div style="color:var(--accent2)">' + ev.yearLabel + '</div><div><strong style="color:var(--text)">' +
        sealed + ev.title + '</strong><div class="muted">' + ev.region + ' - ' + (KINDS[ev.kind] || ev.kind) + '</div></div>';
      host.appendChild(div);
    }
  }
  show('viewTimeline');
}
document.getElementById('timelineBtn').addEventListener('click', renderTimeline);
document.getElementById('timelineBackBtn').addEventListener('click', renderHub);

document.getElementById('nextBtn').addEventListener('click', function () { qIndex++; startMission(); });
document.getElementById('hubBtn').addEventListener('click', renderHub);
document.getElementById('completeHubBtn').addEventListener('click', renderHub);
document.getElementById('resetBtn').addEventListener('click', function () {
  if (confirm('Reset all progress, coins, and shop items on this device?')) {
    save = defaultSave();
    persist();
    selectedCharId = null;
    renderCharSelect();
  }
});

// Boot
if (save.character) renderHub();
else renderCharSelect();
