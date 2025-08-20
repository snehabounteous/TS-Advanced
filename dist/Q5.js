"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tasks = [
    { type: "email", address: "test@test.com" },
    { type: "log", message: "User logged in" }
];
function processTask(task) {
    if (task.type === "email") {
        // send email
        return `Sent email to ${task.address}`;
    }
    else if (task.type === "log") {
        // log message
        return `Log: ${task.message}`;
    }
}
tasks.map((task) => {
    console.log(processTask(task));
});
//# sourceMappingURL=Q5.js.map