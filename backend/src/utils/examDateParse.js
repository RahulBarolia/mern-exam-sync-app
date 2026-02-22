import dayjs from "dayjs";
function getTodayComparable() {
  const t = new Date();
  const d = String(t.getDate()).padStart(2, "0");
  const m = String(t.getMonth() + 1).padStart(2, "0");
  const y = t.getFullYear();
  return `${y}-${m}-${d}`;
}

export function parseExamDates(raw) {
  if (!raw) return [];

  raw = raw.trim();
  const dates = [];

  const groups = raw.split("&").map((g) => g.trim());

  groups.forEach((group) => {
    const fullDateMatches = group.match(/\d{2}\.\d{2}\.\d{4}/g) || [];

    let year, month;

    if (fullDateMatches.length > 0) {
      fullDateMatches.forEach((fd) => {
        const [day, mon, yr] = fd.split(".");
        dates.push(dayjs(`${yr}-${mon}-${day}`).format("YYYY-MM-DD"));
      });

      [, month, year] = fullDateMatches[0].split(".");
    } else {
      const yearMatch = group.match(/(\d{4})$/);
      const monthMatch = group.match(/\.(\d{2})\./);
      if (yearMatch && monthMatch) {
        year = yearMatch[1];
        month = monthMatch[1];
      }
    }

    const rangeRegex = /(\d{1,2})\s*(to|-)\s*(\d{1,2})/g;
    let rangeMatch;
    while ((rangeMatch = rangeRegex.exec(group)) !== null) {
      const start = Number(rangeMatch[1]);
      const end = Number(rangeMatch[3]);
      for (let d = start; d <= end; d++) {
        if (year && month) {
          const formatted = dayjs(
            `${year}-${month}-${String(d).padStart(2, "0")}`,
          ).format("YYYY-MM-DD");
          if (!dates.includes(formatted)) dates.push(formatted);
        }
      }
    }

    let cleanedGroup = group
      .replace(/\d{2}\.\d{2}\.\d{4}/g, " ")
      .replace(/(\d{1,2})\s*(to|-)\s*(\d{1,2})/g, " ");

    const dayMatches = cleanedGroup.match(/\b\d{1,2}\b/g) || [];

    dayMatches.forEach((d) => {
      if (year && month) {
        const formatted = dayjs(
          `${year}-${month}-${String(d).padStart(2, "0")}`,
        ).format("YYYY-MM-DD");
        if (!dates.includes(formatted)) dates.push(formatted);
      }
    });
  });

  const uniqueDates = [...new Set(dates)].sort();

  const today = getTodayComparable();

  return uniqueDates.map((dateStr) => {
    let status = "upcoming";
    if (dateStr === today) status = "ongoing";
    else if (dayjs(dateStr, "YYYY-MM-DD").isBefore(dayjs(today, "YYYY-MM-DD")))
      status = "completed";

    return { date: dateStr, status };
  });
}
