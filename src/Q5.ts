type TaskType =
  | { type: 'email'; address:string }
  | { type: 'log'; message: string };


const tasks:TaskType[] = [
  { type: "email", address: "test@test.com" },
  { type: "log", message: "User logged in" }
];


function processTask(task: TaskType) {
  if (task.type === "email") {
    // send email
    return `Sent email to ${task.address}`;
  } else if (task.type === "log") {
    // log message
    return `Log: ${task.message}`;
  }
}

tasks.map((task)=>{
    console.log(processTask(task))
})