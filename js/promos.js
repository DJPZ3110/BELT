/*
 * DONNÉES BELT — CODES PROMOTIONNELS ET RÉSEAUX SOCIAUX
 * ------------------------------------------------------------------
 * Pour ajouter un code : copiez un objet complet dans BELT_PROMOS,
 * collez-le à la suite du précédent, puis remplacez ses valeurs.
 *
 * Champs utilisés :
 * id          : identifiant unique (sans espace).
 * bookmaker   : nom de l'opérateur.
 * initials    : texte court affiché dans le logo de la carte.
 * code        : code à copier et à afficher.
 * offer       : résumé court de l'offre (ne rien inventer).
 * description : présentation de l'offre.
 * conditions  : conditions propres à cette offre.
 * signupUrl   : lien d'inscription de CET opérateur.
 * status      : petit statut affiché sur la fiche.
 * details     : catégories ou précision courte.
 * note        : petite phrase sous les boutons du grand carrousel.
 * ticketRows  : lignes d'information du ticket principal (facultatif).
 * finePrint   : précision en bas du ticket inférieur.
 *
 * Les champs inconnus ou non vérifiés peuvent rester vides : le site
 * affichera alors un texte neutre au lieu d'inventer une information.
 */
window.BELT_PROMOS = [
  {
    id: "1xbet-belt7",
    bookmaker: "1XBET",
    initials: "1X",
    code: "BELT7",
    offer: "+200% bonus",
    description: "Code associé à l'offre 1XBET. Le site source indique un bonus pouvant atteindre +200% sur le premier dépôt.",
    conditions: "Comme indiqué sur le site, Bonus offerts uniquement aux nouveaux inscrits après la première recharge du compte.",
    signupUrl: "https://reffpa.com/L?tag=d_5631223m_97c_BELT_PRONOS_FIFA_CASINO&site=5631223&ad=97&r=registration",
    status: "Fiche disponible",
    details: "Sport · E-sport · Casino",
    note: "Dépôt minimum indiqué : 3 000 FCFA.",
    ticketRows: [
      { label: "1XBET sur le marché", value: "15 ans" },
      { label: "Joueurs quotidiens 1XBET", value: "3M+", highlight: true },
      { label: "Pays couverts par le code promo", value: "62+" },
      { label: "Bonus annoncé", value: "+200%", highlight: true }
    ],
    finePrint: "Dépôt minimum 3 000 FCFA · Offre réservée aux nouveaux inscrits · 18+"
  },
  
  /*
   MELBET ticket.
   */
  {
    id: "Melbet-b3lt7",
    bookmaker: "MELBET",
    initials: "ML",
    code: "B3LT7",
    offer: "+200% bonus",
    description: "Code associé à l'offre MELBET. Le site source indique un bonus pouvant atteindre +200% sur le premier dépôt.",
    conditions: "Comme indiqué sur le site, Bonus offerts uniquement aux nouveaux inscrits après la première recharge du compte.",
    signupUrl: "https://refpa3665.com/L?tag=d_6048814m_45415c_BELT_PRONOS_FIFA_CASINO&site=6048814&ad=45415&r=registration",
    status: "Fiche disponible",
    details: "Sport · E-sport · Casino",
    note: "Dépôt minimum indiqué : 3 000 FCFA.",
    ticketRows: [
      { label: "MELBET sur le marché", value: "14 ans" },
      { label: "Joueurs quotidiens MELBET", value: "2M+", highlight: true },
      { label: "Pays couverts par le code promo", value: "62+" },
      { label: "Bonus annoncé", value: "+200%", highlight: true }
    ],
    finePrint: "Dépôt minimum 3 000 FCFA · Offre réservée aux nouveaux inscrits · 18+"
  },
  
  /*
  WINWINBET ticket
  */
  {
    id: "Winwinbet-b3lt7",
    bookmaker: "WINWINBET",
    initials: "WW",
    code: "B3LT7",
    offer: "+100% bonus",
    description: "Code associé à l'offre WINWINBET. Le site source indique un bonus pouvant atteindre +100% sur le premier dépôt.",
    conditions: "Comme indiqué sur le site, Bonus offerts uniquement aux nouveaux inscrits après la première recharge du compte.",
    signupUrl: "https://refpa49781.com/L?tag=d_6497394m_126158c_BELT_PRONOS_FIFA_CASINO&site=6497394&ad=126158&r=registration",
    status: "Fiche disponible",
    details: "Sport · E-sport · Casino",
    note: "Dépôt minimum indiqué : 3 000 FCFA.",
    ticketRows: [
      { label: "WINWINBET sur le marché", value: "10 ans" },
      { label: "Joueurs quotidiens WINWINBET", value: "1M+", highlight: true },
      { label: "Pays couverts par le code promo", value: "30+" },
      { label: "Bonus annoncé", value: "+100%", highlight: true }
    ],
    finePrint: "Dépôt minimum 3 000 FCFA · Offre réservée aux nouveaux inscrits · 18+"
  },
  
  /* 
  1xbet 2ème ticket
  */
  {
    id: "1xbet-b3lt7",
    bookmaker: "1XBET",
    initials: "1X",
    code: "B3LT7",
    offer: "+200% bonus",
    description: "Code associé à l'offre 1XBET. Le site source indique un bonus pouvant atteindre +200% sur le premier dépôt.",
    conditions: "Comme indiqué sur le site, Bonus offerts uniquement aux nouveaux inscrits après la première recharge du compte.",
    signupUrl: "https://reffpa.com/L?tag=d_5631223m_97c_BELT_PRONOS_FIFA_CASINO&site=5631223&ad=97&r=registration",
    status: "Fiche disponible",
    details: "Sport · E-sport · Casino",
    note: "Dépôt minimum indiqué : 3 000 FCFA.",
    ticketRows: [
      { label: "1XBET sur le marché", value: "15 ans" },
      { label: "Joueurs quotidiens 1XBET", value: "3M+", highlight: true },
      { label: "Pays couverts par le code promo", value: "62+" },
      { label: "Bonus annoncé", value: "+200%", highlight: true }
    ],
    finePrint: "Dépôt minimum 3 000 FCFA · Offre réservée aux nouveaux inscrits · 18+"
  }

];

/*
 * RÉSEAUX SOCIAUX BELT
 * Remplacez simplement les URL lorsque vous avez les liens définitifs.
 * Une URL vide désactive le bouton concerné sans casser le footer.
 */
window.BELT_SOCIALS = [
  {
    id: "whatsapp",
    label: "Canal WhatsApp",
    url: "https://whatsapp.com/channel/0029Vb8IWJlDTkKC3jwMRn2V",
    color: "whatsapp"
  },
  {
    id: "tiktok",
    label: "TikTok",
    url: "",
    color: "tiktok"
  },
  {
    id: "telegram",
    label: "Telegram",
    url: "https://t.me/Belt_Pronos",
    color: "telegram"
  },
  {
    id: "fluxer",
    label: "Fluxer",
    url: "https://fluxer.gg/dTOf67ZI",
    color: "fluxer"
  }
];
