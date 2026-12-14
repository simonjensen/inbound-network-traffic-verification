# inbound-network-traffic-verification

[![Pipeline](https://github.com/simonjensen/inbound-network-traffic-verification/actions/workflows/release.yaml/badge.svg?branch=main)](https://github.com/simonjensen/inbound-network-traffic-verification/actions/workflows/release.yaml)

> A simple node.js app used for verifying inbound traffic

## How it works

Run the application:

```sh
> docker run --rm -p 8080:8080 simonjensen/inbound-network-traffic-verification:latest
2026-12-14T19:44:57.204Z Server started, listening on [::]:8080 (node v26.15.0, pid 1)
```

Each request is logged to stdout as `<timestamp> <client ip> <method> <url>`.

Test connection, but calling the service:

```sh
> curl -X GET 127.0.0.1:8080
{"timestamp":"2024-11-10T18:06:37.920Z","clientIp":"::ffff:172.17.0.1","method":"GET","url":"/"}

> curl -X POST 127.0.0.1:8080
{"timestamp":"2024-11-10T18:06:32.111Z","clientIp":"::ffff:172.17.0.1","method":"POST","url":"/"}
```
