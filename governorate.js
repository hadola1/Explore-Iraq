// Get Governorate Name
const params = new URLSearchParams(window.location.search);
const name = params.get("name");

// Governorates Information
const governorates = {
"Baghdad": {
    description: "Baghdad is the capital of Iraq, famous for its ancient history, cultural heritage, museums, religious landmarks and beautiful Tigris River.",
    landmarks: [
        {
    name: "Iraqi National Museum",
    description: "The Iraqi National Museum preserves thousands of artifacts representing the ancient civilizations of Mesopotamia, including Sumerian, Babylonian and Assyrian heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/National_Museum_of_Iraq.jpg?width=900",
    credit: "Photo: Solider 16IQ",
    creditUrl: "https://commons.wikimedia.org/wiki/File:National_Museum_of_Iraq.jpg"
},
        {
    name: "Baghdadi Museum",
    description: "The Baghdadi Museum is a folklore museum located near the Tigris River. It displays scenes of traditional Baghdadi life, including old markets, cafés, crafts and weddings.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Baghdadi_Museum.jpg?width=900",
    credit: "Photo: Aziz1005 – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Baghdadi_Museum.jpg"
},
        {
    name: "Natural History Museum",
    description: "The Natural History Museum in Baghdad is associated with the University of Baghdad. It preserves and presents specimens related to animals, plants and the natural environment.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Taxidermy_of_a_wild_Iraqi_goat%2C_Natural_History_Museum%2C_Baghdad%2C_1954.png?width=900",
    credit: "Photo: Unknown author – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Taxidermy_of_a_wild_Iraqi_goat,_Natural_History_Museum,_Baghdad,_1954.png"
},
        {
    name: "Al-Mutanabbi Street",
    description: "Al-Mutanabbi Street is Baghdad's famous book market, where readers, writers and visitors gather among bookstores and historic cafes.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/001126-AlMutanabbi-Baghdad-IMG_8165-2.jpg?width=900",
    credit: "Photo: Safa Daneshvar",
    creditUrl: "https://commons.wikimedia.org/wiki/File:001126-AlMutanabbi-Baghdad-IMG_8165-2.jpg"
},
        {
    name: "Al-Shabandar Cafe",
    description: "Al-Shabandar Cafe is one of Baghdad's oldest and most famous traditional cafés. Located on Al-Mutanabbi Street, it has been an important meeting place for writers, poets and intellectuals.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D9%85%D9%82%D9%87%D9%89%20%D8%A7%D9%84%D8%B4%D8%A7%D8%A8%D9%86%D8%AF%D8%B1%20%D9%81%D9%8A%20%D8%B4%D8%A7%D8%B1%D8%B9%20%D8%A7%D9%84%D9%85%D8%AA%D9%86%D8%A8%D9%8A.jpg?width=900",
    credit: "Photo: Karrarheydar – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:مقهى_الشابندر_في_شارع_المتنبي.jpg"
},
        {
    name: "Al-Rasheed Street",
    description: "Al-Rasheed Street is one of Baghdad's oldest and most historic streets. It is famous for its traditional buildings, historic shops, cafés and architectural heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-Rashid%20Street.jpg?width=900",
    credit: "Photo: Thegiantofgiants – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Al-Rashid_Street.jpg"
},
        {
    name: "Al-Mustansiriya School",
    description: "Al-Mustansiriya School is a historic Abbasid educational institution founded in Baghdad in 1233. It was an important centre of learning in the Islamic world.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-Mustansriah%20School%20-%20Hallway.jpg?width=900",
    credit: "Photo: Samir Al-Ibrahem – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Al-Mustansriah_School_-_Hallway.jpg"
},
        {
    name: "Abbasid Palace",
    description: "The Abbasid Palace is a historic architectural landmark in Baghdad, representing the city's Abbasid-era heritage and traditional Islamic architecture.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Abbasid_Palace.jpg?width=900",
    credit: "Photo: Mohammed Qays Kazem – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Abbasid_Palace.jpg"
},
        {
    name: "Al-Qishla Clock Tower",
    description: "The Al-Qishla Clock Tower is a historic landmark in Baghdad, built during the Ottoman period. It stands within the Qishla building near the Tigris River and represents an important part of the city's heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Qushla%20clock%2C%20Baghdad.jpg?width=900",
    credit: "Photo: MohammadHuzam – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Qushla_clock,_Baghdad.jpg"
},
        {
    name: "Khan Murjan",
    description: "Khan Murjan is a historic 14th-century caravanserai in Baghdad. It was built to accommodate merchants and travelers visiting the city and is famous for its traditional architecture.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Khan%20Murjan.jpg?width=900",
    credit: "Photo: David Stanley – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Khan_Murjan.jpg"
},
{
    name: "Al-Murjaniya School (Murjan Mosque)",
    description: "Al-Murjaniya School is a historic educational and religious building in Baghdad, dating back to the 14th century. It is known for its traditional Islamic architecture and its historic minaret.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Murjan%20Mosque.jpg?width=900",
    credit: "Photo: David Stanley – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Murjan_Mosque.jpg"
},

        {
    name: "Al-Wastani Gate",
    description: "Al-Wastani Gate is a historic gate dating back to the Abbasid period. Built around 1120, it is the last surviving medieval gate of old Baghdad and an important part of the city's defensive history.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-wastani%20gate.jpg?width=900",
    credit: "Photo: David Stanley – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Al-wastani_gate.jpg"
},

        {
    name: "Aqar Quf (Dur-Kurigalzu)",
    description: "Aqar Quf is an important archaeological site west of Baghdad. It contains the remains of the ancient Kassite city of Dur-Kurigalzu, including its famous ziggurat.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/1.%20Aqar-Quf%20%28Dur-Kurigalzu%29%2C%20western%20Baghdad%2C%20Iraq.%20The%20remains%20of%20the%20Kassite%20era%20ziggurat%20appear.jpg?width=900",
    credit: "Photo: Osama Shukir Muhammed Amin – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:1._Aqar-Quf_(Dur-Kurigalzu),_western_Baghdad,_Iraq._The_remains_of_the_Kassite_era_ziggurat_appear.jpg"
},
       
        {
    name: "Taq Kasra (Arch of Ctesiphon)",
    description: "Taq Kasra is a famous ancient Sasanian monument located in the archaeological city of Ctesiphon near Salman Pak, within Baghdad Governorate. It is famous for its enormous brick arch.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ctesiphon.jpg?width=900",
    credit: "Photo: L. Fransen – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ctesiphon.jpg"
},

       {
    name: "Al-Kadhimiya Holy Shrine",
    description: "The Al-Kadhimiya Holy Shrine is one of Baghdad's most important religious landmarks. It contains the tombs of Imam Musa Al-Kadhim and Imam Muhammad Al-Jawad.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-Khadhumain%20shrine%20in%20baghdad.jpg?width=900",
    credit: "Photo: Jafaralshamma – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Al-Khadhumain_shrine_in_baghdad.jpg"
},
        {
    name: "Abu Hanifa Mosque",
    description: "Abu Hanifa Mosque is located in the Adhamiyah district of Baghdad. It is an important religious and historical landmark and contains the shrine of Imam Abu Hanifa Al-Numan.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%AC%D8%A7%D9%85%D8%B9%20%D8%A7%D8%A8%D9%8A%20%D8%AD%D9%86%D9%8A%D9%81%D8%A9%20%D8%A7%D9%84%D9%86%D8%B9%D9%85%D8%A7%D9%86%20%D9%81%D9%8A%20%D8%A8%D8%BA%D8%AF%D8%A7%D8%AF.jpg?width=900",
    credit: "Photo: Ali.tinbo – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:جامع_ابي_حنيفة_النعمان_في_بغداد.jpg"
},
{
    name: "Al-Rahman Mosque",
    description: "Al-Rahman Mosque is an unfinished mosque located in the Al-Mansour district of Baghdad. Its impressive architecture makes it a recognizable landmark in the city.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-Rahman%20Mosque2023.png?width=900",
    credit: "Photo: Ayham4002 – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Al-Rahman_Mosque2023.png"
},

{
    name: "Haydar-Khana Mosque",
    description: "Haydar-Khana Mosque is a historic mosque located on Al-Rasheed Street in Baghdad. It is known for its traditional Islamic architecture and historic domes.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Haydar-Khana%20Mosque.png?width=900",
    credit: "Photo: Ayham4002 – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Haydar-Khana_Mosque.png"
},

       {
    name: "Sheikh Abdul Qadir Al-Gilani Shrine",
    description: "The shrine of Sheikh Abdul Qadir Al-Gilani is located in the Bab Al-Sheikh area of Baghdad. It is an important religious and historical landmark and attracts visitors from many countries.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%A7%D9%84%D8%AD%D8%B6%D8%B1%D8%A9%20%D8%A7%D9%84%D9%82%D8%A7%D8%AF%D8%B1%D9%8A%D8%A9%20%D9%85%D9%86%D8%B8%D8%B1%20%D8%B9%D8%A7%D9%85.jpg?width=900",
    credit: "Photo: Mustafa Waad Saeed – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:الحضرة_القادرية_منظر_عام.jpg"
},
        {
    name: "Al-Khulafa Mosque",
    description: "Al-Khulafa Mosque is a historic mosque in central Baghdad, dating back to the Abbasid era. It is famous for its ancient minaret, which is one of the oldest surviving architectural features in Baghdad.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-Khulafa%20Mosque%20in%20Baghdad.jpg?width=900",
    credit: "Photo: Usamasaad – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Al-Khulafa_Mosque_in_Baghdad.jpg"
},
        {
    name: "Umm Al-Qura Mosque",
    description: "Umm Al-Qura Mosque is a large and distinctive mosque in Baghdad. It is known for its impressive architecture, large dome and tall minarets.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%AC%D8%A7%D9%85%D8%B9%20%D8%A3%D9%85%20%D8%A7%D9%84%D9%82%D8%B1%D9%89.jpg?width=900",
    credit: "Photo: Mohammed Harith Khalil – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:جامع_أم_القرى.jpg"
},
        {
    name: "Baratha Mosque",
    description: "Baratha Mosque is a historic mosque in Baghdad. It is known for its religious and historical significance and its traditional Islamic architecture.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%AC%D8%A7%D9%85%D8%B9%20%D8%A8%D8%B1%D8%A7%D8%AB%D8%A7.jpg?width=900",
    credit: "Photo: Zaid isam – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:جامع_براثا.jpg"
},
        {
    name: "Al-Shaheed Monument",
    description: "Al-Shaheed Monument is one of Baghdad's most famous landmarks. It was designed by Iraqi artist Ismail Fattah Al-Turk and opened in 1983 to commemorate Iraqi martyrs.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Monument%20of%20martyr.jpg?width=900",
    credit: "Photo: Taifshakir – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Monument_of_martyr.jpg"
},
       {
    name: "Freedom Monument",
    description: "The Freedom Monument is one of Baghdad's most famous landmarks. Designed by Iraqi artist Jawad Saleem, it commemorates the 1958 Iraqi Revolution and represents the struggle for freedom.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/نصب%20الحرية%20في%20بغداد.jpg?width=900",
    credit: "Photo: Zahraa alshammari – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:نصب_الحرية_في_بغداد.jpg"
},
        {
    name: "Unknown Soldier Monument",
    description: "The Monument to the Unknown Soldier is located in Baghdad near Al-Zawraa Park. Opened in 1982, its design represents a shield falling from a soldier's hand and commemorates fallen Iraqi soldiers.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20Unknown%20Soldier%20monument%2C%20Baghdad%2C%201959.jpg?width=900",
    credit: "Photo: Unknown author – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:The_Unknown_Soldier_monument,_Baghdad,_1959.jpg"
},
        {
    name: "Victory Arch (Swords of Qadisiyah)",
    description: "The Victory Arch, also known as the Swords of Qadisiyah, is a famous monument in central Baghdad. It consists of two large arches featuring bronze hands holding crossed swords. It was officially opened in 1989.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Victory%20Arch.jpg?width=900",
    credit: "Photo: Lasombrasecreta – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Victory_Arch.jpg"
},
       {
    name: "Kahramana Monument",
    description: "The Kahramana Monument is a famous fountain in Al-Sa'doun Street in Baghdad. Created by Iraqi sculptor Mohammed Ghani Hikmat and unveiled in 1971, it depicts Morgiana pouring oil into jars to defeat the forty thieves from the famous tale of Ali Baba.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kahramanah%202.jpg?width=900",
    credit: "Photo: Mahmoudalrawi – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Kahramanah_2.jpg"
},
        {
    name: "Al-Zawraa Park",
    description: "Al-Zawraa Park is one of Baghdad's most famous public parks. It features green spaces, lakes, amusement rides and recreational areas for families.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-Zawra%27a%20Park.png?width=900",
    credit: "Photo: MohammadHuzam – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Al-Zawra'a_Park.png"
},
        {
    name: "Baghdad Zoo",
    description: "Baghdad Zoo is located inside Al-Zawraa Gardens. It opened in 1971 and is home to different animal species, making it a popular family attraction.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Baghdad%20Zoo%20-%20%D8%AD%D8%AF%D9%8A%D9%82%D8%A9%20%D8%AD%D9%8A%D9%88%D8%A7%D9%86%D8%A7%D8%AA%20%D8%A8%D8%BA%D8%AF%D8%A7%D8%AF%20%2833861662423%29.jpg?width=900",
    credit: "Photo: Mohammad Ali Huzam – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Baghdad_Zoo_-_حديقة_حيوانات_بغداد_(33861662423).jpg"
},
        {
    name: "Baghdad Tourist Island",
    description: "Baghdad Tourist Island is a popular recreational destination located on the Tigris River north of Baghdad. It features gardens, entertainment facilities, open spaces and places for family activities.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Baghdad%20tourism%20island%201.jpg?width=900",
    credit: "Photo: Hassan Majed – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Baghdad_tourism_island_1.jpg"
},
        {
    name: "Abu Nuwas Street",
    description: "Abu Nuwas Street runs along the eastern bank of the Tigris River in Baghdad. It is known for its restaurants, traditional Iraqi masgouf and beautiful river views.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%B4%D8%A7%D8%B1%D8%B9%20%D8%A7%D8%A8%D9%88%20%D9%86%D8%A4%D8%A7%D8%B3.jpg?width=900",
    credit: "Photo: Mustafa Nader – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:شارع_ابو_نؤاس.jpg"
},
       {
    name: "Tigris River Corniche",
    description: "The Tigris River Corniche is a scenic riverside area in Baghdad. It offers beautiful views of the Tigris River and its bridges, making it a popular place for walking and relaxation.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tigris_river_in_Baghdad.png?width=900",
    credit: "Photo: MohammadHuzam – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Tigris_river_in_Baghdad.png"
},
        {
    name: "Church of Our Lady of Salvation",
    description: "The Church of Our Lady of Salvation is a Syriac Catholic church located in central Baghdad. It is an important Christian religious landmark and a symbol of the city's cultural and religious heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D9%83%D9%86%D9%8A%D8%B3%D8%A9%20%D8%B3%D9%8A%D8%AF%D8%A9%20%D8%A7%D9%84%D9%86%D8%AC%D8%A7%D8%A9%20%D9%81%D9%8A%20%D8%A8%D8%BA%D8%AF%D8%A7%D8%AF%2013.jpg?width=900",
    credit: "Photo: Alli Khalil – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:كنيسة_سيدة_النجاة_في_بغداد_13.jpg"
},
        {
    name: "Al-Sarafiya Bridge",
    description: "Al-Sarafiya Bridge is a historic steel bridge crossing the Tigris River in Baghdad. It connects the two sides of the city and is known for its distinctive iron structure.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-sarrafiya%20bridge%20in%20Baghdad.jpeg?width=900",
    credit: "Photo: Mahmoudalrawi – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Al-sarrafiya_bridge_in_Baghdad.jpeg"
},
        {
    name: "Al-Jadriya Bridge",
    description: "Al-Jadriya Bridge is an important bridge crossing the Tigris River in Baghdad. It connects the Al-Jadriya area with other parts of the capital and offers beautiful views of the river.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%AC%D8%B3%D8%B1%20%D8%A7%D9%84%D8%AC%D8%A7%D8%AF%D8%B1%D9%8A%D8%A9%20%D9%81%D9%8A%20%D8%A8%D8%BA%D8%AF%D8%A7%D8%AF.jpg?width=900",
    credit: "Photo: Zahraa alshammari – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:جسر_الجادرية_في_بغداد.jpg"
},
        {
    name: "Baghdad Tower",
    description: "Baghdad Tower is a famous telecommunications and observation tower in the capital. It opened in 1994 and is one of Baghdad's recognizable modern landmarks.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Baghdad%20Tower.jpg?width=900",
    credit: "Photo: Solider 16IQ – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Baghdad_Tower.jpg"
},
   {
    name: "University of Baghdad",
    description: "The University of Baghdad is one of Iraq's largest and oldest universities. Its main campus is located in Al-Jadriya and is famous for its distinctive architectural design.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/University_of_Baghdad.jpg?width=900",
    credit: "Photo: Ali hassan 28 – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:University_of_Baghdad.jpg"
} ]
},
    
   
    


   "Basra": {
    description: "Basra is a historic city in southern Iraq, famous for its rivers, palm gardens, traditional architecture, cultural heritage and connection to the Arabian Gulf.",
    landmarks: [
        {
    name: "Basra Archaeological Museum",
    description: "The Basra Archaeological Museum is located in a former presidential palace beside the Shatt Al-Arab River. It displays artifacts from the ancient civilizations of Mesopotamia.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Basra%20Museum%20in%20Iraq%20April%202017.jpg?width=900",
    credit: "Photo: PersianDutchNetwork – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Basra_Museum_in_Iraq_April_2017.jpg"
},
        {
    name: "Old Basra",
    description: "Old Basra is a historic area that reflects the city's rich cultural and architectural heritage. It is known for its traditional streets, historic buildings and distinctive local character.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Basrah.JPG?width=900",
    credit: "Photo: Lordali91 – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Basrah.JPG"
},
        {
    name: "Old Basra Shanasheel Houses",
    description: "The traditional Shanasheel houses are among the most distinctive features of old Basra. They are famous for their beautifully carved wooden balconies and windows, reflecting the city's rich architectural heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Basra%20Shanashels%20%2830375715864%29.jpg?width=900",
    credit: "Photo: David Stanley – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Basra_Shanashels_(30375715864).jpg"
},

        {
    name: "Al-Ashar Historic District",
    description: "Al-Ashar is one of the historic districts of Basra. It developed around Al-Ashar Creek and became an important centre of trade, traditional architecture and commercial activity.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-Ashar%20canal%20in%202025.jpg?width=900",
    credit: "Photo: Clemens Schmillen – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Al-Ashar_canal_in_2025.jpg"
},

        {
    name: "Al-Ashar Souk",
    description: "Al-Ashar Souk is a traditional market in Basra, known for its shops and commercial activity. The historic market area reflects the city's long history as an important trading centre.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ministry%20of%20Information%20First%20World%20War%20Official%20Collection%20Q25671.jpg?width=900",
    credit: "Photo: Imperial War Museums Collection – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ministry_of_Information_First_World_War_Official_Collection_Q25671.jpg"
},
        {
    name: "Shatt Al-Arab River",
    description: "The Shatt Al-Arab River is formed by the meeting of the Tigris and Euphrates rivers near Al-Qurnah. It flows through Basra towards the Arabian Gulf and is an important part of the city's natural beauty and history.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Basra%2CShatt-Al-Arab.jpg?width=900",
    credit: "Photo: Naseem95yak – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Basra,Shatt-Al-Arab.jpg"
},

        {
    name: "Shatt Al-Arab Corniche",
    description: "The Basra Corniche is a beautiful riverside promenade along the Shatt Al-Arab River. It is a popular place for walking, enjoying river views and taking boat trips.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Basra%20Corniche%20%2831103903525%29.jpg?width=900",
    credit: "Photo: David Stanley – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Basra_Corniche_(31103903525).jpg"
},
       {
    name: "Badr Shakir Al-Sayyab Statue",
    description: "This bronze statue commemorates Badr Shakir Al-Sayyab, one of Iraq's most famous modern poets and a pioneer of Arabic free verse poetry. It stands on the Basra Corniche overlooking the Shatt Al-Arab River.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Statue%20of%20Badr%20Shakir%20al%20Sayyeb%20%2831042494211%29.jpg?width=900",
    credit: "Photo: David Stanley – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Statue_of_Badr_Shakir_al_Sayyeb_(31042494211).jpg"
},
      {
    name: "Jaykur Village – Birthplace of Badr Shakir Al-Sayyab",
    description: "Jaykur is a village in Abu Al-Khasib, Basra, famous as the birthplace of Iraqi poet Badr Shakir Al-Sayyab. His childhood home is an important cultural landmark connected to his life and literary legacy.",
    image: "https://www.alsumaria.tv/uploadImages/DocumentImages/NB-125697-635602047261616181.JPG",
    credit: "Photo: Alsumaria News",
    creditUrl: "https://www.alsumaria.tv/news/localnews/125697"
},
        {
    name: "Abu Al-Khasib Palm Gardens",
    description: "Abu Al-Khasib is famous for its beautiful date palm gardens along the Shatt Al-Arab River. These fertile orchards are an important part of Basra's agricultural heritage and are known for producing high-quality dates.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%A7%D9%84%D8%A8%D8%B5%D8%B1%D8%A9%D8%8C%20%D8%A3%D8%A8%D9%88%20%D8%A7%D9%84%D8%AE%D8%B5%D9%8A%D8%A8.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Nature_of_Iraq"
},
        {
    name: "Al-Qurnah – Meeting Point of the Tigris and Euphrates",
    description: "Al-Qurnah is a historic town in Basra Governorate, famous for the meeting of the Tigris and Euphrates rivers. Their waters form the Shatt Al-Arab River, which flows towards the Arabian Gulf.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/ISS067-E-169929%20-%20View%20of%20Earth%20-%20Shatt%20al-Arab%20-%20Al-Qurnah%20-%20Euphrates%20and%20Tigris%20confluence%20%28cropped%29.jpg?width=900",
    credit: "Photo: NASA – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:ISS067-E-169929_-_View_of_Earth_-_Shatt_al-Arab_-_Al-Qurnah_-_Euphrates_and_Tigris_confluence_(cropped).jpg"
},
        {
    name: "Adam's Tree in Al-Qurnah",
    description: "Adam's Tree is a famous historical landmark in Al-Qurnah, near the meeting point of the Tigris and Euphrates rivers. Local tradition associates the ancient tree with the story of the Garden of Eden.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Adam%27s%20tree.jpg?width=900",
    credit: "Photo: Omer1993q – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Adam%27s_tree.jpg"
},
        {
    name: "Al-Faw Peninsula",
    description: "Al-Faw Peninsula is located in southern Basra Governorate, extending towards the Arabian Gulf. It is known for its coastal landscape, strategic location and importance to Iraq's maritime activities.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-faw.jpg?width=900",
    credit: "Image: UNEP / ChrisO – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Al-faw.jpg"
},
        {
    name: "Basra International Stadium",
    description: "Basra International Stadium is one of Iraq's largest football stadiums. Opened in 2013, it is part of Basra Sports City and hosts major national and international football matches.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Basra%20International%20Stadium%20Opening.JPG?width=900",
    credit: "Photo: Yesar Al-Maleki – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Basra_International_Stadium_Opening.JPG"
},
        {
    name: "Imam Ali Mosque (Al-Khatwa)",
    description: "Imam Ali Mosque, also known as Al-Khatwa Mosque, is a historic religious landmark in Basra. It is traditionally associated with Imam Ali and is an important place of worship and pilgrimage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Imam%20Ali%20Mosque%20%2831131130766%29.jpg?width=900",
    credit: "Photo: David Stanley – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Imam_Ali_Mosque_(31131130766).jpg"
},
        {
    name: "Al-Hasan Al-Basri Shrine",
    description: "The shrine of Al-Hasan Al-Basri is a historic religious site in Basra. It commemorates the famous Muslim scholar and preacher Hasan Al-Basri, who lived during the early Islamic period.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Al%20Hasan%20of%20Basra%20Shrine.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Al_Hasan_of_Basra_Shrine.jpg"
},
       {
    name: "Al-Zubair ibn Al-Awwam Shrine",
    description: "The shrine of Al-Zubayr ibn al-Awwam is located in Al-Zubair district, southwest of Basra. It is an important historical and religious landmark associated with one of the companions of Prophet Muhammad.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tomb%20of%20Zubayr.jpg?width=900",
    credit: "Photo: sunniaffairs.gov.iq – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Tomb_of_Zubayr.jpg"
},

   {
    name: "Remains of the Old Basra Mosque",
    description: "The remains of the Old Basra Mosque belong to one of the earliest mosques in Islamic history. Founded around 635 AD, the mosque is also known as Imam Ali Mosque or Al-Khatwa Mosque. Parts of its original historic structure still remain in Basra.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Imam%20Ali%20Mosque%20in%20Basra.jpg?width=900",
    credit: "Photo: David Stanley – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Imam_Ali_Mosque_in_Basra.jpg"
},
        
        {
    name: "Mar Toma Church",
    description: "Mar Toma Church is a historic Chaldean Catholic church in Basra. It represents an important part of the city's Christian heritage and reflects the long history of the Chaldean community in southern Iraq.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chaldean%20church%20in%20Basra.jpg?width=900",
    credit: "Photo: Mar Sharb – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Chaldean_church_in_Basra.jpg"
},
        {
    name: "Basra Old City in Al-Zubair",
    description: "The Old City of Al-Zubair contains historic residential quarters dating back to the Abbasid era. Archaeological excavations have revealed ancient houses, narrow streets and traditional infrastructure that reflect the rich history of the area.",
    image: "https://www.alsumaria.tv/uploadImages/DocumentImages/Doc-P-525075-638820369314999358.jpeg",
    credit: "Photo: Alsumaria News",
    creditUrl: "https://www.alsumaria.tv/news/localnews/525075"
},
    ]
},


   "Nineveh": {
    description: "Nineveh is a historic governorate in northern Iraq, famous for the ancient Assyrian civilization, the city of Mosul, historic churches, monasteries and archaeological sites.",
    landmarks: [
        {
    name: "Ancient City of Nineveh",
    description: "The Ancient City of Nineveh was the capital of the Neo-Assyrian Empire. Located near modern Mosul, it was one of the most important cities of the ancient Near East, famous for its palaces, temples and impressive city walls.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Views%20of%20the%20archaeological%20site%20of%20Nineveh%20in%20modern-day%20Mosul%2C%20currently%20occupied%20by%20squatters%2001.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Views_of_the_archaeological_site_of_Nineveh_in_modern-day_Mosul,_currently_occupied_by_squatters_01.jpg"
},
        {
    name: "Tell Kuyunjik",
    description: "Tell Kuyunjik is the main archaeological mound of ancient Nineveh. It contains the remains of important Assyrian palaces and temples, including structures built during the reigns of Sennacherib and Ashurbanipal.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nineveh%20kuyunjik%20mashki%20from%20nw%20cor.JPG?width=900",
    credit: "Photo: Fredarch – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Nineveh_kuyunjik_mashki_from_nw_cor.JPG"
},
        {
    name: "Tell Nabi Yunus",
    description: "Tell Nabi Yunus is one of the two main archaeological mounds of ancient Nineveh. It contains the remains of an important Assyrian palace and military arsenal built during the reign of King Sennacherib.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nineveh%20Nebi%20Yunus%20Excavations%201990.JPG?width=900",
    credit: "Photo: Fredarch – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Nineveh_Nebi_Yunus_Excavations_1990.JPG"
},
        {
    name: "Nineveh Ancient City Walls",
    description: "The ancient walls of Nineveh surrounded the Assyrian capital and extended for approximately 12 kilometres. They included massive defensive structures and several monumental gates that protected the city.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nineveh%20walls%20east%20Shamash%20Gate%20from%20rampart.JPG?width=900",
    credit: "Photo: Fredarch – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Nineveh_walls_east_Shamash_Gate_from_rampart.JPG"
},
       {
    name: "Mashki Gate",
    description: "Mashki Gate was one of the historic entrances to the ancient city of Nineveh. It formed part of the city's defensive wall and represents the impressive architectural and military engineering of the Assyrian civilization.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nineveh%20-%20Mashki%20Gate.jpg?width=900",
    credit: "Photo: Omar Siddeeq Yousif – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Nineveh_-_Mashki_Gate.jpg"
},
        {
    name: "Adad Gate",
    description: "Adad Gate was one of the fifteen monumental entrances in the ancient walls of Nineveh. Built during the reign of King Sennacherib, it was later partially reconstructed, revealing parts of its original Assyrian stonework.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Adad%20gate%20exterior%20entrance%20north3.JPG?width=900",
    credit: "Photo: Fredarch – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Adad_gate_exterior_entrance_north3.JPG"
},
        {
    name: "Nergal Gate",
    description: "Nergal Gate was one of the historic gates of ancient Nineveh. It formed part of the city's defensive walls and is famous for its monumental entrance and the remains of its ancient Assyrian structure.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nergal%20gate%20in%20Nineveh.JPG?width=900",
    credit: "Photo: JoAnn S. Makinano – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Nergal_gate_in_Nineveh.JPG"
},
        {
    name: "Shamash Gate",
    description: "Shamash Gate was one of the ancient entrances in the eastern walls of Nineveh. It was part of the defensive system that protected the Assyrian capital and reflects the city's impressive engineering.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nineveh%20walls%20east%20Shamash%20Gate%20from%20rampart.JPG?width=900",
    credit: "Photo: Fredarch – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Nineveh_walls_east_Shamash_Gate_from_rampart.JPG"
},
        {
    name: "Southwest Palace of Sennacherib",
    description: "The Southwest Palace was built by King Sennacherib in ancient Nineveh. Known as the Palace Without Rival, it contained grand halls decorated with detailed stone reliefs depicting royal ceremonies, military campaigns and daily life.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Excavating%20the%20South-West%20Palace%20of%20Nineveh.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:South-West_Palace_of_Sennacherib_in_Nineveh"
},
        {
    name: "North Palace of Ashurbanipal",
    description: "The North Palace was built by King Ashurbanipal in ancient Nineveh. It was decorated with remarkable stone reliefs showing royal lion hunts, battles and scenes from Assyrian life, making it an important example of Neo-Assyrian art and architecture.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/AC%20643%20Palacio%20de%20Asurbanipal%2001%20%28Reconstrucci%C3%B3n%20digital%29.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Nineveh"
},
       {
    name: "Nimrud Archaeological City",
    description: "Nimrud, also known as Kalhu, was an important capital of the Neo-Assyrian Empire. The archaeological site contains the remains of royal palaces, temples and monumental Assyrian sculptures.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nimrud%20%28cropped%29.jpeg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Nimrud"
},
        {
    name: "Northwest Palace of Nimrud",
    description: "The Northwest Palace was built by King Ashurnasirpal II in the 9th century BC. It was famous for its impressive halls, carved stone reliefs and monumental sculptures depicting Assyrian kings and protective figures.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nimrud%20081119-F-5855M-147.jpg?width=900",
    credit: "Photo: U.S. Department of Defense – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Nimrud_081119-F-5855M-147.jpg"
},
        {
    name: "Khorsabad Archaeological City (Dur-Sharrukin)",
    description: "Dur-Sharrukin, known today as Khorsabad, was founded by Assyrian King Sargon II in the 8th century BC. The ancient city contained a royal palace, temples and monumental sculptures, including winged human-headed bulls.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ansicht%20von%20Khorsabad.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Khorsabad"
},
       {
    name: "Hatra Archaeological City",
    description: "Hatra is an ancient fortified city in northern Iraq that flourished between the 1st and 2nd centuries AD. It was an important religious and trading centre, famous for its temples, massive walls and unique blend of architectural styles.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hatra%20Ruins%20-%202008-07-20.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Hatra"
},
        {
    name: "Mosul Old City",
    description: "Mosul Old City is a historic district on the western bank of the Tigris River. It is known for its traditional houses, narrow streets, historic markets, mosques and churches, reflecting Mosul's rich cultural heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mossul%2C%20Old%20City.jpg?width=900",
    credit: "Photo: Mission East – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Mossul,_Old_City.jpg"
},

        {
    name: "Al-Nuri Grand Mosque",
    description: "The Great Mosque of al-Nuri is one of the most famous historical landmarks in Mosul. Founded in the 12th century, it became an important symbol of the city's Islamic heritage and was reconstructed after suffering severe damage in 2017.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Great%20Mosque%20of%20al-Nuri%20Reconstruction.jpg?width=900",
    credit: "Photo: الدبوني – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Great_Mosque_of_al-Nuri_Reconstruction.jpg"
},
        {
    name: "Al-Hadba Minaret",
    description: "Al-Hadba Minaret is the famous leaning minaret of the Great Mosque of al-Nuri in Mosul. It is one of the city's most recognizable symbols and was reconstructed after its destruction in 2017.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hadba%20Minaret%20al-Nuri%20Mosque%20Mosul.jpg?width=900",
    credit: "Photo: الدبوني – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hadba_Minaret_al-Nuri_Mosque_Mosul.jpg"
},
        {
    name: "Al-Tahera Church",
    description: "Al-Tahera Church is a historic Syriac Catholic church in Mosul, dating back to the 19th century. It represents an important part of the city's Christian heritage and religious history.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/كنيسة%20الطاهرة%20في%20الموصل%2001.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Al-Tahera_Church,_Mosul"
},
        {
    name: "Al-Saa'a Convent and Clock Tower",
    description: "The Convent of Our Lady of the Hour, known as Al-Saa'a, was founded in Mosul in 1870. Its famous clock tower was installed in 1880 and became an important symbol of the city's cultural and Christian heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/كنيسة%20الساعة%20في%20الموصل.jpg?width=900",
    credit: "Photo: Ali.tinbo – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:كنيسة_الساعة_في_الموصل.jpg"
},
        {
    name: "Mosul Museum",
    description: "Mosul Museum is one of Iraq's most important museums, displaying the history and heritage of ancient civilizations, especially the Assyrian civilization and the ancient city of Hatra. It suffered extensive damage in 2015 and has been undergoing rehabilitation.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Views%20around%20the%20Mosul%20Museum%20in%20the%20old%20city%20of%20Mosul%20in%202019%20during%20the%20summer%2C%20following%20war%20with%20the%20Islamic%20State%2001.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Views_around_the_Mosul_Museum_in_the_old_city_of_Mosul_in_2019_during_the_summer,_following_war_with_the_Islamic_State_01.jpg"
},
        {
    name: "Mar Mattai Monastery",
    description: "Mar Mattai Monastery is one of the oldest Christian monasteries in Iraq, located on Mount Alfaf northeast of Mosul. Founded in the 4th century, it is famous for its historic church, ancient caves and beautiful mountain views.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mar%20Mattai%20monastery.jpg?width=900",
    credit: "Photo: الدبوني – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Mar_Mattai_monastery.jpg"
},
       {
    name: "Mar Behnam Monastery",
    description: "Mar Behnam Monastery is a historic Syriac Catholic monastery near Bakhdida in Nineveh Governorate. Traditionally dating back to the 4th century, it is known for its religious significance and beautiful stone carvings.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Monastery%20of%20Mar%20Behnam.jpg?width=900",
    credit: "Photo: Gertrude Bell – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Monastery_of_Mar_Behnam.jpg"
},
        {
    name: "Rabban Hormizd Monastery",
    description: "Rabban Hormizd Monastery is a historic Chaldean Catholic monastery carved into the mountains near Alqosh. Founded in the 7th century, it is famous for its mountain setting, ancient caves and religious heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chaldean%20Catholic%20monastery%20of%20Rabban%20Hormizd%20in%20alQosh%2001.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Rabban_Hormizd_Monastery"
},
        {
    name: "Lalish Temple",
    description: "Lalish is the holiest sanctuary of the Yazidi faith, located in the mountains of Nineveh Governorate. It is home to the shrine of Sheikh Adi ibn Musafir and is an important destination for Yazidi religious ceremonies and pilgrimages.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lalish%20temple%20in%20northern%20Iraq.jpg?width=900",
    credit: "Photo: Luay Qassim Hassan – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Lalish_temple_in_northern_Iraq.jpg"
},
        {
    name: "Tomb of Prophet Jonah Site",
    description: "The Tomb of Prophet Jonah was located at the historic Nabi Yunus Mosque in eastern Mosul, on an archaeological mound associated with ancient Nineveh. The site was revered by Muslims and Christians and contained the remains of an ancient Assyrian palace beneath it.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Iraq.%20Nineveh.%20%27The%20Glory%20of%20Kingdoms.%27%20Nebi%20Yunis%2C%20tomb%20of%20the%20prophet%20Jonah%2C%20not%20far%20from%20Nineveh%20LOC%20matpc.16226.tif?width=900",
    credit: "Photo: Matson Collection – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Iraq._Nineveh._%27The_Glory_of_Kingdoms.%27_Nebi_Yunis,_tomb_of_the_prophet_Jonah,_not_far_from_Nineveh_LOC_matpc.16226.tif"
},
        {
    name: "Imam Awn al-Din Shrine",
    description: "Imam Awn al-Din Shrine is a historic religious monument in the old city of Mosul, dating back to the 13th century. It was famous for its beautiful architectural decorations and stone carvings, and was partially destroyed in 2014.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Imam%20Awn%20al-Din%20Mausoleum%20Mosul.jpg?width=900",
    credit: "Photo: الدبوني – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Imam_Awn_al-Din_Mausoleum_Mosul.jpg"
},
        {
    name: "Mosul Dam and Lake",
    description: "Mosul Dam is a major hydroelectric and water project on the Tigris River, northwest of Mosul. Its reservoir, known as Lake Mosul, creates a large scenic landscape and supports water and electricity supplies.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Aerial%20view%20of%20Mosul%20Dam.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Mosul_Dam.jpg"
},
        {
    name: "Mount Sinjar",
    description: "Mount Sinjar is a prominent mountain range in western Nineveh Governorate. It is known for its dramatic landscapes, natural environment and deep cultural and religious significance, especially to the Yazidi community.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sinjar%20mountains.jpg?width=900",
    credit: "Photo: Nawaf shengaly – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Sinjar_mountains.jpg"
},
        {
    name: "Nineveh Plains",
    description: "The Nineveh Plains are a historic region east and northeast of Mosul. They are known for their agricultural landscapes, ancient settlements and diverse cultural and religious heritage, including Assyrian and Christian communities.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ninevehplains.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ninevehplains.jpg"
},
        {
    name: "Qaraqosh (Bakhdida)",
    description: "Qaraqosh, also known as Bakhdida, is a historic town on the Nineveh Plains southeast of Mosul. It is one of Iraq's largest Christian communities and is famous for its churches, traditional architecture and rich Syriac cultural heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Iraqvillagebaghdeda.JPG?width=900",
    credit: "Photo: Chaldean – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Iraqvillagebaghdeda.JPG"
},
        {
    name: "Bartella Old Town",
    description: "Bartella is a historic Syriac town on the Nineveh Plains, east of Mosul. It is known for its traditional streets, historic churches and rich Assyrian and Syriac cultural heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Marketplace%20in%20the%20Iraqi%20Assyrian%20village%20of%20Bartella.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Bartella"
},
       {
    name: "Alqosh Old Town",
    description: "Alqosh is a historic Chaldean town in Nineveh Governorate, known for its traditional houses, narrow streets, ancient churches and deep religious and cultural heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Views%20around%20the%20Chaldean%20Catholic%20town%20of%20alQosh%2001.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Alqosh"
},
       {
    name: "Tell Afar Historic Area",
    description: "Tal Afar is a historic city west of Mosul, known for its ancient citadel, traditional neighbourhoods and rich Turkmen cultural heritage. Its historic centre reflects the city's long history and distinctive architecture.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tal%20Afar%20Castle.jpg?width=900",
    credit: "Photo: Kparker84 – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Tal_Afar_Castle.jpg"
},
    ]

},

    "Erbil": {
    description: "Erbil is the capital of the Kurdistan Region of Iraq, known for its ancient citadel, historic bazaars, museums, mountains, valleys and beautiful waterfalls.",
    landmarks: [
        {
    name: "Erbil Citadel",
    description: "Erbil Citadel is a historic fortified settlement located in the centre of Erbil. It is one of the oldest continuously inhabited places in the world and is recognized as a UNESCO World Heritage Site.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Erbil%20Citadel-Erbil.jpg?width=900",
    credit: "Photo: Abdulsalam Al Dabbagh – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Erbil_Citadel-Erbil.jpg"
},
       {
    name: "Erbil Civilization Museum",
    description: "Erbil Civilization Museum displays archaeological objects from different periods of the region's history, including prehistoric, ancient Mesopotamian and Islamic collections. It helps visitors explore the civilizations that shaped Erbil and its surroundings.",
    image: "https://www.rafidainiraq.com/wp-content/uploads/2025/01/erbil-civilization-museum-1.jpg",
    credit: "Photo: Osama Shukir Muhammed Amin",
    creditUrl: "https://www.rafidainiraq.com/en/erbilciv/"
},
       {
    name: "Kurdish Textile Museum",
    description: "The Kurdish Textile Museum is located inside Erbil Citadel. It preserves and displays traditional Kurdish carpets, clothing, textiles and handicrafts, reflecting the artistic skills and cultural heritage of Kurdish communities.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kurdish%20Textile%20Museum%2C%20Erbil%20Citadel%2C%20Hawler%2C%20Iraq.jpg?width=900",
    credit: "Photo: Osama Shukir Muhammed Amin – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Kurdish_Textile_Museum,_Erbil_Citadel,_Hawler,_Iraq.jpg"
},
        {
    name: "Qaysari Bazaar",
    description: "Qaysari Bazaar is a traditional covered market located beside Erbil Citadel. It is famous for its narrow shopping alleys, traditional shops, textiles, spices, jewellery and local handicrafts.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Qaysari%20Bazaar%20Erbil.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Qaysari_Bazaar"
},
        {
    name: "Shar Square",
    description: "Shar Square is a central public square in Erbil, located near the historic Qaysari Bazaar and Erbil Citadel. It is a popular meeting point surrounded by shops and traditional city streets.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Erbil%20Citadel%2C%20Kurdistan%20Region%20of%20Iraq.jpg?width=900",
    credit: "Photo: MSinjari – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Erbil_Citadel,_Kurdistan_Region_of_Iraq.jpg"
},
        {
    name: "Mudhafaria Minaret (Choli Minaret)",
    description: "The Mudhafaria Minaret, also known as Choli Minaret, is a historic monument in Erbil built during the reign of Muzaffar al-Din Gökböri between 1190 and 1233. It is famous for its distinctive brick decorations and octagonal base.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mudhafaria%20Minaret%2C%20Minaret%20Park%2C%20Erbil.jpg?width=900",
    credit: "Photo: Osama Shukir Muhammed Amin – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Mudhafaria_Minaret,_Minaret_Park,_Erbil.jpg"
},
        {
    name: "Minare Park",
    description: "Minare Park is a public park in Erbil surrounding the historic Mudhafaria Minaret. It offers green spaces and walking paths, providing visitors with a peaceful place to relax and enjoy one of the city's historic landmarks.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mudhafaria%20Minaret%20at%20Minar%20Park%20in%20Erbil%2C%20Iraq.jpg?width=900",
    credit: "Photo: Joaoleitao – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Mudhafaria_Minaret_at_Minar_Park_in_Erbil,_Iraq.jpg"
},
        {
    name: "Sami Abdulrahman Park",
    description: "Sami Abdulrahman Park is one of the largest public parks in Erbil. It features beautiful gardens, artificial lakes, walking paths and recreational spaces, making it a popular destination for families and visitors.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Parki%20Sami%20Abdulrahman%20in%20Erbil%2C%20capital%20of%20the%20Kurdistan%20Region%20of%20Iraq.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Parki_Sami_Abdulrahman_in_Erbil,_capital_of_the_Kurdistan_Region_of_Iraq.jpg"
},
        {
    name: "Shanidar Park",
    description: "Shanidar Park is a public park in the centre of Erbil, located opposite Minare Park. It features green spaces, waterfalls, streams, a lake and recreational areas, making it a popular destination for families and visitors.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Shanidar%20park.JPG?width=900",
    credit: "Photo: Kushared – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Shanidar_park.JPG"
},
        {
    name: "Jalil Khayat Mosque",
    description: "Jalil Khayat Mosque is one of the largest and most beautiful mosques in Erbil. Opened in 2007, it is known for its Ottoman-inspired architecture, impressive domes, tall minarets and richly decorated interior.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Jalil%20Khayat%20Mosque%20in%20Erbil%2003.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jalil_Khayat_Mosque_in_Erbil_03.jpg"
},
       {
    name: "Ankawa District",
    description: "Ankawa is a historic neighbourhood in northern Erbil, known for its strong Christian heritage, historic churches, traditional streets and lively restaurants and cafes. It is an important cultural area in the Kurdistan Region.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ankawa%2C%20in%20Erbil%20the%20capital%20of%20the%20Kurdistan%20Region%20of%20Iraq%2012.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ankawa,_in_Erbil_the_capital_of_the_Kurdistan_Region_of_Iraq_12.jpg"
},
        {
    name: "Saint Joseph Cathedral",
    description: "Saint Joseph Cathedral, also known as Mar Yousif Cathedral, is a Chaldean Catholic cathedral in Ankawa, Erbil. Built between 1978 and 1980, it is known for its distinctive architecture inspired by ancient Mesopotamian ziggurats.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Saint%20Joseph%20%28Mar%20Yousef%29%20Church%20in%20Ankawa%20in%20Erbil.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Saint_Joseph_(Mar_Yousef)_Church_in_Ankawa_in_Erbil.jpg"
},
       {
    name: "Shaqlawa",
    description: "Shaqlawa is a scenic mountain town northeast of Erbil, surrounded by mountains and orchards. It is famous for its pleasant climate, beautiful landscapes, traditional markets and local sweets.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Views%20around%20Shaqlawa%20in%20Erbil%20Governorate%2001.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Views_around_Shaqlawa_in_Erbil_Governorate_01.jpg"
},
       {
    name: "Pirmam (Salahaddin)",
    description: "Pirmam, also known as Salahaddin, is a mountain town northeast of Erbil. It is known for its cool climate, green mountain scenery and peaceful surroundings, making it a popular destination for visitors.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pirmam.jpg?width=900",
    credit: "Photo: Khoshhat – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Pirmam.jpg"
},
       {
    name: "Rawanduz Gorge",
    description: "Rawanduz Gorge is a spectacular natural canyon in Erbil Governorate, surrounded by steep rocky mountains and deep valleys. It is famous for its dramatic scenery, winding roads and beautiful views of the Kurdistan Region.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/View%20of%20the%20gorge%20at%20Rawanduz%2001.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:View_of_the_gorge_at_Rawanduz_01.jpg"
},

        {
    name: "Hamilton Road",
    description: "Hamilton Road is a historic mountain road connecting Erbil with the Haji Omaran region. Built between 1928 and 1932 by engineer Archibald Hamilton, it passes through spectacular valleys, rocky mountains and beautiful natural landscapes.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20narrows%20of%20the%20Hamilton%20Road%20connecting%20Erbil%20and%20Haji%20Omaran%2001.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:The_narrows_of_the_Hamilton_Road_connecting_Erbil_and_Haji_Omaran_01.jpg"
},
       {
    name: "Gali Ali Beg Waterfall",
    description: "Gali Ali Beg Waterfall is one of the most beautiful natural attractions in Erbil Governorate. It flows through a deep rocky gorge surrounded by mountains and greenery, attracting visitors throughout the year.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gali%20Ali%20Beg%20waterfall%20in%20Erbil%20governorate%2C%20the%20Kurdistan%20Region%20of%20Iraq.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Gali_Ali_Beg_waterfall_in_Erbil_governorate,_the_Kurdistan_Region_of_Iraq.jpg"
},{
    name: "Bekhal Waterfall",
    description: "Bekhal Waterfall is a famous natural attraction near Rawanduz in Erbil Governorate. Water flows down the rocky mountainside through several levels, surrounded by trees, restaurants and beautiful mountain scenery.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/.Bekhal%20Waterfall%2001.jpg?width=900",
    credit: "Photo: Khoshhat – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:.Bekhal_Waterfall_01.jpg"
},
        
        {
    name: "Mount Korek",
    description: "Mount Korek is a beautiful mountain in Erbil Governorate, famous for its high peaks, cool climate and panoramic views. It is home to a popular mountain resort and cable car that offers visitors spectacular views of the surrounding landscape.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Korek%20mountain.jpg?width=900",
    credit: "Photo: Jassim94 – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Korek_mountain.jpg"
},
       {
    name: "Shanidar Cave",
    description: "Shanidar Cave is an important prehistoric archaeological site in the mountains of Erbil Governorate. It is internationally famous for the discovery of Neanderthal remains, providing valuable evidence about human life tens of thousands of years ago.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/13.%20Shanidar%20cave%2C%20a%20paleolithic%20cave%20in%20Bradost%20Mountain%2C%20Erbil%20Governorate%2C%20Iraqi%20Kurdistan.%20April%204%2C%202014.jpg?width=900",
    credit: "Photo: Osama Shukir Muhammed Amin – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:13._Shanidar_cave,_a_paleolithic_cave_in_Bradost_Mountain,_Erbil_Governorate,_Iraqi_Kurdistan._April_4,_2014.jpg"
},
        {
    name: "Koya (Koy Sanjaq)",
    description: "Koya is a historic town in Erbil Governorate, located between Erbil and Sulaymaniyah. It is known for its traditional stone houses, old streets, historic churches and rich Kurdish cultural heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Koye.JPG?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Koye.JPG"
},
        {
    name: "Safeen Mountain",
    description: "Safeen Mountain is a scenic mountain range in Shaqlawa District, Erbil Governorate. It is famous for its green slopes, beautiful valleys and panoramic views, especially around the town of Shaqlawa.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Safeen%20Mountain%2001.jpg?width=900",
    credit: "Photo: Khoshhat – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Safeen_Mountain_01.jpg"
},
        {
    name: "Soran",
    description: "Soran is a mountain city in northeastern Erbil Governorate. It is surrounded by spectacular mountains and valleys and serves as an important gateway to natural attractions such as Rawanduz Gorge and Mount Korek.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/.Soran%20City%2001.jpg?width=900",
    credit: "Photo: Khoshhat – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:.Soran_City_01.jpg"
},
        {
    name: "Hiran Valley",
    description: "Hiran Valley is a beautiful natural area near Shaqlawa in Erbil Governorate. It is known for its walnut trees, fruit orchards, natural springs and cool mountain climate, making it a popular destination for nature lovers.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hiran-Nature-Shaqlawa.jpg?width=900",
    credit: "Photo: Sbeyy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hiran-Nature-Shaqlawa.jpg"
},
        {
    name: "Choman",
    description: "Choman is a scenic mountain town in northeastern Erbil Governorate, near the Iranian border. It is surrounded by beautiful valleys and high mountains and is a gateway to natural attractions such as Mount Halgurd.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Choman%20Erbil%20Iraq.jpg?width=900",
    credit: "Photo: Kawasuurdawoody – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Choman_Erbil_Iraq.jpg"
},

       {
    name: "Barzan",
    description: "Barzan is a scenic mountain area in Erbil Governorate, known for its beautiful valleys, rugged mountains and rich Kurdish history. It is also closely associated with the Barzani family and Kurdish cultural heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Barzan%202.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Barzan,_Iraq"
},
        {
    name: "Mount Halgurd",
    description: "Mount Halgurd is one of the highest mountains in Iraq, located in the northeastern part of Erbil Governorate. It is famous for its high peaks, snowy winters and spectacular mountain scenery.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mount%20Halgurd%20-%20Iraq.jpg?width=900",
    credit: "Photo: Mawj Aldarraji – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Mount_Halgurd_-_Iraq.jpg"
},
        {
    name: "Harir Rock Relief",
    description: "Harir Rock Relief is an ancient carving on a cliff in Erbil Governorate, dating back to the ancient Parthian period. It depicts a standing male figure and is an important archaeological monument in the region.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Harir%20rock-relief%2C%20Erbil%20Governorate%2C%20Iraqi%20Kurdistan.%20May%20depict%20a%20local%20Parthian%20ruler%20or%20kings%20Izates%20II%20or%20III%20of%20Adiabene.%201st%20century%20CE.jpg?width=900",
    credit: "Photo: Osama Shukir Muhammed Amin – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Harir_rock-relief,_Erbil_Governorate,_Iraqi_Kurdistan._May_depict_a_local_Parthian_ruler_or_kings_Izates_II_or_III_of_Adiabene._1st_century_CE.jpg"
},
    ]
},

    "Sulaymaniyah": {
    description: "Sulaymaniyah is a cultural and historical city in the Kurdistan Region of Iraq, famous for its museums, traditional bazaars, archaeological sites, mountains, lakes and waterfalls.",
    landmarks: [
        {
    name: "Sulaymaniyah Museum",
    description: "Sulaymaniyah Museum is one of the most important archaeological museums in Iraq. It displays a large collection of ancient artifacts from Mesopotamia and other civilizations, including pottery, sculptures and historical objects.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20Sulaymaniyah%20Museum%2C%20Iraq.jpg?width=900",
    credit: "Photo: Osama Shukir Muhammed Amin – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:The_Sulaymaniyah_Museum,_Iraq.jpg"
},
        {
    name: "Amna Suraka Museum (Red Prison)",
    description: "Amna Suraka Museum, also known as the Red Prison, is a former security and detention centre transformed into a museum. It preserves evidence of political repression under the former Iraqi regime and commemorates the victims of the Anfal campaign.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/48.%20Amna%20Suraka%20Museum%20%28the%20Red%20Security%20Museum%29%2C%20Sulaymaniyah%2C%20Iraq.jpg?width=900",
    credit: "Photo: Osama Shukir Muhammed Amin – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:48._Amna_Suraka_Museum_(the_Red_Security_Museum),_Sulaymaniyah,_Iraq.jpg"
},
        {
    name: "Kurdish Heritage Museum",
    description: "The Kurdish Heritage Museum preserves the history and culture of Kurdish communities. Its collections include traditional clothing, jewellery, household objects, manuscripts and handicrafts that reflect the region's rich cultural heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Interior%20of%20the%20Kurd%27s%20Heritage%20Museum%2C%20Sulaymaniyah%2C%20Iraqi%20Kurdistan.jpg?width=900",
    credit: "Photo: Osama Shukir Muhammed Amin – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Kurd%27s_Heritage_Museum_(Sulaymaniyah)"
},
        {
    name: "Sulaymaniyah Grand Bazaar",
    description: "Sulaymaniyah Grand Bazaar is a traditional market in the heart of the city. It is known for its shops, local products, textiles, spices and traditional Kurdish goods, offering visitors a glimpse into everyday life and local culture.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Covered%20Market%20%286556995835%29.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Sulaymaniyah"
},
       {
    name: "Mawlawi Street",
    description: "Mawlawi Street is a historic and lively street in Sulaymaniyah, known for its traditional shops, cultural atmosphere and local businesses. It is also home to important cultural places such as the Kurdish Heritage Museum.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Entrance%20to%20the%20Kurd%27s%20Heritage%20Museum%20within%20the%20inner%20courtyard%20of%20Farah%20Hotel%2C%20Mawlawi%20Street%2C%20Sulaymaniyah%2C%20Iraqi%20Kurdistan.jpg?width=900",
    credit: "Photo: Osama Shukir Muhammed Amin – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Entrance_to_the_Kurd%27s_Heritage_Museum_within_the_inner_courtyard_of_Farah_Hotel,_Mawlawi_Street,_Sulaymaniyah,_Iraqi_Kurdistan.jpg"
},
       {
    name: "Salim Street",
    description: "Salim Street is one of the main and most famous streets in Sulaymaniyah. It is known for its shops, restaurants, modern buildings and lively atmosphere. The street also hosts cultural celebrations and public events, especially during Nawroz.",
    image: "https://images.unsplash.com/photo-rvgd57txFZw",
    credit: "Photo: Dastan Khdir – Unsplash",
    creditUrl: "https://unsplash.com/photos/tall-building-during-daytime-rvgd57txFZw"
},
        
        {
    name: "Azadi Park",
    description: "Azadi Park is one of the most popular public parks in Sulaymaniyah. It features beautiful gardens, a lake, recreational areas and walking spaces. The park was transformed from a former military site into a public recreational destination after 1991.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sulaimaniya%20Amusement%20Park.jpg?width=900",
    credit: "Photo: Kushared (Mohammed Sardar) – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Sulaimaniya_Amusement_Park.jpg"
},

       {
    name: "Sharaf Khan Bidlisi Statue",
    description: "The statue of Sharaf Khan Bidlisi is a monument dedicated to the famous Kurdish historian and author of Sharafnama, a major historical work about Kurdish history. The statue is located in a public park in Sulaymaniyah.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sharaf%20Khan%20Bidlisi%20Statue%20at%20Slemani%20Public%20Park.jpg?width=900",
    credit: "Photo: Slemanibob – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Sharaf_Khan_Bidlisi_Statue_at_Slemani_Public_Park.jpg"
},
        {
    name: "Grand Mosque of Sulaymaniyah",
    description: "The Grand Mosque is one of the most important historical and religious landmarks in Sulaymaniyah. Located in the heart of the old city, it is known for its traditional Islamic architecture and its historical importance to the local community.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Grand%20Mosque%2C%20Sulaymaniyah.jpg?width=900",
    credit: "Photo: Kushared (Mohammed Sardar) – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Grand_Mosque,_Sulaymaniyah.jpg"
},
       {
    name: "Serchenar Summer Resort",
    description: "Serchenar is a popular summer resort in Sulaymaniyah, famous for its green spaces, natural scenery and pleasant atmosphere. It is a favourite destination for families and visitors looking for relaxation and outdoor activities.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sarchnar%20Park%2C%20Slemani.jpg?width=900",
    credit: "Photo: Kushared (Mohammed Sardar) – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Sarchnar_Park,_Slemani.jpg"
},
        {
    name: "Dukan Lake",
    description: "Dukan Lake is one of the largest lakes in Iraq, located in Sulaymaniyah Governorate. Surrounded by green hills and mountains, it is a popular destination for boat trips, fishing and enjoying beautiful natural scenery.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/1.%20Lake%20Dukan%2C%20Sulaymaniyah%20Governorate%2C%20Iraqi%20Kurdistan.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Lake_Dukan"
},
        {
    name: "Dukan Dam",
    description: "Dukan Dam is a major dam built on the Little Zab River in Sulaymaniyah Governorate. Completed in 1959, it created Dukan Lake and plays an important role in water storage, irrigation and electricity generation.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dukan%20Dam%2C%20shooting%20from%20Lake%20Dukan%2C%20Sulaymaniyah%2C%20Iraqi%20Kurdistan%2C%20showing%20the%20arch%20dam.jpg?width=900",
    credit: "Photo: Osama Shukir Muhammed Amin – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Dukan_Dam,_shooting_from_Lake_Dukan,_Sulaymaniyah,_Iraqi_Kurdistan,_showing_the_arch_dam.jpg"
},
        {
    name: "Darbandikhan Lake",
    description: "Darbandikhan Lake is a beautiful artificial lake in Sulaymaniyah Governorate, formed by the Darbandikhan Dam on the Sirwan River. It is surrounded by green mountains and attracts visitors for boating, swimming and enjoying nature.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lake%20Darbandikhan.jpg?width=900",
    credit: "Photo: Adam Jones – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Lake_Darbandikhan.jpg"
},
        {
    name: "Darbandikhan Dam",
    description: "Darbandikhan Dam is a large hydroelectric dam located on the Sirwan River in Sulaymaniyah Governorate. Completed in 1961, it provides water storage, supports irrigation and generates electricity.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Darbandikhan%20Dam%20USACE%20NWD.jpg?width=900",
    credit: "Photo: U.S. Army Corps of Engineers – Public Domain",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Darbandikhan_Dam_USACE_NWD.jpg"
},
       {
    name: "Ahmed Awa Waterfall",
    description: "Ahmed Awa Waterfall is a famous natural attraction in Sulaymaniyah Governorate, near Halabja. Its flowing water, rocky landscape and surrounding greenery make it a popular destination for families and nature lovers.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%B3%D9%8A%D8%A7%D8%AD%20%D8%B9%D9%86%D8%AF%20%D8%B4%D9%84%D8%A7%D9%84%20%D8%A3%D8%AD%D9%85%D8%AF%20%D8%A2%D9%88%D8%A7%20%D9%81%D9%8A%20%D9%85%D8%AD%D8%A7%D9%81%D8%B8%D8%A9%20%D8%A7%D9%84%D8%B3%D9%84%D9%8A%D9%85%D8%A7%D9%86%D9%8A%D8%A9%20%D9%81%D9%8A%20%D9%83%D8%B1%D8%AF%D8%B3%D8%AA%D8%A7%D9%86%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A7%D9%82.jpg?width=900",
    credit: "Photo: Farhadmirza – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:%D8%B3%D9%8A%D8%A7%D8%AD_%D8%B9%D9%86%D8%AF_%D8%B4%D9%84%D8%A7%D9%84_%D8%A3%D8%AD%D9%85%D8%AF_%D8%A2%D9%88%D8%A7_%D9%81%D9%8A_%D9%85%D8%AD%D8%A7%D9%81%D8%B8%D8%A9_%D8%A7%D9%84%D8%B3%D9%84%D9%8A%D9%85%D8%A7%D9%86%D9%8A%D8%A9_%D9%81%D9%8A_%D9%83%D8%B1%D8%AF%D8%B3%D8%AA%D8%A7%D9%86_%D8%A7%D9%84%D8%B9%D8%B1%D8%A7%D9%82.jpg"
},
        {
    name: "Goyzha Mountain",
    description: "Goyzha Mountain overlooks the city of Sulaymaniyah and offers beautiful panoramic views. It is a popular destination for visitors, especially at sunset, with scenic viewpoints and nearby recreational areas.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20Chavi%20Land%20Park.jpg?width=900",
    credit: "Photo: Sarbast.T.Hameed – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:The_Chavi_Land_Park.jpg"
},
        {
    name: "Azmar Mountain",
    description: "Azmar Mountain is a well-known mountain overlooking Sulaymaniyah. It is famous for its spectacular views of the city, fresh mountain air and beautiful scenery, attracting visitors throughout the year.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Suli.jpg?width=900",
    credit: "Photo: Aweza Muhammed – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Suli.jpg"
},
       {
    name: "Piramagrun Mountain",
    description: "Piramagrun Mountain is a prominent mountain in Sulaymaniyah Governorate, known for its impressive peaks and beautiful natural landscapes. It is a popular destination for hiking and exploring the region's mountain scenery.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Piramagrun%20Mountain%2C%20Slemani.jpg?width=900",
    credit: "Photo: Hiwa Sherzad – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Piramagrun_Mountain,_Slemani.jpg"
},
        {
    name: "Hazar Merd Cave",
    description: "Hazar Merd Cave is an important prehistoric archaeological site near Sulaymaniyah. It contains evidence of early human habitation and was excavated by archaeologist Dorothy Garrod in 1928, providing valuable information about Paleolithic life.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/13.%20Paleolithic%20caves%20of%20Hazar%20Merd%2C%20Sulaymaniyah%2C%20Iraqi%20Kurdistan.jpg?width=900",
    credit: "Photo: Osama Shukir Muhammed Amin – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:13._Paleolithic_caves_of_Hazar_Merd,_Sulaymaniyah,_Iraqi_Kurdistan.jpg"
},
       {
    name: "Jarmo Archaeological Site",
    description: "Jarmo is one of the oldest known Neolithic settlements in the region, located in the foothills of the Zagros Mountains in Sulaymaniyah Governorate. The site provides important evidence of early farming, animal domestication and settled village life.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Jarmo%20%28Qal%27at%20Jarmo%29.%20Late%208th%20century%20BCE%20to%20late%206th%20century%20BCE.%20Sulaymaniyah%2C%20Iraq%2C%20March%202021.%20Aftermaths%20of%201948-1955%20excavations%20conducted%20by%20the%20Oriental%20Institute%20of%20Chicago.jpg?width=900",
    credit: "Photo: Osama Shukir Muhammed Amin – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jarmo_(Qal'at_Jarmo)._Late_8th_century_BCE_to_late_6th_century_BCE._Sulaymaniyah,_Iraq,_March_2021._Aftermaths_of_1948-1955_excavations_conducted_by_the_Oriental_Institute_of_Chicago.jpg"
},
       {
    name: "Bestansur Neolithic Settlement",
    description: "Bestansur is an important Neolithic archaeological site located southeast of Sulaymaniyah. Dating back to approximately 7700–7100 BC, it provides valuable evidence of early farming, mud-brick buildings and settled village life.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20Neolithic%20site%20of%20Bestansur%2C%20October%2011%2C%202021.%20Shahrizor%20Plane%2C%20Sulaymaniyah%2C%20Iraqi%20Kurdistan.jpg?width=900",
    credit: "Photo: Osama Shukir Muhammed Amin – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:The_Neolithic_site_of_Bestansur,_October_11,_2021._Shahrizor_Plane,_Sulaymaniyah,_Iraqi_Kurdistan.jpg"
},
        {
    name: "Qizqapan Rock Tomb",
    description: "Qizqapan is an ancient rock-cut tomb located in the mountains of Sulaymaniyah Governorate. Dating probably to the Achaemenid period, around the 6th–5th century BC, it features a carved entrance and impressive ancient reliefs.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20rock-cut%20tombs%20of%20Qizqapan%2C%20Sulaymaniyah%20Governorate%2C%20Iraqi%20Kurdistan.%20Probably%20Achaemenid%20%286th-5th%20century%20BCE%29%20rather%20than%20Median.jpg?width=900",
    credit: "Photo: Osama Shukir Muhammed Amin – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:The_rock-cut_tombs_of_Qizqapan,_Sulaymaniyah_Governorate,_Iraqi_Kurdistan._Probably_Achaemenid_(6th-5th_century_BCE)_rather_than_Median.jpg"
},
       {
    name: "Sherwana Castle",
    description: "Sherwana Castle is a historic castle located in Kalar, Sulaymaniyah Governorate. It was built by Muhammad Pasha Jaff in the 19th century and is an important example of the region's traditional architecture and history.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sherwana%20Castle%20kalar.jpg?width=900",
    credit: "Photo: Chealiadnan – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Sherwana_Castle_kalar.jpg"
},
        {
    name: "Sartka Castle",
    description: "Sartka Castle, also known as Pasha Kora Castle, is a historic fortress located near Dukan Lake in Sulaymaniyah Governorate. It was built by Prince Muhammad of the Soran Emirate between 1813 and 1837 to protect the region and monitor trade routes. Parts of its original stone walls and rooms still remain.",
    image: "https://www.pukmedia.com/AR/GalleryDetails/4606",
    credit: "Photo: PUKmedia",
    creditUrl: "https://www.pukmedia.com/AR/GalleryDetails/4606"
},
        {
    name: "Naram-Sin Rock Relief",
    description: "The Naram-Sin Rock Relief is an ancient carving dating to approximately 2200 BC. Located at Darband-i Gawr on Qaradagh Mountain in Sulaymaniyah Governorate, it depicts King Naram-Sin and is an important monument of the Akkadian Empire.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20rock-relief%20of%20Naram-Sin%20at%20Darband-i%20Gawr%2C%20Qaradagh%20Mountain%2C%20Sulaymaniyah%2C%20Kurdistan%2C%20Iraq.jpg?width=900",
    credit: "Photo: Osama Shukir Muhammed Amin – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:The_rock-relief_of_Naram-Sin_at_Darband-i_Gawr,_Qaradagh_Mountain,_Sulaymaniyah,_Kurdistan,_Iraq.jpg"
},
        {
    name: "Ranya",
    description: "Ranya is a historic town in Sulaymaniyah Governorate, located near Dukan Lake. It is surrounded by beautiful mountains and natural landscapes and is known for its rich history and cultural heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ranye%20City.JPG",
    credit: "Photo: Shairania – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ranye_City.JPG"
},
        {
    name: "Qaladze",
    description: "Qaladze is a town in the Pshdar District of Sulaymaniyah Governorate, near the Iranian border. It is surrounded by mountains and is known for its natural scenery and important place in Kurdish history.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Qaladze.jpg",
    credit: "Photo: Saman11 – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Qaladze.jpg"
},
        {
    name: "Penjwen",
    description: "Penjwen is a mountain town in eastern Sulaymaniyah Governorate, close to the Iranian border. It is famous for its green hills, wide pastures, cold winters and beautiful spring landscapes.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Penjwen%2C%20Iraq%20-%20panoramio.jpg",
    credit: "Photo: هاوبەشی مامە دارا – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Penjwen,_Iraq_-_panoramio.jpg"
},
       {
    name: "Mawat",
    description: "Mawat is a mountainous area in northeastern Sulaymaniyah Governorate. It is known for its rugged mountains, green valleys and peaceful natural landscapes, making it an attractive destination for nature lovers.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mawat-%20Slemani.jpg",
    credit: "Photo: Hiwa Sherzad – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Mawat-_Slemani.jpg"
},
       {
    name: "Sharbazher",
    description: "Sharbazher is a beautiful mountainous district northeast of Sulaymaniyah. It is famous for its green valleys, small villages, orchards and spectacular mountain scenery, especially during spring.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sharbazher-%20Slemani.jpg",
    credit: "Photo: Hiwa Sherzad – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Sharbazher-_Slemani.jpg"
},
    ]
},

    "Duhok": {
    description: "Duhok is a beautiful governorate in the Kurdistan Region of Iraq, famous for its mountain landscapes, ancient archaeological sites, historic towns, waterfalls and cultural heritage.",
    landmarks: [
       {
    name: "Duhok Dam and Lake",
    description: "Duhok Dam is an earth-fill dam located north of Duhok city. Completed in 1988, it created a beautiful lake surrounded by mountains and scenic landscapes, making the area a popular destination for picnics and relaxation.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dohuk%20lake%20%281%29.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Duhok_Dam"
},
       {
    name: "Duhok City Centre and Bazaar",
    description: "Duhok city centre is a lively commercial area known for its traditional bazaars, local shops, restaurants and busy streets. The bazaar offers visitors a glimpse of everyday life and local Kurdish culture.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bazaar%20in%20Dohuk.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Bazaar_in_Dohuk.jpg"
},
        {
    name: "Duhok Cultural Museum",
    description: "Duhok Cultural Museum was founded in 1998 and preserves the cultural heritage of the region. Its collection includes traditional Kurdish clothing, pottery, household tools, handicrafts and historical objects.",
    image: "https://www.kurdistan24.net/en/story/388403/Duhok-showcases-its-cultural-wealth-on-World-Museum-Day",
    credit: "Photo: Kurmanj Nhili – Kurdistan 24",
    creditUrl: "https://www.kurdistan24.net/en/story/388403/Duhok-showcases-its-cultural-wealth-on-World-Museum-Day"
},
        {
    name: "Zawa Mountain",
    description: "Zawa Mountain overlooks Duhok city and is one of the most popular natural attractions in the governorate. It offers spectacular panoramic views of the city and surrounding mountains, especially at sunset.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Duhok%2CZawa%20mountain.jpg?width=900",
    credit: "Photo: Barez duhoki – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Duhok,Zawa_mountain.jpg"
},
        {
    name: "Gali Duhok Gorge",
    description: "Gali Duhok is a scenic valley area in Duhok, surrounded by rocky landscapes and mountains. It offers beautiful natural views and is part of the region's distinctive landscape.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gali%20from%20top%20of%20Duhok%20Dam.jpg?width=900",
    credit: "Photo: Ahmadkurdi44 – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Gali_from_top_of_Duhok_Dam.jpg"
},
        {
    name: "Amedi (Amadiya) Historic Town",
    description: "Amedi, also known as Amadiya, is a historic mountain town in Duhok Governorate. Built on a high rocky plateau, it was once the capital of the Bahdinan Emirate. The town is famous for its ancient gates, historic buildings and spectacular mountain views.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Amedi%2C%20Iraq%20-%20panoramio.jpg?width=900",
    credit: "Photo: Abdulmatin Tahir – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Amedi,_Iraq_-_panoramio.jpg"
},
        {
    name: "Amedi Bahdinan Gate",
    description: "Bahdinan Gate is a historic entrance to the ancient town of Amedi. It features traditional stone architecture and distinctive carved decorations, reflecting the history of the Bahdinan Emirate and the town's strategic importance.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gate%20of%20Amedi%20in%20Kurdistan%2001.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Gate_of_Amedi_in_Kurdistan_01.jpg"
},
        {
    name: "Amedi Great Mosque",
    description: "The Great Mosque of Amedi is one of the town's most important historic religious landmarks. It is famous for its ancient minaret and traditional Islamic architecture, reflecting the religious and cultural heritage of the Bahdinan region.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Main%20Mosque%20in%20Amedi%20in%20Dohuk%20Governorate%2C%20Kurdistan%20Region%20of%20Iraq%2004.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Main_Mosque_in_Amedi_in_Dohuk_Governorate,_Kurdistan_Region_of_Iraq_04.jpg"
},
        {
    name: "Qubahan School in Amedi",
    description: "Qubahan School, also known as Qobhana Madrasa, is a historic Islamic educational institution in Amedi. Its remaining stone structures reflect the region's traditional architecture and the important role of religious education in the history of the Bahdinan Emirate.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Qobhana%20Madrasa%20in%20Amedi%2C%20Kurdistan.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Qobhana_Madrasa_in_Amedi,_Kurdistan.jpg"
},
       {
    name: "Sulav Waterfall",
    description: "Sulav Waterfall is a beautiful natural attraction located about 3 kilometres north of Amedi. Cold mountain water flows down into a green valley surrounded by trees and rocky cliffs, making it a popular destination for visitors during the warmer seasons.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sulav%20Amedi.png?width=900",
    credit: "Photo: Ahmadkurdi44 – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Sulav_Amedi.png"
},
        {
    name: "Sarsang Resort",
    description: "Sarsang is a famous mountain resort in Duhok Governorate, surrounded by high mountains, forests and beautiful natural scenery. It is known for its cool summer climate and historic Stone Hotel, which was once a royal retreat.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sarsing%20in%20Dohuk%20Governorate%2C%20Iraqi%20Kurdistan%2002.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Sarsing_in_Dohuk_Governorate,_Iraqi_Kurdistan_02.jpg"
},
        {
    name: "Sarsing Village",
    description: "Sarsing is a mountain village in Amedi District of Duhok Governorate. It is surrounded by green hills, forests and mountain landscapes, making it a beautiful destination for visitors seeking peace and nature.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%B3%D8%B1%D8%B3%D9%86%D9%83.jpg?width=900",
    credit: "Photo: Emir doski – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:%D8%B3%D8%B1%D8%B3%D9%86%D9%83.jpg"
},
        {
    name: "Zawita Valley",
    description: "Zawita is a scenic summer resort area near Duhok, famous for its pine forests, natural springs and mountain landscapes. Its pleasant climate and green surroundings make it a popular destination for families and nature lovers.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Zawita%20spring%20and%20restaurant%20near%20Duhok%204.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Zawita_spring_and_restaurant_near_Duhok_4.jpg"
},
        {
    name: "Inishke Cave",
    description: "Inishke Cave is a natural attraction near Sarsing in Duhok Governorate. The cave and its surrounding mountain landscape attract visitors looking to explore the natural beauty of the region.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Views%20around%20the%20cafe%20at%20Inishke%20Cave%20near%20Sirsing%20in%20Duhok%20Governorate%2001.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Views_around_the_cafe_at_Inishke_Cave_near_Sirsing_in_Duhok_Governorate_01.jpg"
},
       {
    name: "Zakho Delal Bridge",
    description: "Delal Bridge, also known as Pira Delal, is a historic stone bridge in Zakho, Duhok Governorate. Built over the Khabur River, it is famous for its elegant stone arches and is one of the most recognizable historical landmarks in the region.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pra%20Delal%20%28Delal%20Bridge%29%20Zakho.jpg?width=900",
    credit: "Photo: Ahmed Nihad – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Pra_Delal_(Delal_Bridge)_Zakho.jpg"
},
        {
    name: "Zakho Old Market",
    description: "Zakho Old Market is a historic bazaar in the city of Zakho. It is known for its traditional shops, local products and cultural atmosphere, reflecting the city's long trading history.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%2CThe_Old_Bazaar.jpg?width=900",
    credit: "Photo: Khoshhat – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:,The_Old_Bazaar.jpg"
},
        {
    name: "Zakho Museum",
    description: "Zakho Museum preserves and displays objects related to the history, culture and heritage of Zakho and the surrounding region.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/.zakho%20museum%2001.jpg?width=900",
    credit: "Photo: Khoshhat – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:.zakho_museum_01.jpg"
},
        {
    name: "Akre Old Town",
    description: "Akre is a historic mountain town in Duhok Governorate, famous for its traditional stone houses built along the mountainside, narrow streets and beautiful views.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/View%20of%20the%20old%20city%20center%20in%20Akre%2C%20Duhok%20Governorate%2C%20the%20Kurdistan%20Region%20DSF0609.jpg?width=900",
    credit: "Photo: Levi Meir Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:View_of_the_old_city_center_in_Akre,_Duhok_Governorate,_the_Kurdistan_Region_DSF0609.jpg"
},
        {
    name: "Akre Castle",
    description: "Akre's historic Ottoman-era fort is part of the town's architectural heritage. It reflects the area's historical importance and its traditional mountain settlement.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Old%20Ottoman%20fort%20in%20Akre%2C%20Duhok%20Governorate%2C%20the%20Kurdistan%20Region%20of%20Iraq%20DSC%203678.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Ottoman_fort_in_Akre"
},
       {
    name: "Faida Archaeological Site",
    description: "Faida is an important Assyrian archaeological site featuring an ancient irrigation canal about 10 km long, with 13 monumental rock reliefs depicting the Assyrian king and deities. The canal dates back more than 2,700 years.",
    image: "https://www.duhokarchaeopark.com/wp-content/uploads/2022/10/faida.jpg",
    credit: "Duhok Archaeological Park",
    creditUrl: "https://www.duhokarchaeopark.com/faida_en/"
},
       {
    name: "Khinis Archaeological Site",
    description: "Khinis is an ancient Assyrian archaeological complex built as part of King Sennacherib's irrigation system. It contains impressive rock reliefs, carved canals, a tunnel and other monuments dating back to the 7th century BCE.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Grand%20relief%20khinis.jpg?width=900",
    credit: "Photo: Severin Vandewalle – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Grand_relief_khinis.jpg"
},
       {
    name: "Maltai (Halamata) Rock Reliefs",
    description: "The Maltai rock reliefs are four monumental Assyrian carvings cut into a limestone cliff near Duhok. They depict an Assyrian ruler worshipping a procession of seven major deities.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Neo-Assyrian%20archaeological%20Halamata%20reliefs%20overlooking%20modern-day%20Duhok%2C%20Kurdistan%20Region%20of%20Iraq%2021.jpg?width=900",
    credit: "Photo: Levi Clancy – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Neo-Assyrian_archaeological_Halamata_reliefs_overlooking_modern-day_Duhok,_Kurdistan_Region_of_Iraq_21.jpg"
},
       {
    name: "Gara Mountain",
    description: "Gara Mountain is a beautiful mountain range in Duhok Governorate, near Amedi. It is known for its dramatic peaks, green valleys, forests and snowy winter landscapes.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gara%20Mountains%20landscape%2C%20Amedi%20Region.jpg?width=900",
    credit: "Photo: Ramy515 – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Gara_Mountains_landscape,_Amedi_Region.jpg"
},
        
       {
    name: "Babelo Cable Car",
    description: "Babelo Cable Car is part of a tourist complex located about 11 km northeast of Duhok city. It takes visitors from the foot of the mountain to its summit, offering scenic views and a relaxing mountain experience.",
    image: "https://iraqguide.iq/wp-content/uploads/2025/06/babelo-cable-car.jpg",
    credit: "Iraq Guide",
    creditUrl: "https://iraqguide.iq/location/تلفريك-بابلو/"
},
    ]
},

  "Kirkuk": {
    description: "Kirkuk is a historic governorate in northern Iraq, known for its ancient citadel, diverse cultural heritage, historic markets, religious landmarks and natural landscapes.",
    landmarks: [
        {
    name: "Kirkuk Citadel",
    description: "Kirkuk Citadel is one of the oldest historical areas in Iraq, located on a high mound in the city center. It contains traditional houses, historic mosques and important archaeological remains that reflect the city's ancient history.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kirkuk%20Citadel%2C%20Kirkuk%2C%20Iraq.jpg?width=900",
    credit: "Photo: Enasiqph – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Kirkuk_Citadel,_Kirkuk,_Iraq.jpg"
},
        {
    name: "Kirkuk Qishla",
    description: "Kirkuk Qishla is a historic Ottoman military barracks built in 1863. Its traditional architecture features two-storey arcades surrounding a large courtyard, and it stands near the city citadel.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kirkuk%20Qishla%20%E2%80%93%20Historic%20landmark%20in%20central%20Kirkuk%2002.jpg?width=900",
    credit: "Photo: Enasiqph – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Kirkuk_Qishla_%E2%80%93_Historic_landmark_in_central_Kirkuk_02.jpg"
},
       {
    name: "Kirkuk Old Bazaar",
    description: "Kirkuk Old Bazaar is a traditional shopping area near the historic citadel. Its shops and narrow streets reflect the city's commercial heritage and the daily life of its local communities.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/View%20of%20the%20surroundings%20of%20Kirkuk%20Citadel%20and%20the%20Citadel%20Market.jpg?width=900",
    credit: "Photo: Enasiqph – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:View_of_the_surroundings_of_Kirkuk_Citadel_and_the_Citadel_Market.jpg"
},
       {
    name: "Kirkuk Qaysari Bazaar",
    description: "Kirkuk Qaysari Bazaar is a historic covered market dating back to 1855 during the Ottoman period. It is known for its traditional shops selling jewelry, textiles and local products.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kirkuk%20Qaysariyya%20Bazaar%20%281855%29%2C%20Kirkuk%2C%20Iraq%2009.jpg?width=900",
    credit: "Photo: Enasiqph – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Kirkuk_Qaysariyya_Bazaar_(1855),_Kirkuk,_Iraq_09.jpg"
},
        {
    name: "Kirkuk Regional Museum",
    description: "Kirkuk Regional Museum is located inside the historic Ottoman Qishla. It displays traditional clothing, handicrafts, wax figures and scenes representing the daily life, occupations and cultural heritage of Kirkuk's communities.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wax%20Museum%20of%20Traditional%20Handicrafts%20inside%20Kirkuk%20Qishla%2C%20City%20of%20Kirkuk%2C%20northern%20Iraq%2002.jpg?width=900",
    credit: "Photo: Enasiqph – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Wax_Museum_of_Traditional_Handicrafts_inside_Kirkuk_Qishla,_City_of_Kirkuk,_northern_Iraq_02.jpg"
},
        {
    name: "Baba Gurgur Oil Field",
    description: "Baba Gurgur is a historic oil field near Kirkuk, where Iraq's first major oil discovery was made in 1927. It played an important role in the development of Iraq's petroleum industry.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Baba%20Gurgur%20Kirkuk%20The%20Eternal%20Fire.jpg?width=900",
    credit: "Photo: NICTON t – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Baba_Gurgur_Kirkuk_The_Eternal_Fire.jpg"
},
       {
    name: "Baba Gurgur Eternal Flame",
    description: "The Eternal Flame of Baba Gurgur is a natural gas fire that burns continuously from a ground opening near Kirkuk. It is one of the region's most distinctive natural attractions.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Eternal%20Fire%20of%20Baba%20Gurgur%2C%20Kirkuk%2C%20Iraq%20-%20P3110004.jpg?width=900",
    credit: "Photo: Chad.r.hill – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Eternal_Fire_of_Baba_Gurgur,_Kirkuk,_Iraq_-_P3110004.jpg"
},
       {
    name: "Prophet Daniel Mosque and Shrine",
    description: "Located inside Kirkuk Citadel, this historic mosque and shrine is one of the citadel's most important religious landmarks. It is known for its historic brick minaret, decorated with colorful tiles, and its domed shrine.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Domes%20of%20the%20Prophet%20Daniel%20Shrine%20and%20the%20minaret%2C%20Kirkuk%20Citadel.jpg?width=900",
    credit: "Photo: Enasiqph – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Domes_of_the_Prophet_Daniel_Shrine_and_the_minaret,_Kirkuk_Citadel.jpg"
},
       {
    name: "Blue Dome (Gok Kumbet)",
    description: "The Blue Dome, also known as Gok Kumbet, is a historic mausoleum inside Kirkuk Citadel. Dating back to 1361 CE, it is famous for its octagonal brick structure and distinctive dome.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Blue%20Dome%20%28front%20view%29%20%E2%80%93%20Kirkuk%20Citadel.jpg?width=900",
    credit: "Photo: Enasiqph – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Blue_Dome_(front_view)_%E2%80%93_Kirkuk_Citadel.jpg"
},
       {
    name: "Al-Ariyyan Mosque",
    description: "Al-Ariyyan Mosque, also known as Ariyan Zada Mosque, is a historic mosque located inside Kirkuk Citadel. Built in 1729 CE, it is famous for its traditional Ottoman architecture, decorated mihrab and beautifully carved stone minbar.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ariyan%20Zada%20Mosque%20%E2%80%93%20exterior%20view%20%28Kirkuk%20Citadel%29.jpg?width=900",
    credit: "Photo: Enasiqph – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ariyan_Zada_Mosque_%E2%80%93_exterior_view_%28Kirkuk_Citadel%29.jpg"
},
       {
    name: "Umm Al-Ahzan Cathedral Ruins",
    description: "Umm Al-Ahzan Cathedral, also known as the Cathedral of Our Lady of Seven Sorrows, was built in the 19th century and consecrated in 1862. Located inside Kirkuk Citadel, its remains preserve an important part of the city's Chaldean Christian heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ruins%20of%20the%20Chaldean%20Catholic%20cathedral%20on%20the%20citadel%20in%20Kirkuk%2C%20disputed%20between%20Kurdistan%20Region%20and%20Iraq%2001.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ruins_of_the_Chaldean_Catholic_cathedral_on_the_citadel_in_Kirkuk,_disputed_between_Kurdistan_Region_and_Iraq_01.jpg"
},
        {
    name: "Kirkuk Great Mosque",
    description: "The Great Mosque, also known as Ulu Camii, is a historic mosque inside Kirkuk Citadel. The present building dates back to 1237 CE and is known for its traditional architecture, green dome and historic courtyard.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ulu%20Camii%20Mosque%20inside%20the%20Kirkuk%20Citadel%20-Kirkuk%20%2Cnorthern%20Iraq%2004.jpg?width=900",
    credit: "Photo: Enasiqph – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ulu_Camii_Mosque_inside_the_Kirkuk_Citadel_-Kirkuk_,northern_Iraq_04.jpg"
},
       {
    name: "Kirkuk Red Church",
    description: "Tahmazgerd Church, known as the Red Church, is an ancient Christian site in Kirkuk dating back to around 470 CE. It is associated with the history of early Christianity in the region and serves as a cemetery for Chaldean Christians.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tahmazkerd%20Church%20%28Red%20Church%29%2C%20Kirkuk%2CIraq%2043.jpg?width=900",
    credit: "Photo: Enasiqph – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Tahmazkerd_Church_(Red_Church),_Kirkuk,Iraq_43.jpg"
},
       {
    name: "Virgin Mary Church",
    description: "Mariam Al Adra Church, also known as the Church of the Virgin Mary of the Immaculate Conception, is located in the Koria district of Kirkuk. The original church was built in 1862, and a larger modern church was built beside it in 1965.",
    image: "https://www.mesopotamiaheritage.org/wp-content/uploads/2018/11/B2.-Eglise-Mariam-al-adra-de-Kirkouk.jpg",
    credit: "Photo: Pascal Maguesyan – Mesopotamia Heritage",
    creditUrl: "https://www.mesopotamiaheritage.org/en/monuments/leglise-mariam-al-adra-de-kirkouk-vierge-marie-immaculee-conception/"
},
       {
    name: "Saint Joseph Church",
    description: "Saint Joseph Church is a Christian place of worship in Kirkuk, associated with the Chaldean Christian community and the city's religious heritage.",
    image: "https://www.mesopotamiaheritage.org/wp-content/uploads/2018/11/Sacre-Coeur-Kirkouk.jpg",
    credit: "Mesopotamia Heritage",
    creditUrl: "https://www.mesopotamiaheritage.org/en/monuments/cathedrale-chaldeenne-du-sacre-coeur-de-larcheveche-de-kirkouk/"
},
        {
    name: "Imam Zain Al-Abidin Shrine",
    description: "The Shrine of Imam Zayn al-Abidin is a historic religious site located west of Daquq district in Kirkuk Governorate. It is an important local place of religious significance.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Shrine%20of%20Imam%20Zayn%20al-Abidin%20in%20Daquq%2CKirkuk%2CIraq%2001.jpg?width=900",
    credit: "Photo: Enasiqph – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Shrine_of_Imam_Zayn_al-Abidin_in_Daquq,Kirkuk,Iraq_01.jpg"
},
       {
    name: "Imam Qasim Shrine",
    description: "Imam Qasim Mosque and Shrine is a historic religious landmark in Kirkuk, built during the Ottoman period in 1614. It is located in the Imam Qasim neighborhood and is known for its traditional Islamic architecture.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Imam%20Qasim%20Mosque%20and%20Shrine%2C%20Kirkuk%2CIraq%2013.jpg?width=900",
    credit: "Photo: Enasiqph – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Imam_Qasim_Mosque_and_Shrine,_Kirkuk,Iraq_13.jpg"
},
        {
    name: "Daquq Minaret",
    description: "Daquq Minaret is a historic minaret dating back to 1221 CE. It stands approximately 23 meters tall and is the most prominent surviving structure of an ancient religious site in Daquq.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Daquq%20Minaret%2C%20Kirkuk%20Governorate%2C%20Iraq%2001.jpg?width=900",
    credit: "Photo: Enasiqph – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Daquq_Minaret,_Kirkuk_Governorate,_Iraq_01.jpg"
},
    
    
      {
    name: "Dibis Forests",
    description: "Dibis Forests, also known as Shanaga Forests, are located northwest of Kirkuk city. They are a popular natural destination featuring tall trees, green landscapes and peaceful surroundings, attracting families and visitors throughout the year.",
    image: "https://uokirkuk.edu.iq/agriculture/images/news/2023/11/10/2023-11-10-14-11-46.jpg",
    credit: "University of Kirkuk",
    creditUrl: "https://uokirkuk.edu.iq/agriculture/index.php/en/news/sci-actv2/347-dibis-forests-visit-2"
},
        {
    name: "Dibis Dam",
    description: "Dibis Dam is an important water control structure on the Little Zab River in Kirkuk Governorate. Built between 1960 and 1965, it helps regulate water flow and supply the Kirkuk irrigation project.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dibis%20Dam%20Regulator%20USACE%20NWD.jpg",
    credit: "U.S. Army Corps of Engineers – Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Dibis_Dam"
},
    
       {
    name: "Little Zab River",
    description: "The Little Zab, also known as the Lesser Zab, is a major river flowing from the Zagros Mountains in Iran through northern Iraq. It passes through the Kirkuk region and joins the Tigris River, providing important water resources for agriculture and local communities.",
    image: "https://www.flickr.com/photos/117162123@N07/15982040125",
    credit: "Photo: Farouq Hussein – Flickr",
    creditUrl: "https://www.flickr.com/photos/117162123@N07/15982040125"
},
      
    ]
},

   "Salah al-Din": {
    description: "Salah al-Din is a historic governorate in northern Iraq, famous for its Abbasid monuments in Samarra, ancient Assyrian heritage, religious shrines and historic cities.",
    landmarks: [
        {
    name: "Samarra Archaeological City",
    description: "Samarra Archaeological City is a UNESCO World Heritage Site and was the capital of the Abbasid Caliphate from 836 to 892. It preserves remarkable remains of palaces, mosques, streets and ancient buildings.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Samarra%2C%20Iraq%20%2825270211056%29.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Samarra"
},
       {
    name: "Great Mosque of Samarra",
    description: "Built during the Abbasid period in the 9th century, the Great Mosque of Samarra was once one of the largest mosques in the world. Its विशाल rectangular structure is an important example of early Islamic architecture.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Great%20Mosque%20of%20Samarra%20-%20Dec%2027%2C%202017%2005.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Great_Mosque_of_Samarra"
},
       {
    name: "Al-Malwiya Minaret",
    description: "The Al-Malwiya Minaret is the famous spiral minaret of the Great Mosque of Samarra. Built in the 9th century, it is one of Iraq's most recognizable historical monuments and a masterpiece of Abbasid architecture.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Malwiya%20Minaret%20%2830553349415%29.jpg?width=900",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Malwiya"
},
        {
    name: "Al-Askari Holy Shrine",
    description: "The Al-Askari Holy Shrine in Samarra contains the tombs of Imam Ali al-Hadi and Imam Hasan al-Askari. It is one of the most important religious sites in Iraq and is famous for its golden dome.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-Askari%20Shrine.jpg?width=900",
    credit: "Amir Hesaminejad",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Al-Askari_Shrine.jpg"
},
        {
    name: "Abu Dulaf Mosque",
    description: "Abu Dulaf Mosque is an important Abbasid-era mosque located north of Samarra. Built in the 9th century, it is known for its large rectangular layout and distinctive spiral minaret.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Abu-Dulaf-mosque-with-minaret-samarra.jpg?width=900",
    credit: "Lionel Aubert",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Abu-Dulaf-mosque-with-minaret-samarra.jpg"
},
        {
    name: "Abu Dulaf Minaret",
    description: "The Abu Dulaf Minaret is a distinctive spiral tower belonging to the Abbasid-era Abu Dulaf Mosque, located north of Samarra. It is an important example of Abbasid architectural design.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Spiral%20minaret%20at%20Abu%20Dulaf.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Spiral_minaret_at_Abu_Dulaf.jpg"
},
       
       {
    name: "Jawsaq Al-Khaqani Palace",
    description: "Jawsaq Al-Khaqani Palace was a magnificent Abbasid royal palace in Samarra, built during the reign of Caliph Al-Mu'tasim in the 9th century. It was famous for its grand architecture and richly decorated interiors.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Jausaq%20al-Khaqani%20frescos%20uncropped.jpg",
    credit: "Bari' bin Farangi",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Jausaq_al-Khaqani_frescos_uncropped.jpg"
},
       
       {
    name: "Qasr Al-Ashiq",
    description: "Qasr Al-Ashiq is an Abbasid palace built during the reign of Caliph Al-Mu'tamid between 877 and 882 AD. Located west of the Tigris River near Samarra, it is famous for its impressive brick architecture.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D9%82%D8%B5%D8%B1%20%D8%A7%D9%84%D8%B9%D8%A7%D8%B4%D9%82%20%D9%85%D8%AF%D9%8A%D9%86%D9%87%20%D8%B3%D8%A7%D9%85%D8%B1%D8%A7%D8%A1.jpg",
    credit: "Tariqz321",
    creditUrl: "https://commons.wikimedia.org/wiki/File:قصر_العاشق_مدينه_سامراء.jpg"
},
       {
    name: "Qubbat Al-Sulaibiyya",
    description: "Qubbat Al-Sulaibiyya is an important Abbasid-era domed mausoleum in Samarra. It is considered one of the earliest surviving Islamic tomb structures with a distinctive octagonal design.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/View%20of%20exterior%20of%20Qubbat%20al-Sulaybiyya%20before%20restoration%20Samarra%201969.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:View_of_exterior_of_Qubbat_al-Sulaybiyya_before_restoration_Samarra_1969.jpg"
},
        
       {
    name: "Ashur Archaeological City (Qal'at Sherqat)",
    description: "Ashur is an ancient Assyrian city located on the western bank of the Tigris River. It served as the first capital of the Assyrian Empire and was an important religious and political center. It is recognized as a UNESCO World Heritage Site.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ashur%20%28Qal%27at%20Sherqat%29-115186.jpg",
    credit: "Véronique Dauge / UNESCO",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ashur_(Qal%27at_Sherqat)-115186.jpg"
},
       {
    name: "Ashur Ziggurat",
    description: "The Ziggurat of Ashur is a prominent ancient structure dedicated to the god Ashur. Built with mud bricks, it was an important religious landmark in the Assyrian capital and remains one of the most recognizable structures at the archaeological site.",
    image: "https://www.dvidshub.net/image/131231/ancient-city-ashur",
    credit: "Staff Sgt. JoAnn Makinano",
    creditUrl: "https://www.dvidshub.net/image/131231/ancient-city-ashur"
},
      {
    name: "Ashur Ancient Temples",
    description: "The ancient temples of Ashur were dedicated to important Assyrian deities, including Ashur, Anu, Adad, Ishtar and Nabu. These religious buildings reflect the city's importance as the spiritual center of the Assyrian civilization.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Assur%20anu%20adad%20temple.png",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Assur_(city)"
},
     {
    name: "Ashur Ancient City Walls",
    description: "The ancient walls of Ashur surrounded and protected the Assyrian capital. Their remains reveal the city's defensive system and the impressive engineering skills of the ancient Assyrians.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ashur%20%28Qal%27at%20Sherqat%29-115190.jpg",
    credit: "UNESCO",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ashur_(Qal%27at_Sherqat)-115190.jpg"
},
       {
    name: "Tell es-Sawwan Archaeological Site",
    description: "Tell es-Sawwan is a Neolithic archaeological site south of Samarra, dating back to the sixth millennium BCE. It is associated with the Samarran culture and provides important evidence of early farming, settlement life and mud-brick architecture in Mesopotamia.",
    image: "https://whc.unesco.org/document/116562",
    credit: "UNESCO",
    creditUrl: "https://whc.unesco.org/document/116562"
},
       {
    name: "Tikrit Citadel",
    description: "Tikrit Citadel is a historic fortress overlooking the Tigris River. Its remains reflect the city's long history and its strategic importance throughout different periods.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%A7%D8%AB%D8%A7%D8%B1%20%D9%82%D9%84%D8%B9%D8%A9%20%D8%AA%D9%83%D8%B1%D9%8A%D8%AA%20%D8%A7%D9%84%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE%D9%8A%D8%A9%20%D8%A7%D9%84%D8%B4%D9%87%D9%8A%D8%B1%D8%A9.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Tikrit"
},
        {
    name: "Tikrit Old City",
    description: "Tikrit Old City preserves the traditional character of the historic city, with its old neighborhoods, narrow streets and traditional houses along the Tigris River.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D9%85%D8%AD%D9%84%D8%A9%20%D8%A7%D9%84%D8%AD%D8%A7%D8%B1%D8%A9%20%D8%B9%D8%A7%D9%85%201970%20%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20%D8%AA%D9%83%D8%B1%D9%8A%D8%AA%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A7%D9%82%D9%8A%D8%A9.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Tikrit"
},
       {
    name: "Tikrit Tigris Riverfront",
    description: "The Tigris Riverfront in Tikrit offers scenic views of the river flowing beside the city. The river has played an important role in the area's history, settlement and daily life.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tikrit.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Tikrit"
},
        
       {
    name: "Tuz Khurmatu Old Town",
    description: "Tuz Khurmatu is a historic town in Salah al-Din Governorate, known for its diverse cultural heritage and traditional urban character. It has long been home to Kurdish, Turkmen and Arab communities.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tuz%20Kurmatu.jpg",
    credit: "AJR-Dawdy",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Tuz_Kurmatu.jpg"
},
     
    ]
},

    "Anbar": {
    description: "Anbar is the largest governorate in Iraq, known for the Euphrates River, beautiful lakes, traditional waterwheels, historic towns and wide desert landscapes.",
    landmarks: [
        {
    name: "Lake Habbaniyah",
    description: "Lake Habbaniyah is a large artificial lake south of Ramadi, fed by the Euphrates River. It is known for its beautiful waterfront scenery, beaches and importance in Iraq's water management system.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Buhayrat%20al-Habbaniyah.jpg",
    credit: "DVIDSHUB",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Buhayrat_al-Habbaniyah.jpg"
},
        {
    name: "Habbaniyah Tourist Resort",
    description: "Habbaniyah Tourist Resort is a recreational destination on the shore of Lake Habbaniyah. It was once a popular holiday spot for families and visitors, known for its lakeside activities and relaxing atmosphere.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Habbaniyah%27s%20Tourist%20Village%20Resort%20DVIDS83667.jpg",
    credit: "Sgt. Ben Eberle / U.S. Marines",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Habbaniyah%27s_Tourist_Village_Resort_DVIDS83667.jpg"
},
        {
    name: "Ramadi City",
    description: "Ramadi is the capital of Al-Anbar Governorate, located along the Euphrates River. The city is known for its riverfront landscapes, traditional markets and important role in western Iraq.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ramadi%20Aerial%20Picture%20-%20April%202008.jpeg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Ramadi"
},
        {
    name: "Ramadi Barrage",
    description: "Ramadi Barrage is a water control structure built across the Euphrates River near Ramadi in 1955. It regulates river flow and diverts water toward Lake Habbaniyah.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ramadi%20Barrage%20South.JPG",
    credit: "NortyNort",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ramadi_Barrage_South.JPG"
},
        "Al-Furat Island",
        "Fallujah Old Bridge",
        {
    name: "Fallujah Old Mosques",
    description: "Fallujah is home to historic mosques that reflect the city's Islamic heritage and traditional architecture. These mosques have long served as important religious and community centers.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mosque%20in%20Fallujah.jpg",
    credit: "Cpl. Ryan M. Blaich / U.S. Marine Corps",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Mosque_in_Fallujah.jpg"
},
        {
    name: "Hit Old Town",
    description: "Hit Old Town is a historic settlement on the banks of the Euphrates River in Al-Anbar Governorate. It is known for its traditional houses, narrow streets and distinctive architectural heritage, reflecting the city's long history.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hit%20City%20in%20Iraq%2001.jpg",
    credit: "Alli Khalil",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hit_City_in_Iraq_01.jpg"
},
        {
    name: "Hit Waterwheels",
    description: "The traditional waterwheels of Hit are historic wooden structures along the Euphrates River. For centuries, they lifted river water to irrigate nearby orchards and gardens, becoming one of the city's most distinctive heritage landmarks.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hit%20Waterwheels%2001.jpg",
    credit: "Alli Khalil",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hit_Waterwheels_01.jpg"
},
       {
    name: "Hit Historical Castle",
    description: "Hit Castle is a historic landmark overlooking the old town of Hit. Its remains reflect the city's long history and its strategic position near the Euphrates River.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hit%20Castle%202024%2001.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:H%C4%ABt"
},
        {
    name: "Hit Bitumen Springs",
    description: "The natural bitumen springs of Hit are a rare geological feature associated with the Abu Jir Fault Zone. Bitumen has seeped naturally to the surface for thousands of years and was historically used in construction across ancient Mesopotamia.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bitumen%20Burning-%20Hit%20Art.IWMART2355.jpg",
    credit: "Imperial War Museums",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:H%C4%ABt"
},
       {
    name: "Al-Shaghofa Waterwheel",
    description: "Al-Shaghofa is a traditional waterwheel associated with the historic water-lifting heritage of Hit. These wooden wheels use the flow of the Euphrates River to raise water for nearby orchards and agricultural lands.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hit%20Waterwheels%2001.jpg",
    credit: "Alli Khalil",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hit_Waterwheels_01.jpg"
},
        {
    name: "Haditha Dam (Al-Qadisiyah Dam)",
    description: "Haditha Dam is a major hydroelectric dam on the Euphrates River, completed in 1987. It regulates water flow, generates electricity and created the large reservoir known as Lake Qadisiyah.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Haditha%20Dam%20in%20Iraq.JPG",
    credit: "Cpl. Tyler W. Hill / U.S. Marine Corps",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Haditha_Dam_in_Iraq.JPG"
},
        {
    name: "Haditha Lake",
    description: "Haditha Lake, also known as Lake Qadisiyah, is a large reservoir formed behind Haditha Dam on the Euphrates River. It is surrounded by desert landscapes and is an important water resource in western Iraq.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Anah%20Haditha%20lake.jpg",
    credit: "Mahmoud Al-Rawi",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Anah_Haditha_lake.jpg"
},
        {
    name: "Haditha Waterwheels",
    description: "The traditional waterwheels of Haditha are wooden irrigation structures along the Euphrates River. They lift water from the river to nearby agricultural lands and represent an important part of the region's traditional engineering heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Inbound1193161731855274035%D8%A7%D9%84%D9%86%D9%88%D8%A7%D8%B9%D9%8A%D8%B1%20%D9%81%D9%8A%20%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20%D8%AD%D8%AF%D9%8A%D8%AB%D8%A9.jpg",
    credit: "Tariq Al-Assaf",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Inbound1193161731855274035النواعير_في_مدينة_حديثة.jpg"
},
       {
    name: "Haditha Sulfur Water Pond",
    description: "The sulfur springs near Haditha are natural geological features found in the Sheikh Hadid Valley and surrounding areas. Their mineral-rich waters and unusual underground environment make them an interesting natural attraction in western Iraq.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Anbar%20ab.jpg",
    credit: "Farhadbahr",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Anbar_ab.jpg"
},
        {
    name: "Lake Qadisiyah",
    description: "Lake Qadisiyah is a large reservoir created by Haditha Dam on the Euphrates River. It is surrounded by desert landscapes and provides important water resources for western Iraq.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Anah%20Haditha%20lake.jpg",
    credit: "Mahmoudalrawi",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Anah_Haditha_lake.jpg"
},
        {
    name: "Anah Minaret",
    description: "Anah Minaret is a historic octagonal minaret and one of the most recognizable heritage landmarks of Anah. It was relocated before the creation of Lake Qadisiyah, destroyed in 2016 and later reconstructed as a symbol of the city.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Manarat%20Anah%203.jpg",
    credit: "Mahmoudalrawi",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Manarat_Anah_3.jpg"
},
        
        {
    name: "Rawa Old Town",
    description: "Rawa Old Town is a historic settlement along the Euphrates River. It is known for its traditional neighborhoods, old houses, palm groves and beautiful river views.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Old%20Rawa%2C%20Iraq.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Rawa"
},
       {
    name: "Lake Tharthar",
    description: "Lake Tharthar is one of the largest lakes in Iraq, located in a natural depression between the Tigris and Euphrates rivers. It is known for its wide waters, desert surroundings and importance for water storage and fishing.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lake%20Thar%20Thar%20in%20Al%20Anbar%20Province%20of%20Iraq.jpg",
    credit: "Lance Cpl. James F. Cline III",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Lake_Thar_Thar_in_Al_Anbar_Province_of_Iraq.jpg"
},
       {
    name: "Al-Baghdadi Tourist Area",
    description: "Al-Baghdadi Tourist Area is a recreational destination in the town of Al-Baghdadi in western Anbar. Located near the Euphrates River, the area is associated with the region's natural scenery and local outdoor activities.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Al-Baghdadi Waterfall",
    description: "Al-Baghdadi Waterfall is listed as a natural attraction associated with the Al-Baghdadi area in Anbar. Its landscape theme complements the natural and riverside attractions of the region.",
    image: "",
    credit: "",
    creditUrl: ""
},
        {
    name: "Al-Baghdadi Palm Groves",
    description: "The palm groves of Al-Baghdadi line the Euphrates River and form part of the area's traditional agricultural landscape. Alongside date palms, the riverbanks support fruit orchards and natural vegetation.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Barwana Waterwheels",
    description: "Barwana is known for its traditional wooden waterwheels along the Euphrates River. Six waterwheels have been reported in the area, representing an important part of Anbar's traditional irrigation heritage.",
    image: "",
    credit: "",
    creditUrl: ""
},
      {
    name: "Al-Qaim Euphrates Riverbanks",
    description: "The Euphrates Riverbanks near Al-Qaim form a scenic landscape of river water, agricultural land and palm groves. The river has supported local communities and traditional farming throughout the region's history.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/U.S.%20Army%20502nd%20Engineer%20Company%20Soldiers%20prepare%20to%20position%20a%20bridge%20erection%20boat%20to%20a%20modular%20assault%20float%20bridge%20on%20the%20Euphrates%20River%20near%20Al%20Qaim%2C%20Iraq%2C%20on%20Dec.%202%2C%202004%2C%20in%20-%20DPLA%20-%2047f5a1e18fd7a10bda46da165d62e5df.jpeg",
    credit: "U.S. Air Force / Lee Harshman",
    creditUrl: "https://commons.wikimedia.org/wiki/File:U.S._Army_502nd_Engineer_Company_Soldiers_prepare_to_position_a_bridge_erection_boat_to_a_modular_assault_float_bridge_on_the_Euphrates_River_near_Al_Qaim,_Iraq,_on_Dec._2,_2004,_in_-_DPLA_-_47f5a1e18fd7a10bda46da165d62e5df.jpeg"
},
      {
    name: "Al-Kubaisa Sulfur Springs",
    description: "Al-Kubaisa Sulfur Springs are natural mineral springs in Kubaisa, Anbar Governorate. Their waters contain sulfur and other minerals, and their changing colors make them a distinctive natural attraction.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kubaysah%20Sulfur%20Eye%20in%20Iraq%2004.jpg",
    credit: "Alli Khalil",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Kubaysah_Sulfur_Eye_in_Iraq_04.jpg"
},
      {
    name: "Euphrates River",
    description: "The Euphrates is one of the most important rivers in the Middle East. It flows through Iraq, including Al-Anbar Governorate, supporting agriculture, settlements and communities along its banks.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20Euphrates%20River-Iraq.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:The_Euphrates_River-Iraq.jpg"
},
        
    ]
},

    "Diyala": {
    description: "Diyala is a historic governorate in eastern Iraq, known for its ancient archaeological sites, orange orchards, rivers, lakes, mountains and traditional towns.",
    landmarks: [
       {
    name: "Tell Asmar Archaeological Site (Ancient Eshnunna)",
    description: "Tell Asmar is the ancient Sumerian city of Eshnunna in Diyala. It is famous for its temples, palaces and the discovery of the remarkable Tell Asmar Hoard of worshipper statues.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Statue%20from%20Tell%20Asmar.jpg",
    credit: "Osama Shukir Muhammed Amin",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Statue_from_Tell_Asmar.jpg"
},
       {
    name: "Khafajah Archaeological Site",
    description: "Khafajah, known in ancient times as Tutub, is an important Sumerian archaeological site in Diyala. Excavations revealed temples, residential buildings and many valuable artifacts.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sumerian%20worshiper%20from%20Khafajah%2C%20Iraq%20Museum.jpg",
    credit: "Osama Shukir Muhammed Amin",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Sumerian_worshiper_from_Khafajah,_Iraq_Museum.jpg"
},
        {
    name: "Tell Abu Uthaina",
    description: "Tell Abu Uthaina is an archaeological mound in Diyala Governorate, representing part of the region's ancient history. It reflects the early settlements and civilizations that developed across the Diyala River basin.",
    image: "",
    credit: "",
    creditUrl: ""
},
        {
    name: "Tell Shihab",
    description: "Tell Shihab is an archaeological site in Diyala Governorate. It is part of the ancient settlement mounds that preserve evidence of human occupation and the development of early communities in the region.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Zindan Archaeological Site",
    description: "The Zindan is a large Sassanian fortress near Al-Miqdadiyah in Diyala. Built with thick brick walls and defensive towers, it is believed to have served as a military stronghold along an important historical route.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Agrab Archaeological Hill",
    description: "Tell Agrab is an ancient Mesopotamian settlement in the Diyala region. Archaeological excavations uncovered temples, houses and other structures that provide valuable information about early urban life in ancient Mesopotamia.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Ashjar Archaeological Hill",
    description: "Ashjar Archaeological Hill is one of the archaeological mounds associated with the ancient heritage of Diyala Governorate. It represents the long history of human settlement and the development of early communities in the region.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Choga Mami Archaeological Site",
    description: "Choga Mami is an important prehistoric settlement near Mandali in Diyala. Dating back to around 6000 BC, it is known for its early irrigation canals, mud-brick houses and painted pottery.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Choga%20mami%20on%20near%20east%20precipitation%20map%201.png",
    credit: "Merikanto",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Choga_mami_on_near_east_precipitation_map_1.png"
},
       {
    name: "Old Baqubah Saray",
    description: "The Old Baqubah Saray is a historic Ottoman-era building constructed in the late 19th century. It served as an administrative headquarters during Ottoman and British rule and is an important example of Diyala's traditional architecture.",
    image: "https://www.alsumaria.tv/uploadImages/DocumentImages/NB-229726-636544536663882742.jpg",
    credit: "Alsumaria News",
    creditUrl: "https://www.alsumaria.tv/news/229726/"
},
       
      {
    name: "Ancient Al-Adhaim Dam",
    description: "The Ancient Al-Adhaim Dam is a historic water structure built on the Al-Adhaim River in Diyala. Dating back to the 4th century AD, it was constructed using sandstone and helped provide irrigation water to surrounding agricultural lands.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Hamrin Lake",
    description: "Hamrin Lake is a large artificial lake in Diyala Governorate, formed by the construction of Hamrin Dam. It is an important water resource that supports agriculture, fishing and local communities.",
    image: "https://d1ldvf68ux039x.cloudfront.net/thumbs/photos/0610/31408/1000w_q95.jpg",
    credit: "Sgt. Zachary Mott / DVIDS",
    creditUrl: "https://www.dvidshub.net/image/31408/hunters-survey-lake-hope-halt-insurgent-flow-goods"
},
       {
    name: "Hamrin Dam",
    description: "Hamrin Dam is a major water project in Diyala Governorate, built on the Alwand River. It was completed in 1981 and plays an important role in storing water, supporting irrigation and controlling floods in the region.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hemrin%20Dam%20Upstream%20USACE%20NWD.jpg",
    credit: "U.S. Army Corps of Engineers",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hemrin_Dam_Upstream_USACE_NWD.jpg"
},
       {
    name: "Hamrin Hills",
    description: "The Hamrin Hills are a chain of low mountains extending across Diyala, Salah al-Din and parts of Kirkuk. Their rocky landscapes and natural scenery make them an important geographical feature of northeastern Iraq.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hamrin%20Hills.jpg",
    credit: "Haider A.Esam",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hamrin_Hills.jpg"
},
        {
    name: "Diyala River",
    description: "The Diyala River is an important tributary of the Tigris River. It flows through Diyala Governorate, supporting agriculture, irrigation and communities along its banks before joining the Tigris south of Baghdad.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Diyala-river.jpg",
    credit: "NASA",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Diyala-river.jpg"
},
       {
    name: "Alwand River",
    description: "The Alwand River flows from the Zagros Mountains in Iran into Iraq near Khanaqin in Diyala Governorate. It is an important source of water for local communities, agriculture and the surrounding natural environment.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D9%86%D9%87%D8%B1%20%D8%A7%D9%84%D9%88%D9%86%D8%AF%20%D9%81%D9%8A%20%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20%D8%AE%D8%A7%D9%86%D9%82%D9%8A%D9%86.jpg",
    credit: "Hammody.90",
    creditUrl: "https://commons.wikimedia.org/wiki/File:نهر_الوند_في_مدينة_خانقين.jpg"
},
      {
    name: "Alwand Historic Bridge",
    description: "The Alwand Historic Bridge is an old stone bridge in Khanaqin, Diyala. Built with multiple arches, it crosses the Alwand River and connects the two sides of the city. It is one of Khanaqin's most recognizable historical landmarks.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%AC%D8%B3%D8%B1%20%D8%A7%D9%84%D9%88%D9%86%D8%AF%20%D8%A7%D9%84%D8%A7%D8%AB%D8%B1%D9%8A%20%D9%81%D9%8A%20%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20%D8%AE%D8%A7%D9%86%D9%82%D9%8A%D9%86.jpg",
    credit: "Hammody.90",
    creditUrl: "https://commons.wikimedia.org/wiki/File:جسر_الوند_الاثري_في_مدينة_خانقين.jpg"
},
        {
    name: "Khanaqin Old Town",
    description: "Khanaqin Old Town is a historic part of the city, known for its traditional houses, narrow streets and cultural heritage. Located near the Iranian border, the city reflects a rich history shaped by trade, local traditions and different communities.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/239%20Khanaqin%20town%20Iraq%201966%20%2851192260404%29.jpg",
    credit: "Wilford Peloquin",
    creditUrl: "https://commons.wikimedia.org/wiki/File:239_Khanaqin_town_Iraq_1966_(51192260404).jpg"
},
        {
    name: "Khanaqin Qaysari Bazaar",
    description: "Khanaqin Qaysari Bazaar is a traditional marketplace in Khanaqin, where local merchants sell everyday goods, clothing, food and traditional products. It reflects the city's commercial heritage and the importance of local markets in community life.",
    image: "",
    credit: "",
    creditUrl: ""
},
        {
    name: "Mandali Old Town",
    description: "Mandali Old Town is part of the historic border town of Mandali in eastern Diyala. The town is known for its traditional architecture, old neighborhoods and historical connections with trade and cultural exchange across the Iraqi-Iranian border.",
    image: "",
    credit: "",
    creditUrl: ""
},
      {
    name: "Balad Ruz",
    description: "Balad Ruz is a historic town in Diyala Governorate, surrounded by agricultural lands and rural communities. Its location has made it an important center for farming, local trade and transportation in the region.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Iraqi%20citizens%20as%20well%20as%20Iraqi%20police%20and%20army%20gather%20to%20see%20the%20newly%20built%2C%20solar-powered%2C%20streetlights%20recently%20built%20with%20the%20financial%20aid%20of%20the%20U.S.%20in%20the%20town%20of%20Balad%20Ruz%2C%20Diyala%20province%2C%20Iraq%2C%20May%20110504-A-YV529-010.jpg",
    credit: "Pfc. Nikko-Angelo Matos / U.S. Army",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Iraqi_citizens_as_well_as_Iraqi_police_and_army_gather_to_see_the_newly_built,_solar-powered,_streetlights_recently_built_with_the_financial_aid_of_the_U.S._in_the_town_of_Balad_Ruz,_Diyala_province,_Iraq,_May_110504-A-YV529-010.jpg"
},
        {
    name: "Muqdadiyah",
    description: "Muqdadiyah is an important town in Diyala Governorate, surrounded by extensive agricultural lands and orchards. It is known for its citrus cultivation, especially oranges, and its role in the agricultural and commercial life of the region.",
    image: "",
    credit: "",
    creditUrl: ""
},
        {
    name: "Baqubah Old Markets",
    description: "The old markets of Baqubah are traditional commercial areas where local merchants sell food, clothing, household goods and handmade products. They reflect the city's trading heritage and the daily life of its people.",
    image: "https://d1ldvf68ux039x.cloudfront.net/thumbs/photos/0708/54989/1000w_q95.jpg",
    credit: "Spc. Ryan Stroud / DVIDS",
    creditUrl: "https://www.dvidshub.net/image/54989/us-ambassador-iraq-visits-baqubah-market"
},
        {
    name: "Baqubah Orange Orchards",
    description: "Baqubah is famous for its orange orchards, which are an important part of Diyala's agricultural identity. These green gardens produce citrus fruits and contribute to the local economy and the natural beauty of the region.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Iraq%20diyala.jpg",
    credit: "Mohammed Sami",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Iraq_diyala.jpg"
},
        {
    name: "Khalis Date Palm Groves",
    description: "Khalis is known for its agricultural lands and date palm groves. The palm trees form an important part of the local landscape and provide dates that support traditional farming and the livelihoods of local families.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Kifri Historic Town",
    description: "Kifri is a historic town in Diyala Governorate, known for its traditional Kurdish architecture, old buildings and cultural heritage. Its historic neighborhoods reflect the long history and traditions of the local communities.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kifri%20one%20of%20the%20oldest%20still%20inhabited%20cities%20in%20Iraq.jpg",
    credit: "Mohammed Jalal",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Kifri_one_of_the_oldest_still_inhabited_cities_in_Iraq.jpg"
},
    ]
},

   "Babylon": {
    description: "Babylon is a historic governorate in central Iraq, famous for the ancient Babylonian civilization, archaeological cities, religious shrines and the Euphrates River.",
    landmarks: [
       {
    name: "Babylon Archaeological City",
    description: "The ancient city of Babylon was one of the most important cities of Mesopotamia. It became famous for its magnificent walls, palaces, temples and the reign of King Nebuchadnezzar II. Today, its archaeological remains represent an important part of Iraq's ancient heritage.",
    image: "https://whc.unesco.org/uploads/thumbs/site_0278_0001-1200-630-20151105153350.jpg",
    credit: "UNESCO",
    creditUrl: "https://whc.unesco.org/en/list/278/"
},
       {
    name: "Ishtar Gate Reconstruction",
    description: "The Ishtar Gate was one of the grand entrances to ancient Babylon, built during the reign of Nebuchadnezzar II. It was decorated with blue glazed bricks and colorful reliefs of dragons and bulls. Reconstructions of the gate can be seen in Baghdad and Berlin.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ishtar%20Gate%20of%20Babylon.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Ishtar_Gate"
},
        {
    name: "Processional Way",
    description: "The Processional Way was a magnificent ceremonial road in ancient Babylon. It connected the Ishtar Gate with the city's religious center and was decorated with colorful glazed bricks and reliefs of lions. It was used during important religious celebrations and New Year festivals.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Original%20tiles%20of%20the%20procession%20street%20at%20Babylon%2C%20Iraq%2C%206th%20century%20BC.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Processional_Way_(Babylon)"
},
       {
    name: "Lion of Babylon",
    description: "The Lion of Babylon is a famous ancient stone sculpture representing a lion standing over a human figure. It symbolizes strength and royal power and is one of the most recognizable monuments of ancient Babylon.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lion%20of%20Babylon.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Lion_of_Babylon"
},
       {
    name: "Etemenanki Ziggurat",
    description: "Etemenanki was a massive ancient Babylonian ziggurat dedicated to the god Marduk. Its name means 'House of the Foundation of Heaven and Earth'. It is often associated with the historical inspiration behind the biblical Tower of Babel.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Etemenanki.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Etemenanki"
},
        {
    name: "Esagila Temple",
    description: "Esagila was the great temple of ancient Babylon, dedicated to Marduk, the chief god of the Babylonian Empire. It was an important religious center where major ceremonies and festivals took place.",
    image: "https://whc.unesco.org/uploads/thumbs/site_0278_0001-1200-630-20151105153350.jpg",
    credit: "UNESCO",
    creditUrl: "https://whc.unesco.org/en/documents/166724/"
},
        {
    name: "Palace of Nebuchadnezzar II",
    description: "The Palace of Nebuchadnezzar II was a magnificent royal residence in ancient Babylon. It contained large courtyards, decorated halls and administrative spaces, reflecting the power and architectural achievements of the Neo-Babylonian Empire.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Babylon%20Palace%20%2829999245333%29.jpg",
    credit: "U.S. Department of State",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Babylon_Palace_(29999245333).jpg"
},
        {
    name: "Southern Palace of Babylon",
    description: "The Southern Palace was one of the main royal palaces of ancient Babylon, built and expanded during the reign of Nebuchadnezzar II. Its remains include courtyards, halls and foundations that reveal the grandeur of Babylonian royal architecture.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Panorama%20view%20of%20the%20reconstructed%20Southern%20Palace%20of%20Nebuchadnezzar%20II%2C%206th%20century%20BC%2C%20Babylon%2C%20Iraq.jpg",
    credit: "Osama Shukir Muhammed Amin",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Panorama_view_of_the_reconstructed_Southern_Palace_of_Nebuchadnezzar_II,_6th_century_BC,_Babylon,_Iraq.jpg"
},
        {
    name: "Northern Palace of Babylon",
    description: "The Northern Palace was another royal complex in ancient Babylon, associated with King Nebuchadnezzar II. Its archaeological remains provide evidence of the city's royal architecture and the organization of its ancient palace district.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20ruins%20of%20the%20North%20Palace%20of%20king%20Nebuchadnezzar%20II%20at%20Babylon%2C%20Iraq.jpg",
    credit: "Osama Shukir Muhammed Amin",
    creditUrl: "https://commons.wikimedia.org/wiki/File:The_ruins_of_the_North_Palace_of_king_Nebuchadnezzar_II_at_Babylon,_Iraq.jpg"
},
        {
    name: "Babylon Ancient City Walls",
    description: "The ancient walls of Babylon were massive defensive structures that protected the city and demonstrated its strength and wealth. Built and expanded by Babylonian kings, they included gates, towers and impressive brick fortifications.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Babylon%20Walls.jpg",
    credit: "Qayssar B. Hussein",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Babylon_Walls.jpg"
},
        {
    name: "Babylon Theatre",
    description: "The Babylon Theatre is an ancient open-air theatre located within the archaeological city of Babylon. It reflects the cultural and architectural history of the region and has hosted cultural festivals and artistic performances.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Babylon%20theater.jpg",
    credit: "Al-Hamza Ahmad",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Babylon_theater.jpg"
},
        {
    name: "Babylon Museum",
    description: "The Babylon Museum displays historical materials, photographs, models and artifacts related to ancient Babylon. It helps visitors explore the history, culture and achievements of one of the world's most famous ancient civilizations.",
    image: "https://d1ldvf68ux039x.cloudfront.net/thumbs/photos/1103/372578/1000w_q95.jpg",
    credit: "Staff Sgt. Garrettgarrett Ralston / DVIDS",
    creditUrl: "https://www.dvidshub.net/image/372578/babil-museum-opens-gates-past"
},
        {
    name: "Borsippa Archaeological City",
    description: "Borsippa was an important ancient Babylonian city located southwest of Babylon. It was a major religious and cultural center dedicated to the god Nabu and is famous for its impressive ziggurat and the remains of ancient temples.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ruins%20around%20the%20ziggurat%20and%20temple%20of%20Nabu%20at%20Borsippa%2C%20Iraq.jpg",
    credit: "Osama Shukir Muhammed Amin",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Borsippa"
},
       {
    name: "Borsippa Ziggurat (Birs Nimrud)",
    description: "The Ziggurat of Borsippa, also known as Birs Nimrud, is a massive ancient stepped temple dedicated to Nabu, the Babylonian god of wisdom and writing. It was restored during the reign of Nebuchadnezzar II and remains one of the most remarkable archaeological landmarks in Babil.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ziggurat%20of%20Borsippa%201.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Ziggurat_of_Borsippa"
},
        {
    name: "Ezida Temple",
    description: "Ezida was the principal temple of Nabu in the ancient city of Borsippa. It was an important religious center where people worshipped Nabu, the god associated with wisdom, writing and knowledge. Its archaeological remains lie beside the famous Borsippa Ziggurat.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/2.%20Ruins%20of%20the%20Ezida%20temple%20adjacent%20to%20the%20ziggurat%20of%20Borsippa%2C%20dedicated%20to%20the%20god%20Nabu.%20Birs%20Nimrod%2C%20Babel%20Governorate%2C%20Iraq.jpg",
    credit: "Osama Shukir Muhammed Amin",
    creditUrl: "https://commons.wikimedia.org/wiki/File:2._Ruins_of_the_Ezida_temple_adjacent_to_the_ziggurat_of_Borsippa,_dedicated_to_the_god_Nabu._Birs_Nimrod,_Babel_Governorate,_Iraq.jpg"
},
        {
    name: "Kish Archaeological City",
    description: "Kish was one of the earliest and most important Sumerian city-states in ancient Mesopotamia. It played a major role in early political history and contains the remains of ancient temples, palaces and residential areas.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/An%20ancient%20mound%20at%20Kish%2C%20Babel%20Governorate%2C%20Iraq.jpg",
    credit: "Osama Shukir Muhammed Amin",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Kish_(Mesopotamia)"
},
       {
    name: "Kish Ziggurat",
    description: "The Ziggurat of Kish is an ancient stepped temple structure located within the archaeological city of Kish. Its surviving mud-brick remains reflect the religious architecture and engineering skills of early Sumerian civilization.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ziggurat%20of%20Kish%20%2830563365961%29.jpg",
    credit: "David Stanley",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Ziggurat_of_Kish_(30563365961).jpg"
},
        {
    name: "Al-Kifl Shrine (Tomb of Prophet Dhul-Kifl)",
    description: "The Shrine of Prophet Dhul-Kifl is an important religious and historical landmark in the town of Al-Kifl, Babil Governorate. The site is traditionally associated with the tomb of Prophet Dhul-Kifl and has also been historically revered by the Jewish community as the tomb of Prophet Ezekiel.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D9%82%D8%A8%D8%A9%20%D8%B6%D8%B1%D9%8A%D8%AD%20%D8%B0%D9%88%20%D8%A7%D9%84%D9%83%D9%81%D9%84.jpg",
    credit: "Farhadmirza",
    creditUrl: "https://commons.wikimedia.org/wiki/File:%D9%82%D8%A8%D8%A9_%D8%B6%D8%B1%D9%8A%D8%AD_%D8%B0%D9%88_%D8%A7%D9%84%D9%83%D9%81%D9%84.jpg"
},
        {
    name: "Al-Kifl Great Mosque",
    description: "The Great Mosque of Al-Kifl is part of the historic religious complex in the town of Al-Kifl. Its traditional architecture and historic minaret reflect the area's long Islamic heritage and the importance of the town as a religious destination.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Iraq.%20Kifl.%20Native%20Moslem%20%28i.e.%2C%20Muslim%29%20village%20with%20a%20Jewish%20shrine%20to%20the%20prophet%20Ezekiel.%20General%20view%20showing%20shrine%20of%20Ezekiel%20and%20moslem%20minaret%20LOC%20matpc.16136.jpg",
    credit: "Matson Collection / Library of Congress",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Iraq._Kifl._Native_Moslem_(i.e.,_Muslim)_village_with_a_Jewish_shrine_to_the_prophet_Ezekiel._General_view_showing_shrine_of_Ezekiel_and_moslem_minaret_LOC_matpc.16136.jpg"
},
        {
    name: "Al-Kifl Historic Market",
    description: "The historic market of Al-Kifl reflects the traditional commercial life of this old town. Local shops and traditional trading activities have long served residents and visitors, especially those traveling to the nearby religious shrine.",
    image: "",
    credit: "",
    creditUrl: ""
},
        {
    name: "Shrine of Prophet Abraham in Borsippa",
    description: "The Shrine of Prophet Abraham is a historic religious site located near the ancient city of Borsippa. It is traditionally associated with Prophet Abraham and has attracted visitors and pilgrims for generations. The shrine stands close to the famous Borsippa Ziggurat.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Shrine of Al-Qasim",
    description: "The Shrine of Al-Qasim is an important religious landmark in the town of Al-Qasim, south of Hillah. It is believed to contain the tomb of Al-Qasim, son of Imam Musa Al-Kadhim. The shrine is distinguished by its golden dome and two minarets and attracts visitors from across Iraq.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Shadahat%20Qasim%20bin%20Mosa%20Kazim.jpg",
    credit: "Yusuf Asar Yathar",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Shadahat_Qasim_bin_Mosa_Kazim.jpg"
},
       {
    name: "Hillah Corniche",
    description: "Hillah Corniche is a riverside leisure area along the banks of the Shatt al-Hillah. It offers pleasant views of the water and surrounding palm trees and provides a popular place for residents and visitors to walk and relax, especially in the evening.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Hillah Old Market",
    description: "Hillah Old Market is a traditional commercial area in the historic center of the city. Its shops and narrow streets reflect the local trading heritage, offering traditional goods, clothing, food and everyday products while preserving the character of old Hillah.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Euphrates River in Hillah",
    description: "The Euphrates River flows through Hillah, creating a beautiful natural landscape surrounded by palm trees and riverside areas. Its waters have supported agriculture, settlements and daily life in Babil for centuries.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Euphrates%20river%20in%20Hillah.JPG",
    credit: "Ahmed Munther",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Euphrates_river_in_Hillah.JPG"
},
        {
    name: "Al-Hindiya Barrage",
    description: "A historic barrage on the Euphrates River that regulates water flow between the Hilla and Hindiya branches. The original barrage was built between 1911 and 1913 and later rebuilt.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Iraq.%20Hindiyah%20Barrage.%20About%2048%20miles%20S.E.%20of%20Baghdad%20looking%20along%20the%20river%20dam%20LOC%20matpc.16182.jpg",
    credit: "Matson Collection / Library of Congress",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Iraq._Hindiyah_Barrage._About_48_miles_S.E._of_Baghdad_looking_along_the_river_dam_LOC_matpc.16182.jpg"
},
        {
    name: "Al-Musayyib",
    description: "A historic town in Babil Governorate, located along the Euphrates River. The town is known for its riverside scenery, agricultural surroundings, and its connection to the historic Hindiya Barrage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%A7%D9%84%D9%85%D8%B3%D9%8A%D8%A8.jpg",
    credit: "Hayder Aljibori",
    creditUrl: "https://commons.wikimedia.org/wiki/File:%D8%A7%D9%84%D9%85%D8%B3%D9%8A%D8%A8.jpg"
},
    ]
},

   "Karbala": {
    description: "Karbala is one of Iraq's most important religious and historical governorates, famous for its holy shrines, ancient fortresses, historic churches and desert heritage.",
    landmarks: [
        {
    name: "Imam Hussein Holy Shrine",
    description: "One of the most important religious landmarks in Iraq, this sacred shrine is located in the heart of Karbala and contains the tomb of Imam Hussein ibn Ali. It attracts millions of visitors every year.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Shrine%20in%20Karbala.jpg",
    credit: "Amir Hesaminejad",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Shrine_in_Karbala.jpg"
},
        {
    name: "Al-Abbas Holy Shrine",
    description: "The sacred shrine of Al-Abbas ibn Ali, located near the Imam Hussein Shrine in Karbala. It is distinguished by its golden dome and minarets and is visited by millions of pilgrims.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Shrine%20of%20Abbas%20ibn%20Ali.jpg",
    credit: "AHK AV",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Shrine_of_Abbas_ibn_Ali.jpg"
},
      {
    name: "Bayn Al-Haramayn",
    description: "The sacred walkway located between the shrines of Imam Hussein and Al-Abbas in Karbala. It is a major gathering place for pilgrims, especially during Ashura and Arbaeen.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bain%20ul%20Harmain%20on%20the%20Night%20of%20Ashoor.jpg",
    credit: "Almas Asad",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Bain_ul_Harmain_on_the_Night_of_Ashoor.jpg"
},
       {
    name: "Karbala Old City",
    description: "The historic center of Karbala, surrounding its two holy shrines. It features traditional architecture, narrow streets, religious buildings, and a long history of pilgrimage and cultural activity.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Karbala%20City%201970.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Karbala"
},
        {
    name: "Karbala Traditional Markets",
    description: "Traditional markets in the old city of Karbala, offering religious souvenirs, local products, handicrafts, clothing, and everyday goods for residents and visitors.",
    image: "",
    credit: "",
    creditUrl: ""
},
        {
    name: "Al-Ukhaidir Fortress",
    description: "An impressive Abbasid fortress built in the 8th century, located in the desert southwest of Karbala. It is famous for its massive walls, towers, courtyards, and distinctive early Islamic architecture.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-Ukhaidir%20Fortress%20%2830726830915%29.jpg",
    credit: "David Stanley",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Al-Ukhaidir_Fortress_(30726830915).jpg"
},
        {
    name: "Shimon Palace (Qasr Shamoun)",
    description: "A historic palace located in the Ain al-Tamr area of Karbala. It is part of the region's rich heritage and reflects the area's historical importance.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Al-Aqiser Church",
    description: "An ancient church located in the desert near Ain al-Tamr, west of Karbala. Dating back to around the 5th century AD, it is considered one of the oldest known church sites in Iraq and features mud-brick ruins and ancient architectural remains.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D9%83%D9%86%D9%8A%D8%B3%D8%A9%20%D8%A7%D9%84%D8%A3%D9%82%D9%8A%D8%B5%D8%B1%20%D8%AA%D9%8F%D8%B9%D8%AA%D8%A8%D8%B1%20%D9%88%D8%A7%D8%AD%D8%AF%D8%A9%20%D9%85%D9%86%20%D8%A3%D9%82%D8%AF%D9%85%20%D8%A7%D9%84%D9%83%D9%86%D8%A7%D8%A6%D8%B3%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A7%D9%82%D8%8C%20%D8%A8%D9%84%20%D9%88%D9%81%D9%8A%20%D8%A7%D9%84%D9%85%D9%86%D8%B7%D9%82%D8%A9%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9%20%D8%B9%D9%85%D9%88%D9%85%D8%A7%D9%8B.%20%D8%AA%D9%82%D8%B9%20%D9%81%D9%8A%20%D9%83%D8%B1%D8%A8%D9%84%D8%A7%D8%A1%20%D9%82%D8%B6%D8%A7%D8%A1%20%D8%B9%D9%8A%D9%86%20%D8%A7%D9%84%D8%AA%D9%85%D8%B1.jpg",
    credit: "Hekmat Al-Ayashi",
    creditUrl: "https://commons.wikimedia.org/wiki/File:كنيسة_الأقيصر_تُعتبر_واحدة_من_أقدم_الكنائس_في_العراق،_بل_وفي_المنطقة_العربية_عموماً._تقع_في_كربلاء_قضاء_عين_التمر.jpg"
},
        {
    name: "Al-Tar Historical Caves",
    description: "A group of ancient caves located near Ain al-Tamr, southwest of Karbala. Archaeological studies indicate that these caves have a very long history and provide evidence of early human activity in the region.",
    image: "",
    credit: "",
    creditUrl: ""
},
        {
    name: "Al-Mujdah Minaret (Al-Mawqida Minaret)",
    description: "An ancient historical beacon in the Karbala desert region, associated with the old routes used by travelers and caravans. It is part of the area's archaeological heritage.",
    image: "",
    credit: "",
    creditUrl: ""
},
        {
    name: "Khan Al-Nukhayla (Khan Al-Rub')",
    description: "A historic Ottoman-era caravanserai located on the road between Karbala and Najaf. It served as a resting place for merchants, pilgrims, and travelers, featuring a central courtyard surrounded by rooms and traditional arched halls.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%AE%D8%A7%D9%86%20%D8%A7%D9%84%D9%86%D8%AE%D9%8A%D9%84%D8%A9%20%D9%81%D9%8A%20%D9%83%D8%B1%D8%A8%D9%84%D8%A7%D8%A1%D8%A7%D9%88%20%D9%85%D8%A7%20%D9%8A%D8%B9%D8%B1%D9%81%20%D8%AE%D8%A7%D9%86%20%D8%A7%D9%84%D8%B1%D8%A8%D8%B9.jpg",
    credit: "Hekmat Al-Ayashi",
    creditUrl: "https://commons.wikimedia.org/wiki/File:%D8%AE%D8%A7%D9%86_%D8%A7%D9%84%D9%86%D8%AE%D9%8A%D9%84%D8%A9_%D9%81%D9%8A_%D9%83%D8%B1%D8%A8%D9%84%D8%A7%D8%A1%D8%A7%D9%88_%D9%85%D8%A7_%D9%8A%D8%B9%D8%B1%D9%81_%D8%AE%D8%A7%D9%86_%D8%A7%D9%84%D8%B1%D8%A8%D8%B9.jpg"
},

       {
    name: "Khan Al-Atishi",
    description: "A historic caravanserai built in 1774 in the Al-Atishi area of Karbala. It served merchants, pilgrims, and travelers along the old Baghdad–Karbala route. Its remains reveal traditional Iraqi brick architecture.",
    image: "https://www.form.karbala.gov.iq/upload/5ef60f0e88ea1.jpg",
    credit: "Hekmat Al-Ayashi / Karbala Governorate",
    creditUrl: "https://www.form.karbala.gov.iq/monuments/1141"
},
        {
    name: "Ain Al-Tamr Oasis",
    description: "A historic oasis in western Karbala, known for its palm groves, fertile land, and natural water sources. It has supported agriculture and human settlement for centuries in the surrounding desert region.",
    image: "https://karbala.gov.iq/upload/6975f40715436.jpg",
    credit: "Karbala Governorate",
    creditUrl: "https://karbala.gov.iq/news/6800"
},
        {
    name: "Ain Al-Tamr Springs",
    description: "Natural freshwater springs that have historically supplied drinking water and irrigation to Ain Al-Tamr. They supported palm groves, farming, livestock, and settlement in the region.",
    image: "https://karbala.gov.iq/upload/6975f40715436.jpg",
    credit: "Karbala Governorate",
    creditUrl: "https://karbala.gov.iq/news/6800"
},
        {
    name: "Lake Razzaza",
    description: "A large natural lake located west of Karbala. It is an important wetland and a habitat for migratory birds, surrounded by desert landscapes and known for its ecological and tourism value.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D9%83%D8%B1%D8%A8%D9%84%D8%A7%D8%A1%D8%8C%20%D8%A8%D8%AD%D9%8A%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B1%D8%B2%D8%A7%D8%B2%D8%A9.jpg",
    credit: "Omar Sirwan",
    creditUrl: "https://commons.wikimedia.org/wiki/File:%D9%83%D8%B1%D8%A8%D9%84%D8%A7%D8%A1%D8%8C_%D8%A8%D8%AD%D9%8A%D8%B1%D8%A9_%D8%A7%D9%84%D8%B1%D8%B2%D8%A7%D8%B2%D8%A9.jpg"
},
        {
    name: "Al-Hurr Shrine",
    description: "The shrine contains the tomb of Al-Hurr ibn Yazid Al-Riyahi, who left the opposing army and joined Imam Hussein during the Battle of Karbala. It is located west of central Karbala and is visited by pilgrims.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-Hurr_ibn_Yazid.jpg",
    credit: "ن.عامری",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Al-Hurr_ibn_Yazid.jpg"
},
        {
    name: "Al-Zaynabiyya Hill",
    description: "A historic religious site located near the Imam Hussein Shrine. It is traditionally associated with Lady Zaynab during the Battle of Karbala and is an important place visited by pilgrims.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Imam Hussein's Tent Area",
    description: "A sacred site southwest of the Imam Hussein Shrine, marking the traditional location of the tents of Imam Hussein, his family, and companions during the Battle of Karbala in 680 AD. It is also known as Al-Mukhayam.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Karbala Heritage Museum",
    description: "A cultural destination preserving the history and heritage of Karbala through historical objects, religious artifacts, manuscripts, and exhibits that reflect the city's rich cultural identity.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Al-Husseiniya River",
    description: "A historic waterway in Karbala that supports agriculture and local communities. The river is an important part of the governorate's water network and surrounding landscape.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Al-Hindiya Barrage",
    description: "A historic barrage on the Euphrates River, designed by British engineer William Willcocks and built between 1911 and 1913. It regulates water flow between the Hilla and Hindiya branches of the river.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Iraq.%20Hindiyah%20Barrage.%20About%2048%20miles%20S.E.%20of%20Baghdad%20looking%20along%20the%20river%20dam%20LOC%20matpc.16182.jpg",
    credit: "Matson Collection / Library of Congress",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Iraq._Hindiyah_Barrage._About_48_miles_S.E._of_Baghdad_looking_along_the_river_dam_LOC_matpc.16182.jpg"
},
        {
    name: "Karbala Corniche",
    description: "A riverside recreational area in Karbala where visitors can enjoy walking, relaxing, and viewing the surrounding landscape. It provides a pleasant outdoor space for families and local residents.",
    image: "",
    credit: "",
    creditUrl: ""
},
        {
    name: "Karbala Palm Gardens",
    description: "Traditional palm groves across Karbala Governorate, especially around Ain al-Tamr. These gardens are an important part of the region's agricultural heritage and are known for their date production and green landscapes.",
    image: "",
    credit: "",
    creditUrl: ""
},
    ]
},
    
    "Najaf": {
    description: "Najaf is one of Iraq's most important religious and historical governorates, famous for the Imam Ali Holy Shrine, Wadi Al-Salam Cemetery, historic mosques and the ancient city of Kufa.",
    landmarks: [
        {
    name: "Imam Ali Holy Shrine",
    description: "One of the most important religious landmarks in Najaf, Iraq. It contains the tomb of Imam Ali ibn Abi Talib and is visited by millions of pilgrims from around the world every year.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Holy%20Shrine%20of%20Hazrat%20Imam%20Ali%20in%20Najaf%20e%20Ashraf%20Iraq%20%D9%86%D8%AC%D9%81%20%D8%A7%D8%B4%D8%B1%D9%81%20%D9%85%DB%8C%DA%BA%20%D8%AD%D8%B6%D8%B1%D8%AA%20%D8%B3%DB%8C%D8%AF%D9%86%D8%A7%20%D8%B9%D9%84%DB%8C%20%DA%A9%D8%A7%20%D9%85%D8%B2%D8%A7%D8%B1%20%D9%BE%D8%B1%D8%A7%D9%86%D9%88%D8%A7%D8%B1.jpg",
    credit: "Iftakhar Qadri Shazly",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Holy_Shrine_of_Hazrat_Imam_Ali_in_Najaf_e_Ashraf_Iraq"
},
        {
    name: "Golden Dome of Imam Ali Shrine",
    description: "The magnificent golden dome is one of the most recognizable features of Imam Ali's Holy Shrine. Its golden surface and surrounding minarets create a distinctive symbol of Najaf's religious and architectural heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Shrine%20of%20Imam%20Ali%20Najaf%20August%202023.jpg",
    credit: "Goudarz.memar",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Shrine_of_Imam_Ali_Najaf_August_2023.jpg"
},
        {
    name: "Al-Haidari Courtyard",
    description: "The historic courtyard surrounding the shrine of Imam Ali in Najaf. It is distinguished by its traditional Islamic architecture, decorated arches, inscriptions, and spacious areas where pilgrims gather for prayer and visits.",
    image: "",
    credit: "",
    creditUrl: ""
},
        {
    name: "Wadi Al-Salam Cemetery",
    description: "One of the largest and oldest cemeteries in the world, located in Najaf. It contains millions of graves and has been an important burial place for centuries, especially for those wishing to be buried near Imam Ali's shrine.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Wadi-us-salam%20cemetery.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Wadi-us-salam_cemetery.jpg"
},
       {
    name: "Najaf Old City",
    description: "The historic center of Najaf, surrounding the Imam Ali Holy Shrine. It is known for its traditional narrow streets, old buildings, religious schools, historic markets, and distinctive architectural heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Iraq.%20Nejaf.%20First%20sacred%20city%20of%20the%20Shiite%20Moslems%20%28i.e.%2C%20Muslims%29.%20A%20narrow%20street.%20The%20noonday%20sun%20filtering%20through%20awnings%20LOC%20matpc.16157.jpg",
    credit: "American Colony (Jerusalem) Photo Department / Library of Congress",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Iraq._Nejaf._First_sacred_city_of_the_Shiite_Moslems_(i.e.,_Muslims)._A_narrow_street._The_noonday_sun_filtering_through_awnings_LOC_matpc.16157.jpg"
},
        {
    name: "Great Souk of Najaf",
    description: "One of the most famous traditional markets in Najaf, located near the Imam Ali Holy Shrine. It is known for its narrow shopping streets, traditional shops, perfumes, fabrics, handicrafts, and religious souvenirs.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Najaf%202.jpg",
    credit: "Kasir",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Najaf_2.jpg"
},
        {
    name: "Najaf Heritage Museum (Khan Al-Shilan)",
    description: "A historic building more than 200 years old, located in the old city of Najaf. It houses a heritage museum displaying historical objects and collections that preserve the cultural and national history of Najaf and Iraq.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%B4%D9%8A%D9%84%D8%A7%D9%861.jpg",
    credit: "Ahmadf.alabbasi",
    creditUrl: "https://commons.wikimedia.org/wiki/File:%D8%B4%D9%8A%D9%84%D8%A7%D9%861.jpg"
},
       {
    name: "Sea of Najaf",
    description: "A natural wetland basin located west of Najaf city. It collects water from rainfall, irrigation canals, natural springs, and wells, creating an important ecological area surrounded by desert landscapes and agricultural land.",
    image: "https://assets.science.nasa.gov/dynamicimage/assets/science/earth/2023/11/Changing-Najaf-2023.jpg",
    credit: "NASA Earth Observatory",
    creditUrl: "https://science.nasa.gov/earth/earth-observatory/changing-najaf-152086/"
},
        {
    name: "Najaf Plateau",
    description: "A broad elevated desert region surrounding Najaf, characterized by rocky terrain, valleys, natural depressions, and archaeological features. It forms an important part of the governorate's geographical and environmental landscape.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Najaf Old Traditional Houses",
    description: "Historic houses in the old city of Najaf, traditionally built with courtyards, underground cellars, vaulted ceilings, brickwork, and decorative architectural details designed to suit the hot desert climate.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Great Mosque of Kufa",
    description: "One of the oldest and most historically significant mosques in the Islamic world, located in Kufa. It dates back to the early Islamic period and contains several important religious sites, including the shrines of Muslim ibn Aqil and Hani ibn Urwa.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Grand%20mosque%20of%20Kufa.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Great_Mosque_of_Kufa"
},
       {
    name: "Al-Sahla Mosque",
    description: "A historic mosque located in Kufa, northwest of the Great Mosque. It is an important religious destination associated with several prophets and revered figures in Islamic tradition.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Masjid%20al-Sahlah%20%281%29.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Al-Sahlah_Mosque"
},

        {
    name: "Al-Hannana Mosque",
    description: "A historic mosque located on the road between Najaf and Kufa. It is associated with important religious traditions concerning Imam Ali and Imam Hussein, making it a significant destination for visitors.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hannane%20Mosque.jpg",
    credit: "سيد محمد محمود",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hannane_Mosque.jpg"
},
        {
    name: "Shrine of Muslim ibn Aqil",
    description: "The shrine of Muslim ibn Aqil, the cousin and envoy of Imam Hussein, is located within the Great Mosque of Kufa. It is an important pilgrimage site commemorating his role and martyrdom before the Battle of Karbala.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Muslim%20Shrine%20in%20Kufa.jpg",
    credit: "دكتور ابو احمد علي",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Muslim_Shrine_in_Kufa.jpg"
},

        {
    name: "Shrine of Hani ibn Urwa",
    description: "The shrine of Hani ibn Urwa is located within the Great Mosque of Kufa. Hani was a supporter of Muslim ibn Aqil and was martyred in Kufa before the Battle of Karbala in 680 AD.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hani%20ibn%20Urwa%20Shrine.jpg",
    credit: "David Stanley",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hani_ibn_Urwa_Shrine.jpg"
},
       {
    name: "Shrine of Maytham Al-Tammar",
    description: "The shrine contains the tomb of Maytham al-Tammar, a loyal companion of Imam Ali who lived in Kufa. It is located near the Great Mosque of Kufa and is an important religious destination for visitors.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Maytham%20al-Tammar%20Shrine.jpg",
    credit: "Karboala Photos",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Maytham_al-Tammar_Shrine.jpg"
},
        {
    name: "Shrine of Al-Mukhtar Al-Thaqafi",
    description: "The burial place of Al-Mukhtar al-Thaqafi, a historical leader who led an uprising in Kufa to seek justice for the killing of Imam Hussein. His burial place is located within the Great Mosque of Kufa.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Shrine of Kumayl ibn Ziyad",
    description: "The shrine contains the tomb of Kumayl ibn Ziyad, a close companion of Imam Ali. It is located in Najaf and is visited by people who remember his religious and historical legacy.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%B6%D8%B1%D9%8A%D8%AD%20%D9%83%D9%85%D9%8A%D9%84%20%D8%A8%D9%86%20%D8%B2%D9%8A%D8%A7%D8%AF.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Tomb_of_Kumayl_ibn_Ziyad_an-Nakha'i"
},
        {
    name: "House of Imam Ali in Kufa",
    description: "A historic house located near the Great Mosque of Kufa. According to historical tradition, Imam Ali lived in this modest house during his time as caliph. It is an important religious and historical landmark.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/%D8%AE%D8%A7%D9%86%D9%87%20%D8%AD%D8%B6%D8%B1%D8%AA%20%D8%A7%D9%85%DB%8C%D8%B1%20%D8%A7%D9%84%D9%85%D9%88%D9%85%D9%86%DB%8C%D9%86%20%D8%B9%D9%84%DB%8C%D9%87%20%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%AF%D8%B1%20%DA%A9%D9%88%D9%81%D9%87%20-%20panoramio.jpg",
    credit: "سيد محمود جوادي",
    creditUrl: "https://commons.wikimedia.org/wiki/File:خانه_حضرت_امیر_المومنین_علیه_السلام_در_کوفه_-_panoramio.jpg"
},
        {
    name: "Kufa Archaeological Site",
    description: "An archaeological area preserving the remains and historical heritage of the ancient city of Kufa. The site reflects the city's importance as an early Islamic political, religious, and cultural center.",
    image: "",
    credit: "",
    creditUrl: ""
},
        {
    name: "Kufa Old City",
    description: "The historic heart of Kufa, featuring traditional houses, narrow streets, old markets, and buildings that reflect the city's early Islamic and medieval heritage.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kufa%20City%201932.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Kufa"
},
       {
    name: "Dar Al-Imara Archaeological Site",
    description: "The remains of the historic governor's palace in Kufa, located beside the Great Mosque. It represents an important example of early Islamic administrative architecture.",
    image: "",
    credit: "",
    creditUrl: ""
},
        {
    name: "Historical City of Al-Hira",
    description: "An ancient city that flourished as the capital of the Lakhmid Arab kingdom during the fifth and sixth centuries. Its archaeological remains reveal an important chapter of Iraq's pre-Islamic history.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Al-Hirah%20Excavation.jpg",
    credit: "Wikimedia Commons",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Al-Hirah"
},
       {
    name: "Khawarnaq Palace Site",
    description: "The historical site associated with the legendary Palace of Khawarnaq, traditionally linked to the Lakhmid king Al-Nu'man ibn Al-Mundhir. It represents an important part of the architectural heritage of ancient Al-Hira.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Manathira Archaeological Sites",
    description: "A group of archaeological remains associated with the Lakhmid rulers, known as the Manathira, who governed the ancient kingdom of Al-Hira and played an important role in the history of southern Iraq.",
    image: "",
    credit: "",
    creditUrl: ""
},
        {
    name: "Al-Mishkhab Palm Groves",
    description: "The agricultural lands of Al-Mishkhab are known for their date palms, citrus orchards, and fertile fields. These groves reflect the district's long agricultural heritage in southern Najaf.",
    image: "",
    credit: "",
    creditUrl: ""
},
      {
    name: "Al-Abbasiyah River",
    description: "A branch of the Euphrates River flowing through Najaf Governorate. It supports agricultural activities and provides water to surrounding communities.",
    image: "",
    credit: "",
    creditUrl: ""
},
        {
    name: "Najaf Desert",
    description: "A vast desert landscape surrounding Najaf, characterized by open plains, dry valleys, rocky terrain, and wide horizons. It offers a glimpse of the natural environment of southwestern Iraq.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/ISS067-E-169846%20-%20View%20of%20Earth.jpg",
    credit: "NASA",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Najaf"
},
    ]
},

    "Wasit": {
    description: "Wasit is a historic governorate in eastern Iraq, known for its ancient Islamic city, religious shrines, the Tigris River, historic bridges and natural landscapes.",
    landmarks: [
        {
    name: "Ancient City of Wasit",
    description: "An early Islamic city founded by Al-Hajjaj ibn Yusuf in the early eighth century. It once served as an important administrative and military center in Iraq, and its ruins include the remains of mosques, palaces, gates, and residential areas.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/مدينة%20واسط%20الاثرية.jpg",
    credit: "Ahmed Mahdi Salih",
    creditUrl: "https://commons.wikimedia.org/wiki/File:مدينة_واسط_الاثرية.jpg"
},
        {
    name: "Bab Wasit (Sharabiya School Gate)",
    description: "A historic brick gateway associated with the Sharabiya School in the ancient city of Wasit. It is one of the most recognizable surviving architectural remains of the old city.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/منارة%20الحجاج-%20محافظة%20واسط.jpg",
    credit: "Ahmed Mahdi Salih",
    creditUrl: "https://commons.wikimedia.org/wiki/File:منارة_الحجاج-_محافظة_واسط.jpg"
},
        {
    name: "Great Mosque of Wasit",
    description: "The principal congregational mosque of ancient Wasit, originally built during the rule of Al-Hajjaj ibn Yusuf around 702 AD. Archaeological excavations revealed several successive mosque structures, reflecting the city's long religious and architectural history.",
    image: "",
    credit: "",
    creditUrl: ""
},
        {
    name: "Wasit Historical Minaret",
    description: "A historic architectural structure in the ancient city of Wasit, associated with the remains of the Sharabiya School gateway. Its brick construction and surviving architectural details reflect the medieval Islamic heritage of the region.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/منارة%20الحجاج-%20محافظة%20واسط.jpg",
    credit: "Ahmed Mahdi Salih",
    creditUrl: "https://commons.wikimedia.org/wiki/File:منارة_الحجاج-_محافظة_واسط.jpg"
},
        {
    name: "Al-Baqarat Archaeological Hill",
    description: "An archaeological mound within the Tulul Al-Baqarat area of Wasit Governorate. Excavations revealed a religious complex with archaeological layers dating from the Neo-Babylonian period to the Early Dynastic period of ancient Mesopotamia.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Shrine of Sa'id ibn Jubayr",
    description: "A religious shrine in Al-Hay district of Wasit Governorate, believed to contain the tomb of Sa'id ibn Jubayr, a prominent Islamic scholar and Quran commentator who was killed by Al-Hajjaj ibn Yusuf in 714 AD.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/٢٠١٦٠١١٩١٥٣٤٠٥سعيد%20بن%20جبير.jpg",
    credit: "محمد النقاش",
    creditUrl: "https://commons.wikimedia.org/wiki/File:٢٠١٦٠١١٩١٥٣٤٠٥سعيد_بن_جبير.jpg"
},
        {
    name: "Shrine of Imam Taj Al-Din",
    description: "A religious shrine located in the Taj Al-Din area of Wasit Governorate, near the Tigris River. It is associated with Sayyid Taj Al-Din Al-Awi and attracts visitors during religious occasions.",
    image: "",
    credit: "",
    creditUrl: ""
},
      {
    name: "Shrine of Imam Al-Mahdi",
    description: "A religious site in the Umm Uqait area, between Al-Numaniyah and Kut. It is traditionally associated with Imam Al-Mahdi and is visited by people seeking prayer and spiritual reflection.",
    image: "",
    credit: "",
    creditUrl: ""
},
       {
    name: "Al-Mutanabbi Shrine in Al-Numaniyah",
    description: "A shrine in Al-Numaniyah associated with the famous Abbasid-era Arab poet Al-Mutanabbi. The site is connected with literary and cultural events celebrating his poetry and legacy.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/2024-AL-MUTANABBI%20SHRINE,%20Al-Nu'maniya,%20Wasit%20Governorate,%20iraq(2).jpg",
    credit: "Abjf7477",
    creditUrl: "https://commons.wikimedia.org/wiki/File:2024-AL-MUTANABBI_SHRINE,_Al-Nu'maniya,_Wasit_Governorate,_iraq(2).jpg"
},
        {
    name: "Kut Corniche",
    description: "A riverside recreational area in the city of Kut, overlooking the Tigris River. It offers walking paths, seating areas, green spaces, and scenic views, making it a popular destination for families and visitors.",
    image: "https://www.alsumaria.tv/uploadImages/DocumentImages/Doc-P-356385-637341374249073911.jpeg",
    credit: "Alsumaria TV",
    creditUrl: "https://www.alsumaria.tv/news/localnews/356385/"
},
        {
    name: "Kut Barrage",
    description: "A major hydraulic structure built across the Tigris River in Kut in 1939. It regulates the river's water flow and supplies irrigation water to surrounding agricultural areas.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/2019-03-28%20Kut%20barrage%20Wassit%20Iraq%20Tigris.jpg",
    credit: "Pharling",
    creditUrl: "https://commons.wikimedia.org/wiki/File:2019-03-28_Kut_barrage_Wassit_Iraq_Tigris.jpg"
},
        {
    name: "Kut Old Bridge",
    description: "An old crossing over the Tigris River in Kut. Historical records from 1919 document a bridge made of boats that connected the two riverbanks before modern bridges were built.",
    image: "https://www.qdl.qa/en/iiif/81055/vdc_100035794547.0x000018/full/full/0/default.jpg",
    credit: "British Library - India Office Records",
    creditUrl: "https://www.qdl.qa/en/archive/81055/vdc_100035794547.0x000018"
},
       {
    name: "Kut Old Market",
    description: "A traditional marketplace in the city of Kut, where local merchants sell food, clothing, household goods, and other products. It reflects the city's commercial and social heritage.",
    image: "https://d1ldvf68ux039x.cloudfront.net/thumbs/photos/0811/128626/1000w_q95.jpg",
    credit: "Sgt. Daniel West - DVIDS",
    creditUrl: "https://www.dvidshub.net/image/128626/generals-take-sights-al-kut"
},
        {
    name: "Tigris River in Kut",
    description: "The Tigris River flows through the city of Kut, shaping its landscape and supporting agriculture, fishing, and daily life. Its riverbanks offer scenic views and connect the city with its surrounding communities.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/2019-03-28%20Kut%20barrage%20Wassit%20Iraq%20Tigris.jpg",
    credit: "Pharling",
    creditUrl: "https://commons.wikimedia.org/wiki/File:2019-03-28_Kut_barrage_Wassit_Iraq_Tigris.jpg"
},
        {
    name: "Al-Numaniyah Historic Town",
    description: "A historic town in Wasit Governorate, located on the banks of the Tigris River north of Kut. It is surrounded by palm groves and farmland and is known for its traditional riverside setting.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20city%20of%20Al%20Nu%27maniyah%2C%20Iraq%2C%20on%20the%20banks%20of%20the%20Tigris%20river%2C%20during%20Operation%20IRAQI%20FREEDOM%20-%20DPLA%20-%20f937044794dc0cc4ae4a017f753b7a77.jpeg",
    credit: "Department of Defense - American Forces Information Service",
    creditUrl: "https://commons.wikimedia.org/wiki/Category:Numaniyah"
},
        "Al-Hay Historic Town",
        "Al-Aziziyah",
        "Dujaili Marshes",
        "Damlaj Marshes",
        "Al-Suwaira Date Palm Groves",
        "Badra Natural Landscapes",
        "Zurbatiyah Border Landscapes"
    ]
},

   "Al-Qadisiyyah": {
    description: "Al-Qadisiyyah is a historic governorate in southern Iraq, known for its ancient Sumerian archaeological cities, agricultural landscapes, rivers and marshlands.",
    landmarks: [
        "Nippur (Nuffar) Archaeological City",
        "Ekur Temple of Enlil",
        "Nippur Ziggurat",
        "Nippur Ancient City Walls",
        "Shatt Al-Nil Ancient Canal",
        "Shuruppak (Tell Fara) Archaeological Site",
        "Isin (Ishan Bahriyat) Archaeological Site",
        "Adab (Bismaya) Archaeological Site",
        "Kisurra (Tell Abu Hatab) Archaeological Site",
        "Drehem (Puzrish-Dagan) Archaeological Site",
        "Abu Salabikh Archaeological Site",
        "Zilibat Archaeological Site",
        "Al-Dreihimiya Archaeological Site",
        "Mard Archaeological Site",
        "Hor Al-Delmj Marshes",
        "Diwaniyah Corniche",
        "Diwaniyah Old Market",
        "Diwaniyah City Centre",
        "Al-Daghara River",
        "Afak Historic Area",
        "Hamza Historic Area",
        "Shamiya Historic Area"
    ]
},

   "Al-Muthanna": {
    description: "Al-Muthanna is a southern Iraqi governorate known for its ancient Sumerian heritage, desert landscapes, historic sites, natural lakes and the Euphrates River.",
    landmarks: [
        "Uruk (Warka) Archaeological City",
        "Eanna Temple Complex",
        "Anu District of Uruk",
        "Anu Ziggurat",
        "Uruk Ancient City Walls",
        "Temple of Gareus",
        "Lake Sawa",
        "Al-Qusayr Sasanian Fortress",
        "Nugra Salman Historic Prison",
        "Al-Khidr Shrine",
        "Prophet Solomon Shrine",
        "Imam Al-Mahdi Shrine",
        "Sayyid Ibrahim Al-Ahmar Shrine",
        "Shrine of Sayyid Ahmad ibn Imam Al-Kadhim",
        "Al-Safat Natural Area",
        "Salibat Water Depression",
        "Al-Wahshiya Natural Springs",
        "Samawah Corniche",
        "Samawah Old Market",
        "Samawah Old Government Buildings",
        "Euphrates River in Samawah",
        "Southern Samawah Desert",
        "Al-Khidhir Palm Groves",
        "Rumaitha Historic Area",
        "Al-Suwayr Natural Areas"
    ]
},

   "Dhi Qar": {
    description: "Dhi Qar is a historic governorate in southern Iraq, famous for its ancient Sumerian cities, archaeological treasures, traditional marshland life and the Euphrates River.",
    landmarks: [
        "Ur Archaeological City",
        "Great Ziggurat of Ur",
        "Royal Cemetery of Ur",
        "Temple of Nanna",
        "Sacred Precinct of Ur",
        "Ur International Museum",
        "House of Abraham (Traditional Site)",
        "Eridu Archaeological City",
        "Tell Abu Shahrain",
        "Eridu Ziggurat",
        "Girsu Archaeological City",
        "Tello Archaeological Site",
        "Temple of Ningirsu",
        "Lagash Archaeological City",
        "Tell al-Hiba",
        "Larsa Archaeological City",
        "Tell as-Senkereh",
        "Tell al-Ubaid Archaeological Site",
        "Tell al-Lahm Archaeological Site",
        "Chibayish Marshes",
        "Central Marshes",
        "Hammar Marshes",
        "Chibayish Floating Villages",
        "Traditional Marsh Mudhif Houses",
        "Nasiriyah Corniche",
        "Euphrates River in Nasiriyah",
        "Nasiriyah Old City",
        "Nasiriyah Heritage Museum"
    ]
},

   "Maysan": {
    description: "Maysan is a historic governorate in southeastern Iraq, famous for its marshlands, traditional Marsh Arab culture, historic Shanasheel houses, rivers and ancient archaeological sites.",
    landmarks: [
        "Hawizeh Marshes",
        "Central Marshes",
        "Amarah Corniche",
        "Amarah Saray Bridge",
        "Amarah Old City",
        "Amarah Traditional Shanasheel Houses",
        "Amarah Old Bazaar",
        "Tigris River",
        "Al-Kahla River",
        "Al-Musharah River",
        "Al-Majar Al-Kabir Historic Town",
        "Al-Majar River",
        "Naysan Archaeological Site",
        "Ancient Charax Spasinu",
        "Tomb of Ezra (Al-Uzair)",
        "Ali Al-Sharqi Town",
        "Ali Al-Gharbi Town",
        "Maysan Marsh Arab Villages",
        "Traditional Marsh Mudhif Houses",
        "Maysan Palm Groves"
    ]
},

};


// Display Governorate Information
const governorate = governorates[name];

if (governorate) {

    document.getElementById("governorate-name").textContent = name;

    document.getElementById("governorate-description").textContent =
        governorate.description;

    const container = document.getElementById("landmarks-container");

    governorate.landmarks.forEach(landmark => {
    const card = document.createElement("div");
    card.className = "card landmark-card";

    if (typeof landmark === "string") {
        const title = document.createElement("h3");
        title.textContent = landmark;
        card.appendChild(title);
    } else {
        const image = document.createElement("img");
        image.src = landmark.image;
        image.alt = landmark.name;
        image.className = "landmark-image";

        const title = document.createElement("h3");
        title.textContent = landmark.name;

        const description = document.createElement("p");
        description.textContent = landmark.description;

        card.appendChild(image);
card.appendChild(title);
card.appendChild(description);

if (landmark.credit && landmark.creditUrl) {
    const credit = document.createElement("a");
    credit.textContent = landmark.credit;
    credit.href = landmark.creditUrl;
    credit.target = "_blank";
    credit.rel = "noopener noreferrer";
    credit.className = "image-credit";

    card.appendChild(credit);
}
    }

    container.appendChild(card);

    });

} else {

    document.getElementById("governorate-name").textContent =
        "Governorate Not Found";

    document.getElementById("governorate-description").textContent =
        "Please return to the home page and select a governorate.";

}