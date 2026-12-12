
// Eco Club Website JavaScript

console.log("Welcome to Eco Club!");

// =================================
// ECO CLUB - PROFILE EDITING
// =================================

document.addEventListener("DOMContentLoaded", function () {
    const area = document.querySelector("[data-edit-area]");
    const editBtn = document.getElementById("editBtn");
    const saveBtn = document.getElementById("saveBtn");
    const cancelBtn = document.getElementById("cancelBtn");

    if (!area || !editBtn || !saveBtn || !cancelBtn) return;

    const storageKey = "ecoClubProfile_" + location.pathname;
    const savedContent = localStorage.getItem(storageKey);

    if (savedContent) {
        area.innerHTML = savedContent;
    }

    let originalContent = "";

    // EDIT PROFILE
    editBtn.addEventListener("click", function () {
        originalContent = area.innerHTML;

        area.contentEditable = "true";
        area.classList.add("editing");

        editBtn.style.display = "none";
        saveBtn.style.display = "inline-block";
        cancelBtn.style.display = "inline-block";
    });

    // SAVE CHANGES
    saveBtn.addEventListener("click", function () {
        area.contentEditable = "false";

        localStorage.setItem(storageKey, area.innerHTML);

        area.classList.remove("editing");

        editBtn.style.display = "inline-block";
        saveBtn.style.display = "none";
        cancelBtn.style.display = "none";

        console.log("Profile changes saved successfully!");
    });

    // CANCEL EDITING
    cancelBtn.addEventListener("click", function () {
        area.innerHTML = originalContent;

        area.contentEditable = "false";
        area.classList.remove("editing");

        editBtn.style.display = "inline-block";
        saveBtn.style.display = "none";
        cancelBtn.style.display = "none";
    });
});
