
function convert() {
    let temp = document.getElementById("temp").value;
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let result;
    let celsius;

    if (temp === "" || !Number.isFinite(Number(temp))) {
        document.getElementById("result").innerHTML = "Enter a valid temperature!";
        return;
    }

    temp = Number(temp);

    if (from === "C")
        celsius = temp;
    else if (from === "F")
        celsius = (temp - 32) * 5 / 9;
    else
        celsius = temp - 273.15;

    if (celsius < -273.15) {
        document.getElementById("result").innerHTML = "Invalid temperature!";
        return;
    }

    if (to === "C")
        result = celsius;
    else if (to === "F")
        result = (celsius * 9 / 5) + 32;
    else
        result = celsius + 273.15;

    document.getElementById("result").innerHTML =
        "Result: " + result.toFixed(2) + " " + to;
}
