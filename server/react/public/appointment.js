const params = new URLSearchParams(window.location.search);

const selectedDoctor = params.get("doctor");

const doctorInput = document.getElementById("doctorName");

if (doctorInput && selectedDoctor) {
    doctorInput.value = selectedDoctor;
}