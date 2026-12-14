document.addEventListener("DOMContentLoaded", () => {
    const labButtons = document.querySelectorAll(".labs-bar__btn");
    const workspaces = document.querySelectorAll(".workspace");

    labButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetLab = btn.dataset.lab;
            const targetWorkspace = document.getElementById(targetLab);

            if (!targetWorkspace) {
                alert("Матеріали цієї лабораторної роботи будуть додані пізніше.");
                return;
            }

            labButtons.forEach((b) => b.classList.remove("is-active"));
            btn.classList.add("is-active");

            workspaces.forEach((ws) => {
                ws.hidden = ws.id !== targetLab;
            });
        });
    });

    workspaces.forEach((ws) => {
        const sectionBtns = ws.querySelectorAll(".sidebar__btn[data-section]");
        const sections = ws.querySelectorAll(".viewer__section");

        sectionBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                const targetSec = btn.dataset.section;

                sectionBtns.forEach((b) => b.classList.remove("is-active"));
                btn.classList.add("is-active");

                sections.forEach((sec) => {
                    sec.classList.toggle("is-active", sec.id === targetSec);
                });
            });
        });
    });
});