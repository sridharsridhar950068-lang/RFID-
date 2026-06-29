const users = {
    "63487291":"Sridhar",
    "98215476":"Admin"
};

let activeSessions = {};

window.onload = function(){
    loadLogs();
};

function getCurrentDateTime(){

    return new Date().toLocaleString(
        "en-IN",
        {
            timeZone:"Asia/Kolkata",
            year:"numeric",
            month:"2-digit",
            day:"2-digit",
            hour:"2-digit",
            minute:"2-digit",
            second:"2-digit",
            hour12:true
        }
    );
}

function getUID(){

    return document
    .getElementById("uid")
    .value
    .trim();
}

function login(){

    const uid = getUID();

    if(!users[uid]){

        document.getElementById("message")
        .innerHTML =
        "Invalid UID";

        return;
    }

    if(activeSessions[uid]){

        document.getElementById("message")
        .innerHTML =
        "Already Logged In";

        return;
    }

    activeSessions[uid] = {

        user:users[uid],
        loginTime:getCurrentDateTime()

    };

    const row = {

        uid:uid,
        user:users[uid],
        loginTime:
        activeSessions[uid].loginTime,

        logoutTime:"-",

        status:"Logged In"
    };

    saveLog(row);

    addRow(row);

    document.getElementById("message")
    .innerHTML =
    "Login Successful";
}

function logout(){

    const uid = getUID();

    if(!activeSessions[uid]){

        document.getElementById("message")
        .innerHTML =
        "No Active Session";

        return;
    }

    const row = {

        uid:uid,

        user:
        activeSessions[uid].user,

        loginTime:
        activeSessions[uid].loginTime,

        logoutTime:
        getCurrentDateTime(),

        status:
        "Logged Out"
    };

    saveLog(row);

    addRow(row);

    delete activeSessions[uid];

    document.getElementById("message")
    .innerHTML =
    "Logout Successful";
}

function addRow(data){

    const color =
    data.status ===
    "Logged In"
    ? "green"
    : "red";

    const row = `
    <tr>
        <td>${data.uid}</td>
        <td>${data.user}</td>
        <td>${data.loginTime}</td>
        <td>${data.logoutTime}</td>
        <td style="color:${color}">
            ${data.status}
        </td>
    </tr>
    `;

    document
    .getElementById("logTable")
    .innerHTML += row;
}

function saveLog(log){

    let logs =
    JSON.parse(
        localStorage
        .getItem("rfidLogs")
    ) || [];

    logs.push(log);

    localStorage.setItem(
        "rfidLogs",
        JSON.stringify(logs)
    );
}

function loadLogs(){

    let logs =
    JSON.parse(
        localStorage
        .getItem("rfidLogs")
    ) || [];

    document
    .getElementById("logTable")
    .innerHTML = "";

    logs.forEach(addRow);
}

function clearLogs(){

    localStorage.removeItem(
        "rfidLogs"
    );

    document
    .getElementById("logTable")
    .innerHTML = "";

    document
    .getElementById("message")
    .innerHTML =
    "Logs Cleared";
}

let scannerInstance = null;

function startScanner(){

    document
    .getElementById("reader")
    .style.display = "block";

    if(scannerInstance){
        return;
    }

    scannerInstance =
    new Html5QrcodeScanner(
        "reader",
        {
            fps:10,
            qrbox:250
        }
    );

    scannerInstance.render(
        onScanSuccess
    );
}

function onScanSuccess(decodedText){

    document
    .getElementById("uid")
    .value =
    decodedText;

    document
    .getElementById("message")
    .innerHTML =
    "Card Scanned: "
    + decodedText;

    login();
}