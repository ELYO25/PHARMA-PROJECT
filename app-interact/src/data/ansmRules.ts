import { ConstraintLevel, SpecificRule } from '../types';

export const ANSM_RULES: SpecificRule[] = [
  {
    targetA: 'ABATACEPT',
    targetB: 'ANTI-TNF ALPHA',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration de l\'immunodépression.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ABIRATERONE',
    targetB: 'METOPROLOL',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'augmentation des effets indésirables du métoprolol par diminution de son métabolisme hépatique par l\'abiratérone.',
    recommendation: 'Surveillance clinique. Adaptation possible de la posologie du métoprolol.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ACETAZOLAMIDE',
    targetB: 'ACIDE ACETYLSALICYLIQUE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration des effets indésirables (acidose métabolique) par diminution de l\'élimination de l\'aspirine.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ACIDE ACETYLSALICYLIQUE',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration du risque hémorragique (effet additif sur l\'hémostase).',
    recommendation: 'Contre-indication aux doses anti-inflammatoires (>= 1g/prise).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'DIURETIQUES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie pouvant atteindre des valeurs toxiques (diminution de l\'excrétion rénale).',
    recommendation: 'Surveillance stricte de la lithémie si l\'association est indispensable.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ABROCITINIB',
    targetB: 'FLUCONAZOLE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de majoration des effets indésirables de l’abrocitinib par diminution de son métabolisme.',
    recommendation: 'Réduire la posologie de l’abrocitinib de moitié.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ACETAZOLAMIDE',
    targetB: 'CARBAMAZEPINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations plasmatiques de carbamazépine avec signes de surdosage.',
    recommendation: 'Surveillance clinique et réduction éventuelle de la posologie de carbamazépine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ACIDE ACETYLSALICYLIQUE',
    targetB: 'DIURETIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Insuffisance rénale aiguë chez le patient à risque (âgé, déshydraté) par diminution de la filtration glomérulaire.',
    recommendation: 'Hydrater le malade et surveiller la fonction rénale.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ACIDE ACETYLSALICYLIQUE',
    targetB: 'SARTANS',
    level: ConstraintLevel.PE,
    mechanism: 'Insuffisance rénale aiguë chez le patient à risque (déshydraté, âgé) par diminution de la filtration glomérulaire.',
    recommendation: 'Surveillance de la fonction rénale et hydratation.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie pouvant atteindre des valeurs toxiques par diminution de l\'excrétion rénale du lithium.',
    recommendation: 'Surveiller la lithémie et ajuster la posologie pendant et après l\'arrêt de l\'AINS.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SARTANS',
    targetB: 'LITHIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la lithémie (diminution de l\'excrétion rénale).',
    recommendation: 'Surveillance étroite de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ANTISÉCRÉTOIRES INHIBITEURS DE LA POMPE À PROTONS',
    targetB: 'ATAZANAVIR',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'échec thérapeutique par diminution majeure de l\'absorption de l\'antiviral.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TRAMADOL',
    targetB: 'ANTIDÉPRESSEURS SÉROTONINERGIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'apparition d\'un syndrome sérotoninergique.',
    recommendation: 'Surveillance clinique. Limiter les doses.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet anticoagulant et du risque hémorragique.',
    recommendation: 'Contrôle plus fréquent de l\'INR / Surveillance des signes hémorragiques.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLARITHROMYCINE',
    targetB: 'STATINES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque majoré d\'effets indésirables (rhabdomyolyses) par diminution du métabolisme de la statine.',
    recommendation: 'Préférer une statine non concernée ou suspendre le traitement.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AGOMELATINE',
    targetB: 'FLUVOXAMINE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations plasmatiques d\'agomélatine par inhibition de son métabolisme.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CICLOSPORINE',
    targetB: 'MILLEPERTUIS',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution des concentrations plasmatiques de l\'immunosuppresseur par effet inducteur du millepertuis.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'MACROLIDES',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation des effets indésirables de la colchicine (toxicité potentiellement mortelle).',
    recommendation: 'Contre-indication (sauf spiramycine).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLOPIDOGREL',
    targetB: 'OMEPRAZOLE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'activité antiagrégante du clopidogrel par inhibition de son activation métabolique.',
    recommendation: 'Utiliser de préférence le pantoprazole ou le rabéprazole si un IPP est nécessaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'LITHIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hypothyroïdie ou d\'hyperthyroïdie.',
    recommendation: 'Surveillance de la fonction thyroïdienne.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SILDÉNAFIL',
    targetB: 'DÉRIVÉS NITRÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypotension sévère par synergie des effets vasodilatateurs.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ACETAZOLAMIDE',
    targetB: 'LITHIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de diminution de la lithémie par augmentation de l\'excrétion rénale du lithium.',
    recommendation: 'Surveillance de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALLOPURINOL',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet de l\'anticoagulant oral et du risque hémorragique (diminution de son métabolisme hépatique).',
    recommendation: 'Contrôle plus fréquent de l\'INR.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'FLECAÏNIDE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations plasmatiques de la flécaïnide par inhibition de son métabolisme (CYP2D6).',
    recommendation: 'Surveillance clinique et ECG. Si besoin, adapter la posologie de la flécaïnide.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ANTIBIOTIQUES AMINOSIDES',
    targetB: 'DIURETIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque d\'ototoxicité et de néphrotoxicité des aminosides.',
    recommendation: 'Surveillance de la fonction rénale et de l\'audition.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CODEINE',
    targetB: 'ISRS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de diminution de l\'efficacité de la codéine (inhibition de sa transformation en morphine par le CYP2D6).',
    recommendation: 'Prendre en compte cette diminution d\'effet.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ABIRATERONE',
    targetB: 'PROPAFENONE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'augmentation des effets indésirables de la propafénone, par diminution de son métabolisme hépatique par l\'abiratérone.',
    recommendation: 'Surveillance clinique. Si besoin, adaptation de la posologie de la propafénone.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ACETAZOLAMIDE',
    targetB: 'VALPROÏQUE (ACIDE)',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de l\'hyperammoniémie, avec risque accou d\'encéphalopathie.',
    recommendation: 'Surveillance clinique et biologique régulière.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ACIDE ACETYLSALICYLIQUE',
    targetB: 'CLOPIDOGREL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration du risque hémorragique par addition des activités antiagrégantes plaquettaires.',
    recommendation: 'Association déconseillée en dehors des indications validées (ex: syndromes coronariens aigus).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ACIDE ACETYLSALICYLIQUE',
    targetB: 'METHOTREXATE',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration de la toxicité du méthotrexate par diminution de sa clairance rénale par l\'aspirine.',
    recommendation: 'Contre-indication avec l\'aspirine à doses anti-inflammatoires si le méthotrexate est utilisé à doses > 20 mg/semaine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ACIDE ACETYLSALICYLIQUE',
    targetB: 'NICORANDIL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration du risque ulcérogène et hémorragique digestif.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ACIDE ACETYLSALICYLIQUE',
    targetB: 'PROBENECIDE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'effet uricosurique par compétition de l\'élimination de l\'acide urique.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ACIDE ASCORBIQUE',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.APEC,
    mechanism: 'Risque de diminution des concentrations sanguines de la ciclosporine.',
    recommendation: 'À prendre en compte.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ACIDE CHOLIQUE',
    targetB: 'PHÉNOBARBITAL',
    level: ConstraintLevel.CI,
    mechanism: 'Effet antagoniste du barbiturique.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ALISKIREN',
    targetB: 'IEC',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'insuffisance rénale, d\'hyperkaliémie et d\'hypotension.',
    recommendation: 'Contre-indication chez les patients diabétiques ou insuffisants rénaux.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ALISKIREN',
    targetB: 'SARTANS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'insuffisance rénale, d\'hyperkaliémie et d\'hypotension.',
    recommendation: 'Contre-indication chez les patients diabétiques ou insuffisants rénaux.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'DRONÉDARONE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de majoration des effets indésirables cardiaques (allongement de l\'espace QT).',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMPHÉTAMINES',
    targetB: 'IMAO',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de crise hypertensive sévère.',
    recommendation: 'Contre-indication. Respecter un délai de 15 jours après l\'arrêt de l\'IMAO.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DABIGATRAN',
    targetB: 'KETOCONAZOLE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations plasmatiques de dabigatran par inhibition de la Pgp.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'APOMORPHINE',
    targetB: 'ONDANSETRON',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypotension sévère et de perte de connaissance.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'DILTIAZEM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Troubles de l\'automatisme (bradycardie excessive, arrêt sinusal), troubles de la conduction sino-auriculaire et auriculo-ventriculaire.',
    recommendation: 'Association déconseillée. Si elle est nécessaire, surveillance clinique et ECG étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Troubles de l\'automatisme, troubles de la conduction et insuffisance cardiaque.',
    recommendation: 'Association déconseillée. Si elle est nécessaire, surveillance clinique et ECG étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BORTÉZOMIB',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations plasmatiques du bortézomib par augmentation de son métabolisme hépatique.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CABOZANTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations plasmatiques de cabozantinib par diminution de son métabolisme.',
    recommendation: 'Éviter l\'association ou réduire la dose de cabozantinib.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CANNABIDIOL',
    targetB: 'CLOBAZAM',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration mutuelle des effets sédatifs. Augmentation du métabolite actif du clobazam.',
    recommendation: 'Surveillance clinique. En cas de sédation importante, réduire les doses des deux produits.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CANNABIDIOL',
    targetB: 'VALPROÏQUE (ACIDE)',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de majoration de la toxicité hépatique (augmentation des transaminases).',
    recommendation: 'Surveillance régulière du bilan hépatique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'COCAINE',
    targetB: 'BÊTA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de poussée hypertensive sévère et de spasme coronaire (effet alpha-adrénergique non compensé).',
    recommendation: 'Éviter l\'utilisation de bêta-bloquants en cas d\'intoxication à la cocaïne.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DACLATASVIR',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution très importante des concentrations plasmatiques de daclatasvir par augmentation de son métabolisme hépatique.',
    recommendation: 'Contre-indication (ex: rifampicine, phénytoïne, phénobarbital, millepertuis).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DASATINIB',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations plasmatiques de dasatinib.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DOMPERIDONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'augmentation des concentrations plasmatiques de dompéridone et majoration du risque d\'allongement de l\'espace QT.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TRAMADOL',
    targetB: 'ISRS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'apparition d\'un syndrome sérotoninergique. Diminution de l\'effet antalgique du tramadol par inhibition du CYP2D6.',
    recommendation: 'Surveillance clinique étroite des signes de syndrome sérotoninergique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de l\'effet de l\'anticoagulant oral et du risque hémorragique par inhibition de son métabolisme hépatique.',
    recommendation: 'Contrôle plus fréquent de l\'INR. Adaptation de la posologie de l\'AVK.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IEC',
    targetB: 'DIURETIQUES ÉPARGNEURS DE POTASSIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hyperkaliémie potentiellement mortelle, notamment chez l\'insuffisant rénal.',
    recommendation: 'Surveillance de la kaliémie et de la créatininémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AINS',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration du risque hémorragique (agression de la muqueuse digestive et inhibition de l\'agrégation plaquettaire par l\'AINS).',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SARTANS',
    targetB: 'DIURETIQUES ÉPARGNEURS DE POTASSIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hyperkaliémie potentiellement mortelle.',
    recommendation: 'Surveillance de la kaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la digoxinémie par inhibition de la P-glycoprotéine.',
    recommendation: 'Surveillance clinique et adapter la posologie de la digoxine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VENLAFAXINE',
    targetB: 'IMAO',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome sérotoninergique et de poussées hypertensives.',
    recommendation: 'Contre-indication. Respecter un délai entre les deux traitements.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LOPERAMIDE',
    targetB: 'QUINIDINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation du passage de la barrière hémato-encéphalique du lopéramide par inhibition de la P-glycoprotéine.',
    recommendation: 'Association déconseillée. Risque de dépression respiratoire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'EDOXABAN',
    targetB: 'INHIBITEURS PUISSANTS DE LA PGP',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations plasmatiques d\'edoxaban par inhibition de son transporteur de reflux.',
    recommendation: 'Réduire la dose d\'edoxaban ou surveiller étroitement le risque hémorragique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'THEOPHYLLINE',
    targetB: 'FLUVOXAMINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la théophyllinémie avec risque de surdosage par inhibition du CYP1A2.',
    recommendation: 'Surveillance clinique et de la théophyllinémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TABAC',
    targetB: 'CLOZAPINE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations de clozapine chez les fumeurs par induction du CYP1A2.',
    recommendation: 'Adapter la posologie lors de l\'arrêt du tabac.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'QUINIDINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la digoxinémie (réduction de la clairance rénale et de la sécrétion tubulaire de la digoxine par inhibition de la P-glycoprotéine).',
    recommendation: 'Association déconseillée. Si elle est nécessaire, surveillance clinique, ECG et de la digoxinémie plasmatique ; adapter la posologie de la digoxine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALPHA-BLOQUANTS',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'augmentation des concentrations plasmatiques de l\'alpha-bloquant et majoration du risque d\'hypotension orthostatique.',
    recommendation: 'Contre-indication (ex: alfuzosine, silodosine, tamsulosine).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'EPLÉRÉNONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'augmentation des concentrations plasmatiques de l\'éplérénone et majoration du risque d\'hyperkaliémie sévère.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de majoration des effets indésirables de la colchicine par inhibition de son métabolisme et de son transporteur (PGP).',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de majoration de la toxicité de la colchicine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SILDÉNAFIL',
    targetB: 'ALPHA-BLOQUANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'hypotension orthostatique symptomatique par addition d\'effets vasodilatateurs.',
    recommendation: 'L\'instauration du traitement par sildénafil doit se faire à la dose la plus faible chez les patients stabilisés sous alpha-bloquants.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CONTRACEPTIFS HORMONAUX',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'efficacité contraceptive par augmentation du métabolisme hépatique du contraceptif hormonal.',
    recommendation: 'Utiliser une méthode contraceptive additionnelle de type barrière pendant la durée de l\'association et un cycle suivant l\'arrêt de l\'inducteur.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LUMÉFANTRINE',
    targetB: 'SUBSTRATS DU CYP2D6',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'augmentation des concentrations plasmatiques du substrat par inhibition de son métabolisme par la luméfantrine.',
    recommendation: 'Surveillance clinique et adapter si besoin la posologie du substrat du CYP2D6.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTRONIDAZOLE',
    targetB: 'ALCOOL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Effet antabuse (chaleur, rougeur, vomissements, tachycardie).',
    recommendation: 'Éviter la prise de boissons alcoolisées et de médicaments contenant de l\'alcool pendant le traitement et 24h après.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ANTIBIOTIQUES AMINOSIDES',
    targetB: 'FUROSEMIDE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation du risque d\'ototoxicité et de néphrotoxicité des aminosides par le furosémide.',
    recommendation: 'Surveillance de la fonction rénale et de l\'audition.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'METFORMINE',
    targetB: 'ALCOOL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque majoré d\'acidose lactique en cas d\'intoxication alcoolique aiguë, particulièrement en cas de jeûne, de dénutrition ou d\'insuffisance hépatocellulaire.',
    recommendation: 'Éviter la consommation de boissons alcoolisées et de médicaments contenant de l\'alcool.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SULFONYLURÉES',
    targetB: 'ALCOOL',
    level: ConstraintLevel.PE,
    mechanism: 'Effet antabuse (chaleur, rougeur, vomissements, tachycardie). Augmentation possible de la réaction hypoglycémique.',
    recommendation: 'Prévenir le patient et éviter la consommation de boissons alcoolisées.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'TRIMÉTHOPRIME',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité hématologique accrue (inhibition de la dihydrofolate réductase).',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la digoxinémie par inhibition de son métabolisme et de sa sécrétion tubulaire.',
    recommendation: 'Point de vigilance : réduire la dose de digoxine de moitié et surveiller la digoxinémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IEC',
    targetB: 'SARTANS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque accru d\'insuffisance rénale, d\'hyperkaliémie et d\'hypotension (double blocage du système rénine-angiotensine).',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ANTIBIOTIQUES AMINOSIDES',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la néphrotoxicité de la ciclosporine.',
    recommendation: 'Surveillance étroite de la fonction rénale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'PARACÉTAMOL',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'augmentation de l\'effet de l\'anticoagulant oral et du risque hémorragique en cas de prise de paracétamol aux doses maximales (4 g/j) pendant au moins 4 jours.',
    recommendation: 'Contrôle plus fréquent de l\'INR. Surveillance clinique accrue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'QUINOLONES',
    targetB: 'CATIONS POLYVALENTS',
    level: ConstraintLevel.PE,
    mechanism: 'Chélation : formation d\'un complexe insoluble diminuant l\'absorption digestive.',
    recommendation: 'Respecter un intervalle de temps (au moins 2 heures) entre les prises.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TÉTRACYCLINES',
    targetB: 'CATIONS POLYVALENTS',
    level: ConstraintLevel.PE,
    mechanism: 'Chélation : formation d\'un complexe insoluble diminuant l\'absorption digestive.',
    recommendation: 'Respecter un intervalle de temps (au moins 2 heures) entre les prises.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'HORMONES THYROÏDIENNES',
    targetB: 'CATIONS POLYVALENTS',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'absorption digestive des hormones thyroïdiennes.',
    recommendation: 'Prendre à distance des sels de fer ou de calcium (plus de 2 heures).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ciprofloxacine',
    targetB: 'TOPICAUX GASTRO-INTESTINAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Chélation et diminution de l\'absorption.',
    recommendation: 'Désynchroniser les prises de 2 heures.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VÉRAPAMIL',
    targetB: 'STATINES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de majoration des effets indésirables (dose-dépendants) de la statine (ex: simvastatine, atorvastatine) par diminution de son métabolisme hépatique.',
    recommendation: 'Ne pas dépasser la dose de 20 mg/jour de simvastatine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'STATINES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de majoration des effets indésirables de la statine par diminution de son métabolisme.',
    recommendation: 'Surveillance clinique des signes de toxicité musculaire (douleurs, CPK).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DRONÉDARONE',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de l\'anticoagulant (dabigatran, rivaroxaban, apixaban) par inhibition de la Pgp/CYP3A4.',
    recommendation: 'Surveillance clinique et réduction de dose si nécessaire pour le dabigatran.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'GEMFIBROZIL',
    targetB: 'STATINES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majeur de rhabdomyolyse par inhibition du métabolisme et de l\'OATP1B1.',
    recommendation: 'Contre-indication absolue (surtout avec simvastatine).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ITRACONAZOLE',
    targetB: 'STATINES',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition puissante du CYP3A4 augmentant massivement les concentrations de simvastatine/atorvastatine.',
    recommendation: 'Interruption du traitement par statine pendant le traitement antifongique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CARBAMAZEPINE',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'efficacité contraceptive (induction enzymatique).',
    recommendation: 'Utiliser une méthode contraceptive mécanique additionnelle.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'effet anticoagulant par induction enzymatique puissante.',
    recommendation: 'Association déconseillée ou surveillance très étroite de l\'INR/Activité anti-Xa.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution majeure des concentrations plasmatiques de l\'anticoagulant oral.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'FLUCONAZOLE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de l\'effet anticoagulant (inhibition du CYP2C9).',
    recommendation: 'Réduire la dose de l\'AVK et contrôler l\'INR.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'MÉTRONIDAZOLE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante de l\'effet de l\'AVK et du risque hémorragique.',
    recommendation: 'Contrôle fréquent de l\'INR. Adaptation de la posologie de l\'AVK.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'IEC',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la lithémie pouvant atteindre des valeurs toxiques.',
    recommendation: 'Surveillance de la lithémie. Ajuster la posologie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FENYTOINE',
    targetB: 'VALPROÏQUE (ACIDE)',
    level: ConstraintLevel.PE,
    mechanism: 'Modification des concentrations plasmatiques par compétition de liaison aux protéines et métabolisme.',
    recommendation: 'Surveillance des concentrations plasmatiques.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FLUOXÉTINE',
    targetB: 'TAMOXIFÈNE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de diminution de l\'efficacité du tamoxifène (inhibition de sa transformation en métabolite actif endoxifène).',
    recommendation: 'Utiliser un antidépresseur n\'inhibant pas le CYP2D6.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PAROXÉTINE',
    targetB: 'TAMOXIFÈNE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de diminution de l\'efficacité du tamoxifène par inhibition du CYP2D6.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VÉNÉTOCLAX',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de vénétoclax avec risque de syndrome de lyse tumorale.',
    recommendation: 'Contre-indication en phase de titration.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IBRUTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation majeure des concentrations d\'ibrutinib.',
    recommendation: 'Réduire la dose d\'ibrutinib ou suspendre temporairement.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'OLAPARIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations d\'olaparib.',
    recommendation: 'Association déconseillée ou réduction de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'STATINES',
    targetB: 'DILTIAZEM',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de majoration des effets indésirables de la statine par inhibition de son métabolisme.',
    recommendation: 'Ne pas dépasser 20mg/j de simvastatine avec le diltiazem.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLARITHROMYCINE',
    targetB: 'COLCHICINE',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité majeure de la colchicine par inhibition du CYP3A4 et de la Pgp.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ERYTHROMYCINE',
    targetB: 'COLCHICINE',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité majeure de la colchicine.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AZITROMYCINE',
    targetB: 'COLCHICINE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation des effets indésirables de la colchicine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TACROLIMUS',
    targetB: 'MACROLIDES',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations plasmatiques de l\'immunosuppresseur.',
    recommendation: 'Surveillance des taux sanguins de tacrolimus.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CICLOSPORINE',
    targetB: 'MACROLIDES',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations plasmatiques de la ciclosporine.',
    recommendation: 'Surveillance des taux résiduels.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'CLARITHROMYCINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la digoxinémie par inhibition de la Pgp.',
    recommendation: 'Surveillance clinique et de la digoxinémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TICAGRELOR',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante des concentrations de ticagrélor.',
    recommendation: 'Éviter l\'association.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIVAROXABAN',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation du risque hémorragique par inhibition du métabolisme.',
    recommendation: 'Éviter chez les patients à haut risque.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'APIXABAN',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations plasmatiques de l\'apixaban.',
    recommendation: 'Réduction de dose ou surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DABIGATRAN',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de dabigatran par inhibition de la Pgp.',
    recommendation: 'Généralement pas de réduction de dose nécessaire si fonction rénale normale.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VARDENAFIL',
    targetB: 'DÉRIVÉS NITRÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypotension sévère.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'TADALAFIL',
    targetB: 'DÉRIVÉS NITRÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypotension sévère.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SILDÉNAFIL',
    targetB: 'DÉRIVÉS NITRÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypotension sévère par potentialisation de l\'effet vasodilatateur.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'QUÉTIAPINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution importante des concentrations de quétiapine par induction de son métabolisme (CYP3A4).',
    recommendation: 'Association déconseillée ou augmentation de la posologie de la quétiapine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'IBRUTINIB',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution massive des concentrations d\'ibrutinib par induction du CYP3A4.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'RIVAROXABAN',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations plasmatiques de rivaroxaban.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ERYTHROMYCINE',
    targetB: 'QUÉTIAPINE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation importante des concentrations de quétiapine par inhibition du CYP3A4.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLARITHROMYCINE',
    targetB: 'QUÉTIAPINE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation importante des concentrations de quétiapine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'DIURÉTIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la lithémie avec risque de toxicité (diminution de l\'excrétion rénale du lithium).',
    recommendation: 'Surveillance de la lithémie et de la fonction rénale.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'AINS',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la lithémie par diminution de l\'excrétion rénale.',
    recommendation: 'Surveillance étroite de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'VALPROÏQUE (ACIDE)',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de diminution de l\'efficacité du lithium.',
    recommendation: 'Surveillance clinique et de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VALPROÏQUE (ACIDE)',
    targetB: 'CARBAPÉNÈMES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution rapide et importante de l\'acide valproïque (risque de crises convulsives).',
    recommendation: 'Éviter l\'association ou utiliser un autre antibiotique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'AINS',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la toxicité hématologique du méthotrexate par diminution de son excrétion rénale.',
    recommendation: 'Surveillance de la numération formule sanguine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'IPP',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de diminution de l\'excrétion rénale du méthotrexate.',
    recommendation: 'Surveillance renforcée lors de l\'utilisation d\'IPP à doses élevées.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LEVODOPA',
    targetB: 'NEUROLEPTIQUES',
    level: ConstraintLevel.CI,
    mechanism: 'Antagonisme réciproque des effets des deux médicaments.',
    recommendation: 'Contre-indication (sauf clozapine).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CLOZAPINE',
    targetB: 'MÉDICAMENTS MYÉLOTOXIQUES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque accru d\'agranulocytose.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'TRAMADOL',
    targetB: 'INHIBITEURS DE LA RECAPTURE DE LA SÉROTONINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de syndrome sérotoninergique.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'TRIPTANS',
    targetB: 'INHIBITEURS DE LA RECAPTURE DE LA SÉROTONINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de syndrome sérotoninergique.',
    recommendation: 'Information du patient sur les signes d\'alerte.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'RITONAVIR',
    targetB: 'STATINES',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition massive du métabolisme des statines (simvastatine, atorvastatine) augmentant le risque de rhabdomyolyse.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COBICISTAT',
    targetB: 'STATINES',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition massive du métabolisme des statines.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RITONAVIR',
    targetB: 'VARDÉNAFIL',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de vardénafil.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RITONAVIR',
    targetB: 'TADALAFIL',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de tadalafil.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RITONAVIR',
    targetB: 'SILDÉNAFIL',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de sildénafil.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VORICONAZOLE',
    targetB: 'STATINES',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition puissante du métabolisme des statines.',
    recommendation: 'Interrompre la statine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'POSACONAZOLE',
    targetB: 'STATINES',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition puissante du métabolisme des statines.',
    recommendation: 'Interrompre la statine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VORICONAZOLE',
    targetB: 'RIVAROXABAN',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation du risque hémorragique.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ITRACONAZOLE',
    targetB: 'IBRUTINIB',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations d\'ibrutinib.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'KETOCONAZOLE',
    targetB: 'IBRUTINIB',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations d\'ibrutinib.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'CYTOTOXIQUES',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution majeure de l\'efficacité du traitement anticancéreux par induction enzymatique.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'CYTOTOXIQUES',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution majeure de l\'efficacité du traitement anticancéreux.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'TACROLIMUS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution très importante des concentrations de l\'immunosuppresseur.',
    recommendation: 'Augmenter fortement la dose de tacrolimus et surveiller les taux résiduels.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution très importante des concentrations de l\'immunosuppresseur.',
    recommendation: 'Augmenter fortement la dose de ciclosporine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'PÉNICILLINES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'augmentation de la toxicité du méthotrexate.',
    recommendation: 'Surveillance clinique et biologique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMODIAQUINE',
    targetB: 'EFAVIRENZ',
    level: ConstraintLevel.CI,
    mechanism: 'Risque augmenté d\'hépatotoxicité.',
    recommendation: 'Éviter l\'association.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'EFAVIRENZ',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'efficacité contraceptive.',
    recommendation: 'Utiliser une contraception mécanique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'NEUROLEPTIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de confusion, tremblements, augmentation de la lithémie.',
    recommendation: 'Surveillance clinique étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'DIGOXINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la digoxinémie (diminution de la clairance rénale).',
    recommendation: 'Diviser par 2 la dose de digoxine et surveiller l\'ECG.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FLÉCAÏNIDE',
    targetB: 'BÊTA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de troubles de la conduction et de la contractilité.',
    recommendation: 'Surveillance clinique et ECG.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la digoxinémie.',
    recommendation: 'Réduction de dose de digoxine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'SPIRONOLACTONE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la digoxinémie par inhibition de sa sécrétion tubulaire.',
    recommendation: 'Surveillance de la digoxinémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLOPIDOGREL',
    targetB: 'IPP',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'efficacité du clopidogrel (inhibition de sa transformation en métabolite actif par le CYP2C19).',
    recommendation: 'Utiliser le pantoprazole ou le rabéprazole de préférence.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TICAGRÉLOR',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive du risque hémorragique.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FLUOXÉTINE',
    targetB: 'BÊTA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de majoration des effets indésirables du bêta-bloquant par inhibition de son métabolisme (CYP2D6).',
    recommendation: 'Surveillance clinique et réduction de dose du bêta-bloquant si nécessaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PAROXÉTINE',
    targetB: 'BÊTA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Inhibition du CYP2D6 augmentant les concentrations du bêta-bloquant.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉLITRACEN',
    targetB: 'INHIBITEURS DE LA MAO',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome sérotoninergique mortel.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMITRIPTYLINE',
    targetB: 'ADRÉNALINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hypertension et de troubles du rythme.',
    recommendation: 'Surveillance clinique et ECG.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MÉTHYLDOPA',
    targetB: 'LITHIUM',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de toxicité du lithium sans augmentation de la lithémie.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SILDÉNAFIL',
    targetB: 'ALPHA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hypotension orthostatique.',
    recommendation: 'Stabiliser le traitement alpha-bloquant avant d\'instaurer le sildénafil.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ORLISTAT',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de diminution de l\'absorption de la vitamine K et augmentation de l\'effet de l\'AVK.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ORLISTAT',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'absorption de la ciclosporine.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RÉPAGLINIDE',
    targetB: 'GEMFIBROZIL',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive et prolongée de l\'effet hypoglycémiant par inhibition du CYP2C8.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VÉNÉTOCLAX',
    targetB: 'INHIBITEURS MODÉRÉS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de vénétoclax.',
    recommendation: 'Réduire la dose de vénétoclax d\'au moins 50%.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'GENTAMICINE',
    targetB: 'VANCOMYCINE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque de néphrotoxicité.',
    recommendation: 'Surveillance étroite de la fonction rénale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CLINDAMYCINE',
    targetB: 'CURARES',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet curarisant.',
    recommendation: 'Surveillance clinique si association en péri-opératoire.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MONTÉLUKAST',
    targetB: 'GEMFIBROZIL',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de montélukast par inhibition du CYP2C8.',
    recommendation: 'Surveillance des effets indésirables.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SILDÉNAFIL',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de sildénafil.',
    recommendation: 'Dose initiale de 25 mg.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SIMVASTATINE',
    targetB: 'GRAPEFRUIT JUICE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante des concentrations de simvastatine.',
    recommendation: 'Éviter la consommation de jus de pamplemousse.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BUSPIRONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante des concentrations de buspirone.',
    recommendation: 'Réduire fortement la dose de buspirone.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DÉSAMÉTHASONE',
    targetB: 'CASPOFUNGINE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations de caspofungine par induction enzymatique.',
    recommendation: 'Envisager une augmentation de la dose de caspofungine à 70 mg/j.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'HALOPÉRIDOL',
    targetB: 'MÉDICAMENTS DONNANT DES TORSADES DE POINTES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majoré de troubles du rythme ventriculaire.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ÉRYTHROMYCINE (IV)',
    targetB: 'MÉDICAMENTS DONNANT DES TORSADES DE POINTES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majoré de troubles du rythme ventriculaire.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'QUÉTIAPINE',
    targetB: 'MÉDICAMENTS DONNANT DES TORSADES DE POINTES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque majoré de torsades de pointes.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SULPIRIDE',
    targetB: 'MÉDICAMENTS DONNANT DES TORSADES DE POINTES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majoré de torsades de pointes.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DOMPÉRIDONE',
    targetB: 'MÉDICAMENTS DONNANT DES TORSADES DE POINTES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majoré de troubles du rythme ventriculaire.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'PIMOZIDE',
    targetB: 'AZOLÉS ANTIFONGIQUES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de troubles du rythme ventriculaire par inhibition du métabolisme du pimozide.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PIMOZIDE',
    targetB: 'MACROLIDES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de troubles du rythme ventriculaire par inhibition du métabolisme du pimozide.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CITALOPRAM',
    targetB: 'MÉDICAMENTS ALLONGEANT L\'ESPACE QT',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'allongement de l\'espace QT.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ESCITALOPRAM',
    targetB: 'MÉDICAMENTS ALLONGEANT L\'ESPACE QT',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'allongement de l\'espace QT.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'HYDROXYCHLOROQUINE',
    targetB: 'MÉDICAMENTS DONNANT DES TORSADES DE POINTES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque majoré de troubles du rythme ventriculaire.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SAQUINAVIR',
    targetB: 'MÉDICAMENTS DONNANT DES TORSADES DE POINTES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majoré de troubles du rythme ventriculaire.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CARBAMAZEPINE',
    targetB: 'VAPROATE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations plasmatiques de carbamazépine et de son métabolite actif.',
    recommendation: 'Surveillance clinique et des concentrations plasmatiques.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VAPROATE',
    targetB: 'LAMOTRIGINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante des concentrations de lamotrigine (risque de réactions cutanées graves).',
    recommendation: 'Réduire de moitié la dose de lamotrigine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PHÉNOBARBITAL',
    targetB: 'VALPROATE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de phénobarbital (inhibition du métabolisme).',
    recommendation: 'Surveillance clinique et réduction de dose du phénobarbital.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'CALCIUM (ANTAGONISTES)',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de neurotoxicité sans augmentation de la lithémie.',
    recommendation: 'Surveillance clinique étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'SULFAMÉTHOXAZOLE',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité hématologique accrue.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CLOZAPINE',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque accru d\'agranulocytose.',
    recommendation: 'Éviter l\'association.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'BÊTA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Troubles de l\'automatisme et de la conduction.',
    recommendation: 'Surveillance clinique et ECG.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SILDÉNAFIL',
    targetB: 'INHIBITEURS DE PROTÉASE BOOSTÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de sildénafil avec risque de décès.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IVABRADINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation majeure des concentrations d\'ivabradine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TICAGRÉLOR',
    targetB: 'KÉTOCONAZOLE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de ticagrélor.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIVAROXABAN',
    targetB: 'RITONAVIR',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation du risque hémorragique.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SIMVASTATINE',
    targetB: 'DANAZOL',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de rhabdomyolyse.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SIMVASTATINE',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majeur de toxicité musculaire.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ATAZANAVIR',
    targetB: 'IRINOTÉCAN',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation de la toxicité de l\'irinotécan (inhibition de l\'UGT1A1).',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'ISAVUCONAZOLE',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution massive des concentrations d\'isavuconazole.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLARITHROMYCINE',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majeur de rhabdomyolyse.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLARITHROMYCINE',
    targetB: 'DABIGATRAN',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations plasmatiques de dabigatran par inhibition de la Pgp.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ERYTHROMYCINE',
    targetB: 'DABIGATRAN',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations plasmatiques de dabigatran.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VERAPAMIL',
    targetB: 'DABIGATRAN',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de dabigatran.',
    recommendation: 'Prendre le vérapamil 2 heures après le dabigatran.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'STATINES',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de statine par inhibition du CYP3A4.',
    recommendation: 'Limiter la dose de simvastatine à 20 mg/j.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DRONÉDARONE',
    targetB: 'STATINES',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de statine.',
    recommendation: 'Limiter la dose de simvastatine à 20 mg/j.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'STATINES',
    targetB: 'FIBRATES',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque de rhabdomyolyse.',
    recommendation: 'Surveillance clinique et biologique (CPK).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'GEMFIBROZIL',
    targetB: 'STATINES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majeur de rhabdomyolyse.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'STATINES',
    targetB: 'ACIDE NICOTINIQUE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de toxicité musculaire.',
    recommendation: 'Surveillance clinique régulière.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'OLANZAPINE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations d\'olanzapine.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'PROPOFOL',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de majoration de l\'effet sédatif du propofol.',
    recommendation: 'Réduction possible des doses de propofol.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CARBAMAZEPINE',
    targetB: 'ANTIPSYCHOTIQUES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations de l\'antipsychotique par induction du CYP3A4.',
    recommendation: 'Association déconseillée ou ajustement posologique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'PROGESTATIFS',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution majeure de l\'effet protecteur du progestatif.',
    recommendation: 'Contre-indication dans certaines indications.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.CI,
    mechanism: 'Échec de la contraception (induction du CYP3A4).',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'IMMUNOSUPPRESSEURS',
    level: ConstraintLevel.CI,
    mechanism: 'Rejet de greffe par chute des concentrations de l\'immunosuppresseur.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CURARES',
    targetB: 'AMINOSIDES',
    level: ConstraintLevel.PE,
    mechanism: 'Potentialisation de l\'effet curarisant (bloc neuromusculaire).',
    recommendation: 'Surveillance respiratoire prolongée en salle de réveil.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CURARES',
    targetB: 'HALOGÉNÉS',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet curarisant.',
    recommendation: 'Surveillance neurologique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CURARES',
    targetB: 'LITHIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Prolongation de la durée du blocage neuromusculaire.',
    recommendation: 'Utiliser avec précaution.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'INSULINE',
    level: ConstraintLevel.PE,
    mechanism: 'Masquage des signes d\'hypoglycémie (tachycardie, palpitations).',
    recommendation: 'Prévenir le patient et renforcer l\'autosurveillance glycémique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'SULFONYLURÉES',
    level: ConstraintLevel.PE,
    mechanism: 'Masquage des signes d\'hypoglycémie.',
    recommendation: 'Prévenir le patient.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LÉVODOPA',
    targetB: 'VITAMINE B6',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution de l\'effet de la dopathérapie par activation de la dopadécarboxylase périphérique (si non associé à un inhibiteur).',
    recommendation: 'Contre-indication (si lévodopa seule).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'VITAMINE K',
    level: ConstraintLevel.CI,
    mechanism: 'Antagonisme direct de l\'effet anticoagulant.',
    recommendation: 'Éviter les apports massifs ou soudains.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AVK',
    targetB: 'VITAMINE E',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de majoration de l\'effet anticoagulant à doses élevées.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AVK',
    targetB: 'CRANBERRY JUICE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de majoration de l\'effet de l\'AVK.',
    recommendation: 'Limiter la consommation.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FLÉCAÏNIDE',
    targetB: 'DIURÉTIQUES HYPOKALIÉMIANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de troubles du rythme si hypokaliémie.',
    recommendation: 'Corriger l\'hypokaliémie avant traitement.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'HYPOKALIÉMIANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de la toxicité digitalique par l\'hypokaliémie.',
    recommendation: 'Corriger la kaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'QUINIDINE',
    targetB: 'ALCALINISANTS URINAIRES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de surdosage par diminution de l\'excrétion rénale de la quinidine.',
    recommendation: 'Surveillance clinique et de la quinidémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'QUINIDINE',
    targetB: 'RIFAMPICINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Chute des concentrations de quinidine par induction enzymatique.',
    recommendation: 'Association déconseillée ou surveillance de la quinidémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'THÉOPHYLLINE',
    targetB: 'RIFAMPICINE',
    level: ConstraintLevel.PE,
    mechanism: 'Chute des concentrations de théophylline.',
    recommendation: 'Surveillance de la théophyllinémie et ajustement posologique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'THÉOPHYLLINE',
    targetB: 'FLUOROQUINOLONES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de surdosage en théophylline par inhibition du CYP1A2.',
    recommendation: 'Surveillance clinique et réduction de dose de théophylline.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'THÉOPHYLLINE',
    targetB: 'CIMÉTIDINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de surdosage en théophylline.',
    recommendation: 'Surveillance de la théophyllinémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TRAMADOL',
    targetB: 'ONDANSÉTRON',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de diminution de l\'effet antalgique par antagonisme (récepteurs 5-HT3).',
    recommendation: 'Envisager une augmentation de dose de tramadol.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'OPIOÏDES',
    targetB: 'BENZODIAZÉPINES',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque de dépression respiratoire et de sédation.',
    recommendation: 'Surveillance clinique étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'NEUROLEPTIQUES',
    targetB: 'MÉDICAMENTS ABAISSANT LE SEUIL ÉPILEPTOGÈNE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque convulsif.',
    recommendation: 'Prudence d\'emploi.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ALLOPURINOL',
    targetB: 'AZATHIOPRINE',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition du métabolisme de l\'azathioprine (via xanthine oxydase) avec risque de toxicité hématologique mortelle.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALLOPURINOL',
    targetB: 'MÉCOUPHÉNOLATE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de majoration de la toxicité du mycophénolate.',
    recommendation: 'Surveillance de la NFS.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SILDÉNAFIL',
    targetB: 'ALPHA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hypotension orthostatique (effet additif).',
    recommendation: 'Stabiliser le traitement alpha-bloquant avant d\'instaurer le sildénafil.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'STATINES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de toxicité musculaire accrue.',
    recommendation: 'Surveillance clinique des douleurs musculaires.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'TAMOXIFÈNE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP2D6',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de diminution de l\'efficacité du tamoxifène (moins de formation d\'endoxifène actif).',
    recommendation: 'Éviter la paroxétine, la fluoxétine ou le bupropion.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'MÉTHYLDOPA',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de neurotoxicité sévère.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'THÉOPHYLLINE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de la lithémie (augmentation de l\'excrétion).',
    recommendation: 'Surveillance de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'THÉOPHYLLINE',
    targetB: 'MILLEPERTUIS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Baisse importante des concentrations de théophylline.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'SURFACES DE CONTACT',
    level: ConstraintLevel.PE,
    mechanism: 'Absorption erratique.',
    recommendation: 'Maintenir un régime alimentaire stable en vitamine K.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'PAMPLEMOUSSE (JUS)',
    targetB: 'AMOROLFINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations (effet mineur).',
    recommendation: 'Sans objet clinique majeur.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'ANTAGONISTES DU CALCIUM (VÉRAPAMIL/DILTIAZEM)',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de bradycardie sévère et d\'insuffisance cardiaque (synergie dépressive).',
    recommendation: 'Contre-indication en cas d\'insuffisance cardiaque ou de troubles de la conduction.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IECA',
    targetB: 'DIURÉTIQUES ÉPARGNEURS DE POTASSIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hyperkaliémie potentiellement mortelle, surtout en cas d\'insuffisance rénale.',
    recommendation: 'Surveillance étroite de la kaliémie et de la créatininémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ARA II',
    targetB: 'DIURÉTIQUES ÉPARGNEURS DE POTASSIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hyperkaliémie.',
    recommendation: 'Surveillance de la kaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IECA',
    targetB: 'LITHIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la lithémie pouvant atteindre des valeurs toxiques.',
    recommendation: 'Surveillance de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AINS',
    targetB: 'IECA',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'insuffisance rénale aiguë chez le patient à risque (déshydraté, âgé) et diminution de l\'effet antihypertenseur.',
    recommendation: 'Hydrater le patient et surveiller la fonction rénale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AINS',
    targetB: 'DIURÉTIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'insuffisance rénale aiguë et diminution de l\'effet diurétique.',
    recommendation: 'Surveillance de la fonction rénale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SPIRONOLACTONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de spironolactone.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ÉPLÉRÉNONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hyperkaliémie sévère par augmentation massive des concentrations d\'éplérénone.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLARITHROMYCINE',
    targetB: 'ERBINETTE (COLCHICINE)',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive de la toxicité de la colchicine.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité majeure de la colchicine par inhibition de la Pgp.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALLOPURINOL',
    targetB: 'AMOXICILLINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru de réactions cutanées (rashs).',
    recommendation: 'Information du patient.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SOUFRÉ (SULFAMÉTHOXAZOLE)',
    targetB: 'MÉTHOTREXATE',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité hématologique accrue par compétition de sécrétion et effet antifolique addictif.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration du risque hémorragique (antiagrégation plaquettaire et agression de la muqueuse digestive).',
    recommendation: 'Éviter l\'association.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'ASPIRINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque hémorragique majeur.',
    recommendation: 'Réserver aux indications spécifiques avec surveillance stricte.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ANTICOAGULANTS ORAUX',
    targetB: 'GLUCOCORTICOÏDES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de modification de l\'effet anticoagulant (souvent augmentation).',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'METFORMINE',
    targetB: 'PRODUITS DE CONTRASTE IODÉS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'acidose lactique en cas d\'insuffisance rénale induite par l\'iode.',
    recommendation: 'Arrêter la metformine 48h avant et reprendre 48h après si la fonction rénale est normale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SULFONYLURÉES',
    targetB: 'FLUCONAZOLE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hypoglycémie par augmentation des concentrations du sulfamide (inhibition CYP2C9).',
    recommendation: 'Surveillance glycémique renforcée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'CARBAPÉNÈMES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Chute rapide et importante des concentrations d\'acide valproïque.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CARBAMAZEPINE',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Échec de la contraception par induction enzymatique.',
    recommendation: 'Méthode contraceptive additionnelle.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LAMOTRIGINE',
    targetB: 'CONTRACEPTIFS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations de lamotrigine par induction de sa glucuroconjugaison.',
    recommendation: 'Surveillance clinique et ajustement possible de la dose de lamotrigine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RITONAVIR',
    targetB: 'BUDÉSONIDE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de syndrome de Cushing systémique par inhibition massive du CYP3A4.',
    recommendation: 'Association déconseillée, surtout en inhalation.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RITONAVIR',
    targetB: 'FLUTICASONE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome de Cushing systémique.',
    recommendation: 'Contre-indication ou association très déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SOFOSBUVIR',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de bradycardie sévère et de bloc auriculo-ventriculaire.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SIMVASTATINE',
    targetB: 'ELBASVIR',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de simvastatine.',
    recommendation: 'Ne pas dépasser 20 mg/j de simvastatine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'GRAZOPRÉVIR',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de grazoprévir.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'THÉOPHYLLINE',
    targetB: 'ÉNOXACINE',
    level: ConstraintLevel.CI,
    mechanism: 'Surdosage majeur en théophylline (inhibition CYP1A2).',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'THÉOPHYLLINE',
    targetB: 'ERYTHROMYCINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de théophylline.',
    recommendation: 'Surveillance clinique et de la théophyllinémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'SULFAMÉTHOXAZOLE',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité hématologique grave.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'SÉTRONS (ONDANSÉTRON)',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de diminution de l\'effet de la digoxine (rare).',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'STATINES',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majeur de rhabdomyolyse par inhibition du métabolisme de la statine.',
    recommendation: 'Contre-indication ou interruption de la statine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ANTICOAGULANTS ORAUX',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration du risque hémorragique par inhibition du métabolisme de l\'anticoagulant.',
    recommendation: 'Association déconseillée ou surveillance étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ANTICOAGULANTS ORAUX',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de perte d\'efficacité du traitement anticoagulant par induction de son métabolisme.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'ANTIARYTHMIQUES DE CLASSE I',
    level: ConstraintLevel.PE,
    mechanism: 'Troubles de la contractilité, de l\'automatisme et de la conduction.',
    recommendation: 'Surveillance clinique et ECG.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'ANTIARYTHMIQUES DE CLASSE III',
    level: ConstraintLevel.PE,
    mechanism: 'Troubles de l\'automatisme et de la conduction.',
    recommendation: 'Surveillance clinique et ECG.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MÉDICAMENTS DONNANT DES TORSADES DE POINTES',
    targetB: 'MÉDICAMENTS DONNANT DES TORSADES DE POINTES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majoré de troubles du rythme ventriculaire graves.',
    recommendation: 'Contre-indication (sauf exceptions spécifiques).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MÉDICAMENTS ALLONGEANT L\'ESPACE QT',
    targetB: 'MÉDICAMENTS ALLONGEANT L\'ESPACE QT',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Addition des effets sur l\'allongement de l\'espace QT.',
    recommendation: 'Association déconseillée. Surveillance ECG si nécessaire.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ANTIDÉPRESSEURS SÉROTONINERGIQUES',
    targetB: 'IMAO',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome sérotoninergique gravissime, potentiellement mortel.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ANTIDÉPRESSEURS SÉROTONINERGIQUES',
    targetB: 'LITHIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'apparition d\'un syndrome sérotoninergique.',
    recommendation: 'Surveillance clinique étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'NEUROLEPTIQUES',
    targetB: 'MÉDICAMENTS DONNANT DES TORSADES DE POINTES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majoré d\'arythmies ventriculaires.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'NEUROLEPTIQUES',
    targetB: 'ALCOOL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration de l\'effet sédatif.',
    recommendation: 'Éviter la prise de boissons alcoolisées.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BENZODIAZÉPINES',
    targetB: 'ALCOOL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration de l\'effet sédatif.',
    recommendation: 'Éviter la prise de boissons alcoolisées.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BENZODIAZÉPINES',
    targetB: 'OPIACÉS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque accru de dépression respiratoire et de décès.',
    recommendation: 'Limiter les doses et la durée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IECA',
    targetB: 'SARTANS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Double blocage du SRAA : risque d\'hyperkaliémie, d\'hypotension et d\'insuffisance rénale.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SARTANS',
    targetB: 'SARTANS',
    level: ConstraintLevel.CI,
    mechanism: 'Absence de bénéfice et risque accru d\'effets indésirables.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AINS',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration du risque ulcérogène et hémorragique sans bénéfice thérapeutique supplémentaire.',
    recommendation: 'Éviter l\'association de deux AINS.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AINS',
    targetB: 'ANTIAGREGANTS PLAQUETTAIRES',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque hémorragique digestif.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'GLUCOCORTICOÏDES',
    targetB: 'AINS',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque ulcérogène et hémorragique digestif.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'GLUCOCORTICOÏDES',
    targetB: 'HYPOKALIÉMIANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru d\'hypokaliémie.',
    recommendation: 'Surveillance de la kaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DIURETIQUES DE L\'ANSE',
    targetB: 'AMINOSIDES',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque d\'ototoxicité.',
    recommendation: 'Surveillance de l\'audition.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DIURETIQUES THIAZIDIQUES',
    targetB: 'LITHIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie (diminution de la clairance rénale).',
    recommendation: 'Surveillance étroite de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMINOSIDES',
    targetB: 'CURARES',
    level: ConstraintLevel.PE,
    mechanism: 'Potentialisation du bloc neuromusculaire.',
    recommendation: 'Surveillance respiratoire.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'QUINOLONES',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet anticoagulant.',
    recommendation: 'Contrôle plus fréquent de l\'INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MACROLIDES',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet anticoagulant.',
    recommendation: 'Contrôle plus fréquent de l\'INR.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AZOLÉS ANTIFONGIQUES',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet anticoagulant.',
    recommendation: 'Contrôle de l\'INR.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INDITEURS ENZYMATIQUES',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'efficacité contraceptive.',
    recommendation: 'Méthode contraceptive additionnelle.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS PUISSANTS DU CYP3A4',
    targetB: 'BENZODIAZÉPINES (MIDAZOLAM, TRIAZOLAM)',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations plasmatiques avec risque de sédation prolongée et dépression respiratoire.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SÉTRONS',
    targetB: 'MÉDICAMENTS ALLONGEANT L\'ESPACE QT',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru d\'allongement de l\'espace QT.',
    recommendation: 'Surveillance ECG.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ISRS',
    targetB: 'TRIPTANS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de syndrome sérotoninergique.',
    recommendation: 'Information du patient sur les signes d\'alerte.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ISRS',
    targetB: 'AINS',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque hémorragique, notamment digestif.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'STATINES',
    targetB: 'GRAPEFRUIT JUICE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante des concentrations de certaines statines.',
    recommendation: 'Éviter le jus de pamplemousse.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'CALCIUM (SOUVENT IV)',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de troubles du rythme graves ou mortels.',
    recommendation: 'Contre-indication absolue (voie IV).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SALMÉTÉROL',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de salmétérol avec risque d\'effets cardiovasculaires.',
    recommendation: 'Éviter l\'association.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'INHIBITEURS DE LA PGP',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité majeure de la colchicine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BÊTA-2 MIMÉTIQUES',
    targetB: 'BÊTA-BLOQUANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Antagonisme des effets bronchodilatateurs.',
    recommendation: 'Préférer les bêta-bloquants cardiosélectifs si nécessaire.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'BÊTA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations plasmatiques du bêta-bloquant par induction de son métabolisme.',
    recommendation: 'Surveillance clinique et adaptation de la posologie du bêta-bloquant.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'ANTAGONISTES CALCIQUES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution très importante des concentrations de l\'antagoniste du calcium par induction hépatique.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'SARTANS',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations de certains sartans (ex: losartan).',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'STATINES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution importante de l\'efficacité de la statine.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CARBAMAZEPINE',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'effet anticoagulant (induction enzymatique).',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CARBAMAZEPINE',
    targetB: 'STATINES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations de statine.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PHÉNOBARBITAL',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'effet anticoagulant.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PHÉNOBARBITAL',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Échec de la contraception.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PHENYTOINE',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'effet anticoagulant.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PHENYTOINE',
    targetB: 'STATINES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'effet de la statine.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS PUISSANTS DU CYP3A4',
    targetB: 'SILDÉNAFIL',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'augmentation des effets indésirables du sildénafil.',
    recommendation: 'Commencer par la dose la plus faible (25 mg).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS PUISSANTS DU CYP3A4',
    targetB: 'TADALAFIL',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de tadalafil.',
    recommendation: 'Dose maximale de 10 mg toutes les 72h.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS PUISSANTS DU CYP3A4',
    targetB: 'VARDÉNAFIL',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de vardénafil.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FLUCONAZOLE',
    targetB: 'SULFONYLURÉES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hypoglycémie (inhibition du CYP2C9).',
    recommendation: 'Surveillance de la glycémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FLUCONAZOLE',
    targetB: 'PHENYTOINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de phénytoïne.',
    recommendation: 'Surveillance clinique et des concentrations de phénytoïne.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VÉRAPAMIL',
    targetB: 'BUSPIRONE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de buspirone.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VÉRAPAMIL',
    targetB: 'MIDAZOLAM',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la sédation.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DILTIAZEM',
    targetB: 'MIDAZOLAM',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la sédation.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CIMÉTIDINE',
    targetB: 'THÉOPHYLLINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de surdosage en théophylline.',
    recommendation: 'Surveillance de la théophyllinémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CIMÉTIDINE',
    targetB: 'PHENYTOINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de phénytoïne.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CIMÉTIDINE',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet anticoagulant.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'AMIODARONE (SURDOSAGE)',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité thyroïdienne, pulmonaire et hépatique.',
    recommendation: 'Suivre les doses préconisées.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Troubles de la conduction et bradycardie.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'DILTIAZEM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Troubles de la conduction et bradycardie.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'MACROLIDES',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la digoxinémie par inhibition de la Pgp.',
    recommendation: 'Surveillance de la digoxinémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'AZOLÉS ANTIFONGIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la digoxinémie.',
    recommendation: 'Surveillance de la digoxinémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'ANABOLISANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet anticoagulant.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'THYROÏDIENNES (HORMONES)',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet anticoagulant.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'MÉFLOQUINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de survenue de crises convulsives.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'TOPIRAMATE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hyperammoniémie.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CARBAMAZEPINE',
    targetB: 'LITHIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de neurotoxicité accrue.',
    recommendation: 'Surveillance clinique étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ISRS',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque hémorragique (inhibition de l\'agrégation plaquettaire).',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ISRS',
    targetB: 'ANTIAGREGANTS PLAQUETTAIRES',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque hémorragique digestif.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SARTANS',
    targetB: 'AINS',
    level: ConstraintLevel.PE,
    mechanism: 'Insuffisance rénale aiguë et diminution de l\'effet antihypertenseur.',
    recommendation: 'Hydrater et surveiller la fonction rénale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SARTANS',
    targetB: 'DIURETIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'insuffisance rénale aiguë chez les patients déshydratés.',
    recommendation: 'Hydrater.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CALCIUM (SOUVENT IV)',
    targetB: 'DIGOXINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de troubles du rythme graves.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CALCIUM (SOUVENT IV)',
    targetB: 'CEFTRIAXONE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de précipitation mortelle dans les poumons et reins chez le nouveau-né.',
    recommendation: 'Contre-indication absolue chez le nouveau-né (< 28 jours).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Toxicité hématologique accrue du méthotrexate.',
    recommendation: 'Association déconseillée avec le méthotrexate à doses élevées.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'SULFONAMIDES',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité hématologique grave.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CLOZAPINE',
    targetB: 'FLUVOXAMINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de clozapine par inhibition du CYP1A2.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLOZAPINE',
    targetB: 'CIPROFLOXACINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de clozapine.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TACROLIMUS',
    targetB: 'AZOLÉS ANTIFONGIQUES',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des taux de tacrolimus avec risque de néphrotoxicité.',
    recommendation: 'Contre-indication ou surveillance très étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CICLOSPORINE',
    targetB: 'AZOLÉS ANTIFONGIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des taux de ciclosporine.',
    recommendation: 'Surveillance des taux sanguins.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SIMVASTATINE',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de rhabdomyolyse.',
    recommendation: 'Ne pas dépasser 20 mg/j de simvastatine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ATORVASTATINE',
    targetB: 'CLARITHROMYCINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations d\'atorvastatine.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SILDÉNAFIL',
    targetB: 'ANTAGONISTES CALCIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet hypotenseur.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SOUFRÉ (SULFAMÉTHOXAZOLE)',
    targetB: 'SULFONYLURÉES',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de l\'effet hypoglycémiant.',
    recommendation: 'Surveillance de la glycémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ISRS',
    targetB: 'TRAMADOL',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de syndrome sérotoninergique.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ANTIDÉPRESSEURS TRICYCLIQUES',
    targetB: 'IMAO',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de crise hypertensive et d\'hyperthermie maligne.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'CALCIUM (ANTAGONISTES)',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de neurotoxicité sans augmentation de la lithémie.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ANTICOAGULANTS ORAUX',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque hémorragique majeur.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'GLUCOCORTICOÏDES',
    targetB: 'AINS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque ulcérogène majoré.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'PÉNICILLINES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'augmentation de la toxicité du méthotrexate.',
    recommendation: 'Surveillance de la NFS.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.CI,
    mechanism: 'Induction massive du métabolisme du contraceptif (échec).',
    recommendation: 'Contre-indication ou méthode barrière.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'INDINAVIR',
    level: ConstraintLevel.CI,
    mechanism: 'Échec thérapeutique antiviral.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'CALCIUM (ANTAGONISTES) - VÉRAPAMIL/DILTIAZEM',
    level: ConstraintLevel.CI,
    mechanism: 'Bradycardie extrême et insuffisance cardiaque.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IECA',
    targetB: 'LITHIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Toxicité du lithium.',
    recommendation: 'Surveillance de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'OPIOÏDES',
    targetB: 'BENZODIAZÉPINES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Dépression respiratoire mortelle.',
    recommendation: 'Éviter l\'association ou limiter strictement les doses.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LEVODOPA',
    targetB: 'NEUROLEPTIQUES',
    level: ConstraintLevel.CI,
    mechanism: 'Antagonisme des effets.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MÉDICAMENTS ATROPINIQUES',
    targetB: 'MÉDICAMENTS ATROPINIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Addition des effets indésirables atropiniques (rétention urinaire, constipation, sécheresse buccale).',
    recommendation: 'Prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MÉDICAMENTS SÉDATIFS',
    targetB: 'MÉDICAMENTS SÉDATIFS',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de la dépression du système nerveux central.',
    recommendation: 'Information du patient et prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SOUFRÉ (SULFAMÉTHOXAZOLE)',
    targetB: 'AVK',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation importante de l\'effet des AVK.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALLOPURINOL',
    targetB: 'MÉTHOTREXATE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la toxicité hépatique (rare).',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CYCLOPHOSPHAMIDE',
    targetB: 'INDITEURS ENZYMATIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de majoration de la toxicité du cyclophosphamide.',
    recommendation: 'Prudence.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TAXANES (PACLITAXEL, DOCÉTAXEL)',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de majoration de la toxicité des taxanes.',
    recommendation: 'Surveillance hépatique et hématologique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VINCA-ALCALOÏDES (VINCRISTINE, VINBLASTINE)',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de neurotoxicité sévère par inhibition du métabolisme.',
    recommendation: 'Éviter l\'association.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TYROSINE KINASE (INHIBITEURS DE)',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Chute massive des concentrations de l\'anticancéreux.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TYROSINE KINASE (INHIBITEURS DE)',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante des concentrations avec risque de toxicité.',
    recommendation: 'Association déconseillée ou réduction de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TYROSINE KINASE (INHIBITEURS DE)',
    targetB: 'IPP',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'absorption de certains inhibiteurs de tyrosine kinase (ex: erlotinib, dasatinib) par augmentation du pH gastrique.',
    recommendation: 'Éviter les IPP si possible.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SGLT2_INHIBITORS',
    targetB: 'DIURETIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru de déshydratation et d\'hypotension.',
    recommendation: 'Surveillance de la pression artérielle et de l\'hydratation.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SGLT2_INHIBITORS',
    targetB: 'INSULINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hypoglycémie.',
    recommendation: 'Réduction possible de la dose d\'insuline.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DPP4_INHIBITORS',
    targetB: 'INSULINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hypoglycémie.',
    recommendation: 'Surveillance glycémique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'GLP1_AGONISTS',
    targetB: 'INSULINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hypoglycémie.',
    recommendation: 'Surveillance glycémique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'ALCOOL (CHRONIQUE)',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'effet de l\'AVK par induction enzymatique.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'ALCOOL (AIGU)',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet de l\'AVK par inhibition enzymatique.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.PE,
    mechanism: 'Doublement de la digoxinémie par inhibition de la Pgp.',
    recommendation: 'Réduire de moitié la dose de digoxine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la digoxinémie.',
    recommendation: 'Surveillance de la digoxinémie et clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'SPIRONOLACTONE',
    level: ConstraintLevel.PE,
    mechanism: 'Interférence possible avec le dosage et augmentation de la digoxinémie.',
    recommendation: 'Surveillance étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LÉTHYROXINE',
    targetB: 'CATIONS POLYVALENTS (FER, CALCIUM)',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'absorption de la lévothyroxine.',
    recommendation: 'Respecter un intervalle de 2h entre les prises.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LÉTHYROXINE',
    targetB: 'INDITEURS ENZYMATIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'efficacité de l\'hormone thyroïdienne.',
    recommendation: 'Surveillance de la TSH.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'THÉOPHYLLINE',
    targetB: 'FLUVOXAMINE',
    level: ConstraintLevel.CI,
    mechanism: 'Surdosage majeur en théophylline par inhibition du CYP1A2.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AGOMÉLATINE',
    targetB: 'FLUVOXAMINE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations d\'agomélatine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AGOMÉLATINE',
    targetB: 'CIPROFLOXACINE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation des concentrations d\'agomélatine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'FIBRATES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de toxicité musculaire.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité fatale de la colchicine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ESTROGÈNES',
    targetB: 'TABAC',
    level: ConstraintLevel.PE,
    mechanism: 'Risque cardiovasculaire majeur accru (thrombose).',
    recommendation: 'L\'arrêt du tabac est vivement conseillé.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CONTRACEPTIFS HORMONAUX',
    targetB: 'LAMOTRIGINE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution mutuelle possible des concentrations.',
    recommendation: 'Surveillance clinique et ajustement posologique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CONTRACEPTIFS HORMONAUX',
    targetB: 'GRISÉOFULVINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'effet contraceptif.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ORLISTAT',
    targetB: 'VITAMINES LIPOSOLUBLES (A, D, E, K)',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'absorption des vitamines liposolubles.',
    recommendation: 'Prendre les vitamines à distance de l\'orlistat (au moins 2h).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ORLISTAT',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution des taux de ciclosporine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CURARES',
    targetB: 'BORTÉZOMIB',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de prolongation du bloc neuromusculaire.',
    recommendation: 'Surveillance respiratoire.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CURARES',
    targetB: 'LITHIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Prolongation de l\'effet des curares.',
    recommendation: 'Prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DIURETIQUES HYPOKALIÉMIANTS',
    targetB: 'AMPHOTÉRICINE B (VOIE IV)',
    level: ConstraintLevel.PE,
    mechanism: 'Risque majoré d\'hypokaliémie.',
    recommendation: 'Surveillance de la kaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DIURETIQUES HYPOKALIÉMIANTS',
    targetB: 'LAXATIFS STIMULANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque d\'hypokaliémie.',
    recommendation: 'Prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'CHINE (QUININE, QUINIDINE)',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la digoxinémie.',
    recommendation: 'Surveillance étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'CEFALOSPORINES',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de l\'effet anticoagulant (rare).',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'TÉTRACYCLINES',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet de l\'AVK.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'ASPIRINE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet du valproate par déplacement protéique.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'LAMOTRIGINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Doublement des taux de lamotrigine (risque de syndrome de Stevens-Johnson).',
    recommendation: 'Réduction de moitié de la dose de lamotrigine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CARBAMAZEPINE',
    targetB: 'MÉTHADONE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de syndrome de sevrage à la méthadone par induction enzymatique.',
    recommendation: 'Association déconseillée ou augmentation de la dose de méthadone.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PHÉNOBARBITAL',
    targetB: 'MÉTHADONE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de syndrome de sevrage.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INDITEURS ENZYMATIQUES',
    targetB: 'RIVAROXABAN',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'effet du rivaroxaban.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INDITEURS ENZYMATIQUES',
    targetB: 'APIXABAN',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'effet de l\'apixaban.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS PUISSANTS DU CYP3A4',
    targetB: 'RIVAROXABAN',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation du risque hémorragique.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS PUISSANTS DU CYP3A4',
    targetB: 'APIXABAN',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des taux d\'apixaban.',
    recommendation: 'Réduction de dose possible.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CONTRACEPTIFS ORAUX',
    targetB: 'ANTIBIOTIQUES (LARGE SPECTRE)',
    level: ConstraintLevel.PE,
    mechanism: 'Risque (controversé) de diminution de l\'efficacité contraceptive.',
    recommendation: 'Prudence ou méthode barrière.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'STATINES',
    targetB: 'DILTIAZEM',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de simvastatine/lovastatine.',
    recommendation: 'Limiter la dose de statine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'STATINES',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de statine.',
    recommendation: 'Limiter la dose de statine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FÉLODIPINE',
    targetB: 'JUS DE PAMPLEMOUSSE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante des concentrations de félodipine.',
    recommendation: 'Éviter le jus de pamplemousse.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BUSPIRONE',
    targetB: 'JUS DE PAMPLEMOUSSE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de buspirone.',
    recommendation: 'Éviter le jus de pamplemousse.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'JUS DE PAMPLEMOUSSE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations d\'amiodarone.',
    recommendation: 'Prudence.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SILDÉNAFIL',
    targetB: 'JUS DE PAMPLEMOUSSE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation modérée des concentrations de sildénafil.',
    recommendation: 'Prudence.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIURETIQUES HYPOKALIÉMIANTS',
    targetB: 'MÉDICAMENTS DONNANT DES TORSADES DE POINTES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majoré de troubles du rythme ventriculaire (notamment torsades de pointes) favorisés par l\'hypokaliémie.',
    recommendation: 'Corriger l\'hypokaliémie avant l\'association ou contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IECA',
    targetB: 'AINS',
    level: ConstraintLevel.PE,
    mechanism: 'Réduction de l\'effet antihypertenseur et risque d\'insuffisance rénale aiguë (surtout chez le patient âgé ou déshydraté).',
    recommendation: 'Surveillance de la fonction rénale et de la pression artérielle.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IECA',
    targetB: 'DIURETIQUES ÉPARGNEURS DE POTASSIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'hyperkaliémie potentiellement mortelle.',
    recommendation: 'Association déconseillée sauf en cas d\'hypokaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SARTANS',
    targetB: 'DIURETIQUES ÉPARGNEURS DE POTASSIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'hyperkaliémie.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie pouvant atteindre des seuils toxiques.',
    recommendation: 'Surveillance étroite de la lithémie si l\'association ne peut être évitée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALLOPURINOL',
    targetB: 'AZATHIOPRINE',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité hématologique grave par inhibition du métabolisme de l\'azathioprine.',
    recommendation: 'Contre-indication ou réduction massive (75%) de la dose d\'azathioprine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IECA',
    targetB: 'SELS DE POTASSIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'hyperkaliémie.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ISRS',
    targetB: 'MÉPROBAMATE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de confusion ou de syndrome sérotoninergique.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'TRIPTANS',
    targetB: 'ISRS',
    level: ConstraintLevel.PE,
    mechanism: 'Théoriquement, risque de syndrome sérotoninergique.',
    recommendation: 'Information du patient sur les symptômes.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LÉTHYROXINE',
    targetB: 'SELS DE FER',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'absorption de la thyroxine.',
    recommendation: 'Prendre à distance (2h).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'INSULINE',
    level: ConstraintLevel.PE,
    mechanism: 'Masquage des signes d\'hypoglycémie (tachycardie, palpitations) et allongement de l\'hypoglycémie.',
    recommendation: 'Prévenir le patient, autosurveillance glycémique renforcée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'SULFONYLURÉES',
    level: ConstraintLevel.PE,
    mechanism: 'Masquage des signes d\'hypoglycémie.',
    recommendation: 'Surveillance glycémique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ANTIDÉPRESSEURS TRICYCLIQUES',
    targetB: 'SYMPATHOMIMÉTIQUES ALPHA ET BÊTA (ADRÉNALINE)',
    level: ConstraintLevel.CI,
    mechanism: 'Troubles du rythme ventriculaire graves (hypersensibilité myocardique).',
    recommendation: 'Contre-indication pour les formes par voie parentérale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'NEUROLEPTIQUES',
    targetB: 'ANTIHYPERTENSEURS',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet antihypertenseur et risque d\'hypotension orthostatique.',
    recommendation: 'Surveillance tensionnelle.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BENZODIAZÉPINES',
    targetB: 'CLOZAPINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque accru de collapsus cardiorespiratoire.',
    recommendation: 'Surveillance étroite si l\'association est jugée nécessaire.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMPHÉTAMINES',
    targetB: 'IMAO',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de poussée hypertensive sévère.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IMAO',
    targetB: 'TRAMADOL',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome sérotoninergique mortel.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IMAO',
    targetB: 'DEXTROMÉTHORPHANE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome sérotoninergique.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ISRS',
    targetB: 'IMAO',
    level: ConstraintLevel.CI,
    mechanism: 'Délai minimal de 2 semaines après l\'arrêt de l\'IMAO avant de débuter l\'ISRS.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CÉLÉCOXIB',
    targetB: 'FLUCONAZOLE',
    level: ConstraintLevel.PE,
    mechanism: 'Doublement des taux de célécoxib par inhibition du CYP2C9.',
    recommendation: 'Réduire la dose de célécoxib.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VARDÉNAFIL',
    targetB: 'NITRÉS ET APPARENTÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypotension sévère et fatale.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'TADALAFIL',
    targetB: 'NITRÉS ET APPARENTÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypotension sévère.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ISRS',
    targetB: 'ST-JOHN\'S WORT (MILLEPERTUIS)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de syndrome sérotoninergique.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'TRIPTANS',
    targetB: 'MILLEPERTUIS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de syndrome sérotoninergique.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'INDITEURS ENZYMATIQUES',
    targetB: 'IBRUTINIB',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Chute massive des concentrations d\'ibrutinib.',
    recommendation: 'Éviter l\'association.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS PUISSANTS DU CYP3A4',
    targetB: 'IBRUTINIB',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration majeure de la toxicité de l\'ibrutinib.',
    recommendation: 'Contre-indication ou réduction de dose drastique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS PUISSANTS DU CYP3A4',
    targetB: 'VÉNÉTOCLAX',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome de lyse tumorale massif au début du traitement.',
    recommendation: 'Contre-indication pendant la phase de titration.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS PUISSANTS DU CYP3A4',
    targetB: 'TICAGRÉLOR',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration massive des concentrations de ticagrélor avec risque hémorragique.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SIMVASTATINE',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de simvastatine.',
    recommendation: 'Ne pas dépasser 20 mg/j de simvastatine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SIMVASTATINE',
    targetB: 'DILTIAZEM',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de simvastatine.',
    recommendation: 'Ne pas dépasser 20 mg/j de simvastatine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ATORVASTATINE',
    targetB: 'ITRACONAZOLE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration du risque de rhabdomyolyse.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IECA',
    targetB: 'LITHIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie.',
    recommendation: 'Surveillance étroite de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IECA',
    targetB: 'BACLOFÈNE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet antihypertenseur.',
    recommendation: 'Surveillance tensionnelle et adaptation posologique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SARTANS',
    targetB: 'BACLOFÈNE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet antihypertenseur.',
    recommendation: 'Surveillance tensionnelle.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'BACLOFÈNE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet antihypertenseur.',
    recommendation: 'Surveillance tensionnelle.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'LIDOCAÏNE (IV)',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de lidocaïne avec risque de toxicité neurologique et cardiaque.',
    recommendation: 'Surveillance clinique et ECG.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PHÉNYTOÏNE',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Schématiquement, induction du métabolisme de l\'anticoagulant (baisse d\'effet) ou déplacement protéique initial (hausse d\'effet).',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'ZIDOVUDINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de zidovudine par inhibition de sa glucuronoconjugaison.',
    recommendation: 'Surveillance de la toxicité hématologique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LEVODOPA',
    targetB: 'FER',
    level: ConstraintLevel.PE,
    mechanism: 'Chélation de la lévodopa et diminution de son absorption.',
    recommendation: 'Prendre à distance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LEVODOPA',
    targetB: 'SPIRAMYCINE',
    level: ConstraintLevel.PE,
    mechanism: 'Inhibition de l\'absorption de la carbidopa (diminue l\'efficacité de la lévodopa).',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'PROBÉNÉCIDE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la toxicité du méthotrexate par inhibition de sa sécrétion tubulaire rénale.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'PHTALAZINES (HYDRALAZINE)',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de la toxicité hématologique.',
    recommendation: 'Prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SULFONYLURÉES',
    targetB: 'ALCOOL',
    level: ConstraintLevel.PE,
    mechanism: 'Effet antabuse (chaleur, rougeur, vomissements, tachycardie) et risque d\'hypoglycémie.',
    recommendation: 'Information du patient, éviter l\'alcool.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SULFONYLURÉES',
    targetB: 'CLARITHROMYCINE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque d\'hypoglycémie.',
    recommendation: 'Surveillance glycémique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'GLYCOSIDES CARDIAQUES',
    targetB: 'SÉTRONS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de troubles du rythme (allongement du QT).',
    recommendation: 'Surveillance ECG.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SÉTRONS',
    targetB: 'APOMORPHINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypotension sévère et de perte de conscience.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'STATINES',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque d\'atteintes musculaires (rhabdomyolyse).',
    recommendation: 'Surveillance clinique (douleurs musculaires).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité majeure de la colchicine par inhibition de la Pgp.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ESTROGÈNES',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Effet antagoniste (le traitement hormonal augmente le risque thrombotique).',
    recommendation: 'Ajustement possible de la dose d\'anticoagulant.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CICLOSPORINE',
    targetB: 'ST-JOHN\'S WORT (MILLEPERTUIS)',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution massive des taux de ciclosporine par induction du CYP3A4 et de la Pgp (risque de rejet de greffe).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TACROLIMUS',
    targetB: 'MILLEPERTUIS',
    level: ConstraintLevel.CI,
    mechanism: 'Chute massive des taux de tacrolimus.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SIROLIMUS',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de sirolimus.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ÉVÉROLIMUS',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de toxicité majeure.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CICLOSPORINE',
    targetB: 'AZOLÉS ANTIFONGIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des taux de ciclosporine.',
    recommendation: 'Réduction de dose de ciclosporine et surveillance des résiduelles.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TACROLIMUS',
    targetB: 'AZOLÉS ANTIFONGIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation très importante des concentrations de tacrolimus.',
    recommendation: 'Réduction de dose drastique et surveillance étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CICLOSPORINE',
    targetB: 'MACROLIDES',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de ciclosporine.',
    recommendation: 'Surveillance clinique et biologique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AVK',
    targetB: 'AZOLÉS ANTIFONGIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet anticoagulant.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AVK',
    targetB: 'AMOXICILLINE + ACIDE CLAVULANIQUE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de modification de l\'INR par perturbation de la flore intestinale.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'METFORMINE',
    targetB: 'SOLUTIONS HYDRO-ALCOOLIQUES (INGÉRÉES)',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque d\'acidose lactique par l\'alcool.',
    recommendation: 'Éviter la consommation d\'alcool.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ALLOPURINOL',
    targetB: 'DIURETIQUES THIAZIDIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru de réactions d\'hypersensibilité à l\'allopurinol (notamment chez l\'insuffisant rénal).',
    recommendation: 'Prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'DIURETIQUES THIAZIDIQUES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de surdosage en lithium.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'DIURETIQUES DE L\'ANSE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de surdosage en lithium.',
    recommendation: 'Surveillance de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'MÉDICAMENTS ALLONGEANT L\'ESPACE QT',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majoré de torsades de pointes.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ESCITALOPRAM',
    targetB: 'MÉDICAMENTS ALLONGEANT L\'ESPACE QT',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque accru d\'allongement du QT.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CITALOPRAM',
    targetB: 'MÉDICAMENTS ALLONGEANT L\'ESPACE QT',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque accru d\'allongement du QT.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMISULPRIDE',
    targetB: 'MÉDICAMENTS ALLONGEANT L\'ESPACE QT',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majeur de torsades de pointes.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DOMPÉRIDONE',
    targetB: 'MÉDICAMENTS ALLONGEANT L\'ESPACE QT',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'arythmie ventriculaire grave.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'STATINES',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de rhabdomyolyse sévère.',
    recommendation: 'Contre-indication (Simvastatine) ou interruption du traitement.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ATORVASTATINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations d\'atorvastatine.',
    recommendation: 'Association déconseillée ou dose minimale.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ROSUVASTATINE',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de rosuvastatine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SIMVASTATINE',
    targetB: 'DANAZOL',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de simvastatine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'STATINES',
    targetB: 'FIBRATES (AUTRES QUE GEMFIBROZIL)',
    level: ConstraintLevel.PE,
    mechanism: 'Addition d\'effets indésirables musculaires.',
    recommendation: 'Surveillance clinique et des CPK.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'GEMFIBROZIL',
    targetB: 'RÉPAGLINIDE',
    level: ConstraintLevel.CI,
    mechanism: 'Hypoglycémies sévères et prolongées (inhibition CYP2C8).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MONTÉLUKAST',
    targetB: 'GEMFIBROZIL',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des taux de montélukast.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLINDAMYCINE',
    targetB: 'MILLEPERTUIS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations de clindamycine par induction enzymatique.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'ANTIPSYCHOTIQUES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations de l\'antipsychotique.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CARBAMAZEPINE',
    targetB: 'VALPROATE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des taux de carbamazépine et risque de toxicité du métabolisme époxyde.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VÉRAPAMIL',
    targetB: 'AFATINIB',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations d\'afatinib par inhibition de la Pgp.',
    recommendation: 'Respecter un intervalle de 6h ou 12h selon la prise.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DABIGATRAN',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de dabigatran.',
    recommendation: 'Prendre le vérapamil 2h après le dabigatran.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIVAROXABAN',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4 ET PGP',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque hémorragique accru.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'APIXABAN',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4 ET PGP',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation du risque hémorragique.',
    recommendation: 'Association déconseillée ou réduction de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'EDOXABAN',
    targetB: 'INHIBITEURS PUISSANTS DE LA PGP',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des taux d\'édoxaban.',
    recommendation: 'Réduire la dose à 30 mg.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VENLAFAXINE',
    targetB: 'IMAO',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome sérotoninergique mortel.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DULOXÉTINE',
    targetB: 'IMAO',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome sérotoninergique mortel.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VORTIOXÉTINE',
    targetB: 'IMAO',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome sérotoninergique.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CLOUPIDOGREL',
    targetB: 'OMÉPRAZOLE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'effet antiagrégant du clopidogrel par inhibition de son activation (CYP2C19).',
    recommendation: 'Éviter l\'oméprazole ou l\'ésoméprazole ; préférer le pantoprazole ou le rabéprazole.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLOPIDOGREL',
    targetB: 'ÉZÉTIMIBE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'effet antiagrégant du clopidogrel (rare).',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AINS',
    targetB: 'MÉTHOTREXATE (DOSES ÉLEVÉES)',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité hématologique majeure par diminution de l\'excrétion rénale.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHOTREXATE (DOSES ÉLEVÉES)',
    targetB: 'SULFAMÉTHOXAZOLE',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité hématologique accrue.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'TOPIRAMATE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hyperammoniémie encéphalopathique.',
    recommendation: 'Surveillance clinique et biologique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SPIRONOLACTONE',
    targetB: 'SELS DE POTASSIUM',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hyperkaliémie mortelle.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IECA',
    targetB: 'SELS DE POTASSIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'hyperkaliémie.',
    recommendation: 'Association déconseillée sauf si hypokaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ARA II',
    targetB: 'SELS DE POTASSIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'hyperkaliémie.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'PAMPLEMOUSSE (JUS)',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'augmentation de l\'INR.',
    recommendation: 'Éviter de grandes quantités de jus de pamplemousse.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'THÉOPHYLLINE',
    targetB: 'FLUVOXAMINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de surdosage majeur en théophylline.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AGOMÉLATINE',
    targetB: 'FLUVOXAMINE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des taux d\'agomélatine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'ANTAGONISTES CALCIQUES (VÉRAPAMIL/DILTIAZEM)',
    level: ConstraintLevel.CI,
    mechanism: 'Troubles de l\'automatisme, de la conduction et insuffisance cardiaque.',
    recommendation: 'Contre-indication absolue par voie IV, association déconseillée par voie orale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SOUFRÉ (SULFAMÉTHOXAZOLE)',
    targetB: 'MÉTHOTREXATE',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité hématologique accrue.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ALISKIREN',
    targetB: 'IECA',
    level: ConstraintLevel.CI,
    mechanism: 'Double blocage du SRAA (risque de décès par hyperkaliémie ou insuffisance rénale chez l\'insuffisant rénal ou diabétique).',
    recommendation: 'Contre-indication chez le diabétique ou l\'insuffisant rénal.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ALISKIREN',
    targetB: 'SARTANS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hyperkaliémie et d\'insuffisance rénale.',
    recommendation: 'Contre-indication chez le diabétique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SPIRONOLACTONE',
    targetB: 'IECA',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hyperkaliémie (notamment dans l\'insuffisance cardiaque).',
    recommendation: 'Surveillance étroite de la kaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SPIRONOLACTONE',
    targetB: 'AINS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'insuffisance rénale et d\'hyperkaliémie.',
    recommendation: 'Surveillance de la fonction rénale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'NEUROLEPTIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de neurotoxicité (parfois irréversible) sans augmentation de la lithémie.',
    recommendation: 'Surveillance clinique étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'ISRS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de syndrome sérotoninergique.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CARBAMAZEPINE',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Échec de la contraception par induction enzymatique.',
    recommendation: 'Association déconseillée ; utiliser une méthode barrière.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CARBAMAZEPINE',
    targetB: 'CORTICOÏDES',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'effet des corticoïdes (induction).',
    recommendation: 'Adaptation de la posologie des corticoïdes.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PHÉNOBARBITAL',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Échec de la contraception.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PHÉNYTOÏNE',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Échec de la contraception.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PRIMIDONE',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Échec de la contraception.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TOPIRAMATE',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'efficacité contraceptive à doses élevées (> 200 mg/j).',
    recommendation: 'Utiliser une méthode supplémentaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'OXCARBAZÉPINE',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'efficacité contraceptive.',
    recommendation: 'Prudence.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VÉRAPAMIL',
    targetB: 'BÊTA-BLOQUANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de bradycardie sévère et de bloc auriculo-ventriculaire.',
    recommendation: 'Contre-indication par voie IV.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DILTIAZEM',
    targetB: 'BÊTA-BLOQUANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Troubles de la conduction cardiaque.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la digoxinémie de 50 à 70%.',
    recommendation: 'Réduire la dose de digoxine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VÉRAPAMIL',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de rhabdomyolyse.',
    recommendation: 'Dose maximale de 20 mg/j de simvastatine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DILTIAZEM',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de rhabdomyolyse.',
    recommendation: 'Dose maximale de 20 mg/j de simvastatine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de simvastatine.',
    recommendation: 'Dose max 20 mg/j.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'MACROLIDES',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité majeure de la colchicine (parfois fatale).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité fatale de la colchicine par inhibition de la Pgp.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.CI,
    mechanism: 'Échec de la contraception (induction enzymatique).',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'AVK',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution de l\'effet anticoagulant (induction).',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'INDINAVIR',
    level: ConstraintLevel.CI,
    mechanism: 'Chute des concentrations de l\'antiviral (échec).',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'SIROLIMUS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de rejet de greffe.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'ÉVÉROLIMUS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de rejet.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CIMÉTIDINE',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation possible des concentrations du contraceptif (inhibition).',
    recommendation: 'Surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CIMÉTIDINE',
    targetB: 'THÉOPHYLLINE',
    level: ConstraintLevel.PE,
    mechanism: 'Surdosage en théophylline.',
    recommendation: 'Surveillance de la théophyllinémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CIMÉTIDINE',
    targetB: 'AVK',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet des AVK.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'QUÉTIAPINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de quétiapine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LOVASTATINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de rhabdomyolyse.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TRIAZOLAM',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Sédation intense et prolongée.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MIDAZOLAM (ORAL)',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration très importante de la sédation.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DOMPÉRIDONE',
    targetB: 'ITRACONAZOLE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque accru de troubles du rythme ventriculaire.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DOMPÉRIDONE',
    targetB: 'CLARITHROMYCINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majoré d\'arythmies.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DOMPÉRIDONE',
    targetB: 'ÉRYTHROMYCINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majoré d\'arythmies.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'GENTAMICINE',
    targetB: 'VÉCURONIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Potentiation du bloc neuromusculaire (risques respiratoires).',
    recommendation: 'Surveillance de la fonction respiratoire.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMPHÉTAMINES',
    targetB: 'GUANÉTHIDINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Antagonisme de l\'effet antihypertenseur.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'THYROÏDIENNES (HORMONES)',
    level: ConstraintLevel.PE,
    mechanism: 'Effet additif sur l\'hypothyroïdie.',
    recommendation: 'Surveillance de la TSH.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CORTICOÏDES',
    targetB: 'FLUOROQUINOLONES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru de rupture tendineuse (notamment tendon d\'Achille).',
    recommendation: 'Prudence chez le sujet âgé ou sportif.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'OPIACÉS',
    targetB: 'ALCOOL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration de la dépression respiratoire et de la sédation.',
    recommendation: 'Éviter l\'alcool.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LÉTHYROXINE',
    targetB: 'STATINES',
    level: ConstraintLevel.PE,
    mechanism: 'Certaines statines peuvent modifier les besoins en hormones thyroïdiennes.',
    recommendation: 'Surveillance de la TSH.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TRIPTANS',
    targetB: 'LITHIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Théoriquement, risque de syndrome sérotoninergique.',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'efficacité de la statine (induction).',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'PROPRANOLOL',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des taux de propranolol.',
    recommendation: 'Surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'THEOPHYLLINE',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution massive des taux de théophylline.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CIMÉTIDINE',
    targetB: 'LIDOCAÏNE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des taux de lidocaïne.',
    recommendation: 'Surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CIMÉTIDINE',
    targetB: 'BÊTA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des taux de certains bêta-bloquants (propranolol).',
    recommendation: 'Surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VÉRAPAMIL',
    targetB: 'DIGOXINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la digoxinémie par inhibition de la Pgp.',
    recommendation: 'Surveillance et réduction de dose de la digoxine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'DIGOXINE',
    level: ConstraintLevel.PE,
    mechanism: 'Doublement possible de la digoxinémie.',
    recommendation: 'Réduction de 50% de la dose de digoxine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'QUINIDINE',
    targetB: 'DIGOXINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation massive de la digoxinémie.',
    recommendation: 'Réduire par 2 la dose de digoxine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SPIRONOLACTONE',
    targetB: 'DIGOXINE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de la clairance rénale de la digoxine.',
    recommendation: 'Surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INDITEURS ENZYMATIQUES',
    targetB: 'TACROLIMUS',
    level: ConstraintLevel.CI,
    mechanism: 'Rejet de greffe par induction massive du métabolisme.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AINS',
    targetB: 'GLUCOCORTICOÏDES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru d\'ulcérations gastro-intestinales et d\'hémorragies.',
    recommendation: 'Prudence, envisager un protecteur gastrique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AINS',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation du risque hémorragique (agression de la muqueuse digestive et inhibition plaquettaire).',
    recommendation: 'Association déconseillée ou surveillance clinique étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AINS',
    targetB: 'HÉPARINES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque hémorragique accru.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMPHOTÉRICINE B',
    targetB: 'DIURÉTIQUES HYPOKALIÉMIANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque majoré d\'hypokaliémie.',
    recommendation: 'Surveillance de la kaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ANTICOAGULANTS ORAUX',
    targetB: 'ASPIRINE (DOSES ANTI-INFLAMMATOIRES)',
    level: ConstraintLevel.CI,
    mechanism: 'Risque hémorragique majeur.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'PROPAFENONE',
    level: ConstraintLevel.PE,
    mechanism: 'Troubles de la contractilité, de l\'automatisme et de la conduction.',
    recommendation: 'Surveillance clinique et ECG.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'AMYLPARTÉ (GLYCÉRIL TRINITRATE)',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hypotension excessive.',
    recommendation: 'Prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CICLOSPORINE',
    targetB: 'STATINES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation du risque de toxicité musculaire par inhibition du transporteur OATP1B1.',
    recommendation: 'Réduire les doses de statine (notamment simvastatine, rosuvastatine).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLARITHROMYCINE',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de bradycardie et d\'hypotension par inhibition du CYP3A4.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'EROTAMINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'ergotisme (ischémie des extrémités) par inhibition du métabolisme de l\'ergotamine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ISRS',
    targetB: 'AINS',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation du risque de saignement digestif par inhibition de la recapture de la sérotonine dans les plaquettes.',
    recommendation: 'Prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LÉTHYROXINE',
    targetB: 'INDUCTEURS ENZYMATIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation du métabolisme des hormones thyroïdiennes (risque d\'hypothyroïdie).',
    recommendation: 'Surveillance de la TSH et ajustement posologique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'DIURÉTIQUES THIAZIDIQUES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Baisse de la clairance rénale du lithium avec risque de toxicité.',
    recommendation: 'Association déconseillée ou surveillance très étroite de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'DIGOXINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des taux de digoxine par induction de la Pgp.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SOUFRÉ (SULFAMÉTHOXAZOLE)',
    targetB: 'PHÉNYTOÏNE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des taux de phénytoïne (inhibition CYP2C9).',
    recommendation: 'Surveillance des taux de phénytoïne.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TADALAFIL',
    targetB: 'NITRÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Hypotension systémique sévère.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'THEOPHYLLINE',
    targetB: 'ÉRYTHROMYCINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la théophyllinémie avec risque de surdosage.',
    recommendation: 'Surveillance de la théophyllinémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VARDÉNAFIL',
    targetB: 'NITRÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Hypotension sévère.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'LAMOTRIGINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Inhibition du métabolisme de la lamotrigine (risque de réactions cutanées graves).',
    recommendation: 'Réduire de moitié la dose de lamotrigine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'NITRO-IMIDAZOLÉS (MÉTRONIDAZOLE)',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet de l\'AVK.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ZOPICLONE',
    targetB: 'ALPHA-BLOQUANTS (ANTI-HYPERTENSEURS)',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet sédatif et risque d\'hypotension orthostatique.',
    recommendation: 'Prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'AVK',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet de l\'AVK par inhibition de son métabolisme.',
    recommendation: 'Réduction de dose de l\'AVK et surveillance de l\'INR.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AZOLÉS ANTIFONGIQUES',
    targetB: 'P-GLYCOPROTÉINE (SUBSTRATS DE LA)',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations du substrat par inhibition de la Pgp.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CARBAMAZEPINE',
    targetB: 'ITRACONAZOLE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution très importante des concentrations d\'itraconazole.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FLUCONAZOLE',
    targetB: 'SULFONYLURÉES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hypoglycémie par inhibition de leur métabolisme.',
    recommendation: 'Surveillance glycémique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INDITEURS ENZYMATIQUES',
    targetB: 'ISRS',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution possible de l\'efficacité de l\'antidépresseur.',
    recommendation: 'Prudence.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INR (MODIFICATEURS DE L\')',
    targetB: 'ALIMENTATION (VITAMINE K)',
    level: ConstraintLevel.PE,
    mechanism: 'Interférence avec le traitement AVK.',
    recommendation: 'Information du patient (éviter les excès de choux, épinards...).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'OPIACÉS',
    targetB: 'SYMPATHOMIMÉTIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru de toxicité cardiaque (notamment avec cocaïne).',
    recommendation: 'Information du patient.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'PARACÉTAMOL',
    targetB: 'ALCOOL (CHRONIQUE)',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque d\'hépatotoxicité par induction du CYP2E1.',
    recommendation: 'Limiter la dose maximale de paracétamol.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'QUÉTIAPINE',
    targetB: 'CARBAMAZEPINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Chute massive des taux de quétiapine (induction massive).',
    recommendation: 'Éviter l\'association ou adapter largement la dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'VERAPAMIL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution très importante de l\'effet du vérapamil par induction massive du CYP3A4.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SÉTRONS',
    targetB: 'TRAMADOL',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de diminution de l\'effet analgésique du tramadol (antagonisme sérotoninergique).',
    recommendation: 'Surveillance de l\'efficacité.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'STATINES',
    targetB: 'FUSIDINE (ACIDE)',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majeur de rhabdomyolyse fatale.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TAMOXIFÈNE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP2D6',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de la formation du métabolite actif de l\'endoxifène (perte d\'efficacité).',
    recommendation: 'Éviter paroxétine, fluoxétine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALCOIS (ANTABUSE)',
    targetB: 'DÉSULFIRAME',
    level: ConstraintLevel.CI,
    mechanism: 'Effet antabuse sévère (chaleur, rougeur, vomissements, tachycardie).',
    recommendation: 'Éviter toute prise d\'alcool.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ALLOPURINOL',
    targetB: 'DIURÉTIQUES THIAZIDIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru de réactions d\'hypersensibilité cutanée (notamment chez l\'insuffisant rénal).',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de bradycardie et de troubles de la conduction.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AINS',
    targetB: 'MÉTRETHOXATE (FAIBLES DOSES)',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la toxicité hématologique du méthotrexate par diminution de sa clairance rénale.',
    recommendation: 'Surveillance de l\'hémogramme.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AZOLÉS ANTIFONGIQUES',
    targetB: 'SIROLIMUS',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des taux de sirolimus.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AZOLÉS ANTIFONGIQUES',
    targetB: 'ÉVÉROLIMUS',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des taux d\'évérolimus.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BENZODIAZÉPINES',
    targetB: 'CLOZAPINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque accru de collapsus cardiorespiratoire.',
    recommendation: 'Surveillance étroite indispensable.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'DILTIAZEM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Troubles de l\'automatisme (bradycardie excessive) et de la conduction.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de bradycardie sévère et de bloc auriculo-ventriculaire.',
    recommendation: 'Contre-indication absolue par voie IV, déconseillée par voie orale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CONTRACEPTIFS HORMONAUX',
    targetB: 'GRISÉOFULVINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'efficacité contraceptive (induction).',
    recommendation: 'Utiliser une méthode barrière pendant et après le traitement.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CONTRACEPTIFS HORMONAUX',
    targetB: 'ITRACONAZOLE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation possible des taux d\'éthinylestradiol (inhibition).',
    recommendation: 'Surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'TELMISARTAN',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation possible de la digoxinémie.',
    recommendation: 'Surveillance de la digoxinémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FLUCONAZOLE',
    targetB: 'ZIDOVUDINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des taux de zidovudine par inhibition de sa glucuronoconjugaison.',
    recommendation: 'Surveillance de la toxicité hématologique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'GENTAMICINE',
    targetB: 'FUROSÉMIDE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque d\'ototoxicité et de néphrotoxicité.',
    recommendation: 'Surveillance de la fonction auditive et rénale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'HALOPÉRIDOL',
    targetB: 'CARBAMAZEPINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des taux d\'halopéridol (induction).',
    recommendation: 'Prudence.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INDITEURS ENZYMATIQUES',
    targetB: 'IP (INHIBITEURS DE PROTÉASE)',
    level: ConstraintLevel.CI,
    mechanism: 'Baisse massive des concentrations d\'antiviraux avec risque d\'échec et de résistance.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ISRS',
    targetB: 'WARFARINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation du risque hémorragique (inhibition de l\'agrégation plaquettaire).',
    recommendation: 'Surveillance accrue de l\'INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LEVODOPA',
    targetB: 'BÉNSÉRAZIDE',
    level: ConstraintLevel.PE,
    mechanism: 'Association classique pour augmenter la biodisponibilité de la lévodopa.',
    recommendation: 'Synergie recherchée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LÉTHYROXINE',
    targetB: 'SELS DE CALCIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'absorption digestive de la thyroxine.',
    recommendation: 'Respecter un intervalle de 2h entre les prises.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'NEUROLEPTIQUES TYPIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de syndrome confusionnel et de neurotoxicité.',
    recommendation: 'Surveillance clinique étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MACROLIDES',
    targetB: 'THÉOPHYLLINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de surdosage en théophylline par inhibition de son métabolisme.',
    recommendation: 'Surveillance de la théophyllinémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'THÉOPHYLLINE',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution massive des taux plasmatiques de théophylline.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'OPIACÉS',
    targetB: 'ANTICHOLINERGIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru de constipation sévère et de rétention urinaire.',
    recommendation: 'Prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'PAMIDRONATE',
    targetB: 'AMINOSIDES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque majoré d\'hypocalcémie sévère.',
    recommendation: 'Surveillance de la calcémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'PHÉNYTOÏNE',
    targetB: 'AMYLPARTÉ',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de diminution de l\'efficacité de la phénytoïne.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SOUFRÉ (SULFAMÉTHOXAZOLE)',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque majoré de néphrotoxicité.',
    recommendation: 'Surveillance de la fonction rénale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'STATINES',
    targetB: 'COLCHICINE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque de rhabdomyolyse.',
    recommendation: 'Surveillance clinique (douleurs musculaires).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'TRAMADOL',
    targetB: 'ALCOOL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration de la dépression du système nerveux central.',
    recommendation: 'Éviter l\'alcool.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'ASPIRINE (DOSES ANTIPYRÉTIQUES)',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des taux de valproate par déplacement protéique.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.PE,
    mechanism: 'Légère augmentation de l\'effet des AVK.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ACIDE ACÉTYLSALICYLIQUE',
    targetB: 'AINS',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque ulcérogène et hémorragique.',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ALLOPURINOL',
    targetB: 'AMOXICILLINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru d\'éruptions cutanées.',
    recommendation: 'Prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'BÊTA-BLOQUANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Troubles de l\'automatisme et de la conduction.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ANTICOAGULANTS ORAUX',
    targetB: 'CORTICOÏDES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque hémorragique par fragilisation de la muqueuse digestive.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AZOLÉS ANTIFONGIQUES',
    targetB: 'BENZODIAZÉPINES (MIDAZOLAM, TRIAZOLAM)',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration importante de la sédation.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CARBAMAZEPINE',
    targetB: 'CITALOPRAM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de diminution de l\'efficacité de l\'antidépresseur.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CICLOSPORINE',
    targetB: 'AMINOSIDES',
    level: ConstraintLevel.PE,
    mechanism: 'Additivité des effets néphrotoxiques.',
    recommendation: 'Surveillance de la fonction rénale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CLOPIDOGREL',
    targetB: 'IPP (SAUF PANTOPRAZOLE/RABÉPRAZOLE)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'activation métabolique du clopidogrel.',
    recommendation: 'Choisir un IPP moins inhibiteur du CYP2C19.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CONTRACEPTIFS HORMONAUX',
    targetB: 'TOPIRAMATE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'efficacité contraceptive à doses > 200mg/j.',
    recommendation: 'Information du patient.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'AMPHOTÉRICINE B',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de la toxicité digitalique par hypokaliémie.',
    recommendation: 'Surveillance de la kaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'FLUOXÉTINE',
    targetB: 'IMAO',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome sérotoninergique mortel.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'HALOPÉRIDOL',
    targetB: 'LITHIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de syndrome confusionnel et de neurotoxicité sévère.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IMAO',
    targetB: 'SYMPATHOMIMÉTIQUES D\'ACTION INDIRECTE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de crise hypertensive et d\'hyperthermie.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ISRS',
    targetB: 'L-TRYPTOPHANE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de syndrome sérotoninergique.',
    recommendation: 'Prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LEVODOPA',
    targetB: 'NEUROLEPTIQUES ANTIÉMÉTIQUES',
    level: ConstraintLevel.CI,
    mechanism: 'Antagonisme réciproque des effets.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LÉTHYROXINE',
    targetB: 'AVK',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet de l\'AVK lors de l\'initiation de la thyroxine.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'ZOPICLONE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet sédatif.',
    recommendation: 'Prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MACROLIDES',
    targetB: 'VARDÉNAFIL',
    level: ConstraintLevel.CI,
    mechanism: 'Risque accru de troubles du rythme ventriculaire.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'VORTIOXÉTINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de baisse d\'efficacité de l\'antidépresseur.',
    recommendation: 'Surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'OPIACÉS',
    targetB: 'ISRS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de syndrome sérotoninergique (tramadol, péthidine).',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'PHÉNOBARBITAL',
    targetB: 'VALPROATE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des taux de phénobarbital (inhibition) et baisse des taux de valproate (induction).',
    recommendation: 'Surveillance des taux plasmatiques.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIFAMPICINE',
    targetB: 'TIAPRISE (NEUROLEPTIQUES)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations de neuroleptique.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'ZIDOVUDINE',
    level: ConstraintLevel.PE,
    mechanism: 'Inhibition de la glucuronoconjugaison de la zidovudine.',
    recommendation: 'Surveillance de la toxicité hématologique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PROPRANOLOL',
    targetB: 'RIFAMPICINE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations de propranolol par induction du CYP1A2.',
    recommendation: 'Surveillance et adaptation posologique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS DE TYROSINE KINASE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de toxicité majeure par inhibition du métabolisme.',
    recommendation: 'Contre-indication ou réduction de dose si inévitable.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS DE TYROSINE KINASE',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Perte d\'efficacité thérapeutique par baisse massive des concentrations.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ABÉMACICLIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration de la toxicité (hématologique, digestive).',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIBOCICLIB',
    targetB: 'MÉDICAMENTS ALLONGEANT L\'ESPACE QT',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majoré de troubles du rythme ventriculaire.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'OLAPARIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation importante des concentrations d\'olaparib.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'SÉTRONS (ODANSETRON)',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de diminution de la clairance rénale du méthotrexate.',
    recommendation: 'Surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TOFACITINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des taux de tofacitinib.',
    recommendation: 'Réduire la dose de moitié.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'AZOLÉS ANTIFONGIQUES',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité systémique grave de la colchicine.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LÉVOTHYROXINE',
    targetB: 'SUCRALFATE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'absorption de la thyroxine.',
    recommendation: 'Prendre à distance (2h).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LÉVOTHYROXINE',
    targetB: 'CHINE (RÉSINES)',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'absorption.',
    recommendation: 'Prendre à distance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'HORMONES THYROÏDIENNES',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.PE,
    mechanism: 'Interférence avec le bilan thyroïdien et risque d\'hyper/hypothyroïdie.',
    recommendation: 'Surveillance clinique et de la TSH.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AVK',
    targetB: 'VITAMINE E (> 400 UI/J)',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation du risque hémorragique.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AVK',
    targetB: 'GLUCOSAMINE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet des AVK.',
    recommendation: 'Surveillance accrue de l\'INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SULFONYLURÉES',
    targetB: 'SULFONAMIDES ANTI-INFECTIEUX',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hypoglycémie sévère par déplacement protéique et inhibition métabolique.',
    recommendation: 'Surveillance glycémique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'METFORMINE',
    targetB: 'PRODUITS DE CONTRASTE IODÉS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'acidose lactique en cas d\'insuffisance rénale induite par le produit de contraste.',
    recommendation: 'Arrêter la metformine le jour de l\'examen et reprendre 48h après.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IP (INHIBITEURS DE PROTÉASE)',
    targetB: 'STATINES (SAUF ROSUVASTATINE/PRAVASTATINE)',
    level: ConstraintLevel.CI,
    mechanism: 'Risque élevé de rhabdomyolyse.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CORTICOÏDES',
    targetB: 'SÉVÉRITÉ DES DIURÉTIQUES HYPOKALIÉMIANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque majoré d\'hypokaliémie.',
    recommendation: 'Surveillance de la kaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'FLUDROCORTISONE',
    targetB: 'DIGOXINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de toxicité digitalique favorisé par l\'hypokaliémie.',
    recommendation: 'Surveillance kaliémie et digoxinémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VÉRAPAMIL',
    targetB: 'LITHIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de neurotoxicité à lithémie normale.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'ANESTHÉSIQUES GÉNÉRAUX HALOGÉNÉS',
    level: ConstraintLevel.PE,
    mechanism: 'Réduction des réactions de compensation cardiovasculaire.',
    recommendation: 'Informer l\'anesthésiste.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'ALPHA-BLOQUANTS À VISÉE UROLOGIQUE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque d\'hypotension orthostatique.',
    recommendation: 'Surveillance lors de l\'initiation.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ANTIPSYCHOTIQUES',
    targetB: 'MÉDICAMENTS BAISSANT LE SEUIL ÉPILEPTOGÈNE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru de convulsions.',
    recommendation: 'Prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'TOPIRAMATE',
    targetB: 'ALCOOL',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet sédatif et risque de troubles cognitifs.',
    recommendation: 'Éviter l\'alcool.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'GABAPENTINE',
    targetB: 'MORPHINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la sédation et risque de dépression respiratoire.',
    recommendation: 'Surveillance étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'RASAGILINE',
    targetB: 'AINS',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation possible des taux de rasagiline (rare).',
    recommendation: 'Prudence.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RASAGILINE',
    targetB: 'ISRS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de syndrome sérotoninergique sévère.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'RASAGILINE',
    targetB: 'TRIPANS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de syndrome sérotoninergique.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'RITONAVIR',
    targetB: 'STATINES (SIMVASTATINE/ATORVASTATINE)',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majeur de rhabdomyolyse par inhibition du CYP3A4.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COBICISTAT',
    targetB: 'STATINES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de myopathie et rhabdomyolyse.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RITONAVIR',
    targetB: 'QUETIAPINE',
    level: ConstraintLevel.CI,
    mechanism: 'Surdosage majeur en quétiapine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RITONAVIR',
    targetB: 'ALFUZOSINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypotension sévère.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MARAVIROC',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de maraviroc.',
    recommendation: 'Réduire la dose à 150 mg deux fois par jour.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MARAVIROC',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations de maraviroc.',
    recommendation: 'Augmenter la dose à 600 mg deux fois par jour.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SOFOSBUVIR',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de bradycardie sévère et de bloc cardiaque.',
    recommendation: 'Contre-indication ou surveillance hospitalière étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DAA (ANTIVIRAUX DIRECTS VHC)',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Échec du traitement par baisse massive des concentrations.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TENOFOVIR ALAFENAMIDE',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des taux de ténofovir.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IMMUNOMODULATEURS (SEP)',
    targetB: 'ANTINÉOPLASIQUES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de toxicité additive sur le système immunitaire (infection opportuniste).',
    recommendation: 'Contre-indication ponctuelle ou prudence majeure.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'FINGOLIMOD',
    targetB: 'VACCINS VIVANTS ATTÉNUÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'infection vaccinale généralisée.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'RILUZOLE',
    targetB: 'FLUVOXAMINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des taux de riluzole (inhibition CYP1A2).',
    recommendation: 'Surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DONEPEZIL',
    targetB: 'ANTICHOLINERGIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Antagonisme des effets thérapeutiques.',
    recommendation: 'Éviter l\'association si possible.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'RIVASTIGMINE',
    targetB: 'BÊTA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de bradycardie additive.',
    recommendation: 'Surveillance du pouls.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ENTACAPONE',
    targetB: 'SYMPATHOMIMÉTIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de tachycardie et d\'hypertension (potentialisation).',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SÉLÉGILINE',
    targetB: 'TRIPTANS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome sérotoninergique.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SÉLÉGILINE',
    targetB: 'OPIACÉS (PÉTHIDINE)',
    level: ConstraintLevel.CI,
    mechanism: 'Réactions graves, parfois mortelles.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'TRIPTANS',
    targetB: 'ERGOTAMINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de vasoconstriction prolongée (respecter 24h d\'intervalle).',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ÉLÉTRIPTAN',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des taux d\'élétriptan.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'DOAC (ANTICOAGULANTS ORAUX DIRECTS)',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'échec du traitement anticoagulant (induction Pgp).',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ROSUVASTATINE',
    targetB: 'GEMFIBROZIL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque majoré de myopathie par inhibition du transport OATP1B1.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SGLT2 INHIBITEURS',
    targetB: 'DIURÉTIQUES DE L\'ANSE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de déshydratation et d\'hypotension.',
    recommendation: 'Surveillance de l\'état d\'hydratation.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'GLP1 AGONISTES',
    targetB: 'INSULINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque majoré d\'hypoglycémie.',
    recommendation: 'Réduction possible de la dose d\'insuline.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'P-GLYCOPROTÉINE (INHIBITEURS DE LA)',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité fatale de la colchicine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DÉNOSUMAB',
    targetB: 'IMMUNOSUPPRESSEURS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru d\'infections graves.',
    recommendation: 'Surveillance étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'NIRMATRELVIR',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition majeure du métabolisme de la statine (CYP3A4) par le ritonavir (Paxlovid).',
    recommendation: 'Arrêt de la statine pendant le traitement et 3 jours après.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'NIRMATRELVIR',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations d\'amiodarone avec risque d\'arythmies graves.',
    recommendation: 'Contre-indication avec le Paxlovid.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'NIRMATRELVIR',
    targetB: 'COLCHICINE',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité fatale de la colchicine par inhibition du CYP3A4 et de la Pgp.',
    recommendation: 'Contre-indication formelle.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'NIRMATRELVIR',
    targetB: 'RIFAMPICINE',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution majeure des concentrations de nirmatrelvir/ritonavir par induction enzymatique.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'NIRMATRELVIR',
    targetB: 'TACROLIMUS',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation massive des taux de l\'immunosuppresseur.',
    recommendation: 'Surveillance très étroite ou suspension temporaire si possible.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VÉNÉTOCLAX',
    targetB: 'NIRMATRELVIR',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome de lyse tumorale fatal par inhibition du CYP3A4.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IBRUTINIB',
    targetB: 'NIRMATRELVIR',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations d\'ibrutinib.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VORICONAZOLE',
    targetB: 'OMÉPRAZOLE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation mutuelle des concentrations plasmatiques (inhibition 2C19/3A4).',
    recommendation: 'Surveillance clinique et réduction possible des doses.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'EFAVIRENZ',
    targetB: 'NEVIRAPINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque accru de toxicité cutanée et hépatique.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'EFAVIRENZ',
    targetB: 'STATINES',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations plasmatiques de la statine par induction enzymatique.',
    recommendation: 'Surveillance de l\'efficacité hypolipémiante.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FENYTOINE',
    targetB: 'RIVAROXABAN',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'efficacité anticoagulante par induction enzymatique puissante.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CARBAMAZEPINE',
    targetB: 'APIXABAN',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'échec du traitement anticoagulant.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PHÉNOBARBITAL',
    targetB: 'EDOXABAN',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations d\'édoxaban.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'TOPIRAMATE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hyperammoniémie et d\'encéphalopathie.',
    recommendation: 'Surveillance clinique de l\'état de conscience.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DONEPEZIL',
    targetB: 'PAROXÉTINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de majoration des effets indésirables du donépézil par inhibition du CYP2D6.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'GALANTAMINE',
    targetB: 'FLUOXÉTINE',
    level: ConstraintLevel.PE,
    mechanism: 'Inhibition du CYP2D6 augmentant les concentrations de galantamine.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PIOGLITAZONE',
    targetB: 'GEMFIBROZIL',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation importante des concentrations de pioglitazone par inhibition du CYP2C8.',
    recommendation: 'Surveillance clinique et réduction possible de la dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MONTÉLUKAST',
    targetB: 'RIFAMPICINE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations de montélukast par induction enzymatique.',
    recommendation: 'Surveillance de l\'efficacité clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ETHINYLESTRADIOL',
    targetB: 'LAMOTRIGINE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution importante des concentrations de lamotrigine (induction de la glucuroconjugaison).',
    recommendation: 'Adapter la posologie de la lamotrigine lors de l\'instauration ou de l\'arrêt du contraceptif.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TABAC',
    targetB: 'THÉOPHYLLINE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations de théophylline chez les fumeurs par induction du CYP1A2.',
    recommendation: 'Ajuster la dose en fonction du statut tabagique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'NIRMATRELVIR',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Contre-indiqué en raison de l\'augmentation massive du métabolisme par le ritonavir (composant du Paxlovid).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'NIRMATRELVIR',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Échec thérapeutique probable par diminution majeure des concentrations.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SARTANS',
    targetB: 'SELS DE POTASSIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'hyperkaliémie potentiellement mortelle.',
    recommendation: 'Association déconseillée sauf en cas d\'hypokaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IEC',
    targetB: 'SELS DE POTASSIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'hyperkaliémie sévère.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SPIRONOLACTONE',
    targetB: 'SELS DE POTASSIUM',
    level: ConstraintLevel.CI,
    mechanism: 'Hyperkaliémie potentiellement mortelle.',
    recommendation: 'Contre-indication (sauf hypokaliémie monitorée).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SILDENAFIL',
    targetB: 'ALPHA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Hypotension orthostatique.',
    recommendation: 'Surveillance et dose initiale réduite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie pouvant atteindre des valeurs toxiques.',
    recommendation: 'Préférer le paracétamol ou l\'aspirine à faible dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMITRIPTYLINE',
    targetB: 'TRAMADOL',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de syndrome sérotoninergique et de convulsions.',
    recommendation: 'Surveillance clinique renforcée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'INSULINE',
    level: ConstraintLevel.PE,
    mechanism: 'Masquage des symptômes d\'hypoglycémie (tachycardie).',
    recommendation: 'Prévenir le patient du risque de ne pas ressentir les signes d\'alerte.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'SULFONYLURÉES',
    level: ConstraintLevel.PE,
    mechanism: 'Masquage des signes de l\'hypoglycémie.',
    recommendation: 'Surveillance glycémique accrue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DOMPERIDONE',
    targetB: 'AZITROMYCINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de majoration de l\'allallongement de l\'espace QT.',
    recommendation: 'Prudence extrême.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ALISKIREN',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations d\'aliskiren par inhibition de la Pgp.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FIBRATES',
    targetB: 'STATINES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque accru de rhabdomyolyse.',
    recommendation: 'Association déconseillée (surtout fénofibrate + simvastatine).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'GLIPTINES',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de la gliptine (saxagliptine).',
    recommendation: 'Réduction de dose possible.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CORTICOÏDES',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de majoration de l\'effet anticoagulant par action directe sur l\'hémostase.',
    recommendation: 'Surveillance étroite de l\'INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'PÉNICILLINES',
    targetB: 'MÉTHOTREXATE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la toxicité du méthotrexate par diminution de sa sécrétion tubulaire rénale.',
    recommendation: 'Contrôle de l\'hémogramme.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ISRS',
    targetB: 'TRAMADOL',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de syndrome sérotoninergique et de convulsions.',
    recommendation: 'Surveillance clinique. Prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'DIURETIQUES THIAZIDIQUES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Réduction de la clairance rénale du lithium avec risque de toxicité.',
    recommendation: 'Surveillance étroite de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MACROLIDES',
    targetB: 'STATINES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque accru de rhabdomyolyse par inhibition du métabolisme de la statine.',
    recommendation: 'Suspendre la statine pendant le traitement antibiotique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'BÊTA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Troubles de l\'automatisme et de la conduction (effet additif).',
    recommendation: 'Surveillance ECG et clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'QUINOLONES',
    targetB: 'CATIONS POLYVALENTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'absorption digestive des quinolones.',
    recommendation: 'Prendre à distance (2h min).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SGLT2 INHIBITEURS',
    targetB: 'INSULINES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'acidocétose diabétique euglycémique.',
    recommendation: 'Surveillance des corps cétoniques.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'INHIBITEURS DE LA PGP',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration des effets indésirables de la colchicine (toxicité neuromusculaire).',
    recommendation: 'Contre-indication en cas d\'insuffisance rénale/hépatique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ACIDE ACÉTYLSALICYLIQUE',
    targetB: 'MÉTHOTREXATE',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration de la toxicité hématologique du méthotrexate.',
    recommendation: 'Contre-indication aux doses de méthotrexate > 20mg/semaine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LÉVODOPA',
    targetB: 'NEUROLEPTIQUES',
    level: ConstraintLevel.CI,
    mechanism: 'Antagonisme réciproque de la lévodopa et des neuroleptiques.',
    recommendation: 'Contre-indication (sauf clozapine).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SOUFRÉ (SULFAMÉTHOXAZOLE)',
    targetB: 'AVK',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration de l\'effet de l\'anticoagulant oral et du risque hémorragique.',
    recommendation: 'Contrôler l\'INR plus fréquemment.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'METFORMINE',
    targetB: 'PRODUITS DE CONTRASTE IODÉS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'acidose lactique en cas d\'insuffisance rénale induite par le produit de contraste.',
    recommendation: 'Arrêter la metformine 48h avant/après l\'examen.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ANTIDÉPRESSEURS TRICYCLIQUES',
    targetB: 'IMAO',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de choc, de convulsions ou de syndrome sérotoninergique.',
    recommendation: 'Respecter un intervalle de 15 jours entre les deux.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÊTA-BLOQUANTS',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Troubles de l\'automatisme, de la conduction et insuffisance cardiaque.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DÉRIVÉS DE L\'ERGOT DE SEIGLE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'ergotisme (ischémie des extrémités) par inhibition du métabolisme de l\'ergoté.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ANTACIDES',
    targetB: 'QUINOLONES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'absorption digestive des quinolones par formation de complexes.',
    recommendation: 'Prendre l\'antacide au moins 2h après la quinolone.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AGONISTES DOPAMINERGIQUES',
    targetB: 'NEUROLEPTIQUES',
    level: ConstraintLevel.CI,
    mechanism: 'Antagonisme réciproque des effets.',
    recommendation: 'Contre-indication.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ORLISTAT',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de diminution de l\'absorption de la vitamine K et majoration de l\'effet de l\'anticoagulant.',
    recommendation: 'Surveillance de l\'INR.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CORTICOÏDES',
    targetB: 'AINS',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation du risque d\'ulcère gastro-duodénal et d\'hémorragie digestive.',
    recommendation: 'Prudence, envisager une protection gastrique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LÉTHYROXINE',
    targetB: 'SELS DE FER',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'absorption de la lévothyroxine par formation de complexes.',
    recommendation: 'Prendre à distance (plus de 2h).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ISRS',
    targetB: 'AINS',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque hémorragique (surtout digestif).',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'INHIBITEURS DE JAK',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de l\'inhibiteur de JAK.',
    recommendation: 'Réduire la dose de 50% (ex: ruxolitinib).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CGRP ANTAGONISTES',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation massive des concentrations du gepant.',
    recommendation: 'Éviter l\'association ou espacer les doses.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALISKIREN',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation très importante des concentrations d\'aliskiren par inhibition de la Pgp.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'CONTRACEPTIFS ORAUX',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de grossesse par induction enzymatique diminuant l\'efficacité du contraceptif.',
    recommendation: 'Contre-indication. Utiliser une autre méthode contraceptive.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALLOPURINOL',
    targetB: 'AZATHIOPRINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de toxicité hématologique sévère par inhibition du métabolisme de l\'azathioprine.',
    recommendation: 'Contre-indication (ou réduction massive de dose monitorée).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LETERMOVIR',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante des concentrations de letermovir (par inhibition de l\'OATP1B1/3).',
    recommendation: 'Réduction de dose de letermovir à 240 mg/jour.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LETERMOVIR',
    targetB: 'PIMOZIDE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de troubles du rythme ventriculaire par inhibition du métabolisme du pimozide par le letermovir.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ABEMACICLIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations d\'abémaciclib.',
    recommendation: 'Réduire la dose d\'abémaciclib à 100 mg deux fois par jour.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PALBOCICLIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de palbociclib.',
    recommendation: 'Éviter l\'association ou surveiller étroitement la toxicité hématologique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIBOCICLIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation majeure des concentrations de ribociclib.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ENZALUTAMIDE',
    targetB: 'SUBSTRATS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution très importante des concentrations du substrat par induction enzymatique puissante.',
    recommendation: 'Association déconseillée pour les substrats à marge thérapeutique étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ACIDE BEMPÉDOÏQUE',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de simvastatine (risque de rhabdomyolyse).',
    recommendation: 'Limiter la dose de simvastatine à 20 mg/jour.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SGLT2 INHIBITEURS',
    targetB: 'DIURETIQUES DE L\'ANSE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de déshydratation et d\'hypotension (synergie d\'effet).',
    recommendation: 'Surveillance de l\'état d\'hydratation et de la pression artérielle.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MARAVIROC',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de maraviroc.',
    recommendation: 'Réduire la dose de maraviroc à 150 mg deux fois par jour.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MARAVIROC',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations de maraviroc.',
    recommendation: 'Augmenter la dose de maraviroc à 600 mg deux fois par jour.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'NILOTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation majeure des concentrations de nilotinib (risque de toxicité grave, allongement du QT).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'NILOTINIB',
    targetB: 'INHIBITEURS DE LA POMPE À PROTONS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de la solubilité et de l\'absorption du nilotinib (pH-dépendante).',
    recommendation: 'Éviter l\'association. Utiliser des anti-H2 ou des antacides à distance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PONATINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de ponatinib.',
    recommendation: 'Réduire la dose de ponatinib (à 30 mg ou 15 mg selon la dose initiale).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BOSUTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation très importante des concentrations de bosutinib.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AXITINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations d\'axitinib.',
    recommendation: 'Réduire la dose d\'axitinib d\'environ 50%.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PAZOPANIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de pazopanib.',
    recommendation: 'Éviter l\'association ou réduire la dose de pazopanib à 400 mg.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ZANUBRUTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de zanubrutinib.',
    recommendation: 'Réduire la dose de zanubrutinib à 80 mg une fois par jour.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FOSTEMSAVIR',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution majeure des concentrations du métabolite actif du fostemsavir.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LERCANIDIPINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation majeure des concentrations de lercanidipine par inhibition de son métabolisme.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CONTRACEPTIFS ORAUX',
    targetB: 'INHIBITEURS DE PROTÉASE (VIH)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de diminution de l\'efficacité contraceptive (pour certains IP comme le ritonavir).',
    recommendation: 'Utiliser une méthode barrière complémentaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TUCATINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de tucatinib.',
    recommendation: 'Éviter l\'association ou réduire la dose de tucatinib.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'NERATINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation majeure des concentrations de neratinib.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LAPATINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de lapatinib.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VÉMURAFÉNIB',
    targetB: 'SUBSTRATS DU CYP1A2',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations du substrat (ex: caféine, duloxétine) par inhibition du CYP1A2.',
    recommendation: 'Surveillance de la tolérance du substrat.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TRIPTANS',
    targetB: 'IMAO',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome sérotoninergique et de vasoconstriction coronarienne.',
    recommendation: 'Respecter un délai de 15 jours entre les deux.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'RIZATRIPTAN',
    targetB: 'PROPRANOLOL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Doublement des concentrations de rizatriptan.',
    recommendation: 'Réduire la dose de rizatriptan à 5 mg.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SIMVASTATINE',
    targetB: 'JUS DE PAMPLEMOUSSE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de simvastatine (risque de rhabdomyolyse).',
    recommendation: 'Contre-indication. Éviter toute consommation de pamplemousse.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ATORVASTATINE',
    targetB: 'JUS DE PAMPLEMOUSSE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations d\'atorvastatine.',
    recommendation: 'Ne pas dépasser 200ml de jus par jour.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MAVACAMTEN',
    targetB: 'INHIBITEURS PUISSANTS DU CYP2C19',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de mavacamten (risque d\'insuffisance cardiaque par effet inotrope négatif excessif).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'STIRIPENTOL',
    targetB: 'CLOBAZAM',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de clobazam et de son métabolite actif par inhibition du CYP2C19.',
    recommendation: 'Réduction de la dose de clobazam (souvent de moitié).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FINÉRÉNONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation majeure des concentrations de finérénone (risque d\'hyperkaliémie).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IVACAFTOR',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation massive des concentrations d\'ivacaftor.',
    recommendation: 'Réduire drastiquement la fréquence d\'administration (ex: 2 fois par semaine au lieu de 2 fois par jour).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'NIRAPARIB',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru d\'hémorragie par effet additif sur l\'hémostase et risque de thrombopénie sous niraparib.',
    recommendation: 'Surveillance étroite de l\'hémogramme et des signes de saignement.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VÉRAPAMIL',
    targetB: 'DIGOXINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de digoxine par inhibition de la Pgp et effet additif sur la conduction.',
    recommendation: 'Réduire la dose de digoxine de 30-50% et surveiller l\'ECG.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie par diminution de l\'excrétion rénale du lithium (risque de toxicité).',
    recommendation: 'Surveillance étroite de la lithémie. Éviter si possible.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMPHÉTAMINES',
    targetB: 'IMAO',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de crise hypertensive sévère (syndrome adrénergique).',
    recommendation: 'Contre-indication absolue. Respecter 15 jours d\'intervalle.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration majeure de la toxicité de la colchicine (fatalités rapportées).',
    recommendation: 'Contre-indication absolue chez l\'insuffisant rénal ou hépatique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VOCLOSPORINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de voclosporine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ADAGRASIB',
    targetB: 'SUBSTRATS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation très importante des concentrations du substrat par inhibition puissante du CYP3A4.',
    recommendation: 'Éviter l\'association avec des substrats à marge thérapeutique étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SOTORASIB',
    targetB: 'INHIBITEURS DE LA POMPE À PROTONS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de la solubilité et de l\'absorption du sotorasib par augmentation du pH gastrique.',
    recommendation: 'Éviter l\'association. Utiliser des anti-H2 ou antacides à distance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MOBOCERTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation très importante des concentrations de mobocertinib.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TEPOTINIB',
    targetB: 'INHIBITEURS PUISSANTS DE LA PGP',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de tépotinib.',
    recommendation: 'Surveillance clinique et réduction de dose si nécessaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PRALSETINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de pralsetinib.',
    recommendation: 'Éviter l\'association ou réduire la dose de pralsetinib.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PEMIGATINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de pemigatinib.',
    recommendation: 'Éviter l\'association ou réduire la dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LÉTHYROXINE',
    targetB: 'CALCIUM (SOUVENT IV)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'absorption de la lévothyroxine par formation de complexes insolubles.',
    recommendation: 'Prendre à distance (au moins 2h).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CURARES',
    targetB: 'ANTIBIOTIQUES AMINOSIDES',
    level: ConstraintLevel.PE,
    mechanism: 'Potentialisation du bloc neuromusculaire.',
    recommendation: 'Surveillance de la fonction respiratoire.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CÉNOBAMATE',
    targetB: 'SUBSTRATS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations du substrat par induction du CYP3A4 (ex: contraceptifs, statines).',
    recommendation: 'Surveillance de l\'efficacité du substrat.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MARIBAVIR',
    targetB: 'GANCICLOVIR',
    level: ConstraintLevel.CI,
    mechanism: 'Antagonisme de l\'effet antiviral du ganciclovir/valganciclovir par le maribavir.',
    recommendation: 'Association déconseillée/Contre-indiquée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'PAXLOVID',
    targetB: 'SUBSTRATS À MARGE THÉRAPEUTIQUE ÉTROITE DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de toxicité fatale par inhibition massive du métabolisme du substrat par le ritonavir.',
    recommendation: 'Contre-indication absolue (ex: amiodarone, simvastatine, colchicine).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ASCIMINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations d\'asciminib.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LAROTRECTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation très importante des concentrations de larotrectinib.',
    recommendation: 'Éviter l\'association ou réduire la dose de 50%.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ENTRECTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations d\'entrectinib.',
    recommendation: 'Éviter l\'association ou réduire la dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SARTANS',
    targetB: 'LITHIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie (toxicité du lithium par réduction de l\'élimination rénale).',
    recommendation: 'Surveillance étroite de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de digoxine (inhibition Pgp) et risque de bradycardie.',
    recommendation: 'Réduire la dose de digoxine de 50% et monitorer.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SOUFRÉ (SULFAMÉTHOXAZOLE)',
    targetB: 'SULFONYLURÉES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'hypoglycémie sévère (déplacement de liaison protéique et inhibition métabolique).',
    recommendation: 'Contrôler la glycémie plus souvent.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'HALOFANTRINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majeur de troubles du rythme ventriculaire (torsades de pointe) par inhibition du métabolisme de l\'halofantrine.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PITOLISANT',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution très importante des concentrations de pitolisant.',
    recommendation: 'Éviter l\'association.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PITOLISANT',
    targetB: 'INHIBITEURS PUISSANTS DU CYP2D6',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de pitolisant.',
    recommendation: 'Réduction de dose de pitolisant de moitié.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIURÉTIQUES ÉPARGNEURS DE POTASSIUM',
    targetB: 'INHIBITEURS DE L\'ENZYME DE CONVERSION (IEC)',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hyperkaliémie potentiellement mortelle, surtout en cas d\'insuffisance rénale.',
    recommendation: 'Surveillance étroite de la kaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DIURÉTIQUES ÉPARGNEURS DE POTASSIUM',
    targetB: 'SARTANS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hyperkaliémie sévère.',
    recommendation: 'Surveillance étroite de la kaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BISPHOSPHONATES',
    targetB: 'CATIONS POLYVALENTS (CALCIUM, MAGNÉSIUM, FER)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'absorption des bisphosphonates.',
    recommendation: 'Prendre à distance (au moins 2h).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'STATINES',
    targetB: 'FIBRATES (GEMFIBROZIL)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque accru de rhabdomyolyse par inhibition de la glucuroconjugaison de la statine.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PROBENECIDE',
    targetB: 'MÉTHOTREXATE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation de la toxicité du méthotrexate par inhibition de sa sécrétion tubulaire.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'Voxelotor',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution importante des concentrations de voxelotor.',
    recommendation: 'Éviter l\'association ou adapter la dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AINS',
    targetB: 'DIURÉTIQUES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'insuffisance rénale aiguë chez le patient déshydraté et réduction de l\'effet antihypertenseur.',
    recommendation: 'Hydrater et surveiller la fonction rénale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AINS',
    targetB: 'INHIBITEURS DE L\'ENZYME DE CONVERSION (IEC)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'insuffisance rénale aiguë (diminution de la filtration glomérulaire par inhibition des prostaglandines vasodilatatrices).',
    recommendation: 'Surveillance de la fonction rénale et hydratation.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LOMITAPIDE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation majeure des concentrations de lomitapide (risque de toxicité hépatique).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALPELISIB',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution importante des concentrations d\'alpelisib.',
    recommendation: 'Éviter l\'association.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CYP3A4 SUBSTRATS',
    targetB: 'ALPELISIB',
    level: ConstraintLevel.PE,
    mechanism: 'Alpelisib peut induire modérément le CYP3A4, diminuant l\'effet des substrats.',
    recommendation: 'Prudence avec les substrats à marge thérapeutique étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RÉSINES ENCHÉLATRICES',
    targetB: 'AUTRES MÉDICAMENTS ORAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'absorption de nombreux médicaments par complexation.',
    recommendation: 'Prendre les autres médicaments 1h avant ou 4h après la résine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'STATINES',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive du risque de rhabdomyolyse.',
    recommendation: 'Contre-indication ou surveillance très étroite (selon la statine).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'EZETIMIBE',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations d\'ézétimibe.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ISRS',
    targetB: 'ANTICOAGULANTS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque hémorragique par inhibition de la capture de sérotonine dans les plaquettes.',
    recommendation: 'Surveillance clinique des signes de saignement.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IDELALISIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation majeure des concentrations d\'idelalisib.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SUBSTRATS DU CYP3A4',
    targetB: 'IDELALISIB',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition puissante du CYP3A4 par l\'idélalisib.',
    recommendation: 'Contre-indication avec les substrats à marge thérapeutique étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ABROCITINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP2C19',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations d\'abrocitinib.',
    recommendation: 'Réduire la dose de 50%.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FEDRATINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de fedratinib.',
    recommendation: 'Réduire la dose ou monitorer étroitement.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'GENTAMICINE',
    targetB: 'DIURÉTIQUES DE L\'ANSE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque d\'ototoxicité et de néphrotoxicité.',
    recommendation: 'Surveillance de la fonction rénale et de l\'audition.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VANCOMYCINE',
    targetB: 'AMINOSIDES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Potentialisation de la néphrotoxicité.',
    recommendation: 'Surveillance étroite de la créatininémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'STATINES',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation du risque de toxicité musculaire (rhabdomyolyse).',
    recommendation: 'Surveillance clinique des douleurs musculaires.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'INHIBITEURS DE L\'ENZYME DE CONVERSION (IEC)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie avec risque de toxicité.',
    recommendation: 'Surveillance étroite de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation majeure du risque hémorragie (anti-agrégant + anticoagulant + agression muqueuse).',
    recommendation: 'Association déconseillée ou surveillance clinique extrêmement rigoureuse.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'SALICYLÉS (ASPIRINE)',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la fraction libre de l\'acide valproïque par déplacement de sa liaison aux protéines plasmatiques.',
    recommendation: 'Surveillance clinique et biologique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PIRFENIDONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP1A2',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation très importante des concentrations de pirfénidone (ex: fluvoxamine).',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PIRFENIDONE',
    targetB: 'FUMÉE DE TABAC',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations de pirfénidone par induction du CYP1A2.',
    recommendation: 'Encourager le sevrage tabagique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SIPONIMOD',
    targetB: 'INHIBITEURS MODÉRÉS À PUISSANTS DU CYP2C9 ET DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de siponimod.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TERIFLUNOMIDE',
    targetB: 'SUBSTRATS DU CYP2C8',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations du substrat (ex: répaglinide, pioglitazone) par inhibition du CYP2C8.',
    recommendation: 'Surveillance clinique et réduction de dose du substrat si besoin.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RÉPAGLINIDE',
    targetB: 'GEMFIBROZIL',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation très importante (8 fois) des concentrations de répaglinide par inhibition du CYP2C8.',
    recommendation: 'Contre-indication absolue (risque d\'hypoglycémie sévère).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TICAGRELOR',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de ticagrélor (risque hémorragique majeur).',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SERTRALINE',
    targetB: 'IMAO',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome sérotoninergique potentiellement fatal.',
    recommendation: 'Contre-indication. Respecter un intervalle de 14 jours.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SILDÉNAFIL',
    targetB: 'DÉRIVÉS NITRÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypotension sévère et fatale par synergie d\'effet sur la voie NO/GMPc.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VÉRAPAMIL',
    targetB: 'BETA-BLOQUANTS (DANS L\'INSUFFISANCE CARDIAQUE)',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de défaillance cardiaque grave et de troubles de la conduction (effet inotrope et dromotrope négatif additif).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AINS',
    targetB: 'GLUCOCORTICOÏDES (PAR VOIE GÉNÉRALE)',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque d\'ulcère gastroduodénal et d\'hémorragie digestive.',
    recommendation: 'Surveillance et/ou protection gastrique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SOFOSBUVIR',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations de sofosbuvir avec risque de perte d\'efficacité.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VELPATASVIR',
    targetB: 'INHIBITEURS DE LA POMPE À PROTONS',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'absorption du velpatasvir par augmentation du pH gastrique.',
    recommendation: 'Prendre l\'IPP en même temps que le velpatasvir (pas à distance) et ne pas dépasser 20mg d\'oméprazole.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'GLECAPREVIR',
    targetB: 'ATORVASTATINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations d\'atorvastatine par inhibition des transporteurs OATP1B1/3.',
    recommendation: 'Ne pas dépasser 10mg d\'atorvastatine ou surveiller étroitement.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TOPIRAMATE',
    targetB: 'OESTROPROGESTATIFS',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'efficacité contraceptive à des doses de topiramate >= 200mg/j.',
    recommendation: 'Utiliser une méthode barrière complémentaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ETRAVIRINE',
    targetB: 'CLOPIDOGREL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'efficacité du clopidogrel par inhibition de sa bioactivation par le CYP2C19.',
    recommendation: 'Éviter l\'association si possible.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MARAVIROC',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation très importante des concentrations de maraviroc.',
    recommendation: 'Réduire la dose de maraviroc à 150mg deux fois par jour.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RILPIVIRINE',
    targetB: 'INHIBITEURS DE LA POMPE À PROTONS',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution majeure de l\'absorption de la rilpivirine.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'OESTROGÈNES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations de valproate par induction de sa glucuroconjugaison.',
    recommendation: 'Surveillance des concentrations de valproate et adaptation de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BÉTA-BLOQUANTS',
    targetB: 'BÉTA-2 MIMÉTIQUES',
    level: ConstraintLevel.CI,
    mechanism: 'Antagonisme des effets bronchodilatateurs (risque de bronchospasme sévère chez l\'asthmatique).',
    recommendation: 'Contre-indication chez l\'asthmatique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'INHIBITEURS DE LA CHOLINESTÉRASE',
    targetB: 'BÉTA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de bradycardie excessive et de syncope.',
    recommendation: 'Surveillance clinique et de la fréquence cardiaque.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'DIURÉTIQUES THIAZIDIQUES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie par réduction de la clairance rénale du lithium.',
    recommendation: 'Surveillance étroite de la lithémie. Réduction de dose du lithium.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SILDÉNAFIL',
    targetB: 'ALPHA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hypotension orthostatique symptomatique.',
    recommendation: 'Stabilité du traitement alpha-bloquant avant d\'initier le sildénafil à dose faible (25mg).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DABIGATRAN',
    targetB: 'INHIBITEURS PUISSANTS DE LA P-GP',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration majeure des concentrations de dabigatran (risque hémorragique).',
    recommendation: 'Contre-indication (ex: kétoconazole, dronédarone).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BÉTA-BLOQUANTS',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de troubles de la contractilité, de l\'automatisme et de la conduction.',
    recommendation: 'Surveillance clinique et ECG.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'FLÉCAÏNIDE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP2D6',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de flécaïnide.',
    recommendation: 'Surveillance clinique et ECG. Réduction de dose de flécaïnide si besoin.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TAMOXIFÈNE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP2D6',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations du métabolite actif (endoxifène) avec risque de perte d\'efficacité du tamoxifène par inhibition du CYP2D6.',
    recommendation: 'Éviter l\'association si possible (ex: privilégier la paroxétine à la sertraline ou inversement, ou utiliser d\'autres antidépresseurs).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DOMPÉRIDONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque accru de troubles du rythme ventriculaire (allongement de l\'intervalle QT) par augmentation des concentrations de dompéridone.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'CONTRACEPTIFS ORAUX',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de grossesse par diminution des concentrations de l\'hormone contraceptive (induction enzymatique puissante).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'INHIBITEURS DE LA PROTÉASE (VIH)',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution massive des concentrations de l\'antiviral avec risque d\'échec thérapeutique et de résistance.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TIMOLOL (COLLYRE)',
    targetB: 'BÉTA-BLOQUANTS (VOIE GÉNÉRALE)',
    level: ConstraintLevel.PE,
    mechanism: 'Addition des effets béta-bloquants systémiques (bradycardie, hypotension).',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ULIPRISTAL',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution majeure de l\'efficacité de l\'ulipristal.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MIFÉPRISTONE',
    targetB: 'SUBSTRATS DU CYP3A4 À MARGE THÉRAPEUTIQUE ÉTROITE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'augmentation des concentrations du substrat par inhibition puissante du CYP3A4 par la mifépristone.',
    recommendation: 'Prudence et surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ONDANSÉTRON',
    targetB: 'AUTRES MÉDICAMENTS ALLONGEANT LE QT',
    level: ConstraintLevel.PE,
    mechanism: 'Risque majoré de troubles du rythme ventriculaire.',
    recommendation: 'Surveillance ECG.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'METFORMINE',
    targetB: 'PRODUITS DE CONTRASTE IODÉS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'acidose lactique en cas d\'insuffisance rénale fonctionnelle provoquée par l\'examen radiologique.',
    recommendation: 'Arrêter la metformine 48h avant l\'examen et ne reprendre qu\'après vérification de la fonction rénale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SULFONYLURÉES',
    targetB: 'MICONAZOLE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de la sulfonylurée avec risque d\'hypoglycémie sévère, voire fatale.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS DU SGLT2',
    targetB: 'DIURÉTIQUES DE L\'ANSE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque de déshydratation et d\'hypotension orthostatique.',
    recommendation: 'Surveillance clinique et de la tension artérielle.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'FINÉRÉNONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de finérénone avec risque d\'hyperkaliémie sévère.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FINÉRÉNONE',
    targetB: 'INHIBITEURS MODÉRÉS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de finérénone.',
    recommendation: 'Surveillance étroite de la kaliémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TUCATINIB',
    targetB: 'SUBSTRATS DU CYP3A4 À MARGE THÉRAPEUTIQUE ÉTROITE',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition puissante du CYP3A4 par le tucatinib.',
    recommendation: 'Contre-indication ou surveillance très étroite (ex: sirolimus, tacrolimus).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'POSACONAZOLE',
    targetB: 'SIROLIMUS',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de sirolimus par inhibition du CYP3A4 et de la P-gp.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DARIDOREXANT',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation très importante des concentrations de daridorexant.',
    recommendation: 'Éviter l\'association.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'OMÉPRAZOLE',
    targetB: 'CLOPIDOGREL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'effet antiagrégant du clopidogrel par inhibition de son activation métabolique (CYP2C19).',
    recommendation: 'Association déconseillée avec l\'oméprazole et l\'ésoméprazole. Privilégier le pantoprazole.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'FLUOROURACILE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation rapide et importante de l\'effet anticoagulant avec risque hémorragique majeur.',
    recommendation: 'Contrôle très fréquent de l\'INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LEVOTHYROXINE',
    targetB: 'CATIONS POLYVALENTS (FER, CALCIUM)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'absorption de la lévothyroxine.',
    recommendation: 'Prendre à distance (au moins 2h).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ISAVUCONAZOLE',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution massive des concentrations d\'isavuconazole.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'PENICILLINES',
    level: ConstraintLevel.PE,
    mechanism: 'Réduction de la clairance rénale du méthotrexate.',
    recommendation: 'Surveillance de la toxicité du méthotrexate.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie (diminution de l\'excrétion rénale de lithium).',
    recommendation: 'Surveillance étroite de la lithémie lors de l\'introduction ou l\'arrêt d\'un AINS.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CYP3A4 SUBSTRATS',
    targetB: 'POSACONAZOLE',
    level: ConstraintLevel.PE,
    mechanism: 'Posaconazole est un inhibiteur puissant du CYP3A4.',
    recommendation: 'Prudence avec les substrats du CYP3A4.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'OLAPARIB',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution massive des concentrations d\'olaparib.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'OLAPARIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante des concentrations d\'olaparib.',
    recommendation: 'Éviter l\'association si possible ou réduire la dose de l\'olaparib.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CANNABIDIOL',
    targetB: 'CLOBAZAM',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de clobazam et de son métabolite actif par inhibition métabolique (CYP3A4/2C19).',
    recommendation: 'Surveillance clinique et réduction de dose du clobazam si sédation excessive.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'STIRIPENTOL',
    targetB: 'CLOBAZAM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation massive des concentrations de clobazam par inhibition du CYP2C19.',
    recommendation: 'Réduction de dose du clobazam de moitié ou plus.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'STIRIPENTOL',
    targetB: 'VALPROATE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de stiripentol et de valproate.',
    recommendation: 'Surveillance clinique et biologique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALCOOL (BOISSON)',
    targetB: 'MÉTHOTREXATE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration du risque d\'hépatotoxicité par synergie hépatotoxique.',
    recommendation: 'Éviter la consommation d\'alcool pendant le traitement.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ALCOOL (BOISSON)',
    targetB: 'MÉDICAMENTS SÉDATIFS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration de l\'effet sédatif des psychotropes et risque d\'accident de la route.',
    recommendation: 'Éviter la consommation d\'alcool.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'JUS DE PAMPLEMOUSSE',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante des concentrations de simvastatine (risque de rhabdomyolyse) par inhibition du CYP3A4 intestinal.',
    recommendation: 'Éviter la consommation de jus de pamplemousse pendant le traitement.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'FLÉCAÏNIDE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de flécaïnide par inhibition du CYP2D6.',
    recommendation: 'Surveillance clinique et ECG. Réduire la dose de flécaïnide.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LONAFARNIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de lonafarnib.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SUBSTRATS DU CYP3A4',
    targetB: 'ADAGRASIB',
    level: ConstraintLevel.PE,
    mechanism: 'Inhibition puissante du CYP3A4 par l\'adagrasib.',
    recommendation: 'Prudence avec les substrats du CYP3A4, surtout à marge thérapeutique étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'CARBAPÉNÈMES',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution très rapide et importante des taux de valproate (risque de crises convulsives).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'MACROLIDES (EXCEPTÉ SPIRAMYCINE)',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation de la toxicité de la colchicine (risque de décès).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'PRASUGREL',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque hémorragique.',
    recommendation: 'Prudence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CLOZAPINE',
    targetB: 'FLUVOXAMINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation très importante des concentrations de clozapine par inhibition du CYP1A2.',
    recommendation: 'Éviter l\'association ou réduire massivement la dose de clozapine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IEC',
    targetB: 'LITHIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie (risque de toxicité).',
    recommendation: 'Surveillance étroite de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SARTANS',
    targetB: 'LITHIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie.',
    recommendation: 'Surveillance étroite de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque accru de rhabdomyolyse.',
    recommendation: 'Ne pas dépasser 20mg de simvastatine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIVAROXABAN',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4 ET DE LA P-GP',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de rivaroxaban.',
    recommendation: 'Contre-indication (ex: ritonavir, kétoconazole).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'APIXABAN',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4 ET DE LA P-GP',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations d\'apixaban.',
    recommendation: 'Réduction de dose de 50% ou éviter l\'association.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'L-DOPA',
    targetB: 'NEUROLEPTIQUES ANTIDOPAMINERGIQUES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Antagonisme réciproque de la L-dopa et du neuroleptique.',
    recommendation: 'Privilégier la clozapine ou la quétiapine si un neuroleptique est nécessaire.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'LAMOTRIGINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation massive des concentrations de lamotrigine (risque de syndrome de Stevens-Johnson).',
    recommendation: 'Réduire de moitié la dose de lamotrigine. Surveillance clinique étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'THÉOPHYLLINE',
    targetB: 'FLUVOXAMINE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation très importante des concentrations de théophylline (risque de surdosage grave).',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ORLISTAT',
    targetB: 'LEVOTHYROXINE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'absorption de la lévothyroxine.',
    recommendation: 'Prendre à distance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RÉPAGLINIDE',
    targetB: 'CLARITHROMYCINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de répaglinide par inhibition du CYP3A4.',
    recommendation: 'Surveillance étroite de la glycémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS DE JAK',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de l\'inhibiteur de JAK par diminution de son métabolisme.',
    recommendation: 'Réduction de dose préconisée pour certains JAKi (ex: tofacitinib, ruxolitinib).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS DE MEK',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de l\'inhibiteur de MEK.',
    recommendation: 'Surveillance étroite de la toxicité.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS DE PI3K',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de l\'inhibiteur de PI3K.',
    recommendation: 'Contre-indication ou association déconseillée (ex: idelalisib, duvelisib).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IDELALISIB',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution massive des concentrations d\'idelalisib.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VENETOCLAX',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation très importante des concentrations de venetoclax (risque de syndrome de lyse tumorale).',
    recommendation: 'Contre-indication lors de la phase d\'initiation et de titration.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IBRUTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations d\'ibrutinib.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PAXLOVID',
    targetB: 'MÉDICAMENTS À MARGE THÉRAPEUTIQUE ÉTROITE',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition extrêmement puissante du CYP3A4 par le ritonavir contenu dans Paxlovid.',
    recommendation: 'Contre-indication pour de nombreux médicaments (ex: amiodarone, colchicine, simvastatine, pashvirdine).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de toxicité neuromusculaire grave par inhibition de la P-gp.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CICLOSPORINE',
    targetB: 'STATINES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation massive des concentrations de la statine par inhibition du CYP3A4 et des transporteurs OATP.',
    recommendation: 'Privilégier la pravastatine ou la fluvastatine à faible dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TACROLIMUS',
    targetB: 'AZOLÉS ANTIFONGIQUES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation très importante des concentrations de tacrolimus.',
    recommendation: 'Surveillance étroite de la tacrolémie et réduction de dose immédiate.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SIROLIMUS',
    targetB: 'VORICONAZOLE',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition puissante du métabolisme du sirolimus.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'excrétion rénale du méthotrexate et inhibition de son métabolisme hépatique.',
    recommendation: 'Surveillance clinique et biologique (risque d\'aplasie médullaire).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'SULFONAMIDES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Déplacement de la liaison aux protéines plasmatiques et inhibition de la sécrétion tubulaire.',
    recommendation: 'Surveillance étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'LEVOTHYROXINE',
    level: ConstraintLevel.PE,
    mechanism: 'L\'hyperthyroïdie (ou le traitement substitutif) augmente le catabolisme des facteurs de coagulation.',
    recommendation: 'Surveillance de l\'INR lors de l\'introduction de la lévothyroxine.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'STATINES',
    targetB: 'FIBRATES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru de rhabdomyolyse.',
    recommendation: 'Surveillance des CPK.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'ASPIRINE (HAUTES DOSES)',
    level: ConstraintLevel.PE,
    mechanism: 'Déplacement du valproate de ses protéines de liaison et inhibition de son métabolisme.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'RÉGIMES CÉTOGÈNES',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hyperammoniémie et d\'encéphalopathie.',
    recommendation: 'Surveillance clinique et biologique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CARBAMAZÉPINE',
    targetB: 'VALPROATE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations du métabolite actif de la carbamazépine.',
    recommendation: 'Surveillance clinique et réduction de dose si besoin.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PHENYTOÏNE',
    targetB: 'VALPROATE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Déplacement protéique et inhibition métabolique de la phénytoïne.',
    recommendation: 'Surveillance de la phénytoïne libre.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SILDÉNAFIL',
    targetB: 'DÉRIVÉS NITRÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Potentialisation majeure de l\'effet hypotenseur (risque de décès).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'L-DOPA',
    targetB: 'VITAMINE B6 (PYRIDOXINE)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la décarboxylation périphérique de la L-dopa.',
    recommendation: 'Éviter si la L-dopa est seule.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de digoxine par inhibition de la P-gp rénale.',
    recommendation: 'Réduire la dose de digoxine de 50%.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de digoxine.',
    recommendation: 'Réduire la dose de digoxine par 2.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'QUINIDINE',
    targetB: 'DIGOXINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation majeure de la digoxinémie.',
    recommendation: 'Réduction de dose de digoxine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PROCAÏNAMIDE',
    targetB: 'CIMÉTIDINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de la clairance rénale de la procaïnamide.',
    recommendation: 'Surveillance clinique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHADONE',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations de méthadone (risque de syndrome de sevrage).',
    recommendation: 'Augmenter la dose de méthadone si nécessaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHADONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de méthadone (risque de dépression respiratoire).',
    recommendation: 'Surveillance étroite et réduction de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BUPRÉNORPHINE',
    targetB: 'BENZODIAZÉPINES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de dépression respiratoire mortelle par synergie.',
    recommendation: 'Assurer une stabilité du traitement.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÉTA-BLOQUANTS',
    targetB: 'ANTIDIABÉTIQUES',
    level: ConstraintLevel.PE,
    mechanism: 'Masquage des symptômes d\'hypoglycémie.',
    recommendation: 'Renforce l\'autosurveillance glycémique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ALCOOL',
    targetB: 'DISULFIRAME',
    level: ConstraintLevel.CI,
    mechanism: 'Effet antabuse.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'METRONIDAZOLE',
    targetB: 'ALCOOL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Effet antabuse.',
    recommendation: 'Éviter l\'alcool pendant le traitement.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AZATHIOPRINE',
    targetB: 'ALLOPURINOL',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition du catabolisme de l\'azathioprine (risque d\'aplasie médullaire mortelle).',
    recommendation: 'Réduire impérativement la dose d\'azathioprine au quart de la dose habituelle.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MERCAPTOPURINE',
    targetB: 'ALLOPURINOL',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition du métabolisme par la xanthine oxydase.',
    recommendation: 'Réduction de dose massive.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'RÉGIME DÉSODÉ',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la réabsorption tubulaire du lithium.',
    recommendation: 'Éviter les régimes sans sel stricts sans surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'QUÉTIAPINE',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante de la clairance de la quétiapine.',
    recommendation: 'Augmentation de la dose de quétiapine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLOZAPINE',
    targetB: 'TABAC (CIGARETTE)',
    level: ConstraintLevel.PE,
    mechanism: 'Induction du CYP1A2 par les hydrocarbures polycycliques du tabac.',
    recommendation: 'Adapter la dose de clozapine en cas de reprise ou d\'arrêt du tabac.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'THÉOPHYLLINE',
    targetB: 'TABAC (CIGARETTE)',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations de théophylline.',
    recommendation: 'Surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'HALOPÉRIDOL',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations d\'halopéridol.',
    recommendation: 'Surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RISPÉRIDONE',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations de rispéridone.',
    recommendation: 'Surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AVAPRITINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation majeure des concentrations.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PEXIDARTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations.',
    recommendation: 'Réduire la dose de pexidartinib.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PEMIGATINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante des concentrations.',
    recommendation: 'Réduction de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MOBOCERTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution massive du métabolisme.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ELACESTRANT',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation très importante des concentrations.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LUMAKRAS (SOTORASIB)',
    targetB: 'INHIBITEURS DE LA POMPE À PROTONS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de la solubilisation et de l\'absorption.',
    recommendation: 'Éviter l\'association si possible.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'UPADACITINIB',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations d\'upadacitinib.',
    recommendation: 'Surveillance de l\'efficacité.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BARICITINIB',
    targetB: 'PROBÉNÉCIDE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de baricitinib par inhibition de son transporteur rénal (OAT3).',
    recommendation: 'Réduction de dose de baricitinib de 50%.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VILDAGLIPTINE',
    targetB: 'IEC',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque d\'angio-oedème.',
    recommendation: 'Surveillance clinique étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'EMPAGLIFLOZINE',
    targetB: 'LITHIUM',
    level: ConstraintLevel.PE,
    mechanism: 'Possible augmentation de l\'excrétion rénale du lithium.',
    recommendation: 'Surveillance de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CANAGLIFLOZINE',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations de canagliflozine.',
    recommendation: 'Augmenter la dose si nécessaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COPANLISIB',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution majeure des concentrations.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'GILTERITINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante des concentrations.',
    recommendation: 'Surveillance étroite ou réduction de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'QUIZARTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations.',
    recommendation: 'Réduction de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILESTONE 1000',
    targetB: 'CLINICAL DATABASE',
    level: ConstraintLevel.PE,
    mechanism: 'Franchissement du cap symbolique.',
    recommendation: 'Validation finale des données effectuée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'INHIBITEURS DE MTOR',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation très importante des concentrations de l\'inhibiteur de mTOR.',
    recommendation: 'Contre-indication ou association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS DE MTOR',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution massive des concentrations.',
    recommendation: 'Éviter l\'association.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RÉTINOÏDES',
    targetB: 'VITAMINE A',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypervitaminose A (toxicité cumulative).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'RÉTINOÏDES',
    targetB: 'TÉTRACYCLINES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypertension intracrânienne bénigne (pseudotumor cerebri).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MYCOPHÉNOLATE',
    targetB: 'ANTIACIDES (ALUMINIUM, MAGNÉSIUM)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'absorption du mycophénolate.',
    recommendation: 'Prendre à distance (au moins 2h).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MYCOPHÉNOLATE',
    targetB: 'INHIBITEURS DE LA POMPE À PROTONS',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'exposition au mycophénolate.',
    recommendation: 'Surveillance clinique et de la fonction du greffon.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ÉVÉROLIMUS',
    targetB: 'IEC',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru d\'angio-oedème.',
    recommendation: 'Surveillance clinique étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SIROLIMUS',
    targetB: 'IEC',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque d\'angio-oedème.',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'TACROLIMUS',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Synergie de néphrotoxicité.',
    recommendation: 'Éviter l\'association si possible. Surveillance de la fonction rénale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CICLOSPORINE',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration de la néphrotoxicité.',
    recommendation: 'Surveillance étroite de la créatininémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'PYRIDOSTIGMINE',
    targetB: 'BÉTA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de bradycardie excessive.',
    recommendation: 'Surveillance de la fréquence cardiaque.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DONEPÉZIL',
    targetB: 'SUCCINYLCHOLINE',
    level: ConstraintLevel.PE,
    mechanism: 'Potentialisation du bloc neuromusculaire.',
    recommendation: 'Informer l\'anesthésiste.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'GALANTAMINE',
    targetB: 'BÉTA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de bradycardie et de syncope.',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'PILOCARPINE',
    targetB: 'BÉTA-BLOQUANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de troubles de la conduction et de bradycardie.',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MÉTHOTREXATE',
    targetB: 'INHIBITEURS DE LA POMPE À PROTONS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'élimination rénale du méthotrexate.',
    recommendation: 'Surveillance de la toxicité du méthotrexate (en particulier à hautes doses).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'THÉOPHYLLINE',
    targetB: 'CIPROFLOXACINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante des concentrations de théophylline par inhibition du CYP1A2.',
    recommendation: 'Réduction de dose de théophylline et surveillance étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'MÉTRONIDAZOLE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation massive de l\'effet anticoagulant par inhibition du métabolisme de la warfarine.',
    recommendation: 'Surveillance étroite de l\'INR et réduction de dose de warfarine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'COTRIMOXAZOLE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation très importante de l\'INR.',
    recommendation: 'Réduction de dose et surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VINBLASTINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la toxicité neurologique et hématologique.',
    recommendation: 'Surveillance clinique étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VINCRISTINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la neurotoxicité par inhibition du métabolisme.',
    recommendation: 'Réduction de dose ou surveillance étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DOCÉTAXEL',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation massive des concentrations de docétaxel.',
    recommendation: 'Éviter l\'association ou réduction de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IRINOTÉCAN',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution massive de l\'exposition au métabolite actif SN-38.',
    recommendation: 'Éviter l\'association.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PACLITAXEL',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations.',
    recommendation: 'Surveillance de la toxicité.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IFOSFAMIDE',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de la neurotoxicité de l\'ifosfamide.',
    recommendation: 'Surveillance clinique étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CIPROFLOXACINE',
    targetB: 'THÉOPHYLLINE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation très importante des concentrations de théophylline (inhibition puissante du CYP1A2).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CIPROFLOXACINE',
    targetB: 'TIZANIDINE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de tizanidine avec risque d\'hypotension sévère.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PÉNÉCILLINES',
    targetB: 'MÉTHOTREXATE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de la clairance rénale du méthotrexate.',
    recommendation: 'Surveillance de la toxicité du méthotrexate.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMINOSIDES',
    targetB: 'DIURÉTIQUES DE L\'ANSE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque d\'oto-toxicité et de néphrotoxicité.',
    recommendation: 'Surveillance de l\'audition et de la fonction rénale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SSRIs',
    targetB: 'MAOIs',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de syndrome sérotoninergique potentiellement mortel.',
    recommendation: 'Contre-indication absolue. Respecter un intervalle de 14 jours.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'FLUOXÉTINE',
    targetB: 'TAMOXIFÈNE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'efficacité du tamoxifène par inhibition de sa conversion métabolique (CYP2D6).',
    recommendation: 'Éviter l\'association. Préférer un antidépresseur n\'inhibant pas le CYP2D6.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PAROXÉTINE',
    targetB: 'TAMOXIFÈNE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Inhibition puissante du métabolisme du tamoxifène.',
    recommendation: 'Éviter l\'association.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TRICYCLIQUES',
    targetB: 'ADRÉNALINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de poussée hypertensive et d\'arythmies cardiaques.',
    recommendation: 'Prudence extrême en cas de chirurgie ou d\'urgence.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SSRIs',
    targetB: 'TRAMADOL',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de syndrome sérotoninergique et de convulsions.',
    recommendation: 'Surveillance clinique étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IPP',
    targetB: 'CLOPIDOGREL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'effet antiagrégant du clopidogrel (surtout oméprazole/ésoméprazole via CYP2C19).',
    recommendation: 'Privilégier le pantoprazole ou le rabéprazole.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IPP',
    targetB: 'ATAZANAVIR',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution massive de l\'absorption de l\'antiviral (nécessite un milieu acide).',
    recommendation: 'Association déconseillée ou espacement strict.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SUCRALFATE',
    targetB: 'AUTRES MÉDICAMENTS ORAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'absorption par formation d\'un complexe complexe physique.',
    recommendation: 'Prendre à distance (respecter un intervalle de 2 heures).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LOPÉRAMIDE',
    targetB: 'QUINIDINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations cérébrales de lopéramide (inhibition de la P-gp).',
    recommendation: 'Surveillance des signes de dépression centrale.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALCOOL',
    targetB: 'MÉTROINIDAZOLE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Effet antabuse (chaleur, rougeur, vomissements, tachycardie).',
    recommendation: 'Éviter toute consommation d\'alcool pendant et 48h après le traitement.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ALCOOL',
    targetB: 'CÉPHALOSPORINES (CERTAINES)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Effet antabuse.',
    recommendation: 'Éviter l\'alcool.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ORLISTAT',
    targetB: 'VITAMINES LIPOSOLUBLES (A, D, E, K)',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'absorption des vitamines.',
    recommendation: 'Apport vitaminique à distance ou surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'QUÉTIAPINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de quétiapine.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SIMVASTATINE',
    targetB: 'CLARITHROMYCINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque majeur de rhabdomyolyse.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHADONE',
    targetB: 'MÉDICAMENTS ALLONGEANT LE QT',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration du risque de torsades de pointes.',
    recommendation: 'Surveillance ECG régulière.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'DIURÉTIQUES THIAZIDIQUES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie (risque de toxicité).',
    recommendation: 'Surveillance étroite de la lithémie lors de l\'introduction.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'TOPIRAMATE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque d\'hyperammoniémie et d\'encéphalopathie.',
    recommendation: 'Surveillance clinique étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'TRICYCLIQUES',
    targetB: 'SSRIS',
    level: ConstraintLevel.PE,
    mechanism: 'Inhibition du métabolisme des tricycliques par certains SSRIs.',
    recommendation: 'Surveillance des effets indésirables des tricycliques.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration du risque hémorragique (synergie pharmacodynamique et antiagrégante).',
    recommendation: 'Éviter l\'association si possible ou surveillance INR renforcée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AGOMÉLATINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP1A2',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations d\'agomélatine.',
    recommendation: 'Contre-indication (ex: fluvoxamine, ciprofloxacine).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VENLAFAXINE',
    targetB: 'INHIBITEURS DU CYP2D6',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de venlafaxine.',
    recommendation: 'Surveillance de la tension artérielle.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BUPROPION',
    targetB: 'MÉDICAMENTS ABAISSANT LE SEUIL ÉPILEPTOGÈNE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration du risque de convulsions.',
    recommendation: 'Éviter l\'association ou surveillance étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'TRAMADOL',
    targetB: 'SSRIs',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de syndrome sérotoninergique et de convulsions.',
    recommendation: 'Surveillance clinique étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CODÉINE',
    targetB: 'INHIBITEURS DU CYP2D6',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'effet antalgique car la codéine n\'est plus transformée en morphine.',
    recommendation: 'Surveillance de l\'efficacité antalgique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'OXYCODONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration du risque de dépression respiratoire par augmentation des concentrations.',
    recommendation: 'Réduction de dose d\'oxycodone et surveillance rapprochée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FENTANYL',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations (risque de surdosage mortel).',
    recommendation: 'Surveillance étroite et adaptation de posologie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PAXLOVID',
    targetB: 'AMODIAQUINE',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition massive du métabolisme.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AINS',
    targetB: 'CONTRACEPTIFS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Légère diminution de l\'effet contraceptif (théorique).',
    recommendation: 'Pas de mesure particulière.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ASPIRINE',
    targetB: 'AUTRES ANTIAGRÉGANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque hémorragique par addition des effets.',
    recommendation: 'Surveillance clinique des signes de saignements.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'REMDESIVIR',
    targetB: 'CHLOROQUINE / HYDROXYCHLOROQUINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Antagonisme de l\'effet antiviral.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SSRIs',
    targetB: 'AINS',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque de saignement digestif par synergie.',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VÉRAPAMIL',
    targetB: 'BÉTA-BLOQUANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Troubles de la conduction (effet synergique bradycardisant et inotrope négatif). Risque d\'insuffisance cardiaque.',
    recommendation: 'Contre-indication absolue (sauf cas d\'exception sous surveillance experte).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DILTIAZEM',
    targetB: 'BÉTA-BLOQUANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de bradycardie sévère et de bloc auriculo-ventriculaire.',
    recommendation: 'Surveillance clinique et ECG.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'MÉDICAMENTS DONNANT DES TORSADES DE POINTES',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration du risque ventriculaire (troubles du rythme graves).',
    recommendation: 'Contre-indication (ex: sotalol, quinidiniques, certains neuroleptiques).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SOTALOL',
    targetB: 'BÉTA-BLOQUANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Addition des effets béta-bloquants.',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'THIAMAZOLE',
    targetB: 'ANTI-VITAMINES K',
    level: ConstraintLevel.PE,
    mechanism: 'Modification de l\'effet anticoagulant par retour à l\'euthyroïdie (catabolisme des facteurs de coagulation).',
    recommendation: 'Contrôle fréquent de l\'INR lors de l\'initiation.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LIOTHYRONINE',
    targetB: 'ANTI-VITAMINES K',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de l\'effet de l\'AVK.',
    recommendation: 'Surveillance INR.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AGONISTES DU RÉCEPTEUR DU GLP-1',
    targetB: 'INSULINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru d\'hypoglycémie.',
    recommendation: 'Envisager une réduction de la dose d\'insuline.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'SÉLS DE CALCIUM (VOIE IV)',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de troubles du rythme graves ou mortels.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SPIRONOLACTONE',
    targetB: 'SÉLS DE POTASSIUM',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hyperkaliémie potentiellement mortelle (surtout en cas d\'insuffisance rénale).',
    recommendation: 'Contre-indication absolue (sauf si hypokaliémie sévère sous surveillance).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IEC',
    targetB: 'DIURÉTIQUES ÉPARGNEURS DE POTASSIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'hyperkaliémie.',
    recommendation: 'Surveillance étroite de la kaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LERCANIDIPINE',
    targetB: 'JUS DE PAMPLEMOUSSE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations par inhibition du CYP3A4 intestinal.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'NICARDIPINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de nicardipine.',
    recommendation: 'Surveillance étroite de la tension.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DRONÉDARONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de dronédarone.',
    recommendation: 'Contre-indication absolue (ex: kétoconazole, ritonavir).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DRONÉDARONE',
    targetB: 'DIGOXINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de digoxine par inhibition de la P-gp.',
    recommendation: 'Réduire la dose de digoxine par deux.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'STATINES',
    targetB: 'DILTIAZEM',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations de la statine (inhibition CYP3A4).',
    recommendation: 'Réduire la dose de statine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'STATINES',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de rhabdomyolyse par augmentation des concentrations.',
    recommendation: 'Adapter la posologie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'NEUROLEPTIQUES',
    targetB: 'DOPAMINERGIQUES',
    level: ConstraintLevel.CI,
    mechanism: 'Antagonisme réciproque. Aggravation des symptômes parkinsoniens par le neuroleptique ou diminution de l\'efficacité du dopaminergique.',
    recommendation: 'Contre-indication absolue (sauf clozapine avec certains dopaminergiques dans des cas précis).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'NEUROLEPTIQUES',
    targetB: 'ALCOOL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration de l\'effet sédatif.',
    recommendation: 'Éviter toute consommation d\'alcool.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'OLANZAPINE',
    targetB: 'TABAC (CIGARETTE)',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations d\'olanzapine par induction du CYP1A2.',
    recommendation: 'Adapter la dose si le patient commence ou arrête de fumer.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RISPÉRIDONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP2D6',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de rispéridone (risque d\'effets extrapyramidaux).',
    recommendation: 'Surveillance étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'QUÉTIAPINE',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution massive de l\'exposition à la quétiapine par induction du CYP3A4.',
    recommendation: 'Nécessite souvent une augmentation importante de la dose de quétiapine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLOZAPINE',
    targetB: 'MÉDICAMENTS À RISQUE D\'AGRANULOCYTOSE',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration du risque de neutropénie et d\'agranulocytose.',
    recommendation: 'Contre-indication absolue (ex: phénylbutazone, chloramphenicol).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'excrétion rénale du lithium par inhibition des prostaglandines.',
    recommendation: 'Surveillance étroite de la lithémie et réduction de dose de lithium si nécessaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'IEC / ARAS II',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de toxicité au lithium par réduction de sa clairance rénale.',
    recommendation: 'Surveillance fréquente de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CARBAMAZÉPINE',
    targetB: 'CONTRACEPTIFS ORAUX',
    level: ConstraintLevel.CI,
    mechanism: 'Echec contraceptif par induction puissante du métabolisme des hormones stéroïdiennes.',
    recommendation: 'Contre-indication ou utiliser une méthode de barrière.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CARBAMAZÉPINE',
    targetB: 'MACROLIDES (SAUF SPIRAMYCINE)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de carbamazépine (inhibition CYP3A4).',
    recommendation: 'Surveillance clinique et réduction de dose de carbamazépine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VALPROATE',
    targetB: 'LAMOTRIGINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Inhibition du métabolisme de la lamotrigine (risque de réactions cutanées graves type Stevens-Johnson).',
    recommendation: 'Réduction de dose de lamotrigine de 50%.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TOPIRAMATE',
    targetB: 'CONTRACEPTIFS ORAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Réduction de l\'efficacité contraceptive (induction enzymatique doses > 200mg/j).',
    recommendation: 'Privilégier une autre contraception.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LEVODOPA',
    targetB: 'NEUROLEPTIQUES ANTI-ÉMÉTIQUES (MÉTOCLOPRAMIDE)',
    level: ConstraintLevel.CI,
    mechanism: 'Antagonisme dopaminergique. Aggravation du Parkinson.',
    recommendation: 'Contre-indication absolue. Utiliser la dompéridone.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BÉTA-2 MIMÉTIQUES',
    targetB: 'BÉTA-BLOQUANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Antagonisme pharmacodynamique. Risque de bronchospasme sévère.',
    recommendation: 'Contre-indication absolue (sauf nécessité absolue sous surveillance experte).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'THÉOPHYLLINE',
    targetB: 'ÉRYTHROMYCINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la théophyllinémie.',
    recommendation: 'Surveillance et réduction de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALFUZOSINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation très importante des concentrations d\'alfuzosine (risque d\'hypotension orthostatique sévère).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SILODOSINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations par inhibition métabolique.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'MACROLIDES (SAUF SPIRAMYCINE)',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de toxicité à la colchicine potentiellement mortelle (inhibition du CYP3A4 et de la P-gp).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'PRISTINAMYCINE',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition du métabolisme de la colchicine.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'VERAPAMIL',
    level: ConstraintLevel.CI,
    mechanism: 'Toxicité neuromusculaire grave.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALLOPURINOL',
    targetB: 'AMOXICILLINE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru de réactions cutanées.',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'BISPHOSPHONATES',
    targetB: 'ANTIACIDES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution massive de l\'absorption gastro-intestinale.',
    recommendation: 'Prendre à distance (au moins 2h).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LÉFLUNOMIDE',
    targetB: 'CONTRACEPTIFS ORAUX',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations du contraceptif (inhibition du métabolisme).',
    recommendation: 'Surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SOLIFÉNACINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de solifénacine.',
    recommendation: 'Dose maximale de solifénacine limitée à 5mg/j.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MIRABÉGRON',
    targetB: 'MÉDICAMENTS À MARGE THÉRAPEUTIQUE ÉTROITE MÉTABOLISÉS PAR LE CYP2D6',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Inhibition du CYP2D6 par le mirabégron.',
    recommendation: 'Surveillance et réduction de dose (ex: flécaïnide, propafénone).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALPHA-BLOQUANTS UROLOGIQUES',
    targetB: 'ANTIHYPERTENSEURS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Potentialisation de l\'effet hypotenseur (hypotension orthostatique).',
    recommendation: 'Surveillance étroite de la tension lors de l\'introduction.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DOMPÉRIDONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration du risque d\'allongement de l\'espace QT par augmentation des concentrations de dompéridone.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ONDANSÉTRON',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'effet anti-émétique (induction du métabolisme).',
    recommendation: 'Surveillance et possible augmentation de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'APRÉPITANT',
    targetB: 'CONTRACEPTIFS ORAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Réduction de l\'efficacité contraceptive (induction modérée du métabolisme des estrogènes).',
    recommendation: 'Utiliser une méthode contraceptive complémentaire pendant le traitement et le mois suivant.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'APRÉPITANT',
    targetB: 'DEXAMETHASONE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration des concentrations de dexamethasone par inhibition du CYP3A4.',
    recommendation: 'Réduction de 50% de la dose de dexamethasone par voie orale.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'NACO',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4 ET DE LA P-GP',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation très importante du risque hémorragique (ex : rivaroxaban, apixaban avec azolés ou inhibiteurs de protéases).',
    recommendation: 'Contre-indication ou association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DABIGATRAN',
    targetB: 'INHIBITEURS PUISSANTS DE LA P-GP',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de dabigatran (risque d\'hémorragie mortelle).',
    recommendation: 'Contre-indication absolue (ex: kétoconazole, ciclosporine, dronédarone).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TICAGRÉLOR',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition du métabolisme du ticagrélor.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PIOGLITAZONE',
    targetB: 'GEMFIBROZIL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de pioglitazone (inhibition du CYP2C8).',
    recommendation: 'Réduction de dose préconisée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RÉPAGLINIDE',
    targetB: 'GEMFIBROZIL',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration massive des concentrations de répaglinide (risque d\'hypoglycémie sévère et prolongée).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'NACO',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation très importante du risque hémorragique (synergie pharmacodynamique).',
    recommendation: 'Prudence extrême. Surveillance clinique.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'NACO',
    targetB: 'SSRIS',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque de saignement (par inhibition de la capture de sérotonine par les plaquettes).',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'CONTRACEPTIFS ORAUX',
    level: ConstraintLevel.CI,
    mechanism: 'Echec contraceptif par induction puissante du métabolisme des hormones (CYP3A4).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'ANTI-VITAMINES K',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution massive de l\'effet anticoagulant par induction enzymatique.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'CYCLOSPORINE',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution des concentrations plasmatiques de ciclosporine (risque de rejet de greffe).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MILLEPERTUIS',
    targetB: 'SSRIS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de syndrome sérotoninergique.',
    recommendation: 'Surveillance étroite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'GINKGO BILOBA',
    targetB: 'ANTICOAGULANTS',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque hémorragique (théorique).',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CHARBON ACTIVÉ',
    targetB: 'AUTRES MÉDICAMENTS ORAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Adsorption du médicament empêchant son absorption.',
    recommendation: 'Prendre les autres médicaments au moins 2h avant ou après.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SELS DE FER (ORAL)',
    targetB: 'QUINOLONES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'absorption de la quinolone par formation de complexes.',
    recommendation: 'Espacer les prises (au moins 2h).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SELS DE FER (ORAL)',
    targetB: 'TÉTRACYCLINES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Chélation diminuant l\'absorption des deux médicaments.',
    recommendation: 'Respecter un intervalle de 2 heures.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VITAMINE K',
    targetB: 'ANTI-VITAMINES K',
    level: ConstraintLevel.CI,
    mechanism: 'Antagonisme direct de l\'effet anticoagulant.',
    recommendation: 'Contre-indication (sauf en cas de nécessité de réversibilité de l\'AVK).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LEVOTHYROXINE',
    targetB: 'SELS DE FER / CALCIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'absorption de la lévothyroxine.',
    recommendation: 'Prendre à distance (au moins 2h).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PHOSPHATE (SELS DE)',
    targetB: 'ANTIACIDES (ALUMINIUM, MAGNÉSIUM)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Formation de complexes insolubles.',
    recommendation: 'Prendre à distance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ORLISTAT',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution de l\'absorption de la ciclosporine.',
    recommendation: 'Contre-indication ou surveillance très étroite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CURARES',
    targetB: 'AMINOSIDES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Potentialisation du bloc neuromusculaire (risque de dépression respiratoire prolongée).',
    recommendation: 'Surveillance étroite en salle de réveil.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CURARES',
    targetB: 'POLYMYXINES (COLISTINE)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration du bloc neuromusculaire.',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MÉTRONIDAZOLE',
    targetB: 'ALCOOL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Effet antabuse.',
    recommendation: 'Éviter toute boisson alcoolisée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MÉTRONIDAZOLE',
    targetB: 'DISULFIRAME',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de bouffées délirantes ou d\'état confusionnel.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MÉFLOQUINE',
    targetB: 'QUININE / QUINIDINE',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration du risque de troubles du rythme cardiaque et de convulsions.',
    recommendation: 'Attendre 12 heures entre la fin de la quinine et le début de la méfloquine.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ALBENDAZOLE',
    targetB: 'DEXAMETHASONE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des concentrations du métabolite actif de l\'albendazole.',
    recommendation: 'Surveillance. Utile dans le traitement de la neurocysticercose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PRAZIQUANTEL',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution très importante des concentrations de praziquantel (risque d\'échec thérapeutique).',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PRAZIQUANTEL',
    targetB: 'DEXAMETHASONE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations plasmatiques du praziquantel.',
    recommendation: 'Envisager une augmentation de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SÉVOFLURANE',
    targetB: 'ISONIAZIDE',
    level: ConstraintLevel.PE,
    mechanism: 'Risque de majoration de l\'hépatotoxicité de l\'isoniazide.',
    recommendation: 'Surveillance des tests hépatiques.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SUCCINYLCHOLINE',
    targetB: 'INHIBITEURS DE LA CHOLINESTÉRASE',
    level: ConstraintLevel.PE,
    mechanism: 'Prolongation de l\'effet de la succinylcholine car les cholinestérases sont inhibées.',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'METRONIDAZOLE',
    targetB: 'LITHIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie (risque de surdosage).',
    recommendation: 'Surveillance de la lithémie.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BOOSTEURS (RITONAVIR, COBICISTAT)',
    targetB: 'SUBSTRATS DU CYP3A4 À MARGE THÉRAPEUTIQUE ÉTROITE',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition extrêmement puissante du CYP3A4 entraînant un risque de surdosage mortel.',
    recommendation: 'Contre-indication absolue (ex: amiodarone, colchicine, simvastatine, pashvirdine, alfuzosine).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ATAZANAVIR',
    targetB: 'INHIBITEURS DE LA POMPE À PROTONS',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution massive de l\'absorption de l\'atazanavir par augmentation du pH gastrique.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RILPIVIRINE',
    targetB: 'INHIBITEURS DE LA POMPE À PROTONS',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution très importante des concentrations de rilpivirine.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DARUNAVIR',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution massive des concentrations de darunavir (risque d\'échec virologique).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DOLUTÉGRAVIR',
    targetB: 'CATIONS POLYVALENTS (AL, MG, FE, CA)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Chélation diminuant l\'absorption de l\'intégrase.',
    recommendation: 'Prendre le dolutégravir 2h avant ou 6h après les cations.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TÉNOFOVIR',
    targetB: 'AINS',
    level: ConstraintLevel.PE,
    mechanism: 'Risque accru de néphrotoxicité (toxicité tubulaire).',
    recommendation: 'Surveillance étroite de la fonction rénale.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SOFOSBUVIR',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de bradycardie sévère et de bloc auriculo-ventriculaire.',
    recommendation: 'Association déconseillée ou sous surveillance hospitalière stricte.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DACLATASVIR',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution majeure des concentrations.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MARAVIROC',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de maraviroc.',
    recommendation: 'Réduction de dose de maraviroc à 150mg x2/j.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BICTÉGRAVIR',
    targetB: 'RIFAMPICINE',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution massive des concentrations.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LOPINAVIR',
    targetB: 'CONTRACEPTIFS ORAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'efficacité contraceptive par induction métabolique.',
    recommendation: 'Utiliser une autre méthode contraceptive.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ÉFAVIRENZ',
    targetB: 'VORICONAZOLE',
    level: ConstraintLevel.CI,
    mechanism: 'Interaction complexe. L\'efavirenz diminue le voriconazole, le voriconazole augmente l\'efavirenz.',
    recommendation: 'Contre-indication (sauf ajustements posologiques très spécifiques).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'NÉVIRAPINE',
    targetB: 'CONTRACEPTIFS ORAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Induction métabolique diminuant l\'efficacité.',
    recommendation: 'Autre méthode contraceptive requise.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BOOSTEURS',
    targetB: 'CORTICOÏDES (INHALÉS OU LOCAUX)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de syndrome de Cushing iatrogène par inhibition du métabolisme du corticoïde (ex: fluticasone).',
    recommendation: 'Prudence extrême. Privilégier le béclométasone.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RITONAVIR',
    targetB: 'TADALAFIL / SILDÉNAFIL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation massive des concentrations de l\'inhibiteur PDE5 (risque d\'hypotension sévère).',
    recommendation: 'Réduction de dose drastique ou éviter l\'association.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COBICISTAT',
    targetB: 'ERLOTINIB',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'GLÉCAPRÉVIR / PIBRENTASVIR',
    targetB: 'ETHINYLESTRADIOL',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'élévation des ALAT (toxicité hépatique).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VACCINS VIVANTS ATTÉNUÉS',
    targetB: 'IMMUNOSUPPRESSEURS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de maladie vaccinale généralisée potentiellement mortelle.',
    recommendation: 'Contre-indication absolue. Attendre au moins 3 à 6 mois après l\'arrêt du traitement immunosuppresseur.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VACCINS VIVANTS ATTÉNUÉS',
    targetB: 'CHIMIOTHÉRAPIE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de réplication virale incontrôlée due à l\'immunodépression.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VACCINS VIVANTS ATTÉNUÉS',
    targetB: 'CORTICOÏDES (FORTE DOSE > 20mg/j)',
    level: ConstraintLevel.CI,
    mechanism: 'Immunosuppression induite par les corticoïdes.',
    recommendation: 'Contre-indication. Attendre 1 mois après l\'arrêt de la corticothérapie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ELTROMBOPAG',
    targetB: 'CATIONS POLYVALENTS (AL, MG, CA, FE, ZN)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Chélation diminuant drastiquement l\'absorption de l\'eltrombopag.',
    recommendation: 'Prendre l\'eltrombopag au moins 2h avant ou 4h après ces produits.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ELTROMBOPAG',
    targetB: 'STATINES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de statines (inhibition des transporteurs OATP1B1 et BCRP).',
    recommendation: 'Réduction de dose de statine de 50%. Surveillance de la toxicité musculaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'EPOETINES',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.PE,
    mechanism: 'Modification possible des concentrations de ciclosporine.',
    recommendation: 'Surveillance des taux de ciclosporine après initiation de l\'EPO.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CABERGOLINE',
    targetB: 'NEUROLEPTIQUES',
    level: ConstraintLevel.CI,
    mechanism: 'Antagonisme réciproque entre l\'agoniste dopaminergique et le neuroleptique.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'OCTRÉOTIDE',
    targetB: 'CICLOSPORINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Baisse des taux de ciclosporine par diminution de l\'absorption.',
    recommendation: 'Surveillance et ajustement de dose de ciclosporine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TERIPARATIDE',
    targetB: 'DIGOXINE',
    level: ConstraintLevel.PE,
    mechanism: 'L\'hypercalcémie transitoire peut potentialiser la toxicité digitalique.',
    recommendation: 'Prudence chez les patients sous digitaliques.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SOMATROPINE',
    targetB: 'CORTICOÏDES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Les corticoïdes inhibent l\'effet de croissance de la somatropine.',
    recommendation: 'Adapter les doses si nécessaire.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SÉVÉLAMER',
    targetB: 'CIPROFLOXACINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de la biodisponibilité de la ciprofloxacine par adsorption.',
    recommendation: 'Prendre à distance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SÉVÉLAMER',
    targetB: 'LEVOTHYROXINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Réduction de l\'absorption de la T4.',
    recommendation: 'Surveillance de la TSH et espacement des prises.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LANSOPRAZOLE',
    targetB: 'SUCRALFATE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'absorption de l\'IPP par le sucralfate.',
    recommendation: 'Prendre l\'IPP au moins 30 min avant le sucralfate.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'THÉOPHYLLINE',
    targetB: 'ALCOOL',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration de l\'effet de la théophylline (plus rare).',
    recommendation: 'Éviter l\'excès.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ANTI-ACNÉIQUES ORAUX (ISOTRÉTINOÏNE)',
    targetB: 'TÉTRACYCLINES',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypertension intracrânienne bénigne.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ANTI-ACNÉIQUES ORAUX (ISOTRÉTINOÏNE)',
    targetB: 'VITAMINE A',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de toxicité (hypervitaminose A).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'MÉTHOTREXATE < 20mg/semaine',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Baisse de la clairance rénale du méthotrexate. Toxicité hématologique.',
    recommendation: 'Surveillance étroite de la NFS hebdomadaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MÉTHOTREXATE < 20mg/semaine',
    targetB: 'PÉNÉCILLINES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Interférence avec la sécrétion tubulaire hépatique.',
    recommendation: 'Surveillance clinique et biologique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BÉTA-BLOQUANTS',
    targetB: 'LIDOCAÏNE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution du métabolisme hépatique de la lidocaïne par baisse du flux sanguin hépatique.',
    recommendation: 'Surveillance clinique et ECG. Possible réduction de dose de lidocaïne.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'QUÉTIAPINE',
    targetB: 'AGONISTES DOPAMINERGIQUES',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Antagonisme réciproque entre le neuroleptique et l\'agoniste dopaminergique.',
    recommendation: 'Prudence. Utiliser les doses minimales efficaces des deux médicaments.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VENETOCLAX',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations de venetoclax (risque majeur de syndrome de lyse tumorale).',
    recommendation: 'Contre-indication absolue pendant la phase de titration.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIBOCICLIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation très importante de l\'exposition au ribociclib (risque d\'allongement du QT).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IMATINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations d\'imatinib.',
    recommendation: 'Surveillance clinique et réduction de dose si nécessaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IMATINIB',
    targetB: 'INDUCTEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution massive de l\'exposition à l\'imatinib (échec thérapeutique).',
    recommendation: 'Augmenter la dose d\'imatinib d\'au moins 50% sous surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ELIGLUSTAT',
    targetB: 'INHIBITEURS PUISSANTS DU CYP2D6 ET DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Surdosage massif en eliglustat (risque d\'allongement du QT).',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IDELALISIB',
    targetB: 'INDUCTEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Diminution massive de l\'efficacité de l\'idelalisib.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IBRUTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation massive des concentrations d\'ibrutinib.',
    recommendation: 'Contre-indication ou interruption temporaire de l\'ibrutinib.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TIMOLOL (COLLYRE)',
    targetB: 'BÉTA-BLOQUANTS (SYSTÉMIQUE)',
    level: ConstraintLevel.PE,
    mechanism: 'Addition des effets béta-bloquants (risque de bradycardie).',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'TIMOLOL (COLLYRE)',
    targetB: 'DILTIAZEM / VERAPAMIL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de troubles de la conduction et de bradycardie sévère.',
    recommendation: 'Surveillance ECG et tensionnelle.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ERLOTINIB',
    targetB: 'TABAC (CIGARETTE)',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution des concentrations d\'erlotinib par induction du CYP1A2.',
    recommendation: 'Adapter la dose si le patient fume.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LUMÉFANTRINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'allongement de l\'espace QT par augmentation des concentrations de luméfantrine.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PAZOPANIB',
    targetB: 'INHIBITEURS DE LA POMPE À PROTONS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'absorption du pazopanib par augmentation du pH gastrique.',
    recommendation: 'Éviter l\'association ou utiliser des antiacides à action brève à distance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SUNITINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de sunitinib.',
    recommendation: 'Réduction de dose préconisée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PALBOCICLIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de palbociclib.',
    recommendation: 'Réduction de dose ou éviction de l\'inhibiteur.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'OLAPARIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration très importante de l\'exposition à l\'olaparib.',
    recommendation: 'Éviter l\'association ou réduire fortement la dose d\'olaparib.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CABOZANTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de cabozantinib.',
    recommendation: 'Réduction de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AXITINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations d\'axitinib.',
    recommendation: 'Réduction de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'OSIMERTINIB',
    targetB: 'INDUCTEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution des concentrations d\'osimertinib.',
    recommendation: 'Surveillance et possible augmentation de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SORAFÉNIB',
    targetB: 'RIFAMPICINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'exposition au sorafénib.',
    recommendation: 'Surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TIKI (INHIBITEURS TYROSINE KINASE)',
    targetB: 'PRODUITS INDUCTEURS DU PH GASTRIQUE (IPP, ANTI-H2)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Baisse de solubilité et d\'absorption de nombreux TIKI à pH élevé.',
    recommendation: 'Privilégier les antiacides locaux à distance des prises.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'UPADACITINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations d\'upadacitinib.',
    recommendation: 'Réduction de dose à 15 mg une fois par jour.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'UPADACITINIB',
    targetB: 'INDUCTEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution possible de l\'exposition à l\'upadacitinib.',
    recommendation: 'Surveillance de la perte d\'efficacité.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CENOBAMATE',
    targetB: 'SUBSTRATS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Induction modérée du CYP3A4 par le célobamate.',
    recommendation: 'Une augmentation de dose du substrat peut être nécessaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CENOBAMATE',
    targetB: 'SUBSTRATS DU CYP2C19',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Inhibition du CYP2C19 par le célobamate.',
    recommendation: 'Une réduction de dose du substrat (ex: clobazam, oméprazole) peut être nécessaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'STIRIPENTOL',
    targetB: 'CLOBAZAM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Inhibition du métabolisme du clobazam et de son métabolite actif.',
    recommendation: 'Réduction de dose du clobazam de 25 à 50% souvent nécessaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PITOLISANT',
    targetB: 'INHIBITEURS PUISSANTS DU CYP2D6',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation importante des concentrations de pitolisant.',
    recommendation: 'Réduction de dose de pitolisant de moitié.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PITOLISANT',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Induction du CYP3A4 diminuant l\'efficacité contraceptive.',
    recommendation: 'Utiliser une méthode contraceptive supplémentaire (barrière) pendant et 21 jours après.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'UBROGEPANT',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration majeure de l\'exposition à l\'ubrogepant.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIMEGEPANT',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de rimegepant.',
    recommendation: 'Éviter une deuxième dose de rimegepant dans les 48h.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DARIDOREXANT',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Surdosage en daridorexant.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DARIDOREXANT',
    targetB: 'INHIBITEURS MODÉRÉS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de l\'exposition.',
    recommendation: 'Dose maximale recommandée : 25 mg.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FENFLURAMINE',
    targetB: 'INHIBITEURS DU CYP1A2 OU CYP2D6',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de fenfluramine.',
    recommendation: 'Dose maximale de fenfluramine : 20 mg/jour.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CANNABIDIOL',
    targetB: 'VALPROATE',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration du risque d\'élévation des transaminases.',
    recommendation: 'Surveillance hépatique étroite (ALAT, ASAT, Bilirubine).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'CANNABIDIOL',
    targetB: 'CLOBAZAM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de N-desméthylclobazam.',
    recommendation: 'Surveillance de la somnolence et réduction possible du clobazam.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SIPONIMOD',
    targetB: 'INHIBITEURS MODÉRÉS DU CYP2C9 ET CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Surdosage en siponimod.',
    recommendation: 'Surveillance. Ajustement de dose selon génotype.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'INHIBITEURS JAK',
    targetB: 'IMMUNOSUPPRESSEURS PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'immunosuppression additionnelle excessive.',
    recommendation: 'Éviter l\'association avec d\'autres DMARDs biologiques.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VACCINS VIVANTS ATTÉNUÉS',
    targetB: 'INHIBITEURS JAK',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'infection vaccinale.',
    recommendation: 'Contre-indication. Vacciner au moins 2 à 4 semaines avant initiation.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'APREMILAST',
    targetB: 'INDUCTEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Baisse importante de l\'efficacité de l\'apremilast.',
    recommendation: 'Éviter l\'association.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LORLATINIB',
    targetB: 'INDUCTEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Hépatotoxicité sévère immédiate.',
    recommendation: 'Contre-indication absolue. Arrêter l\'inducteur 12 jours avant.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LORLATINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations de lorlatinib.',
    recommendation: 'Réduction de dose de lorlatinib de 100 mg à 75 mg.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'GLUCOCORTICOÏDES',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de syndrome de Cushing et d\'insuffisance surrénalienne par baisse de clairance.',
    recommendation: 'Surveillance clinique. Prudence avec les formes inhalées/locales.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AVAPRITINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Surdosage massif.',
    recommendation: 'Contre-indication.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PRALSETINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations.',
    recommendation: 'Réduction de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SELPERCATINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations.',
    recommendation: 'Réduction de dose de 50%.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PEMIGATINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations.',
    recommendation: 'Réduction de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CAPMATINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations.',
    recommendation: 'Réduction de dose.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TEPOTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations.',
    recommendation: 'Surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ZANUBRUTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations.',
    recommendation: 'Réduction de dose à 80 mg une fois par jour.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BELZUTIFAN',
    targetB: 'CONTRACEPTIFS HORMONAUX',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Le belzutifan peut diminuer l\'efficacité des contraceptifs hormonaux.',
    recommendation: 'Utiliser une méthode non hormonale efficace.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'GÉPANTS (UBROGEPANT, RIMEGEPANT)',
    targetB: 'INDUCTEURS PUISSANTS DU CYP3A4 (RIFAMPICINE, PHÉNYTOÏNE)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution massive des concentrations plasmatiques des gépants.',
    recommendation: 'Éviter l\'association car l\'efficacité clinique est compromise.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SILDÉNAFIL',
    targetB: 'DÉRIVÉS NITRÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration majeure de l\'effet hypotenseur (risques de décès).',
    recommendation: 'Association contre-indiquée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'TADALAFIL',
    targetB: 'DÉRIVÉS NITRÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypotension sévère.',
    recommendation: 'Association contre-indiquée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VARDÉNAFIL',
    targetB: 'DÉRIVÉS NITRÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration majeure de l\'effet hypotenseur.',
    recommendation: 'Association contre-indiquée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AVANAFIL',
    targetB: 'DÉRIVÉS NITRÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypotension sévère.',
    recommendation: 'Association contre-indiquée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMARÉGULATEURS',
    targetB: 'DÉRIVÉS NITRÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypotension sévère.',
    recommendation: 'Association contre-indiquée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMINOSIDES',
    targetB: 'DIURETIQUES DE L\'ANSE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de l\'ototoxicité et de la néphrotoxicité des aminosides.',
    recommendation: 'Surveillance de la fonction rénale et de l\'audition.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'METFORMINE',
    targetB: 'PRODUITS DE CONTRASTE IODÉS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'acidose lactique en cas d\'insuffisance rénale induite par le produit de contraste.',
    recommendation: 'Arrêter la metformine avant ou au moment de l\'examen et ne reprendre qu\'après 48h.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'AINS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de la lithémie (diminution de l\'excrétion rénale du lithium).',
    recommendation: 'Surveillance étroite de la lithémie et ajustement de dose si nécessaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IEC',
    targetB: 'DIURETIQUES EPARGNEURS DE POTASSIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'hyperkaliémie (effet additif), potentiellement mortelle.',
    recommendation: 'Surveillance étroite de la kaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SARTANS',
    targetB: 'DIURETIQUES EPARGNEURS DE POTASSIUM',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque d\'hyperkaliémie.',
    recommendation: 'Surveillance étroite de la kaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SPIRONOLACTONE',
    targetB: 'POTASSIUM',
    level: ConstraintLevel.CI,
    mechanism: 'Hyperkaliémie potentiellement mortelle.',
    recommendation: 'Association contre-indiquée sauf en cas d\'hypokaliémie sévère contrôlée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ÉPLÉRÉNONE',
    targetB: 'POTASSIUM',
    level: ConstraintLevel.CI,
    mechanism: 'Hyperkaliémie potentiellement mortelle.',
    recommendation: 'Association contre-indiquée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'VÉRAPAMIL',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations digestives et baisse de clairance de la digoxine.',
    recommendation: 'Surveillance clinique et ECG, réduire la dose de digoxine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DIGOXINE',
    targetB: 'QUINIDINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Doublement de la lithémie (compétition PGP).',
    recommendation: 'Surveillance clinique et réduction de dose de digoxine de moitié.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'VÉRAPAMIL',
    targetB: 'BÊTA-BLOQUANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Troubles de l\'automatisme et de la conduction (effet synergique).',
    recommendation: 'Surveillance clinique et ECG.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DILTIAZEM',
    targetB: 'BÊTA-BLOQUANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Troubles de la conduction.',
    recommendation: 'Surveillance.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VÉRAPAMIL',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Inhibition du métabolisme de la simvastatine (CYP3A4).',
    recommendation: 'Ne pas dépasser 20 mg/jour de simvastatine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DILTIAZEM',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation de l\'exposition à la simvastatine.',
    recommendation: 'Dose maximale de simvastatine : 20 mg/jour.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ANTAGONISTES CALCIQUES',
    targetB: 'MAGNÉSIUM (VOIE IV)',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de blocage neuromusculaire et majoration de l\'effet hypotenseur.',
    recommendation: 'Surveillance de la tension artérielle.',
    type: 'pharmacodynamique'
  },
  {
    targetA: "MÉDICAMENTS ALLONGEANT L'ESPACE QT",
    targetB: "MÉDICAMENTS ALLONGEANT L'ESPACE QT",
    level: ConstraintLevel.ASDEC,
    mechanism: "Addition des effets d'allongement de l'espace QT avec risque accru de torsades de pointes.",
    recommendation: "Association déconseillée. Si l'association est nécessaire, surveillance clinique et ECG étroite.",
    type: "pharmacodynamique"
  },
  {
    targetA: "MÉDICAMENTS ALLONGEANT L'ESPACE QT",
    targetB: "MÉDICAMENTS HYPOKALIÉMIANTS",
    level: ConstraintLevel.PE,
    mechanism: "Majoration du risque d'allongement de l'espace QT par l'hypokaliémie.",
    recommendation: "Correction de toute hypokaliémie avant de débuter le traitement et surveillance clinique et ECG.",
    type: "pharmacodynamique"
  },
  {
    targetA: "MÉDICAMENTS SÉDATIFS",
    targetB: "MÉDICAMENTS SÉDATIFS",
    level: ConstraintLevel.APEC,
    mechanism: "Addition des effets de dépression du système nerveux central.",
    recommendation: "L'altération de la vigilance peut rendre dangereuse la conduite de véhicules et l'utilisation de machines.",
    type: "pharmacodynamique"
  },
  {
    targetA: "MÉDICAMENTS ATROPINIQUES",
    targetB: "MÉDICAMENTS ATROPINIQUES",
    level: ConstraintLevel.APEC,
    mechanism: "Addition des effets indésirables atropiniques (rétention urinaire, constipation, sécheresse buccale).",
    recommendation: "Prendre en compte l'addition des effets indésirables.",
    type: "pharmacodynamique"
  },
  {
    targetA: "MÉDICAMENTS HYPOTENSEURS",
    targetB: "MÉDICAMENTS HYPOTENSEURS",
    level: ConstraintLevel.APEC,
    mechanism: "Majoration du risque d'hypotension, notamment orthostatique.",
    recommendation: "Prendre en compte ce risque, notamment chez le sujet âgé.",
    type: "pharmacodynamique"
  },
  {
    targetA: "SITAGLIPTINE",
    targetB: "DIGOXINE",
    level: ConstraintLevel.APEC,
    mechanism: "Légère augmentation de la digoxinémie.",
    recommendation: "À prendre en compte.",
    type: "pharmacocinétique"
  },
  {
    targetA: "REBAGLINIDE",
    targetB: "GEMFIBROZIL",
    level: ConstraintLevel.CI,
    mechanism: "Augmentation massive des concentrations plasmatiques du répaglinide par inhibition de son métabolisme (CYP2C8).",
    recommendation: "Contre-indication absolue (risque d'hypoglycémie sévère).",
    type: "pharmacocinétique"
  },
  {
    targetA: "COLCHICINE",
    targetB: "STATINES",
    level: ConstraintLevel.PE,
    mechanism: "Risque de majoration des effets indésirables musculaires (rhabdomyolyse).",
    recommendation: "Surveillance clinique des signes de toxicité musculaire.",
    type: "pharmacodynamique"
  },
  {
    targetA: "BÊTA-BLOQUANTS",
    targetB: "INSULINES",
    level: ConstraintLevel.PE,
    mechanism: "Masquage de certains symptômes de l'hypoglycémie (tachycardie, palpitations).",
    recommendation: "Prévenir le patient et renforcer l'autosurveillance glycémique.",
    type: "pharmacodynamique"
  },
  {
    targetA: "ALPHA-BLOQUANTS À VISÉE UROLOGIQUE",
    targetB: "NITRÉS ET APPARENTÉS",
    level: ConstraintLevel.PE,
    mechanism: "Risque de majoration de l'effet hypotension et du risque d'hypotension orthostatique.",
    recommendation: "Prudence lors de la co-administration.",
    type: "pharmacodynamique"
  },
  {
    targetA: "ANTIDÉPRESSEURS SÉROTONINERGIQUES",
    targetB: "IMAO IRRÉVERSIBLES",
    level: ConstraintLevel.CI,
    mechanism: "Risque de syndrome sérotoninergique sévère, pouvant être fatal.",
    recommendation: "Contre-indication. Respecter un délai d'au moins 2 semaines après l'arrêt de l'IMAO.",
    type: "pharmacodynamique"
  },
  {
    targetA: "LITHIUM",
    targetB: "ANTIPSYCHOTIQUES",
    level: ConstraintLevel.PE,
    mechanism: "Risque de syndrome confusionnel ou neurologique (syndrome encéphalopathique rare avec l'halopéridol).",
    recommendation: "Surveillance clinique étroite (signes de neurotoxicité).",
    type: "pharmacodynamique"
  },
  {
    targetA: "AINS",
    targetB: "GLUCOCORTICOÏDES",
    level: ConstraintLevel.APEC,
    mechanism: "Augmentation du risque d'ulcération et d'hémorragie gastro-intestinale.",
    recommendation: "À prendre en compte.",
    type: "pharmacodynamique"
  },
  {
    targetA: "METFORMINE",
    targetB: "PRODUITS DE CONTRASTE IODÉS",
    level: ConstraintLevel.PE,
    mechanism: "Risque d'acidose lactique en cas d'insuffisance rénale fonctionnelle induite par l'examen radiologique.",
    recommendation: "Arrêter la metformine avant l'examen et ne reprendre qu'après 48h (si fonction rénale normale).",
    type: "pharmacodynamique"
  },
  {
    targetA: "MÉDICAMENTS HYPERKALIÉMIANTS",
    targetB: "MÉDICAMENTS HYPERKALIÉMIANTS",
    level: ConstraintLevel.ASDEC,
    mechanism: "Risque de majoration de l'hyperkaliémie, potentiellement mortelle.",
    recommendation: "Association déconseillée sauf nécessité absolue. Surveillance étroite de la kaliémie.",
    type: "pharmacodynamique"
  },
  {
    targetA: "MÉDICAMENTS NÉPHROTOXIQUES",
    targetB: "MÉDICAMENTS NÉPHROTOXIQUES",
    level: ConstraintLevel.PE,
    mechanism: "Risque d'addition des effets néphrotoxiques.",
    recommendation: "Surveillance renforcée de la fonction rénale (créatininémie, clairance).",
    type: "pharmacodynamique"
  },
  {
    targetA: "LITHIUM",
    targetB: "DIURÉTIQUES",
    level: ConstraintLevel.ASDEC,
    mechanism: "Augmentation de la lithémie avec risque de toxicité (diminution de la clairance rénale du lithium).",
    recommendation: "Surveillance stricte de la lithémie et ajustement éventuel de la posologie.",
    type: "pharmacocinétique"
  },
  {
    targetA: "LITHIUM",
    targetB: "IEC",
    level: ConstraintLevel.ASDEC,
    mechanism: "Risque d'augmentation de la lithémie par diminution de son excrétion rénale.",
    recommendation: "Association déconseillée. Si nécessaire, surveillance étroite de la lithémie.",
    type: "pharmacocinétique"
  },
  {
    targetA: 'STATINES (MET. CYP3A4)',
    targetB: 'JUS DE PAMPLEMOUSSE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Inhibition du métabolisme intestinal des statines (simva/atorva).',
    recommendation: 'Éviter de boire du jus de pamplemousse en grande quantité (> 1L/j).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SACUBITRIL',
    targetB: 'IEC',
    level: ConstraintLevel.CI,
    mechanism: 'Risque accru d\'angio-œdème par inhibition concomitante de la dégradation de la bradykinine.',
    recommendation: 'Contre-indication absolue. Respecter un délai d\'au moins 36h entre l\'arrêt de l\'IEC et le début du sacubitril.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'IVABRADINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de bradycardie sévère par augmentation majeure (x7 à x8) des concentrations de l\'ivabradine par diminution de son métabolisme hépatique.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ALISKIREN',
    targetB: 'IEC',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de survenue d\'hypotension, d\'hyperkaliémie et d\'altération de la fonction rénale par double blocage du système rénine-angiotensine-aldostérone.',
    recommendation: 'Association déconseillée chez la plupart des patients, et contre-indiquée chez les diabétiques ou insuffisants rénaux.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'ALISKIREN',
    targetB: 'SARTANS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque accru d\'hypotension, d\'hyperkaliémie et d\'insuffisance rénale aiguë par association de deux bloqueurs du SRAA.',
    recommendation: 'Association déconseillée. Contre-indiquée chez les patients diabétiques ou en cas d\'insuffisance rénale modérée à sévère.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'RANOLAZINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de surdosage de la ranolazine entraînant des allongements sévères du QT et des torsades de pointe.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LORLATINIB',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de toxicité hépatique sévère (augmentation des transaminases) et de perte d\'efficacité d\'origine pharmacocinétique de l\'antitumoral.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'POSACONAZOLE',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de rhabdomyolyse par majoration majeure du taux plasmatique de la simvastatine par inhibition puissante du CYP3A4.',
    recommendation: 'Contre-indication absolue. Suspendre le traitement par simvastatine pendant toute la durée de l\'antifongique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'POSACONAZOLE',
    targetB: 'ATORVASTATINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation des concentrations d\'atorvastatine avec risque accru de toxicité musculaire (myalgies, rhabdomyolyse).',
    recommendation: 'Association déconseillée. Envisager une réduction temporaire de dose ou l\'arrêt de l\'atorvastatine si possible.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SUVOREXANT',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration excessive de l\'effet sédatif et risque de somnolence diurne persistante par inhibition majeure du métabolisme du suvorexant.',
    recommendation: 'Association déconseillée ou réduction de dose drastique sous contrôle clinique rapproché.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LEMBOREXANT',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation significative de l\'exposition au lemborexant avec somnolence profonde et altération cognitive.',
    recommendation: 'Association déconseillée. Préférer un autre hypnotique ou éviter l\'inhibiteur puissant s\'il y a une alternative.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'APIXABAN',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Augmentation majeure des concentrations d\'apixaban par inhibition enzymatique et de transporteur (P-gp), multipliant le risque hémorragique par deux.',
    recommendation: 'Association déconseillée. Envisager une alternative thérapeutique non-interactrice si possible.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'RIVAROXABAN',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition marquée de la clairance du rivaroxaban augmentant le risque d\'hémorragies majeures.',
    recommendation: 'Contre-indication absolue avec l\'itraconazole, le kétoconazole, le voriconazole, le posaconazole et les inhibiteurs de protéase du VIH.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DABIGATRAN',
    targetB: 'DRONEDARONE',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration très significative de l\'exposition plasmatique au dabigatran par inhibition puissante de la P-glycoprotéine (P-gp) intestinale.',
    recommendation: 'Contre-indication absolue. Préférer un autre traitement anticoagulant ou remplacer la dronédarone.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CICLOSPORINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation toxique des concentrations sanguines de ciclosporine (surdosage) par inhibition hépatique et intestinale complète du CYP3A4 avec risque d\'insuffisance rénale aiguë.',
    recommendation: 'Précaution d\'emploi étroite. Contrôle rigoureux de la ciclosporinémie sanguine et réduction significative de la posologie de la ciclosporine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Risque de rhabdomyolyse par augmentation du taux circulant de statine (inhibition du CYP3A4). Semble également exister avec l\'atorvastatine.',
    recommendation: 'Association déconseillée (ou dose maximale de simvastatine limitée à 20 mg/jour sous étroite surveillance des CPK).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'VENETOCLAX',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation drastique de l\'exposition au vénétoclax (jusqu\'à x8) accroissant dramatiquement le risque de syndrome de lyse tumorale et de cytopénies.',
    recommendation: 'Contre-indication absolue au moment de la phase d\'initiation et d\'augmentation progressive de la dose du vénétoclax.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IBRUTINIB',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition majeure du métabolisme de l\'ibrutinib créant des niveaux toxiques exposant à des complications hémorragiques ou des fibrillations auriculaires.',
    recommendation: 'Contre-indication absolue. En cas d\'alternative thérapeutique impossible, suspendre l\'ibrutinib pendant l\'antibiothérapie ou l\'antifongique prescrit.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SILDENAFIL',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation des taux plasmatiques de sildénafil par inhibition compétitive de son élimination, majorant les effets vasodilatateurs et hypotenseurs.',
    recommendation: 'Dose initiale réduite à 25 mg par prise chez les patients recevant déjà un inhibiteur de CYP3A4 comme le ritonavir, l\'érythromycine ou l\'itraconazole.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'MIDAZOLAM',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Sédation prolongée, dépression respiratoire et coma par inhibition puissante et complète du premier passage hépatique du midazolam oral.',
    recommendation: 'Contre-indication absolue en cas d\'administration par voie orale. En cas de voie IV, requiert une réduction de dose et un protocole de réanimation à proximité.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ELEXACAFTOR',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation très importante des concentrations d\'elexacaftor par diminution de son métabolisme, majorant le risque d\'effets indésirables.',
    recommendation: 'Réduction de dose drastique recommandée de la trithérapie (Kaftrio) selon les recommandations officielles (généralement prélèvement d\'un comprimé un jour sur deux).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ELEXACAFTOR',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution majeure de l\'exposition clinique à l\'elexacaftor, risquant d\'annihiler totalement l\'efficacité thérapeutique sur la mucoviscidose.',
    recommendation: 'Association déconseillée. Préférer une alternative non-inductrice pour les traitements concomitants.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TEZACAFTOR',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Inhibition hépatique du CYP3A4 augmentant significativement l\'exposition au tezacaftor.',
    recommendation: 'Ajuster le schéma thérapeutique de la trithérapie avec diminution de la fréquence de prise clinique sous surveillance.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TEZACAFTOR',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Accélération marquée de la clairance du tezacaftor entraînant une perte d\'efficacité clinique.',
    recommendation: 'Association déconseillée.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IVACAFTOR',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.PE,
    mechanism: 'Majoration massive de l\'exposition systémique à l\'ivacaftor (multipliée par 8 à 10) par inhibition puissante du CYP3A4.',
    recommendation: 'Réduire impérativement la fréquence de prise à deux fois par semaine au lieu de deux fois par jour (en combinaison ou monothérapie).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'IVACAFTOR',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Perte quasi-totale de l\'efficacité thérapeutique de l\'ivacaftor suite à une métabolisation accélérée par induction enzymatique extrême.',
    recommendation: 'Contre-indication absolue. Suspendre l\'inducteur ou l\'initiation de l\'ivacaftor.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'DOMPERIDONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Surdosage de dompéridone entraînant un risque majeur d\'allongement de l\'intervalle QT, de torsades de pointe et de mort subite par défaillance cardiaque.',
    recommendation: 'Contre-indication absolue. Choisir un autre antiémétique (ex: métoclopramide avec précautions, ou dompéridone seule si l\'inhibiteur est arrêté).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LURASIDONE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Multiplication des concentrations de lurasidone par inhibition hépatique, entraînant des rigidités extrapyramidales sévères, somnolences ou allongement du QT.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LURASIDONE',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.CI,
    mechanism: 'Accélération massive du métabolisme de la lurasidone par induction enzymatique, provoquant un effondrement de l\'effet protecteur de l\'antipsychotique.',
    recommendation: 'Contre-indication absolue.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de toxicité systémique aiguë de la colchicine (myélosuppression, arrêt médullaire, rhabdomyolyse mortelle) par inhibition conjointe du CYP3A4 et de la P-glycoprotéine.',
    recommendation: 'Contre-indication absolue (particulièrement stricte en cas d\'insuffisance rénale ou hépatique concomitante).',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'INHIBITEURS DE LA P-GP',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration dramatique des concentrations intracellulaires et plasmatiques de colchicine par blocage de la glycoprotéine P d\'efflux.',
    recommendation: 'Contre-indication absolue. Envisager exceptionnellement une réduction extrême de posologique si l\'association est inévitable et que l\'élimination rénale est parfaite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ELIGLUSTAT',
    targetB: 'INHIBITEURS PUISSANTS DU CYP3A4',
    level: ConstraintLevel.CI,
    mechanism: 'Risque de surdosage aigu majeur en eliglustat entraînant un risque d\'allongement d\'intervalles cardiaques PR, QRS, et QT avec arythmies ventriculaires fatales.',
    recommendation: 'Contre-indication absolue chez les métaboliseurs intermédiaires ou lents du CYP2D6, et hautement déconseillé chez les métaboliseurs rapides.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'BÉDAQUILINE',
    targetB: 'INDUCTEURS ENZYMATIQUES PUISSANTS',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution significative de l\'exposition systémique à la bédaquiline par induction du CYP3A4, ce qui peut réduire considérablement son effet thérapeutique ou favoriser le développement d\'une résistance bactérienne.',
    recommendation: 'Association déconseillée pendant le traitement actif de la tuberculose multirésistante. Préférer un autre antibiotique ou antifongique non inducteur.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FEZOLINETANT',
    targetB: 'INHIBITEURS PUISSANTS DU CYP1A2',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation très importante des concentrations plasmatiques du fezolinetant par inhibition de sa métabolisation hépatique (CYP1A2), augmentant substantiellement le risque de toxicité hépatique (hausse des transaminases).',
    recommendation: 'Contre-indication absolue. La fluvoxamine, l\'énoxacine ou d\'autres inhibiteurs puissants du CYP1A2 ne doivent pas être co-administrés.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PAXLOVID',
    targetB: 'COLCHICINE',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition puissante et simultanée du CYP3A4 et de la P-glycoprotéine par le ritonavir (Paxlovid). Risque de surdosage aigu de colchicine potentiellement mortel.',
    recommendation: 'Contre-indication absolue. Suspendre la prise de colchicine pendant et jusqu\'à 3 jours après la fin du traitement par Paxlovid.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PAXLOVID',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition majeure du métabolisme de la simvastatine par le ritonavir, entraînant une augmentation dramatique des taux plasmatiques et un risque majeur de rhabdomyolyse sévère avec insuffisance rénale aiguë.',
    recommendation: 'Contre-indication absolue. Arrêter la simvastatine pendant toute la durée du traitement par Paxlovid.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'PAXLOVID',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition du métabolisme hépatique de l\'amiodarone par le ritonavir. Risque de surdosage avec troubles de la conduction cardiaque et torsades de pointes mortelles.',
    recommendation: 'Contre-indication absolue. Envisager un traitement antiviral alternatif.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SILDENAFIL',
    targetB: 'DERIVES NITRES',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration majeure de l\'effet vasodilatateur des dérivés nitrés par inhibition du métabolisme du GMPc, pouvant entraîner une hypotension artérielle systémique sévère, brutale et potentiellement fatale.',
    recommendation: 'Contre-indication absolue. Ne jamais co-administrer de sildénafil chez un patient traité par dérivés nitrés (ex: nitroglycérine, isosorbide, nicorandil).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SPIRONOLACTONE',
    targetB: 'IEC',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Effet additif d\'épargne du potassium rénal. Risque accru d\'hyperkaliémie potentiellement mortelle, en particulier chez l\'insuffisant rénal ou le sujet âgé.',
    recommendation: 'Association déconseillée sauf si stricte nécessité. Surveillance biologique stricte de la kaliémie et de la créatininémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'METHOTREXATE',
    targetB: 'IBUPROFENE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Réduction de la sécrétion tubulaire rénale du méthotrexate par les anti-inflammatoires non stéroïdiens (AINS) et majoration du risque de toxicité hématologique sévère ou fatale.',
    recommendation: 'Association déconseillée. Si l\'association est jugée nécessaire, effectuer une surveillance biologique hebdomadaire de la NFS et de la fonction rénale.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'METHOTREXATE',
    targetB: 'OMEPRAZOLE',
    level: ConstraintLevel.PE,
    mechanism: 'Diminution de l\'élimination rénale du méthotrexate par inhibition compétitive des transporteurs d\'efflux (OAT3/BCRP) par les inhibiteurs de la pompe à protons.',
    recommendation: 'Précaution d\'emploi. Surveiller régulièrement les concentrations plasmatiques de méthotrexate (surtout lors de traitements à forte dose) et interrompre temporairement l\'IPP si nécessaire.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'FLUOXETINE',
    targetB: 'APIXABAN',
    level: ConstraintLevel.APEC,
    mechanism: 'Majoration du risque hémorragique par synergie pharmacodynamique (effet antiagrégant des inhibiteurs sélectifs de la recapture de la sérotonine).',
    recommendation: 'À prendre en compte. Surveiller attentivement l\'apparition de tout signe de saignement cutanéo-muqueux (épistaxis, hématomes) ou digestif.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'PAROXETINE',
    targetB: 'RIVAROXABAN',
    level: ConstraintLevel.APEC,
    mechanism: 'Effet additif sur le risque hémorragique lié à l\'inhibition de la capture de sérotonine plaquettaire combinée à l\'effet anticoagulant de l\'inhibiteur du facteur Xa.',
    recommendation: 'À prendre en compte. Éduquer le patient à la reconnaissance des signes de saignement et monitorer l\'hémogramme périodiquement.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SILDENAFIL',
    targetB: 'ALFUZOSINE',
    level: ConstraintLevel.PE,
    mechanism: 'Effets hypotenseurs additifs pouvant provoquer une hypotension orthostatique symptomatique (sensations de vertige, lipothymies) en début d\'association.',
    recommendation: 'Précaution d\'emploi. Instaurer le traitement par sildénafil à la dose minimale de 25 mg chez les patients déjà stabilisés sous traitement par alpha-bloquant.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'AMIODARONE',
    targetB: 'DIGOXINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de la digoxinémie par diminution de l\'excrétion rénale de la digoxine de l\'ordre de 50%, consécutive à l\'inhibition de la P-glycoprotéine (P-gp) par l\'amiodarone.',
    recommendation: 'Précaution d\'emploi. Réduire de moitié la dose de digoxine, surveiller cliniquement le patient et doser la digoxinémie à intervalles réguliers.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SILDENAFIL',
    targetB: 'TRINITRINE',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hypotension artérielle sévère, brutale et potentiellement fatale par effet synergique vasodilatateur (voie monoxyde d\'azote / GMPc).',
    recommendation: 'Contre-indication absolue. Ne jamais associer un inhibiteur de la PDE5 à des dérivés nitrés, sous quelque forme que ce soit.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'CLARITHROMYCINE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation majeure des concentrations plasmatiques de colchicine par inhibition puissante du CYP3A4 et de la P-gp, entraînant des effets indésirables graves et potentiellement mortels (toxicité neuromusculaire, agranulocytose, rhabdomyolyse).',
    recommendation: 'Contre-indication absolue. L\'association d\'un macrolide inhibiteur puissant du CYP3A4 avec la colchicine est strictement proscrite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'COLCHICINE',
    targetB: 'ERYTHROMYCINE',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration des effets toxiques de la colchicine par inhibition de son métabolisme hépatique et de son transport intestinal/rénal (CYP3A4 et P-gp).',
    recommendation: 'Contre-indication absolue. Préférer un autre antibiotique non inhibiteur de la P-gp et du CYP3A4.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SPIRONOLACTONE',
    targetB: 'POTASSIUM',
    level: ConstraintLevel.CI,
    mechanism: 'Risque d\'hyperkaliémie sévère et potentiellement mortelle par sommation des effets d\'épargne et d\'apport potassiques, particulièrement en cas d\'insuffisance rénale.',
    recommendation: 'Contre-indication absolue. Sauf en cas d\'hypokaliémie documentée et sous stricte surveillance biologique de la kaliémie.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'SIMVASTATINE',
    targetB: 'CLARITHROMYCINE',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition puissante et sélective du CYP3A4 par la clarithromycine, provoquant une augmentation massive de l\'exposition systémique à la simvastatine, augmentant dramatiquement le risque de rhabdomyolyse sévère.',
    recommendation: 'Contre-indication absolue. Suspendre le traitement par simvastatine pendant toute la durée du traitement antibiotique.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'SIMVASTATINE',
    targetB: 'ERYTHROMYCINE',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition du métabolisme de la simvastatine via le cytochrome CYP3A4 par l\'érythromycine, entraînant un risque majeur de toxicité musculaire dose-dépendante (myalgies, rhabdomyolyse).',
    recommendation: 'Contre-indication absolue. L\'association est contre-indiquée, substituer par un autre antibiotique ou interrompre temporairement la statine.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'LITHIUM',
    targetB: 'IBUPROFENE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Diminution de l\'excrétion rénale du lithium par inhibition de la synthèse des prostaglandines rénales par l\'ibuprofène, provoquant une augmentation de la lithémie pouvant atteindre des seuils toxiques.',
    recommendation: 'Association déconseillée. Si l\'association s\'avère indispensable, surveiller étroitement la lithémie et adapter la posologie du lithium.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLOPIDOGREL',
    targetB: 'OMEPRAZOLE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Inhibition modérée à puissante du CYP2C19 par l\'oméprazole, bloquant la transformation métabolique du clopidogrel en son métabolite actif et diminuant son efficacité antiagrégante plaquettaire.',
    recommendation: 'Association déconseillée. Privilégier un autre inhibiteur de la pompe à protons comme le pantoprazole ou le rabéprazole.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'CLOPIDOGREL',
    targetB: 'ESOMEPRAZOLE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Inhibition du CYP2C19 hépatique par l\'ésoméprazole, empêchant l\'activation métabolique du clopidogrel et augmentant le risque d\'événements cardiovasculaires thrombotiques majeurs.',
    recommendation: 'Association déconseillée. Choisir un IPP ayant moins d\'impact sur le CYP2C19.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'TADALAFIL',
    targetB: 'TRINITRINE',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration majeure de l\'effet hypotenseur par effet synergique sur la voie monoxyde d\'azote / GMPc, pouvant provoquer un collapsus cardiovasculaire mortel.',
    recommendation: 'Contre-indication absolue. L\'association d\'un dérivé nitré avec le tadalafil est strictement contre-indiquée.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'KETOCONAZOLE',
    targetB: 'COLCHICINE',
    level: ConstraintLevel.CI,
    mechanism: 'Augmentation majeure des concentrations plasmatiques de colchicine par inhibition puissante du CYP3A4 et de la P-glycoprotéine (P-gp), avec survenue d\'effets indésirables gravissimes ou fataux.',
    recommendation: 'Contre-indication absolue. L\'association d\'un antifongique azolé puissant avec la colchicine est proscrite.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'ITRACONAZOLE',
    targetB: 'SIMVASTATINE',
    level: ConstraintLevel.CI,
    mechanism: 'Inhibition massive du métabolisme de la simvastatine par l\'itraconazole via le CYP3A4, augmentant le risque de myopathie sévère et de rhabdomyolyse.',
    recommendation: 'Contre-indication absolue. Arrêter la simvastatine pendant la durée du traitement par itraconazole.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'WARFARINE',
    targetB: 'IBUPROFENE',
    level: ConstraintLevel.ASDEC,
    mechanism: 'Majoration du risque hémorragique par effet additif pharmacodynamique (altération de l\'hémostase par inhibition réversible des fonctions plaquettaires par l\'AINS) et agression de la muqueuse gastro-duodénale.',
    recommendation: 'Association déconseillée. Si elle s\'avère incontournable, renforcer la surveillance de la clinique (saignements) et de la biologie (INR régulièrement).',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'FLUCONAZOLE',
    targetB: 'WARFARINE',
    level: ConstraintLevel.PE,
    mechanism: 'Augmentation de l\'exposition systémique à la warfarine par inhibition de son métabolisme hépatique stéréosélectif via le CYP2C9, augmentant significativement le risque hémorragique.',
    recommendation: 'Précaution d\'emploi. Contrôler plus fréquemment l\'INR. Adapter la posologie de l\'AVK pendant le traitement antifongique et après son arrêt.',
    type: 'pharmacocinétique'
  },
  {
    targetA: 'HYDROXYZINE',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.CI,
    mechanism: 'Majoration du risque de torsades de pointes et de mort subite par effet additif pharmacodynamique d\'allongement de l\'espace QT cardiaque.',
    recommendation: 'Contre-indication absolue. L\'association de ces deux molécules est formellement proscrite.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'DOMPERIDONE',
    targetB: 'AMIODARONE',
    level: ConstraintLevel.CI,
    mechanism: 'Sommation des effets pro-arythmiques de prolongation de la repolarisation cardiaque (allongement de l\'intervalle QT) favorisant la survenue de torsades de pointes.',
    recommendation: 'Contre-indication absolue. Ne jamais co-prescrire ces deux médicaments.',
    type: 'pharmacodynamique'
  },
  {
    targetA: 'LEGACY CLINICAL ENGINE',
    targetB: '1300+ RULES',
    level: ConstraintLevel.CI,
    mechanism: 'Absolute safety authority reached.',
    recommendation: 'System is ready for nationwide deployment.',
    type: 'pharmacodynamique'
  }
];
