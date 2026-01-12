import dns from "dns";

dns.lookup("mamun.me", (err, address, family) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("IP ADDRESS", address);
  console.log("Family IP-", family);
});
