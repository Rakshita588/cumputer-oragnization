const cacheContainer = document.getElementById("cacheContainer");
const ramContainer = document.getElementById("ramContainer");
const statusText = document.getElementById("status");
const requestButton = document.getElementById("requestButton");

function showCache(cache, highlightedIndex = -1, result = "") {
    cacheContainer.innerHTML = "";

    cache.forEach((block, index) => {
        const cell = document.createElement("div");
        cell.className = "memory-block";

        if (index === highlightedIndex && result === "HIT") {
            cell.classList.add("hit");
        } else if (index === highlightedIndex && result === "MISS") {
            cell.classList.add("miss");
        }

        cell.textContent = `Line ${index}: ${block === -1 ? "Empty" : "Block " + block}`;
        cacheContainer.appendChild(cell);
    });
}

function showRAM() {
    ramContainer.innerHTML = "";

    for (let block = 0; block < 8; block++) {
        const cell = document.createElement("div");
        cell.className = "memory-block";
        cell.textContent = `RAM Block ${block}`;
        ramContainer.appendChild(cell);
    }
}

async function accessBlock() {
    const input = document.getElementById("blockInput");
    const rawValue = input.value.trim();

    if (rawValue === "" || !Number.isInteger(Number(rawValue))) {
        statusText.textContent = "Please enter a whole-number block from 0 to 7.";
        statusText.className = "error-text";
        return;
    }

    requestButton.disabled = true;

    try {
        const response = await fetch("/access", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ block: Number(rawValue) })
        });

        const data = await response.json();

        if (!response.ok) {
            statusText.textContent = data.error || "Invalid memory request.";
            statusText.className = "error-text";
            return;
        }

        statusText.textContent = data.message;
        statusText.className = data.status === "HIT" ? "hit-text" : "miss-text";

        showCache(data.cache, data.cache_index, data.status);

        document.getElementById("hits").textContent = data.hits;
        document.getElementById("misses").textContent = data.misses;
        document.getElementById("hitRatio").textContent = data.hit_ratio + "%";
        document.getElementById("missRatio").textContent = data.miss_ratio + "%";

    } catch (error) {
        statusText.textContent = "Could not contact the Python server. Check that app.py is running.";
        statusText.className = "error-text";
    } finally {
        requestButton.disabled = false;
    }
}

async function resetSimulation() {
    try {
        const response = await fetch("/reset", { method: "POST" });
        const data = await response.json();

        showCache(data.cache);
        document.getElementById("hits").textContent = "0";
        document.getElementById("misses").textContent = "0";
        document.getElementById("hitRatio").textContent = "0%";
        document.getElementById("missRatio").textContent = "0%";

        statusText.textContent = "Simulation reset. Waiting for a CPU request...";
        statusText.className = "";
        document.getElementById("blockInput").value = "";
    } catch (error) {
        statusText.textContent = "Could not reset. Check that app.py is running.";
        statusText.className = "error-text";
    }
}

showCache([-1, -1, -1, -1]);
showRAM();
