document.addEventListener('DOMContentLoaded', function () {
    const signinbtn = document.getElementById('signinbtn');

    if (signinbtn) {
        signinbtn.addEventListener('click', function () {
            alert('환영합니다!')
        });
    }
});