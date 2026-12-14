
const recordsContainer = document.getElementById("waterRecords");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");
const favouritesOnly = document.getElementById("favouritesOnly");
const summary = document.getElementById("summary");
const reportForm = document.getElementById("reportForm");

let waterRecords = [];

let favourites = JSON.parse(
    localStorage.getItem("waterFavourites") || "[]"
);

let savedRecords = JSON.parse(
    localStorage.getItem("newWaterRecords") || "[]"
);

// Load JSON data
const loadRecords = async () => {
    try {
        const response = await fetch("data.json");

        if (!response.ok) {
            throw new Error("Unable to load data.json");
        }

        const data = await response.json();

        waterRecords = [...data, ...savedRecords];

        displayRecords();

    } catch (error) {
        recordsContainer.textContent =
            "Unable to load records. Please use Live Server.";

        summary.textContent = "Summary unavailable.";

        console.error(error);
    }
};

// Display records
const displayRecords = () => {
    const searchText = searchInput.value.toLowerCase();
    const category = categoryFilter.value;

    let filteredRecords = waterRecords.filter(record => {
        const matchesSearch =
            record.area.toLowerCase().includes(searchText) ||
            record.supplySource.toLowerCase().includes(searchText);

        const matchesCategory =
            category === "all" ||
            record.availability === category;

        const matchesFavourite =
            !favouritesOnly.checked ||
            favourites.includes(record.id);

        return matchesSearch && matchesCategory && matchesFavourite;
    });

    if (sortSelect.value === "asc") {
        filteredRecords.sort(
            (a, b) => a.durationHours - b.durationHours
        );
    }

    if (sortSelect.value === "desc") {
        filteredRecords.sort(
            (a, b) => b.durationHours - a.durationHours
        );
    }

    updateSummary(filteredRecords);

    if (filteredRecords.length === 0) {
        recordsContainer.textContent = "No matching records found.";
        return;
    }

    recordsContainer.innerHTML = filteredRecords.map(record => `
        <article class="record-card">
            <h3>${escapeHTML(record.area)}</h3>
            <p><strong>Source:</strong> ${escapeHTML(record.supplySource)}</p>
            <p><strong>Supply days:</strong> ${record.supplyDays} days/week</p>
            <p><strong>Supply time:</strong> ${escapeHTML(record.supplyTime)}</p>
            <p><strong>Duration:</strong> ${record.durationHours} hours</p>
            <p><strong>Availability:</strong> ${escapeHTML(record.availability)}</p>
            <p><strong>Last checked:</strong> ${escapeHTML(record.lastChecked || "Not available")}</p>

            <button class="favourite-button"
                data-id="${record.id}">
                ${favourites.includes(record.id) ? "★ Favourite" : "☆ Add Favourite"}
            </button>
        </article>
    `).join("");
};

// Escape text before inserting into HTML
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
}[char]));

// Calculate summary
const updateSummary = records => {
    const totalHours = records.reduce(
        (total, record) => total + Number(record.durationHours || 0), 0
    );

    const average = records.length
        ? (totalHours / records.length).toFixed(1)
        : 0;

    summary.textContent =
        `${records.length} records | Average duration: ${average} hours`;
};

// Search and filters
searchInput.addEventListener("input", displayRecords);
categoryFilter.addEventListener("change", displayRecords);
sortSelect.addEventListener("change", displayRecords);
favouritesOnly.addEventListener("change", displayRecords);

// Favourite button event delegation
recordsContainer.addEventListener("click", event => {
    const button = event.target.closest(".favourite-button");

    if (!button) return;

    const id = Number(button.dataset.id);

    if (favourites.includes(id)) {
        favourites = favourites.filter(item => item !== id);
    } else {
        favourites.push(id);
    }

    localStorage.setItem(
        "waterFavourites",
        JSON.stringify(favourites)
    );

    displayRecords();
});

// Submit new record
reportForm.addEventListener("submit", event => {
    event.preventDefault();

    const newRecord = {
        id: `user-${Date.now()}`,
        area: document.getElementById("area").value.trim(),
        supplySource: document.getElementById("source").value.trim(),
        supplyDays: Number(document.getElementById("days").value),
        durationHours: Number(document.getElementById("duration").value),
        availability: document.getElementById("availability").value,
        supplyTime: document.getElementById("supplyTime").value.trim(),
        waterQualityConcernReported: "Not assessed",
        lastChecked: new Date().toISOString().slice(0, 10)
    };

    savedRecords.push(newRecord);

    localStorage.setItem(
        "newWaterRecords",
        JSON.stringify(savedRecords)
    );

    waterRecords.push(newRecord);

    document.getElementById("formMessage").textContent =
        "Record added successfully!";

    reportForm.reset();

    displayRecords();
});

// Start website
loadRecords();
