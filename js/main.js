// Next three open days from today, with times inside opening hours (Sat closes at 13:00, Sun closed).
const WEEKDAY = ["9:30", "12:15", "16:40"], SATURDAY = ["9:15", "11:30"];
function nextOpenDays(from, count) {
  const days = [], d = new Date(from);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) days.push({ date: new Date(d), times: d.getDay() === 6 ? SATURDAY : WEEKDAY });
  }
  return days;
}
console.assert(nextOpenDays(new Date(2026, 11, 19), 3).every(x => x.date.getDay() !== 0), "slots must skip Sundays");

const fmt = new Intl.DateTimeFormat(undefined, { weekday: "short", day: "numeric", month: "short" });
const container = document.getElementById("slot-days");
for (const { date, times } of nextOpenDays(new Date(), 3)) {
  const row = document.createElement("div");
  row.className = "day";
  row.innerHTML = `<span class="day-name">${fmt.format(date)}</span><div class="times"></div>`;
  for (const t of times) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = t;
    b.setAttribute("aria-pressed", "false");
    b.setAttribute("aria-label", `${fmt.format(date)} at ${t}`);
    b.addEventListener("click", () => {
      container.querySelectorAll("[aria-pressed=true]").forEach(x => x.setAttribute("aria-pressed", "false"));
      b.setAttribute("aria-pressed", "true");
      document.getElementById("time").value = `${fmt.format(date)}, ${t}`;
      document.getElementById("book").scrollIntoView();
      document.getElementById("name").focus({ preventScroll: true });
    });
    row.querySelector(".times").append(b);
  }
  container.append(row);
}
