function getJokes(){
    fetch("https://icanhazdadjoke.com/",{
         headers: {
            'Accept': 'application/json'
        }
    })
        .then(response => response.json())
        .then(data => {
         let jokeText=data.joke;   
        document.getElementById('jokes').textContent = jokeText;
        })
    
}

