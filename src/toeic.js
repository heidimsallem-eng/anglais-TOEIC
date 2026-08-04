// Section TOEIC : infos sur l'examen, stratégies, et banque de questions type Part 5
const TOEIC_INFO = {
  intro:"Le TOEIC Listening & Reading dure 2 heures : 200 questions QCM, score de 10 à 990 points. Pas de points négatifs — ne laisse JAMAIS une case vide.",
  parts:[
    {name:"Part 1 — Photographs", n:"6 questions", desc:"Tu regardes une photo et tu choisis la phrase (entendue) qui la décrit le mieux.", tip:"Avant l'audio, décris la photo dans ta tête : qui ? quoi ? où ? Méfie-toi des mots proches phonétiquement (ex. copy/coffee)."},
    {name:"Part 2 — Question-Response", n:"25 questions", desc:"Tu entends une question et 3 réponses ; choisis la bonne.", tip:"Concentre-toi sur le PREMIER mot (Who/Where/When/Why/How). Une réponse qui répète un mot de la question est souvent un piège."},
    {name:"Part 3 — Conversations", n:"39 questions", desc:"Conversations à 2-3 personnes, 3 questions chacune.", tip:"Lis les questions PENDANT les consignes audio. Réponds pendant l'écoute, pas après."},
    {name:"Part 4 — Talks", n:"30 questions", desc:"Monologues (annonces, messages vocaux, pubs), 3 questions chacun.", tip:"Repère le contexte dès les premières secondes : qui parle, à qui, pourquoi."},
    {name:"Part 5 — Incomplete Sentences", n:"30 questions", desc:"Phrases à trou : grammaire et vocabulaire.", tip:"Maximum 20 secondes par question. Regarde AUTOUR du trou : préposition ? temps ? nature du mot (nom/verbe/adjectif/adverbe) ?"},
    {name:"Part 6 — Text Completion", n:"16 questions", desc:"Textes (e-mails, notes) avec 4 trous chacun, dont une phrase entière à insérer.", tip:"Lis tout le texte, le temps des verbes dépend souvent des phrases voisines."},
    {name:"Part 7 — Reading Comprehension", n:"54 questions", desc:"Textes simples, doubles et triples : e-mails, annonces, articles, chats.", tip:"Lis les questions d'abord, puis cherche l'info dans le texte. Gère ton temps : ~55 min pour la Part 7."}
  ],
  strategy:[
    "Reading = 75 minutes pour 100 questions : vise 10 min sur la Part 5, 10 min sur la Part 6, 55 min sur la Part 7.",
    "Ne bloque jamais sur une question : réponds au hasard, marque-la, avance.",
    "En Part 5, 60 % des questions testent la GRAMMAIRE (temps, prépositions, nature des mots) : c'est là que ton entraînement quotidien paye.",
    "Apprends les suffixes : -tion/-ment = nom, -ful/-ive/-able = adjectif, -ly = adverbe. Beaucoup de questions demandent juste la bonne nature de mot.",
    "Le vocabulaire TOEIC tourne autour de : bureau, RH, voyages, achats, restaurants, banque, immobilier, santé — exactement les thèmes de ta liste de mots.",
    "Fais des sessions chronométrées : la gestion du temps est la 1re cause d'échec.",
    "Écoute de l'anglais tous les jours (podcasts, séries en VO sous-titrée anglais) : le Listening est 50 % du score."
  ]
};

// Questions type Part 5 (grammaire + vocabulaire en contexte pro)
const TOEIC_P5 = [
  {q:"The manager asked all employees ___ their reports by Friday.", c:["submit","to submit","submitting","submitted"], a:1, e:"ask someone TO do something."},
  {q:"Ms. Chen has worked for the company ___ 2015.", c:["for","since","during","from"], a:1, e:"since + point de départ."},
  {q:"The new printer is much more ___ than the old one.", c:["reliable","reliably","reliability","rely"], a:0, e:"Après more... than, il faut un ADJECTIF."},
  {q:"Please review the contract ___ before signing it.", c:["careful","carefully","carefulness","care"], a:1, e:"Pour modifier un verbe → ADVERBE en -ly."},
  {q:"The shipment was delayed ___ bad weather conditions.", c:["because","due to","since","as"], a:1, e:"due to + nom ; because + proposition."},
  {q:"All visitors ___ wear a badge at all times.", c:["must","must to","have","should to"], a:0, e:"must + infinitif sans to."},
  {q:"The company's profits have increased ___ 15% this quarter.", c:["by","of","at","on"], a:0, e:"increase BY + pourcentage."},
  {q:"___ the rain, the outdoor event was a great success.", c:["Despite","Although","Because","However"], a:0, e:"despite + nom ; although + proposition."},
  {q:"Employees who work overtime will receive ___ compensation.", c:["addition","additional","additionally","add"], a:1, e:"Devant un nom → ADJECTIF."},
  {q:"We look forward to ___ with you on this project.", c:["work","working","worked","be working"], a:1, e:"look forward to + ing."},
  {q:"The invoice must be paid ___ thirty days of receipt.", c:["within","until","by the time","during"], a:0, e:"within + durée = dans un délai de."},
  {q:"Neither the manager ___ the assistant was available.", c:["or","nor","and","but"], a:1, e:"neither... nor..."},
  {q:"Mr. Lopez will be ___ for training the new staff.", c:["responsible","responsibly","responsibility","respond"], a:0, e:"be responsible FOR = être chargé de."},
  {q:"The meeting has been ___ until next Tuesday.", c:["postponed","canceled off","advanced","expired"], a:0, e:"postpone until = reporter à."},
  {q:"___ you have any questions, please contact our hotline.", c:["Should","Unless","Despite","Whether"], a:0, e:"Should you have... = formule polie pour If you have..."},
  {q:"The hotel offers a wide ___ of services to business travelers.", c:["range","reach","order","spread"], a:0, e:"a wide range of = une large gamme de."},
  {q:"Applicants ___ resumes were received before May 1 will be contacted.", c:["who","whose","which","whom"], a:1, e:"whose = dont (possession)."},
  {q:"The store will issue a full ___ for any defective product.", c:["refund","receipt","purchase","discount"], a:0, e:"refund = remboursement."},
  {q:"Sales figures are expected ___ next quarter.", c:["rising","to rise","rise","risen"], a:1, e:"be expected TO + infinitif."},
  {q:"The training session is ___ for new employees only.", c:["intended","attended","pretended","extended"], a:0, e:"intended for = destiné à."},
  {q:"___ arriving at the airport, please check in at the front desk.", c:["Upon","During","While","Until"], a:0, e:"Upon + ing = dès que / au moment de."},
  {q:"The CEO announced that the merger ___ completed by December.", c:["will","would be","is","has"], a:1, e:"Concordance des temps après announced (passé) → would."},
  {q:"Our prices are very ___ compared to other suppliers.", c:["competitive","competition","compete","competitively"], a:0, e:"Après be → adjectif : competitive."},
  {q:"Ms. Park was promoted ___ regional manager last month.", c:["to","at","in","for"], a:0, e:"be promoted TO + poste."},
  {q:"Please make sure the conference room is ___ before the clients arrive.", c:["availability","available","availably","avail"], a:1, e:"be + adjectif."},
  {q:"The warranty covers repairs ___ two years.", c:["for","since","during","by"], a:0, e:"for + durée."},
  {q:"___ of the two candidates is suitable for the position.", c:["Neither","None","Not","No one"], a:0, e:"Neither of the two = aucun des deux."},
  {q:"The report contains detailed ___ about our marketing strategy.", c:["information","informations","informing","informed"], a:0, e:"information est INDÉNOMBRABLE : jamais de S."},
  {q:"Passengers are advised to arrive two hours ___ departure.", c:["prior to","ago","in front of","previous"], a:0, e:"prior to = avant (formel)."},
  {q:"The new software makes it ___ to track expenses.", c:["easier","easily","more easily","ease"], a:0, e:"make it + adjectif + to..."},
  {q:"___ the manager was on a business trip, the assistant handled the meeting.", c:["While","During","Despite","Moreover"], a:0, e:"While + proposition ; during + nom."},
  {q:"All equipment must be returned in good ___.", c:["condition","conditions","conditioned","conditional"], a:0, e:"in good condition (expression figée)."},
  {q:"The seminar attracted ___ 200 participants.", c:["approximately","approximate","approximation","approximates"], a:0, e:"Devant un chiffre → adverbe."},
  {q:"If the item is out of stock, we will notify you ___.", c:["immediate","immediately","immediacy","more immediate"], a:1, e:"Modifie le verbe notify → adverbe."},
  {q:"Employees may not take vacation ___ prior approval from their supervisor.", c:["without","unless","except","besides"], a:0, e:"without + nom = sans."},
  {q:"The company is seeking candidates with strong ___ skills.", c:["communicate","communication","communicative","communicated"], a:1, e:"Nom composé : communication skills."},
  {q:"Orders placed before noon ___ the same day.", c:["ship","are shipped","shipping","have shipped"], a:1, e:"Les commandes SONT expédiées → passif."},
  {q:"Dr. Reed's flight was canceled, ___ she missed the conference.", c:["so","because","although","despite"], a:0, e:"Cause → conséquence : so."},
  {q:"Please keep your receipt ___ you need to return the item.", c:["in case","so that","even if","whereas"], a:0, e:"in case = au cas où."},
  {q:"The board approved the budget ___ some members had concerns.", c:["even though","despite","because of","due to"], a:0, e:"even though + proposition = bien que."},
  {q:"Ticket holders are entitled ___ a 10% discount at the gift shop.", c:["to","for","with","at"], a:0, e:"be entitled TO = avoir droit à."},
  {q:"The factory has been operating ___ full capacity since March.", c:["at","in","on","by"], a:0, e:"at full capacity."},
  {q:"___ completing the form, submit it to the HR department.", c:["After","Afterwards","Later","Then"], a:0, e:"After + ing."},
  {q:"The results of the survey were ___ different from what we expected.", c:["significant","significantly","significance","signify"], a:1, e:"Modifie un adjectif (different) → adverbe."},
  {q:"Anyone ___ in attending the workshop should register by Friday.", c:["interested","interesting","interests","interest"], a:0, e:"interested = qui est intéressé ; interesting = qui intéresse."},
  {q:"The elevator will be out of service ___ further notice.", c:["until","since","by","for"], a:0, e:"until further notice = jusqu'à nouvel ordre."},
  {q:"We apologize for any inconvenience this ___ cause.", c:["may","should","would to","must to"], a:0, e:"may cause = pourrait causer (formule classique)."},
  {q:"Our customer service team is available 24 hours ___ day.", c:["a","the","per a","every"], a:0, e:"24 hours a day."},
  {q:"The contract will expire at the end of the year unless it ___ renewed.", c:["is","will be","would be","has"], a:0, e:"Après unless → présent."},
  {q:"Mr. Tanaka speaks ___ English and Japanese fluently.", c:["both","either","neither","not only"], a:0, e:"both A and B."},
  {q:"The project deadline ___ been extended to next month.", c:["has","was","had","will"], a:0, e:"has been extended = present perfect passif."},
  {q:"We will proceed with the plan ___ all stakeholders approve.", c:["as long as","unless","if","providing"], a:0, e:"as long as = à condition que."},
  {q:"Each team member is responsible ___ meeting their individual targets.", c:["for","to","with","about"], a:0, e:"responsible FOR."},
  {q:"The report should be filed ___ the end of the business day.", c:["by","until","during","before"], a:0, e:"by = au plus tard à."},
  {q:"Ms. Johnson requested that her assistant ___ the preliminary research.", c:["conduct","conducts","conducting","conducted"], a:0, e:"Après 'requested that' → infinitif sans to."},
  {q:"The benefits package includes health insurance, ___, and a 401(k) plan.", c:["dental care","care dental","dental cared","cared dental"], a:0, e:"dental care = soins dentaires (substantif composé)."},
  {q:"This year's budget allocation is ___ to company priorities.", c:["alignment","aligned","aligning","aligns"], a:1, e:"be aligned to = être aligné sur."},
  {q:"Not only did the manager approve the proposal, ___ she committed additional resources.", c:["but also","but she","but also she","however"], a:0, e:"Not only... but also..."},
  {q:"The manufacturing facility operates 24/7 to meet customer ___ on time.", c:["demand","demands","demanding","demanded"], a:1, e:"meet demands = satisfaire la demande (pluriel)."},
  {q:"All employees should avoid ___ confidential information to unauthorized parties.", c:["to disclose","disclosing","disclosure","disclose"], a:1, e:"avoid + ing."},
  {q:"The quality assurance team has ___ the product for defects thoroughly.", c:["inspected","inspect","inspecting","inspection"], a:0, e:"has inspected = present perfect."},
  {q:"The consultant advised us ___ reconsider our current marketing strategy.", c:["to","in","of","with"], a:0, e:"advise someone TO do."},
  {q:"Since opening its first branch, the company has grown ___.", c:["exponential","exponentially","exponential growth","exponentials"], a:1, e:"grown + adverbe (comment)."},
  {q:"All applicants ___ meet the minimum qualifications will be considered for interview.", c:["who","which","what","whose"], a:0, e:"relative pronoun pour une personne."},
  {q:"The logistics team is working ___ to complete the shipment by Friday.", c:["hardly","around the clock","hard time","closely"], a:1, e:"around the clock = 24h/24."}
];

// ===== Exercices type annales (questions originales au format exact de l'examen) =====
// Part 2 : on lit le script audio (à l'examen c'est à l'oreille) — 3 choix
const TOEIC_P2 = [
  {q:"🎧 « Where is the marketing meeting being held? »", c:["In the large conference room.","At 2:30 this afternoon.","Yes, I'll be there."], a:0, e:"Where → un LIEU. « At 2:30 » répond à When ; « Yes, I'll be there » répond à une question fermée."},
  {q:"🎧 « When does the train to Boston leave? »", c:["From platform 6.","In about twenty minutes.","It's a fast train."], a:1, e:"When → un MOMENT. « From platform 6 » répond à Where."},
  {q:"🎧 « Who's preparing the sales report? »", c:["By Friday afternoon.","It was very detailed.","Ms. Alvarez is handling it."], a:2, e:"Who → une PERSONNE."},
  {q:"🎧 « Why was the flight delayed? »", c:["Because of the storm.","At gate 12.","For two hours."], a:0, e:"Why → une CAUSE (because...)."},
  {q:"🎧 « How many people are coming to the workshop? »", c:["It starts at nine.","About thirty, I think.","In the training room."], a:1, e:"How many → un NOMBRE."},
  {q:"🎧 « Would you like some coffee before the meeting? »", c:["No, thanks. I just had some.","It's on the second floor.","Twice a day."], a:0, e:"Une offre polie → on accepte ou on refuse poliment."},
  {q:"🎧 « The printer is out of order again. »", c:["Three copies, please.","I'll call the technician.","No, it's out of stock."], a:1, e:"Une remarque/problème → la bonne réponse est une réaction utile. Piège : out of order / out of stock."},
  {q:"🎧 « Could you send me the invoice by email? »", c:["Sure, I'll do it right away.","No, he's my voice teacher.","Yes, the mail arrived."], a:0, e:"Une demande polie (Could you...?) → accepter/refuser. « voice teacher » joue sur invoice/voice."},
  {q:"🎧 « Haven't you finished the report yet? »", c:["Almost — I just need one more hour.","Yes, it was reported.","At the front desk."], a:0, e:"Question négative = simple demande d'info. Piège : « it was reported » répète report."},
  {q:"🎧 « Where can I find the nearest pharmacy? »", c:["Every day until 9 p.m.","There's one just around the corner.","About ten dollars."], a:1, e:"Where → un lieu."},
  {q:"🎧 « Should we take a taxi or the subway? »", c:["Yes, we should.","The subway will be faster at this hour.","No, I took it yesterday."], a:1, e:"Question avec OR → on choisit l'une des deux options, jamais Yes/No !"},
  {q:"🎧 « Whose laptop is this on the table? »", c:["It's brand new.","I think it belongs to Karen.","On the desk."], a:1, e:"Whose → une possession (it belongs to...)."}
];

// Part 3 : conversations (script affiché ; à l'examen c'est audio) — 4 choix
const TOEIC_P3 = [
  {p:"MAN: Hi Sarah, I'm calling about the staff training on Thursday. The trainer just told me she's stuck in Chicago because her flight was canceled.\nWOMAN: Oh no. Should we move the training to next week, then?\nMAN: That's what I was thinking. Could you email everyone about the change? I'll book the conference room for Tuesday.\nWOMAN: Sure, I'll send the message right after lunch.",
   qs:[
     {q:"What is the main topic of the conversation?", c:["A canceled flight","A schedule change for a training","A new trainer being hired","A problem with a conference room"], a:1, e:"Ils reportent la formation. Le vol annulé n'est que la cause, pas le sujet."},
     {q:"What does the man ask the woman to do?", c:["Book a conference room","Call the trainer","Notify the staff by email","Pick him up at the airport"], a:2, e:"« Could you email everyone about the change? »"},
     {q:"What will the woman probably do after lunch?", c:["Send an email","Have a meeting","Take a flight","Attend the training"], a:0, e:"« I'll send the message right after lunch. »"}
   ]},
  {p:"WOMAN: Excuse me, I bought this coffee machine here last week, but it stopped working after two days.\nMAN: I'm sorry to hear that. Do you have your receipt with you?\nWOMAN: Yes, here it is. I'd prefer a refund rather than a replacement, if possible.\nMAN: No problem. Since it's within thirty days, I can process that right away.",
   qs:[
     {q:"Where does the conversation most likely take place?", c:["In a café","In an electronics store","In a bank","In a repair shop"], a:1, e:"Achat d'une machine à café + remboursement → magasin."},
     {q:"What does the man ask for?", c:["A credit card","The receipt","The warranty card","An ID document"], a:1, e:"« Do you have your receipt with you? »"},
     {q:"What does the woman want?", c:["A replacement machine","A discount on her next purchase","Her money back","A free repair"], a:2, e:"« I'd prefer a refund » = être remboursée."}
   ]},
  {p:"MAN: Have you seen the figures for last quarter? Online sales went up by almost 20 percent.\nWOMAN: That's great news. It must be thanks to the new mobile app we launched in April.\nMAN: Probably. The board wants us to present the results at Friday's meeting.\nWOMAN: Alright, I'll prepare some charts tomorrow morning.",
   qs:[
     {q:"What are the speakers mainly discussing?", c:["A new mobile app","Quarterly sales results","A board election","A marketing budget"], a:1, e:"Le sujet central : les chiffres du trimestre."},
     {q:"According to the woman, what explains the increase?", c:["A new store opening","Lower prices","A recently launched app","A television campaign"], a:2, e:"« thanks to the new mobile app we launched in April »"},
     {q:"What will the woman do tomorrow morning?", c:["Meet the board","Prepare charts","Launch an app","Call a client"], a:1, e:"« I'll prepare some charts tomorrow morning. »"}
   ]}
];

// Part 4 : annonces / monologues (script affiché) — 4 choix
const TOEIC_P4 = [
  {p:"📢 « Attention all passengers on flight TA-482 to Denver. Due to a mechanical issue, boarding will now begin at 3:45 instead of 3:10, from gate 22 instead of gate 17. We apologize for the inconvenience. Passengers with connecting flights should see an agent at the service desk for assistance. »",
   qs:[
     {q:"Where would you most likely hear this announcement?", c:["At a train station","At an airport","On a bus","In a hotel"], a:1, e:"flight, boarding, gate → aéroport."},
     {q:"What is the cause of the change?", c:["Bad weather","A mechanical problem","A security alert","A staffing shortage"], a:1, e:"« Due to a mechanical issue »."},
     {q:"What should passengers with connections do?", c:["Wait at gate 17","Take a later flight","Go to the service desk","Call the airline"], a:2, e:"« see an agent at the service desk »."}
   ]},
  {p:"📢 « Thank you for calling Brightway Dental Clinic. Our office is currently closed. Our regular hours are Monday through Friday, 8 a.m. to 6 p.m., and Saturday mornings until noon. If you need to cancel or reschedule an appointment, please press one and leave a message with your name and phone number. For dental emergencies, please call our after-hours line at 555-0192. »",
   qs:[
     {q:"What kind of business recorded this message?", c:["A pharmacy","A dental clinic","A hospital","An insurance company"], a:1, e:"« Brightway Dental Clinic »."},
     {q:"When is the office open on Saturdays?", c:["All day","Until noon","From noon","It is closed"], a:1, e:"« Saturday mornings until noon »."},
     {q:"Why would a caller press one?", c:["To speak to a dentist","To hear the address","To change an appointment","To reach the emergency line"], a:2, e:"« to cancel or reschedule an appointment, please press one »."}
   ]}
];

// Part 6 : textes à trous (4 questions par texte)
const TOEIC_P6 = [
  {p:"To: All staff\nFrom: Facilities Department\nSubject: Parking lot maintenance\n\nPlease be advised that the west parking lot will be closed on Monday, June 5, ___(1)___ resurfacing work. Employees who normally park there ___(2)___ to use the north lot instead. The work is expected to take one day. ___(3)___, the lot may remain closed on Tuesday if the weather is bad. ___(4)___",
   qs:[
     {q:"(1)", c:["because","due to","despite","instead"], a:1, e:"due to + nom (resurfacing work)."},
     {q:"(2)", c:["are encouraged","encouraging","encourage","encouraged"], a:0, e:"Passif : les employés SONT encouragés à..."},
     {q:"(3)", c:["Therefore","Similarly","However","In addition"], a:2, e:"Contraste : le travail dure un jour, MAIS ça peut déborder → However."},
     {q:"(4) Choisis la phrase à insérer :", c:["We apologize for any inconvenience this may cause.","The cafeteria menu will change next week.","Parking fees will double this summer.","The meeting has been moved to Room 4."], a:0, e:"La phrase de clôture logique d'une annonce de travaux."}
   ]},
  {p:"Dear Mr. Okafor,\n\nThank you for your order of May 12. Unfortunately, the desk lamp you requested is temporarily ___(1)___ of stock. We expect to receive a new shipment ___(2)___ ten days. If you would rather not wait, we would be happy to offer you a ___(3)___ model at the same price. ___(4)___\n\nSincerely,\nCustomer Service",
   qs:[
     {q:"(1)", c:["off","out","away","down"], a:1, e:"out of stock = en rupture de stock."},
     {q:"(2)", c:["since","within","until","by the time"], a:1, e:"within ten days = d'ici dix jours."},
     {q:"(3)", c:["similar","similarly","similarity","same"], a:0, e:"Devant un nom (model) → adjectif : similar."},
     {q:"(4) Choisis la phrase à insérer :", c:["Your lamp was delivered yesterday.","Please let us know which option you prefer.","We no longer sell lamps.","The invoice is attached to this letter."], a:1, e:"Après avoir proposé deux options → on demande au client de choisir."}
   ]}
];

// Part 7 : compréhension écrite
const TOEIC_P7 = [
  {p:"📄 NOTICE — Greenfield Public Library\n\nStarting September 1, the library will extend its opening hours. We will now be open until 9 p.m. on weekdays and until 5 p.m. on Saturdays. Sunday hours remain unchanged (1 p.m. – 5 p.m.).\n\nPlease note that the study rooms on the second floor must be reserved in advance, either online or at the front desk. Reservations are free of charge for library members and limited to two hours per day.",
   qs:[
     {q:"What is the purpose of the notice?", c:["To announce new opening hours","To advertise a book sale","To recruit volunteers","To announce the library's closure"], a:0, e:"« the library will extend its opening hours »."},
     {q:"What is indicated about the study rooms?", c:["They are on the ground floor.","They must be booked ahead of time.","They cost two dollars per hour.","They are closed on Sundays."], a:1, e:"« must be reserved in advance »."},
     {q:"What stays the same after September 1?", c:["Weekday hours","Saturday hours","Sunday hours","Reservation rules"], a:2, e:"« Sunday hours remain unchanged »."}
   ]},
  {p:"✉️ From: Laura Kim <l.kim@nexatech.com>\nTo: All employees\nSubject: Office move — action required\nDate: March 3\n\nAs you know, we are moving to our new headquarters on Riverside Avenue on March 20. Please pack your personal belongings in the boxes provided by Friday, March 17. Boxes should be labeled with your name and your new office number, which you can find on the seating plan attached to this email.\n\nIT staff will disconnect and move all computers over the weekend, so no equipment needs to be packed. If you have any questions, please contact the move coordinator, Daniel Reyes, at extension 4142.",
   qs:[
     {q:"Why was this email sent?", c:["To announce a new hire","To give instructions about an office move","To invite employees to a party","To report an IT problem"], a:1, e:"Objet : « Office move — action required »."},
     {q:"By when should employees pack their belongings?", c:["March 3","March 17","March 20","The weekend"], a:1, e:"« by Friday, March 17 »."},
     {q:"What should employees write on their boxes?", c:["Their department only","Their name and new office number","Their phone extension","Nothing — IT will label them"], a:1, e:"« labeled with your name and your new office number »."},
     {q:"What is suggested about the computers?", c:["Employees must pack them.","They will be replaced.","IT staff will handle them.","They stay at the old office."], a:2, e:"« IT staff will disconnect and move all computers »."}
   ]},
  {p:"💬 CHAT — Monday 9:12 a.m.\n\nMarco (9:12): Hi Priya, are you coming to the client presentation at 10?\nPriya (9:13): I'm stuck in traffic — there's been an accident on the highway. I'll be there in 30 minutes at best.\nMarco (9:14): OK. Should I start without you?\nPriya (9:15): Yes, go ahead with the budget section. I'll take over the design part when I arrive.\nMarco (9:15): Got it. Drive safely!",
   qs:[
     {q:"Why is Priya late?", c:["She missed her train.","Her car broke down.","There was an accident on the highway.","She forgot the meeting."], a:2, e:"« there's been an accident on the highway »."},
     {q:"At 9:14, what does Marco ask?", c:["Whether he should begin the presentation alone","Whether the meeting is canceled","Whether Priya has the budget file","Which highway Priya is on"], a:0, e:"« Should I start without you? »."},
     {q:"What will Priya present?", c:["The budget section","The design part","The client list","The schedule"], a:1, e:"« I'll take over the design part »."}
   ]}
];

// Aplatit conversations/textes en questions individuelles portant leur passage
function flattenPassages(sets){
  const out = [];
  sets.forEach(set => set.qs.forEach(q => out.push({p:set.p, q:q.q, c:q.c, a:q.a, e:q.e})));
  return out;
}

// ===== Exercices supplémentaires au format des exemples officiels =====
// Part 3 avec « graphic » (tableau à croiser avec le dialogue), comme au vrai examen
TOEIC_P3.push(
  {p:"WOMAN: We need to book a meeting room for Thursday's client presentation. Can you check the options?\nMAN: Sure. The Rose Room is the cheapest, but it only seats eight people.\nWOMAN: We'll be twelve, and we definitely need a projector.\nMAN: Then let's take the smallest room that fits everyone and has one. I'll book it now.\n\n📊 ROOM LIST:\nRose Room — 8 seats — no projector — $40\nMaple Room — 10 seats — projector — $55\nCedar Room — 14 seats — projector — $70\nGrand Hall — 40 seats — projector — $150",
   qs:[
     {q:"What are the speakers preparing for?", c:["A staff party","A client presentation","A job interview","A product launch"], a:1, e:"« Thursday's client presentation »."},
     {q:"What does the woman say they need?", c:["A microphone","Catering","A projector","Extra chairs"], a:2, e:"« we definitely need a projector »."},
     {q:"Look at the graphic. Which room will the man book?", c:["Rose Room","Maple Room","Cedar Room","Grand Hall"], a:2, e:"12 personnes + projecteur → la plus petite qui convient : Cedar (14 places). Typique des questions « Look at the graphic »."}
   ]}
);
// Part 7 : double document (il faut croiser les deux), comme au vrai examen
TOEIC_P7.push(
  {p:"📄 DOCUMENT 1 — E-mail\nFrom: HR Department\nTo: All staff\nSubject: Free English training program\n\nWe are pleased to announce free English classes for all employees, starting the week of October 2. Classes are limited to ten participants each, so please register online by September 25. Note that the Thursday class is reserved for beginners.\n\n📄 DOCUMENT 2 — Schedule\nMonday 12:30 — Business writing (intermediate)\nTuesday 18:00 — Conversation club (all levels)\nThursday 12:30 — General English (beginners)\nFriday 8:00 — TOEIC preparation (advanced)",
   qs:[
     {q:"What is the purpose of the email?", c:["To announce free language classes","To cancel a training program","To recruit English teachers","To change office hours"], a:0},
     {q:"By when should employees register?", c:["October 2","September 25","Thursday","The end of the year"], a:1, e:"« register online by September 25 »."},
     {q:"Which class should a complete beginner choose?", c:["Monday 12:30","Tuesday 18:00","Thursday 12:30","Friday 8:00"], a:2, e:"Il faut CROISER les deux documents : l'e-mail dit que le cours du jeudi est pour débutants."},
     {q:"What is indicated about the classes?", c:["They cost ten dollars.","Places are limited.","They are online only.","They last ten weeks."], a:1, e:"« limited to ten participants each »."}
   ]}
);

// ===== Questions supplémentaires Part 7 =====
TOEIC_P7.push(
  {p:"📋 MEMO\nFrom: Sarah Mitchell, HR Manager\nTo: All department heads\nDate: April 15\nSubject: Performance review deadline\n\nPlease note that all employee performance reviews must be submitted by Friday, April 26. Incomplete reviews will not be accepted. After the deadline, reviews will be locked in the system and cannot be edited. If you have any delays or concerns, inform me immediately.",
   qs:[
     {q:"What is the deadline for submitting reviews?", c:["April 15","April 23","April 26","May 1"], a:2, e:"« by Friday, April 26 »."},
     {q:"What will happen to incomplete reviews?", c:["They will be sent back","They will not be accepted","They will be completed by HR","They will be filed anyway"], a:1, e:"« Incomplete reviews will not be accepted »."},
     {q:"What action should department heads take if there are delays?", c:["Complete reviews manually","Inform HR immediately","Request an extension first","Submit them anyway"], a:1, e:"« inform me immediately »."}
   ]},
  {p:"📸 ADVERTISEMENT — Sunshine Wellness Retreat\nLuxury spa and wellness center now open in downtown!\nOffer your body a well-deserved break. Our expert therapists provide massage, acupuncture, and holistic treatments in a peaceful setting.\n\nSpecial opening prices:\n• 60-minute massage: $75 (regularly $95)\n• Acupuncture session: $50 (regularly $70)\n• Full wellness package (3 hours): $180 (regularly $260)\n\nBook online at www.sunshinewellness.com or call 555-0147. First-time clients receive an additional 15% discount.",
   qs:[
     {q:"What is the main purpose of the advertisement?", c:["To announce new staff","To promote wellness services","To recruit therapists","To advertise a new restaurant"], a:1, e:"« spa and wellness center now open »."},
     {q:"How much does a massage cost with the opening discount?", c:["$50","$75","$95","$260"], a:1, e:"« 60-minute massage: $75 »."},
     {q:"What additional discount do first-time clients receive?", c:["10%","15%","20%","Free treatment"], a:1, e:"« additional 15% discount »."}
   ]},
  {p:"✉️ Email\nFrom: James Park <j.park@buildtech.com>\nTo: Sarah Chen <s.chen@buildtech.com>\nDate: June 8\nSubject: Project timeline update\n\nHi Sarah,\n\nI wanted to inform you that we've encountered some delays with the supplier. The structural materials that were due June 12 have been pushed back to June 25. However, we can still meet our overall project deadline of August 15 if we accelerate the next phase of work.\n\nCan we schedule a meeting with the construction team this week to discuss how to make up for the lost time? Please let me know your availability.\n\nBest regards,\nJames",
   qs:[
     {q:"What is the reason for the project delay?", c:["The team is working slowly","The supplier is delayed","The budget was cut","The client changed their mind"], a:1, e:"« we've encountered some delays with the supplier »."},
     {q:"When were the structural materials originally supposed to arrive?", c:["June 8","June 12","June 25","August 15"], a:1, e:"« due June 12 »."},
     {q:"What is the final project deadline?", c:["June 12","June 25","August 15","To be determined"], a:2, e:"« overall project deadline of August 15 »."},
     {q:"What does James suggest doing to stay on track?", c:["Hire more workers","Change the design","Accelerate the next phase of work","Push the deadline"], a:2, e:"« if we accelerate the next phase of work »."}
   ]},
  {p:"💼 BUSINESS ARTICLE (excerpt)\nRetail Giants Face Supply Chain Challenges\nLarge retailers across the country are struggling with inventory shortages as supply chain disruptions persist. Industry analysts predict that prices may remain elevated throughout 2024. Small retailers, however, report being able to negotiate better deals with suppliers due to their flexibility.\n\n\"The ability to pivot quickly is our advantage,\" says Marcus Johnson, owner of a regional boutique chain. \"While large corporations are locked into long-term contracts, we can adjust our purchasing strategy week by week.\"\n\nExperts recommend that all businesses maintain stronger relationships with multiple suppliers to reduce dependency.",
   qs:[
     {q:"What is the main topic of the article?", c:["Retail profits are increasing","Supply chain issues affecting retailers","New technology in stores","Employee shortages in retail"], a:1, e:"« supply chain disruptions »."},
     {q:"According to the article, what advantage do small retailers have?", c:["Lower prices","Larger customer base","Flexibility in strategy","Better shipping methods"], a:2, e:"« ability to pivot quickly is our advantage »."},
     {q:"What does the small retail owner suggest is limiting large companies?", c:["Low profits","Competition from online stores","Long-term contracts","Poor management"], a:2, e:"« locked into long-term contracts »."}
   ]},
  {p:"📱 CHAT CONVERSATION — Wednesday, 3:45 p.m.\nAlex (3:45): Hey, did you get the latest sales report?\nTaylor (3:46): Yes, just reviewed it. The numbers are really strong this quarter.\nAlex (3:47): Great! What stood out to you?\nTaylor (3:48): The Asia-Pacific region exceeded its target by 12%. Also, customer retention improved by 8%.\nAlex (3:49): That's excellent! When do we present this to the board?\nTaylor (3:50): Next Thursday at 2 p.m. in the conference room. I'll prepare the slides tomorrow.",
   qs:[
     {q:"What is being discussed?", c:["A missed deadline","Sales performance","A customer complaint","Team restructuring"], a:1, e:"« sales report »."},
     {q:"By how much did Asia-Pacific exceed its target?", c:["8%","10%","12%","15%"], a:2, e:"« exceeded its target by 12% »."},
     {q:"When is the board presentation scheduled?", c:["This Thursday","Next Thursday at 2 p.m.","Tomorrow morning","Next week"], a:1, e:"« Next Thursday at 2 p.m. »."},
     {q:"When will Taylor prepare the slides?", c:["Thursday morning","Immediately after the chat","Tomorrow","Next Wednesday"], a:2, e:"« I'll prepare the slides tomorrow »."}
   ]}
);
