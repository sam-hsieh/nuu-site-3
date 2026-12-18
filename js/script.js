const nav=document.querySelector('nav');
const links=nav.querySelectorAll('a');
const currentUrl=window.location.href;

links.forEach(link => {
    if (link.href === currentUrl) {
        link.classList.add('active');
    }
});

// 手機版漢堡選單：點按鈕切換 nav 的 open class
const menuToggle = nav.querySelector('.menu-toggle');
menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
});