---
title: "Networks: transport and SDN"
short: "networks"
code: "#04"
area: net
stars: 1
when: "1C 2026"
order: 26.04
course: "Computer Networks (TA048)"
summary: "Two networking projects: reliable file transfer over UDP (Stop & Wait and Go-Back-N) and a port-translating NAT programmed on SDN with POX and Mininet."
wins: ["Reliable transfer over UDP", "Stop & Wait vs. Go-Back-N at 10% packet loss", "NAT/PAT with OpenFlow rules"]
problem: "UDP guarantees nothing: whole files have to arrive complete and in order over a channel that drops packets. And in an SDN network the switch can't do NAT on its own: several private hosts have to reach the outside world sharing a single public IP."
solution: "In TP1, a custom application protocol on top of a reliable data transfer layer with Stop & Wait and Go-Back-N, plus a concurrent server. In TP2, a POX controller that does NAT/PAT with dynamic ARP, keeps connection state and installs OpenFlow rules so the switch does the translation by itself."
mine: "I worked on both projects end to end. In TP1 I focused on the client, the server and the file transfer protocol (packets, handshake and command-line parsing), with their tests; in TP2, on the NAT/PAT controller together with the rest of the team."
stack: ["Python", "UDP", "Mininet", "POX", "OpenFlow"]
repo: ""
team: ["Martino Nervi", "Lucca Margiotta", "Felipe Fialayre", "Ignacio Politti"]
---

## TP1: file transfer over UDP

A client-server application with two operations, *upload* and *download*. Reliability is handled in two separate layers:

- **File transfer protocol:** initial handshake, data packets and end of transfer.
- **Reliable data transfer (RDT):** sequence numbers, ACKs, timeouts and retransmissions, with two variants chosen by a flag: **Stop & Wait** and **Go-Back-N** (a window of several packets in flight).

The server handles several clients at once, one thread per transfer. To measure it we built a Mininet topology with 10% loss on the client link. Go-Back-N was faster in most lossy scenarios, although with small files Stop & Wait got similar times.

## TP2: NAT/PAT with SDN

The course provided a POX-controlled OpenFlow switch that only rewrote MAC addresses between a private network (`192.168.1.0/24`) and a public one (`200.0.0.0/24`). We extended it until it behaved like an outbound NAT with port translation:

- **Dynamic ARP:** the controller answers for both "router" interfaces, learns the hosts' MAC addresses and queues packets whose destination it doesn't know yet until the ARP reply arrives.
- **Translation and state:** each outgoing connection `(protocol, private IP, port)` gets its own public port, from separate pools for TCP and UDP, and is stored in the NAT table.
- **Rules on the switch:** each connection gets two OpenFlow rules, outbound and inbound, that rewrite IP, port and MAC. From then on, traffic no longer goes through the controller.
- **Port release:** rules expire after 30 s without traffic. When the switch reports they were removed, the controller returns the port to the pool.

The final topology has three private hosts and one public host, and was tested with `ping`, `iperf` over TCP and UDP, and Wireshark.
