// IP Info
fetch("https://ipapi.co/json/")
  .then(res => res.json())
  .then(data => {
    document.getElementById("ip-data").textContent = JSON.stringify(data, null, 2);
  });

// WebRTC Leak Detection
function getLocalIPs(callback) {
  const ips = [];
  const pc = new RTCPeerConnection({iceServers: []});
  pc.createDataChannel("");
  pc.createOffer().then(offer => pc.setLocalDescription(offer));
  pc.onicecandidate = event => {
    if (!event || !event.candidate) {
      callback(ips);
      return;
    }
    const parts = event.candidate.candidate.split(" ");
    const ip = parts[4];
    if (!ips.includes(ip)) ips.push(ip);
  };
}
getLocalIPs(ips => {
  document.getElementById("webrtc-data").textContent = ips.join("\n");
});

