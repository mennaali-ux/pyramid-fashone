

function validatForm() {
    var name=document.getElementById('name').value;
    var email=document.getElementById('email').value;
    var subject=document.getElementById('subject').value;
    var message=document.getElementById('message').value;
    if (name===""||email===""||subject===""||message==="") {
        alert(' املا كل حاجه يبني وخليك  شاطر')
        return false
        
    }
    if (email.indexOf('@')===-1||email.indexOf('.')===-1) {
        alert('حط اميلبجد الله يسترك')
        return false
        
    }
    return true

    
}


var btntop=document.getElementById('topbtn');
window.onscroll=function(){
    if(document.documentElement.scrollTop>700){
        btntop.style.display='block';
    }
    else{
        btntop.style.display='none'
    }
}
btntop.addEventListener('click',function(){
    window.scroll({
        top:0,
        left:0,
        behavior:'smooth'
    });
});

// main.js
window.addEventListener('scroll', function(){
    const nav = document.querySelector('nav');
    if(window.scrollY > 50){
        nav.classList.add('scrolled');
    } else{
        nav.classList.remove('scrolled');
    }
});


