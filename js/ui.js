export const createUserCard = (user) => `
    <div class="user-card">
        <h3>${user.name}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>City:</strong> ${user.city}</p>
        <p><strong>Company:</strong> ${user.company}</p>
        <div class="status-badge">Active Member since ${user.memberSince}</div>
    </div>
`;

export const renderUsers = (users) => {
    const container = document.getElementById('user-container');
    if (users.length === 0) {
        container.innerHTML = "<p>No users found.</p>";
        return;
    }
    container.innerHTML = users.map(user => createUserCard(user)).join('');
};