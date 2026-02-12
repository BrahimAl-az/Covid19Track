
export interface User {
    id: string;
    name: string;
    email: string;
    password?: string;
    role: string;
    joinDate: string;
    avatar?: string;
}

const DB_KEY = 'covidtrack_secure_db_v1';

export const authDatabase = {
    // Initialize DB with seed data if empty
    init: () => {
        if (!localStorage.getItem(DB_KEY)) {
            const seedUsers: User[] = [
                {
                    id: 'usr_admin_001',
                    name: 'Ibrahim',
                    email: 'brahimalaz51@gmail.com',
                    password: 'admin123', // In a real app, this would be hashed
                    role: 'Chief Strategy Officer',
                    joinDate: new Date().toISOString()
                }
            ];
            localStorage.setItem(DB_KEY, JSON.stringify(seedUsers));
        }
    },

    getAllUsers: (): User[] => {
        try {
            const data = localStorage.getItem(DB_KEY);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('Database corruption detected', e);
            return [];
        }
    },

    createUser: (user: Omit<User, 'id' | 'joinDate'>) => {
        const users = authDatabase.getAllUsers();

        if (users.some(u => u.email === user.email)) {
            throw new Error('Identity record already exists in the registry.');
        }

        const newUser: User = {
            ...user,
            id: `usr_${Date.now().toString(36)}`,
            role: user.role || 'Researcher Level 1',
            joinDate: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem(DB_KEY, JSON.stringify(users));
        return newUser;
    },

    findUser: (email: string): User | undefined => {
        const users = authDatabase.getAllUsers();
        return users.find(u => u.email === email);
    },

    authenticate: (email: string, password: string): User | null => {
        const user = authDatabase.findUser(email);
        if (user && user.password === password) {
            return user;
        }
        return null;
    },

    resetPassword: (email: string, newPassword: string): boolean => {
        const users = authDatabase.getAllUsers();
        const index = users.findIndex(u => u.email === email);

        if (index !== -1) {
            users[index].password = newPassword;
            localStorage.setItem(DB_KEY, JSON.stringify(users));
            return true;
        }
        return false;
    },

    updateUser: (email: string, updates: Partial<User>): User | null => {
        const users = authDatabase.getAllUsers();
        const index = users.findIndex(u => u.email === email);

        if (index !== -1) {
            const updatedUser = { ...users[index], ...updates };
            users[index] = updatedUser;
            localStorage.setItem(DB_KEY, JSON.stringify(users));
            return updatedUser;
        }
        return null;
    }
};

// Auto-initialize on import
authDatabase.init();
