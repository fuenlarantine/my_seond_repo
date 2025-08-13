const calculator = document.getElementById("calculator");
const display = document.getElementById("display");

const button  = document.querySelectorAll("button");

button.forEach(btn => {
    btn.onclick = () => {
        const val = btn.textContent;
        if(val=== "=") {
            try{
                display.value = eval(display.value);
            } catch {
                display.value = "Error";
            }
        } else if(val === "c") {
            display.value = "";

        } else {
            display.value += val;
        }
    };
});