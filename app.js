
function openTab(id){
document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'))
document.getElementById(id).classList.add('active')
}

function connectAccount(){

let nick=document.getElementById("nickname").value

document.getElementById("profileBox").innerHTML=`
<h3>${nick}</h3>
<p>KD: 2.9</p>
<p>Toplam Maç: 312</p>
<p>Son Kazanılan Skin: Phantom Red</p>
`

document.getElementById("statsBox").innerHTML=`
<p>Kill: 6800</p>
<p>Death: 2300</p>
<p>Headshot: %41</p>
`

document.getElementById("mapBox").innerHTML=`
<li>Erangel</li>
<li>Miramar</li>
<li>Vikendi</li>
`
document.getElementById("analysisBox").innerHTML=`
<p>Pazartesi performansı: Çok iyi</p>
<p>Salı performansı: Orta</p>
<p>Cuma performansı: Zayıf</p>
`
}

function loadNews(){

let news=[
"PUBG Global turnuvası 20 Mayıs'ta başlıyor.",
"Yeni e-spor ligi duyuruldu.",
"Profesyonel oyuncular için yeni ranking sistemi geldi."
]

let html=""

news.forEach(n=>{
html+=`<p>• ${n}</p>`
})

document.getElementById("newsBox").innerHTML=html

}

loadNews()
