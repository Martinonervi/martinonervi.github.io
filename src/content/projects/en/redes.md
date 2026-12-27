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
wins: ["Whole files delivered even with 10% packet loss", "Go-Back-N, up to twice as fast as Stop & Wait", "NAT done on the switch, not the controller"]
problem: "These are two separate assignments, each with its own problem. TP1: UDP guarantees nothing, and files have to arrive complete and in order over a channel that drops packets. TP2: several hosts on a private network have to reach the Internet sharing a single public IP, but in an SDN network the switch can't do NAT on its own."
solution: "In TP1, a custom application protocol on top of a reliable data transfer layer with Stop & Wait and Go-Back-N, plus a concurrent server. In TP2, a POX controller that does NAT/PAT with dynamic ARP, keeps connection state and installs OpenFlow rules so the switch does the translation by itself."
stack: ["Python", "UDP", "Mininet", "POX", "OpenFlow"]
repo: "https://github.com/Martinonervi/TA048-Redes-20261C-TPs"
team: ["Martino Nervi", "Lucca Margiotta", "Felipe Fialayre", "Ignacio Politti"]
---

## TP1: file transfer over UDP

A client-server application with two operations, *upload* and *download*. Reliability is handled in two separate layers:

- **File transfer protocol:** states the operation and the file name, and splits the file into chunks. It knows nothing about packet loss.
- **Reliable data transfer (RDT):** handshake, sequence numbers, ACKs, retransmissions and an orderly close, with two variants chosen by a flag: **Stop & Wait** and **Go-Back-N** (up to 10 packets in flight). The timeout isn't fixed: it adapts to the measured RTT, with the same formula TCP uses.

The server handles several clients at once, one thread per transfer. To measure it we built a Mininet topology and compared both protocols with and without loss on the client link. These are the average download times:

| File | Loss | Stop & Wait | Go-Back-N |
|---|---|---|---|
| 816 KB | 10% | 2.7 s | **2.0 s** |
| 3.3 MB | 10% | 6.3 s | **4.6 s** |
| 5.3 MB | 10% | 10.7 s | **5.3 s** |
| 5.3 MB | 0% | 1.4 s | 1.4 s |

With loss, Go-Back-N won every test. Without loss the advantage disappears, and in several uploads Stop & Wait was faster, because it doesn't pay the cost of managing the window.

## TP2: NAT/PAT with SDN

The course provided a POX-controlled OpenFlow switch that only rewrote MAC addresses between a private network (`192.168.1.0/24`) and a public one (`200.0.0.0/24`). We extended it until it behaved like an outbound NAT with port translation:

- **Dynamic ARP:** the controller answers for both "router" interfaces, learns the hosts' MAC addresses and queues packets whose destination it doesn't know yet until the ARP reply arrives.
- **Translation and state:** each outgoing connection `(protocol, private IP, port)` gets its own public port, from separate pools for TCP and UDP, and is stored in the NAT table.
- **Rules on the switch:** each connection gets two OpenFlow rules, outbound and inbound, that rewrite IP, port and MAC. From then on, traffic no longer goes through the controller.
- **Port release:** rules expire after 30 s without traffic. When the switch reports they were removed, the controller returns the port to the pool.

The final topology has three private hosts and one public host, and was tested with `iperf` over TCP and UDP, checking the packets in Wireshark and the rules installed on the switch.
