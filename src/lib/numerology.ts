export type BirthDateParts = {
  day: number;
  month: number;
  year: number;
};

export type CalculationProfile = {
  lifeNumber: number;
  influenceNumber: number;
  dayNumber: number;
  monthNumber: number;
  yearNumber: number;
  steps: number[];
  digits: number[];
  date: BirthDateParts;
};

export class BirthDateValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BirthDateValidationError";
  }
}

export function sumDigits(n: number): number {
  return Math.abs(n)
    .toString()
    .split("")
    .reduce((total, digit) => total + Number(digit), 0);
}

export function reduceToSingleDigit(n: number): { steps: number[]; final: number } {
  if (n <= 0) {
    throw new BirthDateValidationError("Reduction requires a positive number.");
  }

  const steps: number[] = [n];
  let current = n;

  while (current > 9) {
    current = sumDigits(current);
    steps.push(current);
  }

  return { steps, final: current };
}

function isValidCalendarDate(day: number, month: number, year: number): boolean {
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export function parseBirthDate(
  dd: string,
  mm: string,
  yyyy: string,
): { day: number; month: number; year: number; digits: number[] } {
  const day = Number(dd);
  const month = Number(mm);
  const year = Number(yyyy);

  if (!/^\d{1,2}$/.test(dd) || !/^\d{1,2}$/.test(mm) || !/^\d{4}$/.test(yyyy)) {
    throw new BirthDateValidationError("Format tanggal harus DD, MM, dan YYYY.");
  }

  if (!isValidCalendarDate(day, month, year)) {
    throw new BirthDateValidationError("Tanggal tidak valid.");
  }

  const currentYear = new Date().getFullYear();
  if (year < 1900 || year > currentYear) {
    throw new BirthDateValidationError(`Tahun harus antara 1900 dan ${currentYear}.`);
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const birth = new Date(year, month - 1, day);
  birth.setHours(0, 0, 0, 0);

  if (birth > today) {
    throw new BirthDateValidationError("Tanggal lahir tidak boleh di masa depan.");
  }

  const paddedDay = day.toString().padStart(2, "0");
  const paddedMonth = month.toString().padStart(2, "0");
  const digitString = `${paddedDay}${paddedMonth}${year}`;
  const digits = digitString.split("").map(Number);

  return { day, month, year, digits };
}

export function calculateProfile(
  dd: string,
  mm: string,
  yyyy: string,
): CalculationProfile {
  const { day, month, year, digits } = parseBirthDate(dd, mm, yyyy);

  const initialSum = digits.reduce((total, digit) => total + digit, 0);
  const { steps, final: lifeNumber } = reduceToSingleDigit(initialSum);

  const dayReduction = reduceToSingleDigit(day);
  const monthReduction = reduceToSingleDigit(month);
  const yearReduction = reduceToSingleDigit(year);

  return {
    lifeNumber,
    influenceNumber: initialSum,
    dayNumber: dayReduction.final,
    monthNumber: monthReduction.final,
    yearNumber: yearReduction.final,
    steps,
    digits,
    date: { day, month, year },
  };
}
