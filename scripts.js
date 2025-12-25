console.log('hellow');

function CreatePencil(name, price, color, company) {
    this.name = name
    this.price = price
    this.color = color
}
CreatePencil.prototype.company = 'Abhya'
CreatePencil.prototype.write = function (text) {
    let h1 = document.createElement('h1')
    h1.textContent = text   
    h1.style.color = this.color
    document.body.append(h1)

}

let pencil1 = new CreatePencil('natarj', 10, 'black', 'nataraj')
let pencil2= new CreatePencil('Doms',10,'red','doms')
let pencil3= new CreatePencil('Apsara',15,'yellow','normal')