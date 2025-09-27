let links = document.getElementById('links');
let ul = document.getElementById('ul');


links.onmouseover = function(){
    ul.style.display = 'block';
    links.onmouseout = function(){
        ul.style.display = 'none'
    }

}
