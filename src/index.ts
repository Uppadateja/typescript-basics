//variables
let username: string = "Teja";
let age: number = 25;
let isAutomation: boolean = true;

console.log(username, age, isAutomation);

// function
function login(user:string, pass:string): boolean {
    if (user==="admin" && pass === "admin123") {
        return true;
    }
    return false;
} 
console.log(login("admin","admin123"));

//array
let browsers: string[] = ["chrome","friefox","edge"];
browsers.forEach(browser => {
    console.log(browser);
});