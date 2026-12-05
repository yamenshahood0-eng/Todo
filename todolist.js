const inp = document.getElementById("input");
const add = document.getElementById("add");
const ul = document.querySelector("ul");

let edit = null;
add.addEventListener("click", () => {
    const result = inp.value.trim();
    if (edit !== null && result !== "") {
        edit.firstChild.nodeValue = result;
        edit = null;
        inp.value = "";
        add.innerHTML = "+ Add";

    }
    else {
        if (result === "") { alert("Add your Tasks") }
        else {
            const li = document.createElement("li");
            li.innerHTML = result;
            ul.appendChild(li);

            const span1 = document.createElement("span");
            span1.innerHTML = "\u00d7"
            li.appendChild(span1);
            const span2 = document.createElement("span");
            span2.innerHTML = "\u270F\uFE0F";
            li.appendChild(span2);
            const span3 = document.createElement("span");
            span3.innerHTML = "\u2713";
            li.appendChild(span3);

            span1.addEventListener("click", () => {
                li.remove();
            });


            span2.addEventListener("click", () => {
                add.textContent = "Save";
                inp.value = li.firstChild.nodeValue;
                edit = li;
                inp.focus();
            })
            span3.addEventListener("click", () => {
                span3.classList.toggle("checked");
                li.classList.toggle("done");

            })

        }
    }
    inp.value = "";
});
