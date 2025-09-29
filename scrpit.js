const search=document.getElementById('search');
const submit=document.getElementById('submit')

const img = document.querySelector('img');
  fetch(`https://api.giphy.com/v1/gifs/translate?api_key=JGzhvawF2XAGJmWRWJNI6mP1jibyLjQv&s=cats`)
    .then(function(response) {
      return response.json();
    })
    .then(function(response) {
      img.src = response.data.images.original.url;
    });


submit.addEventListener('click', function(){
    let input='';
    if(search.value===''){
        input='cats';
    }else{
        input=search.value;
    }
    fetch(`https://api.giphy.com/v1/gifs/translate?api_key=JGzhvawF2XAGJmWRWJNI6mP1jibyLjQv&s=${input}`)
    .then(function(response) {
      return response.json();
    })
    .then(function(response) {
      img.src=response.data.images.original.url;
    });
})