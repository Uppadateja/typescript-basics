//variables
let username: string = "Teja";
let age: number = 25;
let isAutomation: boolean = true;

console.log(username, age, isAutomation);

// function
function login(user: string, pass: string): boolean {
    if (user === "admin" && pass === "admin123") {
        return true;
    }
    return false;
}
console.log(login("admin", "admin123"));

//array
let browsers: string[] = ["chrome", "friefox", "edge"];
browsers.forEach(browser => {
    console.log(browser);
});

//Interface
interface User {
    username: string;
    password: string;
}

let testUser: User = {
    username: "admin",
    password: "admin123"
};

console.log(testUser)

//Class
class LoginPage {
    private validUsername: string;
    private validpassword: string;

    constructor(username: string, password: string) {
        this.validUsername = username;
        this.validpassword = password;
    }

    login(username: string, password: string): boolean {
        return username === this.validUsername && password === this.validpassword
    }
}

const loginpage = new LoginPage("admin", "admin123");


console.log(loginpage.login("admin", "admin123"));
