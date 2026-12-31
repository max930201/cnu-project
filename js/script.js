console.log("有載入js");
/*進網頁輸入姓名的prompt區塊 */
let username = "";
while (username === "") {
  username = window.prompt("請輸入姓名:");
  if (username === null)
    username = "您好";
  username = username.trim()// ⚠️trim() 刪掉首尾空白；若全是空白，刪完 username 會變成 ""，回到 while 檢查 username === "" 成立，就會再問一次
}
console.log(`hello ${username}`);
/*秀出現在時間 */
function showTime() {
  document.getElementById("currentTime").textContent = new Date().toLocaleString("zh-TW", { timeZone: "Asia/Taipei" });
}
showTime();
setInterval(showTime, 1000);

function showClock() {
  const now = new Date();
  $("#now_time").text("現在時間：" + now.toLocaleString("zh-TW"));
  const hour = now.getHours();
  let word = "";
  if (hour >= 5 && hour <= 11) {
    word = "早安";
  } else if (hour >= 12 && hour <= 13) {
    word = "午安";
  } else if (hour >= 14 && hour <= 17) {
    word = "下午好";
  } else {
    word = "晚安";
  }
    $("#showmessage").text(`${word}，${username}，歡迎來到瑞勳、昱昀、婕妤的期末網頁！`);
}
showClock();
setInterval(showClock, 1000);


//可以省去下面繁瑣的寫法，若沒有css就打""變成空字串就好
function showCode(num, html, css, js) {
  $("#html_content" + num).text(html);
  $("#css_content" + num).text(css);
  $("#js_content" + num).text(js);
}

/*導覽列頁籤的js*/
$('.tab-btn').on('click', function () {
  let targetTab = $(this).data('tab');
  console.log(targetTab)
  //移除當下標籤的屬性(移除active屬性)
  $('.tab-btn').removeClass('active');
  $('.tab-content').removeClass('active');
  //加入activbe屬性到當下按的按鈕
  $(this).addClass('active');
  $('#' + targetTab).addClass('active');
  $(window).scrollTop(0); //切換頁籤#bar就到最左邊，從頭開始
});

/*切換深色模式、淺色模式主題的js*/
function updateThemeText() {
  if ($("body").hasClass("dark")) {
    $("#toggleTheme").text("切換淺色主題");
  } else {
    $("#toggleTheme").text("切換深色主題");
  }
}
if (localStorage.getItem("theme") === "dark") {  //用localStorage儲存樣式(有沒有dark這個class)
  $("body").addClass("dark");
}
updateThemeText(); //隨著加上、移除css改變文字
$("#toggleTheme").on("click", function () {
  $("body").toggleClass("dark");                          /*三元運算子*/
  localStorage.setItem("theme", $("body").hasClass("dark") ? "dark" : "light");
  updateThemeText();
});


/*==========期中練習示範開始========== */
$('#html_content02').text(`<p id="currentTime"></p>
 <p id="Number"></p>`);
$('#css_content02').text(`body{
  padding: 25px;
}
.title {
	color: #5C6AC4;
}
#Number{
  font-weight: bold;
  font-style: italic;
}`);
$('#js_content02').text(`function showTime() {
  document.getElementById('currentTime').textContent =
    new Date().toLocaleString("zh-TW", { timeZone: "Asia/Taipei" });
  document.getElementById('Number').innerHTML = "M1309008";
}
showTime();
setInterval(showTime, 1000);`)
$('#scnum').text('M1309008')


$('#html_content03').text(`<p id="currentTime"></p>
<p id="Number"></p>`)
$('#css_content03').text(`body{
  padding: 25px;
}
.title {
	color: #5C6AC4;
}
#Number{
  font-weight: bold;
  font-style: italic;
}`)
$('#js_content03').text(`
function showTime() {
	document.getElementById('currentTime').innerHTML = new Date().toUTCString();
    document.getElementById("Number").innerHTML="M1309008";
}

showTime();
setInterval(function () {
	showTime();
  const d = new Date();
  let Number=document.getElementById("Number")
  let minutes = d.getMinutes();
  if (minutes%2==0){
    Number.style.color="white" 
    Number.style.backgroundColor="green"
  }
  else{
    Number.style.color="black"
    Number.style.backgroundColor="yellow"
  }
}, 1000)`);

function showTimebox() {
  document.getElementById('scnum02').innerHTML = new Date().toLocaleString("zh-TW", { timeZone: "Asia/Taipei" });
}

showTimebox();
setInterval(function () {
  showTimebox();
  const d = new Date();
  let timeBox = document.getElementById("scnum02")
  let minutes = d.getMinutes();
  if (minutes % 2 == 0) {
    timeBox.style.color = "white"
    timeBox.style.backgroundColor = "green"
  }
  else {
    timeBox.style.color = "black"
    timeBox.style.backgroundColor = "yellow"
  }
}, 1000);

$('.accordion-title').on('click', function () {
  $(this).next('.accordion-content').slideToggle();
});

$("#html_content04").text(`
<button id="myBtn">Try it</button>
<button id="myBtn02">Try it again</button>
<p id="demo02"></p>
<p id="demo"></p>`);
$("#js_content04").text(`const element = document.getElementById("myBtn");
element.addEventListener("click", myFunction);
function myFunction(){
    if (document.getElementById("demo").innerHTML == ""){
    document.getElementById("demo").innerHTML = "Hello World";}
    else{
    document.getElementById("demo").innerHTML = "";}
}

const element02 = document.getElementById("myBtn02");
element02.addEventListener("click", myFunction02);
function myFunction02() {
    if (document.getElementById("demo02").innerHTML == ""){
    document.getElementById("demo02").innerHTML = "Hello From The Other Side";}
    else{
    document.getElementById("demo02").innerHTML = "";}
}`);
const element = document.getElementById("myBtn");
element.addEventListener("click", myFunction);
function myFunction() {
  if (document.getElementById("demo").innerHTML == "") {
    document.getElementById("demo").innerHTML = "Hello World";
  }
  else {
    document.getElementById("demo").innerHTML = "";
  }
}

const element02 = document.getElementById("myBtn02");
element02.addEventListener("click", myFunction02);

function myFunction02() {
  if (document.getElementById("demo02").innerHTML == "") {
    document.getElementById("demo02").innerHTML = "Hello From The Other Side";
  }
  else {
    document.getElementById("demo02").innerHTML = "";
  }
}

$('#openModal').on('click', function () {
  $('#myModal').fadeIn();
});

$('#closeModal, #myModal').on('click', function (e) {
  if (e.target === this) {
    $('#myModal').fadeOut();
  }
});



$('#html_content05').text(`<p id="myid"></p>`)
$('#js_content05').text(`$('#myid').text('M1309008')`)
$("#myid").text("M1309008")


$("#demo03").text("M1309008")
$('#html_content06').text(`<p id="demo03"></p>
<button id="btn1">按我轉文字</button>`)
let elemt = document.getElementById("btn1");
function myfunc02() {
  if ($("#demo03").text() == 'M1309008') {
    $("#demo03").text('不要問我從哪裡來')
  }
  else {
    $("#demo03").text('M1309008')
  }
}
elemt.addEventListener("click", myfunc02);

$('#js_content06').text(`$("#demo03").text("M1309008")
let elemt = document.getElementById("btn1");
function myfunc02(){
  if ($("#demo03").text() == 'M1309008'){
  $("#demo03").text('不要問我從哪裡來')}
 else{
  $("#demo03").text('M1309008')
}
}
elemt.addEventListener("click",myfunc02);`)


$("#html_content07").text(`<p id="demo07-1"></p>
<div id="demo07-2"></div>`)
$("#js_content07").text(`$("#demo07-1").text("M1309008")
$("#demo07-2").html(\`<h1>這是html的< h1 >標籤</h1>\`)
// ⚠️ .html()裡的反引號是用"\\"來跳脫反引號的功能(結束標籤)`)
$("#demo07-1").text("M1309008")
$("#demo07-2").html(`<h1>這是html的< h1 >標籤</h1>`)


$("#html_content08").text(`<button id="btn08">Hover Me</button>`);
$('#js_content08').text(`$("#btn08").mouseenter(function(){
  $(this).css('backgroundColor','red');
})
$("#btn08").mouseleave(function(){
  $(this).css('backgroundColor','aliceblue')
})`);
$("#btn08").mouseenter(function () {
  $(this).css('backgroundColor', 'red');
})
$("#btn08").mouseleave(function () {
  $(this).css('backgroundColor', 'aliceblue')
})


$("#html_content09").text(`<div style="text-align: center;">
  <button id="btn09">Press this button plz</button></div>`);
$("#js_content09").text(`//點按鈕淡入淡出
  $("#btn09").on('click',function(){
  $(this).fadeOut(5000);
  $(this).fadeIn(10000);
})`)
$("#btn09").on('click', function () {
  $(this).fadeOut(5000);
  $(this).fadeIn(10000);
})

$("#html_content10").text(`<button id="btn10">普通隱藏</button>
<button id="btn11">toggle隱藏</button>
<button id="btn12">改變文字樣式</button>
<p id="news">選戰倒數！民進黨台北市長候選人沈伯洋今（11/15）
晚在關渡宮前河岸廣場進行宣講，現場晚間9點11分，喊出已超過10萬人 、42艘洋流號。
身兼黨主席總統賴清德大讚，海陸大會師，人山人海，創下歷史紀錄，規模更勝於任何一場總統大選，連世界都讚嘆台灣。
賴清德致詞就提到，今天是沈伯洋跟沈夫人曾心慧結婚紀念日。
先用熱情掌聲祝賀他們結婚紀念日快樂，感謝曾心慧把心愛的老公獻出來，
也感謝沈伯洋在結婚紀念日跟大家一起度過。</p>
`)
$("#css_content10").text(`#news{
    color: darkgoldenrod;
    font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Lucida Sans', Arial, sans-serif;
}`)
$("#js_content10").text(`
  let count = 0
$("#btn10").on("click",function(){
    count++
    if (count % 2 == 0){
      $("#news").fadeIn(1000);
      $(this).text("普通隱藏");   // 顯示文章時，按鈕改回「普通隱藏」
    }
    else{
      $("#news").fadeOut(1000);
      $(this).text("展開文章");
    }
});

$('#btn11').on('click',function(){
  const $btn = $(this);
  $('#news').toggle('slow', function(){   // 速度與 easing 要分開寫；動畫結束後再判斷文字
    $btn.text($(this).is(':visible') ? 'toggle隱藏' : 'toggle展開文章');
  });
});

let count02 = 0
$("#btn12").on('click',function(){
  count02++
  if (count02 % 2==0){
    $("#news").removeClass("news02");
  }
  else{
    $("#news").addClass("news02");
  };
  
})
`);
let count = 0
$("#btn10").on("click", function () {
  count++
  if (count % 2 == 0) {
    $("#news").fadeIn(1000);
    $(this).text("普通隱藏");   // 顯示文章時，按鈕改回「普通隱藏」
  }
  else {
    $("#news").fadeOut(1000);
    $(this).text("展開文章");
  }
});

$('#btn11').on('click', function () {
  const $btn = $(this);
  $('#news').toggle('slow', function () {   // 速度與 easing 要分開寫；動畫結束後再判斷文字
    $btn.text($(this).is(':visible') ? 'toggle隱藏' : 'toggle展開文章');
  });
});

let count02 = 0
$("#btn12").on('click', function () {
  count02++
  if (count02 % 2 == 0) {
    $("#news").removeClass("news02");
  }
  else {
    $("#news").addClass("news02");
  };

})

$("#html_content11").text(`<div style="text-align: center;">
  <button id="btn13">點擊切換樣式</button></div>`)
$("#css_content11").text(`.btn-active {
 background-color: #4CAF50;
 color: white;
 border: none;
 padding: 10px 20px;
 border-radius: 5px;
}`)
$(`#js_content11`).text(`$('#btn13').on('click', function() {
    $(this).toggleClass('btn-active');
    if ($(this).hasClass('btn-active')) {
    $(this).text('已啟用狀態');
    } else {
    $(this).text('點擊切換樣式');
    }
});`)
$('#btn13').on('click', function () {
  $(this).toggleClass('btn-active');
  if ($(this).hasClass('btn-active')) {
    $(this).text('已啟用狀態');
  } else {
    $(this).text('點擊切換樣式');
  }
});

$("#html_content12").text(`<div class="accordion-item">
    <div class="accordion-title02">常見問題：如何使用 slideToggle？</div>
    <div class="accordion-content02">slideToggle() 可以自動根據當前狀態切
    換展開與收合動畫。</div>
    </div>`);
$(`#css_content12`).text(`.accordion-title02 {
background-color: #f1f1f1;
padding: 12px;
cursor: pointer;
font-weight: bold;
}
.accordion-content02 {
display: none;
padding: 12px;
border: 1px solid #f1f1f1;
}`);
$(`#js_content12`).text(`$('.accordion-title02').on('click', function() {
$(this).next('.accordion-content02').slideToggle();
});`);
$('.accordion-title02').on('click', function () {
  $(this).next('.accordion-content02').slideToggle();
});


$("#html_content13").text(`<div class="tab-buttons">
        <button class="tab-btn02 active" data-tab="tab10">頁籤 1</button>
        <button class="tab-btn02" data-tab="tab20">頁籤 2</button>
        <button class="tab-btn02" data-tab="tab30">頁籤 3</button>
        <button class="tab-btn02" data-tab="tab40">頁籤 4</button>
</div>
<div class="tab-container">
    <div id="tab10" class="tab-content02 active">這裡是頁籤 1 的內容</div>
    <div id="tab20" class="tab-content02">這裡是頁籤 2 的內容</div>
    <div id="tab30" class="tab-content02">這裡是頁籤 3 的內容</div>
    <div id="tab40" class="tab-content02">這裡是頁籤 4 的內容</div>
</div>`)
$("#css_content13").text(`.tab-btn02.active {
 background-color: white;
 color: black;
}
.tab-content02 {
 display: none;
 padding: 15px;
 margin-top: 5px;
}
.tab-content02.active {
 display: block;
}`)
$("#js_content13").text(`$('.tab-btn02').on('click', function() {
 let targetTab = $(this).data('tab');
    console.log(targetTab)
    //移除當下標籤的屬性(移除active屬性)
 $('.tab-btn02').removeClass('active');
 $('.tab-content02').removeClass('active');
    //加入active屬性到當下按的按鈕
 $(this).addClass('active');
 $('#' + targetTab).addClass('active');
});`)
$('.tab-btn02').on('click', function () {
  let targetTab = $(this).data('tab');
  console.log(targetTab)
  //移除當下標籤的屬性(移除active屬性)
  $('.tab-btn02').removeClass('active');
  $('.tab-content02').removeClass('active');
  //加入activbe屬性到當下按的按鈕
  $(this).addClass('active');
  $('#' + targetTab).addClass('active');
});



$("#html_content14").text(`<button id="openModal11">開啟燈箱</button>
    <button id="openModal12">開啟燈箱02</button>
    <div id="myModal03" class="modal">
        <div class="modal-body">
            <span id="closeModal03" class="close">&times;</span>
            <p>這是燈箱彈出視窗的內容！</p>
        </div>
    </div>
    <div id="myModal04" class="modal">
        <div class="modal-body">
            <span id="closeModal04" class="close">&times;</span>
            <p>這是燈箱彈出視窗的內容！</p>
            <img src="images/pic01.jpg" style="max-width: 100%;">
        </div>
    </div>`);
$("#css_content14").text(`.modal {
 display: none;
 position: fixed;
 top: 0; left: 0;
 width: 100%; height: 100%;
 background-color: rgba(0,0,0,0.5);
}
.modal-body {
 background-color: #fff;
 margin: 15% auto;
 padding: 20px;
 width: 300px;
 position: relative;
 border-radius: 8px;
}
.close {
 position: absolute;
 right: 10px; top: 5px;
 font-size: 20px;
 cursor: pointer;
}`);
$("#js_content14").text(`$('#openModal11').on('click', function() {
    $('#myModal03').fadeIn();
});

$('#closeModal03, #myModal03').on('click', function(e) {
    if (e.target === this) {
        $('#myModal03').fadeOut();
    }
});

$('#openModal12').on('click', function() {
    $('#myModal04').fadeIn();
});

$('#closeModal04, #myModal04').on('click', function(e) {
    if (e.target === this) {
        $('#myModal04').fadeOut();
    }
});`);
$('#openModal11').on('click', function () {
  $('#myModal03').fadeIn();
});

$('#closeModal03, #myModal03').on('click', function (e) {
  if (e.target === this) {
    $('#myModal03').fadeOut();
  }
});

$('#openModal12').on('click', function () {
  $('#myModal04').fadeIn();
});

$('#closeModal04, #myModal04').on('click', function (e) {
  if (e.target === this) {
    $('#myModal04').fadeOut();
  }
});


// ===== 2026/11/3 返回頂部按鈕：顯示給人複製的範例碼 =====
$('#html_content15').text(`<p class="arc">Lorem ipsum dolor sit amet consectetur adipisicing elit.<br>
Corporis recusandae quae quos natus asperiores libero,<br>
sequi porro reiciendis nisi voluptates error eligendi<br>
dignissimos modi sit assumenda autem? Corporis minima,<br>
eveniet distinctio quod asperiores quam rem! Et eos enim <br>
eveniet distinctio quod asperiores quam rem! Et eos enim <br>
nulla, quis sint ad harum, expedita laborum, alias excepturi <br>
aliquid. Itaque quidem eaque deleniti sed consectetur voluptatem,<br>
explicabo eius quam aut. Magnam, accusantium error sint porro <br>
consectetur saepe, tempora non iste, ad atque quasi. <br>
Voluptates repellat eveniet voluptatum pariatur corporis <br>
saepe consequatur porro veritatis necessitatibus sunt recusandae<br>
alias libero magnam nemo, laudantium omnis veniam sequi deleniti!<br>
Similique ut repellat suscipit minima at?</p>
<button id="backToTop">↑</button>`);
$('#css_content15').text(`#backToTop {
 display: none;          /* 一開始先隱藏，捲動超過 200px 才由 JS 淡入 */
 position: fixed;
 bottom: 20px;
 right: 20px;
 padding: 10px 15px;
 background-color: #333;
 color: #fff;
 border: none;
 border-radius: 50%;
 cursor: pointer;
}
.arc{
    font-size: 50px;
}`);
$('#js_content15').text(`$(window).on('scroll', function() {
 if ($(this).scrollTop() > 200) {
 $('#backToTop').fadeIn();
 } else {
 $('#backToTop').fadeOut();
 }
});
$('#backToTop').on('click', function() {
 $('html, body').animate({ scrollTop: 0 }, 500);
});`);

// 2026/11/3 返回頂部按鈕：頁面上實際運作的程式碼
$(window).on('scroll', function () {

  //console.log('已捲動', $(window).scrollTop());
  //console.log('innerhright', $(window).innerHeight());
  //console.log('doc_height', $(document).height());

  let scrolled = $(window).scrollTop();
  let windowheight = $(window).innerHeight();
  let doc_height = $(document).height();
  let percent = scrolled / (doc_height - windowheight) * 100;
  //console.log(percent);
  $('#bar').css('width', percent + '%');

  if (scrolled + windowheight >= doc_height - 300) {
    $('#backToTop').fadeIn();
  } else {
    $('#backToTop').fadeOut();
  }
});
$('#backToTop').on('click', function () {
  $('html, body').animate({ scrollTop: 0 }, 500);
});

$("#html_content16").text(`<textarea id="userInput" placeholder="請輸入內容..."></textarea>
<div>目前字數：<span id="charCount">0</span>/100</div>`)
$("#css_content16").text(`textarea {
width: 100%;
height: 80px;
padding: 8px;
}
.limit-exceeded {
color: red;
font-weight: bold;
}`);
$("#js_content16").text(`$('#userInput').on('input', function() {
    let len = $(this).val().length;
$('#charCount').text(len);
    if (len > 100) {
$('#charCount').addClass('limit-exceeded');
    }   
    else {
$('#charCount').removeClass('limit-exceeded');
    }
    });`)
/*==========期中練習示範結束========== */



/*留言板JS*/
$('#userInput').on('input', function () {
  let len = $(this).val().length;
  $('#charCount').text(len);
  if (len > 100) {
    $('#charCount').addClass('limit-exceeded');
  }
  else {
    $('#charCount').removeClass('limit-exceeded');
  }
});

/*複製程式碼功能鍵*/
$(`pre`).append('<button class="copy-btn">複製</button>');
$('.copy-btn').on('click', function () {
  let btn = $(this);
  btn.text("已複製");
  navigator.clipboard.writeText(btn.siblings('code').text());
  setTimeout(function () {
    btn.text('複製')
  }, 1500);
});

/*前端網頁開發--display的JS開始*/
$("#options").on("change", function () {
  let value = $(this).val();
  $("#demo-lab").css("display", value);
  if (value === "flex") {
    $(".excss").css("display", "block");
  } else {
    $(".excss").css("display", value);
  }
  $("#css-code").text(`#demo-lab { display: ${value}; }`);
  /* 依選到的display值，切換 introduce-lab 區塊的說明文字（用 switch 取代多個 else if） */
  switch (value) {
    case "block":
      $("#introduce-lab").html(`<h2 style='background-color: gray; padding-left: 5px; color: white'>特性</h2>
        <ul><li>block會將元素<span style='color: red;'>垂直排列</span></li>
            <li>一個元素就佔一排的空間</li>
            <li>改變寬高的方式<code>width: 200px;</code></li>
            <li>水平對齊
              <ol>
                  <li>居左對齊:<code>margin-right: auto;</code></li>
                  <li>居中對齊:<code>margin-left: auto;</code><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<code>margin-right: auto;</code></li>
                  <li>居右對齊:<code>margin-left: auto;</code></li>
              </ol></li>
        </ul>
        <ul><li>垂直對齊</li>
              <ol><li>靠上:<code>預設</code></li>
              <li>居中:<code>align-content: center;</code></li>
              <li>靠下:<code>align-content: end;</code></li>
              <li>寫在哪:垂直對齊寫<span style='color: red'>外層容器(要有高度)</span> <span style='color:black'>；</span>水平對齊寫在<span style="color: red;">子元素(要有width）</span></li></ol></li></ul>`);
      break;
    case "flex":
      $('#introduce-lab').html(`<h2 style='background-color: gray; padding-left: 5px; color: white'>特性</h2>
        <ul><li>flex預設元素<span style='color: red;'>水平排列</span></li>
            <li>空間不夠預設縮小，不換行</li>
            <li>改變寬高的方式<code>width: 200px;</code></li>
            <li>水平對齊
              <ol>
                  <li>居左對齊:<code>justify-content: flex-start;</code></li>
                  <li>居中對齊:<code>justify-content: center;</code></li>
                  <li>居右對齊:<code>justify-content: flex-end;</code></li>
              </ol></li>
        </ul>
        <ul><li>垂直對齊
              <ol>
                <li>靠上:<code>align-items: flex-start;</code></li>
                <li>居中:<code>align-items: center;</code></li>
                <li>靠下:<code>align-items: flex-end;</code></li>
                <li>寫在哪:<span style="color: red;">外層容器</span></li>
              </ol></li></ul>`);
      break;
    case "inline-block":
      $('#introduce-lab').html(`<h2 style='background-color: gray; padding-left: 5px; color: white'>特性</h2>
        <ul><li>元素<span style='color: red;'>水平排列</span></li>
            <li>空間不夠整盒換行</li>
            <li>改變寬的方式<code>width: 200px;</code> &nbsp;改變高的方式<code>height: 100px;</code></li>
            <li>水平對齊
              <ol>
                  <li>居左對齊:<code>text-align: left;</code></li>
                  <li>居中對齊:<code>text-align: center;</code></li>
                  <li>居右對齊:<code>text-align: right;</code></li>
              </ol></li>
        </ul>
        <ul><li>垂直對齊
              <ol>
                <li>靠上:<code>vertical-align: top;</code></li>
                <li>居中:<code>vertical-align: middle;</code></li>
                <li>靠下:<code>vertical-align: bottom;</code></li>
                <li>寫在哪:<code> text-align </code>寫在<span style="color: red">外層容器</span>，<code> vertical-align </code> 寫在<span style="color: red">自己</span></li>
              </ol></li></ul>`);
      break;
    case "none":
      $('#introduce-lab').html(`<h2 style='background-color: gray; padding-left: 5px; color: white'>特性</h2>
        <ul><li>元素是<span style='color: red;'>隱藏</span>的</li>
            <li>看不見元素也不占空間</li>
            <li>改變寬高也看不出來</li>
            <li>display: none、visibility: hidden與opacity:0的差別</li></ul>
            <table>
                <tr>
                  <th>比較項目</th>
                  <th>display: none</th>
                  <th>visibility: hidden</th>
                  <th>opacity: 0</th>
                </tr>
                <tr>
                  <td>看得見嗎?</td>
                  <td>❌</td>
                  <td>❌</td>
                  <td>❌</td>
                </tr>
                <tr>
                    <td>佔空間嗎?</td>
                    <td>❌</td>
                    <td>✅</td>
                    <td>✅</td>
                </tr>
                <tr>
                  <td>能被點擊嗎?</td>
                  <td>❌</td>
                  <td>❌</td>
                  <td>✅</td>
                </tr>
                <tr>
                  <td>子元素能單獨顯示嗎?</td>
                  <td>❌</td>
                  <td>✅(子元素設 visibility: visible）</td>
                  <td>❌</td>
                </tr>
                <tr>
                  <td>螢幕閱讀器讀得到嗎?</td>
                  <td>❌</td>
                  <td>❌</td>
                  <td>✅</td>
                </tr>
                <tr>
                  <td>js量得到寬高嗎?</td>
                  <td>❌(量到0)</td>
                  <td>✅</td>
                  <td>✅</td>
                </tr>   
            </table>
        `);
      break;
  }
});
/*為了避免剛進網頁時#introduce-lab 的說明區是空的，所以在載入網頁時就先執行一次 */
$("#options").trigger("change");

/*const 和 let 宣告的變數，只存在在包住它的那組 { } 裡*/
/*留言板js*/
$("#msg-name").on("input", function () {
  /*將id為msg-name的input值取長度賦值給word_count */
  const word_count = $("#msg-name").val().length;
  $("#name-count").text(word_count + "/20");
});
 /*將id為msg-content的input值取長度賦值給word_count */
$("#msg-content").on("input", function () {
  const word_count = $("#msg-content").val().length;
  $("#content-count").text(word_count + "/100");
});
/*定義renderMessages函式 =>用來畫出訊息的卡片 */
function renderMessages(messages) {
  $("#msg-list").empty();  /*先清空#msg-list的內容 */
  if (messages.length === 0) {
    $("#msg-list").text("目前還沒有留言");
    return;
  }                  /*陣列裡有幾則留言*/
  for (let i = 0; i < messages.length; i++) {
    const m = messages[i];  /*取出這一次迴圈在處理的訊息 ⚠️[i]是指拿第幾個(從0開始)*/
    const item = $("<div>").addClass("msg-item");/*做一張空卡片*/
    const title = $("<strong>").text(m.name); /*取出這一次迴圈在處理的訊息的名字*/
    const content = $("<p>").text(m.content);/*取出這一次迴圈在處理的訊息的內容*/
    const head_name = m.name.charAt(0);/*取出這一次迴圈在處理的訊息的名字的第一個字*/
    const head = $("<span>").addClass("avatar").text(head_name);/*這裡在指定標籤的時候有用<>所以不會改到整頁；這一行是做一個圓形頭像css:627(.avatar) */
    const image = $("<div>").addClass("msg-header").append(head, title)/*在image這個div裡設定頭像和名字之間隔8px的class，在裡面放一個圓形頭像裡面加上處理後的名字*/
    /*取出留言建立的時間，把" "(空格)換成T，最後面+Z表示這是UTC世界標準時間，再用new Date做成時間物件*/
    const date = new Date(m.created_at.replace(" ", "T") + "Z");/*把資料庫的時間字串，變成js看得懂的時間*/
    const time = $("<small>").text(date.toLocaleString("zh-TW"));/*將date轉成台灣時間*/
    item.append(image, content, time);/*在原本的空卡片加上頭像+名字、留言內容、時間*/
    $("#msg-list").append(item);/*在#msg-list畫出有頭像+名字、留言內容、時間的留言 */
  }
}

function loadMessages() {
  const xhr = new XMLHttpRequest(); /*把xhr變成一個跟伺服器要資料的新工具*/
  xhr.open("GET", "/api/messages"); /*透過index.js:44~47的後端窗口去資料庫(data.db)拿留言*/
  /*這一段先設定伺服器回應之後要做什麼*/
  xhr.onload = function () {
    if (xhr.status === 200) {    /*	如果狀態碼是 200（成功）*/
      const data = JSON.parse(xhr.responseText);  /*使用JSON.parse把收到的文字轉成 JavaScript 物件*/
      renderMessages(data.messages); /*把留言陣列透過renderMessages畫成卡片*/
    } else {
      $("#msg-list").text("留言載入失敗");
    }
  };
  /*只要拿不到回應就執行這一段。onerror只知道沒有回應，但不知道發生什麼事 */
  xhr.onerror = function () {
    $("#msg-list").text("無法連線到伺服器");
  };
  xhr.send();
}

loadMessages();/*網頁一打開就直接執行一次 */
$("#message-form").on("submit", function (e) { /*按下送出表單時執行，用e作為參數是因為代表「事件」，這是慣用的不是一定，設參數是因為下一行會用到*/
  e.preventDefault();/*取消送出表單預設的重新整理頁面 */
  $("#msg-submit").prop("disabled", true).text("送出中...");/*用.prop把按鈕設成不能按*/
  $("#msg-status").text("").removeClass("success error");
  const name = $("#msg-name").val(); 
  const content = $("#msg-content").val();
  const xhr = new XMLHttpRequest();
  xhr.open("POST", "/api/messages"); /*設定送出方式：用POST方法，要送到/api/messages(還沒送)*/
    /*  設定請求的標題      標籤名稱          標籤內容  => 這是setRequestHeader規定的格式*/
  xhr.setRequestHeader("Content-Type", "application/json"); /*告訴伺服器送的是JSON格式，後端的express.json()才會解析*/
  xhr.onload = function () { /*.onload是先設定回應送到時要做什麼，當回應送到時就做函式裡的內容 */
    $("#msg-submit").prop("disabled", false).text("送出留言");/*回應送到了，把按鈕解鎖並改回原本的字*/
    if (xhr.status === 201) { /*狀態碼201代表新增成功(index.js:33回傳的)*/
      $("#msg-name").val("");/*清空#msg-name輸入框裡的值 */
      $("#msg-content").val("");
      $("#name-count").text("0/20");/*程式清空輸入框不會觸發input事件，要手動輸入才會，所以字數要另外改回0/20*/
      $("#content-count").text("0/100");
      loadMessages(); /*再重新載入留言清單，讓剛剛送出的留言可以馬上跑出來 */
      $("#msg-status").text("留言成功！").addClass("success"); /*如果成功送出留言就在#msg-status顯示留言成功加上success的class*/
    } else {
      const err = JSON.parse(xhr.responseText);/*把後端回傳的錯誤訊息(index.js:26)用JSON.parse轉成物件，存到err=>變成可以用.來取欄位*/
      $("#msg-status").text(err.error).addClass("error");/*在#msg-status顯示錯誤訊息(err.error)，加上error class讓字變紅色*/
    }
  };
  xhr.onerror = function () { /*連線有問題時使用這個函式 */
    $("#msg-submit").prop("disabled", false).text("送出留言");/*連不上伺服器，跟812行一樣把按鈕解鎖並改回原本的字，讓使用者可以再嘗試送出*/
    $("#msg-status").text("無法連線到伺服器").addClass("error");
  };
  xhr.send(JSON.stringify({ name: name, content: content }));
});



//給前端的server-status資料
function loadServerStatus() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "/api/time");  //交代外送員去/api/time這個地址(伺服器上的路由)拿東西=>只是交代但還沒去           
  xhr.onload = function () { //設定伺服器有回應之後要幹嘛
    if (xhr.status === 200) {              //成功的狀態碼
      const data = JSON.parse(xhr.responseText);  // 收到的文字
      const total = Math.floor(data.uptime);      // 總秒數（去掉小數）
      const minutes = Math.floor(total / 60); 
      const seconds = total % 60;                 // 求餘數
      $("#server-status, #tab5-server-status").text("伺服器已運行 " + minutes + " 分 " + seconds + " 秒，Node " + data.nodeVersion).addClass("online").removeClass("offline");
    } else {
      $("#server-status, #tab5-server-status").text("伺服器狀態：暫時無法取得").addClass("offline").removeClass("online");
    }
  };
  xhr.onerror = function () {
    $("#server-status, #tab5-server-status").text("伺服器狀態：暫時無法取得").addClass("offline").removeClass("online");
  };
  xhr.send();
}
loadServerStatus();
setInterval(loadServerStatus, 1000);   //一秒開一次伺服器(防止伺服器掛了秒數還是繼續跑)



/*上課的堂數在index.js:73~79設定 */
function loadProgress() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "/api/progress");
  xhr.onload = function () {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      const courses = data.courses;
      $(".bar02-child").each(function (index) {
        let completed = courses[index].completed;
        let whole = courses[index].whole;
        let percent = completed / whole * 100;
        let item = $(this);
        setTimeout(function () {
          item.find(".inner").css("width", percent + "%");
        }, 150);
        $(this).find(".bar02-text").text("已上" + completed + "堂");
      });
    } else {
      $("#progress-status").text("進度資料暫時無法取得");
    }
  };
  xhr.onerror = function () {
    $("#progress-status").text("進度資料暫時無法取得");
  };
  xhr.send();
}

loadProgress();

function addNumbers(a, b) {
  return a + b;
}

$("#calc-add").on("click", function () {
  const a = $("#calc-a").val();
  const b = $("#calc-b").val();
  if (a === '' || b === '') {
    alert("請輸入數字");
    return;
  }
  $("#change").text(addNumbers(Number(a), Number(b)) + "  (數字+數字)");
  $("#unchange").text(addNumbers(a, b) + "  (字串+字串)");
});
$("#calc_code").text(`function addNumbers(a, b) {
  return a + b;
}

$("#calc-add").on("click", function () {
  const a = $("#calc-a").val();
  const b = $("#calc-b").val();
  if (a === '' || b === '') {
    alert("請輸入數字");
    return;
  }
  $("#change").text(addNumbers(Number(a), Number(b)) + "  (數字+數字)");
  $("#unchange").text(addNumbers(a, b) + "  (字串+字串)");
});`)

// 寫法一：HTML 的 onclick="showByAttr()" 會來找這個函式
function showByAttr() {
  $("#event-result").text("我是用 HTML onclick 屬性 寫法綁定的");
}

// 寫法二：元素的 onclick 屬性
document.getElementById("btn-onclick").onclick = function () {
  $("#event-result").text("我是用 element.onclick 寫法綁定的");
};

// 寫法三：addEventListener 方法
document.getElementById("btn-listener").addEventListener("click", function () {
  $("#event-result").text("我是用 addEventListener 寫法綁定的");
});

$("#event_code01").text(`<button type="button" onclick="showByAttr()">寫法一</button>  <!--寫在html的屬性，同一個事件只能綁一個函式-->
  $("#event-result").text("我是用 HTML onclick 屬性 寫法綁定的");`);

$("#event_code02").text(`document.getElementById("btn-onclick").onclick = function () {  //寫在JS檔裡的屬性，同一個事件只能綁一個函式
  $("#event-result").text("我是用 element.onclick 寫法綁定的");
};`);

$("#event_code03").text(`document.getElementById("btn-listener").addEventListener("click", function () {  //可以綁很多個函式，且全部都會執行
  $("#event-result").text("我是用 addEventListener 寫法綁定的");
});`);

// 純 JS 版：切換 A/B
document.getElementById("ab-btn-js").addEventListener("click", function () {
  document.getElementById("ab-box-js").classList.toggle("show-b");
});
// jQuery 版：切換 A/B
$("#jquery-ab-btn-js").on("click", function () {
  $("#jquery-ab-box-js").toggleClass("show-b");
});

$('#ab_code').text(`// 純 JavaScript
  document.getElementById("ab-btn-js").addEventListener("click", function () {
  document.getElementById("ab-box-js").classList.toggle("show-b");
});
// jQuery
$("#jquery-ab-btn-js").on("click", function () {
  $("#jquery-ab-box-js").toggleClass("show-b");
});


/* CSS：.show-b 出現時，A 隱藏、B 顯示 */
.ab-box {
    padding: 8px;
    border: 1px dashed var(--card-border);
    margin-bottom: 16px;
}

.ab-box .ab-b {
    display: none;
}

.ab-box.show-b .ab-a {
    display: none;
}

.ab-box.show-b .ab-b {
    display: inline;
}`);

// Email 格式檢查
$("#email-input").on("input", function () {
  const email = $(this).val().trim();
  const hint = $("#email-hint");

  if (email === "") {
    hint.text("").removeClass("success error");
    return;
  }

  if (email.includes("@")) {
    hint.text("格式正確").removeClass("error").addClass("success");
  } else {
    hint.text("格式不正確").removeClass("success").addClass("error");
  }
});
$('#email_code').text(`/*JS*/
  $("#email-input").on("input", function () {
  const email = $(this).val().trim();
  const hint = $("#email-hint");

  if (email === "") {
    hint.text("").removeClass("success error");
    return;
  }

  if (email.includes("@")) {
    hint.text("格式正確").removeClass("error").addClass("success");
  } else {
    hint.text("格式不正確").removeClass("success").addClass("error");
  }
});
    /*css*/
    #email-hint.success {
      color: var(--hint-ok);
}

#email-hint.error {
  color: var(--hint-bad);
}
/* 顏色來自 CSS 變數，:root 和 .dark 各有一份 */
    `);
// 成績判斷
$("#score-btn").on("click", function () {
  const score = $("#score-input").val();
  if (score === "") {
    alert("請輸入分數");
    return;
  }
  if (Number(score) < 0 || Number(score) > 100) {
    alert("請輸入0~100的分數");
    return;
  }
  const result = Number(score) >= 60 ? "及格" : "不及格";
  $("#score-result").text(result);
});
$("#score_code").text(`$("#score-btn").on("click", function () {
  const score = $("#score-input").val();
  if (score === "")  {
    alert("請輸入分數");
    return;
  }
  if (Number(score) < 0 || Number(score) >100){
    alert("請輸入0~100的分數");
    return;
  }
  const result = Number(score) >= 60 ? "及格" : "不及格";
  $("#score-result").text(result);
});`)
// BMI 計算
$("#bmi-btn").on("click", function () {
  const height = $("#bmi-height").val();
  const weight = $("#bmi-weight").val();

  if (height === "" || weight === "") {
    alert("請輸入身高和體重");
    return;
  }
  if (Number(height) <= 0 || Number(weight) <= 0) {
    alert("身高和體重必須大於 0");
    return;
  }

  const meter = Number(height) / 100;
  const bmi = Number(weight) / (meter * meter);

  let type;
  if (bmi < 18.5) {
    type = "過輕";
  } else if (bmi < 24) {
    type = "正常";
  } else if (bmi < 27) {
    type = "過重";
  } else {
    type = "肥胖";
  }

  $("#bmi-result").text("BMI：" + bmi.toFixed(1) + "（" + type + "）");
});
$("#bmi_code").text(`$("#bmi-btn").on("click", function () {
  const height = $("#bmi-height").val();
  const weight = $("#bmi-weight").val();

  if (height === "" || weight === "") {
    alert("請輸入身高和體重");
    return;
  }
  if (Number(height) <= 0 || Number(weight) <= 0) {
    alert("身高和體重必須大於 0");
    return;
  }

  const meter = Number(height) / 100;
  const bmi = Number(weight) / (meter * meter);

  let type;
  if (bmi < 18.5) {
    type = "過輕";
  } else if (bmi < 24) {
    type = "正常";
  } else if (bmi < 27) {
    type = "過重";
  } else {
    type = "肥胖";
  }

  $("#bmi-result").text("BMI：" + bmi.toFixed(1) + "（" + type + "）");
});`);

// 2-6 switch：星期幾
$("#day-btn").on("click", function () {
  let day = Number($("#day-input").val());   //把文字轉成數字
  let text;

  switch (day) {
    case 1:
      text = "星期一";
      break;
    case 2:
      text = "星期二";
      break;
    case 3:
      text = "星期三";
      break;
    case 4:
      text = "星期四";
      break;
    case 5:
      text = "星期五";
      break;
    case 6:
      text = "星期六";
      break;
    case 7:
      text = "星期日";
      break;
    default:                                //上面都不符合時走這裡
      text = "查無";
  }

  $("#day-result").text(text);
});
$("#day_code").text(`$("#day-btn").on("click", function () {
    let day = Number($("#day-input").val());
    let text;

    switch (day) {
        case 1:
            text = "星期一";
            break;
        case 2:
            text = "星期二";
            break;
        case 3:
            text = "星期三";
            break;
        case 4:
            text = "星期四";
            break;
        case 5:
            text = "星期五";
            break;
        case 6:
            text = "星期六";
            break;
        case 7:
            text = "星期日";
            break;
        default:  //較特殊
            text = "查無";
    }

    $("#day-result").text(text);
});`);
// 2-6 || 與 ?? 的差別
$("#or-btn").on("click", function () {
  let result = 0 || 100;
  $("#logic-result").text("0 || 100 的結果是 " + result);
  $("#logic-note").text("|| 把 0、空字串、false 都當成「沒有值」");
});
$("#logic_code").text(`// 0 || 100
$("#or-btn").on("click", function () {
    let result = 0 || 100;
    $("#logic-result").text("0 || 100 的結果是 " + result);
    $("#logic-note").text("|| 把 0、空字串、false 都當成「沒有值」");
});

// 0 ?? 100
$("#nullish-btn").on("click", function () {
    let result = 0 ?? 100;
    $("#logic-result").text("0 ?? 100 的結果是 " + result);
    $("#logic-note").text("?? 只有左邊是 null／undefined 才換成右邊");
});`);

$("#nullish-btn").on("click", function () {
  let result = 0 ?? 100;
  $("#logic-result").text("0 ?? 100 的結果是 " + result);
  $("#logic-note").text(" ?? 只有左邊是 null／undefined 才換成右邊");
});


//var 迴圈
$("#var-btn").on("click", function () {
  $("#var-result").text("");                         // 先清空，才能重複按
  for (var i = 0; i < 3; i++) {                   //跑 3 圈 0,1,2
    setTimeout(function () {
      $("#var-result").text($("#var-result").text() + i + " ");   //印出 i，後面加空格
    }, 100);
  }
});
$("#var_code").text(`$("#var-btn").on("click", function () {
    $("#var-result").text("");
    for (var i = 0; i < 3; i++) {
        setTimeout(function () {
            $("#var-result").text($("#var-result").text() + i + " ");
        }, 100);
    }
});`);
// let 迴圈
$("#let-btn").on("click", function () {
  $("#let-result").text("");
  for (let i = 0; i < 3; i++) {
    setTimeout(function () {
      $("#let-result").text($("#let-result").text() + i + " ");
    }, 100);
  }
});
$("#let_code").text(`$("#let-btn").on("click", function () {
    $("#let-result").text("");
    for (let i = 0; i < 3; i++) {
        setTimeout(function () {
            $("#let-result").text($("#let-result").text() + i + " ");
        }, 100);
    }
});`);
// 2-8 字串方法實驗室
$(".str-btn").on("click", function () {
  const str = $("#str-input").val();
  const method = $(this).attr("data-method");
  let code;
  let result;

  switch (method) {
    case "trim":
      code = 'str.trim()';
      result = str.trim();
      break;
    case "replace":
      code = 'str.replace("o", "0")';
      result = str.replace("o", "0");
      break;
    case "replaceAll":
      code = 'str.replaceAll("o", "0")';
      result = str.replaceAll("o", "0");
      break;
    case "slice":
      code = 'str.slice(2, 7)';
      result = str.slice(2, 7);
      break;
    case "split":
      code = 'str.split(" ")';
      result = JSON.stringify(str.split(" "));
      break;
  }

  $("#str-origin").text('"' + str + '"');
  $("#str-code").text(code);
  $("#str-result").text(result);
});
$('#str_code').text(`//html

  <div class="lab-card">
    <h2>字串方法實驗室</h2>
    <input type="text" id="str-input" placeholder="請輸入文字" value="  hello world  ">
     <div class="str-btns">
        <button type="button" class="str-btn" data-method="trim">trim</button>
        <button type="button" class="str-btn" data-method="replace">replace</button>
        <button type="button" class="str-btn" data-method="replaceAll">replaceAll</button>
        <button type="button" class="str-btn" data-method="slice">slice</button>
        <button type="button" class="str-btn" data-method="split">split</button>
    </div>
    <p>原字串：<span id="str-origin"></span></p>
    <p>使用的程式：<span id="str-code"></span></p>
    <p>結果：<span id="str-result"></span></p>
    <pre><code id="str_code"></code></pre>
 </div>

 //JS
  $(".str-btn").on("click", function () {
  const str = $("#str-input").val();
  const method = $(this).attr("data-method");
  let code;
  let result;

  switch (method) {
    case "trim":
      code = 'str.trim()';
      result = str.trim();
      break;
    case "replace":
      code = 'str.replace("o", "0")';
      result = str.replace("o", "0");
      break;
    case "replaceAll":
      code = 'str.replaceAll("o", "0")';             
      result = str.replaceAll("o", "0");
      break;
    case "slice":
      code = 'str.slice(2, 7)';               
      result = str.slice(2, 7);
      break;
    case "split":
      code = 'str.split(" ")';         
      result = JSON.stringify(str.split(" "));
      break;
  }

  $("#str-origin").text('"' + str + '"');                  
  $("#str-code").text(code);
  $("#str-result").text(result);
});`)

// 註冊問卷
$("#survey-form").on("submit", function (e) {
  e.preventDefault();
  const name = $("#sv-name").val();

  const gender = $("input[name='sv-gender']:checked").val();   
  const hobbies = [];
  $("input[name='sv-hobby']:checked").each(function () {     
    hobbies.push($(this).val());
  });

  const hobbyText = hobbies.length === 0 ? "未選擇" : hobbies.join("、");

  $("#sv-result").text("已收到，" + name + " 的問卷　性別：" + gender + "；興趣：" + hobbyText);
});
$("#sv_code").text(`html

  <h2>註冊問卷</h2>
    <form id="survey-form">
      <p>
        <label for="sv-name">姓名：</label>
        <input type="text" id="sv-name" required>
     </p>
     <p>
        <label for="sv-email">Email：</label>
        <input type="email" id="sv-email" required>
     </p>
      <p>
        <label for="sv-birth">生日：</label>
        <input type="date" id="sv-birth" required>
      </p>
      <p>
         性別：
        <label><input type="radio" name="sv-gender" value="男" required> 男</label>
        <label><input type="radio" name="sv-gender" value="女"> 女</label>
      </p>
      <p>
         興趣：
        <label><input type="checkbox" name="sv-hobby" value="閱讀"> 閱讀</label>
        <label><input type="checkbox" name="sv-hobby" value="遊戲"> 遊戲</label>
        <label><input type="checkbox" name="sv-hobby" value="運動"> 運動</label>
      </p>
      <button type="submit">送出</button>
   </form>
   
   JS
 $("#survey-form").on("submit", function (e) {
  e.preventDefault();
  const name = $("#sv-name").val();

  const gender = $("input[name='sv-gender']:checked").val();   
  const hobbies = [];
  $("input[name='sv-hobby']:checked").each(function () {     
    hobbies.push($(this).val());
  });

  const hobbyText = hobbies.length === 0 ? "未選擇" : hobbies.join("、");
  $("#sv-result").text("已收到，" + name + " 的問卷　性別：" + gender + "；興趣：" + hobbyText);`)

// float 文繞圖
$(".float-btn").on("click", function () {
  const value = $(this).attr("data-float");                 

$(".float-box")
  .removeClass("float-left float-right float-none")        
  .addClass("float-" + value);                                  
});
$("#float_code").text(`//html
  <div class="lab-card">
    <h2>float 文繞圖</h2>
      <div class="float-buttons">
        <button type="button" class="float-btn" data-float="left">left</button>
        <button type="button" class="float-btn" data-float="right">right</button>
        <button type="button" class="float-btn" data-float="none">none</button>
      </div>
      <div class="float-box">
        <img src="images/pic11.jpg" alt="開班會" id="float-img">
                <p>這是嘉藥資管113甲&nbsp;三年級上學期，資管實務專題期中考結束後開班會的照片</p>
      </div>
      <details>
        <summary>看程式碼</summary>
        <pre><code id="float_code"></code></pre>
      </details>
  </div>

//css

.float-box img {
    width: 150px;
    margin: 8px 16px;      
}

.float-box.float-left img {
    float: left;           
}

.float-box.float-right img {
    float: right;            
}

.float-box.float-none img {
    float: none;
}

.float-box::after {
    content: "";
    display: table;          
    clear: both;
}

#float-img{
    width:500px;
    height:auto;
}

//js

$(".float-btn").on("click", function () {
  const value = $(this).attr("data-float");

  $(".float-box")
    .removeClass("float-left float-right float-none")
    .addClass("float-" + value);
});`);
$("#ov_code").text(`html
  <div class="lab-card">
    <h2>overflow 三種並排</h2>
    <div class="ov-row">
        <div class="ov-item">
            <h3>hidden</h3>
            <div class="ov-box ov-hidden">51552105310554210552105563105751055841059410561662102631086421046531066310667410268410869510471772104732101742108753105764102774109785106796103818821068321048431028541086410887510688610489710291992108932107943106954105965104976103987102998101</div>
        </div>
        <div class="ov-item">
            <h3>scroll</h3>
            <div class="ov-box ov-scroll">51552105310554210552105563105751055841059410561662102631086421046531066310667410268410869510471772104732101742108753105764102774109785106796103818821068321048431028541086410887510688610489710291992108932107943106954105965104976103987102998101</div>
        </div>
        <div class="ov-item">
            <h3>auto</h3>
            <div class="ov-box ov-auto">41442843102441064521046210447210848310249310651552105310554210552105563105751055841059410561662102631086421046531066310667410268410869510471772104732101742108753105764102774109785106796103818821068321048431028541086410887510688610489710291992108932107943106954105965104976103987102998101</div>
        </div>
    </div>
</div>
css
.ov-row {
    display: flex;
    gap: 16px;
}

.ov-item {
    flex: 1;
    min-width: 0;
}

.ov-box {
    height: 80px;
    border: 2px solid var(--card-border);
    padding: 8px;
    word-break: break-all;        
}

.ov-hidden {
    overflow: hidden;               /* 超出的裁掉 */
}

.ov-scroll {
    overflow: scroll;               /* 永遠有捲軸 */
}

.ov-auto {
    overflow: auto;               /* 超出才有捲軸 */
}`)

/* 首頁時鐘 */







