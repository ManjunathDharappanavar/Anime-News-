const api_key = 'afa571ca9ac44ae9bb6cb82739746ca4';
const url = 'https://newsapi.org/v2/everything?q=anime&language=en&apiKey=' + api_key;

fetch(url)
.then(response => response.json())
.then(data => {console.log(data)



const constainer = document.getElementById('newsContainer')
data.articles.forEach(article => {
    const div = document.createElement('div');
    div.className = 'article';
    div.innerHTML = `${article.urlToImage ? `<img class="anime-img" src="${article.urlToImage}" alt="news imgae">` : ""}
    <div><h2 class="title">${article.title}</h2>
    <p class="news-desc">${article.description || "No Description"}</p>
    <p><small>Published: ${new Date(article.publishedAt).toLocaleString()}</small></p>
    <a href="${article.url}" target="_blank">Read more</a> </div>
    `
    constainer.appendChild(div)
})
})
.catch(error => console.error("error"))