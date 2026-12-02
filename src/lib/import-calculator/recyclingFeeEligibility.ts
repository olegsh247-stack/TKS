export type EligibilityFact = "confirmed" | "not_confirmed" | "unknown";

export type EligibilityEvidenceReference = {
  documentType: string;
  reference: string;
};
export type VehicleAcquisitionType = "import" | "federal_auction";

export type PreviousPersonalUseVehicle = {
  acquisitionType: VehicleAcquisitionType;
  tpoDate: string;
  tpoReference: string;
};

export type PersonalUseAlternativeGround =
  | {
      type: "unified_customs_payment";
      customsPaymentMethod: "unified_rates" | "aggregate_payment";
      paymentConfirmed: EligibilityFact;
      releaseAuthority: "russian_customs" | "foreign_customs" | "unknown";
      releaseDate: string | null;
    }
  | { type: "first_auction_purchase" }
  | { type: "repeat_auction_purchase" }
  | { type: "permanent_resettlement_exemption"; exemptionConfirmed: EligibilityFact }
  | { type: "state_program_family_member"; familyStatusConfirmed: EligibilityFact };

export type PersonalUseEligibilityInput = {
  acquisitionType: VehicleAcquisitionType;
  acquisitionDate: string;
  acquisitionEvidence: EligibilityEvidenceReference[];
  tpoDate: string;
  currentTpoReference: string;
  registrationDate: string | null;
  payerIsAcquirer: EligibilityFact;
  payerEvidence: EligibilityEvidenceReference[];
  personalUseDeclared: EligibilityFact;
  personalUseDeclarationEvidence: EligibilityEvidenceReference[];
  registrationEvidence: EligibilityEvidenceReference[];
  alternativeEvidence: EligibilityEvidenceReference[];
  alternativeGround: PersonalUseAlternativeGround;
  history: {
    complete: boolean;
    evidence: EligibilityEvidenceReference[];
    previousVehicles: PreviousPersonalUseVehicle[];
  };
};

export type PersonalUseEligibilityResult =
  | {
      status: "eligible";
      alternativeGround: PersonalUseAlternativeGround["type"];
      registrationDeadline: string;
      repeatVehicleOverride: false;
      postPaymentAlienationRuleInScope: boolean;
      postPaymentAlienationDeadline: string | null;
      reason: string;
    }
  | {
      status: "ineligible" | "standard_override" | "unverified";
      reason: string;
      repeatVehicleOverride: boolean | "unknown";
      postPaymentAlienationRuleInScope: boolean;
      postPaymentAlienationDeadline: string | null;
    };

function parseDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== value
  ) return null;
  return date;
}

function addMonthsClamped(date: Date, months: number): Date {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + months;
  const day = date.getUTCDate();
  const targetFirst = new Date(Date.UTC(year, month, 1));
  const lastDay = new Date(Date.UTC(targetFirst.getUTCFullYear(), targetFirst.getUTCMonth() + 1, 0)).getUTCDate();
  return new Date(Date.UTC(targetFirst.getUTCFullYear(), targetFirst.getUTCMonth(), Math.min(day, lastDay)));
}

function hasEvidence(items: readonly EligibilityEvidenceReference[]): boolean {
  return items.length > 0 && items.every((item) => item.documentType.trim().length > 0 && item.reference.trim().length > 0);
}

function iso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function factResult(fact: EligibilityFact): "ok" | "no" | "unknown" {
  if (fact === "confirmed") return "ok";
  if (fact === "not_confirmed") return "no";
  return "unknown";
}

function evaluateAlternative(
  input: PersonalUseEligibilityInput,
  calculationDate: Date,
): { status: "ok" | "no" | "unknown"; reason: string } {
  const ground = input.alternativeGround;

  if (ground.type === "unified_customs_payment") {
    if (input.acquisitionType !== "import") {
      return { status: "no", reason: "Единые ставки или совокупный таможенный платёж применимы к ввезённому автомобилю, а не к покупке на аукционе." };
    }
    const paymentStatus = factResult(ground.paymentConfirmed);
    if (paymentStatus !== "ok") {
      return { status: paymentStatus, reason: "Не подтверждена уплата таможенных пошлин и налогов по единым ставкам или в виде совокупного таможенного платежа." };
    }
    if (ground.releaseAuthority === "unknown") {
      return { status: "unknown", reason: "Не подтверждено, каким таможенным органом принято решение о выпуске автомобиля." };
    }
    if (ground.releaseAuthority === "foreign_customs") {
      const releaseDate = ground.releaseDate ? parseDate(ground.releaseDate) : null;
      if (!releaseDate) return { status: "unknown", reason: "Для выпуска иностранным таможенным органом нужна подтверждённая дата выпуска." };
      if (calculationDate < addMonthsClamped(releaseDate, 12)) {
        return { status: "no", reason: "С даты выпуска иностранным таможенным органом до подачи расчёта не прошло 12 месяцев." };
      }
    }
    return { status: "ok", reason: "Подтверждена уплата таможенных платежей по единым ставкам или совокупным таможенным платежом." };
  }

  if (ground.type === "first_auction_purchase") {
    if (input.acquisitionType !== "federal_auction") {
      return { status: "no", reason: "Основание первой покупки применяется только к приобретению автомобиля на указанных федеральных торгах." };
    }
    if (!input.history.complete) return { status: "unknown", reason: "История предыдущего личного ввоза и покупок на федеральных торгах не подтверждена полностью." };
    if (input.history.previousVehicles.length > 0) {
      return { status: "no", reason: "До текущей покупки уже был личный ввоз или приобретение автомобиля на указанных федеральных торгах." };
    }
    return { status: "ok", reason: "Подтверждено, что это первая подходящая покупка на федеральных торгах без предыдущего личного ввоза." };
  }

  if (ground.type === "repeat_auction_purchase") {
    if (input.acquisitionType !== "federal_auction") {
      return { status: "no", reason: "Основание повторной покупки применяется только к приобретению автомобиля на указанных федеральных торгах." };
    }
    if (!input.history.complete) return { status: "unknown", reason: "История предыдущих личных автомобилей не подтверждена полностью." };
    if (input.history.previousVehicles.length === 0) {
      return { status: "no", reason: "Для повторной покупки на торгах не найден предыдущий личный ввоз или приобретение." };
    }
    const previousDates = input.history.previousVehicles.map((vehicle) => parseDate(vehicle.tpoDate));
    if (previousDates.some((date) => date === null) || input.history.previousVehicles.some((vehicle) => !vehicle.tpoReference.trim())) {
      return { status: "unknown", reason: "В истории предыдущих автомобилей отсутствует корректная дата ТПО." };
    }
    const validPreviousDates = previousDates.filter((date): date is Date => date !== null);
    const latestPreviousTpo = validPreviousDates.reduce(
      (latest, date) => date > latest ? date : latest,
      validPreviousDates[0]!,
    );
    const acquisitionDate = parseDate(input.acquisitionDate);
    if (!acquisitionDate) return { status: "unknown", reason: "Не указана корректная дата текущей покупки на торгах." };
    if (acquisitionDate < addMonthsClamped(latestPreviousTpo, 12)) {
      return { status: "no", reason: "С даты ТПО по предыдущему личному автомобилю до повторной покупки на торгах не прошло 12 месяцев." };
    }
    return { status: "ok", reason: "Повторная покупка на федеральных торгах совершена после истечения 12 месяцев от предыдущего ТПО." };
  }

  if (ground.type === "permanent_resettlement_exemption") {
    if (input.acquisitionType !== "import") {
      return { status: "no", reason: "Освобождение при постоянном переселении относится к ввозу автомобиля." };
    }
    const state = factResult(ground.exemptionConfirmed);
    return state === "ok"
      ? { status: "ok", reason: "Подтверждено освобождение при постоянном переселении по пункту 6 приложения № 3 к Решению № 107." }
      : { status: state, reason: "Не подтверждено применимое освобождение при постоянном переселении." };
  }

  if (input.acquisitionType !== "import") {
    return { status: "no", reason: "Основание для члена семьи участника Государственной программы относится к ввозу автомобиля." };
  }
  const state = factResult(ground.familyStatusConfirmed);
  return state === "ok"
    ? { status: "ok", reason: "Подтверждён статус члена семьи участника Государственной программы переселения." }
    : { status: state, reason: "Не подтверждён статус члена семьи участника Государственной программы переселения." };
}

export function evaluatePersonalUseEligibility(
  input: PersonalUseEligibilityInput,
  calculationSubmissionDateValue: string,
): PersonalUseEligibilityResult {
  const calculationDate = parseDate(calculationSubmissionDateValue);
  const tpoDate = parseDate(input.tpoDate);
  const acquisitionDate = parseDate(input.acquisitionDate);
  const postPaymentAlienationRuleInScope = input.acquisitionType === "import";
  const alienationDeadline = tpoDate ? iso(addMonthsClamped(tpoDate, 12)) : null;

  if (!calculationDate || !tpoDate || !acquisitionDate || acquisitionDate > tpoDate || tpoDate > calculationDate) {
    return {
      status: "unverified",
      reason: "Для проверки льготы нужны корректные и согласованные даты подачи расчёта, приобретения автомобиля и ТПО.",
      repeatVehicleOverride: "unknown",
      postPaymentAlienationRuleInScope,
      postPaymentAlienationDeadline: alienationDeadline,
    };
  }

  if (!hasEvidence(input.acquisitionEvidence) || !input.currentTpoReference.trim()) {
    return { status: "unverified", reason: "Не приложено подтверждение даты ввоза/покупки или текущего ТПО.", repeatVehicleOverride: false, postPaymentAlienationRuleInScope, postPaymentAlienationDeadline: alienationDeadline };
  }

  if (!hasEvidence(input.payerEvidence)) {
    return { status: "unverified", reason: "Не приложено подтверждение личности плательщика как импортёра или покупателя на торгах.", repeatVehicleOverride: false, postPaymentAlienationRuleInScope, postPaymentAlienationDeadline: alienationDeadline };
  }

  if (input.payerIsAcquirer !== "confirmed") {
    return {
      status: input.payerIsAcquirer === "not_confirmed" ? "ineligible" : "unverified",
      reason: "Не подтверждено, что плательщик утильсбора является лицом, ввёзшим автомобиль или приобретшим его на указанных торгах.",
      repeatVehicleOverride: false,
      postPaymentAlienationRuleInScope,
      postPaymentAlienationDeadline: alienationDeadline,
    };
  }

  if (!hasEvidence(input.personalUseDeclarationEvidence)) {
    return { status: "unverified", reason: "Не приложено подтверждение заявления о личном использовании в расчёте утильсбора.", repeatVehicleOverride: false, postPaymentAlienationRuleInScope, postPaymentAlienationDeadline: alienationDeadline };
  }

  if (input.personalUseDeclared !== "confirmed") {
    return {
      status: input.personalUseDeclared === "not_confirmed" ? "ineligible" : "unverified",
      reason: "Не подтверждено заявление плательщика о предполагаемом личном использовании автомобиля в расчёте утильсбора.",
      repeatVehicleOverride: false,
      postPaymentAlienationRuleInScope,
      postPaymentAlienationDeadline: alienationDeadline,
    };
  }

  const registrationDate = input.registrationDate ? parseDate(input.registrationDate) : null;
  if (!registrationDate || !hasEvidence(input.registrationEvidence)) {
    return {
      status: "unverified",
      reason: "Не подтверждена регистрация автомобиля на плательщика в течение 12 месяцев с даты ТПО.",
      repeatVehicleOverride: false,
      postPaymentAlienationRuleInScope,
      postPaymentAlienationDeadline: alienationDeadline,
    };
  }
  if (registrationDate > calculationDate) {
    return { status: "unverified", reason: "Указана будущая дата регистрации; факт регистрации ещё не подтверждён.", repeatVehicleOverride: false, postPaymentAlienationRuleInScope, postPaymentAlienationDeadline: alienationDeadline };
  }
  if (registrationDate < tpoDate || registrationDate > addMonthsClamped(tpoDate, 12)) {
    return {
      status: "ineligible",
      reason: "Автомобиль зарегистрирован на плательщика вне срока: в течение 12 месяцев с даты ТПО.",
      repeatVehicleOverride: false,
      postPaymentAlienationRuleInScope,
      postPaymentAlienationDeadline: alienationDeadline,
    };
  }

  if (!input.history.complete || !hasEvidence(input.history.evidence)) {
    return {
      status: "unverified",
      reason: "История предыдущих автомобилей плательщика неполная; невозможно исключить применение общих коэффициентов по сноске 6.",
      repeatVehicleOverride: "unknown",
      postPaymentAlienationRuleInScope,
      postPaymentAlienationDeadline: alienationDeadline,
    };
  }

  const previousTpoDates = input.history.previousVehicles.map((vehicle) => parseDate(vehicle.tpoDate));
  if (previousTpoDates.some((date) => date === null) || input.history.previousVehicles.some((vehicle) => !vehicle.tpoReference.trim())) {
    return {
      status: "unverified",
      reason: "В истории предыдущих автомобилей есть некорректная или отсутствующая дата ТПО.",
      repeatVehicleOverride: "unknown",
      postPaymentAlienationRuleInScope,
      postPaymentAlienationDeadline: alienationDeadline,
    };
  }
  if (previousTpoDates.some((date) => date! > acquisitionDate)) {
    return {
      status: "unverified",
      reason: "История противоречива: ТПО предыдущего автомобиля датирован позже приобретения текущего автомобиля.",
      repeatVehicleOverride: "unknown",
      postPaymentAlienationRuleInScope,
      postPaymentAlienationDeadline: alienationDeadline,
    };
  }
  const repeatVehicleOverride = previousTpoDates.some(
    (date) => acquisitionDate < addMonthsClamped(date!, 12),
  );
  if (repeatVehicleOverride) {
    return {
      status: "standard_override",
      reason: "Сработало ограничение сноски 6: текущий автомобиль ввезён или приобретён на торгах до истечения 12 месяцев с даты ТПО по другому личному автомобилю.",
      repeatVehicleOverride: true,
      postPaymentAlienationRuleInScope,
      postPaymentAlienationDeadline: alienationDeadline,
    };
  }

  if (!hasEvidence(input.alternativeEvidence)) {
    return { status: "unverified", reason: "Не приложено подтверждение выбранного альтернативного основания сноски 7.", repeatVehicleOverride: false, postPaymentAlienationRuleInScope, postPaymentAlienationDeadline: alienationDeadline };
  }

  const alternative = evaluateAlternative(input, calculationDate);
  if (alternative.status !== "ok") {
    return {
      status: alternative.status === "no" ? "ineligible" : "unverified",
      reason: alternative.reason,
      repeatVehicleOverride: false,
      postPaymentAlienationRuleInScope,
      postPaymentAlienationDeadline: alienationDeadline,
    };
  }



  return {
    status: "eligible",
    alternativeGround: input.alternativeGround.type,
    registrationDeadline: iso(addMonthsClamped(tpoDate, 12)),
    repeatVehicleOverride: false,
    postPaymentAlienationRuleInScope,
    postPaymentAlienationDeadline: alienationDeadline,
    reason: alternative.reason,
  };
}
