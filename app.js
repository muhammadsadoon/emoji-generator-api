const emojiEl = document.getElementsByClassName("emoji")[0];
const emojiNameEl = document.getElementById("emoji-name");
const emojiCodeEl = document.getElementById("html-code");
const emojiUlEl = document.getElementsByClassName("form-select")[0];
let settingFlage = false;
// urls 
const randomEmojiURL = "https://emojihub.yurace.pro/api/random";

// fetch emoji by url
const fetchEmoji = () => {
    try {
        fetch(randomEmojiURL).then((res) => {
            return res.json();
        }).then((data) => {
            data && changeEmoji(data);
        }).catch((err) => {
            document.getElementById("err-para").innerHTML = "network error";
            setTimeout(()=>{
                document.getElementById("err-para").innerHTML = "";
            },2000)
            throw "network error: check internet first!";
        })
    } catch (err) {
        alert(err);
    }
}

fetchEmoji()
const changeEmoji = (emojiCode) => {
    if (Array.isArray(emojiCode)) {
        // console.log(emojiCode[Math.floor(Math.random() * emojiCode.length)]?.htmlCode[0]);
        emojiEl.innerHTML = emojiCode[Math.floor(Math.random() * emojiCode.length)].htmlCode[0];
    } else {
        emojiEl.innerHTML = emojiCode?.htmlCode[0];
        emojiNameEl.innerHTML = (emojiCode?.name)?.slice(0, (emojiCode?.name).indexOf(","));
        emojiCodeEl.innerHTML = `'${(emojiCode?.htmlCode[0]).slice(1)}'`;
        
    }
}
