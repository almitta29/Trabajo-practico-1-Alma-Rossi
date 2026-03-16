document.addEventListener('DOMContentLoaded', () => {
    console.log("Wiki de Bad Bunny activa.");

    const aside = document.querySelector('aside');
    const fanBtn = document.createElement('button');
    let fans = 0;

    fanBtn.innerHTML = `⭐ Sumar Fan: <span id="fan-count">${fans}</span>`;
    fanBtn.style.marginTop = "15px";
    aside.appendChild(fanBtn);

    fanBtn.addEventListener('click', () => {
        fans++;
        document.getElementById('fan-count').innerText = fans;
    });
});