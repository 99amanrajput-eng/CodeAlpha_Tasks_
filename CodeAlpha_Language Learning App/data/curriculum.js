/**
 * LingoFlow Curriculum Database
 * Comprehensive vocabulary, phrases, and grammar rules across 5 major languages.
 */

const CURRICULUM = {
  languages: [
    { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', locale: 'es-ES' },
    { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', locale: 'fr-FR' },
    { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', locale: 'de-DE' },
    { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', locale: 'ja-JP' },
    { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹', locale: 'it-IT' }
  ],

  categories: [
    { id: 'all', name: 'All Categories', icon: '✨' },
    { id: 'vocabulary', name: 'Vocabulary', icon: '📚' },
    { id: 'phrases', name: 'Daily Phrases', icon: '💬' },
    { id: 'grammar', name: 'Grammar', icon: '📖' }
  ],

  items: {
    // =========================================================================
    // SPANISH (Español)
    // =========================================================================
    es: [
      // Vocabulary
      {
        id: 'es_v_1',
        category: 'vocabulary',
        term: 'Hola',
        translation: 'Hello',
        pronunciation: 'OH-lah',
        example: '¡Hola! ¿Cómo estás?',
        exampleTranslation: 'Hello! How are you?',
        grammarNote: 'The letter "h" is always silent in Spanish.',
        difficulty: 'beginner'
      },
      {
        id: 'es_v_2',
        category: 'vocabulary',
        term: 'Gracias',
        translation: 'Thank you',
        pronunciation: 'GRAH-see-ahs',
        example: 'Muchas gracias por tu ayuda.',
        exampleTranslation: 'Thank you very much for your help.',
        grammarNote: 'In standard Peninsular Spanish, the "c" sounds like "th" in "think".',
        difficulty: 'beginner'
      },
      {
        id: 'es_v_3',
        category: 'vocabulary',
        term: 'Por favor',
        translation: 'Please',
        pronunciation: 'por fah-VOR',
        example: 'Un café, por favor.',
        exampleTranslation: 'A coffee, please.',
        grammarNote: 'Literally means "as a favor".',
        difficulty: 'beginner'
      },
      {
        id: 'es_v_4',
        category: 'vocabulary',
        term: 'Amigo',
        translation: 'Friend (male)',
        pronunciation: 'ah-MEE-goh',
        example: 'Él es mi mejor amigo.',
        exampleTranslation: 'He is my best friend.',
        grammarNote: 'Nouns ending in "-o" are typically masculine; female friend is "amiga".',
        difficulty: 'beginner'
      },
      {
        id: 'es_v_5',
        category: 'vocabulary',
        term: 'Agua',
        translation: 'Water',
        pronunciation: 'AH-gwah',
        example: 'Necesito un vaso de agua.',
        exampleTranslation: 'I need a glass of water.',
        grammarNote: 'Although feminine, uses "el agua" in the singular to prevent awkward vowel sounds.',
        difficulty: 'beginner'
      },
      {
        id: 'es_v_6',
        category: 'vocabulary',
        term: 'Casa',
        translation: 'House',
        pronunciation: 'KAH-sah',
        example: 'Bienvenidos a mi casa.',
        exampleTranslation: 'Welcome to my house.',
        grammarNote: 'Feminine noun ("la casa"). "En casa" means "at home".',
        difficulty: 'beginner'
      },
      {
        id: 'es_v_7',
        category: 'vocabulary',
        term: 'Tiempo',
        translation: 'Time / Weather',
        pronunciation: 'TYEHM-poh',
        example: '¿Tienes tiempo hoy?',
        exampleTranslation: 'Do you have time today?',
        grammarNote: '"Tiempo" refers both to clock time/duration and ambient weather.',
        difficulty: 'intermediate'
      },
      {
        id: 'es_v_8',
        category: 'vocabulary',
        term: 'Comida',
        translation: 'Food / Meal',
        pronunciation: 'koh-MEE-dah',
        example: 'La comida española es deliciosa.',
        exampleTranslation: 'Spanish food is delicious.',
        grammarNote: 'Derived from the verb "comer" (to eat).',
        difficulty: 'beginner'
      },

      // Phrases
      {
        id: 'es_p_1',
        category: 'phrases',
        term: 'Buenos días',
        translation: 'Good morning',
        pronunciation: 'BWEH-nohs DEE-ahs',
        example: 'Buenos días a todos.',
        exampleTranslation: 'Good morning to everyone.',
        grammarNote: 'Always used in the plural form in Spanish.',
        difficulty: 'beginner'
      },
      {
        id: 'es_p_2',
        category: 'phrases',
        term: '¿Cuánto cuesta?',
        translation: 'How much does it cost?',
        pronunciation: 'KWAHN-toh KWEHS-tah',
        example: 'Disculpe, ¿cuánto cuesta este libro?',
        exampleTranslation: 'Excuse me, how much does this book cost?',
        grammarNote: 'Use "¿cuánto cuestan?" if asking for plural items.',
        difficulty: 'beginner'
      },
      {
        id: 'es_p_3',
        category: 'phrases',
        term: 'Mucho gusto',
        translation: 'Nice to meet you',
        pronunciation: 'MOO-choh GOOS-toh',
        example: 'Me llamo Carlos, mucho gusto.',
        exampleTranslation: 'My name is Carlos, nice to meet you.',
        grammarNote: 'Literally translates to "much pleasure".',
        difficulty: 'beginner'
      },
      {
        id: 'es_p_4',
        category: 'phrases',
        term: '¿Dónde está el baño?',
        translation: 'Where is the bathroom?',
        pronunciation: 'DOHN-deh ehs-TAH ehl BAHN-yoh',
        example: 'Perdón, ¿dónde está el baño?',
        exampleTranslation: 'Pardon, where is the bathroom?',
        grammarNote: 'Uses "está" (from "estar") for physical locations, not "es".',
        difficulty: 'beginner'
      },
      {
        id: 'es_p_5',
        category: 'phrases',
        term: 'No hablo español muy bien',
        translation: 'I do not speak Spanish very well',
        pronunciation: 'noh AH-bloh ehs-pahn-YOHL mwee byehn',
        example: 'Lo siento, no hablo español muy bien todavía.',
        exampleTranslation: 'I am sorry, I do not speak Spanish very well yet.',
        grammarNote: 'Place "no" immediately before the conjugated verb.',
        difficulty: 'intermediate'
      },
      {
        id: 'es_p_6',
        category: 'phrases',
        term: 'La cuenta, por favor',
        translation: 'The bill, please',
        pronunciation: 'lah KWEHN-tah por fah-VOR',
        example: 'Camarero, ¿nos trae la cuenta, por favor?',
        exampleTranslation: 'Waiter, could you bring us the bill, please?',
        grammarNote: 'Essential restaurant phrase across Spanish-speaking countries.',
        difficulty: 'beginner'
      },

      // Grammar
      {
        id: 'es_g_1',
        category: 'grammar',
        term: 'Ser vs Estar',
        translation: 'To be (Permanent vs Temporary)',
        pronunciation: 'sehr / ehs-TAHR',
        example: 'Soy profesor (Ser) vs Estoy cansado (Estar).',
        exampleTranslation: 'I am a teacher (permanent) vs I am tired (temporary state).',
        grammarNote: '"Ser" indicates identity, origin, and traits; "Estar" indicates state, emotion, and location.',
        difficulty: 'intermediate'
      },
      {
        id: 'es_g_2',
        category: 'grammar',
        term: 'Tener que + Infinitivo',
        translation: 'To have to [verb]',
        pronunciation: 'teh-NEHR keh',
        example: 'Tengo que estudiar esta noche.',
        exampleTranslation: 'I have to study tonight.',
        grammarNote: 'Expresses obligation or necessity, equivalent to "must" or "have to".',
        difficulty: 'intermediate'
      },
      {
        id: 'es_g_3',
        category: 'grammar',
        term: 'Género de los sustantivos',
        translation: 'Noun Gender (El / La)',
        pronunciation: 'HEH-neh-roh',
        example: 'El libro (masculino) / La mesa (femenino)',
        exampleTranslation: 'The book (masculine) / The table (feminine)',
        grammarNote: 'Most nouns ending in -o are masculine; those ending in -a are feminine.',
        difficulty: 'beginner'
      }
    ],

    // =========================================================================
    // FRENCH (Français)
    // =========================================================================
    fr: [
      // Vocabulary
      {
        id: 'fr_v_1',
        category: 'vocabulary',
        term: 'Bonjour',
        translation: 'Hello / Good morning',
        pronunciation: 'bohn-ZHOOR',
        example: 'Bonjour, comment allez-vous ?',
        exampleTranslation: 'Hello, how are you? (formal)',
        grammarNote: 'Formed from "bon" (good) + "jour" (day).',
        difficulty: 'beginner'
      },
      {
        id: 'fr_v_2',
        category: 'vocabulary',
        term: 'Merci beaucoup',
        translation: 'Thank you very much',
        pronunciation: 'mair-SEE boh-KOO',
        example: 'Merci beaucoup pour votre aide.',
        exampleTranslation: 'Thank you very much for your help.',
        grammarNote: 'Notice the silent "p" in "beaucoup".',
        difficulty: 'beginner'
      },
      {
        id: 'fr_v_3',
        category: 'vocabulary',
        term: 'S’il vous plaît',
        translation: 'Please (formal)',
        pronunciation: 'seel voo PLEH',
        example: 'Un croissant, s’il vous plaît.',
        exampleTranslation: 'A croissant, please.',
        grammarNote: 'Literally translates to "if it pleases you". Informal is "s\'il te plaît".',
        difficulty: 'beginner'
      },
      {
        id: 'fr_v_4',
        category: 'vocabulary',
        term: 'L’amour',
        translation: 'Love',
        pronunciation: 'lah-MOOR',
        example: 'L’amour est patient.',
        exampleTranslation: 'Love is patient.',
        grammarNote: 'Uses elision: "le" + "amour" contract into "l’amour".',
        difficulty: 'beginner'
      },
      {
        id: 'fr_v_5',
        category: 'vocabulary',
        term: 'Le livre',
        translation: 'The book',
        pronunciation: 'luh LEEV-ruh',
        example: 'Je lis un livre passionnant.',
        exampleTranslation: 'I am reading an exciting book.',
        grammarNote: 'Masculine noun ("un livre").',
        difficulty: 'beginner'
      },
      {
        id: 'fr_v_6',
        category: 'vocabulary',
        term: 'La nuit',
        translation: 'The night',
        pronunciation: 'lah NWEE',
        example: 'Bonne nuit et faites de beaux rêves.',
        exampleTranslation: 'Good night and sweet dreams.',
        grammarNote: 'Feminine noun. The "t" is silent.',
        difficulty: 'beginner'
      },

      // Phrases
      {
        id: 'fr_p_1',
        category: 'phrases',
        term: 'Enchanté',
        translation: 'Delighted / Nice to meet you',
        pronunciation: 'ahn-shahn-TAY',
        example: 'Je m’appelle Sophie, enchantée.',
        exampleTranslation: 'My name is Sophie, delighted to meet you.',
        grammarNote: 'Spelled "enchantée" when spoken or written by a woman.',
        difficulty: 'beginner'
      },
      {
        id: 'fr_p_2',
        category: 'phrases',
        term: 'Combien ça coûte ?',
        translation: 'How much does that cost?',
        pronunciation: 'kohm-BYAN sah KOOT',
        example: 'Excusez-moi, combien ça coûte ?',
        exampleTranslation: 'Excuse me, how much does that cost?',
        grammarNote: 'Very useful informal shopping phrase.',
        difficulty: 'beginner'
      },
      {
        id: 'fr_p_3',
        category: 'phrases',
        term: 'Où sont les toilettes ?',
        translation: 'Where is the restroom?',
        pronunciation: 'oo sohn lay twah-LEHT',
        example: 'Pardonnez-moi, où sont les toilettes ?',
        exampleTranslation: 'Pardon me, where is the restroom?',
        grammarNote: 'In French, "les toilettes" is treated as plural.',
        difficulty: 'beginner'
      },
      {
        id: 'fr_p_4',
        category: 'phrases',
        term: 'Je ne comprends pas',
        translation: 'I do not understand',
        pronunciation: 'zhuh nuh kohm-PRAHN pah',
        example: 'Pouvez-vous répéter ? Je ne comprends pas.',
        exampleTranslation: 'Can you repeat? I do not understand.',
        grammarNote: 'Standard negative wraps around the verb: "ne [verb] pas".',
        difficulty: 'beginner'
      },
      {
        id: 'fr_p_5',
        category: 'phrases',
        term: 'L’addition, s’il vous plaît',
        translation: 'The check, please',
        pronunciation: 'lah-dee-SYOHN seel voo PLEH',
        example: 'Nous avons fini, l’addition, s’il vous plaît.',
        exampleTranslation: 'We have finished, the check please.',
        grammarNote: 'Used at restaurants and cafés.',
        difficulty: 'beginner'
      },

      // Grammar
      {
        id: 'fr_g_1',
        category: 'grammar',
        term: 'Être & Avoir',
        translation: 'To be & To have',
        pronunciation: 'EH-truh & ah-VWAHR',
        example: 'Je suis heureux (Être) / J’ai faim (Avoir).',
        exampleTranslation: 'I am happy / I am hungry (literally "I have hunger").',
        grammarNote: 'In French, sensations like hunger, thirst, and age use "avoir" (to have), not "être".',
        difficulty: 'intermediate'
      },
      {
        id: 'fr_g_2',
        category: 'grammar',
        term: 'La négation (Ne ... pas)',
        translation: 'Negation Structure',
        pronunciation: 'nuh ... pah',
        example: 'Je ne sais pas.',
        exampleTranslation: 'I do not know.',
        grammarNote: 'In spoken casual French, the "ne" is often omitted ("J\'sais pas").',
        difficulty: 'beginner'
      }
    ],

    // =========================================================================
    // GERMAN (Deutsch)
    // =========================================================================
    de: [
      // Vocabulary
      {
        id: 'de_v_1',
        category: 'vocabulary',
        term: 'Hallo',
        translation: 'Hello',
        pronunciation: 'HAH-loh',
        example: 'Hallo, wie geht es dir?',
        exampleTranslation: 'Hello, how are you? (informal)',
        grammarNote: 'All German nouns are capitalized; "Hallo" is an interjection.',
        difficulty: 'beginner'
      },
      {
        id: 'de_v_2',
        category: 'vocabulary',
        term: 'Danke schön',
        translation: 'Thank you very much',
        pronunciation: 'DAHN-kuh shurn',
        example: 'Vielen Dank für Ihre Hilfe!',
        exampleTranslation: 'Many thanks for your help!',
        grammarNote: 'The umlaut "ö" is pronounced with rounded lips like "er" in "bird".',
        difficulty: 'beginner'
      },
      {
        id: 'de_v_3',
        category: 'vocabulary',
        term: 'Bitte',
        translation: 'Please / You’re welcome',
        pronunciation: 'BIT-tuh',
        example: 'Eine Tasse Tee, bitte.',
        exampleTranslation: 'A cup of tea, please.',
        grammarNote: 'Multipurpose word: "please", "you\'re welcome", and "pardon?".',
        difficulty: 'beginner'
      },
      {
        id: 'de_v_4',
        category: 'vocabulary',
        term: 'Das Brot',
        translation: 'The bread',
        pronunciation: 'dahs BROHT',
        example: 'Frisches deutsches Brot ist das Beste.',
        exampleTranslation: 'Fresh German bread is the best.',
        grammarNote: 'Neutral noun ("das"). Remember all nouns are capitalized!',
        difficulty: 'beginner'
      },
      {
        id: 'de_v_5',
        category: 'vocabulary',
        term: 'Der Apfel',
        translation: 'The apple',
        pronunciation: 'dehr AHP-fuhl',
        example: 'Ich esse jeden Tag einen Apfel.',
        exampleTranslation: 'I eat an apple every day.',
        grammarNote: 'Masculine noun ("der"). Plural changes to "die Äpfel".',
        difficulty: 'beginner'
      },

      // Phrases
      {
        id: 'de_p_1',
        category: 'phrases',
        term: 'Guten Morgen',
        translation: 'Good morning',
        pronunciation: 'GOO-tuhn MOR-guhn',
        example: 'Guten Morgen! Hast du gut geschlafen?',
        exampleTranslation: 'Good morning! Did you sleep well?',
        grammarNote: 'Uses accusative masculine "Guten" because it implies "[Ich wünsche dir einen] guten Morgen".',
        difficulty: 'beginner'
      },
      {
        id: 'de_p_2',
        category: 'phrases',
        term: 'Wie viel kostet das?',
        translation: 'How much does that cost?',
        pronunciation: 'vee feel KOS-tet dahs',
        example: 'Entschuldigung, wie viel kostet das Ticket?',
        exampleTranslation: 'Excuse me, how much does the ticket cost?',
        grammarNote: 'Essential phrase for shopping and travel.',
        difficulty: 'beginner'
      },
      {
        id: 'de_p_3',
        category: 'phrases',
        term: 'Wo ist die Toilette?',
        translation: 'Where is the restroom?',
        pronunciation: 'voh ist dee twah-LET-tuh',
        example: 'Können Sie mir sagen, wo die Toilette ist?',
        exampleTranslation: 'Can you tell me where the restroom is?',
        grammarNote: 'In German, the verb goes to the end of subordinate clauses.',
        difficulty: 'beginner'
      },
      {
        id: 'de_p_4',
        category: 'phrases',
        term: 'Ich verstehe nicht',
        translation: 'I do not understand',
        pronunciation: 'ikh fehr-SHTAY-uh nikht',
        example: 'Können Sie langsamer sprechen? Ich verstehe nicht.',
        exampleTranslation: 'Can you speak slower? I do not understand.',
        grammarNote: '"nicht" negates the verb and follows it.',
        difficulty: 'beginner'
      },

      // Grammar
      {
        id: 'de_g_1',
        category: 'grammar',
        term: 'Die drei Artikel (Der, Die, Das)',
        translation: 'The Three Genders (Masc, Fem, Neut)',
        pronunciation: 'dehr, dee, dahs',
        example: 'Der Mann (M), Die Frau (F), Das Kind (N)',
        exampleTranslation: 'The man, the woman, the child',
        grammarNote: 'Every noun has an assigned gender that determines article and adjective endings.',
        difficulty: 'intermediate'
      },
      {
        id: 'de_g_2',
        category: 'grammar',
        term: 'Verb an zweiter Stelle',
        translation: 'Verb-Second (V2) Rule',
        pronunciation: 'fehrb ahn tsvey-tehr SHTEL-luh',
        example: 'Heute lerne ich Deutsch.',
        exampleTranslation: 'Today I learn German.',
        grammarNote: 'In main declarative clauses, the conjugated verb is always the second element.',
        difficulty: 'intermediate'
      }
    ],

    // =========================================================================
    // JAPANESE (日本語)
    // =========================================================================
    ja: [
      // Vocabulary
      {
        id: 'ja_v_1',
        category: 'vocabulary',
        term: 'こんにちは (Konnichiwa)',
        translation: 'Hello / Good afternoon',
        pronunciation: 'kohn-NEE-chee-wah',
        example: '皆さん、こんにちは！',
        exampleTranslation: 'Hello everyone!',
        grammarNote: 'The final "wa" is written with the hiragana character は (ha).',
        difficulty: 'beginner'
      },
      {
        id: 'ja_v_2',
        category: 'vocabulary',
        term: 'ありがとう (Arigatou)',
        translation: 'Thank you',
        pronunciation: 'ah-ree-GAH-toh',
        example: '手伝ってくれてありがとう。',
        exampleTranslation: 'Thank you for helping me.',
        grammarNote: 'Polite version: "Arigatou gozaimasu" (ありがとうございます).',
        difficulty: 'beginner'
      },
      {
        id: 'ja_v_3',
        category: 'vocabulary',
        term: 'お願いします (Onegaishimasu)',
        translation: 'Please',
        pronunciation: 'oh-neh-guy-shee-MAHS',
        example: 'お水を一杯お願いします。',
        exampleTranslation: 'A glass of water, please.',
        grammarNote: 'Polite request marker used when asking for a service or item.',
        difficulty: 'beginner'
      },
      {
        id: 'ja_v_4',
        category: 'vocabulary',
        term: '猫 (Neko)',
        translation: 'Cat',
        pronunciation: 'NEH-koh',
        example: 'この猫はとてもかわいいです。',
        exampleTranslation: 'This cat is very cute.',
        grammarNote: 'Kanji consists of radical 犭(animal) + 苗(seedling).',
        difficulty: 'beginner'
      },
      {
        id: 'ja_v_5',
        category: 'vocabulary',
        term: '本 (Hon)',
        translation: 'Book',
        pronunciation: 'HOHN',
        example: '日本語の本を読んでいます。',
        exampleTranslation: 'I am reading a Japanese book.',
        grammarNote: 'Also means "origin/source" as in "Nihon" (Japan).',
        difficulty: 'beginner'
      },

      // Phrases
      {
        id: 'ja_p_1',
        category: 'phrases',
        term: 'はじめまして (Hajimemashite)',
        translation: 'Nice to meet you',
        pronunciation: 'hah-jee-meh-MAHSH-teh',
        example: 'はじめまして、田中です。どうぞよろしく。',
        exampleTranslation: 'Nice to meet you, I am Tanaka. Pleased to make your acquaintance.',
        grammarNote: 'Derived from the verb "hajimeru" (to begin) — beginning a new relationship.',
        difficulty: 'beginner'
      },
      {
        id: 'ja_p_2',
        category: 'phrases',
        term: 'いくらですか？ (Ikura desu ka?)',
        translation: 'How much is it?',
        pronunciation: 'ee-KOO-rah DES-kah',
        example: 'すみません、これはいくらですか？',
        exampleTranslation: 'Excuse me, how much is this?',
        grammarNote: 'The particle "ka" (か) turns the sentence into a question (question mark equivalent).',
        difficulty: 'beginner'
      },
      {
        id: 'ja_p_3',
        category: 'phrases',
        term: 'トイレはどこですか？ (Toire wa doko desu ka?)',
        translation: 'Where is the restroom?',
        pronunciation: 'TOY-reh wah DOH-koh DES-kah',
        example: 'あのう、トイレはどこですか？',
        exampleTranslation: 'Um, where is the restroom?',
        grammarNote: '"Toire" is a loanword from English "toilet" written in Katakana (トイレ).',
        difficulty: 'beginner'
      },
      {
        id: 'ja_p_4',
        category: 'phrases',
        term: 'わかりません (Wakarimasen)',
        translation: 'I don’t understand / I don’t know',
        pronunciation: 'wah-kah-ree-mah-SEHN',
        example: '日本語がまだよくわかりません。',
        exampleTranslation: 'I still don’t understand Japanese well.',
        grammarNote: 'Negative polite form of the verb "wakaru" (to understand).',
        difficulty: 'beginner'
      },

      // Grammar
      {
        id: 'ja_g_1',
        category: 'grammar',
        term: 'SOV Sentence Order',
        translation: 'Subject - Object - Verb',
        pronunciation: 'S - O - V',
        example: '私は寿司を食べます (Watashi wa sushi o tabemasu).',
        exampleTranslation: 'I [subject] sushi [object] eat [verb].',
        grammarNote: 'In Japanese, the verb always comes at the end of the clause.',
        difficulty: 'intermediate'
      },
      {
        id: 'ja_g_2',
        category: 'grammar',
        term: '助詞 (Particles: は, を, に, で)',
        translation: 'Grammatical Particles',
        pronunciation: 'wa, o, ni, de',
        example: 'は (topic), を (direct object), に (direction/time), で (location of action)',
        exampleTranslation: 'Essential connecting markers attached to nouns.',
        grammarNote: 'Particles designate the grammatical function of the noun they follow.',
        difficulty: 'intermediate'
      }
    ],

    // =========================================================================
    // ITALIAN (Italiano)
    // =========================================================================
    it: [
      // Vocabulary
      {
        id: 'it_v_1',
        category: 'vocabulary',
        term: 'Ciao',
        translation: 'Hello / Goodbye',
        pronunciation: 'CHOW',
        example: 'Ciao Marco, come va?',
        exampleTranslation: 'Hi Marco, how is it going?',
        grammarNote: 'Informal greeting used both when meeting and parting.',
        difficulty: 'beginner'
      },
      {
        id: 'it_v_2',
        category: 'vocabulary',
        term: 'Grazie mille',
        translation: 'Thanks a thousand / Thank you so much',
        pronunciation: 'GRAHT-syeh MEEL-leh',
        example: 'Grazie mille per il caffè!',
        exampleTranslation: 'Thanks a thousand for the coffee!',
        grammarNote: '"Mille" means "a thousand".',
        difficulty: 'beginner'
      },
      {
        id: 'it_v_3',
        category: 'vocabulary',
        term: 'Per favore',
        translation: 'Please',
        pronunciation: 'pehr fah-VOH-reh',
        example: 'Un cappuccino, per favore.',
        exampleTranslation: 'A cappuccino, please.',
        grammarNote: 'Can also be expressed as "per piacere".',
        difficulty: 'beginner'
      },
      {
        id: 'it_v_4',
        category: 'vocabulary',
        term: 'Buono',
        translation: 'Good / Tasty',
        pronunciation: 'BWOH-noh',
        example: 'Questa pizza è molto buona!',
        exampleTranslation: 'This pizza is very good!',
        grammarNote: 'Changes to "buona" for feminine nouns ("la pizza").',
        difficulty: 'beginner'
      },
      {
        id: 'it_v_5',
        category: 'vocabulary',
        term: 'Il sole',
        translation: 'The sun',
        pronunciation: 'eel SOH-leh',
        example: 'Oggi c’è un bel sole.',
        exampleTranslation: 'Today there is nice sunshine.',
        grammarNote: 'Masculine singular noun ending in "-e".',
        difficulty: 'beginner'
      },

      // Phrases
      {
        id: 'it_p_1',
        category: 'phrases',
        term: 'Piacere di conoscerti',
        translation: 'Nice to meet you (informal)',
        pronunciation: 'pyah-CHEH-reh dee koh-NOH-shehr-tee',
        example: 'Piacere di conoscerti, sono Elena.',
        exampleTranslation: 'Nice to meet you, I am Elena.',
        grammarNote: 'Formal version is "Piacere di conoscerLa".',
        difficulty: 'beginner'
      },
      {
        id: 'it_p_2',
        category: 'phrases',
        term: 'Quanto costa?',
        translation: 'How much does it cost?',
        pronunciation: 'KWAHN-toh KOHS-tah',
        example: 'Scusi, quanto costa questo gelato?',
        exampleTranslation: 'Excuse me, how much does this gelato cost?',
        grammarNote: 'Use "quanto costano?" for plural items.',
        difficulty: 'beginner'
      },
      {
        id: 'it_p_3',
        category: 'phrases',
        term: 'Dov’è il bagno?',
        translation: 'Where is the bathroom?',
        pronunciation: 'doh-VEH eel BAHN-yoh',
        example: 'Perdonami, dov’è il bagno?',
        exampleTranslation: 'Excuse me, where is the bathroom?',
        grammarNote: 'Contraction of "dove" (where) + "è" (is) = "dov’è".',
        difficulty: 'beginner'
      },
      {
        id: 'it_p_4',
        category: 'phrases',
        term: 'Il conto, per favore',
        translation: 'The check, please',
        pronunciation: 'eel KOHN-toh pehr fah-VOH-reh',
        example: 'Possiamo avere il conto, per favore?',
        exampleTranslation: 'Can we have the check, please?',
        grammarNote: 'Polite restaurant closing phrase.',
        difficulty: 'beginner'
      },

      // Grammar
      {
        id: 'it_g_1',
        category: 'grammar',
        term: 'Essere vs Avere',
        translation: 'To be & To have',
        pronunciation: 'EHS-seh-reh vs ah-VEH-reh',
        example: 'Sono italiano (Essere) / Ho fame (Avere).',
        exampleTranslation: 'I am Italian / I am hungry (literally "I have hunger").',
        grammarNote: 'Both act as auxiliary verbs for compound tenses like the Passato Prossimo.',
        difficulty: 'intermediate'
      },
      {
        id: 'it_g_2',
        category: 'grammar',
        term: 'Concordanza degli aggettivi',
        translation: 'Adjective Agreement',
        pronunciation: 'kohn-kor-DAHN-tsah',
        example: 'ragazzo alto (m.s), ragazza alta (f.s), ragazzi alti (m.p), ragazze alte (f.p)',
        exampleTranslation: 'Adjectives match the gender and number of the noun.',
        grammarNote: 'Most Italian adjectives follow the noun they modify.',
        difficulty: 'intermediate'
      }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CURRICULUM;
}

