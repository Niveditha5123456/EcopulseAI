function registerUser(name, email, password) {

    auth.createUserWithEmailAndPassword(email, password)

    .then((userCredential) => {

        const user = userCredential.user;

        return db.collection("users")
        .doc(user.uid)
        .set({
            name: name,
            email: email,
            carbonScore: 0,
            challengesCompleted: 0,
            pointsEarned: 0
        });
    })

    .then(() => {

        alert("Registration Successful");

        window.location.href = "login.html";
    })

    .catch((error) => {

        alert(error.message);
    });
}
function loginUser(email, password) {

    auth.signInWithEmailAndPassword(
        email,
        password
    )

    .then(() => {

        alert("Login Successful");

        window.location.href = "dashboard.html";
    })

    .catch((error) => {

        alert("Invalid Email or Password");
    });
}
function logoutUser() {

    auth.signOut()

    .then(() => {

        window.location.href = "login.html";
    });
}
auth.onAuthStateChanged((user) => {

    if(user){

        console.log(user.email);

    } else {

        console.log("Not logged in");
    }
});