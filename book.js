function dark() {
    document.body.classList.toggle("dark");
}

const form = document.getElementById("bookingForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const car = document.getElementById("cars").value.trim();
    const date = document.getElementById("date").value.trim();
    const time = document.getElementById("time").value.trim();

    const nameError = document.getElementById("nameError");
    const phoneError = document.getElementById("phoneError");
    const carError = document.getElementById("selectError");
    const dateError = document.getElementById("dateError");
    const timeError = document.getElementById("timeError");

    nameError.textContent = "";
    phoneError.textContent = "";
    carError.textContent = "";
    dateError.textContent = "";
    timeError.textContent = "";

    let valid = true;

    if (name === "") {
        nameError.textContent = "Name is required";
        valid = false;
    }

    const phoneRegex = /^[0-9]{11}$/;
    if (!phoneRegex.test(phone)) {
        phoneError.textContent = "Write Phone Number (11 digits)";
        valid = false;
    }

    if (car === "") {
        carError.textContent = "Car is required";
        valid = false;
    }

    if (date === "") {
        dateError.textContent = "Date is required";
        valid = false;
    }

    if (time === "") {
        timeError.textContent = "Time is required";
        valid = false;
    }

    if (valid) {
        const bookingData = {
            name: name,
            phone: phone,
            car: car,
            date: date,
            time: time
        };


        alert("Booked successfully");
        form.reset();
    }
});
