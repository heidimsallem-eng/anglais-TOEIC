// Leçons de grammaire + banque de questions d'entraînement
const LESSONS = [
  {
    id:"ps", title:"Présent simple — Complet",
    // form structuré : sections {t: titre, s: structure, rows: lignes de tableau}
    form:[
      {t:"🟢 Affirmative", s:"Sujet + verbe (base, ou +S à la 3e personne)", rows:[
        ["I / you / we / they", "verbe sans changement", "I speak · you speak · we speak · they speak"],
        ["he / she / it", "verbe + S", "he speaks · she speaks · it speaks"]
      ]},
      {t:"🔴 Négative", s:"Sujet + don't / doesn't + verbe (infinitif)", rows:[
        ["I / you / we / they", "+ don't", "I don't speak · you don't speak · they don't speak"],
        ["he / she / it", "+ doesn't — ⚠️ verbe SANS s !", "He doesn't speak (pas « doesn't speaks »)"]
      ]},
      {t:"❓ Questions", s:"Do / Does + sujet + verbe (infinitif) ?", rows:[
        ["Do", "I / you / we / they", "Do you speak? · Do they speak?"],
        ["Does", "he / she / it — ⚠️ jamais « Does he speaks? »", "Does he speak? · Does she speak?"]
      ]},
      {t:"⚠️ Règles d'orthographe (3e pers. sing.)", rows:[
        ["consonne + -y → -ies", "study → studies · cry → cries"],
        ["voyelle + -y → -s", "play → plays · pray → prays"],
        ["-s, -x, -z, -sh, -ch → -es", "pass → passes · fix → fixes · push → pushes · catch → catches · buzz → buzzes"],
        ["tous les autres → -s", "work → works · speak → speaks · live → lives"]
      ]},
      {t:"🆚 Présent simple ou présent continu ?", s:"LA confusion n°1 des francophones — repère les mots-signaux", rows:[
        ["présent SIMPLE", "habitude, répétition, vérité, horaire", "every day · usually · often · never → I work every day."],
        ["présent CONTINU", "action en cours ou situation temporaire", "now · at the moment · this week · Look! → I am working right now."]
      ]},
      {t:"🕐 Adverbes de fréquence — les déclencheurs du présent simple", s:"Position : AVANT le verbe… mais APRÈS be !", rows:[
        ["always", "100 %", "She always checks her emails."],
        ["usually", "90 %", "I usually take the bus."],
        ["often", "70 %", "We often travel for work."],
        ["sometimes", "50 %", "He sometimes works late."],
        ["rarely / seldom", "10 %", "They rarely complain."],
        ["never", "0 %", "He is never late. (après BE !)"]
      ]},
      {t:"🗣️ Prononciation du -s final — 3 sons (utile au Listening !)", rows:[
        ["/s/ après un son sourd (p, t, k, f)", "works · speaks · stops · laughs"],
        ["/z/ après un son voisé (voyelle, b, d, g, l, m, n, r, v)", "lives · goes · plays · runs"],
        ["/ɪz/ après -s, -x, -z, -ch, -sh, -ge → syllabe EN PLUS", "passes · fixes · watches · manages"],
        ["cas particuliers à connaître", "says /sɛz/ · does /dʌz/ · has /hæz/"]
      ]}
    ],
    usage:[
      "✅ Habitudes (every day, usually, often, rarely, never) → I drink coffee every morning",
      "✅ Vérités générales et faits scientifiques → Water boils at 100°C",
      "✅ Horaires, métiers, états permanents → She works as a doctor / The train leaves at 9:15",
      "✅ Opinions, sentiments → I like pizza / They prefer tea",
      "✅ Actions répétées → He checks emails every hour",
      "✅ Verbes d'état (know, want, like, need, believe, understand) : TOUJOURS au présent simple, même pour « en ce moment » → I know the answer (jamais 'I am knowing')",
      "❌ JAMAIS pour une action EN COURS → I am eating NOW (pas 'I eat now')"
    ],
    mistakes:[
      "🔴 Oublier le S à la 3e personne : ❌ he work / she speak / it go → ✅ he works / she speaks / it goes",
      "🔴 Garder le S APRÈS 'does': ❌ Does she works? Does it goes? → ✅ Does she work? Does it go?",
      "🔴 Utiliser present simple pour une action ACTUELLE: ❌ I cook right now → ✅ I am cooking right now",
      "🔴 Confondre do/does: ❌ Does he do? (affirmative: he do). ✅ Does he work? Do you work?",
      "🔴 Adverbe mal placé: ❌ I go often there → ✅ I often go there (adverbe AVANT le verbe)",
      "🔴 Oublier 'do/does' dans les questions: ❌ He speaks English? (correct: Does he speak English?)",
      "🔴 Ajouter -s MÊME après does: ❌ he doesn't goes → ✅ he doesn't go",
      "🔴 Mélanger avec present perfect: ❌ I have work (no time) → ✅ I work (régulier) / ✅ I have worked (expérience)"
    ],
    examples:[
      {en:"I speak three languages.", fr:"Je parle trois langues (habitude/capacité)."},
      {en:"She teaches French every Monday.", fr:"Elle enseigne le français chaque lundi."},
      {en:"We don't usually eat meat on Fridays.", fr:"Nous ne mangeons généralement pas de viande le vendredi."},
      {en:"Does he live in Paris?", fr:"Est-ce qu'il habite à Paris ?"},
      {en:"The sun rises in the east.", fr:"Le soleil se lève à l'est (vérité générale)."},
      {en:"They study hard, but rarely pass exams.", fr:"Ils étudient dur, mais réussissent rarement aux examens."},
      {en:"Do you like coffee?", fr:"Aimez-vous le café ?"},
      {en:"He doesn't play football anymore.", fr:"Il ne joue plus au football."},
      {en:"What time does the meeting start?", fr:"À quelle heure commence la réunion ?"},
      {en:"My brother works in IT.", fr:"Mon frère travaille en informatique."},
      {en:"She always arrives on time.", fr:"Elle arrive toujours à l'heure (always AVANT le verbe)."},
      {en:"He is often tired after work.", fr:"Il est souvent fatigué après le travail (often APRÈS be)."},
      {en:"The manager watches the sales figures closely.", fr:"Le responsable surveille les chiffres de près (watch → watches, son /ɪz/)."},
      {en:"I want a coffee right now.", fr:"Je veux un café tout de suite (want = verbe d'état → simple, même avec « now »)."}
    ]
  },
  {
    id:"pc", title:"Présent continu (BE + -ing)",
    form:"am/is/are + verbe-ing. Négation : am not / isn't / aren't + ing. Question : Are you + ing ?",
    usage:["Action en cours en ce moment (now, right now, at the moment)","Situation temporaire (this week, these days)","Futur proche déjà organisé (I'm meeting him tomorrow)"],
    mistakes:[
      "Oublier BE : ❌ I working → ✅ I am working",
      "Verbes d'état jamais en -ing : ❌ I am knowing → ✅ I know (aussi : want, need, like, believe, understand)",
      "Confondre avec le présent simple : « en ce moment » → continu, « d'habitude » → simple"
    ],
    examples:[
      {en:"They are building a new branch downtown.", fr:"Ils construisent une nouvelle agence en centre-ville."},
      {en:"I'm having lunch with a client tomorrow.", fr:"Je déjeune avec un client demain (déjà prévu)."},
      {en:"She's working remotely this week.", fr:"Elle travaille à distance cette semaine (temporaire)."}
    ]
  },
  {
    id:"past", title:"Prétérit — Complet",
    form:[
      {t:"🟢 Affirmative — Réguliers (+ ed)", s:"Sujet + verbe + ed (prononciation : /d/, /t/, ou /ɪd/)", rows:[
        ["verbes réguliers", "base + -ed", "I worked · she played · they studied"],
        ["verbes irréguliers", "formes spéciales à mémoriser", "I went · she saw · they came · he took · we bought"]
      ]},
      {t:"🔴 Négative", s:"Sujet + didn't + verbe (infinitif, SANS -ed)", rows:[
        ["tous les sujets", "didn't + verbe", "I didn't work · She didn't see · They didn't go"],
        ["⚠️ Piège commun", "JAMAIS didn't + -ed : ❌ didn't worked / didn't went", "❌ I didn't worked → ✅ I didn't work"]
      ]},
      {t:"❓ Questions", s:"Did + sujet + verbe (infinitif) ?", rows:[
        ["tous les sujets", "Did + sujet + verbe", "Did you work? · Did she see? · Did they go?"],
        ["⚠️ Pas de -ed APRÈS did", "Double marque du passé IMPOSSIBLE", "❌ Did he worked? ❌ Did she went? → ✅ Did he work? ✅ Did she go?"]
      ]},
      {t:"⚠️ Règles d'orthographe — Ajout de -ed (réguliers)", rows:[
        ["-e final → ajoute -d seulement", "love → loved · name → named · hope → hoped"],
        ["consonne simple + voyelle simple + consonne → double la consonne + -ed", "stop → stopped · plan → planned · rob → robbed"],
        ["consonne + -y → change -y en -i + -ed", "study → studied · try → tried · cry → cried"],
        ["voyelle + -y → ajoute -ed SANS changer", "play → played · stay → stayed · enjoy → enjoyed"],
        ["tous les autres → ajoute -ed", "work → worked · walk → walked · live → lived"]
      ]},
      {t:"🆚 Prétérit simple ou present perfect ?", s:"LA confusion n°2 — Le prétérit regarde les DATES, le present perfect regarde le LIEN AU PRÉSENT", rows:[
        ["prétérit SIMPLE", "action dans le passé avec date / moment précis", "yesterday · last week · in 2020 · two days ago → I worked last Monday."],
        ["present PERFECT", "expérience sans date PRÉCISE ou action avec effet présent", "already · yet · ever · never → I have worked here for 5 years (j'y travaille toujours)."],
        ["Test", "Si ta phrase a une date (yesterday, last year, ago), c'est le PRÉTÉRIT", "I saw him yesterday ✓ / I have seen him yesterday ✗"]
      ]},
      {t:"🕐 Adverbes / marqueurs de temps du prétérit", rows:[
        ["yesterday", "hier", "I worked yesterday."],
        ["last week / last month / last year", "la semaine/mois/année passée", "She left last Friday."],
        ["ago (il y a)", "il y a + durée", "We met two years ago."],
        ["in + année", "en + année (pour dates)", "He graduated in 2020."],
        ["during / while", "pendant", "They learned a lot while traveling."],
        ["when (quand)", "quand (action courte au prétérit simple)", "When she arrived, I was eating (j'étais en train de)."]
      ]},
      {t:"🗣️ Prononciation du -ed final — 3 sons (crucial au Listening !)", rows:[
        ["/t/ après un son SOURD (p, k, f, s, sh, ch, x)", "worked · stopped · laughed · watched · kissed"],
        ["/d/ après un son VOISÉ (b, g, v, z, j, l, m, n, r) et voyelles", "played · lived · moved · called · named"],
        ["/ɪd/ après -t ou -d → ajoute une syllabe", "wanted · needed · waited · decided · landed"],
        ["cas particuliers", "said /sɛd/ · did /dɪd/ · paid /peɪd/"]
      ]}
    ],
    usage:[
      "✅ Action passée à un moment PRÉCIS (yesterday, last week, in 2020, two years ago) → I worked yesterday",
      "✅ Suite d'actions dans un récit (narratif) → He arrived, sat down, and began to speak",
      "✅ Habitude passée (maintenant terminée) → I played tennis every weekend (quand j'était plus jeune)",
      "✅ Rapporter une conversation passée → He said he was tired",
      "✅ Au TOEIC : descriptions d'événements, changements, histoires de cas client",
      "❌ JAMAIS avec une date si absence de date : ❌ I have worked yesterday → ✅ I worked yesterday",
      "❌ JAMAIS pour une habitude ACTUELLE : habitude actuelle = présent simple"
    ],
    mistakes:[
      "🔴 Double marque du passé (did + -ed) : ❌ Did he worked? Did she went? → ✅ Did he work? Did she go?",
      "🔴 Garder -ed APRÈS didn't : ❌ I didn't worked · she didn't seen → ✅ I didn't work · she didn't see",
      "🔴 Mélanger avec present perfect quand il y a UNE DATE : ❌ I have seen him yesterday → ✅ I saw him yesterday",
      "🔴 Oublier que les verbes irréguliers CHANGENT complètement : ❌ I goed · she sayed · they taked → ✅ went · said · took",
      "🔴 Prétérit vs habitude : ❌ I was liking coffee (non sens) → ✅ I liked coffee (habitude passée) ou ✅ I like coffee (habitude actuelle)",
      "🔴 Prétérit vs présent perfect : ❌ Did you finished yet? → ✅ Have you finished yet? / ✅ Did you finish yesterday?",
      "🔴 Mauvaise prononciation du -ed : /ɪd/ seulement APRÈS -t/-d, sinon /d/ ou /t/",
      "🔴 Confondre « ago » avec « before » : ❌ I worked before 3 years → ✅ I worked 3 years ago"
    ],
    examples:[
      {en:"We signed the agreement last Monday.", fr:"Nous avons signé l'accord lundi dernier (date précise)."},
      {en:"He didn't attend the conference yesterday.", fr:"Il n'a pas assisté à la conférence hier."},
      {en:"Where did you park the car?", fr:"Où as-tu garé la voiture ? (moment dans le passé)"},
      {en:"She worked at the bank for 10 years, but she left in 2019.", fr:"Elle a travaillé à la banque 10 ans, mais elle a quitté en 2019."},
      {en:"They lived in Tokyo when their daughter was born.", fr:"Ils habitaient à Tokyo quand leur fille est née."},
      {en:"I was reading when the phone rang.", fr:"Je lisais quand le téléphone a sonné (une action longue, une courte)."},
      {en:"The meeting started at 9 AM and ended at 11 AM.", fr:"La réunion a commencé à 9h et s'est terminée à 11h."},
      {en:"Did you enjoy the presentation?", fr:"As-tu apprécié la présentation ?"},
      {en:"He said he couldn't come to the event.", fr:"Il a dit qu'il ne pouvait pas venir à l'événement."},
      {en:"We travelled to three countries last summer.", fr:"Nous avons voyagé dans trois pays l'été dernier."},
      {en:"She didn't understand the instructions, so I explained them again.", fr:"Elle n'a pas compris les instructions, donc je les ai réexpliquées."},
      {en:"How long did you stay in London?", fr:"Combien de temps as-tu passé à Londres ?"},
      {en:"The client rejected the proposal, but we negotiated and finally agreed.", fr:"Le client a rejeté la proposition, mais nous avons négocié et finalement convenu."},
      {en:"I watched the live stream, but I missed the best part.", fr:"J'ai regardé la transmission en direct, mais j'ai manqué la meilleure partie."}
    ]
  },
  {
    id:"pastc", title:"Prétérit continu",
    form:"was/were + verbe-ing.",
    usage:["Action en cours dans le passé, interrompue par une autre (I was sleeping when the phone rang)","Décor / arrière-plan d'un récit","Deux actions simultanées (while)"],
    mistakes:[
      "Confondre l'action longue et l'action courte : la longue prend was/were + ing, la courte le prétérit",
      "❌ When you called, I watched TV → ✅ When you called, I was watching TV"
    ],
    examples:[
      {en:"It was raining when we left the office.", fr:"Il pleuvait quand nous avons quitté le bureau."},
      {en:"While I was driving, she was checking the itinerary.", fr:"Pendant que je conduisais, elle vérifiait l'itinéraire."}
    ]
  },
  {
    id:"pp", title:"Present perfect",
    form:"have/has + participe passé (worked, seen, done...).",
    usage:["Bilan / expérience de vie sans date (I have visited Japan)","Action passée avec conséquence présente (I have lost my keys → je ne les ai plus)","Action commencée dans le passé qui continue (I have lived here for 10 years)","Avec : already, yet, ever, never, just, since, for"],
    mistakes:[
      "JAMAIS avec une date précise : ❌ I have seen him yesterday → ✅ I saw him yesterday",
      "Confusion for/since : for + durée (for 3 years), since + point de départ (since 2021)",
      "Le français « depuis + présent » = anglais present perfect : ❌ I live here since 2020 → ✅ I have lived here since 2020",
      "« venir de » = have just : I have just finished"
    ],
    examples:[
      {en:"I have never been to the United States.", fr:"Je ne suis jamais allé aux États-Unis."},
      {en:"She has worked here since 2019.", fr:"Elle travaille ici depuis 2019."},
      {en:"Have you finished the report yet?", fr:"As-tu (déjà) fini le rapport ?"}
    ]
  },
  {
    id:"ppc", title:"Present perfect continu",
    form:"have/has been + verbe-ing.",
    usage:["Durée d'une action toujours en cours (How long have you been waiting?)","Activité récente qui a laissé des traces (You've been crying?)"],
    mistakes:[
      "Verbes d'état : pas de forme en -ing → ✅ I have known him for years (pas 'been knowing')",
      "❌ I am learning English since 6 months → ✅ I have been learning English for 6 months"
    ],
    examples:[
      {en:"I have been working on this project for two weeks.", fr:"Je travaille sur ce projet depuis deux semaines."},
      {en:"It has been raining all day.", fr:"Il pleut depuis ce matin / toute la journée."}
    ]
  },
  {
    id:"pperf", title:"Past perfect",
    form:"had + participe passé.",
    usage:["Action antérieure à une autre action passée (le « passé du passé »)","Souvent avec : before, after, already, by the time, because"],
    mistakes:[
      "Inutile s'il n'y a qu'une seule action passée : ❌ I had seen him yesterday (seul) → ✅ I saw him yesterday",
      "Ordre des actions : la PREMIÈRE action prend had + pp, la seconde le prétérit"
    ],
    examples:[
      {en:"The meeting had already started when I arrived.", fr:"La réunion avait déjà commencé quand je suis arrivé."},
      {en:"He was upset because he had missed his flight.", fr:"Il était contrarié parce qu'il avait raté son vol."}
    ]
  },
  {
    id:"fut", title:"Futur : will / going to / présent continu",
    form:"will + infinitif · am/is/are going to + infinitif · présent continu (arrangement).",
    usage:["will : décision spontanée, promesse, prédiction d'opinion (I think it will...)","going to : intention, plan, prédiction avec indice visible","présent continu : rendez-vous déjà fixé (I'm meeting her at 5)","présent simple : horaires officiels (The train leaves at 8)"],
    mistakes:[
      "PAS de futur après when, as soon as, if, until : ❌ when I will arrive → ✅ when I arrive",
      "❌ I will to call you → ✅ I will call you (jamais 'to' après will)",
      "Décision prise à l'instant → will : 'The phone is ringing.' 'I'll get it!'"
    ],
    examples:[
      {en:"I'll send it to you right away.", fr:"Je te l'envoie tout de suite (décision spontanée)."},
      {en:"We are going to open a new branch next year.", fr:"Nous allons ouvrir une nouvelle agence l'an prochain (plan)."},
      {en:"Call me as soon as you get there.", fr:"Appelle-moi dès que tu arrives."}
    ]
  },
  {
    id:"cond", title:"Les conditionnels (if)",
    form:"Type 0 : if + présent, présent · Type 1 : if + présent, will · Type 2 : if + prétérit, would · Type 3 : if + past perfect, would have + pp.",
    usage:["Type 0 : vérité générale (If you heat ice, it melts)","Type 1 : futur possible (If it rains, we will stay home)","Type 2 : irréel présent (If I were rich, I would travel)","Type 3 : regret passé (If I had known, I would have come)"],
    mistakes:[
      "JAMAIS will après if : ❌ If it will rain → ✅ If it rains",
      "JAMAIS would dans la partie if : ❌ If I would be rich → ✅ If I were rich",
      "« If I were » (et pas was) est la forme soignée à l'écrit",
      "unless = if... not : Unless you hurry = Si tu ne te dépêches pas"
    ],
    examples:[
      {en:"If you need anything, let me know.", fr:"Si tu as besoin de quoi que ce soit, dis-le-moi."},
      {en:"If I had more time, I would learn Spanish too.", fr:"Si j'avais plus de temps, j'apprendrais aussi l'espagnol."},
      {en:"If she had studied, she would have passed.", fr:"Si elle avait étudié, elle aurait réussi."}
    ]
  },
  {
    id:"mod", title:"Les modaux",
    form:"can, could, may, might, must, should, would + infinitif SANS to.",
    usage:["can/could : capacité, permission, demande polie","must / have to : obligation (mustn't = interdiction !)","should : conseil (should have + pp = reproche)","may/might : possibilité, probabilité"],
    mistakes:[
      "❌ I must to go → ✅ I must go (jamais 'to' après un modal)",
      "❌ He cans swim → ✅ He can swim (pas de S aux modaux)",
      "mustn't ≠ don't have to : mustn't = interdit, don't have to = pas obligé",
      "can au futur → will be able to ; can au present perfect → have been able to"
    ],
    examples:[
      {en:"You don't have to come, but you can if you want.", fr:"Tu n'es pas obligé de venir, mais tu peux si tu veux."},
      {en:"Employees must wear their badge at all times.", fr:"Les employés doivent porter leur badge en permanence."},
      {en:"You should have proofread the report.", fr:"Tu aurais dû relire le rapport."}
    ]
  },
  {
    id:"pass", title:"La voix passive",
    form:"BE (au temps voulu) + participe passé. Présent : is done · Passé : was done · Perfect : has been done · Futur : will be done · Continu : is being done.",
    usage:["Quand l'action compte plus que celui qui la fait","Très fréquent au TOEIC et dans les e-mails pro","Pour traduire le « on » français (On m'a dit → I was told)"],
    mistakes:[
      "Oublier BE : ❌ The report written yesterday → ✅ The report was written yesterday",
      "Participe passé irrégulier : ❌ The window was broke → ✅ broken",
      "❌ On m'a donné → ✅ I was given (pas 'It was given to I')"
    ],
    examples:[
      {en:"The invoice was sent last week.", fr:"La facture a été envoyée la semaine dernière."},
      {en:"The new policy will be announced on Monday.", fr:"La nouvelle politique sera annoncée lundi."},
      {en:"The elevator is being repaired.", fr:"L'ascenseur est en cours de réparation."}
    ]
  },
  {
    id:"ger", title:"Gérondif (-ing) ou infinitif (to) ?",
    form:"Certains verbes → + ing, d'autres → + to + infinitif, certains → les deux avec changement de sens.",
    usage:["+ ING : enjoy, avoid, finish, keep, mind, suggest, consider, give up, feel like, be worth, look forward to","+ TO : want, decide, plan, hope, promise, agree, refuse, afford, manage, offer","Après une préposition : toujours -ing (good at speaking, before leaving)","Verbe en position sujet : -ing (Swimming is fun)"],
    mistakes:[
      "❌ I enjoy to read → ✅ I enjoy reading",
      "❌ I look forward to see you → ✅ I look forward to seeing you (to est ici une préposition !)",
      "stop smoking (arrêter de fumer) ≠ stop to smoke (s'arrêter pour fumer)",
      "remember doing (se souvenir d'avoir fait) ≠ remember to do (penser à faire)"
    ],
    examples:[
      {en:"She suggested postponing the meeting.", fr:"Elle a suggéré de reporter la réunion."},
      {en:"We can't afford to lose this client.", fr:"Nous ne pouvons pas nous permettre de perdre ce client."},
      {en:"Thank you for coming.", fr:"Merci d'être venu (préposition + ing)."}
    ]
  },
  {
    id:"cmp", title:"Comparatifs & superlatifs",
    form:[
      {t:"📏 Adjectifs courts (1 syllabe, ou 2 finissant en -y)", rows:[
        ["comparatif", "adjectif + -er + than", "cheaper than · bigger than (double consonne) · easier than (y→i)"],
        ["superlatif", "the + adjectif + -est", "the cheapest · the biggest · the easiest"]
      ]},
      {t:"📐 Adjectifs longs (2 syllabes et +)", rows:[
        ["comparatif", "more + adjectif + than", "more expensive than · more reliable than"],
        ["superlatif", "the most + adjectif", "the most expensive · the most reliable"]
      ]},
      {t:"⚠️ Irréguliers (à apprendre par cœur)", rows:[
        ["good", "better → the best"],
        ["bad", "worse → the worst"],
        ["far", "farther/further → the farthest"],
        ["little", "less → the least"],
        ["much / many", "more → the most"]
      ]},
      {t:"⚖️ Égalité & structures utiles", rows:[
        ["as ... as", "aussi ... que", "This task is as important as the other."],
        ["not as ... as", "moins ... que", "It's not as expensive as before."],
        ["The more..., the more...", "plus..., plus...", "The more you practice, the better you get."],
        ["twice as much as", "deux fois plus que", "He earns twice as much as me."]
      ]}
    ],
    usage:[
      "✅ Comparer deux éléments → comparatif + than (Sales were higher than last year)",
      "✅ Distinguer un élément dans un groupe → the + superlatif (the best employee on the team)",
      "✅ Égalité → as + adjectif + as ; infériorité → not as ... as ou less ... than",
      "✅ Renforcer : much cheaper (beaucoup moins cher), far more reliable, a little better",
      "✅ Très fréquent en Part 5 : repérer si la phrase contient than (→ comparatif) ou the ... in/of (→ superlatif)"
    ],
    mistakes:[
      "🔴 Doubler la marque : ❌ more cheaper / more bigger → ✅ cheaper / bigger",
      "🔴 ❌ the most big → ✅ the biggest (adjectif court → -est)",
      "🔴 bad : ❌ badder / more bad → ✅ worse",
      "🔴 ❌ as important than → ✅ as important AS (égalité = as ... as)",
      "🔴 Oublier the au superlatif : ❌ It's best hotel → ✅ It's THE best hotel",
      "🔴 ❌ different than (US familier) → au TOEIC préfère different from"
    ],
    examples:[
      {en:"This hotel is cheaper than the other one.", fr:"Cet hôtel est moins cher que l'autre."},
      {en:"It's the most expensive restaurant in town.", fr:"C'est le restaurant le plus cher de la ville."},
      {en:"The traffic is worse than usual.", fr:"La circulation est pire que d'habitude."},
      {en:"Our new office is much bigger than the old one.", fr:"Notre nouveau bureau est bien plus grand que l'ancien."},
      {en:"The results are getting better and better.", fr:"Les résultats sont de mieux en mieux."},
      {en:"This printer is not as reliable as the old model.", fr:"Cette imprimante est moins fiable que l'ancien modèle."}
    ]
  },
  {
    id:"q", title:"Questions, négations & question tags",
    form:[
      {t:"❓ Poser une question", rows:[
        ["présent simple", "Do/Does + sujet + verbe ?", "Does he work here? · Do you like coffee?"],
        ["prétérit", "Did + sujet + verbe ?", "Did you see the email?"],
        ["be, modaux, have (perfect)", "inversion simple, sans do", "Are you ready? · Can she come? · Have you finished?"]
      ]},
      {t:"🔍 Les mots interrogatifs à connaître", rows:[
        ["What time", "à quelle heure", "What time does the meeting start?"],
        ["How much / How many", "combien (indénombrable / dénombrable)", "How much money? · How many people?"],
        ["How long", "combien de temps", "How long does the flight last?"],
        ["How often", "à quelle fréquence", "How often do you travel?"],
        ["How far", "à quelle distance", "How far is the station?"],
        ["Whose", "à qui (possession)", "Whose car is this?"],
        ["Which", "lequel (choix limité)", "Which of these two options do you prefer?"]
      ]},
      {t:"⚠️ Who / What sujet : PAS d'auxiliaire", rows:[
        ["Who = sujet", "Who broke the window? (pas « Who did break »)"],
        ["What = sujet", "What happened? (pas « What did happen »)"]
      ]},
      {t:"🏷️ Question tags (n'est-ce pas ?)", rows:[
        ["phrase affirmative → tag négatif", "You're coming, aren't you?"],
        ["phrase négative → tag positif", "She doesn't drive, does she?"],
        ["mot négatif (never, rarely...) → tag positif", "He rarely travels, does he?"],
        ["le tag reprend l'auxiliaire", "You can swim, can't you? · They left, didn't they?"]
      ]},
      {t:"🚫 Négation : jamais deux négations", rows:[
        ["not + anything / anyone / anywhere", "I don't know anything (pas « I don't know nothing »)"],
        ["nothing / no one seuls", "I know nothing · No one came"]
      ]}
    ],
    usage:[
      "✅ Part 2 du TOEIC : identifier le PREMIER mot de la question (Who/Where/When/Why/How) donne le type de réponse attendu",
      "✅ Question fermée (Do/Does/Did/Are/Can...) → réponse Yes/No possible ; question ouverte (mot en Wh-) → jamais Yes/No",
      "✅ Question avec OR (Should we take a taxi or the subway?) → on choisit une option, jamais Yes/No",
      "✅ Les question tags servent à confirmer une information — très courants en Part 2"
    ],
    mistakes:[
      "🔴 Oublier l'auxiliaire : ❌ He speaks English? → ✅ Does he speak English?",
      "🔴 Auxiliaire avec Who sujet : ❌ Who did break the window? → ✅ Who broke the window?",
      "🔴 Double négation : ❌ I don't know nothing → ✅ I don't know anything",
      "🔴 Tag qui ne reprend pas l'auxiliaire : ❌ You're coming, don't you? → ✅ You're coming, aren't you?",
      "🔴 rarely/never = déjà négatif → tag positif : ❌ He never calls, doesn't he? → ✅ He never calls, does he?",
      "🔴 ❌ How much people → ✅ How many people (dénombrable)"
    ],
    examples:[
      {en:"What time does the meeting start?", fr:"À quelle heure commence la réunion ?"},
      {en:"Who approved this budget?", fr:"Qui a approuvé ce budget ? (who sujet, pas de did)"},
      {en:"You've met the new manager, haven't you?", fr:"Tu as rencontré le nouveau responsable, n'est-ce pas ?"},
      {en:"She doesn't work on Fridays, does she?", fr:"Elle ne travaille pas le vendredi, si ?"},
      {en:"Why didn't you say anything?", fr:"Pourquoi n'as-tu rien dit ? (anything, pas nothing)"},
      {en:"How long have you been waiting?", fr:"Depuis combien de temps attends-tu ?"}
    ]
  }
];

// Quiz grammaire : QCM classés par leçon
const GRAMMAR_QUIZ = [
  {t:"ps", q:"She ___ in the accounting department.", c:["work","works","working","is work"], a:1, e:"3e personne du singulier → verbe + S."},
  {t:"ps", q:"___ he speak English?", c:["Do","Does","Is","Has"], a:1, e:"Question au présent simple, 3e personne → Does."},
  {t:"ps", q:"They ___ meat.", c:["don't eat","doesn't eat","not eat","don't eats"], a:0, e:"They → don't + infinitif."},
  {t:"ps", q:"I ___ to the gym on Mondays.", c:["go usually","usually go","am usually going","usually goes"], a:1, e:"Adverbe de fréquence AVANT le verbe."},
  {t:"pc", q:"Please be quiet, I ___ on the phone.", c:["talk","am talking","talks","talked"], a:1, e:"Action en cours → présent continu."},
  {t:"pc", q:"I ___ what you mean.", c:["am understanding","understand","understanding","am understand"], a:1, e:"understand = verbe d'état, jamais en -ing."},
  {t:"pc", q:"She ___ a client tomorrow at 10.", c:["meets","is meeting","meet","will meets"], a:1, e:"Rendez-vous déjà fixé → présent continu."},
  {t:"past", q:"We ___ the contract two days ago.", c:["have signed","signed","sign","had sign"], a:1, e:"ago → prétérit."},
  {t:"past", q:"Did you ___ the email?", c:["sent","send","sending","sends"], a:1, e:"Après did → infinitif."},
  {t:"past", q:"He ___ to the meeting yesterday.", c:["didn't came","didn't come","don't came","hasn't come"], a:1, e:"didn't + infinitif ; yesterday → prétérit."},
  {t:"past", q:"She ___ her keys at the office.", c:["forgot","forgetted","forgotten","has forgot"], a:0, e:"forget → forgot (irrégulier). forgotten seul (sans have) est impossible."},
  {t:"pastc", q:"I ___ TV when you called.", c:["watched","was watching","am watching","have watched"], a:1, e:"Action en cours interrompue → was + ing."},
  {t:"pastc", q:"While she ___, he was setting the table.", c:["cooked","was cooking","is cooking","cooks"], a:1, e:"Deux actions simultanées → while + prétérit continu."},
  {t:"pp", q:"I ___ this movie three times.", c:["saw","have seen","see","am seeing"], a:1, e:"Bilan sans date → present perfect."},
  {t:"pp", q:"She has lived in Lyon ___ 2018.", c:["for","since","during","from"], a:1, e:"Point de départ → since."},
  {t:"pp", q:"We have known each other ___ ten years.", c:["since","for","ago","during"], a:1, e:"Durée → for."},
  {t:"pp", q:"I ___ him yesterday.", c:["have seen","saw","have see","seen"], a:1, e:"Date précise → prétérit, jamais present perfect."},
  {t:"pp", q:"Have you finished the report ___?", c:["already","yet","still","just"], a:1, e:"yet en fin de question = « déjà »."},
  {t:"ppc", q:"How long ___ here?", c:["are you working","have you been working","do you work","did you work"], a:1, e:"Durée d'une action en cours → present perfect continu."},
  {t:"ppc", q:"It ___ since this morning.", c:["rains","is raining","has been raining","rained"], a:2, e:"since + action toujours en cours → has been + ing."},
  {t:"pperf", q:"The train ___ when I arrived.", c:["already left","had already left","has already left","was leaving already"], a:1, e:"Action antérieure à une action passée → past perfect."},
  {t:"pperf", q:"He missed the flight because he ___ his passport.", c:["forgot","had forgotten","has forgotten","was forgetting"], a:1, e:"L'oubli précède le vol raté → had + pp."},
  {t:"fut", q:"Don't worry, I ___ you with the boxes.", c:["help","am helping","will help","would help"], a:2, e:"Décision spontanée / promesse → will."},
  {t:"fut", q:"Look at those clouds! It ___ rain.", c:["will","is going to","would","shall"], a:1, e:"Prédiction avec indice visible → going to."},
  {t:"fut", q:"I'll call you as soon as I ___.", c:["will arrive","arrive","arrived","am arriving"], a:1, e:"Après as soon as → présent simple, jamais will."},
  {t:"fut", q:"What will you do when you ___ your studies?", c:["will finish","finish","finished","are finish"], a:1, e:"Après when (sens futur) → présent."},
  {t:"cond", q:"If it rains tomorrow, we ___ home.", c:["stay","will stay","would stay","stayed"], a:1, e:"Conditionnel 1 : if + présent, will."},
  {t:"cond", q:"If I ___ rich, I would travel the world.", c:["am","was","were","will be"], a:2, e:"Conditionnel 2 : If I were (forme correcte)."},
  {t:"cond", q:"If she had studied, she ___ the exam.", c:["would pass","would have passed","will pass","passed"], a:1, e:"Conditionnel 3 : would have + participe passé."},
  {t:"cond", q:"___ you hurry, you'll miss the bus.", c:["If","Unless","When","Although"], a:1, e:"unless = if... not."},
  {t:"mod", q:"You ___ smoke in the building.", c:["don't have to","mustn't","shouldn't to","not can"], a:1, e:"Interdiction → mustn't."},
  {t:"mod", q:"You ___ come if you're busy, it's optional.", c:["mustn't","don't have to","can't","shouldn't"], a:1, e:"Absence d'obligation → don't have to."},
  {t:"mod", q:"He ___ swim when he was four.", c:["can","could","cans","was able"], a:1, e:"Capacité passée → could."},
  {t:"mod", q:"You ___ me — I waited for an hour!", c:["should call","should have called","must call","should called"], a:1, e:"Reproche sur le passé → should have + pp."},
  {t:"mod", q:"I must ___ now.", c:["to go","go","going","to going"], a:1, e:"Jamais 'to' après un modal."},
  {t:"pass", q:"This bridge ___ in 1930.", c:["built","was built","has built","is built"], a:1, e:"Passif au passé : was + participe passé."},
  {t:"pass", q:"The results ___ next Monday.", c:["will announce","will be announced","are announcing","announced"], a:1, e:"Passif au futur : will be + pp."},
  {t:"pass", q:"My car ___ at the moment.", c:["is repaired","is being repaired","repairs","is repairing"], a:1, e:"Passif continu : is being + pp."},
  {t:"pass", q:"I ___ a new position last month.", c:["offered","was offered","have offered","am offered"], a:1, e:"« On m'a offert » → passif."},
  {t:"ger", q:"I enjoy ___ with my colleagues.", c:["to work","working","work","to working"], a:1, e:"enjoy + ing."},
  {t:"ger", q:"I look forward to ___ from you.", c:["hear","hearing","heard","be hearing"], a:1, e:"look forward TO + ing (to = préposition)."},
  {t:"ger", q:"He decided ___ a new job.", c:["looking for","to look for","look for","for looking"], a:1, e:"decide + to + infinitif."},
  {t:"ger", q:"She stopped ___ two years ago.", c:["to smoke","smoking","smoke","smoked"], a:1, e:"stop + ing = arrêter de faire."},
  {t:"ger", q:"Thank you for ___ so quickly.", c:["reply","to reply","replying","replied"], a:2, e:"Préposition (for) + ing."},
  {t:"cmp", q:"This hotel is ___ than the other one.", c:["more cheap","cheaper","cheapest","more cheaper"], a:1, e:"Adjectif court → -er + than."},
  {t:"cmp", q:"It's the ___ movie I have ever seen.", c:["most boring","more boring","boringest","most bored"], a:0, e:"Adjectif long → the most + adjectif."},
  {t:"cmp", q:"The traffic is ___ than usual.", c:["badder","worse","more bad","worst"], a:1, e:"bad → worse."},
  {t:"cmp", q:"This task is ___ important as the other.", c:["so","as","more","much"], a:1, e:"as... as = aussi... que."},
  {t:"q", q:"You're coming tonight, ___?", c:["isn't it","aren't you","don't you","are you"], a:1, e:"Tag : reprend l'auxiliaire (are) en négatif."},
  {t:"q", q:"___ broke the window?", c:["Who did","Who","Whom","Who does"], a:1, e:"Who sujet → pas d'auxiliaire."},
  {t:"q", q:"I don't know ___ here.", c:["nobody","anyone","no one","somebody"], a:1, e:"Pas de double négation → anyone."},
  {t:"q", q:"___ money do you need?", c:["How many","How much","How long","How often"], a:1, e:"money = indénombrable → how much."}
];

// ===== Exercices supplémentaires =====
GRAMMAR_QUIZ.push(
  {t:"ps", q:"Water ___ at 100 degrees Celsius.", c:["boil","boils","is boiling","boiled"], a:1, e:"Vérité générale → présent simple (+S)."},
  {t:"ps", q:"My sister ___ in a bank downtown.", c:["work","working","works","is work"], a:2, e:"3e personne du singulier → workS."},
  {t:"ps", q:"How often ___ to the gym?", c:["you go","do you go","are you going","does you go"], a:1, e:"Question d'habitude → do you go."},
  {t:"ps", q:"He ___ coffee; he prefers tea.", c:["don't drink","doesn't drinks","doesn't drink","not drink"], a:2, e:"doesn't + verbe SANS s."},
  {t:"ps", q:"The bus ___ at 8:15 every morning.", c:["leave","leaves","is leaving","left"], a:1, e:"Horaire régulier → présent simple."},
  {t:"ps", q:"She always ___ her emails before lunch.", c:["checks","check","is checking","checked"], a:0, e:"always + présent simple."},
  {t:"pc", q:"Look! It ___.", c:["snows","is snowing","snowed","snow"], a:1, e:"Action visible en cours → présent continu."},
  {t:"pc", q:"They ___ a new branch this month.", c:["open","opens","are opening","opened"], a:2, e:"Projet en cours → présent continu."},
  {t:"pc", q:"Why ___ at me like that?", c:["do you look","are you looking","you look","did you looking"], a:1, e:"En ce moment → are you + ing."},
  {t:"pc", q:"I can't talk now, I ___.", c:["drive","drove","drives","am driving"], a:3, e:"Action en cours → am driving."},
  {t:"pc", q:"She ___ for the TOEIC these days.", c:["is studying","studies","study","studied"], a:0, e:"these days = période en cours → continu."},
  {t:"pc", q:"We ___ dinner with clients tonight — it's all planned.", c:["have","are having","had","has"], a:1, e:"Futur déjà organisé → présent continu."},
  {t:"pc", q:"I ___ this word — what does it mean?", c:["am not knowing","don't know","not know","doesn't know"], a:1, e:"know = verbe d'état, jamais en -ing."},
  {t:"past", q:"They ___ the office at 6 p.m. yesterday.", c:["leaved","have left","left","leave"], a:2, e:"leave → left (irrégulier)."},
  {t:"past", q:"I ___ him at a conference two years ago.", c:["met","meet","have met","was meeting"], a:0, e:"ago → prétérit ; meet → met."},
  {t:"past", q:"She ___ the report last night.", c:["writed","wrote","has written","writes"], a:1, e:"write → wrote."},
  {t:"past", q:"When ___ you start your new job?", c:["have","were","do","did"], a:3, e:"Question au passé → did + infinitif."},
  {t:"past", q:"We ___ out because it was raining.", c:["didn't go","didn't went","don't go","haven't gone"], a:0, e:"didn't + infinitif (jamais didn't went)."},
  {t:"past", q:"He ___ a lot of money on his car last year.", c:["spends","spended","has spent","spent"], a:3, e:"spend → spent."},
  {t:"pastc", q:"At 9 p.m. last night, I ___ a movie.", c:["watched","was watching","am watching","watch"], a:1, e:"Action en cours à un moment passé précis → was + ing."},
  {t:"pastc", q:"They ___ football when it started to rain.", c:["played","play","were playing","are playing"], a:2, e:"Action longue interrompue → were playing."},
  {t:"pastc", q:"She ___ when the phone rang.", c:["was sleeping","slept","sleeps","is sleeping"], a:0, e:"Le téléphone interrompt le sommeil en cours."},
  {t:"pastc", q:"What ___ when I called you?", c:["did you do","were you doing","are you doing","you were doing"], a:1, e:"Action en cours au moment de l'appel."},
  {t:"pastc", q:"The sun ___ when we left the hotel.", c:["shone","shines","was shining","is shining"], a:2, e:"Décor/arrière-plan → prétérit continu."},
  {t:"pastc", q:"While he ___, I was answering emails.", c:["was cooking","cooked","cooks","is cooking"], a:0, e:"while + deux actions simultanées."},
  {t:"pp", q:"I ___ my keys — I can't get into the office!", c:["lost","have lost","lose","had lost"], a:1, e:"Conséquence présente → present perfect."},
  {t:"pp", q:"She ___ in three different countries.", c:["has worked","worked","works","is working"], a:0, e:"Bilan d'expérience, sans date → present perfect."},
  {t:"pp", q:"We ___ the new software yet.", c:["didn't test","don't test","haven't tested","hadn't tested"], a:2, e:"yet → present perfect à la forme négative."},
  {t:"pp", q:"___ you ever ___ to Japan?", c:["Did / go","Have / been","Have / went","Are / been"], a:1, e:"ever + expérience → Have you ever been."},
  {t:"pp", q:"They have ___ signed the contract — five minutes ago!", c:["yet","just","still","never"], a:1, e:"have just + pp = venir de."},
  {t:"pp", q:"He has worked here ___ he was 25.", c:["for","during","since","from"], a:2, e:"since + point de départ."},
  {t:"ppc", q:"I ___ for you for an hour!", c:["wait","am waiting","have been waiting","waited"], a:2, e:"Durée jusqu'à maintenant → have been + ing."},
  {t:"ppc", q:"She ___ English for six months.", c:["has been learning","learns","is learning","learned"], a:0, e:"for + action toujours en cours."},
  {t:"ppc", q:"How long ___ it been raining?", c:["is","does","has","was"], a:2, e:"How long has it been + ing."},
  {t:"ppc", q:"He's exhausted because he ___ all day.", c:["works","has been working","worked","is working"], a:1, e:"Trace visible (fatigue) → perfect continu."},
  {t:"ppc", q:"We ___ about moving abroad for a while.", c:["think","thought","are thinking","have been thinking"], a:3, e:"for a while + toujours d'actualité."},
  {t:"pperf", q:"By the time we arrived, the film ___.", c:["started","has started","had started","was starting"], a:2, e:"by the time + antériorité → past perfect."},
  {t:"pperf", q:"She had never ___ sushi before that trip.", c:["ate","eaten","eat","eating"], a:1, e:"had + participe passé : eat → eaten."},
  {t:"pperf", q:"I realized I ___ my wallet at home.", c:["had left","left","have left","leave"], a:0, e:"L'oubli précède la prise de conscience."},
  {t:"pperf", q:"After they ___ the report, they sent it to the director.", c:["have finished","finish","had finished","finishing"], a:2, e:"after + première action → past perfect."},
  {t:"pperf", q:"He couldn't board the plane because he ___ his passport.", c:["forgot","had forgotten","has forgotten","forgets"], a:1, e:"Cause antérieure → had forgotten."},
  {t:"fut", q:"I promise I ___ anyone your secret.", c:["don't tell","won't tell","am not telling","didn't tell"], a:1, e:"Promesse → will/won't."},
  {t:"fut", q:"We ___ a meeting tomorrow at 10 — it's in everyone's calendar.", c:["will have","have","are having","had"], a:2, e:"Rendez-vous fixé → présent continu."},
  {t:"fut", q:"The train ___ at 9:40, don't be late.", c:["leaves","will leave","is leaving","left"], a:0, e:"Horaire officiel → présent simple."},
  {t:"fut", q:"I think prices ___ next year.", c:["rise","are rising","will rise","rose"], a:2, e:"I think + prédiction → will."},
  {t:"fut", q:"She ___ medicine after high school — it's decided.", c:["will study","is going to study","studies","studied"], a:1, e:"Intention arrêtée → going to."},
  {t:"fut", q:"Call me when you ___ home.", c:["will get","are getting","got","get"], a:3, e:"when (sens futur) + présent simple."},
  {t:"cond", q:"If you press this button, the machine ___.", c:["stops","will stopped","would stop","stopped"], a:0, e:"Type 0 : if + présent, présent."},
  {t:"cond", q:"If she ___ harder, she would get the promotion.", c:["works","worked","will work","would work"], a:1, e:"Type 2 : if + prétérit, would."},
  {t:"cond", q:"If I ___ you, I would accept the offer.", c:["am","was","were","would be"], a:2, e:"If I were you (forme correcte)."},
  {t:"cond", q:"We will meet the deadline if we ___.", c:["hurried","will hurry","hurry","would hurry"], a:2, e:"Jamais will dans la partie if."},
  {t:"cond", q:"If they had left earlier, they ___ the train.", c:["would catch","caught","would have caught","will catch"], a:2, e:"Type 3 : would have + participe passé."},
  {t:"cond", q:"What ___ if you won the lottery?", c:["will you do","would you do","do you do","did you do"], a:1, e:"won (prétérit) → type 2 → would."},
  {t:"mod", q:"You ___ be tired after such a long flight.", c:["must","should to","can to","may to"], a:0, e:"must = déduction logique (tu DOIS être fatigué)."},
  {t:"mod", q:"___ I open the window? It's hot in here.", c:["Must to","May","Would to","Do"], a:1, e:"May I...? = permission polie."},
  {t:"mod", q:"We ___ finish this today — the deadline is tomorrow.", c:["could","may","have to","don't have to"], a:2, e:"Obligation externe → have to."},
  {t:"mod", q:"She ___ speak four languages fluently.", c:["cans","can to","could to","can"], a:3, e:"can + infinitif sans to, pas de S."},
  {t:"mod", q:"You ___ park here — it's a no-parking zone.", c:["don't have to","mustn't","shouldn't have","may"], a:1, e:"Interdiction → mustn't."},
  {t:"mod", q:"He ___ come to the party — he's not sure yet.", c:["must","can't","might","should"], a:2, e:"Possibilité incertaine → might."},
  {t:"pass", q:"The reports ___ every Monday morning.", c:["print","are printed","are printing","printed"], a:1, e:"Passif présent : are + participe passé."},
  {t:"pass", q:"The new bridge ___ next year.", c:["will complete","completes","will be completed","is completing"], a:2, e:"Passif futur : will be + pp."},
  {t:"pass", q:"The package ___ yesterday afternoon.", c:["was delivered","delivered","is delivered","has delivered"], a:0, e:"Passif passé : was + pp."},
  {t:"pass", q:"Spanish ___ in most of South America.", c:["speaks","is speaking","spoke","is spoken"], a:3, e:"La langue EST parlée → passif."},
  {t:"pass", q:"The issue ___ by our technical team right now.", c:["is handling","is being handled","handles","handled"], a:1, e:"Passif continu : is being + pp."},
  {t:"ger", q:"She's good at ___ complex problems.", c:["solve","to solve","solving","solved"], a:2, e:"Préposition (at) + ing."},
  {t:"ger", q:"We considered ___ to a bigger office.", c:["moving","to move","move","moved"], a:0, e:"consider + ing."},
  {t:"ger", q:"He refused ___ the new terms.", c:["accepting","to accept","accept","accepted"], a:1, e:"refuse + to + infinitif."},
  {t:"ger", q:"I don't mind ___ late tonight.", c:["to work","work","worked","working"], a:3, e:"mind + ing."},
  {t:"ger", q:"They agreed ___ the price by 10%.", c:["lowering","lower","to lower","lowered"], a:2, e:"agree + to + infinitif."},
  {t:"ger", q:"Before ___ the office, please turn off the lights.", c:["leaving","to leave","leave","left"], a:0, e:"Préposition (before) + ing."},
  {t:"cmp", q:"This is ___ hotel in town.", c:["the more expensive","the most expensive","most expensive","expensiver"], a:1, e:"Superlatif d'adjectif long : the most + adj."},
  {t:"cmp", q:"Sales were ___ this year than last year.", c:["more high","highest","higher","more higher"], a:2, e:"Adjectif court : higher than."},
  {t:"cmp", q:"He works ___ than anyone else on the team.", c:["harder","more hard","hardest","more harder"], a:0, e:"hard → harder."},
  {t:"cmp", q:"The results are getting ___.", c:["gooder and gooder","better and better","more and more good","best and best"], a:1, e:"good → better ; « de mieux en mieux » = better and better."},
  {t:"cmp", q:"My new office is ___ than the old one.", c:["much more big","more bigger","very bigger","much bigger"], a:3, e:"much + comparatif = beaucoup plus."},
  {t:"q", q:"___ does the meeting start?", c:["What hour","How time","What time","Which time"], a:2, e:"« À quelle heure » = What time."},
  {t:"q", q:"He didn't say ___, did he?", c:["nothing","anything","something","nowhere"], a:1, e:"Phrase négative → anything (pas de double négation)."},
  {t:"q", q:"___ far is the station from here?", c:["What","How","Which","Where"], a:1, e:"How far = à quelle distance."},
  {t:"q", q:"She rarely travels abroad, ___?", c:["doesn't she","isn't she","does she","is she"], a:2, e:"rarely = sens négatif → tag positif : does she."},
  {t:"q", q:"___ of these two options do you prefer?", c:["What","Who","Whose","Which"], a:3, e:"Choix limité entre deux → Which."}
);

// ===== 50 exercices supplémentaires PRÉSENT SIMPLE =====
// Ciblage exhaustif : affirmative, négative, questions, 3e personne, orthographe, verbes irréguliers, adverbes, etc.
GRAMMAR_QUIZ.push(
  // Affirmative - base
  {t:"ps", q:"I ___ to work by bus.", c:["go","goes","going","went"], a:0, e:"I → verbe sans -s."},
  {t:"ps", q:"She ___ in London.", c:["live","lives","living","lived"], a:1, e:"she → verbe + S (live→lives)."},
  {t:"ps", q:"They ___ French and English.", c:["speak","speaks","speaking","spoke"], a:0, e:"They → pas de -s (speak)."},
  {t:"ps", q:"He ___ every morning.", c:["exercise","exercises","exercising","exercised"], a:1, e:"he → verbe + S (exercise→exercises)."},
  {t:"ps", q:"We ___ coffee after lunch.", c:["drink","drinks","drinking","drank"], a:0, e:"We → pas de -s."},
  {t:"ps", q:"My sister ___ as a doctor.", c:["work","works","working","worked"], a:1, e:"My sister (3e pers. sing.) → works."},
  {t:"ps", q:"You ___ very fast.", c:["drive","drives","driving","drove"], a:0, e:"You → pas de -s."},
  {t:"ps", q:"The company ___ in three countries.", c:["operate","operates","operating","operated"], a:1, e:"The company (it) → operates."},
  {t:"ps", q:"I ___ on Mondays and Fridays.", c:["work","works","working","worked"], a:0, e:"I → work (pas de S)."},
  {t:"ps", q:"This school ___ 500 students.", c:["have","has","having","had"], a:1, e:"This school (it) → has (have→has)."},
  
  // Orthographe : -y → -ies
  {t:"ps", q:"He ___ very carefully.", c:["study","studies","studying","studied"], a:1, e:"study (y→ies) → he studies."},
  {t:"ps", q:"She ___ when she's sad.", c:["cry","cries","crying","cried"], a:1, e:"cry (y→ies) → she cries."},
  {t:"ps", q:"He ___ at the beach.", c:["play","plays","playing","played"], a:1, e:"play (vowel + y) → he plays (pas de ies)."},
  {t:"ps", q:"The baby ___ every night.", c:["cry","cries","crying","cried"], a:1, e:"cry → cries."},
  {t:"ps", q:"She ___ the piano.", c:["play","plays","playing","played"], a:1, e:"play (vowel before y) → plays."},
  
  // Orthographe : -s, -x, -z, -sh, -ch → ajouter -es
  {t:"ps", q:"He ___ his teeth twice a day.", c:["brush","brushes","brushing","brushed"], a:1, e:"brush (-sh) → brushes."},
  {t:"ps", q:"She ___ a watch from her bag.", c:["pass","passes","passing","passed"], a:1, e:"pass (-ss) → passes."},
  {t:"ps", q:"He ___ the puzzle quickly.", c:["fix","fixes","fixing","fixed"], a:1, e:"fix (-x) → fixes."},
  {t:"ps", q:"She always ___ the glass carefully.", c:["catch","catches","catching","caught"], a:1, e:"catch (-ch) → catches."},
  {t:"ps", q:"The school ___ at 8 a.m.", c:["start","starts","starting","started"], a:1, e:"regular verb → starts."},
  
  // Négatif avec don't
  {t:"ps", q:"I ___ like spicy food.", c:["do","don't","doesn't","didn't"], a:1, e:"I + don't + like."},
  {t:"ps", q:"You ___ smoke in this building.", c:["do","don't","doesn't","didn't"], a:1, e:"You + don't + smoke."},
  {t:"ps", q:"We ___ play tennis on Saturdays.", c:["do","don't","doesn't","didn't"], a:1, e:"We + don't + play."},
  {t:"ps", q:"They ___ understand Spanish.", c:["do","don't","doesn't","didn't"], a:1, e:"They + don't + understand."},
  
  // Négatif avec doesn't (SANS -s sur le verbe!)
  {t:"ps", q:"He ___ like coffee.", c:["don't","doesn't","does not like","don't like"], a:1, e:"he + doesn't + like (JAMAIS 'doesn't likes')."},
  {t:"ps", q:"She ___ go to the gym.", c:["don't","doesn't","does not go","don't go"], a:1, e:"she + doesn't + go."},
  {t:"ps", q:"It ___ rain much in summer.", c:["don't","doesn't","does not rain","don't rain"], a:1, e:"It + doesn't + rain."},
  {t:"ps", q:"My boss ___ check emails on weekends.", c:["don't","doesn't","does not check","don't check"], a:1, e:"My boss (he) + doesn't + check."},
  {t:"ps", q:"The store ___ open on Sundays.", c:["don't","doesn't","does not open","don't open"], a:1, e:"The store (it) + doesn't + open."},
  
  // Questions avec DO
  {t:"ps", q:"___ you speak English?", c:["Do","Does","Did","Are"], a:0, e:"Do you + speak (pas 'Does you')."},
  {t:"ps", q:"___ we have time?", c:["Do","Does","Did","Have"], a:0, e:"Do we + have."},
  {t:"ps", q:"___ they like their job?", c:["Do","Does","Did","Are"], a:0, e:"Do they + like."},
  {t:"ps", q:"___ I need a ticket?", c:["Do","Does","Did","Am"], a:0, e:"Do I + need."},
  
  // Questions avec DOES (SANS -s sur le verbe!)
  {t:"ps", q:"___ he work here?", c:["Do","Does","Did","Is"], a:1, e:"Does he + work (pas 'Does he works')."},
  {t:"ps", q:"___ she understand?", c:["Do","Does","Did","Is"], a:1, e:"Does she + understand."},
  {t:"ps", q:"___ it hurt?", c:["Do","Does","Did","Is"], a:1, e:"Does it + hurt."},
  {t:"ps", q:"___ your friend live nearby?", c:["Do","Does","Did","Is"], a:1, e:"Does your friend (he) + live."},
  
  // Adverbes de fréquence (position : AVANT le verbe)
  {t:"ps", q:"I ___ go to the cinema.", c:["usually","go usually","go","am usually going"], a:0, e:"Adverbe + verbe : I usually go (pas 'I go usually')."},
  {t:"ps", q:"He ___ eats breakfast.", c:["never","eats never","eats","is never eating"], a:0, e:"He never eats (pas 'He eats never')."},
  {t:"ps", q:"We ___ visit our grandparents.", c:["often","visit often","visit","are often visiting"], a:0, e:"We often visit."},
  {t:"ps", q:"She ___ forgets her keys.", c:["always","forgets always","forgets","is always forgetting"], a:0, e:"She always forgets."},
  
  // Pièges : vs présent continu
  {t:"ps", q:"I usually ___ at 7 a.m., but today I ___ at 6.", c:["wake up / wake up","wake up / am waking up","am waking up / am waking up","am waking up / wake up"], a:1, e:"usually = habitude → wake up; today = now → am waking up."},
  {t:"ps", q:"He ___ very fast right now.", c:["drives","drive","is driving","are driving"], a:2, e:"right now (moment présent) → is driving (pas drives)."},
  {t:"ps", q:"We ___ every day, but we ___ now.", c:["exercise / exercise","exercise / are exercising","are exercising / exercise","are exercising / are exercising"], a:1, e:"every day = simple; now = continu."},
  
  // Verbes irréguliers en présent simple (be, have, go)
  {t:"ps", q:"I ___ a teacher.", c:["am","is","are","be"], a:0, e:"I am."},
  {t:"ps", q:"She ___ a car.", c:["have","has","is having","are having"], a:1, e:"she has (have→has)."},
  {t:"ps", q:"They ___ to work by train.", c:["go","goes","going","went"], a:0, e:"They go."},
  {t:"ps", q:"He ___ tired.", c:["is","am","are","be"], a:0, e:"He is."},
  {t:"ps", q:"We ___ children.", c:["have","has","are having","do have"], a:0, e:"We have (pas 'has')."},
  
  // Contexte : profession, description, habitude
  {t:"ps", q:"My father ___ an accountant.", c:["is","am","are","be"], a:0, e:"My father is."},
  {t:"ps", q:"The restaurant ___ Italian food.", c:["serve","serves","serving","served"], a:1, e:"The restaurant (it) serves."},
  {t:"ps", q:"I ___ three languages fluently.", c:["speak","speaks","speaking","spoke"], a:0, e:"I speak."},
  {t:"ps", q:"She ___ a degree in engineering.", c:["have","has","having","had"], a:1, e:"She has."},
  {t:"ps", q:"The museum ___ at 10 a.m.", c:["open","opens","opening","opened"], a:1, e:"The museum opens."},
  
  // Mix : négatif + affirmative
  {t:"ps", q:"He ___ English, but he ___ French.", c:["speaks / doesn't speak","doesn't speak / speaks","speak / doesn't speak","doesn't speak / doesn't speak"], a:1, e:"he speaks + he doesn't speak."},
  {t:"ps", q:"I ___ coffee, but I ___ tea.", c:["don't drink / drink","drink / drink","drink / don't drink","don't drink / don't drink"], a:0, e:"I don't drink + I drink."},
  {t:"ps", q:"They ___ in the city; they ___ in the country.", c:["live / don't live","don't live / live","live / live","don't live / don't live"], a:0, e:"They live + they don't live."},

  // ===== PRÉTÉRIT (Past Simple) =====
  {t:"past", q:"She ___ the contract yesterday.", c:["sign","signs","signed","has signed"], a:2, e:"yesterday → prétérit régulier."},
  {t:"past", q:"They ___ to the meeting last week.", c:["go","goes","went","have gone"], a:2, e:"go → went (irrégulier)."},
  {t:"past", q:"Did he ___ the email?", c:["receive","receives","received","receiving"], a:0, e:"Après did → infinitif."},
  {t:"past", q:"We ___ the proposal two days ago.", c:["rejected","have rejected","will reject","reject"], a:0, e:"ago → prétérit."},
  {t:"past", q:"She ___ her keys at the office.", c:["forget","forgot","forgotten","forgets"], a:1, e:"forget → forgot (irrégulier)."},
  {t:"past", q:"He ___ to Paris in 2019.", c:["moves","moved","will move","is moving"], a:1, e:"Date précise → prétérit régulier."},
  {t:"past", q:"I ___ him yesterday, but he ___.", c:["see / doesn't come","saw / didn't come","seen / don't come","see / didn't come"], a:1, e:"Deux actions passées → prétérit."},
  {t:"past", q:"They ___ work at 5 p.m. yesterday.", c:["don't finish","didn't finish","finish","finished"], a:1, e:"yesterday + négatif → didn't + infinitif."},
  {t:"past", q:"___ you attend the conference last month?", c:["Do","Did","Does","Are"], a:1, e:"last month → did (auxiliaire)."},
  {t:"past", q:"She ___ to the project for six months.", c:["contributes","has contributed","contributed","will contribute"], a:1, e:"Durée passée terminée → prétérit."},
  {t:"past", q:"The client ___ when we arrived.", c:["is waiting","has waited","was waiting","waits"], a:2, e:"Action interrompue → was waiting (prétérit continu)."},
  {t:"past", q:"I ___ him for years, but we ___ in touch.", c:["knew / didn't stay","know / don't stay","knew / haven't stayed","know / didn't stay"], a:2, e:"knew (passé) + didn't stay (passé)."},
  {t:"past", q:"What ___? I ___ you.", c:["did you say / don't hear","you said / didn't hear","did you say / didn't hear","you say / don't hear"], a:2, e:"did + infinitif + prétérit."},
  {t:"past", q:"He never ___ his homework when he was young.", c:["does","did","will do","has done"], a:1, e:"Habitude passée terminée → prétérit."},
  {t:"past", q:"When ___ you move to London?", c:["have","did","do","are"], a:1, e:"When + passé → did."},
  {t:"past", q:"She ___ the presentation because she was ill.", c:["doesn't give","didn't give","won't give","hasn't given"], a:1, e:"Raison au passé → prétérit négatif."}
);

// ===== Drill de conjugaison — présent simple (taper soi-même la réponse) =====
// a: réponses acceptées séparées par " / " · e: rappel de la règle
const DRILL_PS = [
  // Affirmative : +S et règles d'orthographe
  {q:"She ___ (study) every evening.", a:"studies", e:"consonne + y → -ies."},
  {q:"He ___ (watch) TV after dinner.", a:"watches", e:"-ch → -es (son /ɪz/)."},
  {q:"My boss ___ (have) two assistants.", a:"has", e:"have → has (irrégulier)."},
  {q:"The train ___ (leave) at 9 a.m.", a:"leaves", e:"3e personne → +s."},
  {q:"She ___ (try) to help everyone.", a:"tries", e:"consonne + y → -ies."},
  {q:"He ___ (go) to the gym on Mondays.", a:"goes", e:"go → goes (-es)."},
  {q:"It ___ (cost) ten dollars.", a:"costs", e:"3e personne → +s."},
  {q:"The technician ___ (fix) computers.", a:"fixes", e:"-x → -es."},
  {q:"She ___ (pass) the office every day.", a:"passes", e:"-ss → -es."},
  {q:"He ___ (play) tennis on weekends.", a:"plays", e:"voyelle + y → -s (pas de -ies !)."},
  {q:"My sister ___ (carry) a laptop everywhere.", a:"carries", e:"consonne + y → -ies."},
  {q:"The store ___ (open) at 10 a.m.", a:"opens", e:"3e personne → +s."},
  {q:"She ___ (teach) English at night.", a:"teaches", e:"-ch → -es."},
  {q:"He ___ (say) hello every morning.", a:"says", e:"says — attention, prononcé /sɛz/."},
  {q:"She ___ (do) yoga on Sundays.", a:"does", e:"do → does /dʌz/."},
  {q:"The baby ___ (cry) at night.", a:"cries", e:"consonne + y → -ies."},
  {q:"He ___ (wash) his car on Saturdays.", a:"washes", e:"-sh → -es."},
  {q:"The company ___ (mix) tradition and innovation.", a:"mixes", e:"-x → -es."},
  // Sans -s : autres personnes
  {q:"They ___ (work) abroad.", a:"work", e:"they → PAS de -s."},
  {q:"We ___ (go) to work by train.", a:"go", e:"we → pas de -s."},
  {q:"I ___ (have) a meeting at noon.", a:"have", e:"I → have (pas has)."},
  {q:"You ___ (speak) very fast.", a:"speak", e:"you → pas de -s."},
  // Négation : don't / doesn't + infinitif
  {q:"He ___ (not / like) coffee.", a:"doesn't like / does not like", e:"he + doesn't + verbe SANS s."},
  {q:"They ___ (not / speak) Spanish.", a:"don't speak / do not speak", e:"they + don't + infinitif."},
  {q:"She ___ (not / work) on Fridays.", a:"doesn't work / does not work", e:"she + doesn't + verbe SANS s."},
  {q:"It ___ (not / rain) much here.", a:"doesn't rain / does not rain", e:"it + doesn't + infinitif."},
  {q:"I ___ (not / understand) this question.", a:"don't understand / do not understand", e:"I + don't + infinitif."},
  {q:"The store ___ (not / open) on Sundays.", a:"doesn't open / does not open", e:"the store (it) + doesn't."},
  // Questions : Do / Does
  {q:"___ he work here? (auxiliaire)", a:"does", e:"he → Does (et verbe sans -s)."},
  {q:"___ they like their job? (auxiliaire)", a:"do", e:"they → Do."},
  {q:"___ your friend live nearby? (auxiliaire)", a:"does", e:"your friend = he/she → Does."},
  {q:"___ I need a ticket? (auxiliaire)", a:"do", e:"I → Do."},
  {q:"___ the museum open on Mondays? (auxiliaire)", a:"does", e:"the museum = it → Does."},
  {q:"___ we have time for lunch? (auxiliaire)", a:"do", e:"we → Do."}
];

// Drill prétérit : production écrite (conjugaison passée)
const DRILL_PAST = [
  // Affirmatives régulières : règles d'orthographe du -ed
  {q:"She ___ (work) late yesterday.", a:"worked", e:"verbe régulier → +ed."},
  {q:"They ___ (study) for the exam.", a:"studied", e:"consonne + y → -ied."},
  {q:"He ___ (stop) the presentation.", a:"stopped", e:"voyelle + consonne simple → double consonne + ed."},
  {q:"The manager ___ (try) a new strategy.", a:"tried", e:"consonne + y → -ied."},
  {q:"She ___ (plan) the event carefully.", a:"planned", e:"voyelle + consonne simple → double + ed."},
  {q:"We ___ (live) in that house for 5 years.", a:"lived", e:"verbe régulier → +ed."},
  {q:"He ___ (play) guitar at the concert.", a:"played", e:"voyelle + y → +ed (pas -ied)."},
  {q:"The client ___ (agree) to the terms.", a:"agreed", e:"verbe régulier → +ed."},
  {q:"She ___ (pass) the test on her first try.", a:"passed", e:"-ss → +ed."},
  {q:"They ___ (fix) the problem quickly.", a:"fixed", e:"-x → +ed."},
  {q:"He ___ (watch) the live stream.", a:"watched", e:"-ch → +ed."},
  {q:"She ___ (hope) to see them soon.", a:"hoped", e:"-e → +d."},
  {q:"They ___ (arrive) at 3 p.m. yesterday.", a:"arrived", e:"verbe régulier → +ed."},
  {q:"He ___ (carry) the boxes upstairs.", a:"carried", e:"consonne + y → -ied."},
  // Affirmatives irrégulières : formes spéciales
  {q:"I ___ (go) to the meeting.", a:"went", e:"go → went (irrégulier)."},
  {q:"She ___ (see) the presentation.", a:"saw", e:"see → saw (irrégulier)."},
  {q:"He ___ (take) notes during the call.", a:"took", e:"take → took (irrégulier)."},
  {q:"They ___ (come) to the office.", a:"came", e:"come → came (irrégulier)."},
  {q:"She ___ (give) a great speech.", a:"gave", e:"give → gave (irrégulier)."},
  {q:"He ___ (buy) new software.", a:"bought", e:"buy → bought (irrégulier)."},
  {q:"We ___ (meet) the CEO last week.", a:"met", e:"meet → met (irrégulier)."},
  {q:"She ___ (send) the email yesterday.", a:"sent", e:"send → sent (irrégulier)."},
  {q:"They ___ (find) the solution.", a:"found", e:"find → found (irrégulier)."},
  {q:"He ___ (say) yes to the proposal.", a:"said", e:"say → said /sɛd/ (irrégulier)."},
  {q:"She ___ (do) excellent work.", a:"did", e:"do → did (irrégulier)."},
  {q:"We ___ (have) a great time together.", a:"had", e:"have → had (irrégulier)."},
  {q:"They ___ (choose) the best candidate.", a:"chose", e:"choose → chose (irrégulier)."},
  {q:"She ___ (write) a detailed report.", a:"wrote", e:"write → wrote (irrégulier)."},
  {q:"He ___ (read) the document.", a:"read", e:"read → read /rɛd/ (irrégulier, même orthographe!)."},
  // Négation : didn't + infinitif (verbe SANS -ed)
  {q:"He ___ (not / attend) the conference.", a:"didn't attend", e:"didn't + verbe SANS -ed."},
  {q:"They ___ (not / understand) the instructions.", a:"didn't understand", e:"didn't + infinitif."},
  {q:"She ___ (not / like) the proposal.", a:"didn't like", e:"didn't + verbe SANS -ed."},
  {q:"We ___ (not / finish) on time.", a:"didn't finish", e:"didn't + infinitif."},
  {q:"I ___ (not / go) to the event.", a:"didn't go", e:"didn't + verbe SANS -ed (jamais didn't went!)."},
  {q:"The store ___ (not / open) yesterday.", a:"didn't open", e:"didn't + infinitif."},
  {q:"He ___ (not / see) the email.", a:"didn't see", e:"didn't + verbe SANS -ed (jamais didn't saw!)."},
  // Questions : Did + sujet + infinitif (SANS -ed)
  {q:"___ she work there? (auxiliaire)", a:"did", e:"Did + sujet + verbe SANS -ed."},
  {q:"___ they come to the meeting? (auxiliaire)", a:"did", e:"Did + sujet + infinitif."},
  {q:"___ he attend the presentation? (auxiliaire)", a:"did", e:"Did + sujet + verbe."},
  {q:"___ you understand the question? (auxiliaire)", a:"did", e:"Did + sujet + infinitif."},
  {q:"___ the client agree? (auxiliaire)", a:"did", e:"Did + sujet + infinitif."},
  {q:"___ they finish the project? (auxiliaire)", a:"did", e:"Did + sujet + verbe (jamais Did they finished!)."}
];
