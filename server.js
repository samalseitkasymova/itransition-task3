const http = require("http");

const port = process.env.PORT || 3000;
const route = "/samalseitkasymova042_gmail_com";

function gcd(a, b) {
    while (b !== 0n) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function isNatural(value) {
    return value !== null &&
        /^[0-9]+$/.test(value) &&
        BigInt(value) > 0n;
}

const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");

    res.setHeader("Content-Type", "text/plain");

    if (req.method !== "GET" || url.pathname !== route) {
        res.statusCode = 404;
        return res.end("Not found");
    }

    const x = url.searchParams.get("x");
    const y = url.searchParams.get("y");

    if (!isNatural(x) || !isNatural(y)) {
        return res.end("NaN");
    }

    const a = BigInt(x);
    const b = BigInt(y);

    const result = a / gcd(a, b) * b;

    res.end(result.toString());
});

server.listen(port, "0.0.0.0", () => {
    console.log(`Server running on port ${port}`);
});