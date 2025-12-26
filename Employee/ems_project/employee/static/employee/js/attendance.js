document.addEventListener("DOMContentLoaded", () => {
    const checkInInputs = document.querySelectorAll(".checkin");
    const checkOutInputs = document.querySelectorAll(".checkout");

    checkInInputs.forEach((checkIn, index) => {
        checkIn.addEventListener("change", () => {
            if (checkIn.value) {
                checkOutInputs[index].disabled = false;
            } else {
                checkOutInputs[index].disabled = true;
                checkOutInputs[index].value = "";
            }
        });
    });

    checkOutInputs.forEach((checkOut, index) => {
        checkOut.addEventListener("change", () => {
            const checkInTime = checkInInputs[index].value;
            const checkOutTime = checkOut.value;

            if (checkOutTime <= checkInTime) {
                alert("Check-out time must be after Check-in time.");
                checkOut.value = "";
            }
        });
    });
});
