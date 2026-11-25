// Fuzz driver: WebSocket.Message.readFrom over an in-memory buffered stream (frame header, opcode,
// RSV/compression (permessage-deflate inflate), masking, 16/64-bit extended lengths, fragmentation).
const fs = require('fs'), io = require('io');
const d = fs.readFile(process.argv[2]);
try {
    const ms = new io.MemoryStream(); ms.write(d); ms.rewind();
    const m = new WebSocket.Message();
    m.maxSize = 1024 * 1024;
    m.readFrom(new io.BufferedStream(ms));
    try { m.type; m.masked; m.compress; } catch (e) { }
    try { m.data; } catch (e) { }
    try { m.body.rewind(); m.body.readAll(); } catch (e) { }
} catch (e) { }
