---
title: "Fault-tolerant distributed pipeline"
short: "tp-distribuidos"
code: "#01"
area: dist
stars: 3
when: "2C 2026"
order: 26.2
course: "Distributed Systems I"
summary: "A Go system that processes gigabytes of Wikipedia articles through replicated stages over RabbitMQ and survives any of its processing nodes crashing."
wins: ["Survives any stage crashing", "Zero lost or duplicated results", "Crashed nodes back in 3 to 5 s"]
problem: "Answer five queries over Wikipedia datasets for several clients at once, scaling with replicas and without losing data when a node crashes."
solution: "Replicated stages over RabbitMQ, with a WAL and snapshots, idempotent receivers and monitors that elect a leader and revive nodes."
stack: ["Go", "RabbitMQ", "Docker", "Python"]
repo: "https://github.com/Martinonervi/tp-distribuidos"
team: ["Martino Nervi", "Francisco Serrano", "Felipe Fialayre"]
---

## The problem

Multiple concurrent clients send their datasets of Wikipedia articles (English and French, in Parquet), and the system must answer five queries for each one: date and language filters, biographies with their image fetched from the Wikimedia API, words shared across languages, the top 20 words, and articles above the average.

The non-functional requirements were the hard part:

- **Scale** by adding replicas, both in number of clients and data volume.
- **Isolate** each client: their data never mixes with anyone else's.
- **Tolerate any processing node crashing**: results must be identical to a failure-free run, with no losses or duplicates.

## Architecture

A gateway receives data over TCP and publishes it into a pipeline of ~10 replicated stages (filter, stopwords, join, accumulator, reducer, sorter…) that talk to each other only through a middleware built on RabbitMQ. The sharding key changes with each stage's needs: per article, per `(client, word)` or per client. Each client's end-of-data marker travels through the same queues as the data, with no separate control channel. Every stage shares a base worker that handles message intake, end-of-data counting and graceful shutdown on SIGTERM, and the topology (how many replicas each stage has) is generated into Docker Compose from a config file.

<figure class="diagram">
<a href="/proyectos/tp-distribuidos/robustez-general.png"><img src="/proyectos/tp-distribuidos/robustez-general.png" alt="Robustness diagram of the system: client, gateway, filter, image downloader, stopwords, join and the Q4 and Q5 logic, connected by queues up to the output queue" width="1600" height="1851" loading="lazy"></a>
<figcaption>Robustness diagram: what data each stage passes to the next and which key it is sharded by. Tap to see it full size.</figcaption>
</figure>

<details class="diagram-more">
<summary>See the Q4 and Q5 detail</summary>

<figure class="diagram">
<a href="/proyectos/tp-distribuidos/robustez-q4-q5.png"><img src="/proyectos/tp-distribuidos/robustez-q4-q5.png" alt="Q4 and Q5 detail: accumulators, reducer and sorter for the top 20; join average and above-average filter for the above-average articles" width="1049" height="727" loading="lazy"></a>
<figcaption>Q4 (top 20 words) and Q5 (above-average articles) in detail.</figcaption>
</figure>

</details>

## How it tolerates failures

- **WAL + snapshots:** every stateful node persists what it processes before acking the message and, on restart, rebuilds its state through the same code path it uses for processing. One `fsync` per batch instead of per message.
- **Idempotency:** every receiver discards messages it has already processed, using reconstructible IDs. Without this the WAL is not enough: the broker redelivers messages.
- **Tombstones:** closed clients are marked so that a late message doesn't create fresh state for them.
- **Replicated monitors** with leader election (bully) detect dead nodes via healthchecks and restart them through Docker.

## Results

We built end-to-end tests (`make test`) that run the whole system and compare each client's output against a sequential reference, plus a *chaos monkey* that kills a random node every 3 seconds, monitors included:

- All five queries matched the **reference output exactly** in every run, with up to 37 crashes per run.
- Crashed nodes come back in **3 to 5 seconds**.
- With 2 GB of data, the final version runs **41% faster** than the previous one without fault tolerance, thanks to prefetch control and per-destination batching.
- Under continuous crashes, runtime grows by at most 36%.
