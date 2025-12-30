function openApplicationForm(jobTitle) {
    document.getElementById('applicationModal').style.display = 'block';
    document.getElementById('jobTitle').textContent = jobTitle;
    document.getElementById('positionInput').value = jobTitle;
}

function closeApplicationForm() {
    document.getElementById('applicationModal').style.display = 'none';
    document.getElementById('applicationForm').reset();
}

window.onclick = function(event) {
    const modal = document.getElementById('applicationModal');
    if (event.target == modal) {
        closeApplicationForm();
    }
}

document.getElementById('applicationForm').addEventListener('submit', function(e) {
    alert('Application submitted successfully! We will review your application and get back to you soon.');
});
