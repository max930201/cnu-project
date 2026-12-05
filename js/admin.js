console.log("admin.js 有載入");
function loadMessages() {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "/api/admin/messages");
    xhr.onload = function () {
        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            renderMessages(data.messages);
        } else {
            $("#admin-status").text("載入失敗");
        }
    };
    xhr.send();
}

function renderMessages(messages) {
    $("#admin-list").empty();
    for (let i = 0; i < messages.length; i++) {
        const m = messages[i];
        const item = $("<div>").addClass("msg-item");
        const title = $("<strong>").text(m.id + "　" + m.name);
        const content = $("<p>").text(m.content);
        const btn = $("<button>").text('刪除留言');          // ① 按鈕上要顯示的字
        btn.on('click', function () {                       // ② 什麼事件
            if (confirm("確定要刪除這則留言嗎？")) {        // ③ 跳出確認框的函式
                console.log(m.id);                     // ④ 這則留言的 id
            }
        });
        item.append(title, content, btn);
        $("#admin-list").append(item);
    }
}

loadMessages();