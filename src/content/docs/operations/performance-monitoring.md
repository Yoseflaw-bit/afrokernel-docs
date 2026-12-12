---
title: Performance monitoring
description: Find out why a Linux server is slow, from load average to CPU, memory, disk and network, with a simple method.
sidebar:
  order: 2
---

"The server is slow" is a symptom. Your job is to find **which resource** is the bottleneck.

## A simple method: USE

For each resource (CPU, memory, disk, network), check:

- **U**tilisation: how busy is it?
- **S**aturation: is work queuing up, waiting?
- **E**rrors: is anything failing?

## Start with the big picture

```bash
uptime
#  20:41:07 up 12 days,  3 users,  load average: 0.52, 0.80, 1.20
```

**Load average** is the number of processes running or waiting, averaged over 1, 5 and 15 minutes. Compare it with your CPU count (`nproc`): a load of 4.0 on a 4-CPU server means fully busy, and on a 2-CPU server it means overloaded.

```bash
top        # or htop: press P (CPU), M (memory), 1 (per-CPU view), q to quit
```

## CPU

```bash
vmstat 1 5
# procs ---memory--- --swap-- ---io--- -system-- -----cpu-----
#  r  b  swpd  free   si   so   bi   bo  in   cs us sy id wa st
#  6  0     0  812k    0    0    1    5 900 1500 85 10  5  0  0
```

| Column | Watch for |
|---|---|
| `r` | Runnable processes. Constantly higher than your CPU count = CPU saturated |
| `us` / `sy` | User / kernel CPU time |
| `id` | Idle. Near 0 = CPU busy |
| `wa` | Waiting for I/O. High = disk bottleneck, not CPU |
| `st` | Stolen by the hypervisor. High = the VM host is overloaded |

```bash
ps aux --sort=-%cpu | head -6       # who is using the CPU?
```

## Memory

```bash
free -h
#               total   used   free  shared  buff/cache  available
# Mem:          3.6Gi  1.9Gi  210Mi    30Mi       1.5Gi      1.4Gi
```

Look at **available**, not "free". Linux uses spare RAM as disk cache and gives it back when programs need it. Trouble signs:

- `available` near zero, and swap use growing.
- `si`/`so` (swap in/out) in `vmstat` constantly above 0.
- The kernel's **OOM killer** stopping processes:

```bash
journalctl -k | grep -i -E "out of memory|oom"
ps aux --sort=-%mem | head -6
```

## Disk

```bash
sudo dnf install sysstat
iostat -xz 1 5
```

| Column | Watch for |
|---|---|
| `%util` | Near 100% = the device is saturated |
| `r_await` / `w_await` | Average milliseconds per read/write. High = slow storage |
| `aqu-sz` | Average queue length. Above 1 is a queue forming |

```bash
df -h; df -i                # space and inodes
sudo du -xh --max-depth=1 /var | sort -h | tail
```

## Network

```bash
ss -s                        # connection summary
ip -s link                   # per-interface errors and drops
sar -n DEV 1 5               # throughput per interface (sysstat)
```

## History with sar

`top` only shows **now**. `sar` records history so you can see what happened at 3 AM:

```bash
sudo systemctl enable --now sysstat
sar -u                       # CPU history for today
sar -r                       # memory
sar -d                       # disk
sar -q                       # load and run queue
sar -u -f /var/log/sa/sa10   # CPU on the 10th of the month
```

## Kernel messages

```bash
dmesg -T --level=err,warn | tail -20
```

Disk errors, hardware problems and OOM kills show up here first.

## Quick diagnosis table

| You see | Likely bottleneck | Next step |
|---|---|---|
| High load, `us` high, `wa` low | CPU | `top`: which process? Optimise or add CPU |
| High load, `wa` high | Disk I/O | `iostat -xz`, `iotop`: which process and which device? |
| `available` low, swap growing | Memory | `ps --sort=-%mem`, look for a leak, add RAM |
| `st` high | The hypervisor host | Move the VM or reduce load on the host |
| Normal everywhere | Application or network | App logs, `ss`, latency to dependencies |

Tune afterwards with `tuned` profiles and process priorities. See [Operating running systems (RHCSA)](/rhcsa/operating-running-systems/).

## Hands-on lab

1. Record a baseline: `uptime`, `vmstat 1 5`, `free -h` and `iostat -xz 1 3` on an idle VM.
2. Create CPU load with `yes > /dev/null &` (run it twice), find it with `top`, and kill it.
3. Create disk load with `dd if=/dev/zero of=/tmp/big bs=1M count=2000 oflag=direct` and watch `iostat`. Delete the file afterwards.
4. Enable `sysstat` and, the next day, review yesterday's CPU history with `sar`.
