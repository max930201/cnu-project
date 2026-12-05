console.log("admin.js 有載入");
function loadMessages(){
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "/api/admin/messages");
    xhr.onload = function(){
        if (xhr.status === 200){
            const data = JSON.parse(xhr.responseText);
            renderMessages(data.messages);
        } else {
            $("#admin-status").text("載入失敗");
        }
    };
    xhr.send();
}

function renderMessages(messages){
    $("#admin-list").empty();
    for (let i = 0; i < messages.length; i++){
        const m = messages[i];
        const item = $("<div>").addClass("msg-item");
        const title = $("<strong>").text(m.id + "　" + m.name);
        const content = $("<p>").text(m.content);
        item.append(title, content);
        $("#admin-list").append(item);
    }
}

loadMessages();