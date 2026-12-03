
const calendarGrid = document.getElementById("calendar-grid");
const periodLabel = document.getElementById("period-label");
const viewButtons = document.querySelectorAll("[data-view]");

let currentView = "week";
let currentDate = new Date(2026, 11, 1); 

const workers = [
    { id: "anna", name: "Anna Korhonen",  skills: { standard: 3, "deep-clean": 3, windows: 2 }, availability: { days: [1,2,3,4,5], start: "07:00", end: "18:00" } },
    { id: "mika", name: "Mika Virtanen",  skills: { standard: 2, "deep-clean": 2 },             availability: { days: [1,2,3,4,5], start: "07:00", end: "18:00" } },
    { id: "sara", name: "Sara Niemi",     skills: { standard: 3, "deep-clean": 3 },             availability: { days: [1,2,3,4,5], start: "07:00", end: "18:00" } },
    { id: "leo",  name: "Leo Laine",      skills: { standard: 2 },                              availability: { days: [1,2,3],     start: "07:00", end: "18:00" } },
    { id: "aino", name: "Aino Heikkinen", skills: { standard: 3, "deep-clean": 3 },             availability: { days: [1,2,3,4,5], start: "07:00", end: "18:00" } }
];

const customers = [
    { id: "clinic", name: "Lakeview Clinic" },
    { id: "homeA",  name: "Home A" },
    { id: "homeB",  name: "Home B" },
    { id: "homeC",  name: "Home C" }
];

const shifts = [
    { id: 1, date: "2026-11-26", start: "10:00", end: "14:00", workerId: "anna", customerId: "homeB", requiredSkills: ["standard"], status: "scheduled" },
    { id: 2, date: "2026-11-30", start: "08:00", end: "12:00", workerId: "anna", customerId: "clinic", requiredSkills: ["standard"], status: "scheduled" },
    { id: 3, date: "2026-12-01", start: "09:00", end: "13:00", workerId: "mika", customerId: "homeA", requiredSkills: ["standard"], status: "scheduled" },
    { id: 4, date: "2026-12-03", start: "10:00", end: "14:00", workerId: "sara", customerId: "homeB", requiredSkills: ["standard", "deep-clean"], status: "scheduled" },
    { id: 5, date: "2026-12-03", start: "12:00", end: "16:00", workerId: "mika", customerId: "homeC", requiredSkills: ["standard"], status: "scheduled" }
];

const absences = [];

const getWorker = id => workers.find(w => w.id === id);
const getCustomer = id => customers.find(c => c.id === id);

function dateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function formatDate(date, options = {}) {
    return date.toLocaleDateString("en-GB", options);
}

function getWeekStart(date) {
    const result = new Date(date);
    const weekday = (result.getDay() + 6) % 7;

    result.setDate(result.getDate() - weekday);
    result.setHours(0, 0, 0, 0);

    return result;
}

function addDays(date, amount) {
    const result = new Date(date);
    result.setDate(result.getDate() + amount);
    return result;
}

const onlyCover = document.getElementById("only-cover");
let workerFilter = null;

function getShifts(date) {
    return shifts.filter(s =>
        s.date === dateKey(date)
        && (!onlyCover.checked || s.status === "needs-cover")
        && (!workerFilter || s.workerId === workerFilter)
    );
}

onlyCover.addEventListener("change", renderCalendar);

function renderShift(shift) {
    const worker = getWorker(shift.workerId);
    const customer = getCustomer(shift.customerId);

    const note = shift.status === "needs-cover" ? `<em>${worker.name} is absent</em>`
               : shift.status === "covered" ? `<em>Covering for ${getWorker(shift.originalWorkerId).name}</em>`
               : "";

    const button = shift.status === "needs-cover"
        ? `<button class="shift-btn warn" data-action="cover" data-id="${shift.id}">Find replacement</button>`
        : `<button class="shift-btn" data-action="absent" data-id="${shift.id}">Report absence</button>`;

    return `
        <article class="shift ${shift.status}">
            <strong>${shift.start}–${shift.end}</strong>
            <p>${worker.name}</p>
            <small>${customer.name}</small>
            ${note}
            ${button}
        </article>
    `;
}

function renderDay(date) {
    const dayShifts = getShifts(date);

    return `
        <div class="day">
            <h3>${formatDate(date, {
                weekday: "long",
                day: "numeric",
                month: "short"
            })}</h3>
            ${dayShifts.length
                ? dayShifts.map(renderShift).join("")
                : "<p class='empty-day'>No shifts</p>"}
        </div>
    `;
}

function renderWeek() {
    const start = getWeekStart(currentDate);
    const days = Array.from(
        { length: 7 },
        (_, index) => addDays(start, index)
    );

    const end = days[6];

    periodLabel.textContent =
        `${formatDate(start, { day: "numeric", month: "short" })} – ` +
        `${formatDate(end, {
            day: "numeric",
            month: "short",
            year: "numeric"
        })}`;

    calendarGrid.className = "calendar-grid week-grid";
    calendarGrid.innerHTML = days.map(renderDay).join("");
}

function renderSingleDay() {
    periodLabel.textContent = formatDate(currentDate, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    calendarGrid.className = "calendar-grid day-grid";
    calendarGrid.innerHTML = renderDay(currentDate);
}

function renderMonth() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const leadingBlanks = (firstDay.getDay() + 6) % 7;

    periodLabel.textContent = formatDate(currentDate, {
        month: "long",
        year: "numeric"
    });

    let html = `
        <div class="month-grid">
            ${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
                .map(day => `<div class="weekday">${day}</div>`)
                .join("")}
    `;

    for (let i = 0; i < leadingBlanks; i++) {
        html += `<div class="month-day blank"></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);

        html += `
            <div class="month-day">
                <strong>${day}</strong>
                ${getShifts(date).map(renderShift).join("")}
            </div>
        `;
    }

    calendarGrid.className = "calendar-grid month-view";
    calendarGrid.innerHTML = html + "</div>";
}

function renderYear() {
    const year = currentDate.getFullYear();

    periodLabel.textContent = String(year);

    const months = Array.from({ length: 12 }, (_, month) => {
        const firstDay = new Date(year, month, 1);
        const count = new Date(year, month + 1, 0).getDate();
        const blanks = (firstDay.getDay() + 6) % 7;

        let html = `
            <div class="mini-month">
                <h3>${formatDate(firstDay, { month: "long" })}</h3>
                <div class="mini-grid">
                    ${["M", "T", "W", "T", "F", "S", "S"]
                        .map(d => `<span class="mini-weekday">${d}</span>`)
                        .join("")}
        `;

        for (let i = 0; i < blanks; i++) {
            html += `<span></span>`;
        }

        for (let day = 1; day <= count; day++) {
            const date = new Date(year, month, day);
            const hasShifts = getShifts(date).length > 0;

            html += `
                <button class="mini-day ${hasShifts ? "has-shifts" : ""}"
                    data-date="${dateKey(date)}"
                    aria-label="${formatDate(date, {
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                    })}${hasShifts ? ", has shifts" : ""}">
                    ${day}
                </button>
            `;
        }

        return html + "</div></div>";
    });

    calendarGrid.className = "calendar-grid year-grid";
    calendarGrid.innerHTML = months.join("");

    calendarGrid.querySelectorAll("[data-date]").forEach(button => {
        button.addEventListener("click", () => {
            const [year, month, day] = button.dataset.date
                .split("-").map(Number);

            currentDate = new Date(year, month - 1, day);
            currentView = "day";
            renderCalendar();
        });
    });
}

function renderCalendar() {
    viewButtons.forEach(button => {
        const active = button.dataset.view === currentView;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });

    if (currentView === "day") renderSingleDay();
    if (currentView === "week") renderWeek();
    if (currentView === "month") renderMonth();
    if (currentView === "year") renderYear();
}

viewButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentView = button.dataset.view;
        renderCalendar();
    });
});

function movePeriod(direction) {
    if (currentView === "day") {
        currentDate.setDate(currentDate.getDate() + direction);
    } else if (currentView === "week") {
        currentDate.setDate(currentDate.getDate() + 7 * direction);
    } else if (currentView === "month") {
        currentDate.setDate(1);
        currentDate.setMonth(currentDate.getMonth() + direction);
    } else {
        currentDate.setFullYear(currentDate.getFullYear() + direction);
    }

    renderCalendar();
}

document.getElementById("prev-period")
    .addEventListener("click", () => movePeriod(-1));

document.getElementById("next-period")
    .addEventListener("click", () => movePeriod(1));
const dialog = document.getElementById("replace-dialog");
const dialogBody = document.getElementById("replace-body");

function openReplacementDialog(shiftId) {
    const shift = shifts.find(s => s.id === shiftId);
    const { eligible, rejected } = findReplacements(shift);

    document.getElementById("replace-title").textContent =
        `Cover ${getCustomer(shift.customerId).name}, ${shift.date} ${shift.start}–${shift.end}`;

    dialogBody.innerHTML = `
        <h3>Suitable replacements</h3>
        ${eligible.length ? eligible.map(({ worker, familiar }) => `
            <div class="candidate">
                <strong>${worker.name}</strong>
                ${familiar ? "<span class='badge'>Has cleaned here before</span>" : ""}
                <button data-action="confirm" data-id="${shift.id}" data-worker="${worker.id}">Assign</button>
            </div>`).join("")
          : "<p class='warning'>No suitable replacement. This shift still needs cover.</p>"}

        <h3>Ruled out</h3>
        ${rejected.map(({ worker, reasons }) => `
            <div class="candidate rejected">
                <strong>${worker.name}</strong>
                <small>${reasons.join(" · ")}</small>
            </div>`).join("")}
    `;
    dialog.showModal();
}

calendarGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const id = Number(button.dataset.id);

    if (button.dataset.action === "absent") { reportAbsence(id); renderCalendar(); }
    if (button.dataset.action === "cover") openReplacementDialog(id);
});

dialogBody.addEventListener("click", event => {
    const button = event.target.closest("[data-action='confirm']");
    if (!button) return;
    confirmReplacement(Number(button.dataset.id), button.dataset.worker);
    dialog.close();
    renderCalendar();
});

document.getElementById("close-dialog").addEventListener("click", () => dialog.close());
renderCalendar();

const toMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };

const overlaps = (a, b) =>
    a.date === b.date && toMin(a.start) < toMin(b.end) && toMin(b.start) < toMin(a.end);

function parseKey(key) {
    const [y, m, d] = key.split("-").map(Number);
    return new Date(y, m - 1, d);
}

function isWithinAvailability(worker, shift) {
    const weekday = parseKey(shift.date).getDay(); 
    const a = worker.availability;
    return a.days.includes(weekday)
        && toMin(a.start) <= toMin(shift.start)
        && toMin(shift.end) <= toMin(a.end);
}

function reportAbsence(shiftId, reason = "Sick") {
    const shift = shifts.find(s => s.id === shiftId);
    absences.push({ workerId: shift.workerId, date: shift.date,
                    start: "00:00", end: "24:00", reason });

    
    shifts
        .filter(s => s.workerId === shift.workerId && s.date === shift.date)
        .forEach(s => { s.status = "needs-cover"; });
}


function findReplacements(shift) {
    const eligible = [];
    const rejected = [];

    for (const worker of workers) {
        if (worker.id === shift.workerId) continue;
        const reasons = [];

        if (!isWithinAvailability(worker, shift))
            reasons.push("Not working these days/hours");

        if (absences.some(a => a.workerId === worker.id && overlaps(a, shift)))
            reasons.push("Marked absent");

        const missing = shift.requiredSkills.filter(s => !(s in worker.skills));
        if (missing.length) reasons.push(`Missing skill: ${missing.join(", ")}`);

        const clash = shifts.find(s =>
            s.workerId === worker.id && s.id !== shift.id && overlaps(s, shift));
        if (clash) reasons.push(`Already booked ${clash.start}–${clash.end}`);

        if (reasons.length) { rejected.push({ worker, reasons }); continue; }

            const familiar = shifts.some(s =>
            s.workerId === worker.id
            && s.customerId === shift.customerId
            && s.date < shift.date);
    const skillScore = shift.requiredSkills.reduce((sum, s) => sum + worker.skills[s], 0);

    eligible.push({ worker, familiar, skillScore });
    }

    eligible.sort((a, b) => (b.skillScore - a.skillScore) || (b.familiar - a.familiar));
    return { eligible, rejected };
}

function confirmReplacement(shiftId, workerId) {
    const shift = shifts.find(s => s.id === shiftId);
    shift.originalWorkerId ??= shift.workerId;
    shift.workerId = workerId;
    shift.status = "covered";
}

const avatarClasses = ["", "blue", "peach", "purple"];

function renderWorkers() {
    document.getElementById("workers-list").innerHTML = workers.map((w, i) => `
        <button class="worker ${workerFilter === w.id ? "selected" : ""}"
                data-worker="${w.id}" title="${w.name}">
            <span class="avatar ${avatarClasses[i % 4]}">
                ${w.name.split(" ").map(n => n[0]).join("")}
            </span>
        </button>
    `).join("");
}

document.getElementById("workers-list").addEventListener("click", event => {
    const button = event.target.closest("[data-worker]");
    if (!button) return;
    workerFilter = workerFilter === button.dataset.worker ? null : button.dataset.worker;
    renderWorkers();
    renderCalendar();
});

renderWorkers(); 