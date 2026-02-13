"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//variables
let username = "Teja";
let age = 25;
let isAutomation = true;
console.log(username, age, isAutomation);
// function
function login(user, pass) {
    if (user === "admin" && pass === "admin123") {
        return true;
    }
    return false;
}
console.log(login("admin", "admin123"));
//array
let browsers = ["chrome", "friefox", "edge"];
browsers.forEach(browser => {
    console.log(browser);
});
//# sourceMappingURL=index.js.map