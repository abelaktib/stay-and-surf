/*
 * Blog de Dar Nejma : articles pensés pour le référencement naturel et les
 * « Autres questions posées » de Google (PAA).
 * Chaque titre de section est une vraie question, et la première phrase y répond
 * directement en 40 à 60 mots, pour être reprise telle quelle par Google et les moteurs IA.
 * Les faits chiffrés viennent des sources listées sous chaque article.
 */

export const BLOG_UPDATED = "2026-12-10";

const S = {
  ouEtQuand: { name: "Où et Quand, météo à Oualidia", url: "https://www.ou-et-quand.net/partir/quand/afrique/maroc/oualidia/" },
  climateData: { name: "Climate-Data, climat de Oualidia", url: "https://fr.climate-data.org/afrique/maroc/oualidia/oualidia-431837/" },
  cabaigneSept: { name: "Cabaigne, température de la mer en septembre", url: "https://www.cabaigne.net/afrique/maroc/oualidia/mois/septembre/" },
  cabaigneOct: { name: "Cabaigne, température de la mer en octobre", url: "https://www.cabaigne.net/afrique/maroc/oualidia/mois/octobre/" },
  le360Huitre: { name: "Le360, l’huître de Oualidia", url: "https://fr.le360.ma/societe/huitre-de-oualidia-quand-un-produit-de-la-mer-fait-la-renommee-dune-ville-195509/" },
  le360Times: { name: "Le360, Oualidia vue par The Times", url: "https://fr.le360.ma/lifestyle/comment-le-maroc-est-devenu-la-destination-de-vacances-ideale-pour-les-amateurs-dhuitres-selon-the_BIKW5X2E3NCPHGQ2IDUVF5YTR4/" },
  le360Interdit: { name: "Le360, pourquoi la vente d’huîtres est parfois suspendue", url: "https://fr.le360.ma/societe/video-oualidia-pourquoi-la-consommation-des-huitres-est-interdite-69937/" },
  infomediaire: { name: "Infomédiaire, la lagune classée Ramsar", url: "https://www.infomediaire.net/?p=35135" },
  natgeo: { name: "National Geographic Traveller, Oualidia", url: "https://www.nationalgeographic.com/travel/article/oualidia-moroccan-oyster-destination" },
  ledesk: { name: "Le Desk, Oualidia, un paradis préservé", url: "https://ledesk.ma/grandangle/oualidia-un-paradis-preserve-sur-la-lagune/" },
  cityzeum: { name: "Cityzeum, Oualidia", url: "https://www.cityzeum.com/oualidia" },
  r2rMarrakech: { name: "Rome2Rio, Oualidia à Marrakech", url: "https://www.rome2rio.com/s/Oualidia/Marrakesh" },
  r2rSafi: { name: "Rome2Rio, Safi à Oualidia", url: "https://www.rome2rio.com/s/Safi/Oualidia" },
  r2rAzemmour: { name: "Rome2Rio, El Jadida et Azemmour à Oualidia", url: "https://www.rome2rio.com/s/Azemmour/Oualidia" },
  r2rAeroport: { name: "Rome2Rio, aéroport Mohammed V à Oualidia", url: "https://www.rome2rio.com/s/Deroua/Oualidia" },
  cultureTrip: { name: "Culture Trip, excursions depuis El Jadida", url: "https://theculturetrip.com/africa/morocco/articles/best-day-trips-to-take-from-el-jadida" },
  planDeRoute: { name: "Plan de route, Marrakech à Oualidia", url: "https://www.planderoute.net/de-marrakech-gare-a-oualidia-maroc.htm" },
};

export const POSTS = [
  {
    slug: "que-faire-a-oualidia",
    img: "lagune-oualidia-vue",
    sources: [S.ledesk, S.cityzeum, S.natgeo, S.le360Huitre],
    fr: {
      title: "Que faire à Oualidia ? Nos idées entre lagune et océan",
      metaTitle: "Que faire à Oualidia ? 10 activités, lagune, huîtres, surf",
      description:
        "Lagune en barque, huîtres, surf, falaises, souk, balade à cheval : les meilleures choses à faire à Oualidia, au Maroc, avec nos conseils d’hôtes sur place.",
      excerpt: "Barque sur la lagune, huîtres, surf, falaises et souk : notre liste d’hôtes pour profiter de la région.",
      lead: "Oualidia est un village de pêcheurs de la côte atlantique marocaine, entre El Jadida et Safi. On y vient pour sa lagune calme, ses huîtres, ses plages et ses couchers de soleil. Voici ce que nous conseillons à nos hôtes de Dar Nejma.",
      sections: [
        {
          h: "Que faire à Oualidia en une journée ?",
          p: [
            "En une journée, faites un tour de la lagune en barque le matin, déjeunez d’huîtres ou de poisson grillé sur la corniche, baignez-vous l’après-midi côté lagune, puis montez sur les falaises pour le coucher du soleil. C’est le programme que suit aussi notre [excursion du week-end](/excursion-oualidia).",
          ],
        },
        {
          h: "Peut-on faire un tour en barque sur la lagune ?",
          p: [
            "Oui. Les pêcheurs proposent des tours en barque toute l’année, souvent jusqu’aux parcs à huîtres installés sur les berges. Le meilleur moment est à marée basse, quand la lagune dévoile ses bancs de sable et ses îlots d’herbe.",
            "Mettez-vous d’accord sur le prix et la durée avant de monter, et prévoyez une casquette : le soleil tape fort sur l’eau.",
          ],
        },
        {
          h: "Où manger des huîtres à Oualidia ?",
          p: [
            "Les huîtres se dégustent sur la corniche, dans les petites échoppes face à la plage, ou directement dans les restaurants des parcs ostréicoles au bord de la lagune. Oualidia élève des huîtres depuis le début des années 1950, et elles sont réputées dans tout le Maroc.",
            "Nous avons écrit un article complet sur le sujet : [les huîtres de Oualidia](huitres-oualidia).",
          ],
        },
        {
          h: "Peut-on surfer à Oualidia ?",
          p: [
            "Oui, et c’est l’un des meilleurs endroits du Maroc pour débuter. La lagune protégée offre des vagues douces, et les plages autour, comme la plage d’Ayir, permettent de progresser. Dar Nejma propose un [pack surf](/#sejour) de 5 nuits avec 4 à 5 cours.",
          ],
        },
        {
          h: "Que voir autour de Oualidia ?",
          p: [
            "Les falaises au sud du village offrent les plus beaux couchers de soleil de la côte. Le samedi, le souk du village vend fruits, légumes, épices et poissons du jour. Les plus curieux pousseront jusqu’à Safi et ses potiers, à environ une heure de route.",
            "On peut aussi faire une balade à cheval ou en quad sur la plage, observer les oiseaux de la lagune, hérons et parfois flamants roses, ou simplement profiter du thé à la menthe sur une terrasse.",
          ],
        },
        {
          h: "Oualidia est-elle adaptée aux enfants ?",
          p: [
            "Oui. La lagune est peu profonde et sans vagues, idéale pour la baignade des enfants. Restez quand même attentifs aux courants près de la passe, à l’entrée de la lagune, surtout quand la marée monte ou descend.",
          ],
        },
      ],
      faq: [
        ["Combien de jours rester à Oualidia ?", "Deux à trois jours suffisent pour la lagune, les huîtres et les falaises. Comptez cinq jours ou plus si vous voulez apprendre à surfer ou simplement vous reposer."],
        ["Oualidia est-elle touristique ?", "Peu, hors du mois d’août. C’est surtout une destination de week-end pour les familles marocaines, beaucoup plus calme qu’Essaouira ou Agadir."],
        ["Faut-il une voiture à Oualidia ?", "C’est plus pratique pour explorer les plages et les falaises. Le village lui-même se visite à pied, et des taxis circulent entre Oualidia et les villages voisins."],
      ],
    },
    en: {
      title: "Things to do in Oualidia: our ideas between lagoon and ocean",
      metaTitle: "Things to do in Oualidia: lagoon, oysters, surfing, cliffs",
      description:
        "Boat trips on the lagoon, oysters, surfing, cliffs, the souk and horse rides: the best things to do in Oualidia, Morocco, with tips from local hosts.",
      excerpt: "Lagoon boat trips, oysters, surfing, cliffs and the souk: our hosts’ list for enjoying the region.",
      lead: "Oualidia is a fishing village on Morocco’s Atlantic coast, between El Jadida and Safi. People come for its calm lagoon, its oysters, its beaches and its sunsets. Here is what we recommend to our guests at Dar Nejma.",
      sections: [
        {
          h: "What can you do in Oualidia in one day?",
          p: [
            "In one day, take a boat trip on the lagoon in the morning, have oysters or grilled fish on the seafront for lunch, swim in the lagoon in the afternoon, then head up to the cliffs for sunset. Our [weekend day trip](/excursion-oualidia) follows the same plan.",
          ],
        },
        {
          h: "Can you take a boat trip on the lagoon?",
          p: [
            "Yes. Fishermen offer boat trips all year round, often out to the oyster farms along the banks. The best time is low tide, when the lagoon reveals its sandbanks and grassy islets.",
            "Agree on the price and duration before you board, and bring a cap: the sun is strong on the water.",
          ],
        },
        {
          h: "Where can you eat oysters in Oualidia?",
          p: [
            "Oysters are sold at small stalls on the seafront and served in restaurants at the oyster farms on the lagoon. Oualidia has farmed oysters since the early 1950s, and they are famous throughout Morocco.",
            "We wrote a full article on the subject: [Oualidia oysters](huitres-oualidia).",
          ],
        },
        {
          h: "Can you surf in Oualidia?",
          p: [
            "Yes, and it is one of the best places in Morocco to learn. The sheltered lagoon has gentle waves, and nearby beaches such as Ayir beach help you progress. Dar Nejma offers a 5-night [surf pack](/#sejour) with 4 to 5 lessons.",
          ],
        },
        {
          h: "What is there to see around Oualidia?",
          p: [
            "The cliffs south of the village have the best sunsets on the coast. On Saturdays, the village souk sells fruit, vegetables, spices and the catch of the day. Curious travellers can drive on to Safi and its potters, about an hour away.",
            "You can also ride a horse or a quad on the beach, watch the lagoon’s birds, herons and sometimes flamingos, or simply enjoy mint tea on a terrace.",
          ],
        },
        {
          h: "Is Oualidia good for children?",
          p: [
            "Yes. The lagoon is shallow and has no waves, ideal for children to swim. Still keep an eye on currents near the channel at the lagoon’s mouth, especially when the tide is turning.",
          ],
        },
      ],
      faq: [
        ["How many days should you spend in Oualidia?", "Two to three days are enough for the lagoon, the oysters and the cliffs. Allow five days or more if you want to learn to surf or simply rest."],
        ["Is Oualidia touristy?", "Not much, outside August. It is mostly a weekend getaway for Moroccan families, far quieter than Essaouira or Agadir."],
        ["Do you need a car in Oualidia?", "It makes exploring the beaches and cliffs easier. The village itself is walkable, and taxis run between Oualidia and nearby villages."],
      ],
    },
  },
  {
    slug: "quand-partir-a-oualidia",
    img: "falaises-oualidia-lever-soleil",
    sources: [S.ouEtQuand, S.climateData, S.cabaigneSept, S.cabaigneOct],
    fr: {
      title: "Quand partir à Oualidia ? Météo, baignade et meilleure saison",
      metaTitle: "Quand partir à Oualidia ? Météo et température de l’eau",
      description:
        "Meilleure période pour partir à Oualidia, température de l’eau mois par mois, saison du surf et des huîtres : tout pour choisir vos dates.",
      excerpt: "Météo mois par mois, température de l’eau, saison du surf : bien choisir ses dates.",
      lead: "Oualidia profite d’un climat océanique doux toute l’année : jamais très chaud en été, rarement froid en hiver. La bonne période dépend surtout de ce que vous venez y faire : baignade, surf ou calme.",
      sections: [
        {
          h: "Quelle est la meilleure période pour partir à Oualidia ?",
          p: [
            "La météo est idéale d’avril à novembre, et le climat reste agréable toute l’année. Pour se baigner, visez juillet à octobre, quand l’eau est la plus chaude. Pour le calme, préférez le printemps et l’automne, hors vacances d’été.",
          ],
        },
        {
          h: "Quel temps fait-il à Oualidia en été ?",
          p: [
            "L’été est doux plutôt que chaud. Août est le mois le plus chaud, avec une moyenne autour de 23 °C, et le vent de l’océan rafraîchit les après-midi. C’est aussi la haute saison : le village est animé et il vaut mieux réserver tôt.",
          ],
        },
        {
          h: "Quelle est la température de l’eau à Oualidia ?",
          p: [
            "L’eau atteint environ 22 °C en moyenne en septembre et en octobre, les meilleurs mois pour se baigner. Elle se rafraîchit ensuite en novembre, et une combinaison devient utile en hiver pour le surf.",
          ],
        },
        {
          h: "Fait-il froid à Oualidia en hiver ?",
          p: [
            "Non, mais les soirées sont fraîches. Janvier est le mois le plus froid, avec une moyenne d’environ 13 °C. Les journées restent souvent ensoleillées, et c’est la meilleure saison pour la houle et le surf.",
            "Prévoyez un pull pour la terrasse le soir, et une combinaison épaisse si vous surfez.",
          ],
        },
        {
          h: "Quand surfer à Oualidia ?",
          p: [
            "La houle la plus régulière arrive d’octobre à mars. En été, les vagues sont plus petites, ce qui convient très bien aux débutants dans la lagune. Notre [guide du surf](/surf-oualidia) détaille les spots et la combinaison à prévoir selon la saison.",
          ],
        },
      ],
      faq: [
        ["Peut-on se baigner à Oualidia en novembre ?", "C’est possible mais l’eau devient fraîche. La lagune, moins profonde, se réchauffe plus vite que l’océan les jours de soleil."],
        ["Pleut-il beaucoup à Oualidia ?", "Peu. Les pluies se concentrent de novembre à mars, souvent en averses courtes, et l’été est presque sec."],
        ["Les huîtres se mangent-elles toute l’année ?", "Oui. La lagune produit des huîtres toute l’année, la règle des « mois en r » ne s’applique pas vraiment ici."],
      ],
    },
    en: {
      title: "When to visit Oualidia: weather, swimming and the best season",
      metaTitle: "When to visit Oualidia: weather and water temperature",
      description:
        "Best time to visit Oualidia, water temperature by month, surf and oyster seasons: everything you need to pick your dates.",
      excerpt: "Weather by month, water temperature, surf season: picking the right dates.",
      lead: "Oualidia has a mild ocean climate all year round: never very hot in summer, rarely cold in winter. The right time depends on what you come for: swimming, surfing or peace and quiet.",
      sections: [
        {
          h: "What is the best time to visit Oualidia?",
          p: [
            "The weather is ideal from April to November, and the climate stays pleasant all year. For swimming, aim for July to October, when the water is warmest. For quiet, choose spring and autumn, outside the summer holidays.",
          ],
        },
        {
          h: "What is the weather like in Oualidia in summer?",
          p: [
            "Summer is mild rather than hot. August is the warmest month, averaging around 23 °C, and the ocean breeze cools the afternoons. It is also high season: the village is lively and it is best to book early.",
          ],
        },
        {
          h: "How warm is the water in Oualidia?",
          p: [
            "The water averages about 22 °C in September and October, the best months for swimming. It cools down from November, and a wetsuit becomes useful for surfing in winter.",
          ],
        },
        {
          h: "Is Oualidia cold in winter?",
          p: [
            "No, but evenings are cool. January is the coldest month, averaging around 13 °C. Days are often sunny, and it is the best season for swell and surfing.",
            "Pack a jumper for the terrace in the evening, and a thick wetsuit if you surf.",
          ],
        },
        {
          h: "When is the surf season in Oualidia?",
          p: [
            "The most consistent swell arrives from October to March. In summer the waves are smaller, which suits beginners in the lagoon very well. Our [surf guide](/surf-oualidia) covers the spots and the wetsuit to bring by season.",
          ],
        },
      ],
      faq: [
        ["Can you swim in Oualidia in November?", "Yes, but the water gets cool. The shallower lagoon warms up faster than the ocean on sunny days."],
        ["Does it rain a lot in Oualidia?", "Not much. Rain falls mostly from November to March, often in short showers, and summer is almost dry."],
        ["Can you eat oysters all year round?", "Yes. The lagoon produces oysters all year, so the old “months with an R” rule does not really apply here."],
      ],
    },
  },
  {
    slug: "huitres-oualidia",
    img: "barques-port-peche-oualidia",
    sources: [S.le360Huitre, S.le360Times, S.le360Interdit, S.infomediaire, S.natgeo],
    fr: {
      title: "Les huîtres de Oualidia : histoire, parcs et dégustation",
      metaTitle: "Huîtres de Oualidia : parcs, saison, où les déguster",
      description:
        "Pourquoi les huîtres de Oualidia sont-elles si réputées ? Histoire de l’ostréiculture, parcs de la lagune, saison et conseils pour les déguster en toute sécurité.",
      excerpt: "Pourquoi elles sont réputées, où les goûter et comment les déguster sans risque.",
      lead: "Si Oualidia avait un seul produit du terroir, ce serait l’huître. Elle fait la réputation du village dans tout le Maroc, et beaucoup de visiteurs font la route rien que pour elle.",
      sections: [
        {
          h: "Pourquoi les huîtres de Oualidia sont-elles célèbres ?",
          p: [
            "Les huîtres de Oualidia sont élevées dans une lagune riche, protégée de l’océan et classée zone humide d’importance internationale par la convention de Ramsar. L’ostréiculture y a commencé au début des années 1950, et l’huître de Oualidia est aujourd’hui la plus connue du pays avec celle de Dakhla.",
          ],
        },
        {
          h: "Combien y a-t-il de parcs à huîtres à Oualidia ?",
          p: [
            "Sept parcs ostréicoles sont en activité dans la lagune, et une centaine de personnes y travaillent. On les repère aux piquets de bois qui dépassent de l’eau, chacun marquant un banc d’huîtres. L’espèce élevée est surtout l’huître creuse, dite huître japonaise ou du Pacifique.",
          ],
        },
        {
          h: "Où déguster des huîtres à Oualidia ?",
          p: [
            "Trois options : les échoppes de la corniche, face à la plage, pour une douzaine ouverte devant vous avec du citron ; les restaurants installés dans les parcs ostréicoles, au bord de la lagune ; ou une sortie en barque jusqu’aux parcs, avec dégustation sur place.",
          ],
        },
        {
          h: "Quelle est la saison des huîtres à Oualidia ?",
          p: [
            "Les huîtres se mangent toute l’année à Oualidia. L’huître du Pacifique élevée dans la lagune se récolte bien au-delà de la saison traditionnelle de septembre à avril, et la règle des « mois en r » ne s’applique pas vraiment ici.",
          ],
        },
        {
          h: "Les huîtres de Oualidia sont-elles sûres ?",
          p: [
            "Oui, quand elles viennent du circuit contrôlé. Les huîtres passent environ deux jours dans des bassins de purification avant la vente. L’eau de la lagune est contrôlée régulièrement, et la vente est suspendue quand des toxines naturelles sont détectées.",
            "Achetez auprès des parcs ou des vendeurs installés, et demandez-nous en cas de doute : nous savons si une interdiction est en cours.",
          ],
        },
      ],
      faq: [
        ["Combien coûtent les huîtres à Oualidia ?", "Les prix varient selon la taille et l’endroit, et restent bien plus bas qu’en Europe. Demandez le prix à la douzaine avant de commander."],
        ["Peut-on visiter un parc à huîtres ?", "Oui, plusieurs parcs accueillent les visiteurs, souvent avec un restaurant. Les tours en barque des pêcheurs passent aussi devant les bancs."],
        ["Que manger d’autre à Oualidia ?", "Poisson grillé, sardines, araignée de mer, palourdes et coques. À Dar Nejma, la famille prépare aussi tajine et grillades pour les hôtes."],
      ],
    },
    en: {
      title: "Oualidia oysters: history, farms and where to taste them",
      metaTitle: "Oualidia oysters: farms, season and where to eat them",
      description:
        "Why are Oualidia oysters so famous? The history of oyster farming in the lagoon, the farms, the season and tips to enjoy them safely.",
      excerpt: "Why they are famous, where to taste them and how to enjoy them safely.",
      lead: "If Oualidia had a single local speciality, it would be the oyster. It makes the village famous across Morocco, and many visitors drive here just for it.",
      sections: [
        {
          h: "Why are Oualidia oysters famous?",
          p: [
            "Oualidia oysters grow in a rich lagoon sheltered from the ocean and listed as a wetland of international importance under the Ramsar Convention. Oyster farming began here in the early 1950s, and Oualidia’s oysters are now the best known in Morocco, along with Dakhla’s.",
          ],
        },
        {
          h: "How many oyster farms are there in Oualidia?",
          p: [
            "Seven oyster farms operate in the lagoon, employing around a hundred people. You can spot them by the wooden stakes sticking out of the water, each marking an oyster bed. The main species is the Pacific oyster.",
          ],
        },
        {
          h: "Where can you eat oysters in Oualidia?",
          p: [
            "Three options: the stalls on the seafront, where a dozen is opened in front of you with lemon; the restaurants at the oyster farms on the lagoon; or a boat trip out to the farms with a tasting on the spot.",
          ],
        },
        {
          h: "When is oyster season in Oualidia?",
          p: [
            "Oysters are eaten all year round in Oualidia. The Pacific oyster farmed in the lagoon is harvested well beyond the traditional September to April season, so the “months with an R” rule does not really apply.",
          ],
        },
        {
          h: "Are Oualidia oysters safe to eat?",
          p: [
            "Yes, when they come through the controlled supply chain. Oysters spend about two days in purification tanks before sale. The lagoon’s water is tested regularly, and sales are suspended when natural toxins are detected.",
            "Buy from the farms or established sellers, and ask us if in doubt: we know when a ban is in place.",
          ],
        },
      ],
      faq: [
        ["How much do oysters cost in Oualidia?", "Prices vary with size and place, and stay well below European prices. Ask for the price per dozen before ordering."],
        ["Can you visit an oyster farm?", "Yes, several farms welcome visitors, often with a restaurant. Fishermen’s boat trips also pass by the oyster beds."],
        ["What else should you eat in Oualidia?", "Grilled fish, sardines, spider crab, clams and cockles. At Dar Nejma, the family also cooks tagine and barbecues for guests."],
      ],
    },
  },
  {
    slug: "comment-aller-a-oualidia",
    img: "plage-oualidia-cheval-quad",
    sources: [S.planDeRoute, S.r2rMarrakech, S.r2rAeroport, S.r2rAzemmour, S.r2rSafi, S.cultureTrip],
    fr: {
      title: "Comment aller à Oualidia depuis Casablanca, Marrakech ou l’aéroport",
      metaTitle: "Comment aller à Oualidia ? Voiture, bus, distances",
      description:
        "Distances et temps de trajet vers Oualidia depuis Casablanca, l’aéroport Mohammed V, Marrakech, El Jadida et Safi, en voiture ou en bus, avec nos conseils.",
      excerpt: "Voiture, bus ou navette : distances et temps de trajet depuis les grandes villes.",
      lead: "Oualidia se trouve sur la côte atlantique, entre El Jadida au nord et Safi au sud. Le plus simple est d’arriver par l’aéroport de Casablanca ou de Marrakech, puis de prendre la route.",
      sections: [
        {
          h: "Quel aéroport pour aller à Oualidia ?",
          p: [
            "L’aéroport le plus pratique est Casablanca Mohammed V, à environ 180 km et 2 h 30 de route. Marrakech Ménara est une bonne alternative, à environ 3 h. Dar Nejma peut organiser une navette depuis l’aéroport sur demande.",
          ],
        },
        {
          h: "Comment aller de Casablanca à Oualidia ?",
          p: [
            "En voiture, comptez environ 180 km et 2 h 30 : autoroute jusqu’à El Jadida, puis la route côtière vers le sud. Sans voiture, prenez le train jusqu’à El Jadida, puis un bus ou un grand taxi jusqu’à Oualidia.",
          ],
        },
        {
          h: "Comment aller de Marrakech à Oualidia ?",
          p: [
            "Par la route, Oualidia est à environ 180 à 195 km de Marrakech, soit à peu près 3 h en voiture via la route de Safi. En transports en commun, le trajet passe par Safi ou El Jadida et prend plus de 5 h.",
          ],
        },
        {
          h: "Quelle distance entre El Jadida et Oualidia ?",
          p: [
            "Oualidia est à environ 83 km au sud d’El Jadida, soit 1 h 20 par la route côtière. Des bus relient les deux villes plusieurs fois par jour, en 1 h 30 environ. Safi est encore plus proche, à 63 km et moins d’une heure au sud.",
          ],
        },
        {
          h: "Faut-il louer une voiture pour venir à Dar Nejma ?",
          p: [
            "C’est l’idéal. Dar Nejma est dans un village de la région de Oualidia, à moins de dix minutes en voiture de la lagune et des plages, avec un parking privé gratuit et un garage. Sans voiture, nous organisons la navette et les déplacements sur demande.",
          ],
        },
      ],
      faq: [
        ["Y a-t-il un train jusqu’à Oualidia ?", "Non. Les gares les plus proches sont El Jadida et Safi, d’où l’on continue en bus ou en grand taxi."],
        ["La route est-elle facile ?", "Oui. L’autoroute va jusqu’à El Jadida, puis la route côtière est en bon état. Attention aux traversées de villages et aux animaux le soir."],
        ["Combien coûte la navette ?", "Le prix dépend de l’aéroport et du nombre de voyageurs. Écrivez-nous sur WhatsApp avec vos horaires de vol."],
      ],
    },
    en: {
      title: "How to get to Oualidia from Casablanca, Marrakech or the airport",
      metaTitle: "How to get to Oualidia: car, bus and distances",
      description:
        "Distances and travel times to Oualidia from Casablanca, Mohammed V airport, Marrakech, El Jadida and Safi, by car or bus, with our tips.",
      excerpt: "Car, bus or shuttle: distances and travel times from the main cities.",
      lead: "Oualidia lies on the Atlantic coast, between El Jadida to the north and Safi to the south. The easiest way is to fly into Casablanca or Marrakech, then drive.",
      sections: [
        {
          h: "Which airport is closest to Oualidia?",
          p: [
            "The most convenient airport is Casablanca Mohammed V, about 180 km and 2.5 hours by road. Marrakech Menara is a good alternative, about 3 hours away. Dar Nejma can arrange an airport shuttle on request.",
          ],
        },
        {
          h: "How do you get from Casablanca to Oualidia?",
          p: [
            "By car, allow about 180 km and 2.5 hours: motorway to El Jadida, then the coastal road south. Without a car, take the train to El Jadida, then a bus or shared taxi to Oualidia.",
          ],
        },
        {
          h: "How do you get from Marrakech to Oualidia?",
          p: [
            "By road, Oualidia is about 180 to 195 km from Marrakech, roughly 3 hours by car via the Safi road. By public transport, the trip goes through Safi or El Jadida and takes over 5 hours.",
          ],
        },
        {
          h: "How far is El Jadida from Oualidia?",
          p: [
            "Oualidia is about 83 km south of El Jadida, around 1 hour 20 minutes on the coastal road. Buses link the two towns several times a day in about 1.5 hours. Safi is even closer, 63 km and under an hour to the south.",
          ],
        },
        {
          h: "Do you need to rent a car to stay at Dar Nejma?",
          p: [
            "It is ideal. Dar Nejma is in a village in the Oualidia region, under ten minutes by car from the lagoon and beaches, with free private parking and a garage. Without a car, we arrange shuttles and trips on request.",
          ],
        },
      ],
      faq: [
        ["Is there a train to Oualidia?", "No. The nearest stations are El Jadida and Safi, from where you continue by bus or shared taxi."],
        ["Is the drive easy?", "Yes. The motorway runs to El Jadida, then the coastal road is in good condition. Watch out for village crossings and animals at night."],
        ["How much does the shuttle cost?", "It depends on the airport and the number of travellers. Message us on WhatsApp with your flight times."],
      ],
    },
  },
  {
    slug: "ou-dormir-a-oualidia",
    img: "oualidia-lagune-coucher-soleil",
    sources: [S.ledesk, S.cityzeum],
    fr: {
      title: "Où dormir à Oualidia ? Lagune, village ou campagne",
      metaTitle: "Où dormir à Oualidia ? Quartiers et maisons d’hôtes",
      description:
        "Bord de lagune, centre du village ou campagne : où loger à Oualidia selon votre séjour, avec nos conseils pour choisir une maison d’hôtes au calme.",
      excerpt: "Bord de lagune, centre ou campagne : bien choisir son hébergement.",
      lead: "On peut loger à Oualidia au bord de la lagune, dans le village ou dans la campagne autour. Chaque option a ses avantages, selon que vous cherchez l’animation, la vue ou le calme.",
      sections: [
        {
          h: "Quel est le meilleur quartier pour dormir à Oualidia ?",
          p: [
            "Le bord de la lagune offre la vue et l’accès direct à l’eau, mais c’est aussi le plus cher et le plus fréquenté en été. Le centre du village est pratique à pied. La campagne autour, à quelques minutes en voiture, est la plus calme et souvent la plus spacieuse.",
          ],
        },
        {
          h: "Hôtel ou maison d’hôtes à Oualidia ?",
          p: [
            "Les maisons d’hôtes offrent plus d’espace, une cuisine et un vrai contact avec les hôtes, qui conseillent sur les marées, les restaurants et les sorties. Les hôtels conviennent aux courts séjours, avec un service plus classique.",
          ],
        },
        {
          h: "Où dormir à Oualidia en famille ou entre amis ?",
          p: [
            "Choisissez un logement entier avec plusieurs couchages, une cuisine et un espace extérieur. Une piscine est un vrai plus pour les enfants les jours de vent, quand la plage est moins agréable.",
            "C’est l’esprit de Dar Nejma : une suite privée pour quatre à l’étage d’une maison de campagne, avec piscine, terrasse privée et petit-déjeuner compris, à moins de dix minutes de la lagune.",
          ],
        },
        {
          h: "Quel budget prévoir pour dormir à Oualidia ?",
          p: [
            "Les prix montent en juillet et en août et pendant les week-ends prolongés. Au printemps et à l’automne, on trouve plus facilement de la place. À Dar Nejma, la nuit commence à 49 € pour la suite entière, petit-déjeuner compris.",
          ],
        },
      ],
      faq: [
        ["Faut-il réserver à l’avance à Oualidia ?", "Oui pour juillet, août et les vacances scolaires marocaines. Le reste de l’année, quelques jours suffisent souvent."],
        ["Peut-on dîner sur place à Dar Nejma ?", "Oui. La famille prépare des repas faits maison pour les hôtes, à commander le matin pour le soir."],
        ["Dar Nejma est-elle dans Oualidia ?", "Dar Nejma est dans un village de la région de Oualidia, à moins de dix minutes en voiture de la lagune, du surf et des falaises."],
      ],
    },
    en: {
      title: "Where to stay in Oualidia: lagoon, village or countryside",
      metaTitle: "Where to stay in Oualidia: areas and guesthouses",
      description:
        "Lagoon front, village centre or countryside: where to stay in Oualidia for your trip, with tips for choosing a quiet guesthouse.",
      excerpt: "Lagoon, centre or countryside: choosing the right place to stay.",
      lead: "You can stay in Oualidia on the lagoon, in the village or in the countryside around it. Each has its advantages, depending on whether you want a lively spot, a view or peace and quiet.",
      sections: [
        {
          h: "What is the best area to stay in Oualidia?",
          p: [
            "The lagoon front has the view and direct access to the water, but it is also the most expensive and the busiest in summer. The village centre is handy on foot. The countryside around, a few minutes’ drive away, is the quietest and often the most spacious.",
          ],
        },
        {
          h: "Hotel or guesthouse in Oualidia?",
          p: [
            "Guesthouses offer more space, a kitchen and real contact with hosts, who advise on tides, restaurants and outings. Hotels suit short stays with more traditional service.",
          ],
        },
        {
          h: "Where should families or groups of friends stay in Oualidia?",
          p: [
            "Choose a whole place with several beds, a kitchen and an outdoor area. A pool is a real plus for children on windy days, when the beach is less pleasant.",
            "That is the idea behind Dar Nejma: a private suite for four upstairs in a country house, with a pool, private terrace and breakfast included, under ten minutes from the lagoon.",
          ],
        },
        {
          h: "How much does it cost to stay in Oualidia?",
          p: [
            "Prices rise in July and August and on long weekends. In spring and autumn, it is easier to find a room. At Dar Nejma, nights start at €49 for the whole suite, breakfast included.",
          ],
        },
      ],
      faq: [
        ["Should you book ahead in Oualidia?", "Yes for July, August and Moroccan school holidays. The rest of the year, a few days’ notice is often enough."],
        ["Can you have dinner at Dar Nejma?", "Yes. The family cooks home-made meals for guests, ordered in the morning for the evening."],
        ["Is Dar Nejma in Oualidia itself?", "Dar Nejma is in a village in the Oualidia region, under ten minutes by car from the lagoon, the surf and the cliffs."],
      ],
    },
  },
];

export const getPost = (slug) => POSTS.find((p) => p.slug === slug);

export const blogText = (locale) =>
  locale === "fr"
    ? {
        title: "Le blog de Dar Nejma",
        metaTitle: "Blog Oualidia : que faire, quand partir, huîtres, accès",
        description:
          "Nos conseils d’hôtes pour préparer votre séjour dans la région de Oualidia : activités, météo, huîtres, accès et hébergement.",
        lead: "Nos conseils d’hôtes pour préparer votre séjour dans la région de Oualidia, au Maroc.",
        home: "Accueil",
        crumb: "Blog",
        read: "Lire l’article",
        updated: "Mis à jour le",
        faqTitle: "Autres questions fréquentes",
        sourcesTitle: "Sources",
        relatedTitle: "À lire aussi",
        surfGuide: { title: "Surfer à Oualidia : spots, saison et conseils", excerpt: "La lagune pour débuter, les beach breaks pour progresser, la combinaison à prévoir." },
        cta: {
          h: "Séjourner à Dar Nejma",
          p: "Une suite privée pour quatre avec piscine et terrasse, petit-déjeuner compris, à moins de dix minutes de la lagune. Dès 49 € la nuit.",
          book: "Voir les dates",
          house: "Découvrir la maison",
        },
      }
    : {
        title: "The Dar Nejma blog",
        metaTitle: "Oualidia blog: things to do, weather, oysters, travel",
        description:
          "Our hosts’ tips to plan your stay in the Oualidia region: things to do, weather, oysters, getting there and where to stay.",
        lead: "Our hosts’ tips to plan your stay in the Oualidia region, Morocco.",
        home: "Home",
        crumb: "Blog",
        read: "Read the article",
        updated: "Updated on",
        faqTitle: "More frequently asked questions",
        sourcesTitle: "Sources",
        relatedTitle: "Read next",
        surfGuide: { title: "Surfing in Oualidia: spots, season and tips", excerpt: "The lagoon for beginners, beach breaks to progress, which wetsuit to bring." },
        cta: {
          h: "Stay at Dar Nejma",
          p: "A private suite for four with a pool and terrace, breakfast included, under ten minutes from the lagoon. From €49 a night.",
          book: "See dates",
          house: "Discover the house",
        },
      };
