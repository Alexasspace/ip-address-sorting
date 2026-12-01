
var generatedIPs = [];

function compareIPs(a, b) {

    var parts1 = a.split('.').map(Number);
    var parts2 = b.split('.').map(Number);

    for (var i = 0; i < 4; i++) {

        if (parts1[i] < parts2[i]) {
            return -1;

        } else if (parts1[i] > parts2[i]) {
            return 1;
        }
    }

    return 0;
}

for (var k = 0; k < 500000; k++) {

    if (process.memoryUsage().heapUsed > 180 * 1024 * 1024) {
        console.log("Memory limit reached. Stopping IP generation.");
        break;
    }

    var newIP = Math.floor(Math.random() * 256) + '.' +
                Math.floor(Math.random() * 256) + '.' +
                Math.floor(Math.random() * 256) + '.' +
                Math.floor(Math.random() * 256);

    generatedIPs.push(newIP);
}

generatedIPs.sort(compareIPs);

console.log("Սորտավորվեց " + generatedIPs.length + " հատ IP");

console.log("Առաջին 5 IP-ները:", generatedIPs.slice(0, 5));

console.log("Վերջին 5 IP-ները:", generatedIPs.slice(-5));
