export async function fetchUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
            throw new Error("Server response was not OK");
        }

        const data = await response.json();
        console.log(`${data.length} users loaded successfully`); 
        return data;
    } catch (error) {
        throw error; // app.js handles this
    }
}