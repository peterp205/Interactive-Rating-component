const form = document.querySelector('.ratings');
const rate = document.querySelector('.rate');
const ratingNumbers = document.querySelectorAll('.rating-button');
const submit = document.querySelector('#submit');
const thankyou = document.querySelector('.thankyou');
const selectedRating = document.querySelector('#selected-rating');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const rating = [...ratingNumbers].find(rating => rating.checked);
   console.log(ratingNumbers);
    selectedRating.textContent = rating.value;
    console.log(rating.value);
    rate.classList.add('hidden');
    thankyou.classList.remove('hidden');
});