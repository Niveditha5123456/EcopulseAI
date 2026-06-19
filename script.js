let chart;

function calculateCarbon() {

    let transport = Number(document.getElementById("transport").value);
    let electricity = Number(document.getElementById("electricity").value);
    let waste = Number(document.getElementById("waste").value);

    if (
        transport === 0 ||
        electricity === 0 ||
        waste === 0
    ) {
        alert("Please enter all values");
        return;
    }

    let total =
        (transport * 0.21) +
        (electricity * 0.5) +
        (waste * 0.8);

    document.getElementById("result").innerHTML =
        "Estimated CO₂: " + total.toFixed(2) + " kg";

    let score = Math.max(0, 100 - total);

    document.getElementById("score").innerHTML =
        score.toFixed(0);
        localStorage.setItem(
            "carbonScore",
            score.toFixed(0)
        );

    let advice = "";

    if (transport > electricity && transport > waste) {
        advice = "Use public transport or carpool more often.";
    }
    else if (electricity > transport && electricity > waste) {
        advice = "Reduce electricity usage and switch to LED lights.";
    }
    else {
        advice = "Reduce waste and recycle more materials.";
    }

    document.getElementById("aiAdvice").innerHTML =
        advice;

    let progress = Math.min(score, 100);

    document.querySelector(".progress-bar").style.width =
        progress + "%";

    if (chart) {
        chart.destroy();
    }

    const ctx = document
        .getElementById("carbonChart")
        .getContext("2d");

    chart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: [
                "Transport",
                "Electricity",
                "Waste"
            ],
            datasets: [{
                data: [
                    transport,
                    electricity,
                    waste
                ]
            }]
        }
    });
}
function previewPhoto(event) {

    let file = event.target.files[0];

    if(file){

        let reader = new FileReader();

        reader.onload = function(e){

            document.getElementById(
                "profilePreview"
            ).src = e.target.result;

            localStorage.setItem(
                "profilePhoto",
                e.target.result
            );
        };

        reader.readAsDataURL(file);
    }
}


function saveProfile(){

    localStorage.setItem(
        "userName",
        document.getElementById("name").value
    );

    localStorage.setItem(
        "userEmail",
        document.getElementById("email").value
    );

    localStorage.setItem(
        "userCountry",
        document.getElementById("country").value
    );

    alert(
        "Profile Updated Successfully"
    );
}
window.onload = function(){

    let score =
        localStorage.getItem(
            "carbonScore"
        );

    if(score){

        document.getElementById(
            "profileScore"
        ).innerText = score;
    }

    let photo =
        localStorage.getItem(
            "profilePhoto"
        );

    if(photo){

        document.getElementById(
            "profilePreview"
        ).src = photo;
    }

    document.getElementById("name").value =
        localStorage.getItem(
            "userName"
        ) || "";

    document.getElementById("email").value =
        localStorage.getItem(
            "userEmail"
        ) || "";

    document.getElementById("country").value =
        localStorage.getItem(
            "userCountry"
        ) || "";
}
