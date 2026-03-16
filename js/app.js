import { fetchUsers } from "./api.js";
import { formatUserData, delay, createStateManager } from "./utils.js";
import { searchUsers, countUsersByCity } from "./filters.js";
import { renderUsers } from "./ui.js";

const state = createStateManager();

async function init() {
    const loadingEl = document.getElementById('loading-message');
    const container = document.getElementById('user-container');

    loadingEl.style.display = 'block';
    loadingEl.style.color = 'blue';
    loadingEl.innerText = "Loading data from API...";

    try {
        // Fetch and Delay
        const rawData = await fetchUsers();
        await delay(1500); 

        // Process data
        const cleanData = rawData.map(user => formatUserData(user));
        state.setUsers(cleanData);

        // Analysis in console
        console.log("City Stats:", countUsersByCity(cleanData));

        // Render UI
        loadingEl.style.display = 'none';
        renderUsers(state.getUsers());

    } catch (error) {
        loadingEl.style.color = 'red';
        loadingEl.innerText = "Failed to load users. Please try again later.";
    }

    // Search Event
    document.getElementById('search-input').addEventListener('input', (e) => {
        const term = e.target.value;
        state.setSearch(term);
        const filtered = searchUsers(state.getUsers(), state.getSearch());
        renderUsers(filtered);
    });
}

window.addEventListener('DOMContentLoaded', init);