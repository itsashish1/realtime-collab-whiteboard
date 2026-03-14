# WebSocket Message Protocol
## join
{"type":"join","roomId":"cse-lab"}
## draw
{"type":"draw","payload":{"a":{"x":10,"y":20},"b":{"x":15,"y":28}}}
## clear
{"type":"clear"}
## history
{"type":"history","payload":[...segments]}
