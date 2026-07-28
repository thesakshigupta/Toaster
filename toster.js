function toster() {

const text = document.getElementById("textcopy").innerText;
const message = document.getElementById("showtext")

navigator.clipboard.writeText(text).then(() => {
     message.textContent = "copied to clipboard!";

    setTimeout(() => {
         message.textContent = "";
    }, 2000)

})
.catch(err => {
        console.error("Copy failed: ", err);
});

}

