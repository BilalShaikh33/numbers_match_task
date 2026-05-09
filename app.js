function checkMatch() {

    var a = document.getElementById("input1").value;
    var b = document.getElementById("input2").value;

    var arr1 = a.split("");
    var arr2 = b.split("");

    var match = "";

    for (var i = 0; i < arr1.length; i++) {
        for (var j = 0; j < arr2.length; j++) {
            if (arr1[i] == arr2[j]) {
                if (match.indexOf(arr1[i]) === -1) {
                    match += arr1[i] + " ";
                }
            }
        }
    }

    var result = document.getElementById("result");

    if (match === "") {
        result.innerHTML = " No match found";
        result.className = "error";
    } else {
        result.innerHTML = " Same digits: " + match;
        result.className = "success";
    }

}