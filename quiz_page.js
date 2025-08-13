document.addEventListener('DOMContentLoaded', function () {
    const questionNumberDiv = document.getElementById('question-number');
    const questionTextDiv = document.getElementById('question-text');
    const optionsAreaDiv = document.getElementById('options-area');
    const nextButton = document.getElementById('next-button');
    const submitButton = document.getElementById('submit-button');
    const cancelButton = document.getElementById('cancel-button');
    const statusMessageDiv = document.getElementById('statusMessage'); // For immediate feedback or errors during quiz
    const quizAreaDiv = document.querySelector('.quiz-area');

    // New DOM Elements
    const quizProgressBar = document.getElementById('quizProgressBar');
    const progressTextDiv = document.getElementById('progressText');
    const resultsAreaDiv = document.getElementById('results-area');
    const resultsTitleDiv = document.getElementById('resultsTitle');
    const resultsScoreDiv = document.getElementById('resultsScore');
    const resultsStatusDiv = document.getElementById('resultsStatus');
    const resultsMessageDiv = document.getElementById('resultsMessage');
    const closeQuizButton = document.getElementById('closeQuizButton');


    const quizQuestions = [
        // Quranic Context & Knowledge
        { question: "Which Surah in the Quran is known as the \"Mother of the Book\" (Umm al-Kitab)?", options: ["Al-Baqarah", "Al-Imran", "Al-Fatiha", "Al-Kahf"], correctAnswerIndex: 2 },
        { question: "Which Surah is known to be the first complete Surah revealed in Mecca?", options: ["Surah Al-Alaq", "Surah Al-Muddaththir", "Surah Al-Fatiha", "Surah An-Nasr"], correctAnswerIndex: 1 },
        { question: "What is the meaning of \"Al-Furqan,\" one of the names of the Quran?", options: ["The Guide", "The Criterion", "The Light", "The Reminder"], correctAnswerIndex: 1 },
        { question: "In which Surah is the story of Prophet Yusuf (Joseph) entirely contained?", options: ["Surah An-Naml", "Surah Hud", "Surah Yusuf", "Surah Al-Qasas"], correctAnswerIndex: 2 },
        { question: "The Quran refers to the people of Prophet Salih (AS) as which tribe?", options: ["Ad", "Thamud", "Madyan", "Saba"], correctAnswerIndex: 1 },
        { question: "Which companion of the Prophet (PBUH) is widely recognized as the first to openly recite the Quran loudly in Mecca and face persecution for it?", options: ["Umar ibn al-Khattab", "Abdullah ibn Mas'ud", "Abu Bakr as-Siddiq", "Uthman ibn Affan"], correctAnswerIndex: 1 },
        { question: "How many distinct prostrations (Sajdah Tilawah) are mentioned in the Quran?", options: ["10", "12", "14", "15"], correctAnswerIndex: 3 },
        { question: "Which Surah is often recited for protection against the Dajjal, with its first ten verses recommended?", options: ["Surah Al-Kahf", "Surah Al-Mulk", "Surah Yasin", "Surah Ar-Rahman"], correctAnswerIndex: 0 },
        { question: "What is the literal meaning of the word \"Ayat\" in the context of the Quran?", options: ["Word", "Chapter", "Sign or Verse", "Revelation"], correctAnswerIndex: 2 },
        { question: "Which Surah of the Quran is named after an insect that builds remarkable homes?", options: ["An-Nahl (The Bee)", "An-Naml (The Ant)", "Al-Ankabut (The Spider)", "Al-Fil (The Elephant)"], correctAnswerIndex: 1 },
        { question: "Which companion was primarily responsible for supervising the compilation of the Quran into a single volume (Mushaf) during the time of Abu Bakr, and later during Uthman's caliphate?", options: ["Ali ibn Abi Talib", "Zayd ibn Thabit", "Abdullah ibn Mas'ud", "Abu Darda"], correctAnswerIndex: 1 },
        { question: "The Quran explicitly mentions the names of only two women. One is Maryam (Mary). Who is the other, mentioned implicitly rather than by her direct name in a specific event?", options: ["Khadijah", "Aisha", "Queen of Sheba (Bilqis)", "Sarah"], correctAnswerIndex: 2 },
        { question: "Which Surah begins without the Bismillah (\"In the Name of Allah, the Most Gracious, the Most Merciful\")?", options: ["Surah Al-Fatiha", "Surah At-Tawbah", "Surah Al-Ikhlas", "Surah Al-Kawthar"], correctAnswerIndex: 1 },
        { question: "What is the last verse revealed in the Quran, according to many scholars, related to usury?", options: ["Ayah 2:281 (Fear Allah and give up what remains of usury)", "Ayah 5:3 (This day I have perfected your religion for you)", "Ayah 2:282 (Verse of Debt)", "Ayah 4:176 (Verse of Kalalah)"], correctAnswerIndex: 0 },
        { question: "What is the concept of \"Naskh\" in Quranic studies?", options: ["The abrogation of one verse by another", "The interpretation of verses through Hadith", "The compilation of the Quran", "The different modes of recitation"], correctAnswerIndex: 0 },
        { question: "Which Surah is known as the \"Bride of the Quran\"?", options: ["Surah Yasin", "Surah Ar-Rahman", "Surah Al-Waqi'ah", "Surah Al-Mulk"], correctAnswerIndex: 1 },
        { question: "The Ayat al-Kursi (Verse of the Throne) is found in which Surah of the Quran?", options: ["Surah Al-Imran", "Surah An-Nisa", "Surah Al-Baqarah", "Surah Al-Kahf"], correctAnswerIndex: 2 },
        { question: "Which Surah mentions the story of the Companions of the Cave (Ahl al-Kahf)?", options: ["Surah Yusuf", "Surah Al-Kahf", "Surah Maryam", "Surah Ta-Ha"], correctAnswerIndex: 1 },
        { question: "What does the term 'Muhkam' refer to in Quranic verses?", options: ["Verses with clear and unambiguous meaning", "Verses with allegorical or metaphorical meaning", "Verses that have been abrogated", "Verses revealed in Medina"], correctAnswerIndex: 0 },
        { question: "How many letters are there in the Arabic alphabet according to most common counts used for Quranic recitation?", options: ["26", "28", "29", "30"], correctAnswerIndex: 2 },

        // Hadith Classification & Knowledge
        { question: "A Hadith that is narrated by a single narrator at each stage of its chain (Isnad) until it reaches the Prophet (PBUH) is typically classified as what type of Hadith?", options: ["Mashhur", "Gharib", "Mutawatir", "Hasan"], correctAnswerIndex: 1 },
        { question: "What is the highest category of Hadith authenticity, denoting a Hadith agreed upon by both Imam Bukhari and Imam Muslim?", options: ["Sahih", "Hasan", "Muttafaqun Alayh", "Marfu'"], correctAnswerIndex: 2 },
        { question: "In Hadith terminology, what does \"Matn\" refer to?", options: ["The chain of narrators", "The text or wording of the Hadith", "The narrator who heard directly from the Prophet", "The process of Hadith criticism"], correctAnswerIndex: 1 },
        { question: "Which of the following is NOT one of the \"Sihah Sittah\" (The Six Authentic Books) of Hadith?", options: ["Sahih Muslim", "Sunan Abi Dawud", "Musnad Ahmad", "Sunan At-Tirmidhi"], correctAnswerIndex: 2 },
        { question: "The Hadith \"Actions are but by intentions\" (Innama al-a'malu bi an-niyyat) is found at the beginning of which major Hadith collection?", options: ["Sahih Muslim", "Sunan An-Nasa'i", "Sahih Bukhari", "Muwatta Imam Malik"], correctAnswerIndex: 2 },
        { question: "What is the term for a Hadith that contains a command from the Prophet (PBUH) but its chain of narration (isnad) is broken or incomplete because a Tabi'i narrates directly from the Prophet, omitting the Sahabi?", options: ["Sahih", "Mawdu'", "Mursal", "Da'if"], correctAnswerIndex: 2 },
        { question: "Who compiled the Hadith collection known as \"Muwatta\"?", options: ["Imam Bukhari", "Imam Muslim", "Imam Malik", "Imam Ahmad"], correctAnswerIndex: 2 },
        { question: "What does the term \"Hadith Qudsi\" signify?", options: ["A Hadith whose meaning is from Allah but wording is from the Prophet", "A Hadith whose meaning and wording are from Allah", "A Hadith whose meaning and wording are from the Prophet", "A Hadith found only in the Quran"], correctAnswerIndex: 0 },
        { question: "Which Sahabi is known as \"Sayyid al-Fuqaha\" (Master of the Jurists) among the companions for his deep understanding of Islamic law, attributed by the Prophet (PBUH)?", options: ["Umar ibn al-Khattab", "Ali ibn Abi Talib", "Abdullah ibn Abbas", "Mu'adh ibn Jabal"], correctAnswerIndex: 3 },
        { question: "What is the general ruling for acting upon a Da'if (weak) Hadith in matters of Fada'il al-A'mal (virtues of deeds)?", options: ["It is strictly prohibited", "It is permissible with certain conditions", "It is obligatory", "It is always preferred over Sahih Hadith"], correctAnswerIndex: 1 },
        { question: "What is the meaning of \"Isnad\" in Hadith studies?", options: ["The content of the Hadith", "The chain of narrators", "The interpretation of the Hadith", "The reliability of the narrator"], correctAnswerIndex: 1 },
        { question: "Who is considered the compiler of \"Musnad Ahmad\"?", options: ["Imam Muslim", "Imam Abu Dawud", "Imam Ahmad ibn Hanbal", "Imam At-Tirmidhi"], correctAnswerIndex: 2 },
        { question: "What does \"Marfu'\" Hadith refer to?", options: ["A Hadith whose chain is unbroken and reaches a Sahabi", "A Hadith whose chain is broken", "A Hadith directly attributed to the Prophet (PBUH)", "A Hadith attributed to a Tabi'i"], correctAnswerIndex: 2 },
        { question: "What is the significance of the Hadith of Jibril, which describes Islam, Iman, and Ihsan?", options: ["It details the specific actions of Salah", "It outlines the virtues of charity", "It provides a comprehensive summary of the core tenets of Islam", "It describes the events of the Day of Judgment"], correctAnswerIndex: 2 },
        { question: "What term is used for a Hadith that is fabricated or falsely attributed to the Prophet (PBUH)?", options: ["Mawdu'", "Da'if", "Munkar", "Shadh"], correctAnswerIndex: 0 },
        { question: "Which of these Hadith collections is often seen as a summary or abridgement of Sahih Bukhari and Sahih Muslim, focusing on ethical conduct and virtues?", options: ["Riyad as-Salihin by Imam An-Nawawi", "Mishkat al-Masabih", "Bulugh al-Maram", "Al-Adab al-Mufrad"], correctAnswerIndex: 0 },
        { question: "Which female companion is known for narrating the most Ahadith from the Prophet Muhammad (PBUH) after Abu Hurairah?", options: ["Aisha bint Abi Bakr", "Umm Salamah", "Fatima bint Muhammad", "Khadijah bint Khuwaylid"], correctAnswerIndex: 0 },
        { question: "What does a 'Sahih' Hadith generally require to be classified as such?", options: ["A weak chain of narration", "Multiple narrators at all stages", "A continuous, reliable chain and sound text", "Narration by only a single Sahabi"], correctAnswerIndex: 2 },
        { question: "Which of the following is an example of a 'Mawquf' Hadith?", options: ["A Hadith attributed to the Prophet (PBUH)", "A Hadith attributed to a Sahabi only, not reaching the Prophet", "A Hadith with a broken chain", "A Hadith describing a dream"], correctAnswerIndex: 1 },
        { question: "Who is the primary narrator of the Hadith, 'The best of you are those who learn the Quran and teach it'?", options: ["Anas ibn Malik", "Uthman ibn Affan", "Abu Hurairah", "Ali ibn Abi Talib"], correctAnswerIndex: 1 },

        // Seerah & Early Islamic History
        { question: "What was the name of the Prophet Muhammad's (PBUH) paternal grandfather, who defended him during the Year of the Elephant?", options: ["Abu Talib", "Abdullah", "Abdul-Muttalib", "Hamza"], correctAnswerIndex: 2 },
        { question: "The first Hijra (migration) of Muslims was not to Madinah, but to which country?", options: ["Yemen", "Syria", "Abyssinia (Ethiopia)", "Persia"], correctAnswerIndex: 2 },
        { question: "What was the primary reason for the Prophet's (PBUH) journey to Ta'if shortly after the death of Abu Talib and Khadijah?", options: ["To establish a new trade route", "To seek refuge and propagate Islam", "To fight a battle against the local tribes", "To meet Christian monks"], correctAnswerIndex: 1 },
        { question: "Which treaty, though initially seen as humiliating by many companions, was later described by the Quran as a \"clear victory\"?", options: ["Treaty of Tabuk", "Treaty of Khaybar", "Treaty of Hudaybiyyah", "Treaty of Badr"], correctAnswerIndex: 2 },
        { question: "What was the name of the companion who was chosen to lead the first Islamic navy during the Caliphate of Uthman (RA)?", options: ["Khalid ibn al-Walid", "Amr ibn al-Aas", "Mu'awiyah ibn Abi Sufyan", "Sa'd ibn Abi Waqqas"], correctAnswerIndex: 2 },
        { question: "What major event immediately preceded the Battle of the Trench (Khandaq)?", options: ["The Conquest of Mecca", "The Battle of Uhud", "The expulsion of Banu Nadir", "The Battle of Badr"], correctAnswerIndex: 2 },
        { question: "Which of the following titles was given to Umar ibn al-Khattab (RA)?", options: ["As-Siddiq", "Al-Farooq", "Dhun-Nurayn", "Asadullah"], correctAnswerIndex: 1 },
        { question: "What was the key difference in the form of government established by the Rashidun Caliphs compared to later Islamic empires?", options: ["It was a hereditary monarchy", "It was based on popular elections", "It was a caliphate based on consultation (Shura)", "It was a direct democracy"], correctAnswerIndex: 2 },
        { question: "What was the major contribution of Abu Bakr as-Siddiq's (RA) caliphate regarding the Quran?", options: ["Commissioning the first compilation of the Quran into a single volume", "Translating the Quran into other languages", "Establishing the rules of Tajweed", "Writing commentaries on the Quran"], correctAnswerIndex: 0 },
        { question: "During which caliphate were the first official copies of the Quran distributed to major Islamic centers, ensuring uniformity of recitation?", options: ["Abu Bakr as-Siddiq", "Umar ibn al-Khattab", "Uthman ibn Affan", "Ali ibn Abi Talib"], correctAnswerIndex: 2 },
        { question: "What was the primary military innovation used by the Muslims in the Battle of the Trench (Khandaq)?", options: ["Cavalry charges", "Siege engines", "Digging a defensive trench", "Guerrilla warfare"], correctAnswerIndex: 2 },
        { question: "Which event marked the end of idolatry in the Kaaba?", options: ["The Battle of Badr", "The Hijra", "The Conquest of Mecca", "The Farewell Pilgrimage"], correctAnswerIndex: 2 },
        { question: "Who was the Prophet's (PBUH) designated caller to prayer (Muezzin)?", options: ["Abdullah ibn Umm Maktum", "Bilal ibn Rabah", "Abu Bakr as-Siddiq", "Mus'ab ibn Umayr"], correctAnswerIndex: 1 },
        { question: "What was the name of the Jewish tribe in Madinah that conspired against the Muslims and was eventually expelled after the Battle of the Trench?", options: ["Banu Nadir", "Banu Qaynuqa", "Banu Qurayza", "Banu Hashim"], correctAnswerIndex: 2 },
        { question: "Which major land did Amr ibn al-Aas (RA) conquer during the caliphate of Umar (RA)?", options: ["Persia", "Egypt", "Syria", "North Africa (Maghreb)"], correctAnswerIndex: 1 },
        { question: "What was the primary reason for the Battle of Uhud, specifically regarding the Quraysh's motivation?", options: ["To reclaim their stolen trade routes", "To punish the Muslims for the Battle of Badr", "To defend their idols in Mecca", "To prevent the spread of Islam to Syria"], correctAnswerIndex: 1 },
        { question: "What was the pledge sworn by the Ansar to protect the Prophet (PBUH) as they would their own families, preceding the Hijra?", options: ["Pledge of Ridwan", "Pledge of Aqabah (Second)", "Pledge of Bay'ah", "Pledge of Allegiance"], correctAnswerIndex: 1 },
        { question: "Which of the following was NOT a battle fought during the time of Prophet Muhammad (PBUH)?", options: ["Battle of Tabuk", "Battle of Yarmouk", "Battle of Khaybar", "Battle of Hunayn"], correctAnswerIndex: 1 },
        { question: "During the caliphate of Umar ibn al-Khattab (RA), which significant historical event led to the establishment of the Islamic calendar (Hijri Calendar)?", options: ["The Battle of Yarmouk", "The Conquest of Jerusalem", "The Hijra to Madinah", "The Treaty of Hudaybiyyah"], correctAnswerIndex: 2 },
        { question: "Who was the first martyr in Islam, a woman who sacrificed her life for her faith?", options: ["Aisha bint Abi Bakr", "Sumayyah bint Khayyat", "Umm Salamah", "Asma bint Abi Bakr"], correctAnswerIndex: 1 },

        // Aqeedah (Creed) & Theology
        { question: "What does the term \"Tawhid al-Uluhiyyah\" primarily refer to?", options: ["Allah's Oneness in His Lordship (creation, sustenance)", "Allah's Oneness in His Names and Attributes", "Allah's Oneness in His right to be worshipped", "Allah's Oneness in His divine decree"], correctAnswerIndex: 2 },
        { question: "Which of the following is NOT one of the generally accepted 'Arkan al-Iman' (Pillars of Faith) in Islam?", options: ["Belief in Angels", "Belief in the Day of Judgment", "Belief in Paradise and Hell", "Belief in Divine Decree"], correctAnswerIndex: 2 },
        { question: "What is the concept of \"Barzakh\" in Islamic belief?", options: ["The period between death and resurrection", "The Day of Judgment itself", "The bridge over Hellfire", "The highest level of Paradise"], correctAnswerIndex: 0 },
        { question: "According to Islamic belief, what is the primary role of the angel Mika'il (Michael)?", options: ["Delivering revelations to prophets", "Taking souls at death", "Distributing provisions and rain", "Blowing the trumpet on the Day of Judgment"], correctAnswerIndex: 2 },
        { question: "What is \"Shirk al-Asghar\" (Minor Shirk)?", options: ["Associating partners with Allah in worship", "Associating partners with Allah in His Lordship", "Showing off or performing deeds for worldly praise", "Believing in magic"], correctAnswerIndex: 2 },
        { question: "What is the Islamic concept of \"Qadar\"?", options: ["Divine Mercy", "Divine Justice", "Divine Decree and Predestination", "Divine Knowledge"], correctAnswerIndex: 2 },
        { question: "Which of the following describes the Islamic belief regarding prophets after Muhammad (PBUH)?", options: ["More prophets will come but not with new books", "New prophets will come to guide humanity", "Prophet Muhammad is the final prophet and no more prophets will come", "Only Imams will come to guide humanity"], correctAnswerIndex: 2 },
        { question: "What is the meaning of \"Al-Ghaib\" in Islamic theology?", options: ["The unseen", "The known", "The revealed", "The historical"], correctAnswerIndex: 0 },
        { question: "What is the term for showing gratitude to Allah through words, actions, and inner conviction?", options: ["Sabr", "Shukr", "Tawakkul", "Zuhd"], correctAnswerIndex: 1 },
        { question: "According to Islamic belief, what is the purpose of human existence?", options: ["To accumulate wealth", "To rule the earth", "To worship Allah alone", "To achieve self-actualization"], correctAnswerIndex: 2 },
        { question: "What does \"Tawakkul\" mean in Islamic context?", options: ["Reliance on oneself", "Reliance upon Allah and trusting in His plan", "Seeking knowledge", "Performing charity"], correctAnswerIndex: 1 },
        { question: "What is the primary role of the angel Israfil?", options: ["To deliver revelations", "To record deeds", "To blow the trumpet announcing the Day of Judgment", "To take souls"], correctAnswerIndex: 2 },
        { question: "What is the Islamic stance on interpreting Allah's attributes (Sifat Allah)?", options: ["They should be interpreted metaphorically", "They should be taken literally without questioning 'how' (Tafwid)", "They should be denied if they resemble creation", "They should be compared to human attributes"], correctAnswerIndex: 1 },
        { question: "What is the theological concept of 'Ijma' in the context of beliefs (Aqeedah)?", options: ["Scholarly disagreement on a matter of belief", "The consensus of the Salaf (early generations) on a matter of belief", "Individual reasoning in matters of faith", "The belief in multiple gods"], correctAnswerIndex: 1 },
        { question: "What is the significance of the phrase 'La hawla wa la quwwata illa billah'?", options: ["It is a declaration of Allah's Oneness", "It signifies complete reliance on Allah, as there is no power or strength except through Him", "It is a form of seeking forgiveness", "It is an expression of gratitude"], correctAnswerIndex: 1 },

        // Fiqh & Usul al-Fiqh (Jurisprudence)
        { question: "Which of the following is NOT considered a primary source of Islamic law (Sharia)?", options: ["Quran", "Sunnah", "Ijma (Consensus)", "Qiyas (Analogy)", "Istihsan (Juristic Preference)"], correctAnswerIndex: 4 },
        { question: "What is the term for scholarly consensus (agreement) on a matter of religious law among the Mujtahidun (qualified scholars)?", options: ["Qiyas", "Ijtihad", "Ijma", "Urf"], correctAnswerIndex: 2 },
        { question: "What is \"Wajib\" (or Fard) in Islamic jurisprudence?", options: ["Recommended (preferable) act", "Permissible act", "Obligatory act", "Disliked act"], correctAnswerIndex: 2 },
        { question: "Which of the following best describes the concept of \"Urf\" in Islamic law?", options: ["Legislative assembly", "Common practice or custom", "Judicial decree", "Scholarly interpretation"], correctAnswerIndex: 1 },
        { question: "What is \"Taqleed\" in the context of Fiqh?", options: ["Independent reasoning to derive rulings", "Following the opinion of a qualified scholar or school of thought", "Applying analogy to new cases", "Establishing a new school of thought"], correctAnswerIndex: 1 },
        { question: "What is the minimum amount of wealth (threshold) that makes Zakat obligatory, measured in gold or silver?", options: ["Nisab", "Hawl", "Zakatable", "Sadaqa"], correctAnswerIndex: 0 },
        { question: "In which situation is \"Tayammum\" (dry ablution) permissible?", options: ["When water is scarce or harmful to use", "When performing a non-obligatory prayer", "When travelling for short distances", "When feeling tired"], correctAnswerIndex: 0 },
        { question: "What is the ruling regarding eating meat slaughtered by People of the Book (Jews and Christians) if it meets Islamic conditions?", options: ["It is prohibited", "It is permissible", "It is disliked", "It is only permissible if they embrace Islam"], correctAnswerIndex: 1 },
        { question: "What is \"Gharar\" in Islamic finance?", options: ["Excessive risk or uncertainty in contracts", "Interest-bearing loan", "Partnership agreement", "Charitable donation"], correctAnswerIndex: 0 },
        { question: "Which type of fast is obligatory for every healthy, adult Muslim during the month of Ramadan?", options: ["Sawm al-Tafawwu'", "Sawm al-Nadr", "Sawm al-Fard", "Sawm al-Kaffarah"], correctAnswerIndex: 2 },
        { question: "What is the meaning of 'Makrooh' in Islamic jurisprudence?", options: ["Forbidden and punishable", "Highly recommended", "Disliked but not forbidden", "Obligatory"], correctAnswerIndex: 2 },
        { question: "What is the Arabic term for the legal opinion or ruling issued by a qualified jurist (Mufti)?", options: ["Hadith", "Ijma", "Fatwa", "Qiyas"], correctAnswerIndex: 2 },
        { question: "Which of the following describes the concept of 'Ijtihad'?", options: ["Blindly following a scholar's opinion", "Independent reasoning by a qualified scholar to derive Islamic legal rulings", "A form of collective decision-making", "Reciting the Quran from memory"], correctAnswerIndex: 1 },
        { question: "What is the term for a gift or voluntary transfer of property given in Islamic law?", options: ["Zakat", "Waqf", "Hibah", "Sadaqa"], correctAnswerIndex: 2 },
        { question: "How many rak'ahs (units) are there in the obligatory Fajr prayer?", options: ["2", "3", "4", "6"], correctAnswerIndex: 0 },

        // Arabic Terminology & General Islamic Concepts
        { question: "What does \"Taqwa\" fundamentally mean in Islam?", options: ["Patience", "Trust in Allah", "God-consciousness and piety", "Forgiveness"], correctAnswerIndex: 2 },
        { question: "What is the meaning of \"Da'wah\"?", options: ["Prayer", "Call to Islam", "Pilgrimage", "Fasting"], correctAnswerIndex: 1 },
        { question: "Which term refers to the pre-Islamic era of ignorance and polytheism in Arabia?", options: ["As-Sirah", "Al-Hijra", "Al-Jahiliyyah", "Al-Fitan"], correctAnswerIndex: 2 },
        { question: "What is \"Istighfar\"?", options: ["Praising Allah", "Seeking forgiveness from Allah", "Remembering Allah", "Thanking Allah"], correctAnswerIndex: 1 },
        { question: "What does \"Ihsan\" signify in Islam, beyond just belief and practice?", options: ["Performing deeds publicly", "Performing deeds with ease", "Doing good perfectly as if you see Allah, or He sees you", "Doing good only for worldly reward"], correctAnswerIndex: 2 },
        { question: "What is the meaning of the phrase \"In sha' Allah\"?", options: ["Thank God", "All praise be to God", "If God wills", "God is Great"], correctAnswerIndex: 2 },
        { question: "What is \"Fitnah\" primarily understood as in an Islamic context?", options: ["Blessing", "Trial, tribulation, or discord", "Victory", "Peace"], correctAnswerIndex: 1 },
        { question: "What is the primary role of an \"Imam\" in a congregational prayer?", options: ["To deliver sermons only", "To lead the prayer", "To call the Adhan", "To organize events"], correctAnswerIndex: 1 },
        { question: "What does \"Ummah\" refer to?", options: ["A single family", "A specific tribe", "The global Muslim community", "A group of scholars"], correctAnswerIndex: 2 },
        { question: "What is the term for Prophet Muhammad's (PBUH) exemplary conduct and practices?", options: ["Quran", "Hadith", "Sunnah", "Fiqh"], correctAnswerIndex: 2 },
        { question: "Which prophet is known as \"Khalilullah\" (The Friend of Allah)?", options: ["Prophet Musa (Moses)", "Prophet Isa (Jesus)", "Prophet Ibrahim (Abraham)", "Prophet Muhammad (PBUH)"], correctAnswerIndex: 2 },
        { question: "What was the miracle primarily associated with Prophet Musa (Moses)?", options: ["Healing the sick", "Raising the dead", "The splitting of the sea", "Speaking to animals"], correctAnswerIndex: 2 },
        { question: "Which prophet was swallowed by a large fish/whale?", options: ["Prophet Nuh (Noah)", "Prophet Yunus (Jonah)", "Prophet Lut (Lot)", "Prophet Dawud (David)"], correctAnswerIndex: 1 },
        { question: "Who built the Kaaba with Prophet Ibrahim (Abraham)?", options: ["Prophet Isma'il (Ishmael)", "Prophet Ishaq (Isaac)", "Prophet Lut (Lot)", "Prophet Ya'qub (Jacob)"], correctAnswerIndex: 0 },
        { question: "Which city was the destination of the Isra and Mi'raj (Night Journey and Ascension) before the ascension to the heavens?", options: ["Mecca", "Madinah", "Jerusalem", "Damascus"], correctAnswerIndex: 2 },
        { question: "What is the name of the cave where Prophet Muhammad (PBUH) received his first revelation?", options: ["Cave of Thawr", "Cave of Hira", "Cave of Uhud", "Cave of Arafat"], correctAnswerIndex: 1 },
        { question: "What is the Arabic name for the Angel of Death?", options: ["Jibril", "Mika'il", "Israfil", "Azra'il"], correctAnswerIndex: 3 },
        { question: "What is the significance of the Day of Arafah during Hajj?", options: ["It is the day for circumambulating the Kaaba", "It is the day for stoning the pillars", "It is the day when pilgrims stand on Mount Arafah", "It is the day for sacrificing animals"], correctAnswerIndex: 2 },
        { question: "What is the Islamic equivalent of a will or testament, usually outlining distribution of property after death?", options: ["Sadaqa", "Waqf", "Wasiyyah", "Hibah"], correctAnswerIndex: 2 },
        { question: "What is the primary purpose of the Adhan (call to prayer)?", options: ["To announce the end of Ramadan", "To invite Muslims to congregational prayer", "To inform about the beginning of a battle", "To call for a public gathering"], correctAnswerIndex: 1 },
        { question: "What is the term for the pilgrimage performed at any time of the year, which is not obligatory but highly recommended?", options: ["Hajj", "Ziyarah", "Umrah", "Itikaf"], correctAnswerIndex: 2 },
        { question: "What does \"Infaq\" mean in Islamic economics?", options: ["Earning interest", "Paying taxes", "Spending in the way of Allah", "Hoarding wealth"], correctAnswerIndex: 2 },
        { question: "What is \"Murabaha\" in Islamic finance?", options: ["A profit-sharing partnership", "An interest-free loan", "A cost-plus financing agreement", "A rental agreement"], correctAnswerIndex: 2 },
        { question: "Which of the following is considered the most virtuous act during the last ten nights of Ramadan?", options: ["Visiting relatives", "Attending Eid prayers", "Seeking Laylat al-Qadr (Night of Power)", "Feasting with family"], correctAnswerIndex: 2 },
        { question: "What is the historical context of the term \"Ansar\"?", options: ["The inhabitants of Mecca who initially opposed Islam", "The companions who migrated from Mecca to Madinah", "The native inhabitants of Madinah who welcomed and supported the Prophet (PBUH) and the Muhajirun", "The Christian monks who supported early Muslims"], correctAnswerIndex: 2 },
        { question: "What is the Arabic term for seeking refuge in Allah?", options: ["Istighfar", "Subhanallah", "A'udhu billah", "Alhamdulillah"], correctAnswerIndex: 2 },
        { question: "During which month do Muslims fast from dawn till sunset?", options: ["Muharram", "Rajab", "Sha'ban", "Ramadan"], correctAnswerIndex: 3 },
        { question: "What is the term for giving charity in Islam?", options: ["Salah", "Zakat", "Sawm", "Hajj"], correctAnswerIndex: 1 },
        { question: "What is the declaration of faith in Islam?", options: ["Salah", "Shahada", "Zakat", "Sawm"], correctAnswerIndex: 1 },
        { question: "What is the mandatory pilgrimage to Mecca called?", options: ["Umrah", "Jihad", "Hajj", "Ziyarah"], correctAnswerIndex: 2 },
        { question: "What is the Arabic term for striving or struggling in the way of Allah, encompassing various forms of effort?", options: ["Salah", "Sawm", "Jihad", "Zakat"], correctAnswerIndex: 2 },
        { question: "Which act of worship means 'to remember Allah' and is performed through various formulas like Subhanallah, Alhamdulillah, Allahu Akbar?", options: ["Tafsir", "Tajweed", "Dhikr", "Du'a"], correctAnswerIndex: 2 },
        { question: "What is the name of the Angels who question the deceased in their graves?", options: ["Jibril and Mika'il", "Harut and Marut", "Munkar and Nakir", "Israfil and Azra'il"], correctAnswerIndex: 2 },
        { question: "What is the concept of 'Riba' in Islamic finance?", options: ["Permissible profit", "Interest or usury", "Charitable loan", "Risk-sharing investment"], correctAnswerIndex: 1 },
        { question: "Which Islamic legal category describes an act that is forbidden and entails sin if committed?", options: ["Mubah", "Mandub", "Haram", "Makrooh"], correctAnswerIndex: 2 },
        { question: "What is the term for performing the ritual purification (ablution) with water before prayer?", options: ["Tayammum", "Ghusal", "Wudu", "Istinja"], correctAnswerIndex: 2 },
        { question: "What is the term for a continuous, ongoing charity that continues to benefit even after one's death?", options: ["Sadaqah Jariyah", "Zakat al-Fitr", "Kaffarah", "Fidyah"], correctAnswerIndex: 0 },
        { question: "What is the name of the Prophet Muhammad's (PBUH) first wife and the mother of most of his children?", options: ["Aisha", "Fatimah", "Khadijah", "Zainab"], correctAnswerIndex: 2 },
        { question: "What is the significance of the Battle of Badr in early Islamic history?", options: ["It was the first major Muslim defeat", "It was the first decisive victory for the Muslims", "It led to the Treaty of Hudaybiyyah", "It resulted in the fall of Mecca"], correctAnswerIndex: 1 },
        { question: "What is the name of the blessed night in Ramadan, mentioned in Surah Al-Qadr, which is better than a thousand months?", options: ["Laylat al-Miraj", "Laylat al-Bara'at", "Laylat al-Qadr", "Laylat al-Jum'ah"], correctAnswerIndex: 2 },
        { question: "Which of the following is one of the conditions for Salah (prayer) to be valid?", options: ["Performing it silently", "Facing the Kaaba (Qibla)", "Performing it individually", "Having consumed food before it"], correctAnswerIndex: 1 },
        { question: "What is the Arabic term for 'thankfulness' or 'gratitude to Allah'?", options: ["Sabr", "Shukr", "Tawbah", "Dhikr"], correctAnswerIndex: 1 },
        { question: "What is the concept of 'Akhirah' in Islam?", options: ["The present life", "The afterlife or the Hereafter", "A specific historical era", "A spiritual journey"], correctAnswerIndex: 1 },
        { question: "Which Prophet is known for his patience and perseverance despite immense trials and illnesses?", options: ["Prophet Nuh (Noah)", "Prophet Musa (Moses)", "Prophet Ayyub (Job)", "Prophet Dawud (David)"], correctAnswerIndex: 2 },
        { question: "What is 'Istikhara' in Islam?", options: ["Seeking forgiveness", "Performing a special prayer seeking guidance from Allah for a decision", "Giving charity", "Reciting specific verses for protection"], correctAnswerIndex: 1 },
        { question: "What is the term for the supplication or personal prayer made by a Muslim to Allah?", options: ["Salah", "Zikr", "Du'a", "Tasbih"], correctAnswerIndex: 2 },
        { question: "Who was the first male to accept Islam?", options: ["Umar ibn al-Khattab", "Ali ibn Abi Talib", "Abu Bakr as-Siddiq", "Zayd ibn Harithah"], correctAnswerIndex: 2 },
        { question: "What is the significance of 'Hijrah' in Islamic history?", options: ["The first battle of Islam", "The migration of the Prophet (PBUH) and companions from Mecca to Madinah", "The conquest of Mecca", "The revelation of the Quran"], correctAnswerIndex: 1 },
        { question: "What is the Islamic term for sincere repentance to Allah?", options: ["Shukr", "Sabr", "Tawbah", "Ihsan"], correctAnswerIndex: 2 },
        { question: "What is the primary message conveyed through all the prophets sent by Allah?", options: ["Establishment of kingdoms", "Worship of Allah alone (Tawhid)", "Accumulation of wealth", "Creation of a single language"], correctAnswerIndex: 1 },
        { question: "Which city is the site of the Prophet Muhammad's (PBUH) mosque and burial place?", options: ["Mecca", "Jerusalem", "Madinah", "Damascus"], correctAnswerIndex: 2 },
        { question: "What is the meaning of 'Khalifah' in the context of Islamic governance?", options: ["A military leader", "A spiritual guide", "A successor or vicegerent of the Prophet (PBUH)", "A religious scholar"], correctAnswerIndex: 2 },
        { question: "What is the Arabic term for the 'unseen' world, including angels, jinn, and the afterlife?", options: ["Dunya", "Akhirah", "Ghaib", "Barzakh"], correctAnswerIndex: 2 },
        { question: "What is the concept of 'Qiyam al-Layl'?", options: ["Daytime remembrance of Allah", "Standing in prayer during the night", "Reciting Quran after Fajr", "Fasting during daytime"], correctAnswerIndex: 1 },
        { question: "Which of the following describes 'Halal'?", options: ["Forbidden", "Disliked", "Permissible or lawful", "Obligatory"], correctAnswerIndex: 2 },
        { question: "What is the name of the two angels who record a person's deeds?", options: ["Jibril and Mika'il", "Munkar and Nakir", "Kiraman Katibin", "Israfil and Azra'il"], correctAnswerIndex: 2 },
        { question: "What is the Islamic term for 'charity' given voluntarily beyond the obligatory Zakat?", options: ["Zakat", "Waqf", "Sadaqah", "Nisab"], correctAnswerIndex: 2 },
        { question: "What does 'Ibadah' refer to in Islam?", options: ["Social interactions", "Acts of worship and servitude to Allah", "Academic study", "Business transactions"], correctAnswerIndex: 1 },
        { question: "What is the significance of the 'Shahada'?", options: ["It is the first pillar of Islam and declaration of faith", "It is the daily prayer", "It is the pilgrimage to Mecca", "It is the act of giving charity"], correctAnswerIndex: 0 },
        { question: "What is the name given to the companions of the Prophet (PBUH) who migrated from Mecca to Madinah?", options: ["Ansar", "Muhajirun", "Tabi'in", "Khulafa"], correctAnswerIndex: 1 },
        { question: "What is the primary purpose of fasting in Ramadan according to the Quran (Surah Al-Baqarah 2:183)?", options: ["To experience hunger", "To earn rewards", "To achieve Taqwa (God-consciousness)", "To lose weight"], correctAnswerIndex: 2 },
        { question: "What is the Arabic term for the consultation process encouraged in Islam, particularly in governance and decision-making?", options: ["Ijtihad", "Ijma", "Shura", "Qiyas"], correctAnswerIndex: 2 },
        { question: "Who is known as 'Dhun-Nurayn' (The Possessor of Two Lights) for having married two daughters of Prophet Muhammad (PBUH)?", options: ["Ali ibn Abi Talib", "Uthman ibn Affan", "Umar ibn al-Khattab", "Abu Bakr as-Siddiq"], correctAnswerIndex: 1 },
        { question: "What is the name of the last sermon delivered by Prophet Muhammad (PBUH) during his farewell pilgrimage?", options: ["Sermon of Victory", "Farewell Sermon (Khutbat al-Wada')", "Sermon of Arafah", "Sermon of Peace"], correctAnswerIndex: 1 },
        { question: "What is 'Jahiliyyah' in the context of Islamic history?", options: ["The golden age of Islam", "The period of pre-Islamic ignorance and polytheism in Arabia", "A period of Islamic scholarship", "The era of the Ottoman Empire"], correctAnswerIndex: 1 },
        { question: "Which angel is responsible for delivering revelations to the prophets?", options: ["Mika'il", "Israfil", "Azra'il", "Jibril (Gabriel)"], correctAnswerIndex: 3 },
        { question: "What does 'Alhamdulillah' mean?", options: ["God is Great", "Glory be to God", "All praise is due to Allah", "There is no god but Allah"], correctAnswerIndex: 2 },
        { question: "What is the Islamic term for seeking forgiveness specifically for one's sins?", options: ["Tawakkul", "Istighfar", "Shukr", "Sabr"], correctAnswerIndex: 1 },
        { question: "What is the purpose of 'I'tikaf'?", options: ["Performing Hajj", "Secluding oneself in a mosque for worship, especially during Ramadan", "Giving a large charity", "Fighting in a battle"], correctAnswerIndex: 1 },
        { question: "Which Surah is considered the heart of the Quran?", options: ["Surah Al-Fatiha", "Surah Yasin", "Surah Al-Baqarah", "Surah Ar-Rahman"], correctAnswerIndex: 1 },
        { question: "What is the Arabic term for a legally binding endowment or charitable trust in Islamic law?", options: ["Zakat", "Sadaqah", "Waqf", "Hibah"], correctAnswerIndex: 2 },
        { question: "What is 'Dhikrullah'?", options: ["A type of prayer mat", "The remembrance of Allah", "A form of fasting", "A sacred book"], correctAnswerIndex: 1 },
        { question: "What is the name of the first mosque built by Prophet Muhammad (PBUH) in Madinah?", options: ["Al-Masjid an-Nabawi", "Quba Mosque", "Masjid al-Haram", "Masjid al-Aqsa"], correctAnswerIndex: 1 },
        { question: "What is the Islamic principle that all actions are permissible unless specifically prohibited by religious texts?", options: ["Haram", "Halal", "Mubah", "Asl al-Ibahah (Principle of Permissibility)"], correctAnswerIndex: 3 },
        { question: "What is the Arabic term for 'patience' and 'perseverance' in the face of adversity?", options: ["Shukr", "Tawbah", "Sabr", "Tawakkul"], correctAnswerIndex: 2 },
        { question: "What is the Islamic concept of 'Jannah'?", options: ["The lowest level of Hell", "The highest rank in worldly life", "Paradise or Heaven", "A specific type of prayer"], correctAnswerIndex: 2 },
        { question: "What is the Islamic concept of 'Jahannam'?", options: ["The highest level of Paradise", "A specific type of tree", "Hellfire", "A place of learning"], correctAnswerIndex: 2 },
        { question: "What is the primary distinction between a Prophet (Nabi) and a Messenger (Rasul) in Islam?", options: ["A Prophet receives revelation but is not commanded to convey it, while a Messenger receives revelation and is commanded to convey it and has a new law/book.", "A Messenger is higher than a Prophet, but both bring new laws.", "A Prophet is sent only to specific people, a Messenger to all humanity.", "There is no difference, the terms are interchangeable."], correctAnswerIndex: 0 },
        { question: "What is the Arabic term for a contract of partnership where profits are shared according to a pre-agreed ratio, but losses are borne proportionally to capital contribution?", options: ["Murabaha", "Mudarabah", "Musharakah", "Ijara"], correctAnswerIndex: 2 },
        { question: "Which Quranic surah is entirely dedicated to discussing the nature of Allah's Oneness (Tawhid)?", options: ["Surah Al-Kafirun", "Surah Al-Ikhlas", "Surah Al-Fatiha", "Surah Al-Fajr"], correctAnswerIndex: 1 },
        { question: "What does the concept of 'Qada' and 'Qadar' collectively refer to in Islamic belief?", options: ["Free will and determinism", "Divine decree and predestination", "Justice and mercy", "Reward and punishment"], correctAnswerIndex: 1 },
        { question: "What is the name of the Prophet Muhammad's (PBUH) camel that chose the spot for his mosque in Madinah?", options: ["Al-Qaswa'", "Al-Adhba'", "Al-Jad'a", "Al-Qudwah"], correctAnswerIndex: 0 },
        { question: "What does 'Mutawatir' Hadith mean?", options: ["A Hadith narrated by a single person", "A Hadith narrated by so many people that it's inconceivable they could have conspired to forge it", "A weak Hadith", "A fabricated Hadith"], correctAnswerIndex: 1 },
        { question: "What is the name of the farewell pilgrimage performed by Prophet Muhammad (PBUH)?", options: ["Umrah al-Qada", "Hajj al-Tamattu'", "Hajjat al-Wada'", "Hajj al-Ifrad"], correctAnswerIndex: 2 },
        { question: "What is the Islamic term for the specific manner and characteristics of recitation of the Quran, including pronunciation and rules of phonetics?", options: ["Tafsir", "Tajweed", "Tilawah", "Tartil"], correctAnswerIndex: 1 },
        { question: "Which of the following is NOT one of the five daily obligatory prayers?", options: ["Fajr", "Duha", "Dhuhr", "Asr"], correctAnswerIndex: 1 },
        { question: "What is the purpose of 'Aqiqa'?", options: ["A charity given during Ramadan", "A sacrifice of an animal upon the birth of a child", "A special prayer for the sick", "A type of financial transaction"], correctAnswerIndex: 1 }
    ];

    // DO NOT REMOVE THIS LINE:
    // This line ensures that even if somehow more than 100 questions are added,
    // the quiz will still run with the first 100 questions.
    // if (quizQuestions.length > 100) quizQuestions.length = 100; // Old limit
    quizQuestions.length = 50; // New limit set to 50


    const totalQuestions = Math.min(quizQuestions.length, 50); // Limit to 50 questions
    const selectedQuestions = quizQuestions.slice(0, 50); // Take first 50 questions
    // Set requiredCorrectAnswers to 80% for passing
    const requiredCorrectAnswers = Math.ceil(totalQuestions * 0.8);
    let currentQuestionIndex = 0;
    let correctAnswers = 0;
    let selectedAnswerIndex = null;
    let questionFeedbackGiven = false; // Flag to track if feedback has been shown for the current question

    function updateProgressBar() {
        const progress = totalQuestions > 0 ? ((currentQuestionIndex) / totalQuestions) * 100 : 0;
        if (quizProgressBar) quizProgressBar.style.width = `${progress}%`;
        if (progressTextDiv) progressTextDiv.textContent = `${Math.round(progress)}%`;
    }

    function displayQuestion() {
        questionFeedbackGiven = false; // Reset feedback flag for new question
        if (currentQuestionIndex >= totalQuestions) {
            endQuiz();
            return;
        }
        updateProgressBar(); // Update progress bar for the new question

        const questionData = selectedQuestions[currentQuestionIndex];
        questionNumberDiv.textContent = `Question ${currentQuestionIndex + 1} of ${totalQuestions}`;
        questionTextDiv.textContent = questionData.question;
        optionsAreaDiv.innerHTML = ''; // Clear previous options
        selectedAnswerIndex = null; // Reset selected answer

        questionData.options.forEach((option, index) => {
            const label = document.createElement('label');
            label.className = 'option-label';

            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = 'quizOption';
            radio.value = index;
            radio.addEventListener('change', handleOptionSelect);

            const span = document.createElement('span');
            span.textContent = option;

            label.appendChild(radio);
            label.appendChild(span);
            optionsAreaDiv.appendChild(label);
        });

        nextButton.textContent = "Next"; // Default text
        nextButton.style.display = currentQuestionIndex < totalQuestions - 1 ? 'block' : 'none';
        submitButton.style.display = currentQuestionIndex === totalQuestions - 1 ? 'block' : 'none';
        nextButton.disabled = true;
        submitButton.disabled = true;
        hideStatusMessage(); // Clear previous question's status messages
    }

    function handleOptionSelect(event) {
        if (questionFeedbackGiven) return; // Don't allow selection if feedback is shown
        selectedAnswerIndex = parseInt(event.target.value, 10);
        if (currentQuestionIndex < totalQuestions -1) {
            nextButton.disabled = false;
        } else {
            submitButton.disabled = false;
        }
    }

    function showImmediateFeedback() {
        const questionData = quizQuestions[currentQuestionIndex];
        const options = optionsAreaDiv.querySelectorAll('.option-label');

        options.forEach((label, index) => {
            const radio = label.querySelector('input[type="radio"]');
            radio.disabled = true; // Disable all options
            label.classList.add('disabled-option');

            if (index === questionData.correctAnswerIndex) {
                label.classList.add('correct-answer');
            } else if (index === selectedAnswerIndex) { // Incorrectly selected
                label.classList.add('incorrect-answer');
            }
        });
        questionFeedbackGiven = true;
        // Change Next button to "Continue" or enable it if it was "Submit"
        if (currentQuestionIndex < totalQuestions - 1) {
            nextButton.textContent = "Continue"; // User sees feedback, then continues
            nextButton.disabled = false; // Ensure it's enabled to proceed
        } else {
            submitButton.disabled = false; // This is the last question, submit is already visible
        }
    }


    function processAnswer() {
        if (selectedAnswerIndex === null && !questionFeedbackGiven) { // Only show if no answer selected AND feedback not yet given
            showStatusMessage("Please select an answer.", "info", statusMessageDiv);
            return;
        }

        if (!questionFeedbackGiven) { // First click: Process answer and show feedback
            const questionData = selectedQuestions[currentQuestionIndex];
            if (selectedAnswerIndex === questionData.correctAnswerIndex) {
                correctAnswers++;
            }
            showImmediateFeedback();
             // Don't advance question yet, user will click "Continue" or "Submit"
        } else { // Second click (after feedback, button is "Continue" or "Submit")
            currentQuestionIndex++;
            if (currentQuestionIndex >= totalQuestions) {
                // Final progress update before showing results
                if (quizProgressBar) quizProgressBar.style.width = `100%`;
                if (progressTextDiv) progressTextDiv.textContent = `100%`;
            }
            displayQuestion(); // This will call endQuiz if it's the end
        }
    }

    async function endQuiz() {
        quizAreaDiv.style.display = 'none';
        cancelButton.style.display = 'none'; // Hide cancel button on results screen
        if(document.querySelector('.progress-bar-container')) document.querySelector('.progress-bar-container').style.display = 'none';
        if(progressTextDiv) progressTextDiv.style.display = 'none';

        resultsAreaDiv.style.display = 'block';

        const percentage = totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0;
        resultsScoreDiv.textContent = `Your Score: ${correctAnswers}/${totalQuestions} (${percentage.toFixed(1)}%)`;

        // Store quiz score
        const quizRecord = { score: parseFloat(percentage.toFixed(1)), date: new Date().toISOString() };
        try {
            const data = await browser.storage.local.get('quizScoresHistory');
            let scores = data.quizScoresHistory || [];
            scores.push(quizRecord);
            // Keep only the last 20 records
            if (scores.length > 20) {
                scores = scores.slice(scores.length - 20);
            }
            await browser.storage.local.set({ quizScoresHistory: scores });
            console.log("Quiz score saved:", quizRecord);
        } catch (e) {
            console.error("Error saving quiz score:", e);
        }

        if (correctAnswers >= requiredCorrectAnswers) {
            resultsTitleDiv.textContent = "Quiz Passed!";
            resultsStatusDiv.textContent = `Congratulations! You passed with ${percentage.toFixed(1)}%.`;
            resultsStatusDiv.className = 'status-message result-status pass visible';
            resultsMessageDiv.textContent = "Protection will now be disabled. You can re-enable it from the extension popup.";

            try {
                const response = await browser.runtime.sendMessage({
                    action: "setIsEnabled",
                    value: false,
                    quizNeededToDisable: false
                });
                if (!response || !response.success) {
                    resultsMessageDiv.textContent += `\nError disabling protection: ${response && response.error ? response.error : 'Unknown error'}. Please try again from the popup.`;
                    resultsStatusDiv.className = 'status-message result-status fail visible'; // Show as fail if disabling fails
                }
            } catch (e) {
                resultsMessageDiv.textContent += `\nAn error occurred: ${e.message}. Protection status might not have changed.`;
                resultsStatusDiv.className = 'status-message result-status fail visible';
            }
        } else {
            resultsTitleDiv.textContent = "Quiz Failed";
            resultsStatusDiv.textContent = `You scored ${percentage.toFixed(1)}%. You needed ${requiredCorrectAnswers} correct answers (${(requiredCorrectAnswers/totalQuestions*100).toFixed(0)}%) to pass.`;
            resultsStatusDiv.className = 'status-message result-status fail visible';
            resultsMessageDiv.textContent = "Protection remains ON. You can try the quiz again later if you wish to disable protection.";
            // No need to message service worker as protection state doesn't change
        }
    }

    function showStatusMessage(message, type, element = statusMessageDiv) {
        if (!element) return;
        element.textContent = message;
        element.className = `status-message ${type} visible`; // Ensure 'visible' is added
    }

    function hideStatusMessage(element = statusMessageDiv) {
        if (!element) return;
        element.style.display = 'none'; // Or remove 'visible' class: element.classList.remove('visible');
        element.className = 'status-message'; // Reset classes
    }

    closeQuizButton.addEventListener('click', () => {
        window.close();
    });

    function handleCancelQuiz() {
        quizAreaDiv.innerHTML = `<p class="status-message info visible" style="margin-top: 20px; margin-bottom: 20px;">Quiz cancelled. Protection remains ON.</p>`;
        if(document.querySelector('.progress-bar-container')) document.querySelector('.progress-bar-container').style.display = 'none';
        if(progressTextDiv) progressTextDiv.style.display = 'none';
        nextButton.style.display = 'none';
        submitButton.style.display = 'none';
        cancelButton.textContent = "Close";
        // Replace the current event listener with one that just closes the window
        cancelButton.removeEventListener('click', handleCancelQuiz);
        cancelButton.addEventListener('click', () => window.close());
    }

    cancelButton.addEventListener('click', handleCancelQuiz);

    nextButton.addEventListener('click', processAnswer);
    submitButton.addEventListener('click', processAnswer); // Submit also calls processAnswer, which handles the final step

    displayQuestion(); // Initial question display
});