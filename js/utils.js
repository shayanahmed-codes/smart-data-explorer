// Task 3 & 5: Format and Extend Data
export const formatUserData = (user) => {
    const { name, email, address: { city }, company: { name: companyName } } = user;
    
    return {
        name,
        email,
        city,
        company: companyName,
        isActive: true,      // Spread Operator extension
        memberSince: 2023
    };
};

// Task 9: Promise-based Delay
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Task 8: Closure-based State Manager
export const createStateManager = () => {
    let users = [];
    let searchTerm = "";

    return {
        setUsers: (data) => { users = data; },
        getUsers: () => users,
        setSearch: (term) => { searchTerm = term; },
        getSearch: () => searchTerm
    };
};