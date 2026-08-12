Function updateDateTime() {
    const now = new Date();

    document.getElementById("datetime").innerHTML =
    "📅 " + now.toLocaleDateString() +
    " | ⏰ " + now.toLocaleTimeString();
}

setInterval(updateDateTime, 1000);

updateDateTime();

function addSubject() {

    let subject =
    document.getElementById("subject").value;

    if(subject === "") {
        alert("Please enter a subject!");
    }
    else {

        document.getElementById("result").innerHTML =
        "✅ Subject Added: " + subject;

        document.getElementById("subject").value = "";
