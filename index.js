const fastify = require("fastify");
const fs = require("fs");

const app = fastify({
    http2: true,
    https: {
        key: fs.readFileSync("key.pem"),
        cert: fs.readFileSync("cert.pem"),
    },
});

app.get("/", async (request, reply) => {
    return { message: "Hi from Fastify HTTP/2 server" };
});

app.listen({ port: 9000 }, (err, address) => {
    if (err) throw err;
    console.log(`SERVER RUNNING ON ${address}`);
});
