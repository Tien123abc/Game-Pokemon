const board = document.getElementById('board');

const indexImg = [];
// Create 100 cards with images
for(let i=0; i<100; i++) {
    indexImg[i] = parseInt(i/2)+1; // Create an array of image indices from 1 to 50
}
// Fisher Yates
for(let i=indexImg.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexImg[i], indexImg[j]] = [indexImg[j], indexImg[i]]; // Swap elements
}

for(let i=0; i<100; i++) {
    const card = document.createElement('div');
    const img = document.createElement('img');
    img.src = `./picture/p${indexImg[i]}.png`;
    card.appendChild(img);
    img.classList.add('card-img');
    card.classList.add('card');
    board.appendChild(card);

    card.addEventListener('click', () => {
        if(card.getElementsByTagName("img").length === 0) {
            return; // If the card is already matched, do nothing 
        }
        let selectedCards = document.querySelectorAll('.selected');
    
        if(selectedCards.length==0){
            card.classList.add("selected");
        }else{
            if(selectedCards[0]===card) {
                card.classList.remove("selected");
            }else {
                let img1 = card.getElementsByTagName("img")[0];
                let img2 = selectedCards[0].getElementsByTagName("img")[0];
                if(img1.src === img2.src) {
                    card.innerHTML = '';
                    selectedCards[0].innerHTML = '';
                }
                selectedCards[0].classList.remove("selected");
            }
        }
    });
}
