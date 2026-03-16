// Task 7: Search Filtering
export const searchUsers = (users, searchTerm) => {
    const term = searchTerm.toLowerCase();
    return users.filter(user => 
        user.name.toLowerCase().includes(term) || 
        user.city.toLowerCase().includes(term)
    );
};

// Task 4: Count by City (Using Reduce)
export const countUsersByCity = (users) => {
    return users.reduce((acc, user) => {
        acc[user.city] = (acc[user.city] || 0) + 1;
        return acc;
    }, {});
};

export const getCompanyNames = (users) => users.map(u => u.company);