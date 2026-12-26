const toggle = document.getElementById("toggle");
const status = document.getElementById("status");
const message = document.getElementById("message");

let protection = false;

toggle.addEventListener("click", () => {

    protection = !protection;

    if (protection) {

        status.textContent = "PROTECTION ENABLED";
        status.style.color = "#00e6a0";

        toggle.textContent = "DEACTIVATE PROTECTION";
        toggle.classList.add("active");

        message.textContent =
            "Dashboard activated. Network filtering is not connected.";

    } else {

        status.textContent = "SYSTEM READY";
        status.style.color = "#ffbd59";

        toggle.textContent = "ACTIVATE PROTECTION";
        toggle.classList.remove("active");

        message.textContent =
            "Protection dashboard deactivated.";

    }

});
