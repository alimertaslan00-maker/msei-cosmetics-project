// 1. MOBİL MENÜ MANTIĞI
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
});

// 2. STICKY HEADER MANTIĞI (Sayfa kaydırılınca menü değişsin)
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    // Sayfa 50px'den fazla aşağı kaydırıldıysa 'scrolled' sınıfını ekle
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 3. TOAST BİLDİRİM FONKSİYONU (Havalı bildirim)
function showToast(mesaj) {
    const toast = document.getElementById("toast");
    
    // Mesaj içeriğini güncelle
    toast.innerText = mesaj;
    
    // 'show' sınıfını ekle (CSS animasyonu başlar)
    toast.className = "show";
    
    // 3 saniye sonra 'show' sınıfını kaldır (Bildirim kaybolur)
    setTimeout(function(){ 
        toast.className = toast.className.replace("show", ""); 
    }, 3000);
}
