const rating_list = document.querySelectorAll('.rating_list_item');
const submit_btn = document.querySelector('.btn_submit');
const rating = document.querySelector('.rating');
const result = document.querySelector('.result');
const user_rating = document.getElementById('users_rating');

let selected_rating = null;

// select rating

rating_list.forEach(function(list_item) {
    list_item.addEventListener('click', function(){
        
        rating_list.forEach(function(list_item){
            list_item.classList.remove('active');
        });

        list_item.classList.add('active');

        selected_rating = list_item.textContent
    });

});


submit_btn.addEventListener('click', function(){
    if(selected_rating === null) {
        alert('Please select a rating before submitting.');
    }
    else {
        rating.style.display = 'none';
        result.style.display = 'flex';
        user_rating.innerHTML = selected_rating
    }
})