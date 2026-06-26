// =======================================
// Maharajganj Poetry Club
// System Health Checker
// =======================================

const report = [];

function ok(name){
    report.push({
        module:name,
        status:"PASS"
    });
}

function fail(name,error){
    report.push({
        module:name,
        status:"FAIL",
        error:error
    });
}

// Firebase

try{

    if(typeof firebase!=="undefined"){

        ok("Firebase");

    }else{

        fail("Firebase","Not Connected");

    }

}catch(e){

    fail("Firebase",e.message);

}

// LocalStorage

try{

    localStorage.setItem("test","ok");

    localStorage.removeItem("test");

    ok("Local Storage");

}catch(e){

    fail("Local Storage",e.message);

}

// Camera

try{

    navigator.mediaDevices.getUserMedia;

    ok("Camera API");

}catch(e){

    fail("Camera",e.message);

}

// QR

try{

    if(typeof Html5QrcodeScanner!="undefined"){

        ok("QR Scanner");

    }else{

        fail("QR Scanner","Library Missing");

    }

}catch(e){

    fail("QR Scanner",e.message);

}

// Internet

if(navigator.onLine){

    ok("Internet");

}else{

    fail("Internet","Offline");

}

// Result

console.table(report);

alert("System Check Completed");

export default report;