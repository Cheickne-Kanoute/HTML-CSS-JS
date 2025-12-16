// Code javascript
import {data} from "./data.js"
import {generateDialogHTML, generateProductHTML} from "./fonctions.js"
// affichage des produits

const produitsContenair = document.querySelector('.produits')
const input = document.querySelector('.recherche')


const afficherProduits = (produits) => {
    produits.forEach(produit => {
        const produitHtml = document.createElement('div')
        produitHtml.setAttribute("data-id",produit.id)
        produitHtml.classList.add('carte-produit')
        produitHtml.innerHTML = generateProductHTML(produit)
        produitsContenair.appendChild(produitHtml)
    })
}

afficherProduits(data)

input.addEventListener('keyup', (e) =>{
    const filtre = data.filter((p)=> p.nom.toLowerCase().includes(e.target.value))
    produitsContenair.innerHTML = ""
    if(filtre.length > 0){
        afficherProduits(filtre)
    }
    else{
        const message = document.createElement('h3')
        message.textContent = "Aucun produit trouvé"
        produitsContenair.appendChild(message)
    }
})

const produitexit = (arr, produit)=>{
    const el = arr.find((p) => p.id == produit.id)
    return el ? true : false
}

const dialog = document.querySelector("dialog")

const cartes = document.querySelectorAll('.carte-produit')

        // Initialiser le nombre de produits
const nbreproduit = document.querySelector('.carte .nombre')
let produitcard = []
nbreproduit.textContent = produitcard.length


cartes.forEach((produit) =>{
    produit.addEventListener('click', ()=>{
        const dialogcontenu = document.querySelector('.dialog-menu')
        dialogcontenu && dialogcontenu.remove()
        dialog.showModal()
        const curentproduct = data.filter((p) => p.id == produit.dataset.id)[0]
        const curentproductHTML = document.createElement('section')
        curentproductHTML.classList.add("dialog-menu")
        curentproductHTML.innerHTML = generateDialogHTML(curentproduct)
        dialog.appendChild(curentproductHTML)

        // Changer de couleur
        const couleurs = document.querySelectorAll('.color.change')
        couleurs.forEach((couleur, key) => {
            couleur.addEventListener('click', ()=>{
                const bgimg = document.querySelector('.gauche')
                const colors = ['#ff6b58', '#5f69d5']
                bgimg.style.backgroundColor = colors[key]
                // switch(key){
                //     case 0: 
                //         bgimg.style.backgroundColor = "#ff6b58"
                //     break;
                //     case 1:
                //         bgimg.style.backgroundColor = "#5f69d5"
                //     break;
                //     default:
                //         bgimg.style.backgroundColor = "#ffffff"
                // }
                
            })
        })

        // quantite
        let quantite = document.querySelector('.qte')
        const dec = document.querySelector(".fa-minus")
        const inc = document.querySelector(".fa-plus")
        quantite.textContent = 0
        inc.addEventListener('click',()=>{
            quantite.textContent = parseInt(quantite.textContent) + 1
        })
        dec.addEventListener('click',()=>{
            quantite.textContent = parseInt(quantite.textContent) - 1
        })

        const ajouter = document.querySelector('.ajouter')
        if(produitexit(produitcard, curentproduct)){
            ajouter.textContent = "Effacer du panier"
            ajouter.classList.add("ajoute")
        }
        ajouter.addEventListener('click', ()=>{
            if(produitexit(produitcard, curentproduct)){
                ajouter.textContent = "Ajouter au panier"
                ajouter.classList.remove("ajoute")
                nbreproduit.textContent = produitcard.length - 1
                produitcard.splice(curentproduct)
                quantite.textContent = 0
            }else{
                produitcard.push(curentproduct)
                ajouter.classList.add("ajoute")
                ajouter.textContent = "Effacer du panier"
                nbreproduit.textContent = produitcard.length
                quantite.textContent = 1
            }
        })
    })

})

const close = document.querySelector('.close')
close.addEventListener('click', ()=>{
    dialog.close()
})


