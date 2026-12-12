function getGreeting(hour) {
  if (hour < 12) {
    return "Good Morning!";
  } else if (hour < 18) {
    return "Good Afternoon!";
  } else {
    return "Good Evening!";
  }
}

let greetingBox = document.getElementById("greeting");
let now = new Date();
greetingBox.textContent = getGreeting(now.getHours()) + " Welcome to Course Hub.";
