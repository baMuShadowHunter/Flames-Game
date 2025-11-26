

function flames(FirstName, SecondName) {
    let Fn = document.getElementById("text-box-1").value
    let Sn = document.getElementById("text-box-2").value
    FirstName = document.getElementById("text-box-1").value
    SecondName = document.getElementById("text-box-2").value
    if (FirstName === "" || SecondName === "") {
        alert("Please enter both names!");
        return;
    }

    let newArr1 = FirstName.toLowerCase().split("")
    let newArr2 = SecondName.toLowerCase().split("")
    let narr1 = []
    let narr2 = []

    for (i = 0; i < newArr1.length; i++) {
        // if (isNaN(newArr1[i])) {
        //     alert("Don't Enter the Numbers")
        //     return;
        // }
        if (newArr1[i] == " ") {
            continue;
        }
        else {
            narr1.push(newArr1[i])
        }
    }
    for (i = 0; i < newArr2.length; i++) {
        // if (isNaN(newArr2[i])) {
        //     alert("Don't Enter the Numbers")
        //     return;
        // }
        if (newArr2[i] == " ") {
            continue;
        }
        else {
            narr2.push(newArr2[i])
        }
    }
    // console.log(narr1)
    // console.log(narr2)


    for (let i = 0; i < narr1.length; i++) {
        for (let j = 0; j < narr2.length; j++) {
            if (narr1[i] == narr2[j]) {
                narr1.splice(i, 1)
                narr2.splice(j, 1)
                i--
            }
        }
    }
    // ---Formula
    let original = [...narr1, ...narr2].length
    let flame = ["Friends", "Love", "Affection", "Marriage", "Enemy", "Sister"]
    let index = 0;
    while (flame.length > 1) {
        index = (index + original - 1) % flame.length
        flame.splice(index, 1)
    }
    console.log(`flames is :`, flame[0])

    // -------------------------------------------------------

    document.getElementById("result-heading").innerHTML =
        `${Fn} <img src="Assets/children.png" class="gender-icon"> ${Sn}`;

    document.getElementById("result-text").innerHTML = flame[0];
    document.getElementById("overlay").style.display = "flex";
    let icons = document.querySelectorAll(".result-icon");
    icons.forEach(icon => icon.style.display = "none");

    if (flame[0] === "Friends") {
        document.getElementById("icon-friends").style.display = "block";
    } else if (flame[0] === "Love") {
        document.getElementById("icon-love").style.display = "block";
    } else if (flame[0] === "Affection") {
        document.getElementById("icon-affection").style.display = "block";
    } else if (flame[0] === "Marriage") {
        document.getElementById("icon-marriage").style.display = "block";
    } else if (flame[0] === "Enemy") {
        document.getElementById("icon-enemy").style.display = "block";
    } else if (flame[0] === "Sister") {
        document.getElementById("icon-sister").style.display = "block";
    }

}

function closePopup() {
    document.getElementById("overlay").style.display = "none";
}

function refresh() {
    document.getElementById("text-box-1").value = "";
    document.getElementById("text-box-2").value = "";
}