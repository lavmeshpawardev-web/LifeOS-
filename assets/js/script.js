// const progressFill = document.getElementById('progress-fill');
// const progressText = document.getElementById('progress-text');
// const loaderWrapper = document.getElementById('loader-wrapper');
// const mainContent = document.getElementById('main-content');

// let currentProgress = 0;

// const intervalTime = 25;

// const loadingInterval = setInterval(() => {
//     currentProgress++;

//     progressFill.style.width = `${currentProgress}%`;
//     progressText.innerText = `${currentProgress}%`;

//     if (currentProgress >= 100) {
//         clearInterval(loadingInterval);
//     }
// }, intervalTime);
// setTimeout(() => {
//     loaderWrapper.style.opacity = '0';
//     setTimeout(() => {
//         loaderWrapper.style.display = 'none';
//         mainContent.style.display = 'flex';
//         setTimeout(() => {
//             mainContent.style.opacity = '1';
//             document.body.style.overflow = 'auto';
//         }, 50);

//     }, 500);

// }, 3000);


//clock
function updateClock() {

    const timeDiv = document.querySelector('.Time');
    if (!timeDiv) return;
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; minutes = minutes < 10 ? '0' + minutes : minutes;
    timeDiv.innerHTML = `${hours} : ${minutes} <span> ${ampm} </span>`;
}
updateClock();
setInterval(updateClock, 1000);

const tl = gsap.timeline();

gsap.from(".container-1 h1", {
  y: -50,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
})
gsap.from(".container-1 span", {
  x: -10,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
})

