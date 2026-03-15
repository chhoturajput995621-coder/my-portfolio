let menuIcon =
document.querySelector('#menu-icon');
let navbar =
document.querySelector('nav');

menuIcon.onclick = ()=> {
    navbar.classList.toggle('active');
}

// link click hone par menu close
document.querySelectorAll('nav').forEach(link =>{link.onclick = () =>{
    navbar.classList.remove('active')
        }
})