// Dark Mode Toggle with Persistence
const toggle = document.getElementById('theme-toggle');
const icon = toggle.querySelector('i');
if(localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    icon.classList.replace('fa-moon','fa-sun');
}

toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    icon.classList.toggle('fa-moon');
    icon.classList.toggle('fa-sun');
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

// Fade-in Animation
const elements = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('visible');
        }
    });
});
elements.forEach(el => observer.observe(el));

// Contact Form (Frontend Alert)
document.getElementById('contact-form').addEventListener('submit', (e)=>{
    e.preventDefault();
    alert('Your message has been sent!');
});

// Modal for Screenshots
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');

function openModal(img){
    modal.style.display = 'flex';
    modalImg.src = img.src;
}

function closeModal(){
    modal.style.display = 'none';
}
