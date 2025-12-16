let shoppingList = [];

function renderList() {
    let ul = document.getElementById("itemsBelanja");
    ul.innerHTML = "";

    for (let i = 0; i < shoppingList.length; i++) {
        let li = document.createElement("li");
        li.textContent = shoppingList[i];
        ul.appendChild(li);
    }

    document.getElementById("jumlahItem").innerText =
        "Total item: " + shoppingList.length;
}

function tambahItem() {
    let input = document.getElementById("newItem");
    let nilai = input.value.trim();

    if (nilai !== "") {
        shoppingList.push(nilai);
        input.value = "";
        renderList();
    }
}

function hapusItemTerakhir() {
    if (shoppingList.length > 0) {
        shoppingList.pop();
        renderList();
    }
}

renderList();