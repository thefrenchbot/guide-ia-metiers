import { useState, useRef } from "react";

const PROFESSIONS_DATA = {
  "Immobilier": {
    icon: "🏠",
    color: "#7C8C6E",
    categorie: "Services & Conseil",
    description: "Agents immobiliers, gestionnaires de biens, promoteurs",
    cas: [
      { titre: "Rédaction d'annonces immobilières", description: "Générer des descriptions de biens percutantes et optimisées SEO en quelques secondes", prompt: "Tu es un agent immobilier local à [ville]. Rédige une annonce immobilière pour un appartement T3 de 65m² avec balcon, rénové, au 3e étage. Ton chaleureux et professionnel. Inclus les points forts, le quartier, et termine par un appel à visite.", categorie: "Contenu", difficulte: "Facile" },
      { titre: "Script vidéo visite virtuelle", description: "Créer des scripts dynamiques pour vos vidéos de visite de biens", prompt: "Écris un script de 60 secondes pour une vidéo de visite immobilière. Ton énergique et naturel. Commence par une phrase d'accroche, décris 3 points forts du bien [à préciser], et termine par un appel à contact.", categorie: "Contenu", difficulte: "Facile" },
      { titre: "Analyse comparative de marché", description: "Structurer une analyse de marché local à partir de données brutes", prompt: "Tu es analyste immobilier. À partir des données suivantes [coller données], génère une analyse comparative du marché immobilier à [ville] : prix au m², tendances sur 12 mois, segments porteurs, et recommandations pour un investisseur.", categorie: "Analyse", difficulte: "Moyen" },
      { titre: "Réponse aux objections acheteurs", description: "Préparer des argumentaires face aux objections classiques des acquéreurs", prompt: "Liste les 10 objections les plus fréquentes des acheteurs immobiliers en France et propose pour chacune un argumentaire professionnel, empathique et factuel qu'un agent peut utiliser en rendez-vous.", categorie: "Commercial", difficulte: "Facile" },
      { titre: "Calendrier éditorial réseaux sociaux", description: "Planifier un mois de contenu pour les réseaux de l'agence", prompt: "Tu es community manager spécialisé immobilier. Crée un calendrier éditorial sur 4 semaines pour une agence immobilière à [ville]. 3 posts/semaine sur LinkedIn et Instagram. Répartis entre : biens en vente, conseils acheteurs, vie locale, témoignages. Donne le brief créatif pour chaque post.", categorie: "Marketing", difficulte: "Moyen" },
      { titre: "Estimation locative argumentée", description: "Produire un rapport d'estimation locative structuré pour un propriétaire", prompt: "Génère un rapport d'estimation locative pour un [type de bien] à [adresse/quartier]. Inclus : fourchette de loyer, comparaison avec le marché local, facteurs de valorisation, recommandations d'amélioration pour augmenter le rendement.", categorie: "Analyse", difficulte: "Moyen" }
    ]
  },
  "Comptabilité & Finance": {
    icon: "📊",
    color: "#8B7D6B",
    categorie: "Gestion & Administration",
    description: "Experts-comptables, DAF, contrôleurs de gestion",
    cas: [
      { titre: "Rapport financier mensuel", description: "Structurer un rapport financier complet à partir de données brutes", prompt: "Tu es DAF d'une PME. Crée un rapport financier mensuel pour [mois/année] avec : CA par source, évolution N-1, ventilation des dépenses par catégorie, marge brute et nette, EBITDA, situation de trésorerie, et 3 actions prioritaires. Ton professionnel mais accessible.", categorie: "Reporting", difficulte: "Moyen" },
      { titre: "Détection d'anomalies comptables", description: "Analyser des lignes comptables pour repérer des incohérences", prompt: "Tu es auditeur financier. Analyse ces transactions [coller données] et identifie les schémas suspects : montants ronds inhabituels, doublons, transactions hors heures, fournisseurs avec gros montants immédiats. Présente un rapport structuré avec niveau de risque.", categorie: "Audit", difficulte: "Avancé" },
      { titre: "Veille réglementaire fiscale", description: "Synthétiser les dernières évolutions fiscales impactant vos clients", prompt: "Synthétise les 5 changements fiscaux les plus importants pour les TPE/PME françaises en [année]. Pour chacun : ce qui change, qui est concerné, impact chiffré estimé, et actions à recommander aux clients. Format mémo professionnel.", categorie: "Veille", difficulte: "Moyen" },
      { titre: "Lettre de mission type", description: "Rédiger une lettre de mission comptable personnalisée", prompt: "Rédige une lettre de mission pour un cabinet comptable destinée à une [type entreprise, ex: SAS] spécialisée dans [secteur]. Inclus : périmètre de la mission, obligations réciproques, honoraires [à compléter], conditions de résiliation. Conforme aux normes de l'Ordre des Experts-Comptables.", categorie: "Juridique", difficulte: "Moyen" },
      { titre: "Prévisionnel de trésorerie", description: "Construire un prévisionnel de trésorerie sur 6 mois", prompt: "Crée un modèle de prévisionnel de trésorerie sur 6 mois pour une [type entreprise]. Colonnes : mois, encaissements (par source), décaissements (par catégorie), solde mensuel, solde cumulé. Ajoute des formules de calcul et des alertes si solde < [seuil].", categorie: "Analyse", difficulte: "Avancé" },
      { titre: "Email pédagogique client", description: "Expliquer un concept fiscal complexe de manière simple à un client", prompt: "Tu es expert-comptable. Rédige un email à un client TPE qui explique simplement [sujet fiscal, ex: la TVA intracommunautaire]. Maximum 300 mots, ton rassurant et pédagogique, avec un exemple chiffré concret et les prochaines étapes.", categorie: "Communication", difficulte: "Facile" }
    ]
  },
  "Juridique & Avocats": {
    icon: "⚖️",
    color: "#6B7C6E",
    categorie: "Services & Conseil",
    description: "Avocats, notaires, juristes d'entreprise",
    cas: [
      { titre: "Synthèse de jurisprudence", description: "Résumer rapidement une décision de justice et ses implications", prompt: "Tu es juriste. Synthétise cette décision [référence ou texte] en 200 mots max : faits, question juridique, solution retenue, portée pratique pour un praticien. Indique les articles de loi applicables.", categorie: "Recherche", difficulte: "Moyen" },
      { titre: "Vulgarisation juridique client", description: "Rendre une clause ou un concept juridique accessible au commun des mortels", prompt: "Tu es avocat pédagogue. Réécris cette clause contractuelle [coller clause] en langage simple et compréhensible pour un non-juriste. Garde le sens juridique exact mais utilise des mots courants et un exemple concret.", categorie: "Communication", difficulte: "Facile" },
      { titre: "Checklist conformité RGPD", description: "Générer une checklist de conformité RGPD adaptée à un secteur", prompt: "Crée une checklist de conformité RGPD pour une [type entreprise, ex: clinique médicale]. 20 points maximum, classés par priorité (critique/important/recommandé). Pour chaque point : action concrète, responsable suggéré, et référence au texte (article RGPD).", categorie: "Conformité", difficulte: "Moyen" },
      { titre: "Comparaison de clauses contractuelles", description: "Comparer deux versions d'un contrat et identifier les différences critiques", prompt: "Compare ces deux versions de contrat [coller V1 et V2]. Identifie : clauses modifiées (avec ancien/nouveau texte), clauses ajoutées, clauses supprimées. Pour chaque modification, évalue le niveau de risque (faible/moyen/élevé) et recommande d'accepter ou négocier.", categorie: "Analyse", difficulte: "Avancé" },
      { titre: "Email de mise en demeure", description: "Structurer un courrier de mise en demeure professionnel", prompt: "Rédige un projet de mise en demeure pour [situation : ex. impayé de facture]. Inclus : rappel des faits, fondement juridique (articles applicables), demande précise, délai accordé, conséquences en cas de non-exécution. Ton ferme mais professionnel.", categorie: "Rédaction", difficulte: "Moyen" },
      { titre: "Préparation d'audience", description: "Structurer les arguments et pièces pour une plaidoirie", prompt: "Tu es avocat. Prépare une trame d'argumentation pour une audience [type : ex. prud'hommes] concernant [situation]. Structure : exposé des faits (chronologique), fondements juridiques, jurisprudence pertinente, demandes, et réponses anticipées aux arguments adverses.", categorie: "Stratégie", difficulte: "Avancé" }
    ]
  },
  "Ressources Humaines": {
    icon: "👥",
    color: "#8C7C6E",
    categorie: "Gestion & Administration",
    description: "DRH, recruteurs, gestionnaires de paie",
    cas: [
      { titre: "Rédaction de fiche de poste", description: "Créer une fiche de poste complète et attractive en minutes", prompt: "Rédige une fiche de poste pour un(e) [intitulé] dans une [type entreprise] à [ville]. Inclus : mission principale, 5-7 responsabilités clés, compétences requises (techniques + soft skills), formation souhaitée, fourchette de rémunération [à adapter], et avantages. Ton professionnel et engageant.", categorie: "Recrutement", difficulte: "Facile" },
      { titre: "Grille d'entretien structurée", description: "Préparer une trame d'entretien objective et non-discriminatoire", prompt: "Crée une grille d'entretien structurée pour le poste de [intitulé]. 8-10 questions réparties entre : compétences techniques, soft skills, motivation, mise en situation. Pour chaque question : ce qu'on évalue, et critères de notation sur 5. Conforme au Code du travail (pas de questions discriminatoires).", categorie: "Recrutement", difficulte: "Moyen" },
      { titre: "Parcours d'intégration (onboarding)", description: "Concevoir un programme d'accueil sur 30/60/90 jours", prompt: "Crée un plan d'intégration 30/60/90 jours pour un(e) [poste] rejoignant une PME de [secteur]. Pour chaque phase : objectifs, actions, interlocuteurs clés, livrables attendus, et points de suivi. Inclus une checklist J-1 (matériel, accès, accueil).", categorie: "Management", difficulte: "Moyen" },
      { titre: "Analyse de climat social", description: "Concevoir un questionnaire de satisfaction collaborateurs", prompt: "Crée un questionnaire anonyme de climat social pour une entreprise de [taille] employés. 15 questions max couvrant : management, conditions de travail, communication, développement professionnel, équilibre vie pro/perso. Échelle de Likert 1-5 + 2 questions ouvertes. Conforme RGPD.", categorie: "QVT", difficulte: "Facile" },
      { titre: "Courrier de réponse candidature", description: "Rédiger des emails de refus respectueux et personnalisés", prompt: "Rédige 3 versions d'email de refus de candidature : 1) après tri CV (bref), 2) après entretien (personnalisé avec feedback constructif), 3) profil retenu en vivier. Ton empathique et professionnel. Chaque email doit valoriser le candidat et maintenir la marque employeur.", categorie: "Communication", difficulte: "Facile" },
      { titre: "Simulation d'entretien de recadrage", description: "Préparer un entretien managérial délicat avec arguments et ton appropriés", prompt: "Tu es coach RH. Aide-moi à préparer un entretien de recadrage avec un collaborateur concernant [problème : ex. retards répétés]. Structure : introduction bienveillante, exposé factuel, écoute active (questions à poser), plan d'action conjoint, conclusion positive. Rappelle le cadre légal.", categorie: "Management", difficulte: "Avancé" }
    ]
  },
  "Marketing & Communication": {
    icon: "📣",
    color: "#7B8C70",
    categorie: "Commerce & Marketing",
    description: "Responsables marketing, community managers, chargés de com'",
    cas: [
      { titre: "Stratégie de contenu trimestrielle", description: "Planifier une stratégie éditoriale multi-canal complète", prompt: "Tu es directeur marketing. Crée une stratégie de contenu sur 3 mois pour une [type entreprise] ciblant [persona]. Canaux : LinkedIn, Instagram, newsletter. Pour chaque mois : thème central, 4 idées de contenu par canal, KPI à suivre. Objectif : [objectif business].", categorie: "Stratégie", difficulte: "Moyen" },
      { titre: "Copywriting email séquence", description: "Écrire une séquence email de nurturing en 5 emails", prompt: "Crée une séquence de 5 emails de nurturing pour convertir un prospect [persona] intéressé par [offre]. Email 1 : valeur immédiate. Email 2 : preuve sociale. Email 3 : objection principale. Email 4 : urgence douce. Email 5 : dernière chance. Chaque email : objet accrocheur + corps < 200 mots + CTA clair.", categorie: "Emailing", difficulte: "Moyen" },
      { titre: "Brief créatif campagne", description: "Rédiger un brief créatif complet pour une agence ou un freelance", prompt: "Rédige un brief créatif pour une campagne [type : social ads / affichage / vidéo] pour [marque/produit]. Inclus : contexte, objectif, cible, message clé, ton & personnalité, contraintes techniques, livrables attendus, planning, et exemples d'inspiration.", categorie: "Création", difficulte: "Moyen" },
      { titre: "Analyse de persona", description: "Construire un persona marketing détaillé à partir de données terrain", prompt: "Crée un persona marketing complet pour [entreprise/produit]. Inclus : prénom fictif, âge, poste, frustrations quotidiennes (3), objectifs (3), canaux d'information préférés, objections à l'achat, phrase qu'il/elle dirait, et parcours d'achat typique.", categorie: "Stratégie", difficulte: "Facile" },
      { titre: "Audit de post LinkedIn", description: "Analyser et optimiser un post LinkedIn avant publication", prompt: "Analyse ce post LinkedIn [coller le post]. Évalue : accroche (1-10), structure, longueur, CTA, pertinence pour [cible]. Propose une version optimisée qui conserve le message mais améliore l'engagement. Explique chaque modification.", categorie: "Contenu", difficulte: "Facile" },
      { titre: "Script vidéo courte (Reels/TikTok)", description: "Écrire un script viral pour format court", prompt: "Écris un script de vidéo courte (30-60 sec) sur [sujet] pour [cible]. Structure : hook irrésistible (3 sec), problème identifié, solution en 3 étapes, CTA final. Ton [décontracté/expert/provocateur]. Ajoute les indications de tournage (cadrage, texte à l'écran).", categorie: "Contenu", difficulte: "Facile" }
    ]
  },
  "Commercial & Vente": {
    icon: "🤝",
    color: "#6E8C7C",
    categorie: "Commerce & Marketing",
    description: "Commerciaux, business developers, SDR/BDR",
    cas: [
      { titre: "Email de prospection à froid", description: "Rédiger un email de prospection personnalisé qui obtient des réponses", prompt: "Tu es commercial B2B. Rédige un email de prospection à froid pour [persona/poste] dans le secteur [secteur]. Objet < 6 mots. Corps < 120 mots. Structure : personnalisation (1 phrase sur leur entreprise), problème identifié, valeur proposée en 1 phrase, CTA simple (question ouverte). Pas de pièce jointe, pas de lien.", categorie: "Prospection", difficulte: "Facile" },
      { titre: "Préparation de rendez-vous client", description: "Créer un briefing complet avant un RDV commercial", prompt: "Prépare un brief de rendez-vous commercial avec [nom entreprise], secteur [secteur], interlocuteur [poste]. Inclus : résumé entreprise (activité, taille, enjeux), questions de découverte (5), objections probables et réponses, proposition de valeur adaptée, et prochaines étapes à proposer.", categorie: "Closing", difficulte: "Moyen" },
      { titre: "Traitement des objections", description: "Construire un playbook d'objections avec réponses structurées", prompt: "Crée un playbook des 10 objections commerciales les plus fréquentes pour [produit/service]. Pour chaque objection : reformulation empathique, question de relance, argument factuel, preuve sociale, et phrase de transition vers le closing.", categorie: "Closing", difficulte: "Moyen" },
      { titre: "Proposition commerciale express", description: "Structurer une proposition commerciale en 30 minutes", prompt: "Rédige une proposition commerciale pour [client] concernant [offre]. Structure : contexte et enjeux du client, solution proposée (détaillée), bénéfices concrets (chiffrés si possible), méthodologie, planning, investissement [à compléter], conditions. Ton professionnel et orienté résultats.", categorie: "Closing", difficulte: "Moyen" },
      { titre: "Relance intelligente post-RDV", description: "Rédiger un email de suivi qui fait avancer le deal", prompt: "Rédige un email de suivi après un RDV commercial avec [interlocuteur]. Résume les 3 points clés discutés, rappelle la valeur identifiée pour leur situation, propose une prochaine étape concrète avec date. Ton : professionnel, pas vendeur, orienté partenariat. < 150 mots.", categorie: "Prospection", difficulte: "Facile" },
      { titre: "Analyse de pipeline commercial", description: "Structurer une revue de pipeline avec insights actionnables", prompt: "Tu es directeur commercial. Analyse ce pipeline [coller données] et produis : répartition par étape du funnel, deals à risque (critères : inactivité > 15j, pas de prochaine action), prévision de closing du mois, et 3 actions prioritaires pour débloquer le CA.", categorie: "Pilotage", difficulte: "Avancé" }
    ]
  },
  "Santé & Médical": {
    icon: "🩺",
    color: "#7C8B7A",
    categorie: "Santé & Social",
    description: "Médecins, pharmaciens, infirmiers, professionnels de santé",
    cas: [
      { titre: "Fiche patient vulgarisée", description: "Expliquer un diagnostic ou un traitement en langage patient", prompt: "Tu es médecin pédagogue. Explique [pathologie/traitement] à un patient non-médical. Maximum 200 mots. Utilise des analogies simples, évite le jargon. Inclus : ce que c'est, pourquoi ça arrive, ce qu'on va faire, ce que le patient doit faire, et quand reconsulter.", categorie: "Communication", difficulte: "Facile" },
      { titre: "Protocole de suivi patient", description: "Structurer un protocole de suivi pour une pathologie chronique", prompt: "Crée un protocole de suivi pour un patient atteint de [pathologie]. Inclus : fréquence des consultations, examens à programmer, paramètres à surveiller, seuils d'alerte, et conseils hygiéno-diététiques. Format checklist utilisable en consultation.", categorie: "Clinique", difficulte: "Moyen" },
      { titre: "Rédaction de compte-rendu médical", description: "Structurer un compte-rendu de consultation standardisé", prompt: "Rédige un modèle de compte-rendu de consultation pour [spécialité]. Sections : motif, antécédents pertinents, examen clinique, examens complémentaires, diagnostic/hypothèses, conduite à tenir, ordonnance (structure), et prochain RDV. Format professionnel standardisé.", categorie: "Administratif", difficulte: "Moyen" },
      { titre: "Formation patient éducation thérapeutique", description: "Créer un support d'éducation thérapeutique illustré", prompt: "Crée un programme d'éducation thérapeutique de 4 séances pour des patients [pathologie, ex: diabète type 2]. Pour chaque séance : objectif pédagogique, contenu clé, activité interactive, support à remettre, et questions d'évaluation. Langage adapté niveau grand public.", categorie: "Éducation", difficulte: "Moyen" },
      { titre: "Veille scientifique résumée", description: "Synthétiser un article scientifique en points clés actionnables", prompt: "Résume cet article scientifique [coller abstract ou texte] en 5 bullet points : question de recherche, méthodologie, résultats principaux, limites, et impact sur la pratique clinique quotidienne. Indique le niveau de preuve.", categorie: "Recherche", difficulte: "Avancé" }
    ]
  },
  "Éducation & Formation": {
    icon: "🎓",
    color: "#7A8C6E",
    categorie: "Éducation",
    description: "Enseignants, formateurs, ingénieurs pédagogiques",
    cas: [
      { titre: "Plan de cours structuré", description: "Concevoir un plan de cours complet avec objectifs pédagogiques", prompt: "Crée un plan de cours de [durée] sur [sujet] pour un public de [niveau/profil]. Structure : objectifs pédagogiques (taxonomie de Bloom), prérequis, déroulé séquencé (introduction, apports, exercices, synthèse), supports nécessaires, et évaluation.", categorie: "Ingénierie", difficulte: "Moyen" },
      { titre: "Quiz d'évaluation adapté", description: "Générer un quiz avec différents niveaux de difficulté", prompt: "Crée un quiz de 15 questions sur [sujet] pour [niveau]. Répartition : 5 faciles (mémorisation), 5 moyennes (compréhension/application), 5 difficiles (analyse/synthèse). Format QCM avec 4 choix. Inclus le corrigé avec explication pour chaque réponse.", categorie: "Évaluation", difficulte: "Facile" },
      { titre: "Étude de cas pédagogique", description: "Créer une étude de cas réaliste pour mise en situation", prompt: "Crée une étude de cas pédagogique sur [thème] pour des [apprenants]. Contexte réaliste (entreprise fictive), problématique claire, données à analyser, 5 questions progressives allant de l'analyse au plan d'action. Inclus un corrigé indicatif pour le formateur.", categorie: "Ingénierie", difficulte: "Moyen" },
      { titre: "Différenciation pédagogique", description: "Adapter un cours pour différents profils d'apprenants", prompt: "J'enseigne [matière] à une classe de [niveau] avec des profils variés. Propose 3 versions d'une activité sur [sujet] : 1) apprenant en difficulté (étayage renforcé), 2) niveau attendu, 3) apprenant avancé (approfondissement). Même objectif pédagogique, moyens adaptés.", categorie: "Pédagogie", difficulte: "Moyen" },
      { titre: "Feedback constructif automatisé", description: "Rédiger des retours personnalisés sur les travaux des apprenants", prompt: "Tu es formateur bienveillant. Voici le travail d'un apprenant [coller texte]. Rédige un feedback constructif : 2 points positifs précis, 2 axes d'amélioration avec suggestions concrètes, et 1 encouragement. Ton motivant, jamais dévalorisant. < 150 mots.", categorie: "Évaluation", difficulte: "Facile" },
      { titre: "Scénario de serious game", description: "Concevoir un jeu pédagogique engageant sur un sujet complexe", prompt: "Conçois un serious game de 45 minutes sur [sujet] pour [public]. Scénario narratif engageant, 4-5 étapes avec choix à faire, mécaniques de points/badges, débriefing pédagogique. L'apprenant doit mobiliser [compétences visées]. Jouable en groupe de 4.", categorie: "Innovation", difficulte: "Avancé" }
    ]
  },
  "Artisanat & BTP": {
    icon: "🔨",
    color: "#8B7B6B",
    categorie: "Industrie & Technique",
    description: "Artisans, entreprises du bâtiment, architectes",
    cas: [
      { titre: "Devis détaillé structuré", description: "Générer un devis professionnel avec postes détaillés", prompt: "Crée un modèle de devis pour des travaux de [type : ex. rénovation salle de bain]. Postes détaillés : démolition, plomberie, électricité, revêtements, équipements. Pour chaque poste : description, quantité, prix unitaire [à adapter], sous-total. Inclus conditions générales et mentions légales obligatoires.", categorie: "Administratif", difficulte: "Facile" },
      { titre: "Planning chantier optimisé", description: "Organiser un planning de chantier avec dépendances entre corps de métier", prompt: "Crée un planning de chantier pour [type travaux] sur [durée estimée]. Liste les phases chronologiques, les corps de métier intervenant à chaque phase, les dépendances (ex: plomberie avant carrelage), et les points de contrôle. Format Gantt simplifié.", categorie: "Organisation", difficulte: "Moyen" },
      { titre: "Réponse à un avis client négatif", description: "Rédiger une réponse professionnelle à un avis Google négatif", prompt: "Un client a laissé cet avis négatif sur Google [coller avis]. Rédige une réponse professionnelle : remercie pour le retour, montre de l'empathie, explique factuellement sans accuser, propose une solution, invite au contact direct. < 100 mots. Ton calme et constructif.", categorie: "Communication", difficulte: "Facile" },
      { titre: "Fiche sécurité chantier", description: "Rédiger une fiche de prévention des risques pour un chantier", prompt: "Crée une fiche de prévention des risques pour un chantier de [type travaux]. Identifie les 8 risques principaux, pour chacun : mesure de prévention, EPI requis, conduite en cas d'accident. Conforme au Code du travail. Format affichage chantier (clair, visuel).", categorie: "Sécurité", difficulte: "Moyen" },
      { titre: "Email de relance impayé", description: "Rédiger des relances progressives pour factures impayées", prompt: "Rédige 3 niveaux de relance pour facture impayée d'un chantier : 1) rappel amiable J+15 (cordial), 2) relance ferme J+30 (mention pénalités), 3) mise en demeure J+45 (cadre légal, délai 8 jours). Chaque email < 150 mots. Mentions légales incluses.", categorie: "Administratif", difficulte: "Facile" }
    ]
  },
  "Restauration & Hôtellerie": {
    icon: "🍽️",
    color: "#7C7B6E",
    categorie: "Commerce & Marketing",
    description: "Restaurateurs, hôteliers, traiteurs, chefs",
    cas: [
      { titre: "Création de menu saisonnier", description: "Concevoir un menu équilibré et rentable selon la saison", prompt: "Tu es chef cuisinier. Crée un menu [déjeuner/dîner] de saison [saison] pour un restaurant [type : bistrot/gastronomique/végétarien] à [ville]. Entrée, plat, dessert. Pour chaque plat : nom accrocheur, description appétissante (2 lignes), allergènes, et estimation food cost. Objectif marge > 70%.", categorie: "Création", difficulte: "Moyen" },
      { titre: "Réponse avis TripAdvisor/Google", description: "Répondre professionnellement aux avis en ligne", prompt: "Rédige 3 modèles de réponses aux avis en ligne : 1) avis 5 étoiles (remerciement chaleureux + invitation retour), 2) avis 3 étoiles (remerciement + question sur l'amélioration), 3) avis 1 étoile (empathie + explication + invitation contact privé). Personnalisables. < 80 mots chacun.", categorie: "Communication", difficulte: "Facile" },
      { titre: "Post Instagram food styling", description: "Écrire des captions Instagram qui donnent faim", prompt: "Écris 5 captions Instagram pour un restaurant [type] à [ville]. Chaque caption : accroche émotionnelle, description sensorielle du plat (textures, parfums), storytelling (origine, chef, saison), CTA (réservation), 10 hashtags pertinents. Ton : gourmand et authentique.", categorie: "Marketing", difficulte: "Facile" },
      { titre: "Procédure HACCP simplifiée", description: "Créer des fiches de contrôle hygiène pour l'équipe", prompt: "Crée une checklist HACCP quotidienne pour un restaurant de [taille] couverts. Points de contrôle : réception marchandises, températures (frigo, congélateur, plats), nettoyage, traçabilité, hygiène du personnel. Format tableau A4 imprimable avec cases à cocher et espaces température.", categorie: "Conformité", difficulte: "Moyen" },
      { titre: "Formation express nouveau serveur", description: "Créer un guide d'accueil pour un nouveau membre de l'équipe", prompt: "Crée un guide de formation express (2 jours) pour un nouveau serveur dans un restaurant [type]. Jour 1 : connaissance carte, service, hygiène. Jour 2 : caisse, gestion réclamations, vente additionnelle. Format mémo de poche, phrases clés, et 5 scénarios de mise en situation.", categorie: "Management", difficulte: "Facile" }
    ]
  },
  "Médias & Journalisme": {
    icon: "📰",
    color: "#6E7C8C",
    categorie: "Création & Médias",
    description: "Journalistes, rédacteurs, producteurs de contenu",
    cas: [
      { titre: "Angle éditorial original", description: "Trouver des angles inédits sur un sujet d'actualité", prompt: "Tu es rédacteur en chef. Propose 5 angles éditoriaux originaux sur [sujet d'actualité]. Pour chaque angle : titre accrocheur, angle (pourquoi c'est différent), sources à contacter, et format recommandé (enquête, interview, data, opinion, reportage).", categorie: "Éditorial", difficulte: "Facile" },
      { titre: "Réécriture multi-format", description: "Adapter un article long en formats courts pour différents canaux", prompt: "Voici un article de 1500 mots [coller]. Décline-le en : 1) résumé 280 caractères (Twitter/X), 2) post LinkedIn 500 caractères, 3) script audio 90 secondes, 4) 5 bullet points pour newsletter, 5) accroche push notification. Garde le message clé intact.", categorie: "Production", difficulte: "Moyen" },
      { titre: "Guide d'interview structuré", description: "Préparer des questions d'interview percutantes", prompt: "Prépare un guide d'interview de 30 minutes avec [type interlocuteur] sur [sujet]. 10 questions progressives : 2 d'introduction (mettre à l'aise), 4 de fond (aller au cœur), 2 de relance (challenger), 2 de conclusion (vision/engagement). Évite les questions fermées.", categorie: "Production", difficulte: "Moyen" },
      { titre: "Fact-checking structuré", description: "Méthodologie de vérification d'une information", prompt: "Tu es fact-checker. Voici une affirmation [coller]. Propose une méthodologie de vérification en 5 étapes : sources primaires à consulter, données publiques à vérifier, experts à contacter, pièges classiques sur ce sujet, et modèle de conclusion (vrai/faux/partiellement vrai avec nuance).", categorie: "Vérification", difficulte: "Avancé" },
      { titre: "Titre A/B testing", description: "Générer des variantes de titres pour maximiser le clic", prompt: "Voici un article sur [sujet]. Propose 10 variantes de titres répartis en : 2 informatifs (factuel), 2 émotionnels (storytelling), 2 questionnement (curiosité), 2 data-driven (chiffre clé), 2 provocateurs (prise de position). Maximum 65 caractères chacun.", categorie: "Éditorial", difficulte: "Facile" }
    ]
  },
  "Agriculture": {
    icon: "🌾",
    color: "#8C8B6E",
    categorie: "Industrie & Technique",
    description: "Agriculteurs, viticulteurs, maraîchers",
    cas: [
      { titre: "Plan de culture saisonnier", description: "Organiser les rotations et calendrier de semis/récoltes", prompt: "Tu es conseiller agricole. Crée un plan de culture sur 12 mois pour une exploitation de [surface] en [région]. Cultures : [lister]. Pour chaque culture : date semis, interventions clés, date récolte, rotation recommandée. Tiens compte du climat local et des associations favorables.", categorie: "Production", difficulte: "Moyen" },
      { titre: "Dossier de subvention PAC", description: "Structurer un dossier de demande d'aide PAC ou régionale", prompt: "Aide-moi à structurer un dossier de demande de subvention [type aide : PAC/PCAE/aide régionale] pour mon exploitation de [type]. Checklist des pièces justificatives, plan de financement à remplir, argumentaire économique et environnemental. Mentionne les critères d'éligibilité.", categorie: "Administratif", difficulte: "Avancé" },
      { titre: "Diagnostic phytosanitaire", description: "Identifier un problème de culture et proposer des solutions", prompt: "Je suis agriculteur. Ma culture de [plante] présente ces symptômes : [décrire]. Propose un diagnostic différentiel (3 causes possibles), pour chaque cause : traitement bio et conventionnel, prévention, et seuil d'intervention. Référence aux pratiques de lutte intégrée.", categorie: "Technique", difficulte: "Moyen" },
      { titre: "Communication vente directe", description: "Promouvoir la vente directe et les circuits courts", prompt: "Crée un kit de communication pour lancer la vente directe sur mon exploitation [type]. Inclus : texte site web (page d'accueil), 3 posts Facebook, 1 affiche A3 pour le marché, et un email d'annonce pour les voisins/commune. Ton authentique, local, anti-marketing.", categorie: "Marketing", difficulte: "Facile" },
      { titre: "Registre phytosanitaire digital", description: "Structurer le registre réglementaire des traitements", prompt: "Crée un modèle de registre phytosanitaire conforme à la réglementation française. Colonnes : date, parcelle, culture, ravageur/maladie, produit utilisé (nom commercial + substance active), dose/ha, DAR, applicateur, conditions météo. Format tableau imprimable.", categorie: "Conformité", difficulte: "Moyen" }
    ]
  },
  "Transport & Logistique": {
    icon: "🚚",
    color: "#6E7B8C",
    categorie: "Industrie & Technique",
    description: "Transporteurs, logisticiens, responsables supply chain",
    cas: [
      { titre: "Optimisation de tournées", description: "Planifier des itinéraires de livraison optimaux", prompt: "Tu es responsable logistique. Voici mes points de livraison du jour [lister adresses/villes]. Propose un itinéraire optimisé pour minimiser le kilométrage total. Tiens compte : fenêtres de livraison, temps de déchargement (15 min/arrêt), pause obligatoire (45 min après 4h30). Estime le temps total.", categorie: "Opérations", difficulte: "Moyen" },
      { titre: "Tableau de bord KPI transport", description: "Définir les indicateurs clés de performance logistique", prompt: "Crée un tableau de bord KPI pour une entreprise de transport de [type]. 10 indicateurs essentiels avec : définition, formule de calcul, fréquence de mesure, cible recommandée, et seuil d'alerte. Catégories : coût, qualité, délai, sécurité, environnement.", categorie: "Pilotage", difficulte: "Moyen" },
      { titre: "Procédure de réception marchandises", description: "Standardiser le process de réception en entrepôt", prompt: "Rédige une procédure de réception de marchandises pour un entrepôt de [type]. Étapes : contrôle documentaire, inspection physique, gestion des anomalies/litiges, mise en stock. Format SOP (Standard Operating Procedure) avec checklist, photos types des défauts courants.", categorie: "Qualité", difficulte: "Moyen" },
      { titre: "Gestion de litige transporteur", description: "Rédiger une réclamation suite à un incident de transport", prompt: "Rédige une lettre de réclamation à un transporteur pour [type incident : casse/retard/perte]. Inclus : référence commande, description factuelle, préjudice subi (chiffré), pièces justificatives à joindre, demande (remplacement/remboursement), et délai de réponse. Conforme CMR.", categorie: "Juridique", difficulte: "Moyen" },
      { titre: "Plan de continuité logistique", description: "Anticiper les risques et prévoir des plans B", prompt: "Crée un plan de continuité d'activité logistique pour [type entreprise]. Identifie 5 risques majeurs (fournisseur défaillant, grève, panne système, pic imprévu, catastrophe). Pour chaque risque : probabilité, impact, plan B, responsable, et contact de secours.", categorie: "Stratégie", difficulte: "Avancé" }
    ]
  },
  "Conseil & Consulting": {
    icon: "💡",
    color: "#7B7C8C",
    categorie: "Services & Conseil",
    description: "Consultants, coaches, formateurs indépendants",
    cas: [
      { titre: "Proposition de mission structurée", description: "Rédiger une proposition de mission consultant percutante", prompt: "Rédige une proposition de mission de conseil pour [client type] sur [sujet]. Structure : compréhension du contexte, diagnostic préliminaire, approche méthodologique (phases), livrables, planning, équipe, références similaires, investissement [à compléter]. Max 4 pages. Ton expert mais accessible.", categorie: "Commercial", difficulte: "Moyen" },
      { titre: "Framework de diagnostic", description: "Créer une grille de diagnostic rapide pour un nouveau client", prompt: "Crée un framework de diagnostic en 20 questions pour évaluer la maturité [sujet : digital/IA/RSE/management] d'une PME. Questions réparties en 4 axes. Système de scoring sur 5 par question. Synthèse automatique avec niveau global et 3 priorités. Format utilisable en 1er RDV.", categorie: "Méthodologie", difficulte: "Moyen" },
      { titre: "Slide deck de restitution", description: "Structurer une présentation de restitution de mission", prompt: "Crée le plan de slides pour une restitution de mission de conseil sur [sujet] auprès du CODIR de [type entreprise]. 15 slides max : rappel contexte, méthodologie, constats clés (données), recommandations priorisées (quick wins vs structurel), roadmap, et next steps.", categorie: "Livrable", difficulte: "Moyen" },
      { titre: "Post LinkedIn thought leadership", description: "Écrire un post LinkedIn qui positionne votre expertise", prompt: "Tu es consultant expert en [domaine]. Écris un post LinkedIn de 1200 caractères qui partage un insight contre-intuitif issu de ta pratique terrain. Structure : accroche provocatrice, observation terrain, analyse, leçon à retenir, question ouverte. Ton : expert mais pas arrogant.", categorie: "Visibilité", difficulte: "Facile" },
      { titre: "Template de compte-rendu d'atelier", description: "Standardiser les livrables post-atelier collaboratif", prompt: "Crée un template de compte-rendu d'atelier collaboratif. Sections : participants, objectifs, résumé des échanges par thème, décisions prises, actions (qui/quoi/quand), points de blocage, et prochaines étapes. Format professionnel, prêt à envoyer au client. < 2 pages.", categorie: "Livrable", difficulte: "Facile" }
    ]
  },
  "E-commerce & Retail": {
    icon: "🛒",
    color: "#8C7B7B",
    categorie: "Commerce & Marketing",
    description: "E-commerçants, responsables de boutique, category managers",
    cas: [
      { titre: "Fiche produit optimisée SEO", description: "Rédiger des fiches produit qui convertissent et se positionnent", prompt: "Rédige une fiche produit SEO pour [produit]. Structure : titre optimisé (mot-clé + bénéfice), description courte (50 mots, USP), description longue (200 mots, storytelling + technique), bullet points (5 bénéfices), mots-clés secondaires à intégrer. Ton adapté à [cible].", categorie: "Contenu", difficulte: "Facile" },
      { titre: "Séquence email panier abandonné", description: "Récupérer les ventes perdues avec une séquence automatisée", prompt: "Crée une séquence de 3 emails pour panier abandonné. Email 1 (H+1) : rappel doux. Email 2 (H+24) : bénéfice + preuve sociale. Email 3 (H+72) : urgence + incitation (livraison offerte). Chaque email : objet, preview text, corps < 100 mots, CTA. Ton amical, pas agressif.", categorie: "Conversion", difficulte: "Moyen" },
      { titre: "Analyse de reviews clients", description: "Extraire des insights produit à partir des avis clients", prompt: "Voici 20 avis clients sur [produit] [coller avis]. Analyse et produis : top 3 points positifs récurrents, top 3 irritants, suggestions d'amélioration produit, phrases clés à réutiliser en marketing, et note de sentiment global. Format rapport actionnable.", categorie: "Analyse", difficulte: "Moyen" },
      { titre: "Plan de merchandising saisonnier", description: "Planifier la mise en avant produit par saison", prompt: "Crée un plan de merchandising pour un e-commerce de [secteur] sur [saison/période]. Inclus : sélection de produits phares, thématiques visuelles, promotions suggérées, planning des bannières, et cross-selling recommandé. Tiens compte des temps forts (soldes, fêtes, événements).", categorie: "Stratégie", difficulte: "Moyen" },
      { titre: "Script chatbot service client", description: "Configurer les réponses automatiques du chatbot", prompt: "Crée l'arbre de décision d'un chatbot pour un e-commerce de [secteur]. Couvre les 8 demandes les plus fréquentes : suivi commande, retour/remboursement, taille/conseil, disponibilité, livraison, paiement, réclamation, contact humain. Pour chaque branche : 2-3 niveaux de questions + réponse finale.", categorie: "Service", difficulte: "Moyen" }
    ]
  },
  "Industrie & Production": {
    icon: "🏭",
    color: "#7C6E8C",
    categorie: "Industrie & Technique",
    description: "Responsables production, qualité, maintenance industrielle",
    cas: [
      { titre: "Gamme de fabrication", description: "Structurer une gamme de fabrication détaillée", prompt: "Crée une gamme de fabrication pour [produit]. Pour chaque opération : numéro, description, poste de travail, outillage requis, temps standard, points de contrôle qualité, et critères d'acceptation. Format compatible avec un ERP. Inclus les opérations de contrôle intermédiaire.", categorie: "Production", difficulte: "Avancé" },
      { titre: "Plan de maintenance préventive", description: "Planifier la maintenance des équipements critiques", prompt: "Crée un plan de maintenance préventive annuel pour [type équipement]. Détaille : interventions par fréquence (quotidien/hebdo/mensuel/annuel), pièces d'usure à contrôler, critères de remplacement, durée estimée, et compétences requises. Format planning visuel.", categorie: "Maintenance", difficulte: "Moyen" },
      { titre: "Rapport 8D résolution problème", description: "Structurer une démarche 8D suite à un défaut qualité", prompt: "Guide-moi dans la rédaction d'un rapport 8D pour [problème qualité détecté]. Pour chaque étape (D1 à D8) : questions à se poser, outils recommandés (Ishikawa, 5 pourquoi, Pareto), et template de rédaction. Inclus la section actions correctives et préventives.", categorie: "Qualité", difficulte: "Avancé" },
      { titre: "Fiche de poste opérateur", description: "Rédiger une fiche de poste opérateur avec consignes sécurité", prompt: "Rédige une fiche de poste pour un opérateur [machine/process]. Inclus : missions, compétences techniques, consignes de sécurité (EPI, gestes interdits, procédure d'urgence), cadence attendue, et critères qualité. Format affichable au poste de travail, clair et visuel.", categorie: "Organisation", difficulte: "Moyen" },
      { titre: "Indicateurs TRS/OEE", description: "Mettre en place le suivi de performance machines", prompt: "Crée un tableau de suivi TRS (Taux de Rendement Synthétique) pour une ligne de production de [type]. Définitions et formules : disponibilité, performance, qualité. Modèle de saisie quotidienne, calcul automatique, seuils cibles, et actions correctives par type de perte.", categorie: "Pilotage", difficulte: "Avancé" }
    ]
  },
  "Gestion de Patrimoine": {
    icon: "💰",
    color: "#8C8B7B",
    categorie: "Services & Conseil",
    description: "CGP, conseillers financiers, banquiers privés",
    cas: [
      { titre: "Bilan patrimonial structuré", description: "Produire un bilan patrimonial complet et visuel", prompt: "Crée un modèle de bilan patrimonial pour un client [profil : cadre/dirigeant/retraité]. Sections : actifs (immobilier, financier, professionnel), passifs (emprunts), revenus/charges, fiscalité, protection sociale (prévoyance, retraite), et transmission. Format professionnel avec synthèse visuelle.", categorie: "Analyse", difficulte: "Moyen" },
      { titre: "Lettre de préconisation", description: "Rédiger une lettre de préconisation conforme DDA", prompt: "Rédige une lettre de préconisation pour un client souhaitant [objectif : ex. préparer sa retraite] avec [budget mensuel]. Inclus : rappel du profil et objectifs, analyse de l'existant, préconisations argumentées (2-3 solutions), avantages/risques de chaque solution, et clause de non-garantie. Conforme DDA.", categorie: "Réglementaire", difficulte: "Avancé" },
      { titre: "Comparatif produits d'épargne", description: "Comparer des enveloppes fiscales pour un client", prompt: "Compare pour un client [profil fiscal : TMI 30%] les enveloppes suivantes : assurance-vie, PER, PEA, SCPI en direct. Critères : fiscalité à l'entrée, pendant, et à la sortie, liquidité, rendement moyen, plafond, transmission. Format tableau comparatif clair.", categorie: "Conseil", difficulte: "Moyen" },
      { titre: "Email de suivi client régulier", description: "Maintenir la relation avec des points de situation périodiques", prompt: "Rédige un email de point annuel à un client patrimonial. Rappelle ses objectifs initiaux, résume les performances de ses placements [à adapter], signale les évolutions fiscales impactantes, et propose un RDV de réajustement. Ton : professionnel, attentionné, sans jargon. < 200 mots.", categorie: "Relation client", difficulte: "Facile" },
      { titre: "Simulation fiscale simplifiée", description: "Expliquer l'impact fiscal d'un investissement au client", prompt: "Explique à un client non-expert l'impact fiscal d'un investissement en [dispositif : ex. LMNP/Pinel/PER] pour un montant de [montant]. Détaille : mécanisme fiscal, économie d'impôt annuelle estimée, durée d'engagement, risques, et conditions à respecter. Utilise un exemple chiffré concret.", categorie: "Pédagogie", difficulte: "Moyen" }
    ]
  },
  "Design & Création": {
    icon: "🎨",
    color: "#8C6E7C",
    categorie: "Création & Médias",
    description: "Graphistes, UX designers, directeurs artistiques",
    cas: [
      { titre: "Brief créatif auto-généré", description: "Transformer une demande client vague en brief structuré", prompt: "Le client dit : '[coller demande vague]'. Transforme ça en brief créatif structuré : objectif, cible, message principal, ton/personnalité, références visuelles à explorer, contraintes techniques, livrables attendus, et 3 questions à poser au client avant de commencer.", categorie: "Process", difficulte: "Facile" },
      { titre: "Exploration de directions artistiques", description: "Proposer des pistes créatives variées au client", prompt: "Propose 3 directions artistiques distinctes pour [projet : ex. identité visuelle d'une marque de thé bio]. Pour chaque direction : nom de la piste, moodboard textuel (couleurs, typos, visuels), justification stratégique, et risques/limites. Les 3 pistes doivent être radicalement différentes.", categorie: "Création", difficulte: "Moyen" },
      { titre: "UX writing microcopy", description: "Rédiger le microcopy d'une interface utilisateur", prompt: "Rédige le microcopy pour [type interface : ex. app de livraison de repas]. Couvre : boutons CTA (5), messages d'erreur (5), états vides (3), notifications push (3), et onboarding (3 écrans). Ton : [amical/professionnel/décalé]. Chaque texte < 15 mots. Priorise la clarté.", categorie: "UX", difficulte: "Moyen" },
      { titre: "Présentation portfolio client", description: "Structurer la présentation d'un projet en portfolio", prompt: "Crée le texte de présentation d'un projet [type] pour mon portfolio. Structure : contexte client (2 phrases), problématique, approche créative, processus (3 étapes), résultats (métriques si possible), et témoignage client (à adapter). Ton professionnel mais personnel. < 300 mots.", categorie: "Communication", difficulte: "Facile" },
      { titre: "Audit UX heuristique", description: "Réaliser un audit rapide d'interface selon les heuristiques de Nielsen", prompt: "Tu es UX researcher. Voici la description de l'interface [décrire ou coller capture]. Réalise un audit basé sur les 10 heuristiques de Nielsen. Pour chaque heuristique : score (1-5), problème identifié (si < 4), recommandation concrète, et niveau de sévérité (critique/majeur/mineur).", categorie: "Analyse", difficulte: "Avancé" }
    ]
  }
};

const CATEGORIES = ["Tous", "Services & Conseil", "Commerce & Marketing", "Gestion & Administration", "Industrie & Technique", "Santé & Social", "Éducation", "Création & Médias"];

const SAFETY_REMINDERS = [
  "⚠️ Ne jamais partager de données personnelles, confidentielles ou sensibles dans un prompt IA.",
  "🔍 Toujours vérifier et valider les réponses de l'IA — elle peut produire des informations incorrectes (hallucinations).",
  "📋 L'IA est un assistant, pas un expert certifié. Les décisions finales vous appartiennent toujours.",
  "🔒 Vérifiez la politique de confidentialité de l'outil IA utilisé (conservation des données, RGPD).",
  "⚖️ En contexte réglementé (juridique, médical, financier), faites toujours valider par un professionnel qualifié.",
  "🧠 Restez critique : l'IA reflète les biais de ses données d'entraînement.",
  "📝 Documentez vos usages IA pour la traçabilité et la conformité (AI Act européen)."
];

const CopyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const ChevronDown = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);
const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const MinusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

export default function GuideIAMetiers() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [selectedMetier, setSelectedMetier] = useState(null);
  const [expandedCas, setExpandedCas] = useState(null);
  const [savedItems, setSavedItems] = useState([]);
  const [copiedPrompt, setCopiedPrompt] = useState(null);
  const [showExport, setShowExport] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const detailRef = useRef(null);

  const filteredMetiers = Object.entries(PROFESSIONS_DATA).filter(([name, data]) => {
    const catMatch = selectedCategory === "Tous" || data.categorie === selectedCategory;
    const searchMatch = !searchTerm || name.toLowerCase().includes(searchTerm.toLowerCase()) || data.description.toLowerCase().includes(searchTerm.toLowerCase());
    return catMatch && searchMatch;
  });

  const toggleSaved = (metierName, casIndex) => {
    const key = `${metierName}::${casIndex}`;
    setSavedItems(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  };

  const copyPrompt = (prompt, id) => {
    navigator.clipboard.writeText(prompt);
    setCopiedPrompt(id);
    setTimeout(() => setCopiedPrompt(null), 2000);
  };

  const handleSelectMetier = (name) => {
    setSelectedMetier(name === selectedMetier ? null : name);
    setExpandedCas(null);
    if (name !== selectedMetier) {
      setTimeout(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    }
  };

  const exportGuide = () => {
    let text = "═══════════════════════════════════════════\n  GUIDE DE TERRAIN — CAS D'USAGE IA PAR MÉTIER\n═══════════════════════════════════════════\n\n";
    text += `Exporté le ${new Date().toLocaleDateString("fr-FR")}\n\n`;
    const grouped = {};
    savedItems.forEach(key => {
      const [metier, idx] = key.split("::");
      if (!grouped[metier]) grouped[metier] = [];
      grouped[metier].push(parseInt(idx));
    });
    Object.entries(grouped).forEach(([metier, indices]) => {
      const data = PROFESSIONS_DATA[metier];
      text += `\n${"─".repeat(45)}\n${data.icon}  ${metier.toUpperCase()}\n${data.description}\n${"─".repeat(45)}\n\n`;
      indices.forEach(idx => {
        const cas = data.cas[idx];
        text += `▸ ${cas.titre}\n  ${cas.description}\n  Catégorie: ${cas.categorie} | Difficulté: ${cas.difficulte}\n\n  PROMPT :\n  ┌${"─".repeat(43)}┐\n`;
        cas.prompt.match(/.{1,41}/g)?.forEach(line => { text += `  │ ${line.padEnd(41)} │\n`; });
        text += `  └${"─".repeat(43)}┘\n\n`;
      });
    });
    text += `\n${"═".repeat(45)}\n  RAPPELS DE SÉCURITÉ & BONNES PRATIQUES\n${"═".repeat(45)}\n\n`;
    SAFETY_REMINDERS.forEach(r => { text += `${r}\n\n`; });
    text += `\n─── Généré par le Guide IA Métiers — The French Bot ───\n`;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "guide-terrain-ia-metiers.txt"; a.click();
    URL.revokeObjectURL(url);
    setShowExport(false);
  };

  const metierData = selectedMetier ? PROFESSIONS_DATA[selectedMetier] : null;
  const casCategories = metierData ? [...new Set(metierData.cas.map(c => c.categorie))] : [];

  return (
    <div style={{ minHeight: "100vh", background: "#FAF7F2", fontFamily: "'Georgia', 'Palatino', serif", color: "#3A3A32" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=Source+Sans+3:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .fade-in { animation: fadeIn 0.4s ease-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .slide-up { animation: slideUp 0.5s ease-out; }
        .metier-card { transition: all 0.3s ease; cursor: pointer; }
        .metier-card:hover { transform: translateY(-4px); box-shadow: 0 8px 30px rgba(0,0,0,0.08); }
        .cat-pill { transition: all 0.25s ease; cursor: pointer; border: none; }
        .cat-pill:hover { transform: scale(1.03); }
        .cas-bar { transition: all 0.3s ease; cursor: pointer; }
        .cas-bar:hover { transform: translateX(4px); }
        .prompt-box { background: #F5F0E8; border-left: 3px solid #7C8C6E; padding: 16px; border-radius: 0 8px 8px 0; font-family: 'Source Sans 3', sans-serif; font-size: 13.5px; line-height: 1.7; color: #4A4A40; white-space: pre-wrap; }
        .copy-btn, .save-btn { transition: all 0.2s ease; }
        .copy-btn:hover { transform: scale(1.05); }
        .save-btn:hover { transform: scale(1.1); }
        .difficulty-badge { display: inline-block; padding: 2px 10px; border-radius: 12px; font-size: 11px; font-family: 'Source Sans 3', sans-serif; font-weight: 600; }
        .diff-Facile { background: #E8F0E4; color: #5A7C50; }
        .diff-Moyen { background: #F0EBE0; color: #8B7D5A; }
        .diff-Avancé { background: #F0E4E4; color: #8C5A5A; }
        .export-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); backdrop-filter: blur(4px); z-index: 100; display: flex; align-items: center; justify-content: center; }
        .search-input { border: 1.5px solid #D5CEBC; border-radius: 12px; padding: 10px 16px; font-family: 'Source Sans 3', sans-serif; font-size: 14px; outline: none; transition: border-color 0.2s; width: 100%; }
        .search-input:focus { border-color: #7C8C6E; }
        .search-input::placeholder { color: #B5AE9E; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-thumb { background: #D5CEBC; border-radius: 3px; }
      `}</style>

      {/* HEADER */}
      <div style={{ background: "linear-gradient(135deg, #4A5240 0%, #3A4A35 50%, #2E3B2A 100%)", padding: "48px 24px 40px", color: "#FAF7F2" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div style={{ fontSize: 11, fontFamily: "'Source Sans 3', sans-serif", fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", color: "#B8C4A8", marginBottom: 12 }}>
            The French Bot — Guide de terrain
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 5vw, 42px)", fontWeight: 700, lineHeight: 1.15, marginBottom: 12 }}>
            Cas d'usage IA<br/>par métier
          </h1>
          <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 16, fontWeight: 300, color: "#C8D0BC", maxWidth: 520, lineHeight: 1.6 }}>
            Explorez les applications concrètes de l'intelligence artificielle dans votre profession. Des prompts prêts à l'emploi, classés par métier.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 24, alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ position: "relative", flex: "1 1 280px", maxWidth: 400 }}>
              <input className="search-input" type="text" placeholder="Rechercher un métier..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                style={{ background: "rgba(255,255,255,0.12)", border: "1.5px solid rgba(255,255,255,0.2)", color: "#FAF7F2" }} />
            </div>
            {savedItems.length > 0 && (
              <button onClick={() => setShowExport(true)} style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 13, fontWeight: 600, background: "#B8C4A8", color: "#2E3B2A", border: "none", borderRadius: 10, padding: "10px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                📋 Exporter ({savedItems.length})
              </button>
            )}
          </div>
        </div>
      </div>

      {/* CATEGORIES */}
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "20px 24px 0" }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
          {CATEGORIES.map(cat => (
            <button key={cat} className="cat-pill" onClick={() => { setSelectedCategory(cat); setSelectedMetier(null); }}
              style={{ padding: "7px 16px", borderRadius: 20, fontFamily: "'Source Sans 3', sans-serif", fontSize: 13, fontWeight: 500, background: selectedCategory === cat ? "#4A5240" : "#EFEBE2", color: selectedCategory === cat ? "#FAF7F2" : "#6A6A5A" }}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* METIERS GRID */}
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
          {filteredMetiers.map(([name, data], i) => (
            <div key={name} className="metier-card fade-in" onClick={() => handleSelectMetier(name)}
              style={{ background: selectedMetier === name ? "#4A5240" : "#FFFFFF", borderRadius: 14, padding: "18px 16px", border: selectedMetier === name ? "none" : "1px solid #E8E3D8", animationDelay: `${i * 40}ms`, animationFillMode: "both", color: selectedMetier === name ? "#FAF7F2" : "#3A3A32" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{data.icon}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{name}</div>
              <div style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 11.5, color: selectedMetier === name ? "#B8C4A8" : "#9A9488", lineHeight: 1.4 }}>{data.cas.length} cas d'usage</div>
              <div style={{ display: "flex", gap: 3, marginTop: 10 }}>
                {data.cas.slice(0, 5).map((_, j) => (
                  <div key={j} style={{ height: 3, flex: 1, borderRadius: 2, background: selectedMetier === name ? "rgba(184,196,168,0.5)" : data.color, opacity: 0.4 + (j * 0.12) }}/>
                ))}
              </div>
            </div>
          ))}
        </div>
        {filteredMetiers.length === 0 && (
          <div style={{ textAlign: "center", padding: 60, color: "#9A9488", fontFamily: "'Source Sans 3', sans-serif" }}>Aucun métier trouvé.</div>
        )}
      </div>

      {/* DETAIL VIEW */}
      {selectedMetier && metierData && (
        <div ref={detailRef} className="slide-up" style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px 40px" }}>
          <div style={{ background: "#FFFFFF", borderRadius: 18, border: "1px solid #E8E3D8", overflow: "hidden" }}>
            <div style={{ background: `linear-gradient(135deg, ${metierData.color}22, ${metierData.color}08)`, padding: "28px 28px 20px", borderBottom: "1px solid #E8E3D8" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
                <span style={{ fontSize: 36 }}>{metierData.icon}</span>
                <div>
                  <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 700 }}>{selectedMetier}</h2>
                  <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 13, color: "#7A7A6A" }}>{metierData.description}</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 12 }}>
                {casCategories.map(cat => (
                  <span key={cat} style={{ padding: "4px 12px", borderRadius: 12, fontSize: 11, fontFamily: "'Source Sans 3', sans-serif", fontWeight: 500, background: `${metierData.color}18`, color: metierData.color }}>{cat}</span>
                ))}
              </div>
            </div>
            <div style={{ padding: "8px 0" }}>
              {metierData.cas.map((cas, idx) => {
                const isExpanded = expandedCas === idx;
                const isSaved = savedItems.includes(`${selectedMetier}::${idx}`);
                return (
                  <div key={idx} style={{ borderBottom: idx < metierData.cas.length - 1 ? "1px solid #F0ECE4" : "none" }}>
                    <div className="cas-bar" onClick={() => setExpandedCas(isExpanded ? null : idx)}
                      style={{ padding: "16px 28px", display: "flex", alignItems: "center", gap: 12, background: isExpanded ? "#FDFCF8" : "transparent" }}>
                      <div style={{ width: 4, height: 32, borderRadius: 2, background: metierData.color, opacity: 0.3 + (idx * 0.1) }}/>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 14, fontWeight: 600, color: "#3A3A32" }}>{cas.titre}</div>
                        <div style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 12, color: "#9A9488", marginTop: 2 }}>{cas.description}</div>
                      </div>
                      <span className={`difficulty-badge diff-${cas.difficulte}`}>{cas.difficulte}</span>
                      <span style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 11, color: "#B5AE9E", minWidth: 60, textAlign: "right" }}>{cas.categorie}</span>
                      <div style={{ transform: isExpanded ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.3s", color: "#9A9488" }}><ChevronDown /></div>
                    </div>
                    {isExpanded && (
                      <div className="fade-in" style={{ padding: "0 28px 20px 44px" }}>
                        <div style={{ marginBottom: 12 }}>
                          <div style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 11, fontWeight: 600, color: "#7A7A6A", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Prompt prêt à l'emploi</div>
                          <div className="prompt-box">{cas.prompt}</div>
                        </div>
                        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                          <button className="copy-btn" onClick={(e) => { e.stopPropagation(); copyPrompt(cas.prompt, `${selectedMetier}-${idx}`); }}
                            style={{ display: "flex", alignItems: "center", gap: 5, padding: "7px 14px", borderRadius: 8, border: "1px solid #D5CEBC", background: "#FDFCF8", fontFamily: "'Source Sans 3', sans-serif", fontSize: 12, fontWeight: 500, color: copiedPrompt === `${selectedMetier}-${idx}` ? "#5A7C50" : "#6A6A5A", cursor: "pointer" }}>
                            {copiedPrompt === `${selectedMetier}-${idx}` ? <><CheckIcon /> Copié !</> : <><CopyIcon /> Copier le prompt</>}
                          </button>
                          <button className="save-btn" onClick={(e) => { e.stopPropagation(); toggleSaved(selectedMetier, idx); }}
                            style={{ display: "flex", alignItems: "center", gap: 5, padding: "7px 14px", borderRadius: 8, border: "none", background: isSaved ? "#4A5240" : "#EFEBE2", fontFamily: "'Source Sans 3', sans-serif", fontSize: 12, fontWeight: 500, color: isSaved ? "#FAF7F2" : "#6A6A5A", cursor: "pointer" }}>
                            {isSaved ? <><MinusIcon /> Retirer</> : <><PlusIcon /> Ajouter au guide</>}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SAFETY SECTION */}
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px 48px" }}>
        <div style={{ background: "linear-gradient(135deg, #F5F0E8, #EDE8DE)", borderRadius: 16, padding: "28px", border: "1px solid #E0D9CA" }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, marginBottom: 16, color: "#4A4A40" }}>🛡️ Rappels de sécurité & bonnes pratiques</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 10 }}>
            {SAFETY_REMINDERS.map((r, i) => (
              <div key={i} style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 13, lineHeight: 1.5, color: "#5A5A50", padding: "8px 0" }}>{r}</div>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div style={{ textAlign: "center", padding: "24px", fontFamily: "'Source Sans 3', sans-serif", fontSize: 12, color: "#B5AE9E", borderTop: "1px solid #E8E3D8" }}>
        {Object.keys(PROFESSIONS_DATA).length} métiers · {Object.values(PROFESSIONS_DATA).reduce((s, d) => s + d.cas.length, 0)} cas d'usage · {Object.values(PROFESSIONS_DATA).reduce((s, d) => s + d.cas.length, 0)} prompts prêts à l'emploi
        <span style={{ display: "block", marginTop: 6 }}>The French Bot — <a href="https://thefrenchbot.com" style={{ color: "#7C8C6E", textDecoration: "none" }}>thefrenchbot.com</a></span>
      </div>

      {/* EXPORT MODAL */}
      {showExport && (
        <div className="export-overlay" onClick={() => setShowExport(false)}>
          <div className="slide-up" onClick={e => e.stopPropagation()} style={{ background: "#FAF7F2", borderRadius: 18, padding: 32, maxWidth: 480, width: "90%", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, marginBottom: 8 }}>📋 Votre guide de terrain</h3>
            <p style={{ fontFamily: "'Source Sans 3', sans-serif", fontSize: 14, color: "#7A7A6A", marginBottom: 20, lineHeight: 1.5 }}>{savedItems.length} cas d'usage sélectionnés, prêts à être exportés.</p>
            <div style={{ maxHeight: 240, overflowY: "auto", marginBottom: 20 }}>
              {Object.entries(savedItems.reduce((acc, key) => { const [metier] = key.split("::"); if (!acc[metier]) acc[metier] = 0; acc[metier]++; return acc; }, {})).map(([metier, count]) => (
                <div key={metier} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid #E8E3D8", fontFamily: "'Source Sans 3', sans-serif", fontSize: 14 }}>
                  <span>{PROFESSIONS_DATA[metier].icon}</span>
                  <span style={{ flex: 1, fontWeight: 500 }}>{metier}</span>
                  <span style={{ color: "#9A9488", fontSize: 12 }}>{count} cas</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setShowExport(false)} style={{ flex: 1, padding: "12px", borderRadius: 10, border: "1px solid #D5CEBC", background: "transparent", fontFamily: "'Source Sans 3', sans-serif", fontSize: 14, fontWeight: 500, cursor: "pointer", color: "#6A6A5A" }}>Annuler</button>
              <button onClick={exportGuide} style={{ flex: 1, padding: "12px", borderRadius: 10, border: "none", background: "#4A5240", fontFamily: "'Source Sans 3', sans-serif", fontSize: 14, fontWeight: 600, cursor: "pointer", color: "#FAF7F2" }}>⬇ Télécharger le guide</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
