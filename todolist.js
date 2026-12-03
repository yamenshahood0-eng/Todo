const creat = document.getElementById("creat");
const test = document.getElementById("inp");
const ul = document.querySelector("ul");
let edit = null;

creat.addEventListener("click", () => {
    const result = test.value.trim();
    if (edit !== null && result !== "") {
        edit.textContent = result;
        edit = null;
        test.value = "";
      creat.textContent="+ Add";

    }

    else {

        if (result !== "") {
            const li = document.createElement("li");
            const del = document.createElement("button");
            del.innerHTML = "Delet";
            del.classList.add("del")
            const update = document.createElement("button");
            update.innerHTML = "Update";
            update.classList.add("Update")
            let span = document.createElement("span");
            span.textContent = result;
            ul.appendChild(li);
            li.append(span);
            li.append(del);
            li.append(update);
            del.addEventListener("click", () => {
                  creat.textContent="+ Add";
                li.remove();
                test.value = "";
                if (edit === span) {
                    edit = null;
                    test.value = "";
                }
            });
            update.addEventListener("click", () => {
                creat.textContent="Save";
                test.value = span.textContent;
                edit = span;
                test.focus();
            });
            test.value = "";
        }
    }
});