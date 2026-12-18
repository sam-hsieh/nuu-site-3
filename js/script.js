const nav=document.querySelector('nav');
const links=nav.querySelectorAll('a');
let currentUrl=window.location.href;

// 首頁網址結尾是 /，補上 index.html 才對得到導覽列的連結
if (currentUrl.endsWith('/')) {
    currentUrl += 'index.html';
}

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