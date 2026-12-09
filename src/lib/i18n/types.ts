export interface Messages {
  appName: string;
  tagline: string;
  taglinePrefix: string;
  taglineHighlight: string;
  nav: {
    home: string;
    generator: string;
    drafts: string;
    account: string;
    plan: string;
    login: string;
    signup: string;
    logout: string;
  };
  landing: {
    // Hero
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    heroBenefitsSpeed: string;
    heroBenefitsSpeedLabel: string;
    heroBenefitsSeo: string;
    heroBenefitsSeoLabel: string;
    heroBenefitsLangs: string;
    heroBenefitsLangsLabel: string;

    // How it works (3 steps)
    howItWorksEyebrow: string;
    howItWorksTitle: string;
    howItWorksDescription: string;
    howItWorksStep1Title: string;
    howItWorksStep1Description: string;
    howItWorksStep2Title: string;
    howItWorksStep2Description: string;
    howItWorksStep3Title: string;
    howItWorksStep3Description: string;

    // Visual demo (Photo → AI → Publication)
    visualDemoEyebrow: string;
    visualDemoTitle: string;
    visualDemoDescription: string;
    visualDemoStep1Title: string;
    visualDemoStep1Description: string;
    visualDemoStep2Title: string;
    visualDemoStep2Description: string;
    visualDemoStep3Title: string;
    visualDemoStep3Description: string;

    // Languages
    languagesEyebrow: string;
    languagesTitle: string;
    languagesDescription: string;

    // AI Cover Designer (Próximamente)
    coverDesignerEyebrow: string;
    coverDesignerBadge: string;
    coverDesignerTitle: string;
    coverDesignerDescription: string;
    coverDesignerFeature1: string;
    coverDesignerFeature2: string;
    coverDesignerFeature3: string;
    coverDesignerStyleMinimal: string;
    coverDesignerStyleMarketplace: string;
    coverDesignerStylePremium: string;
  };
  topBar: {
    /**
     * "{lang}" is the display name of the browser-detected
     * locale in the user's current language.
     */
    message: string;
    /** "{lang}" is the display name of the target locale. */
    cta: string;
    /** Accessible label for the close button. */
    close: string;
  };
  home: {
    eyebrow: string;
    subEyebrow: string;
    secondaryCta: string;
    statListings: string;
    statListingsValue: string;
    statLanguages: string;
    statLanguagesValue: string;
    statTime: string;
    statTimeValue: string;
    featureAnalysisTitle: string;
    featureAnalysisDescription: string;
    featureGenerateTitle: string;
    featureGenerateDescription: string;
    featureTranslateTitle: string;
    featureTranslateDescription: string;
    workflowEyebrow: string;
    workflowTitle: string;
    workflowDescription: string;
    step1Title: string;
    step1Description: string;
    step2Title: string;
    step2Description: string;
    step3Title: string;
    step3Description: string;
    promiseEyebrow: string;
    promiseTitle: string;
    promiseDescription: string;
    promiseHonest: string;
    promiseVisual: string;
    promiseFast: string;
    ctaTitle: string;
    ctaDescription: string;
    storyEyebrow: string;
    storyTitle: string;
    storyDescription: string;
    storyStep1: string;
    storyStep2: string;
    storyStep3: string;
    storyStep4: string;
    storyStep5: string;
    storyStep6: string;
    storyStep7: string;
    storyStep8: string;
    categoriesEyebrow: string;
    categoriesTitle: string;
    categoriesDescription: string;
    categoryTech: string;
    categoryTechDesc: string;
    categoryFashion: string;
    categoryFashionDesc: string;
    categoryWearable: string;
    categoryWearableDesc: string;
    categoryLifestyle: string;
    categoryLifestyleDesc: string;
    categoryBooks: string;
    categoryBooksDesc: string;
    categoryCollectibles: string;
    categoryCollectiblesDesc: string;
    compareEyebrow: string;
    compareTitle: string;
    compareDescription: string;
    compareBefore: string;
    compareBefore1: string;
    compareBefore2: string;
    compareBefore3: string;
    compareBefore4: string;
    compareAfter: string;
    compareAfter1: string;
    compareAfter2: string;
    compareAfter3: string;
    compareAfter4: string;
    advantagesEyebrow: string;
    advantagesTitle: string;
    advantage1Title: string;
    advantage1Description: string;
    advantage2Title: string;
    advantage2Description: string;
    advantage3Title: string;
    advantage3Description: string;
    advantage4Title: string;
    advantage4Description: string;
    finalCtaEyebrow: string;
    finalCtaTitle: string;
    finalCtaDescription: string;
  };
  empty: {
    title: string;
    description: string;
    back: string;
  };
  drafts: {
    title: string;
    description: string;
    emptyTitle: string;
    emptyDescription: string;
    newDraft: string;
  };
  draftDetail: {
    eyebrow: string;
    notFoundTitle: string;
    notFoundDescription: string;
  };
  account: {
    title: string;
    description: string;
    profileSectionTitle: string;
    profileSectionDescription: string;
    planSectionTitle: string;
    planSectionDescription: string;
    sessionSectionTitle: string;
    sessionSectionDescription: string;
    profileName: string;
    profileEmail: string;
    profileMember: string;
    profileAnonymous: string;
    planCurrent: string;
    planCurrentFree: string;
    planManage: string;
    planUpgrade: string;
    sessionSignOut: string;
    sessionAnonymousNote: string;
  };
  plan: {
    title: string;
    description: string;
    monthlyLabel: string;
    yearlyLabel: string;
    yearlySave: string;
    freeName: string;
    freeTagline: string;
    freePrice: string;
    freeCta: string;
    proName: string;
    proTagline: string;
    proPrice: string;
    proPriceYearly: string;
    proCta: string;
    proRecommended: string;
    featureTitle: string;
    compareTitle: string;
    free: {
      generations: string;
      languages: string;
      drafts: string;
      history: string;
    };
    pro: {
      generations: string;
      languages: string;
      drafts: string;
      history: string;
      priority: string;
      batch: string;
    };
  };
  auth: {
    loginTitle: string;
    loginDescription: string;
    signupTitle: string;
    signupDescription: string;
    emailLabel: string;
    emailHint: string;
    passwordLabel: string;
    passwordHint: string;
    submitLogin: string;
    submitSignup: string;
    submitPending: string;
    continueWithGoogle: string;
    continueWithEmail: string;
    continueWithMagic: string;
    or: string;
    noAccount: string;
    haveAccount: string;
    legalNotice: string;
    comingSoon: string;
    comingSoonDescription: string;
  };
  language: {
    label: string;
    switch: string;
  };
  footer: {
    copyright: string;
    tagline: string;
  };
  common: {
    save: string;
    cancel: string;
    delete: string;
    copy: string;
    copied: string;
    retry: string;
    close: string;
    loading: string;
    error: string;
    optional: string;
    back: string;
    next: string;
    seeAll: string;
  };
  generator: {
    // Page-level
    pageEyebrow: string;
    pageDescription: string;
    clearAll: string;
    confirmClear: string;
    newProduct: string;
    confirmNewProduct: string;
    newProductIrreversible: string;
    restoreLegacyDraft: string;

    // Sections
    imagesEyebrow: string;
    imagesTitle: string;
    imagesDescription: string;
    formEyebrow: string;
    formTitle: string;
    formDescription: string;
    detectedEyebrow: string;
    detectedTitle: string;
    detectedDescription: string;
    listingEyebrow: string;
    listingTitle: string;
    listingDescription: string;

    // Upload
    uploadHint: string;
    uploadButton: string;
    uploadCta: string;
    uploadDragDrop: string;
    uploadErrorType: string;
    uploadErrorSize: string;
    uploadErrorEmpty: string;
    uploadErrorCount: string;
    noImages: string;
    remove: string;
    reorder: string;
    maxImagesHint: string;
    imageAlt: string;

    // Form
    formHint: string;
    fieldName: string;
    fieldBrand: string;
    fieldModel: string;
    fieldCategory: string;
    fieldColor: string;
    fieldSize: string;
    fieldCondition: string;
    fieldIncludedItems: string;
    fieldVisibleDefects: string;
    fieldDesiredPrice: string;
    fieldNotes: string;
    conditionDetailLabel: string;
    conditionDetailPlaceholder: string;
    conditionDetailHelper: string;
    inputOrSelect: string;
    inputOrSelectAdd: string;
    suggestionAi: string;
    suggestionEstimated: string;
    conditionNew: string;
    conditionLikeNew: string;
    conditionGood: string;
    conditionFair: string;
    conditionPoor: string;

    // Selectors
    styleTitle: string;
    marketplaceTitle: string;
    languageTitle: string;
    styleStandard: string;
    styleProfessional: string;
    styleFriendly: string;
    marketplaceGeneric: string;
    marketplaceMercari: string;

    // Detect / generate
    analyzeButton: string;
    analyzing: string;
    generateButton: string;
    generating: string;
    regenerateButton: string;

    // Listing output
    listingHint: string;
    titleLabel: string;
    descriptionLabel: string;
    keywordsLabel: string;
    copyTitle: string;
    copyDescription: string;
    copyKeywords: string;
    copyAll: string;
    regenerateTitle: string;
    regenerateDescription: string;
    regenerateKeywords: string;
    regenerating: string;
    copied: string;
    charactersUsed: string;
    keywordsCount: string;
    addItem: string;
    addItemHint: string;

    // Warnings / info
    warningsTitle: string;
    missingInfoTitle: string;
    photosRecommendedTitle: string;
    authenticityWarning: string;
    authenticityTitle: string;
    confidenceLabel: string;
    noAnalysisYet: string;
    noAnalysisDescription: string;
    noListingYet: string;
    noListingDescription: string;

    // Persistence
    saveDraft: string;
    draftSaved: string;

    // Errors
    errorAnalyze: string;
    errorGenerate: string;
    errorRegenerate: string;

    // Templates
    templateLabel: string;
    templateSelectPlaceholder: string;
    templateQuestionsLabel: string;
    templateQuestionsHint: string;
    templateNoQuestions: string;
    templateSelectOption: string;
    templatePreview: string;
    templateApply: string;
    templateCancel: string;
    templateConfirmReplace: string;
    templateConfirmReplaceBody: string;
    templateConfirmYes: string;
    templateConfirmNo: string;
    templateFreeTrialUsed: string;
    templateFreeTrialRemaining: string;
    templateDisabled: string;
    errorAnalyzeServiceUnavailable: string;
    errorAnalyzeRateLimit: string;
    errorAnalyzeUnavailable: string;
  };
  outputLanguage: {
    ja: string;
    en: string;
    "zh-CN": string;
    "zh-TW": string;
    ko: string;
    es: string;
    pt: string;
    vi: string;
  };
}
