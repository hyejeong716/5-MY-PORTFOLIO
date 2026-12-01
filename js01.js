const profileIntro = document.querySelector('.profile_intro');


// 모바일 터치 대응
profileIntro.addEventListener('click', () => {

    if (window.matchMedia('(hover: none)').matches) {
        profileIntro.classList.toggle('revealed');
    }

});


// 다음 화면 이동
const nextLink = document.querySelector('.next_link');

if (nextLink) {

    nextLink.addEventListener('click', (e) => {

        e.preventDefault();

        document.querySelector('#career').scrollIntoView({
            behavior: 'smooth'
        });

    });

}