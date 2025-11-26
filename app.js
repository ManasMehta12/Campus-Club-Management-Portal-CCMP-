const clubs = [
  {
    id: 1,
    name: "Echoes - The Student Panorma Of TIET",
    category: "Media & Design",
    tagline: "Echoes of eternity",
    logo: "assets/echoes_logo.png",
    description:
      "Echoes is the journalism society of TIET that covers campus happenings, interviews, fest highlights and student stories through digital and print media.",
  },
  {
    id: 2,
    name: "Creative Computing Society (CCS)",
    category: "Technical",
    tagline: "Code · Create · Compute",
    logo: "assets/CCS.png",
    description:
      "Creative Computing Society encourages students to build an analytical and technical mindset through coding competitions, dev sprints and workshops on modern technologies.",
  },
  {
    id: 3,
    name: "Fine Arts and Photography Society (FAPS)",
    category: "Media & Design",
    tagline: "Sketch · Shoot · Create",
    logo: "assets/FAPS.jpg",
    description:
      "FAPS grooms students to express through art and photography, with activities in sketching, painting, calligraphy, digital art and campus photowalks.",
  },
  {
    id: 4,
    name: "Music and Dramatic Society (MUDRA)",
    category: "Cultural",
    tagline: "Perform · Express · Inspire",
    logo: "assets/MUDRA.png",
    description:
      "MUDRA nurtures music and theatre talent through band performances, nukkad nataks, stage plays and flagship events like Mudra Night and Izhaar.",
  },
  {
    id: 5,
    name: "Entrepreneurship Development Cell (EDC)",
    category: "Entrepreneurship",
    tagline: "Ideate · Build · Scale",
    logo: "assets/EDC.png",
    description:
      "EDC aims to develop the spirit of entrepreneurship among students by organising startup conclaves, panel discussions, ideation challenges and networking sessions.",
  },
  {
    id: 6,
    name: "Pratigya Society",
    category: "Social Service",
    tagline: "Teach · Support · Uplift",
    logo: "assets/Pratigya.png",
    description:
      "Pratigya works consistently for social welfare by mentoring underprivileged school students in and around the campus and organising donation drives.",
  },
  {
    id: 7,
    name: "Paryavaran Welfare Society (PWS)",
    category: "Environment",
    tagline: "Sustain · Conserve · Educate",
    logo: "assets/PWS.png",
    description:
      "PWS runs environmental awareness campaigns, plantation drives and clean campus initiatives to promote sustainable living.",
  },
  
  {
    id: 9,
    name: "Thapar Amateur Astronomers Society (TAAS)",
    category: "Technical",
    tagline: "Look Up · Learn · Discover",
    logo: "assets/TAAS.png",
    description:
      "TAAS cultivates scientific temperament in astronomy enthusiasts through telescope sessions, sky observations and talks on space science.",
  },
];

let events = [
  {
    id: 1,
    clubId: 2,
    title: "HackNight 3.0",
    date: "2025-03-14",
    venue: "CSED Lab Block",
  },
  {
    id: 2,
    clubId: 3,
    title: "Campus Art & Photo Exhibition",
    date: "2025-02-28",
    venue: "COS Complex Lobby",
  },
  {
    id: 3,
    clubId: 4,
    title: "Mudra Night: Izhaar Edition",
    date: "2025-04-05",
    venue: "Main Auditorium",
  },
  {
    id: 4,
    clubId: 5,
    title: "EDC Startup Bootcamp",
    date: "2025-03-22",
    venue: "TAN Hall",
  },
  {
    id: 5,
    clubId: 6,
    title: "Pratigya Orientation & Volunteering Drive",
    date: "2025-01-25",
    venue: "LT-403",
  },
  {
    id: 6,
    clubId: 7,
    title: "Clean Campus, Green Campus Drive",
    date: "2025-02-10",
    venue: "Around COS & Hostel Area",
  },
];

// Memberships stored in localStorage so that different pages can read it.
const STORAGE_KEY = "ccmp_memberships";

function loadMemberships() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveMemberships(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

// ----- Populate Featured Clubs on Home -----

function renderFeaturedClubs() {
  const container = document.getElementById("featuredClubs");
  if (!container) return;
  const selection = clubs.slice(0, 3);
  container.innerHTML = selection
    .map(
      (club) => `
      <article class="card">
        <div class="card-header">${club.logo ? `<img src="${club.logo}" class="club-logo" />` : ""}</div>
        <div class="card-header">
          <h3>${club.name}</h3>
          <span class="badge">${club.category}</span>
        </div>
        <p>${club.description}</p>
        <div class="card-footer">
          <span>${club.tagline}</span>
          <button class="btn ghost" onclick="applyToClub(${club.id})">Join</button>
        </div>
      </article>
    `
    )
    .join("");
}

// ----- All Clubs Page -----

function renderClubList() {
  const listEl = document.getElementById("clubList");
  if (!listEl) return;

  const search = (document.getElementById("clubSearch")?.value || "").toLowerCase();
  const category = document.getElementById("clubCategory")?.value || "all";

  const filtered = clubs.filter((club) => {
    const matchesSearch =
      club.name.toLowerCase().includes(search) ||
      club.tagline.toLowerCase().includes(search);
    const matchesCategory = category === "all" || club.category === category;
    return matchesSearch && matchesCategory;
  });

  if (!filtered.length) {
    listEl.innerHTML = `<p class="muted">No societies found for the selected filters.</p>`;
    return;
  }

  const memberships = loadMemberships();

  listEl.innerHTML = filtered
    .map((club) => {
      const m = memberships.find((mem) => mem.clubId === club.id);
      const status = m ? m.status : "Not Applied";
      const statusClass =
        status === "Approved"
          ? "status-approved"
          : status === "Rejected"
          ? "status-rejected"
          : status === "Pending"
          ? "status-pending"
          : "";

      return `
      <article class="card">
        <div class="card-header">${club.logo ? `<img src="${club.logo}" class="club-logo" />` : ""}</div>
        <div class="card-header">
          <h3>${club.name}</h3>
          <span class="badge">${club.category}</span>
        </div>
        <p>${club.description}</p>
        <div class="card-footer">
          <span>${club.tagline}</span>
          <div>
            ${
              status === "Not Applied"
                ? `<button class="btn primary" onclick="applyToClub(${club.id})">Apply</button>`
                : `<span class="status-badge ${statusClass}">${status}</span>`
            }
          </div>
        </div>
      </article>
    `;
    })
    .join("");
}

// Students "apply" to a society – we just mark it in localStorage with Pending status.
function applyToClub(clubId) {
  const memberships = loadMemberships();
  const existing = memberships.find((m) => m.clubId === clubId);
  if (existing) {
    alert("You have already applied / joined this society.");
    return;
  }
  memberships.push({ clubId, status: "Pending" });
  saveMemberships(memberships);
  alert("Membership request submitted (simulated).");
  renderClubList();
  renderMembershipTable();
}

// ----- Student Dashboard -----

function renderMembershipTable() {
  const tableBody = document.getElementById("membershipTable");
  if (!tableBody) return;

  const memberships = loadMemberships();
  if (!memberships.length) {
    tableBody.innerHTML = `<tr><td colspan="3" class="muted">You have not applied to any society yet.</td></tr>`;
    return;
  }

  tableBody.innerHTML = memberships
    .map((m) => {
      const club = clubs.find((c) => c.id === m.clubId);
      const statusClass =
        m.status === "Approved"
          ? "status-approved"
          : m.status === "Rejected"
          ? "status-rejected"
          : "status-pending";
      return `
      <tr>
        <td>${club?.name || "Society"}</td>
        <td>${club?.category || "-"}</td>
        <td><span class="status-badge ${statusClass}">${m.status}</span></td>
      </tr>
    `;
    })
    .join("");
}

function renderUpcomingEvents() {
  const list = document.getElementById("upcomingEvents");
  if (!list) return;

  if (!events.length) {
    list.innerHTML = `<li class="muted">No events added yet.</li>`;
    return;
  }

  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));

  list.innerHTML = sorted
    .map((e) => {
      const club = clubs.find((c) => c.id === e.clubId);
      return `<li><strong>${e.title}</strong> · ${club?.name || "Society"}<br><span class="muted">${e.date} · ${e.venue}</span></li>`;
    })
    .join("");
}

// ----- Admin Dashboard (simulated for CCS) -----

const ADMIN_CLUB_ID = 2; // CCS as admin society (id 2 now)

function renderAdminRequests() {
  const tbody = document.getElementById("adminRequests");
  if (!tbody) return;

  const memberships = loadMemberships().filter(
    (m) => m.clubId === ADMIN_CLUB_ID && m.status === "Pending"
  );

  if (!memberships.length) {
    tbody.innerHTML = `<tr><td colspan="3" class="muted">No pending requests for CCS.</td></tr>`;
    return;
  }

  // As we don't store student names, we show generic "Student #"
  tbody.innerHTML = memberships
    .map((m, index) => {
      const club = clubs.find((c) => c.id === m.clubId);
      return `
      <tr>
        <td>Student ${index + 1}</td>
        <td>${club?.name || "Society"}</td>
        <td>
          <button class="btn primary" onclick="adminUpdateRequest(${m.clubId}, ${index}, 'Approved')">Approve</button>
          <button class="btn ghost" onclick="adminUpdateRequest(${m.clubId}, ${index}, 'Rejected')">Reject</button>
        </td>
      </tr>
    `;
    })
    .join("");
}

function adminUpdateRequest(clubId, listIndex, decision) {
  const list = loadMemberships();
  // Update based on nth pending request for that society
  let pendingIndex = -1;
  let globalIndex = -1;
  list.forEach((m, idx) => {
    if (m.clubId === clubId && m.status === "Pending") {
      pendingIndex++;
      if (pendingIndex === listIndex) {
        globalIndex = idx;
      }
    }
  });
  if (globalIndex !== -1) {
    list[globalIndex].status = decision;
    saveMemberships(list);
    renderAdminRequests();
    renderMembershipTable();
    alert("Request " + decision.toLowerCase() + ".");
  }
}

function renderAdminEvents() {
  const list = document.getElementById("adminEvents");
  if (!list) return;

  const adminEvents = events.filter((e) => e.clubId === ADMIN_CLUB_ID);
  if (!adminEvents.length) {
    list.innerHTML = `<li class="muted">No CCS events added yet.</li>`;
    return;
  }

  list.innerHTML = adminEvents
    .map(
      (e) =>
        `<li><strong>${e.title}</strong><br><span class="muted">${e.date} · ${e.venue}</span></li>`
    )
    .join("");
}

function handleEventForm() {
  const form = document.getElementById("eventForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("eventTitle").value.trim();
    const date = document.getElementById("eventDate").value;
    const venue = document.getElementById("eventVenue").value.trim();
    const desc = document.getElementById("eventDesc").value.trim();

    if (!title || !date || !venue) {
      alert("Please fill all required fields.");
      return;
    }

    const newEvent = {
      id: events.length + 1,
      clubId: ADMIN_CLUB_ID,
      title,
      date,
      venue,
      logo: "assets/echoes_logo.png",
    description: desc,
    };
    events.push(newEvent);
    renderAdminEvents();
    renderUpcomingEvents();
    form.reset();
  });
}

// ----- Init per page -----

document.addEventListener("DOMContentLoaded", () => {
  renderFeaturedClubs();
  renderClubList();
  renderMembershipTable();
  renderUpcomingEvents();
  renderAdminRequests();
  renderAdminEvents();
  handleEventForm();

  const search = document.getElementById("clubSearch");
  const category = document.getElementById("clubCategory");
  if (search) search.addEventListener("input", renderClubList);
  if (category) category.addEventListener("change", renderClubList);
});
