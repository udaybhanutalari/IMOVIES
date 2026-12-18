function bookAppointment(doctorName) {
    if (doctorName) {
        window.location.href =
            "appointment.html?doctor=" + encodeURIComponent(doctorName);
    } else {
        window.location.href = "appointment.html";
    }
}