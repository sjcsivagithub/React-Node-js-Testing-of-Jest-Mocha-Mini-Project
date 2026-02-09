class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    isValidEmail() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(this.email);
    }   
}

export default User;