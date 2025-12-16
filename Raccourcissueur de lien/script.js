
async function raccourcir() {
    const long_url = document.querySelector(".long-url").value
    const api_url = 'https://tinyurl.com/api-create.php?url=' + encodeURIComponent(long_url)
    
    try{
        const reponse = await fetch(api_url)
        const shorturl = await reponse.text()
        if(shorturl){
            document.querySelector('.short-link').innerHTML= shorturl
        }else{
            document.querySelector('.short-link').innerHTML = "impossible"
        }
    }catch (error) {
        console.error("Erreur : " + error)
    }
}

function copy() {
    if(long_url){
        const shorturlElement = document.querySelector('.short-link')
        const textToCopy = shorturlElement.textContent

        if (navigator.clipboard) {
            navigator.clipboard.writeText(textToCopy)
                .then(() => {
                    shorturlElement.innerHTML = "Lien copié : " + textToCopy
                })
                .catch(err => {
                    console.error("Erreur lors de la copie : ", err)
                })
        } else {
            // Fallback pour les anciens navigateurs
            const range = document.createRange()
            range.selectNode(shorturlElement)
            window.getSelection().removeAllRanges()
            window.getSelection().addRange(range)
            document.execCommand('copy')
            window.getSelection().removeAllRanges()
            shorturlElement.innerHTML = "Lien copié : " + textToCopy
        }
    }

}