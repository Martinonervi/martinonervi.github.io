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
wins: ["Survives 37 crashes per run", "Zero lost or duplicated results", "41% faster with 2 GB"]
problem: "Answer five queries over Wikipedia datasets for several clients at once, scaling with replicas and without losing data when a node crashes."
solution: "Replicated stages over RabbitMQ, with a WAL and snapshots, idempotent receivers and monitors that elect a leader and revive nodes."
mine: "I worked across the whole system; my focus was the middleware, the base worker, the Filter and Join stages, the WAL with snapshots, the chaos monkey and the end-to-end automated tests."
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

A gateway receives data over TCP and publishes it into a pipeline of ~10 replicated stages (filter, stopwords, join, accumulator, reducer, sorter…) that talk to each other only through a middleware built on RabbitMQ. The sharding key changes with each stage's needs: per article, per `(client, word)` or per client. Each client's end-of-data marker travels through the same queues as the data, with no separate control channel.

## How it tolerates failures

- **WAL + snapshots:** every stateful node persists what it processes before acking the message and, on restart, rebuilds its state through the same code path it uses for processing. One `fsync` per batch instead of per message.
- **Idempotency:** every receiver discards messages it has already processed, using reconstructible IDs. Without this the WAL is not enough: the broker redelivers messages.
- **Tombstones:** closed clients are marked so that a late message doesn't create fresh state for them.
- **Replicated monitors** with leader election (bully) detect dead nodes via healthchecks and restart them through Docker.

## Results

We tested it with a *chaos monkey* that kills a random node every 3 seconds, monitors included:

- All five queries matched the **reference output exactly** in every run, with up to 37 crashes per run.
- Crashed nodes come back in **3 to 5 seconds**.
- With 2 GB of data, the final version runs **41% faster** than the previous one without fault tolerance, thanks to prefetch control and per-destination batching.
- Under continuous crashes, runtime grows by at most 36%.

## My part

The three of us worked across the whole system. My focus was designing and building the RabbitMQ **middleware** and the **base worker** (message intake, end-of-data counting, graceful shutdown on SIGTERM), the **Filter and Join** stages, the **WAL with snapshots**, and the testing infrastructure: **chaos monkey**, automated comparison against a reference and end-to-end tests with `make test`, plus the Docker Compose setup.
