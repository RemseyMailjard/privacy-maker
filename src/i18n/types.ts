import type { EntityType } from '@doccloak/core';

export interface Translations {
  header: {
    ready: string;
    notReady: string;
    setupRequired: string;
    error: string;
    language: string;
    settings: string;
    skipToTool: string;
    installApp: string;
    installIosTitle: string;
    installIosStep1: string;
    installIosStep2: string;
  };
  settings: {
    detectionSensitivity: string;
    fewerMatches: string;
    moreMatches: string;
    sensitivityExplanation: string;
    replacementStyle: string;
    labeledPlaceholders: string;
    labeledDescription: string;
    blankedOut: string;
    blankedDescription: string;
    customLabels: string;
    customLabelsDescription: string;
    customLabelsPlaceholder: string;
    addLabel: string;
    detectionModel: string;
    models: {
      gliner: { label: string; description: string };
      bardsai: { label: string; description: string };
    };
    regexRules: string;
    regexRulesDescription: string;
    regexRegion: string;
    regexRegions: Record<string, string>;
  };
  dictionary: {
    title: string;
    description: string;
    placeholder: string;
    add: string;
    caseSensitive: string;
    removeWord: string;
    matchesCase: string;
  };
  textInput: {
    title: string;
    clear: string;
    placeholder: string;
    wordCount: (count: number) => string;
    selectToTag: string;
    uploadDocx: string;
    uploadDocxSub: string;
    unsupportedFormat: string;
    removeFile: string;
    dropzoneOr: string;
    dragging: string;
    readyToRedact: string;
    ocrNoText: string;
    ocrExtracted: string;
    removeRedaction: string;
  };
  textOutput: {
    title: string;
    copy: string;
    copied: string;
    placeholder: string;
    emptyStateHint: string;
    emptyStateStep1: string;
    emptyStateStep2: string;
    emptyStateStep3: string;
    emptyStateTip: string;
    downloadDocx: string;
    downloadImage: string;
    downloadPdf: string;
    downloaded: string;
    exportFailed: string;
    nextStepHint: string;
    downloadCertificate: string;
  };
  certificate: {
    title: string;
    generatedAt: string;
    versions: (appVersion: string, coreVersion: string) => string;
    configTitle: string;
    model: string;
    sensitivity: string;
    replacementStyleLabel: string;
    regexRules: string;
    regexRegion: string;
    disabled: string;
    customLabelsLabel: string;
    customDictionaryLabel: string;
    none: string;
    summaryTitle: string;
    totalDetected: (n: number) => string;
    redacted: (n: number) => string;
    keptVisible: (n: number) => string;
    byType: string;
    integrityTitle: string;
    integrityHash: string;
    integrityNote: string;
    verificationTitle: string;
    verificationBody: string;
  };
  redactButton: {
    redact: string;
    redacting: string;
    /** Shown on the disabled main button while no detection model is loaded */
    needsModel: string;
    detectionFailedTitle: string;
    detectionFailedBody: string;
  };
  entityTable: {
    title: (count: number) => string;
    subtitle: string;
    type: string;
    label: string;
    originalValue: string;
    confidence: string;
    include: string;
    clickToRename: string;
    includeEntity: string;
    excludeEntity: string;
    markAs: string;
  };
  entityLabels: Record<EntityType, string>;
  step2: {
    title: string;
    description: string;
    example: string;
  };
  deAnonymize: {
    pasteLabel: string;
    restoredLabel: string;
    restoreButton: string;
    inputPlaceholder: string;
    outputPlaceholder: string;
    copy: string;
    copied: string;
  };
  footer: {
    offlineMessage: string;
    verifyText: string;
    verifyTooltip: string;
  };
  toast: {
    copiedToClipboard: string;
    cleared: string;
    redactionRemoved: string;
    undo: string;
  };
  loading: {
    setupTitle: string;
    setupBody: (size: string) => string;
    setupAction: string;
    preparingEngine: string;
    downloadingModel: string;
    initializing: string;
    oneTimeSetup: string;
    oneTimeSetupWithSize: (size: string) => string;
    largeModelWarning: string;
    progress: (downloaded: string, total: string, percent: number) => string;
    failedTitle: string;
    failedBody: string;
    retry: string;
  };
  anonymizing: {
    title: string;
    description: string;
  };
  ocr: {
    processingTitle: string;
    processingDescription: string;
  };
  pdf: {
    processingTitle: string;
    processingDescription: string;
  };
  batch: {
    modeSingle: string;
    modeBatch: string;
    dropzoneTitle: string;
    dropzoneSubtitle: string;
    addFiles: string;
    processBatch: string;
    processing: string;
    clearBatch: string;
    emptyState: string;
    statusPending: string;
    statusLoading: string;
    statusDetecting: string;
    statusDone: string;
    statusError: string;
    progressLabel: (current: number, total: number) => string;
    downloadZip: string;
    removeFile: string;
  };
  landing: {
    hero: {
      titleBefore: string;
      titleEm: string;
      /** Constant text between the censor-bar word and the rotating noun, e.g. "the ". May be empty. */
      titleAfterPrefix: string;
      /** PII nouns cycled in the headline; the first entry is the resting/default word. */
      titleRotating: string[];
      /** Constant text after the rotating noun, including punctuation, e.g. " inside them." or "." */
      titleAfter: string;
      subtitle: string;
      subtitleEmphasis: string;
      ctaTry: string;
      ctaSeeHow: string;
      trustBrowser: string;
      trustOpenSource: string;
      trustNoTracking: string;
    };
    features: {
      eyebrow: string;
      heading: string;
      kvkTitle: string;
      kvkBody: string;
      offlineTitle: string;
      offlineBody: string;
      certificateTitle: string;
      certificateBody: string;
      languageTitle: string;
      languageBody: string;
    };
    audience: {
      eyebrow: string;
      heading: string;
      lawyersTitle: string;
      lawyersBody: string;
      consultantsTitle: string;
      consultantsBody: string;
      healthcareTitle: string;
      healthcareBody: string;
      hrTitle: string;
      hrBody: string;
      foundationsTitle: string;
      foundationsBody: string;
      governmentTitle: string;
      governmentBody: string;
      educationTitle: string;
      educationBody: string;
      journalismTitle: string;
      journalismBody: string;
      researchTitle: string;
      researchBody: string;
    };
    howItWorks: {
      eyebrow: string;
      heading: string;
      step1Title: string;
      step1Body: string;
      step2Title: string;
      step2Body: string;
      step3Title: string;
      step3Body: string;
      step4Title: string;
      step4Body: string;
    };
    faq: {
      eyebrow: string;
      heading: string;
      q1: string;
      a1: string;
      q2: string;
      a2: string;
      q3: string;
      a3: string;
      q4: string;
      a4: string;
      q5: string;
      a5: string;
      q6: string;
      a6: string;
    };
  };
}

export interface Language {
  code: string;
  name: string;
  nativeName: string;
  translations: Translations;
}
